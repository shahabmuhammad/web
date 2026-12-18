import Link from 'next/link';
export default function PageContent(){return <>
<section aria-labelledby="page-title" style={{position: "relative", overflow: "hidden", backgroundColor: "var(--neutral)", backgroundImage: "linear-gradient(180deg, transparent 40%, var(--neutral) 100%), repeating-linear-gradient(90deg, var(--color-rgba-255-255-255-0) 0 92px, var(--color-rgba-255-255-255-3) 92px 184px), linear-gradient(90deg, var(--s1) 0%, var(--s2) 22%, var(--s3) 42%, var(--s4) 60%, var(--s5) 67%, var(--s6) 79%, var(--s7) 90%, var(--s1) 100%)", padding: "168px 0 88px"} as import('react').CSSProperties} data-reveal="">
<div style={{maxWidth: "1272px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px"} as import('react').CSSProperties} className="dc-row">
<p style={{margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--ac-text)"} as import('react').CSSProperties}>Our Work</p>
<h1 id="page-title" style={{margin: "0", maxWidth: "1000px", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "0.98", fontWeight: "600", letterSpacing: "-0.03em", textWrap: "balance"} as import('react').CSSProperties}>Real engineering. <span className="it" style={{color: "var(--ac-display)", fontSize: "1.1em"} as import('react').CSSProperties}>Practical solutions.</span></h1>
<p style={{margin: "0", maxWidth: "680px", fontSize: "clamp(17px, 1.5vw, 20.736px)", lineHeight: "1.45", color: "var(--muted)"} as import('react').CSSProperties}>Each case study covers the business problem, what we built, the technology behind it, and results we can verify.</p>
</div>
</section>

<section aria-label="Case studies" style={{background: "var(--white)", padding: "96px 0 112px"} as import('react').CSSProperties} data-reveal="">
<div style={{maxWidth: "1272px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "32px"} as import('react').CSSProperties} className="dc-row">
<div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px"} as import('react').CSSProperties} className="dc-row">
<div role="group" aria-label="Filter case studies" style={{display: "flex", flexWrap: "wrap", gap: "8px"} as import('react').CSSProperties} className="dc-row">

<button type="button" className="filter is-on" aria-pressed="true">All</button>

<button type="button" className="filter" aria-pressed="false">AI Solutions</button>

<button type="button" className="filter" aria-pressed="false">Web Applications</button>

<button type="button" className="filter" aria-pressed="false">Mobile Applications</button>

<button type="button" className="filter" aria-pressed="false">Cloud &amp; Automation</button>

</div>
<p style={{margin: "0", fontSize: "15px", color: "var(--muted)"} as import('react').CSSProperties} aria-live="polite" data-project-count="">Showing 4 projects</p>
</div>
<p style={{margin: "0", padding: "14px 18px", borderRadius: "16px", background: "var(--ac-soft)", color: "var(--ac-soft-text)", fontSize: "15px"} as import('react').CSSProperties}>Placeholder case studies — replace with real projects, screenshots and verified results. Never publish invented clients or numbers.</p>


<article data-category="ai" className="case" style={{background: "var(--neutral)", borderRadius: "28px", padding: "16px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "16px 32px", alignItems: "center"} as import('react').CSSProperties}>
<div className="img-frame" style={{width: "100%", minHeight: "320px", height: "100%", borderRadius: "20px", background: "var(--neutral)", position: "relative", overflow: "hidden"} as import('react').CSSProperties}><img src="/images/project-ai-assistant.jpg" alt="AI assistant answering with cited sources" width="1200" height="800" loading="lazy" decoding="async" style={{width: "100%", height: "100%", objectFit: "cover", display: "block"} as import('react').CSSProperties} /></div>
<div style={{padding: "16px 16px 16px 0", display: "flex", flexDirection: "column", gap: "16px"} as import('react').CSSProperties} className="dc-row">
<span style={{fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", color: "var(--ac-text)"} as import('react').CSSProperties}>AI SOLUTIONS</span>
<h2 style={{margin: "0", fontSize: "32px", lineHeight: "1.2", fontWeight: "600", letterSpacing: "-0.03em"} as import('react').CSSProperties}>[Project title]</h2>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.6", color: "var(--muted)"} as import('react').CSSProperties}>[One-sentence description of the project.]</p>
<dl style={{margin: "0", display: "grid", gridTemplateColumns: "96px 1fr", gap: "10px 16px", fontSize: "15px", lineHeight: "1.5"} as import('react').CSSProperties} className="dc-grid"><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>Problem</dt><dd style={{margin: "0"} as import('react').CSSProperties}>[Business problem]</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>Solution</dt><dd style={{margin: "0"} as import('react').CSSProperties}>[What we built]</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>Results</dt><dd style={{margin: "0"} as import('react').CSSProperties}>[Verified results only]</dd></dl>
<ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "13px", fontWeight: "500"} as import('react').CSSProperties} className="dc-row"><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[Tech]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[Tech]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[Tech]</li></ul>
<a href="#case-study" style={{alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", fontWeight: "600", textDecoration: "underline", textUnderlineOffset: "4px"} as import('react').CSSProperties}>View case study<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></a>
</div>
</article>



<article data-category="web" className="case" style={{background: "var(--neutral)", borderRadius: "28px", padding: "16px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "16px 32px", alignItems: "center"} as import('react').CSSProperties}>
<div className="img-frame" style={{width: "100%", minHeight: "320px", height: "100%", borderRadius: "20px", background: "var(--neutral)", position: "relative", overflow: "hidden"} as import('react').CSSProperties}><img src="/images/project-water-me-right.jpg" alt="Plant-watering reminder app on a phone" width="1200" height="800" loading="lazy" decoding="async" style={{width: "100%", height: "100%", objectFit: "cover", display: "block"} as import('react').CSSProperties} /></div>
<div style={{padding: "16px 16px 16px 0", display: "flex", flexDirection: "column", gap: "16px"} as import('react').CSSProperties} className="dc-row">
<span style={{fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", color: "var(--ac-text)"} as import('react').CSSProperties}>WEB APPLICATIONS</span>
<h2 style={{margin: "0", fontSize: "32px", lineHeight: "1.2", fontWeight: "600", letterSpacing: "-0.03em"} as import('react').CSSProperties}>[Project title]</h2>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.6", color: "var(--muted)"} as import('react').CSSProperties}>[One-sentence description of the project.]</p>
<dl style={{margin: "0", display: "grid", gridTemplateColumns: "96px 1fr", gap: "10px 16px", fontSize: "15px", lineHeight: "1.5"} as import('react').CSSProperties} className="dc-grid"><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>Problem</dt><dd style={{margin: "0"} as import('react').CSSProperties}>[Business problem]</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>Solution</dt><dd style={{margin: "0"} as import('react').CSSProperties}>[What we built]</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>Results</dt><dd style={{margin: "0"} as import('react').CSSProperties}>[Verified results only]</dd></dl>
<ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "13px", fontWeight: "500"} as import('react').CSSProperties} className="dc-row"><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[Tech]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[Tech]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[Tech]</li></ul>
<a href="#case-study" style={{alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", fontWeight: "600", textDecoration: "underline", textUnderlineOffset: "4px"} as import('react').CSSProperties}>View case study<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></a>
</div>
</article>



<article data-category="mobile" className="case" style={{background: "var(--neutral)", borderRadius: "28px", padding: "16px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "16px 32px", alignItems: "center"} as import('react').CSSProperties}>
<div className="img-frame" style={{width: "100%", minHeight: "320px", height: "100%", borderRadius: "20px", background: "var(--neutral)", position: "relative", overflow: "hidden"} as import('react').CSSProperties}><img src="/images/project-statclash.jpg" alt="Sports statistics dashboard on laptop and phone" width="1200" height="800" loading="lazy" decoding="async" style={{width: "100%", height: "100%", objectFit: "cover", display: "block"} as import('react').CSSProperties} /></div>
<div style={{padding: "16px 16px 16px 0", display: "flex", flexDirection: "column", gap: "16px"} as import('react').CSSProperties} className="dc-row">
<span style={{fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", color: "var(--ac-text)"} as import('react').CSSProperties}>MOBILE APPLICATIONS</span>
<h2 style={{margin: "0", fontSize: "32px", lineHeight: "1.2", fontWeight: "600", letterSpacing: "-0.03em"} as import('react').CSSProperties}>[Project title]</h2>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.6", color: "var(--muted)"} as import('react').CSSProperties}>[One-sentence description of the project.]</p>
<dl style={{margin: "0", display: "grid", gridTemplateColumns: "96px 1fr", gap: "10px 16px", fontSize: "15px", lineHeight: "1.5"} as import('react').CSSProperties} className="dc-grid"><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>Problem</dt><dd style={{margin: "0"} as import('react').CSSProperties}>[Business problem]</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>Solution</dt><dd style={{margin: "0"} as import('react').CSSProperties}>[What we built]</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>Results</dt><dd style={{margin: "0"} as import('react').CSSProperties}>[Verified results only]</dd></dl>
<ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "13px", fontWeight: "500"} as import('react').CSSProperties} className="dc-row"><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[Tech]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[Tech]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[Tech]</li></ul>
<a href="#case-study" style={{alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", fontWeight: "600", textDecoration: "underline", textUnderlineOffset: "4px"} as import('react').CSSProperties}>View case study<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></a>
</div>
</article>



<article data-category="cloud" className="case" style={{background: "var(--neutral)", borderRadius: "28px", padding: "16px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "16px 32px", alignItems: "center"} as import('react').CSSProperties}>
<div className="img-frame" style={{width: "100%", minHeight: "320px", height: "100%", borderRadius: "20px", background: "var(--neutral)", position: "relative", overflow: "hidden"} as import('react').CSSProperties}><img src="/images/project-cloud-platform.jpg" alt="Isometric cloud infrastructure illustration" width="1200" height="800" loading="lazy" decoding="async" style={{width: "100%", height: "100%", objectFit: "cover", display: "block"} as import('react').CSSProperties} /></div>
<div style={{padding: "16px 16px 16px 0", display: "flex", flexDirection: "column", gap: "16px"} as import('react').CSSProperties} className="dc-row">
<span style={{fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", color: "var(--ac-text)"} as import('react').CSSProperties}>CLOUD &amp; AUTOMATION</span>
<h2 style={{margin: "0", fontSize: "32px", lineHeight: "1.2", fontWeight: "600", letterSpacing: "-0.03em"} as import('react').CSSProperties}>[Project title]</h2>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.6", color: "var(--muted)"} as import('react').CSSProperties}>[One-sentence description of the project.]</p>
<dl style={{margin: "0", display: "grid", gridTemplateColumns: "96px 1fr", gap: "10px 16px", fontSize: "15px", lineHeight: "1.5"} as import('react').CSSProperties} className="dc-grid"><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>Problem</dt><dd style={{margin: "0"} as import('react').CSSProperties}>[Business problem]</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>Solution</dt><dd style={{margin: "0"} as import('react').CSSProperties}>[What we built]</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>Results</dt><dd style={{margin: "0"} as import('react').CSSProperties}>[Verified results only]</dd></dl>
<ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "13px", fontWeight: "500"} as import('react').CSSProperties} className="dc-row"><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[Tech]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[Tech]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[Tech]</li></ul>
<a href="#case-study" style={{alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", fontWeight: "600", textDecoration: "underline", textUnderlineOffset: "4px"} as import('react').CSSProperties}>View case study<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></a>
</div>
</article>

</div>
</section>

<section id="case-study" aria-labelledby="cs-title" style={{background: "var(--black)", color: "var(--white)", padding: "112px 0"} as import('react').CSSProperties} data-reveal="">
<div style={{maxWidth: "1080px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "40px"} as import('react').CSSProperties} className="dc-row">
<div style={{display: "flex", flexDirection: "column", gap: "16px"} as import('react').CSSProperties} className="dc-row">
<p style={{margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--ac-dark)"} as import('react').CSSProperties}>Case study layout</p>
<h2 id="cs-title" style={{margin: "0", fontSize: "clamp(36px, 4.2vw, 60px)", lineHeight: "1.05", fontWeight: "600", letterSpacing: "-0.03em"} as import('react').CSSProperties}>[Project title]</h2>
<p style={{margin: "0", fontSize: "18px", lineHeight: "1.6", color: "var(--dark-muted)"} as import('react').CSSProperties}>[Client or anonymised description, if permitted] · [Category] · [Year]</p>
</div>
<div className="img-frame" style={{width: "100%", aspectRatio: "16 / 9", borderRadius: "28px", background: "var(--neutral)", position: "relative", overflow: "hidden"} as import('react').CSSProperties}><img src="/images/work-hero.jpg" alt="Analytics dashboard on a laptop" width="1200" height="800" loading="lazy" decoding="async" style={{width: "100%", height: "100%", objectFit: "cover", display: "block"} as import('react').CSSProperties} /></div>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "32px"} as import('react').CSSProperties} className="dc-grid">
<div style={{display: "flex", flexDirection: "column", gap: "10px"} as import('react').CSSProperties} className="dc-row"><h3 style={{margin: "0", fontSize: "20px", fontWeight: "600"} as import('react').CSSProperties}>The challenge</h3><p style={{margin: "0", fontSize: "16px", lineHeight: "1.65", color: "var(--dark-muted)"} as import('react').CSSProperties}>[What wasn't working, who it affected, and why it mattered to the business.]</p></div>
<div style={{display: "flex", flexDirection: "column", gap: "10px"} as import('react').CSSProperties} className="dc-row"><h3 style={{margin: "0", fontSize: "20px", fontWeight: "600"} as import('react').CSSProperties}>Our approach</h3><p style={{margin: "0", fontSize: "16px", lineHeight: "1.65", color: "var(--dark-muted)"} as import('react').CSSProperties}>[Discovery findings, options considered, and why this solution was chosen.]</p></div>
<div style={{display: "flex", flexDirection: "column", gap: "10px"} as import('react').CSSProperties} className="dc-row"><h3 style={{margin: "0", fontSize: "20px", fontWeight: "600"} as import('react').CSSProperties}>What we built</h3><p style={{margin: "0", fontSize: "16px", lineHeight: "1.65", color: "var(--dark-muted)"} as import('react').CSSProperties}>[The solution in plain language, plus the key technical decisions.]</p></div>
</div>
<svg role="img" aria-label="Software architecture diagram" viewBox="0 0 900 360" style={{width: "100%", aspectRatio: "2/1", borderRadius: "28px", background: "var(--dark)"} as import('react').CSSProperties}><g fill="var(--ac-soft)" stroke="var(--ac)" strokeWidth="3"><rect x="35" y="130" width="160" height="90" rx="14"></rect><rect x="260" y="130" width="160" height="90" rx="14"></rect><rect x="485" y="55" width="160" height="90" rx="14"></rect><rect x="485" y="205" width="160" height="90" rx="14"></rect><rect x="710" y="130" width="155" height="90" rx="14"></rect></g><g fill="var(--ink)" fontSize="20" textAnchor="middle"><text x="115" y="182">Client</text><text x="340" y="182">API gateway</text><text x="565" y="107">Services</text><text x="565" y="257">Data / AI</text><text x="787" y="182">Cloud</text></g><path d="M195 175h65m160 0h65m160-45 65 45m-65 45 65-45" stroke="var(--ac)" strokeWidth="4" fill="none"></path></svg>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "16px"} as import('react').CSSProperties} className="dc-grid">
<div style={{padding: "28px", borderRadius: "28px", background: "var(--ac)", color: "var(--ac-on)", display: "flex", flexDirection: "column", gap: "12px"} as import('react').CSSProperties} className="dc-row"><h3 style={{margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase"} as import('react').CSSProperties}>Results</h3><p style={{margin: "0", fontSize: "17px", lineHeight: "1.6"} as import('react').CSSProperties}>[Verified outcomes only — with how they were measured.]</p></div>
<div style={{padding: "28px", borderRadius: "28px", background: "var(--dark)", border: "1px solid var(--color-rgba-255-255-255-08)", display: "flex", flexDirection: "column", gap: "12px"} as import('react').CSSProperties} className="dc-row"><h3 style={{margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--color-a1a1aa)"} as import('react').CSSProperties}>Technology</h3><ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "13px"} as import('react').CSSProperties} className="dc-row"><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--color-rgba-255-255-255-08)"} as import('react').CSSProperties}>[Tech]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--color-rgba-255-255-255-08)"} as import('react').CSSProperties}>[Tech]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--color-rgba-255-255-255-08)"} as import('react').CSSProperties}>[Tech]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--color-rgba-255-255-255-08)"} as import('react').CSSProperties}>[Tech]</li></ul></div>
</div>
</div>
</section>

<section aria-labelledby="cta-title" style={{background: "var(--white)", padding: "112px 0"} as import('react').CSSProperties} data-reveal="">
<div style={{maxWidth: "1272px", margin: "0 auto", padding: "0 24px"} as import('react').CSSProperties}>
<div style={{borderRadius: "28px", border: "1px solid color-mix(in srgb, var(--ac) 16%, var(--white))", backgroundColor: "color-mix(in srgb, var(--ac) 4%, var(--white))", backgroundImage: "radial-gradient(ellipse 80% 90% at 50% 120%, color-mix(in srgb, var(--ac) 30%, var(--white)) 0%, color-mix(in srgb, var(--ac) 10%, transparent) 45%, transparent 75%), radial-gradient(color-mix(in srgb, var(--ac) 12%, transparent) 1px, transparent 1px)", backgroundSize: "100% 100%, 22px 22px", padding: "clamp(48px, 6vw, 80px) clamp(24px, 5vw, 64px)", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "20px"} as import('react').CSSProperties} className="dc-row">
<h2 id="cta-title" style={{margin: "0", fontSize: "clamp(34px, 4.2vw, 60px)", lineHeight: "1", fontWeight: "650", letterSpacing: "-0.045em"} as import('react').CSSProperties}>Your project <span className="it" style={{color: "var(--ac-display)"} as import('react').CSSProperties}>could be next.</span></h2>
<p style={{margin: "0", maxWidth: "560px", fontSize: "18px", lineHeight: "1.6", color: "var(--muted)"} as import('react').CSSProperties}>Tell us what you want to build, automate or take to production.</p>
<div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px"} as import('react').CSSProperties} className="dc-row">
<Link className="btn btn-red" href="/contact">Start a Project<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></Link>
<Link className="btn btn-white" href="/services">View Services</Link>
</div>
</div>
</div>
</section>
</>; }
