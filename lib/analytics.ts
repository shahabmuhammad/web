import type { PostHog } from 'posthog-js';

// Visitor analytics (PostHog, EU servers). Keep the privacy page in step with this file.
// - Nothing is loaded or sent until the visitor answers the banner.
// - "Yes": cookies and session recordings. "No": anonymous counts, no cookies, no recordings.
// - What people type is never sent: inputs are masked and form events carry field names only.

// A PostHog project token is write-only and public by design: it ships in the page either way.
const TOKEN = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN || 'phc_nC8Grm5LMZGqsVx4mWuG5quBzEqGG9RPPxZ2PgGzUwjB';
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://eu.i.posthog.com';
// Set to 1 to test on localhost or a preview address. Only the real site reports otherwise.
const FORCE = process.env.NEXT_PUBLIC_POSTHOG_FORCE === '1';

const CHOICE_KEY = 'aisrtix-analytics';
const TEAM_KEY = 'aisrtix-team';
export type Choice = 'yes' | 'no';
type Props = Record<string, string | number | boolean | string[] | null>;

let client: PostHog | null = null;
let starting = false;
// Form events that happen before the visitor answers wait here, in memory only.
let waiting: { event: string; props: Props; at: Date }[] = [];

const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string | null) => {
  try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value); } catch {}
};

/** False on localhost and previews, and for the team: open any page with ?team=1 once per browser (?team=0 undoes it). */
export function analyticsAllowed() {
  const team = new URLSearchParams(location.search).get('team');
  if (team === '1') write(TEAM_KEY, '1');
  if (team === '0') write(TEAM_KEY, null);
  if (read(TEAM_KEY)) return false;
  return FORCE || /^(www\.)?aisrtix\.com$/.test(location.hostname);
}

export function savedChoice(): Choice | null {
  const value = read(CHOICE_KEY);
  return value === 'yes' || value === 'no' ? value : null;
}

export async function startAnalytics(choice: Choice) {
  if (client || starting) return;
  starting = true;
  try {
    const { default: posthog } = await import('posthog-js');
    posthog.init(TOKEN, {
      api_host: HOST,
      defaults: '2026-08-30',
      cookieless_mode: 'on_reject',
      person_profiles: 'identified_only',
      disable_surveys: true,
      enable_recording_console_log: false,
      session_recording: { maskAllInputs: true },
    });
    if (choice === 'yes') posthog.opt_in_capturing({ captureEventName: false });
    else posthog.opt_out_capturing();
    client = posthog;
    const queued = waiting;
    waiting = [];
    queued.forEach(({ event, props, at }) => posthog.capture(event, props, { timestamp: at }));
  } catch {
    // Blocked or offline: the site works the same without it.
    starting = false;
  }
}

export function choose(choice: Choice) {
  write(CHOICE_KEY, choice);
  void startAnalytics(choice);
}

/** Withdraws the answer: removes PostHog's cookies and shows the banner again after a reload. */
export function resetChoice() {
  write(CHOICE_KEY, null);
  try {
    // Opting out first stops PostHog writing its cookies again as the page reloads.
    client?.opt_out_capturing();
    for (const store of [localStorage, sessionStorage])
      Object.keys(store).filter((key) => key.includes(TOKEN)).forEach((key) => store.removeItem(key));
  } catch {}
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((name) => name.includes(TOKEN)).forEach((name) => {
    for (const domain of ['', `;domain=.${location.hostname.replace(/^www\./, '')}`]) document.cookie = `${name}=;path=/;max-age=0${domain}`;
  });
  location.reload();
}

/** `leaving` sends at once, in a way that survives the page closing. */
export function track(event: string, props: Props = {}, leaving = false) {
  if (client) client.capture(event, props, leaving ? { send_instantly: true, transport: 'sendBeacon' } : undefined);
  else if (waiting.length < 50) waiting.push({ event, props, at: new Date() });
}
