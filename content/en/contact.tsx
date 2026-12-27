import ContactForm from '../../components/ContactForm';
import { FALLBACK_EMAIL } from '../../lib/contact';
export default function PageContent(){return <>
<section aria-labelledby="page-title" style={{position: "relative", overflow: "hidden", backgroundColor: "var(--neutral)", backgroundImage: "linear-gradient(180deg, transparent 40%, var(--neutral) 100%), repeating-linear-gradient(90deg, var(--color-rgba-255-255-255-0) 0 92px, var(--color-rgba-255-255-255-3) 92px 184px), linear-gradient(90deg, var(--s1) 0%, var(--s2) 22%, var(--s3) 42%, var(--s4) 60%, var(--s5) 67%, var(--s6) 79%, var(--s7) 90%, var(--s1) 100%)", padding: "168px 0 72px"} as import('react').CSSProperties} data-reveal="">
<div style={{maxWidth: "1272px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "22px"} as import('react').CSSProperties} className="dc-row">
<h1 id="page-title" style={{margin: "0", maxWidth: "980px", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "0.98", fontWeight: "600", letterSpacing: "-0.03em", textWrap: "balance"} as import('react').CSSProperties}>Tell us what <span className="it" style={{color: "var(--ac-display)", fontSize: "1.1em"} as import('react').CSSProperties}>you need.</span></h1>
<p style={{margin: "0", maxWidth: "640px", fontSize: "clamp(17px, 1.5vw, 20.736px)", lineHeight: "1.45", color: "var(--muted)"} as import('react').CSSProperties}>A new build, a project to fix or finish, or work you want AI to take over. A few lines are enough to start.</p>
</div>
</section>

<section aria-label="Inquiry" style={{padding: "0 0 112px"} as import('react').CSSProperties} data-reveal="">
<div style={{maxWidth: "1272px", margin: "0 auto", padding: "0 24px", display: "flex", flexWrap: "wrap", gap: "32px 48px", alignItems: "flex-start"} as import('react').CSSProperties} className="dc-row">

<aside style={{flex: "1 1 340px", display: "flex", flexDirection: "column", gap: "16px"} as import('react').CSSProperties} className="dc-row">
<div style={{padding: "28px", borderRadius: "28px", background: "var(--white)", display: "flex", flexDirection: "column", gap: "20px"} as import('react').CSSProperties} className="dc-row">
<h2 style={{margin: "0", fontSize: "22px", fontWeight: "600", letterSpacing: "-0.02em"} as import('react').CSSProperties}>What happens next</h2>
<ol style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "18px"} as import('react').CSSProperties} className="dc-row">
<li style={{display: "flex", gap: "14px"} as import('react').CSSProperties} className="dc-row"><span style={{flex: "none", display: "inline-flex", width: "32px", height: "32px", borderRadius: "50%", background: "var(--ac)", color: "var(--ac-on)", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "600"} as import('react').CSSProperties}>1</span><div style={{display: "flex", flexDirection: "column", gap: "4px"} as import('react').CSSProperties} className="dc-row"><strong style={{fontSize: "16px"} as import('react').CSSProperties}>We read your message</strong><span style={{fontSize: "15px", lineHeight: "1.55", color: "var(--muted)"} as import('react').CSSProperties}>and reply by email with questions or a suggested next step.</span></div></li>
<li style={{display: "flex", gap: "14px"} as import('react').CSSProperties} className="dc-row"><span style={{flex: "none", display: "inline-flex", width: "32px", height: "32px", borderRadius: "50%", background: "var(--ac)", color: "var(--ac-on)", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "600"} as import('react').CSSProperties}>2</span><div style={{display: "flex", flexDirection: "column", gap: "4px"} as import('react').CSSProperties} className="dc-row"><strong style={{fontSize: "16px"} as import('react').CSSProperties}>Discovery call</strong><span style={{fontSize: "15px", lineHeight: "1.55", color: "var(--muted)"} as import('react').CSSProperties}>A short call about the problem and the tools you use.</span></div></li>
<li style={{display: "flex", gap: "14px"} as import('react').CSSProperties} className="dc-row"><span style={{flex: "none", display: "inline-flex", width: "32px", height: "32px", borderRadius: "50%", background: "var(--ac)", color: "var(--ac-on)", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "600"} as import('react').CSSProperties}>3</span><div style={{display: "flex", flexDirection: "column", gap: "4px"} as import('react').CSSProperties} className="dc-row"><strong style={{fontSize: "16px"} as import('react').CSSProperties}>A written plan</strong><span style={{fontSize: "15px", lineHeight: "1.55", color: "var(--muted)"} as import('react').CSSProperties}>Scope, first milestone and a fixed price for the first stage.</span></div></li>
</ol>
</div>
<a id="schedule" href={`mailto:${FALLBACK_EMAIL}`} dir="ltr">{FALLBACK_EMAIL}</a></aside>

<div style={{flex: "1.5 1 560px", minWidth: "0", background: "var(--white)", borderRadius: "28px", padding: "clamp(24px, 4vw, 48px)", boxShadow: "0 30px 60px -30px var(--color-rgba-17-17-17-18)"} as import('react').CSSProperties}>


<ContactForm/>

</div>
</div>
</section>
</>; }
