import { BUDGETS, LIMITS, SERVICES } from '../../../lib/contact';

// Saves a project request to the agency's Google Sheet and triggers the email alert.
// LEADS_WEBHOOK_URL is the address of the Google Apps Script behind that sheet. It is
// a secret: keep it in Vercel's environment variables and out of this repository.

export const runtime = 'nodejs';
export const maxDuration = 30;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 1000) recent.clear();
  const hits = (recent.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

const reply = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

const line = (value: unknown) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '');

export async function POST(request: Request) {
  let input: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 20000) return reply(413, { error: 'invalid' });
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object');
    input = parsed as Record<string, unknown>;
  } catch {
    return reply(400, { error: 'invalid' });
  }

  // Bots fill the hidden field, or submit within a moment of the page opening.
  if (line(input.extra) || !(Number(input.elapsed) >= 3000)) return reply(400, { error: 'spam' });

  const name = line(input.name);
  const email = line(input.email);
  const tools = line(input.tools);
  const service = line(input.service);
  const budget = line(input.budget);
  const message = typeof input.message === 'string' ? input.message.trim() : '';
  const id = line(input.id);

  const fields: string[] = [];
  if (!name || name.length > LIMITS.name) fields.push('name');
  if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/.test(email) || email.length > LIMITS.email) fields.push('email');
  if (tools.length > LIMITS.tools) fields.push('tools');
  if (!Object.hasOwn(SERVICES, service)) fields.push('service');
  if (!Object.hasOwn(BUDGETS, budget)) fields.push('budget');
  if (message.length < LIMITS.messageMin || message.length > LIMITS.message) fields.push('message');
  if (fields.length) return reply(422, { error: 'fields', fields });
  if (!/^[a-zA-Z0-9-]{8,64}$/.test(id)) return reply(400, { error: 'invalid' });

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (tooMany(ip)) return reply(429, { error: 'busy' });

  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) {
    console.error('contact: LEADS_WEBHOOK_URL is not set');
    return reply(503, { error: 'unavailable' });
  }

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, name, email, tools, service: SERVICES[service], budget: BUDGETS[budget], message, nda: input.nda === true }),
      signal: AbortSignal.timeout(25000),
      cache: 'no-store',
    });
    // Apps Script answers errors with status 200 and an HTML page, so only its own JSON counts.
    const result = (await response.json()) as { ok?: boolean };
    if (!response.ok || result?.ok !== true) throw new Error(`script answered ${response.status}`);
  } catch (error) {
    // No visitor details or script address in the log.
    console.error('contact: request was not saved:', error instanceof Error ? error.name : 'unknown');
    return reply(502, { error: 'unavailable' });
  }
  return reply(200, { ok: true });
}
