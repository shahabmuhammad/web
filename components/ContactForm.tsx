'use client';
import { useEffect, useRef, useState } from 'react';
import { BUDGETS, FALLBACK_EMAIL, LIMITS, SERVICES } from '../lib/contact';
import { useFormTracking } from '../lib/useFormTracking';

type State = 'idle' | 'sending' | 'sent' | 'failed' | 'busy' | 'fields';
const FIELD_NAMES: Record<string, string> = { name: 'full name', email: 'business email', tools: 'current tools', service: 'what you need', budget: 'budget', message: 'message' };

export default function ContactForm(){
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const opened = useRef(0);
  // One id per request, kept across retries, so a retry can't save the same request twice.
  const requestId = useRef('');
  const [state, setState] = useState<State>('idle');
  const [badFields, setBadFields] = useState<string[]>([]);
  const [sentTo, setSentTo] = useState('');
  const tracking = useFormTracking(form, 'contact');

  useEffect(() => { opened.current = Date.now(); }, []);
  useEffect(() => { if (state !== 'idle' && state !== 'sending') result.current?.focus(); }, [state]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === 'sending' || !form.current) return;
    const data = new FormData(form.current);
    const text = (key: string) => String(data.get(key) || '');
    const description = form.current.querySelector<HTMLTextAreaElement>('[name=message]')!;
    if (description.value.trim().length < LIMITS.messageMin) {
      description.setCustomValidity(`Please enter at least ${LIMITS.messageMin} characters.`);
      description.reportValidity();
      description.addEventListener('input', () => description.setCustomValidity(''), { once: true });
      return;
    }
    requestId.current ||= crypto.randomUUID();
    setBadFields([]);
    setState('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: requestId.current, name: text('name'), email: text('email'), tools: text('tools'), service: text('service'),
          budget: text('budget'), message: text('message'), nda: data.has('nda'), extra: text('extra'), elapsed: Date.now() - opened.current,
        }),
      });
      const answer = await response.json() as { ok?: boolean; error?: string; fields?: string[] };
      if (response.ok && answer.ok) {
        tracking.submitted();
        setSentTo(text('email').trim());
        setState('sent');
      } else if (answer.error === 'fields') {
        tracking.failed('fields', answer.fields || []);
        setBadFields(answer.fields || []);
        setState('fields');
      } else {
        tracking.failed(answer.error || 'unknown');
        setState(answer.error === 'busy' ? 'busy' : 'failed');
      }
    } catch {
      tracking.failed('network');
      setState('failed');
    }
  }

  if (state === 'sent') return <div ref={result} tabIndex={-1} role="status" className="form-sent">
    <h2>Your request was sent.</h2>
    <p>Thank you. We&apos;ll reply to <strong className="ph-no-capture">{sentTo}</strong>.</p>
  </div>;

  return <form ref={form} onSubmit={submit} aria-labelledby="form-title" style={{display: "flex", flexDirection: "column", gap: "22px"}} className="dc-row">
<div style={{display: "flex", flexDirection: "column", gap: "6px"}} className="dc-row">
<h2 id="form-title" style={{margin: "0", fontSize: "28.84px", lineHeight: "1.3", fontWeight: "600", letterSpacing: "-0.025em"}}>Project inquiry</h2>
<p style={{margin: "0", fontSize: "14px", color: "var(--muted)"}}>Fields marked * are required.</p>
</div>

<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "22px"}} className="dc-grid">
<div style={{display: "flex", flexDirection: "column", gap: "8px"}} className="dc-row">
<label htmlFor="f-name" style={{fontSize: "14px", fontWeight: "600"}}>Full name *</label>
<input name="name" required id="f-name" maxLength={LIMITS.name} className="input" type="text" autoComplete="name" defaultValue="" placeholder="Jane Smith" />

</div>
<div style={{display: "flex", flexDirection: "column", gap: "8px"}} className="dc-row">
<label htmlFor="f-email" style={{fontSize: "14px", fontWeight: "600"}}>Business email *</label>
<input name="email" required id="f-email" maxLength={LIMITS.email} className="input" type="email" autoComplete="email" defaultValue="" placeholder="jane@company.com" />

</div>
</div>
<div style={{display: "flex", flexDirection: "column", gap: "8px"}} className="dc-row">
<label htmlFor="f-tools" style={{fontSize: "14px", fontWeight: "600"}}>Current tools <span style={{fontWeight: "400", color: "var(--muted)"}}>(optional)</span></label>
<input name="tools" id="f-tools" maxLength={LIMITS.tools} className="input" type="text" defaultValue="" placeholder="e.g. WordPress, HubSpot, Google Sheets, WhatsApp" />
</div>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "22px"}} className="dc-grid">
<div style={{display: "flex", flexDirection: "column", gap: "8px"}} className="dc-row">
<label htmlFor="f-service" style={{fontSize: "14px", fontWeight: "600"}}>What do you need? *</label>
<select name="service" id="f-service" className="input" required defaultValue="">
<option value="">Select one</option>
{Object.entries(SERVICES).map(([value,label])=><option key={value} value={value}>{label}</option>)}
</select>

</div>
<div style={{display: "flex", flexDirection: "column", gap: "8px"}} className="dc-row">
<label htmlFor="f-budget" style={{fontSize: "14px", fontWeight: "600"}}>Estimated budget *</label>
<select name="budget" id="f-budget" className="input" required defaultValue="">
<option value="">Select a range</option>
{Object.entries(BUDGETS).map(([value,label])=><option key={value} value={value}>{label}</option>)}
</select>

</div>
</div>
<div style={{display: "flex", flexDirection: "column", gap: "8px"}} className="dc-row">
<label htmlFor="f-desc" style={{fontSize: "14px", fontWeight: "600"}}>Message *</label>
<textarea name="message" required id="f-desc" className="input" minLength={LIMITS.messageMin} maxLength={LIMITS.message} defaultValue="" placeholder="What is the problem, and what would a good result look like?"></textarea>
</div>
<label className="nda-field"><input type="checkbox" name="nda" value="yes" /> I need an NDA before sharing project details</label>
<div className="form-extra" aria-hidden="true"><label>Leave this field empty <input name="extra" type="text" tabIndex={-1} autoComplete="off" defaultValue="" /></label></div>
{(state === 'failed' || state === 'busy' || state === 'fields') && <div ref={result} tabIndex={-1} role="alert" className="form-error">
  {state === 'fields' ? <p>Your request was not sent. Please check: {badFields.map((f) => FIELD_NAMES[f] || f).join(', ')}.</p>
  : state === 'busy' ? <p>Your request was not sent, because several were sent from your network just now. Please try again in ten minutes, or email <a href={`mailto:${FALLBACK_EMAIL}`}>{FALLBACK_EMAIL}</a>.</p>
  : <p>We couldn&apos;t confirm that your request was sent. Nothing you typed is lost. Please try again, or email <a href={`mailto:${FALLBACK_EMAIL}`}>{FALLBACK_EMAIL}</a>.</p>}
</div>}
<div style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px", paddingTop: "4px"}} className="dc-row">
<button type="submit" className="btn btn-red" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send request'}</button>
<p className="form-privacy">How we handle your details: <a href="/privacy" target="_blank" rel="noopener">privacy page (opens in a new tab)</a></p>
</div>
</form>;
}
