import Link from 'next/link';
export function SiteHeader(){return <><header style={{maxWidth: "1224px", margin: "0 auto", background: "var(--white-94)", WebkitBackdropFilter: "blur(14px)", backdropFilter: "blur(14px)", borderRadius: "16px", boxShadow: "0 10px 30px -8px var(--color-rgba-17-17-17-12), 0 0 0 1px var(--color-rgba-17-17-17-04)", padding: "10px 12px 10px 18px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px 24px"} as import('react').CSSProperties} className="dc-row">
<Link href="/ar" aria-label="AISRTIX — الصفحة الرئيسية" style={{display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", color: "var(--ink)", textDecoration: "none"} as import('react').CSSProperties}>
<span aria-hidden="true" style={{display: "inline-flex", width: "34px", height: "34px", borderRadius: "10px", background: "var(--ac, var(--ac))", alignItems: "center", justifyContent: "center"} as import('react').CSSProperties}><svg width="22" height="22" viewBox="0 0 32 32" fill="none"><path d="M9 25 16 8l7 17" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"></path><circle cx="16" cy="19.5" r="2.6" fill="#FFFFFF"></circle><circle cx="25" cy="8" r="2" fill="#FFFFFF" fillOpacity=".7"></circle></svg></span>
<span style={{display: "flex", flexDirection: "column", lineHeight: "1"} as import('react').CSSProperties} className="dc-row"><span style={{fontSize: "19px", fontWeight: "700", letterSpacing: ".04em"} as import('react').CSSProperties}>AISRTIX</span><span style={{fontSize: "7.5px", fontWeight: "500", letterSpacing: ".42em", color: "var(--muted)", marginTop: "4px"} as import('react').CSSProperties}>الذكاء الاصطناعي · البرمجيات</span></span>
</Link>
<nav className="primary-nav" id="main-nav" aria-label="الرئيسية"><button className="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="فتح/إغلاق قائمة التنقل"><span></span><span></span></button>
<ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "0"} as import('react').CSSProperties} className="dc-row">
<li><Link className="nav-link" href="/ar">الرئيسية</Link></li>
<li><Link className="nav-link" href="/ar/services">الخدمات</Link></li>
<li><Link className="nav-link" href="/ar/ai-solutions">حلول الذكاء الاصطناعي</Link></li>
<li><Link className="nav-link" href="/ar/work">أعمالنا</Link></li>
<li><Link className="nav-link" href="/ar/about">من نحن</Link></li>
<li><Link className="nav-link" href="/ar/contact">تواصل معنا</Link></li><li><Link className="nav-link" href="/" hrefLang="en" lang="en">العربية</Link></li></ul>
</nav>
<Link className="btn btn-red" href="/ar/contact" style={{minHeight: "44px", padding: "0 20px", fontSize: "16px", fontWeight: "400"} as import('react').CSSProperties}>لنتحدث عن مشروعك<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></Link>
</header></>}
export function SiteFooter(){return <><footer style={{fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif", color: "var(--ink)", background: "var(--neutral, var(--color-f5f4fa))", padding: "80px 0 32px"} as import('react').CSSProperties}>
<div style={{maxWidth: "1272px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "56px"} as import('react').CSSProperties} className="dc-row">

<div style={{position: "relative", overflow: "hidden", background: "var(--white)", borderRadius: "28px", padding: "clamp(28px, 4vw, 48px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px"} as import('react').CSSProperties} className="dc-row">
<div aria-hidden="true" style={{position: "absolute", right: "-120px", top: "-160px", width: "420px", height: "420px", borderRadius: "50%", border: "1px solid color-mix(in srgb, var(--ac, var(--ac)) 14%, transparent)", boxShadow: "0 0 0 60px color-mix(in srgb, var(--ac, var(--ac)) 3%, transparent)"} as import('react').CSSProperties}></div>
<span aria-hidden="true" style={{position: "relative", flex: "none", display: "inline-flex", width: "112px", height: "112px", borderRadius: "30px", background: "var(--ac, var(--ac))", alignItems: "center", justifyContent: "center", boxShadow: "0 24px 48px -20px var(--ac, var(--ac))"} as import('react').CSSProperties}><svg width="68" height="68" viewBox="0 0 32 32" fill="none"><path d="M9 25 16 8l7 17" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"></path><circle cx="16" cy="19.5" r="2.5" fill="#FFFFFF"></circle><circle cx="25" cy="8" r="1.9" fill="#FFFFFF" fillOpacity=".7"></circle></svg></span>
<div style={{position: "relative", flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "10px"} as import('react').CSSProperties} className="dc-row">
<p style={{margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--ac-text, var(--color-4b3beb))"} as import('react').CSSProperties}>لنبنِ معًا شيئًا مميزًا</p>
<h2 style={{margin: "0", fontSize: "28.84px", lineHeight: "1.3", fontWeight: "600", letterSpacing: "-0.025em"} as import('react').CSSProperties}>هل أنت مستعد لنقل فكرتك إلى مرحلة الإنتاج؟</h2>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.6", color: "var(--muted)"} as import('react').CSSProperties}>نحوّل الأفكار إلى برمجيات جاهزة للإنتاج، ونسخّر الذكاء الاصطناعي لخدمة أعمالك.</p>
</div>
<Link className="btn btn-line" href="/ar/contact" style={{position: "relative", minHeight: "48px", padding: "0 22px", fontSize: "16px"} as import('react').CSSProperties}>ابدأ مشروعًا<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></Link>
</div>

<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: "40px"} as import('react').CSSProperties} className="dc-grid">
<div style={{display: "flex", flexDirection: "column", gap: "16px", minWidth: "0"} as import('react').CSSProperties} className="dc-row">
<Link href="/ar" aria-label="AISRTIX — الصفحة الرئيسية" style={{display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", color: "var(--ink)", textDecoration: "none", alignSelf: "flex-start"} as import('react').CSSProperties}>
<span aria-hidden="true" style={{display: "inline-flex", width: "32px", height: "32px", borderRadius: "9px", background: "var(--ac, var(--ac))", alignItems: "center", justifyContent: "center"} as import('react').CSSProperties}><svg width="20" height="20" viewBox="0 0 32 32" fill="none"><path d="M9 25 16 8l7 17" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"></path><circle cx="16" cy="19.5" r="2.6" fill="#FFFFFF"></circle><circle cx="25" cy="8" r="2" fill="#FFFFFF" fillOpacity=".7"></circle></svg></span>
<span style={{fontSize: "18px", fontWeight: "700", letterSpacing: ".04em"} as import('react').CSSProperties}>AISRTIX</span>
</Link>
<p style={{margin: "0", maxWidth: "300px", fontSize: "15px", lineHeight: "1.6", color: "var(--muted)"} as import('react').CSSProperties}>ننقل الأفكار إلى الإنتاج، ونُدمج الذكاء الاصطناعي لخفض التكاليف والأعمال المتكررة، ونبني البرمجيات التي تعتمد عليها الشركات.</p>
<div style={{display: "flex", gap: "8px"} as import('react').CSSProperties} className="dc-row">
<a className="foot-icon" href="#linkedin" aria-label="AISRTIX على LinkedIn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"></rect><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"></path></svg></a>
<a className="foot-icon" href="#github" aria-label="AISRTIX على GitHub"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"></path></svg></a>
</div>
</div>
<nav aria-label="الشركة" style={{display: "flex", flexDirection: "column", gap: "14px"} as import('react').CSSProperties} className="dc-row">
<h2 style={{margin: "0 0 2px", fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--ac-text, var(--color-4b3beb))"} as import('react').CSSProperties}>الشركة</h2>
<Link className="foot-link" href="/ar">الرئيسية</Link>
<Link className="foot-link" href="/ar/about">من نحن</Link>
<Link className="foot-link" href="/ar/work">أعمالنا</Link>
<Link className="foot-link" href="/ar/contact">تواصل معنا</Link>
</nav>
<nav aria-label="الخدمات" style={{display: "flex", flexDirection: "column", gap: "14px"} as import('react').CSSProperties} className="dc-row">
<h2 style={{margin: "0 0 2px", fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--ac-text, var(--color-4b3beb))"} as import('react').CSSProperties}>الخدمات</h2>
<a className="foot-link" href="/ar/services#production">من الفكرة إلى الإنتاج</a>
<Link className="foot-link" href="/ar/ai-solutions">دمج الذكاء الاصطناعي &amp; الأتمتة</Link>
<a className="foot-link" href="/ar/services#software">برمجيات مخصصة</a>
<a className="foot-link" href="/ar/services#cloud">السحابة &amp; DevOps</a>
</nav>
<div style={{display: "flex", flexDirection: "column", gap: "14px"} as import('react').CSSProperties} className="dc-row">
<h2 style={{margin: "0 0 2px", fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--ac-text, var(--color-4b3beb))"} as import('react').CSSProperties}>تواصل معنا</h2>
<a className="foot-link" href="#email">[hello@yourdomain.com]</a>
<a className="foot-link" href="#phone">[رقم الهاتف]</a>
<span style={{fontSize: "15px", color: "var(--muted)"} as import('react').CSSProperties}>نعمل مع عملاء حول العالم</span>
</div>
</div>

<div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px 24px", paddingTop: "24px", borderTop: "1px solid var(--color-e4e2ea)", fontSize: "14px", color: "var(--muted)"} as import('react').CSSProperties} className="dc-row">
<span>© 2026 AISRTIX. جميع الحقوق محفوظة.</span>
<div style={{display: "flex", gap: "20px"} as import('react').CSSProperties} className="dc-row"><a className="foot-link" href="#privacy-policy" style={{fontSize: "14px"} as import('react').CSSProperties}>سياسة الخصوصية</a><a className="foot-link" href="#terms" style={{fontSize: "14px"} as import('react').CSSProperties}>الشروط &amp; والأحكام</a></div>
</div>
</div>
</footer></>}
