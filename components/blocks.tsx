import Link from 'next/link';
import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { ORG_ID } from '../lib/seo';

// Shared building blocks. Styles copy the site's existing inline patterns so new copy keeps the current look.
type S = CSSProperties;
export const CTA_LABEL = 'Start a project';

const width: S = { maxWidth: '1272px', margin: '0 auto', padding: '0 24px' };
const muted: S = { margin: 0, fontSize: '18px', lineHeight: '1.6', color: 'var(--muted)', maxWidth: '62ch' };

export function ArrowIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;
}

export function Button({ href = '/contact', children = CTA_LABEL, white = false }: { href?: string; children?: ReactNode; white?: boolean }) {
  return <Link className={white ? 'btn btn-white' : 'btn btn-red'} href={href}>{children}{white ? null : <ArrowIcon />}</Link>;
}

export function PageHero({ title, accent, intro, children }: { title: ReactNode; accent?: ReactNode; intro: ReactNode; children?: ReactNode }) {
  return <section aria-labelledby="page-title" style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--neutral)', backgroundImage: 'linear-gradient(180deg, transparent 40%, var(--neutral) 100%), repeating-linear-gradient(90deg, var(--color-rgba-255-255-255-0) 0 92px, var(--color-rgba-255-255-255-3) 92px 184px), linear-gradient(90deg, var(--s1) 0%, var(--s2) 22%, var(--s3) 42%, var(--s4) 60%, var(--s5) 67%, var(--s6) 79%, var(--s7) 90%, var(--s1) 100%)', padding: '168px 0 88px' }} data-reveal="">
    <div style={{ ...width, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '24px' }} className="dc-row">
      <h1 id="page-title" style={{ margin: 0, maxWidth: '1000px', fontSize: 'clamp(40px, 5.4vw, 76px)', lineHeight: '1.06', fontWeight: 600, letterSpacing: '-0.01em', textWrap: 'balance' } as S}>{title}{accent ? <> <span className="it" style={{ color: 'var(--ac-display)' }}>{accent}</span></> : null}</h1>
      <p style={{ margin: 0, maxWidth: '700px', fontSize: 'clamp(17px, 1.5vw, 20.736px)', lineHeight: '1.45', color: 'var(--muted)' }}>{intro}</p>
      {children}
    </div>
  </section>;
}

export function Pills({ label, items }: { label: string; items: [string, string][] }) {
  return <nav aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', paddingTop: '4px' }} className="dc-row">
    {items.map(([href, text]) => <a key={href} className="pill" href={href}>{text}</a>)}
  </nav>;
}

export function Section({ id, title, accent, intro, tone = 'white', children, aside }: { id: string; title: ReactNode; accent?: ReactNode; intro?: ReactNode; tone?: 'white' | 'neutral'; children: ReactNode; aside?: ReactNode }) {
  return <section id={id} aria-labelledby={`${id}-title`} style={{ background: tone === 'white' ? 'var(--white)' : 'var(--neutral)', padding: 'clamp(72px, 9vw, 112px) 0' }} data-reveal="">
    <div style={{ ...width, display: 'flex', flexDirection: 'column', gap: '40px' }} className="dc-row">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px' }} className="dc-row">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px', marginRight: 'auto' }} className="dc-row">
          <h2 id={`${id}-title`} style={{ margin: 0, fontSize: 'clamp(34px, 4.2vw, 60px)', lineHeight: '1.1', fontWeight: 600, letterSpacing: '-0.01em', textWrap: 'balance' } as S}>{title}{accent ? <> <span className="it">{accent}</span></> : null}</h2>
          {intro ? <p style={muted}>{intro}</p> : null}
        </div>
        {aside}
      </div>
      {children}
    </div>
  </section>;
}

export function Grid({ children, min = 270 }: { children: ReactNode; min?: number }) {
  return <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))`, gap: '16px' }} className="dc-grid">{children}</ul>;
}

export function Card({ title, children, href, link, tone = 'white', icon }: { title: ReactNode; children?: ReactNode; href?: string; link?: string; tone?: 'white' | 'neutral'; icon?: string }) {
  return <li style={{ padding: '24px', borderRadius: '24px', background: tone === 'white' ? 'var(--white)' : 'var(--neutral)', display: 'flex', flexDirection: 'column', gap: '12px' }} className="dc-row">
    {icon ? <span style={{ display: 'inline-flex', width: '44px', height: '44px', borderRadius: '50%', background: 'var(--ac-soft)', color: 'var(--ac-display)', alignItems: 'center', justifyContent: 'center' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg></span> : null}
    <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600, lineHeight: '1.3' }}>{title}</h3>
    {children ? <div style={{ margin: 0, fontSize: '15px', lineHeight: '1.55', color: 'var(--muted)' }}>{children}</div> : null}
    {href ? <Link href={href} style={{ marginTop: 'auto', paddingTop: '6px', minHeight: '44px', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '15px', fontWeight: 600, textDecoration: 'none' }}>{link || 'Learn more'} <ArrowIcon /></Link> : null}
  </li>;
}

export type Service = { id: string; name: string; outcome: string; forWho: string[]; includes: string[]; example: string; cta: string };

/** One full service: outcome and fit on the left, what is included on the right. Same structure for every service. */
export function ServiceBlock({ s, n, tone, more }: { s: Service; n?: number; tone: 'white' | 'neutral'; more?: string }) {
  const card = tone === 'white' ? 'var(--neutral)' : 'var(--white)';
  return <section id={s.id} aria-labelledby={`${s.id}-title`} style={{ background: tone === 'white' ? 'var(--white)' : 'var(--neutral)', padding: 'clamp(64px, 8vw, 96px) 0' }} data-reveal="">
    <div style={{ ...width, display: 'flex', flexWrap: 'wrap', gap: '40px 64px' }} className="dc-row">
      <div style={{ flex: '1 1 340px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' }} className="dc-row">
        {n ? <span style={{ fontSize: '40px', lineHeight: '1', fontWeight: 600, letterSpacing: '-0.01em', color: 'var(--ac-display)' }} aria-hidden="true">{String(n).padStart(2, '0')}</span> : null}
        <h2 id={`${s.id}-title`} style={{ margin: 0, fontSize: 'clamp(30px, 3.2vw, 44px)', lineHeight: '1.1', fontWeight: 600, letterSpacing: '-0.01em' }}>{s.name}</h2>
        <p style={{ ...muted, maxWidth: '46ch' }}>{s.outcome}</p>
        <div style={{ width: '100%', padding: '22px', borderRadius: '22px', background: 'var(--ac-soft)', display: 'flex', flexDirection: 'column', gap: '10px' }} className="dc-row">
          <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ac-soft-text)' }}>A good fit if you</span>
          <ul style={{ margin: 0, padding: '0 0 0 18px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '15px', lineHeight: '1.5', color: 'var(--color-2a2a2a)' }} className="dc-row">{s.forWho.map(x => <li key={x}>{x}</li>)}</ul>
        </div>
        <Button>{s.cta}</Button>
        {more ? <Link href={more} style={{ fontSize: '15px', fontWeight: 600 }}>More about {s.name}</Link> : null}
      </div>
      <div style={{ flex: '2 1 520px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '12px' }} className="dc-row">
        <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 600 }}>What is included</h3>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))', gap: '12px' }} className="dc-grid">
          {s.includes.map(x => <li key={x} style={{ background: card, borderRadius: '20px', padding: '20px 22px', fontSize: '16px', lineHeight: '1.5' }}>{x}</li>)}
        </ul>
        <p style={{ margin: '4px 0 0', padding: '20px 22px', borderRadius: '20px', border: '1px solid var(--color-e5e1dd)', fontSize: '15px', lineHeight: '1.6', color: 'var(--color-2a2a2a)' }}><strong>Example: </strong>{s.example}</p>
      </div>
    </div>
  </section>;
}

/** A simple numbered flow, e.g. how an agent handles an enquiry. */
export function Flow({ label, steps }: { label: string; steps: [string, string][] }) {
  return <ol aria-label={label} style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(180px, 100%), 1fr))', gap: '12px', counterReset: 'flow' }} className="dc-grid">
    {steps.map(([t, d], i) => <li key={t} style={{ position: 'relative', padding: '22px', borderRadius: '22px', background: i === steps.length - 1 ? 'var(--ac-soft)' : 'var(--white)', border: '1px solid var(--color-e5e1dd)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <span style={{ display: 'inline-flex', width: '32px', height: '32px', borderRadius: '50%', background: 'var(--ac)', color: 'var(--ac-on)', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 600 }} aria-hidden="true">{i + 1}</span>
      <strong style={{ fontSize: '17px' }}>{t}</strong>
      <span style={{ fontSize: '15px', lineHeight: '1.5', color: 'var(--muted)' }}>{d}</span>
    </li>)}
  </ol>;
}

export type QA = [string, string];
export function Faq({ id = 'faq', items, intro, sources }: { id?: string; items: QA[]; intro?: ReactNode; sources?: [string, string][] }) {
  return <section id={id} aria-labelledby={`${id}-title`} style={{ background: 'var(--neutral)', padding: 'clamp(72px, 9vw, 120px) 0' }} data-reveal="">
    <div style={{ ...width, display: 'flex', flexWrap: 'wrap', gap: '48px 72px' }} className="dc-row">
      <div style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' }} className="dc-row">
        <h2 id={`${id}-title`} style={{ margin: 0, fontSize: 'clamp(36px, 3.4vw, 48px)', lineHeight: '1.1', fontWeight: 600, letterSpacing: '-0.01em' }}>Questions?<br /><span className="it" style={{ color: 'var(--ac-display)' }}>Straight answers.</span></h2>
        <p style={{ margin: 0, fontSize: '16px', lineHeight: '1.6', color: 'var(--muted)' }}>{intro || 'What owners usually ask before they hire us.'}</p>
        <p style={{ margin: 0, fontSize: '15px', color: 'var(--muted)' }}>Something else? <Link href="/contact" style={{ fontWeight: 600, textDecoration: 'none' }}>Ask us directly ↗</Link></p>
      </div>
      <div style={{ flex: '2 1 560px', minWidth: 0 }}>
        {items.map(([q, a]) => <details key={q} style={{ borderBottom: '1px solid var(--color-e5e1dd)' }}><summary style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', minHeight: '76px', padding: '18px 0', fontSize: '18px', fontWeight: 600 }} className="dc-row">{q}<span className="faq-icon" aria-hidden="true" style={{ flex: 'none', display: 'inline-flex', width: '36px', height: '36px', borderRadius: '50%', border: '1px solid var(--color-d9d3ce)', background: 'var(--white)', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 400 }}>+</span></summary><p style={{ margin: '0 0 24px', maxWidth: '700px', fontSize: '16px', lineHeight: '1.65', color: 'var(--muted)' }}>{a}</p></details>)}
        {sources && <p style={{ margin: '24px 0 0', fontSize: '15px', lineHeight: '1.7', color: 'var(--muted)' }}>Sources, checked December 2026: {sources.map(([name, url], i) => <Fragment key={url}>{i > 0 && ' · '}<a href={url} className="text-link">{name}</a></Fragment>)}</p>}
      </div>
    </div>
  </section>;
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function FaqSchema({ items }: { items: QA[] }) {
  return <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }} />;
}

/** Pass a page address, or a function when each service has its own page. */
export function ServiceSchema({ services, url }: { services: Service[]; url: string | ((id: string) => string) }) {
  return <JsonLd data={services.map(s => ({ '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.outcome, url: typeof url === 'string' ? `${url}#${s.id}` : url(s.id), provider: { '@id': ORG_ID } }))} />;
}

export function Closing({ title, accent, text, children }: { title: ReactNode; accent: ReactNode; text: ReactNode; children?: ReactNode }) {
  return <section id="cta" aria-labelledby="cta-title" style={{ background: 'var(--white)', padding: 'clamp(56px, 8vw, 104px) 0' }} data-reveal="">
    <div style={width}>
      <div style={{ borderRadius: '32px', background: 'color-mix(in srgb, var(--ac) 4%, var(--white))', backgroundImage: 'radial-gradient(ellipse 80% 90% at 50% 110%, color-mix(in srgb, var(--ac) 30%, var(--white)) 0%, color-mix(in srgb, var(--ac) 10%, transparent) 45%, transparent 75%), radial-gradient(color-mix(in srgb, var(--ac) 12%, transparent) 1px, transparent 1px)', backgroundSize: '100% 100%, 22px 22px', padding: 'clamp(48px, 7vw, 96px) clamp(20px, 5vw, 72px)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '24px' }} className="dc-row">
        <h2 id="cta-title" style={{ margin: 0, maxWidth: '1000px', fontSize: 'clamp(38px, 5.6vw, 80px)', lineHeight: '1.06', fontWeight: 600, letterSpacing: '-0.01em', textWrap: 'balance' } as S}>{title}<br /><span className="it" style={{ color: 'var(--ac-display)' }}>{accent}</span></h2>
        <p style={{ margin: 0, maxWidth: '640px', fontSize: '18px', lineHeight: '1.6', color: 'var(--muted)' }}>{text}</p>
        {children || <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }} className="dc-row"><Button /></div>}
      </div>
    </div>
  </section>;
}
