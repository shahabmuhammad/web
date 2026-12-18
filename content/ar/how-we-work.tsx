import Link from 'next/link';
import { PRICES, formatPrice } from '../../lib/pricing';
import '../method.css';

export default function PageContent(){return <div className="method">
<section data-reveal="" className="hero compact ruled">
<p className="eyebrow">طريقة عملنا / الوضوح قبل التعقيد</p><h1>التزامات محددة.<br /><em>وتقدم ملموس.</em></h1>
<p>تعرف من ينفذ العمل، وما القرار التالي، وما تكلفة مواصلة التنفيذ.</p></section>
<section data-reveal="" className="ruled process">
<aside className="side-panel">
<p className="section-no">§01 / خمس خطوات</p></aside><div>
<ol className="steps timeline">
<li><b>01</b><strong>أسبوع الاكتشاف</strong>
<p>نفهم المستخدمين والقيود والمخاطر. والمخرج نطاق عمل مكتوب وسجل للقرارات.</p></li>
<li><b>02</b><strong>عرض سعر ثابت</strong>
<p>نحدد أسعار مراحل العمل المتفق عليها ونسجل الافتراضات قبل التنفيذ.</p></li>
<li><b>03</b><strong>دورات عمل (سبرنت) من أسبوعين</strong>
<p>راجع الشيفرة والبرمجيات العاملة، وتواصل مباشرةً مع المهندس.</p></li>
<li><b>04</b><strong>الإطلاق</strong>
<p>نجهز أدلة التشغيل والتنبيهات وخطة التراجع وتسليم المسؤولية.</p></li>
<li><b>05</b><strong>الدعم</strong>
<p>احتفظ بخبرة النظام لدى الفريق الذي أطلقه.</p></li></ol>
<p className="guarantee">الأسبوع الأول بلا مخاطرة: إذا لم يمنحك الاكتشاف خطة مفيدة، يمكنك التوقف عند هذا الحد. ونعفيك من رسوم الاكتشاف.</p></div></section>
<section data-reveal="" className="ruled pricing">
<aside className="side-panel">
<p className="section-no">§02 / نماذج التعاون</p></aside><div>
<h2>اختر نموذج التعاون<br />الذي يناسب مستوى المخاطر.</h2>
<label className="currency-label" htmlFor="currency">عملة العرض <select id="currency"><option>AED</option><option>SAR</option><option>USD</option></select></label><div className="price-lines">
<p><span>أسبوع اكتشاف بسعر ثابت</span><span dir="ltr" data-price="discovery">{formatPrice(PRICES.discovery, "AED")}</span></p>
<p><span>الحد الأدنى من المنتج (MVP) · ابتداءً من</span><span dir="ltr" data-price="mvp">{formatPrice(PRICES.mvp, "AED")}</span></p>
<p><span>مهندس مخصص · شهريًا، ابتداءً من</span><span dir="ltr" data-price="dedicated">{formatPrice(PRICES.dedicated, "AED")}</span></p>
<p><span>إثبات قيمة RAG · ابتداءً من</span><span dir="ltr" data-price="ragPoc">{formatPrice(PRICES.ragPoc, "AED")}</span></p>
<p><span>موقع WordPress · ابتداءً من</span><span dir="ltr" data-price="wordpress">{formatPrice(PRICES.wordpress, "AED")}</span></p>
<p><span>استشارات · للساعة، ابتداءً من</span><span dir="ltr" data-price="hourly">{formatPrice(PRICES.hourly, "AED")}</span></p></div>
<p>تُصدر الفواتير وفق المراحل المتفق عليها. ويُحدَّد في العرض السعر والعملة وطريقة الدفع.</p></div></section>
<section data-reveal="" className="ruled faq">
<aside className="side-panel">
<p className="section-no">§03 / الأسئلة الشائعة</p></aside><div>
<h2>التنفيذ والمخاطر<br />والملكية.</h2>
<details><summary>ماذا يشمل أسبوع الاكتشاف؟</summary>
<p>مقابلات مع أصحاب القرار، ومراجعة الشيفرة أو البيانات ذات الصلة، ونطاق عمل مكتوب، وتقييم للمخاطر، وعرض سعر ثابت للمرحلة التالية.</p></details>
<details><summary>هل يمكننا التوقف بعد الاكتشاف؟</summary>
<p>نعم. مخرجات الأسبوع ملك لكم ويمكنكم الاستفادة منها. وإذا لم ينتج عنه خطة مفيدة، يُعفى عنكم رسم الاكتشاف بموجب ضماننا الخالي من المخاطر.</p></details>
<details><summary>كيف يعالج عرض السعر الثابت الأمور غير المعروفة؟</summary>
<p>نوثّق الافتراضات والاستثناءات مع عرض السعر. وأي معلومات جديدة تُعالج كطلب تغيير، مع توضيح أثرها في التكلفة والجدول الزمني قبل بدء العمل.</p></details>
<details><summary>كيف تعمل دورات العمل (سبرنت) الممتدة أسبوعين عبر المناطق الزمنية؟</summary>
<p>نتفق على فترة تداخل يومية، ونتبادل تحديثًا كتابيًا موجزًا، ونعرض برنامجًا عاملًا عند نهاية كل دورة عمل.</p></details>
<details><summary>لمن تعود ملكية الشيفرة المصدرية والملكية الفكرية؟</summary>
<p>ينص العقد على نقل ملكية المشروع الفكرية إليكم بعد السداد. ويُنفّذ العمل في مستودعكم منذ اليوم الأول.</p></details>
<details><summary>هل يمكننا البدء باتفاقية عدم إفصاح (NDA)؟</summary>
<p>نعم. اطلبوا اتفاقية عدم إفصاح متبادلة قبل المكالمة الأولى، وسنرسلها إليكم لمراجعتها.</p></details>
<details><summary>هل تقدمون الدعم للبرمجيات القائمة؟</summary>
<p>نعم. نراجع مسار النشر والاختبارات ومخاطر بيئة الإنتاج، ثم نضع خطة تغييرات آمنة ومحددة النطاق.</p></details>
<details><summary>كيف يكون الدعم بعد الإطلاق؟</summary>
<p>اختاروا رصيدًا شهريًا من ساعات العمل أو خطة دعم بأوقات استجابة محددة. ويظل المهندسون الذين بنوا النظام متاحين لكم.</p></details>
<details><summary>هل يمكنكم العمل مع فريق الامتثال لدينا؟</summary>
<p>نعم. يمكننا توثيق تدفقات البيانات وفترات الاحتفاظ بها وضوابط الوصول، ودعم المراجعات المتعلقة بـ GDPR/DPA أو HIPAA. ولا ندّعي امتلاك شهادات اعتماد.</p></details>
<details><summary>كيف تتم المدفوعات الدولية؟</summary>
<p>نتفق على العملة ومراحل الدفع في العرض. ونؤكد قنوات الدفع عبر الحدود والمعالجة الضريبية قبل بدء العمل.</p></details></div></section>
<section data-reveal="" className="closing ruled"><div>
<h2>ابدؤوا بأسبوع واحد.</h2>
<p>ستخرجون بخطة واضحة، حتى إن قررتم تنفيذها مع جهة أخرى.</p></div><div><Link className="button" href="/ar/contact">اطلبوا أسبوع الاكتشاف ↗</Link></div></section></div>; }
