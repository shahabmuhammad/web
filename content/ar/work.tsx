import Link from 'next/link';
export default function PageContent(){return <>
<section aria-labelledby="page-title" style={{position: "relative", overflow: "hidden", backgroundColor: "var(--neutral)", backgroundImage: "linear-gradient(180deg, transparent 40%, var(--neutral) 100%), repeating-linear-gradient(90deg, var(--color-rgba-255-255-255-0) 0 92px, var(--color-rgba-255-255-255-3) 92px 184px), linear-gradient(90deg, var(--s1) 0%, var(--s2) 22%, var(--s3) 42%, var(--s4) 60%, var(--s5) 67%, var(--s6) 79%, var(--s7) 90%, var(--s1) 100%)", padding: "168px 0 88px"} as import('react').CSSProperties} data-reveal="">
<div style={{maxWidth: "1272px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px"} as import('react').CSSProperties} className="dc-row">
<p style={{margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--ac-text)"} as import('react').CSSProperties}>أعمالنا</p>
<h1 id="page-title" style={{margin: "0", maxWidth: "1000px", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "0.98", fontWeight: "600", letterSpacing: "-0.03em", textWrap: "balance"} as import('react').CSSProperties}>هندسة حقيقية. <span className="it" style={{color: "var(--ac-display)", fontSize: "1.1em"} as import('react').CSSProperties}>حلول عملية.</span></h1>
<p style={{margin: "0", maxWidth: "680px", fontSize: "clamp(17px, 1.5vw, 20.736px)", lineHeight: "1.45", color: "var(--muted)"} as import('react').CSSProperties}>تعرض كل دراسة حالة تحدي الأعمال، وما بنيناه، والتقنيات المستخدمة، والنتائج التي يمكن التحقق منها.</p>
</div>
</section>

<section aria-label="دراسات الحالة" style={{background: "var(--white)", padding: "96px 0 112px"} as import('react').CSSProperties} data-reveal="">
<div style={{maxWidth: "1272px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "32px"} as import('react').CSSProperties} className="dc-row">
<div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px"} as import('react').CSSProperties} className="dc-row">
<div role="group" aria-label="تصفية دراسات الحالة" style={{display: "flex", flexWrap: "wrap", gap: "8px"} as import('react').CSSProperties} className="dc-row">

<button type="button" className="filter is-on" aria-pressed="true">الكل</button>

<button type="button" className="filter" aria-pressed="false">حلول الذكاء الاصطناعي</button>

<button type="button" className="filter" aria-pressed="false">تطبيقات الويب</button>

<button type="button" className="filter" aria-pressed="false">تطبيقات الجوال</button>

<button type="button" className="filter" aria-pressed="false">السحابة والأتمتة</button>

</div>
<p style={{margin: "0", fontSize: "15px", color: "var(--muted)"} as import('react').CSSProperties} aria-live="polite" data-project-count="">عرض 4 مشاريع</p>
</div>
<p style={{margin: "0", padding: "14px 18px", borderRadius: "16px", background: "var(--ac-soft)", color: "var(--ac-soft-text)", fontSize: "15px"} as import('react').CSSProperties}>دراسات حالة (نص مؤقت) — استبدلوها بمشاريع حقيقية ولقطات شاشة ونتائج موثقة. لا تنشروا أسماء عملاء أو أرقاماً مختلقة أبداً.</p>


<article data-category="ai" className="case" style={{background: "var(--neutral)", borderRadius: "28px", padding: "16px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "16px 32px", alignItems: "center"} as import('react').CSSProperties}>
<div className="img-frame" style={{width: "100%", minHeight: "320px", height: "100%", borderRadius: "20px", background: "var(--neutral)", position: "relative", overflow: "hidden"} as import('react').CSSProperties}><img src="/images/project-ai-assistant.jpg" alt="مساعد ذكاء اصطناعي يجيب مع الاستشهاد بالمصادر" width="1200" height="800" loading="lazy" decoding="async" style={{width: "100%", height: "100%", objectFit: "cover", display: "block"} as import('react').CSSProperties} /></div>
<div style={{padding: "16px 16px 16px 0", display: "flex", flexDirection: "column", gap: "16px"} as import('react').CSSProperties} className="dc-row">
<span style={{fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", color: "var(--ac-text)"} as import('react').CSSProperties}>حلول الذكاء الاصطناعي</span>
<h2 style={{margin: "0", fontSize: "32px", lineHeight: "1.2", fontWeight: "600", letterSpacing: "-0.03em"} as import('react').CSSProperties}>[عنوان المشروع]</h2>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.6", color: "var(--muted)"} as import('react').CSSProperties}>[وصف موجز للمشروع في جملة واحدة.]</p>
<dl style={{margin: "0", display: "grid", gridTemplateColumns: "96px 1fr", gap: "10px 16px", fontSize: "15px", lineHeight: "1.5"} as import('react').CSSProperties} className="dc-grid"><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>التحدي</dt><dd style={{margin: "0"} as import('react').CSSProperties}>(التحدي التجاري)</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>الحل</dt><dd style={{margin: "0"} as import('react').CSSProperties}>(ما نفذناه)</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>النتائج</dt><dd style={{margin: "0"} as import('react').CSSProperties}>(النتائج المثبتة فقط)</dd></dl>
<ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "13px", fontWeight: "500"} as import('react').CSSProperties} className="dc-row"><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[التقنيات]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[التقنيات]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[التقنيات]</li></ul>
<a href="#case-study" style={{alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", fontWeight: "600", textDecoration: "underline", textUnderlineOffset: "4px"} as import('react').CSSProperties}>اطّلع على دراسة الحالة<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></a>
</div>
</article>



<article data-category="web" className="case" style={{background: "var(--neutral)", borderRadius: "28px", padding: "16px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "16px 32px", alignItems: "center"} as import('react').CSSProperties}>
<div className="img-frame" style={{width: "100%", minHeight: "320px", height: "100%", borderRadius: "20px", background: "var(--neutral)", position: "relative", overflow: "hidden"} as import('react').CSSProperties}><img src="/images/project-water-me-right.jpg" alt="تطبيق للتذكير بري النباتات على هاتف" width="1200" height="800" loading="lazy" decoding="async" style={{width: "100%", height: "100%", objectFit: "cover", display: "block"} as import('react').CSSProperties} /></div>
<div style={{padding: "16px 16px 16px 0", display: "flex", flexDirection: "column", gap: "16px"} as import('react').CSSProperties} className="dc-row">
<span style={{fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", color: "var(--ac-text)"} as import('react').CSSProperties}>تطبيقات الويب</span>
<h2 style={{margin: "0", fontSize: "32px", lineHeight: "1.2", fontWeight: "600", letterSpacing: "-0.03em"} as import('react').CSSProperties}>[عنوان المشروع]</h2>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.6", color: "var(--muted)"} as import('react').CSSProperties}>[وصف موجز للمشروع في جملة واحدة.]</p>
<dl style={{margin: "0", display: "grid", gridTemplateColumns: "96px 1fr", gap: "10px 16px", fontSize: "15px", lineHeight: "1.5"} as import('react').CSSProperties} className="dc-grid"><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>التحدي</dt><dd style={{margin: "0"} as import('react').CSSProperties}>(التحدي التجاري)</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>الحل</dt><dd style={{margin: "0"} as import('react').CSSProperties}>(ما نفذناه)</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>النتائج</dt><dd style={{margin: "0"} as import('react').CSSProperties}>(النتائج المثبتة فقط)</dd></dl>
<ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "13px", fontWeight: "500"} as import('react').CSSProperties} className="dc-row"><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[التقنيات]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[التقنيات]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[التقنيات]</li></ul>
<a href="#case-study" style={{alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", fontWeight: "600", textDecoration: "underline", textUnderlineOffset: "4px"} as import('react').CSSProperties}>اطّلع على دراسة الحالة<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></a>
</div>
</article>



<article data-category="mobile" className="case" style={{background: "var(--neutral)", borderRadius: "28px", padding: "16px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "16px 32px", alignItems: "center"} as import('react').CSSProperties}>
<div className="img-frame" style={{width: "100%", minHeight: "320px", height: "100%", borderRadius: "20px", background: "var(--neutral)", position: "relative", overflow: "hidden"} as import('react').CSSProperties}><img src="/images/project-statclash.jpg" alt="لوحة إحصاءات رياضية على حاسوب محمول وهاتف" width="1200" height="800" loading="lazy" decoding="async" style={{width: "100%", height: "100%", objectFit: "cover", display: "block"} as import('react').CSSProperties} /></div>
<div style={{padding: "16px 16px 16px 0", display: "flex", flexDirection: "column", gap: "16px"} as import('react').CSSProperties} className="dc-row">
<span style={{fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", color: "var(--ac-text)"} as import('react').CSSProperties}>تطبيقات الهواتف</span>
<h2 style={{margin: "0", fontSize: "32px", lineHeight: "1.2", fontWeight: "600", letterSpacing: "-0.03em"} as import('react').CSSProperties}>[عنوان المشروع]</h2>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.6", color: "var(--muted)"} as import('react').CSSProperties}>[وصف موجز للمشروع في جملة واحدة.]</p>
<dl style={{margin: "0", display: "grid", gridTemplateColumns: "96px 1fr", gap: "10px 16px", fontSize: "15px", lineHeight: "1.5"} as import('react').CSSProperties} className="dc-grid"><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>التحدي</dt><dd style={{margin: "0"} as import('react').CSSProperties}>(التحدي التجاري)</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>الحل</dt><dd style={{margin: "0"} as import('react').CSSProperties}>(ما نفذناه)</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>النتائج</dt><dd style={{margin: "0"} as import('react').CSSProperties}>(النتائج المثبتة فقط)</dd></dl>
<ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "13px", fontWeight: "500"} as import('react').CSSProperties} className="dc-row"><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[التقنيات]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[التقنيات]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[التقنيات]</li></ul>
<a href="#case-study" style={{alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", fontWeight: "600", textDecoration: "underline", textUnderlineOffset: "4px"} as import('react').CSSProperties}>اطّلع على دراسة الحالة<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></a>
</div>
</article>



<article data-category="cloud" className="case" style={{background: "var(--neutral)", borderRadius: "28px", padding: "16px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "16px 32px", alignItems: "center"} as import('react').CSSProperties}>
<div className="img-frame" style={{width: "100%", minHeight: "320px", height: "100%", borderRadius: "20px", background: "var(--neutral)", position: "relative", overflow: "hidden"} as import('react').CSSProperties}><img src="/images/project-cloud-platform.jpg" alt="رسم توضيحي متساوي القياس لبنية تحتية سحابية" width="1200" height="800" loading="lazy" decoding="async" style={{width: "100%", height: "100%", objectFit: "cover", display: "block"} as import('react').CSSProperties} /></div>
<div style={{padding: "16px 16px 16px 0", display: "flex", flexDirection: "column", gap: "16px"} as import('react').CSSProperties} className="dc-row">
<span style={{fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", color: "var(--ac-text)"} as import('react').CSSProperties}>السحابة والأتمتة</span>
<h2 style={{margin: "0", fontSize: "32px", lineHeight: "1.2", fontWeight: "600", letterSpacing: "-0.03em"} as import('react').CSSProperties}>[عنوان المشروع]</h2>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.6", color: "var(--muted)"} as import('react').CSSProperties}>[وصف موجز للمشروع في جملة واحدة.]</p>
<dl style={{margin: "0", display: "grid", gridTemplateColumns: "96px 1fr", gap: "10px 16px", fontSize: "15px", lineHeight: "1.5"} as import('react').CSSProperties} className="dc-grid"><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>التحدي</dt><dd style={{margin: "0"} as import('react').CSSProperties}>(التحدي التجاري)</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>الحل</dt><dd style={{margin: "0"} as import('react').CSSProperties}>(ما نفذناه)</dd><dt style={{color: "var(--muted)"} as import('react').CSSProperties}>النتائج</dt><dd style={{margin: "0"} as import('react').CSSProperties}>(النتائج المثبتة فقط)</dd></dl>
<ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "13px", fontWeight: "500"} as import('react').CSSProperties} className="dc-row"><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[التقنيات]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[التقنيات]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--white)"} as import('react').CSSProperties}>[التقنيات]</li></ul>
<a href="#case-study" style={{alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", fontWeight: "600", textDecoration: "underline", textUnderlineOffset: "4px"} as import('react').CSSProperties}>اطّلع على دراسة الحالة<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></a>
</div>
</article>

</div>
</section>

<section id="case-study" aria-labelledby="cs-title" style={{background: "var(--black)", color: "var(--white)", padding: "112px 0"} as import('react').CSSProperties} data-reveal="">
<div style={{maxWidth: "1080px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "40px"} as import('react').CSSProperties} className="dc-row">
<div style={{display: "flex", flexDirection: "column", gap: "16px"} as import('react').CSSProperties} className="dc-row">
<p style={{margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--ac-dark)"} as import('react').CSSProperties}>تصميم دراسة الحالة</p>
<h2 id="cs-title" style={{margin: "0", fontSize: "clamp(36px, 4.2vw, 60px)", lineHeight: "1.05", fontWeight: "600", letterSpacing: "-0.03em"} as import('react').CSSProperties}>[عنوان المشروع]</h2>
<p style={{margin: "0", fontSize: "18px", lineHeight: "1.6", color: "var(--dark-muted)"} as import('react').CSSProperties}>[اسم العميل أو وصف مجهّل، إن كان مسموحاً] · [الفئة] · [السنة]</p>
</div>
<div className="img-frame" style={{width: "100%", aspectRatio: "16 / 9", borderRadius: "28px", background: "var(--neutral)", position: "relative", overflow: "hidden"} as import('react').CSSProperties}><img src="/images/work-hero.jpg" alt="لوحة تحليلات على حاسوب محمول" width="1200" height="800" loading="lazy" decoding="async" style={{width: "100%", height: "100%", objectFit: "cover", display: "block"} as import('react').CSSProperties} /></div>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "32px"} as import('react').CSSProperties} className="dc-grid">
<div style={{display: "flex", flexDirection: "column", gap: "10px"} as import('react').CSSProperties} className="dc-row"><h3 style={{margin: "0", fontSize: "20px", fontWeight: "600"} as import('react').CSSProperties}>التحدي</h3><p style={{margin: "0", fontSize: "16px", lineHeight: "1.65", color: "var(--dark-muted)"} as import('react').CSSProperties}>[ما الذي لم يكن يعمل، ومن تأثر به، ولماذا كان مهماً للأعمال.]</p></div>
<div style={{display: "flex", flexDirection: "column", gap: "10px"} as import('react').CSSProperties} className="dc-row"><h3 style={{margin: "0", fontSize: "20px", fontWeight: "600"} as import('react').CSSProperties}>نهجنا</h3><p style={{margin: "0", fontSize: "16px", lineHeight: "1.65", color: "var(--dark-muted)"} as import('react').CSSProperties}>[نتائج أسبوع الاكتشاف، والخيارات التي دُرست، وأسباب اختيار هذا الحل.]</p></div>
<div style={{display: "flex", flexDirection: "column", gap: "10px"} as import('react').CSSProperties} className="dc-row"><h3 style={{margin: "0", fontSize: "20px", fontWeight: "600"} as import('react').CSSProperties}>ما بنيناه</h3><p style={{margin: "0", fontSize: "16px", lineHeight: "1.65", color: "var(--dark-muted)"} as import('react').CSSProperties}>[شرح مبسط للحل، مع أبرز القرارات التقنية.]</p></div>
</div>
<svg role="img" aria-label="مخطط معمارية البرمجيات" viewBox="0 0 900 360" style={{width: "100%", aspectRatio: "2/1", borderRadius: "28px", background: "var(--dark)"} as import('react').CSSProperties}><g fill="var(--ac-soft)" stroke="var(--ac)" strokeWidth="3"><rect x="35" y="130" width="160" height="90" rx="14"></rect><rect x="260" y="130" width="160" height="90" rx="14"></rect><rect x="485" y="55" width="160" height="90" rx="14"></rect><rect x="485" y="205" width="160" height="90" rx="14"></rect><rect x="710" y="130" width="155" height="90" rx="14"></rect></g><g fill="var(--ink)" fontSize="20" textAnchor="middle"><text x="115" y="182">Client</text><text x="340" y="182">API gateway</text><text x="565" y="107">Services</text><text x="565" y="257">Data / AI</text><text x="787" y="182">Cloud</text></g><path d="M195 175h65m160 0h65m160-45 65 45m-65 45 65-45" stroke="var(--ac)" strokeWidth="4" fill="none"></path></svg>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "16px"} as import('react').CSSProperties} className="dc-grid">
<div style={{padding: "28px", borderRadius: "28px", background: "var(--ac)", color: "var(--ac-on)", display: "flex", flexDirection: "column", gap: "12px"} as import('react').CSSProperties} className="dc-row"><h3 style={{margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase"} as import('react').CSSProperties}>النتائج</h3><p style={{margin: "0", fontSize: "17px", lineHeight: "1.6"} as import('react').CSSProperties}>[النتائج الموثقة فقط، مع توضيح كيفية قياسها.]</p></div>
<div style={{padding: "28px", borderRadius: "28px", background: "var(--dark)", border: "1px solid var(--color-rgba-255-255-255-08)", display: "flex", flexDirection: "column", gap: "12px"} as import('react').CSSProperties} className="dc-row"><h3 style={{margin: "0", fontSize: "12px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--color-a1a1aa)"} as import('react').CSSProperties}>التقنيات</h3><ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "13px"} as import('react').CSSProperties} className="dc-row"><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--color-rgba-255-255-255-08)"} as import('react').CSSProperties}>[التقنيات]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--color-rgba-255-255-255-08)"} as import('react').CSSProperties}>[التقنيات]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--color-rgba-255-255-255-08)"} as import('react').CSSProperties}>[التقنيات]</li><li style={{padding: "6px 12px", borderRadius: "9999px", background: "var(--color-rgba-255-255-255-08)"} as import('react').CSSProperties}>[التقنيات]</li></ul></div>
</div>
</div>
</section>

<section aria-labelledby="cta-title" style={{background: "var(--white)", padding: "112px 0"} as import('react').CSSProperties} data-reveal="">
<div style={{maxWidth: "1272px", margin: "0 auto", padding: "0 24px"} as import('react').CSSProperties}>
<div style={{borderRadius: "28px", border: "1px solid color-mix(in srgb, var(--ac) 16%, var(--white))", backgroundColor: "color-mix(in srgb, var(--ac) 4%, var(--white))", backgroundImage: "radial-gradient(ellipse 80% 90% at 50% 120%, color-mix(in srgb, var(--ac) 30%, var(--white)) 0%, color-mix(in srgb, var(--ac) 10%, transparent) 45%, transparent 75%), radial-gradient(color-mix(in srgb, var(--ac) 12%, transparent) 1px, transparent 1px)", backgroundSize: "100% 100%, 22px 22px", padding: "clamp(48px, 6vw, 80px) clamp(24px, 5vw, 64px)", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "20px"} as import('react').CSSProperties} className="dc-row">
<h2 id="cta-title" style={{margin: "0", fontSize: "clamp(34px, 4.2vw, 60px)", lineHeight: "1", fontWeight: "650", letterSpacing: "-0.045em"} as import('react').CSSProperties}>قد يكون مشروعكم <span className="it" style={{color: "var(--ac-display)"} as import('react').CSSProperties}>التالي.</span></h2>
<p style={{margin: "0", maxWidth: "560px", fontSize: "18px", lineHeight: "1.6", color: "var(--muted)"} as import('react').CSSProperties}>أخبرونا بما تريدون بناءه أو أتمتته أو نقله إلى الإنتاج.</p>
<div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px"} as import('react').CSSProperties} className="dc-row">
<Link className="btn btn-red" href="/ar/contact">ابدأ مشروعًا<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"></path></svg></Link>
<Link className="btn btn-white" href="/ar/services">استعرضوا الخدمات</Link>
</div>
</div>
</div>
</section>
</>; }
