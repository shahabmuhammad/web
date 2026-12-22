import Link from 'next/link';
import HeroFlow from './HeroFlow';
import s from './HomeStudio.module.css';

const offers=[
 ['Prototype to production','من النموذج الأولي إلى الإطلاق','services#production','M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5'],
 ['AI integration','دمج الذكاء الاصطناعي','ai-solutions#llm','M3 12h18M12 3v18M5 5l14 14M5 19L19 5'],
 ['Agents & automation','الوكلاء والأتمتة','ai-solutions#agents','M3 8h16l-5-5M21 16H5l5 5'],
 ['Web applications','تطبيقات الويب','services#software','M3 4h18v16H3zM3 9h18M7 6v1'],
 ['Mobile applications','تطبيقات الجوال','services#software','M6 2h12v20H6zM10 18h4'],
 ['Cloud & DevOps','السحابة وعمليات التطوير','services#cloud','M3 18h14a5 5 0 0 0 0-10A7 7 0 0 0 4 11a4 4 0 0 0 0 7']
];
export default function Studio({ar=false}:{ar?:boolean}){
 const t=(en:string,arabic:string)=>ar?arabic:en;
 const path=(page:string)=> (ar?'/ar/':'/')+page;
 const arrow=<span aria-hidden="true">{ar?'↖':'↗'}</span>;
 return <div className={s.studio}>
  <div className={s.wrap}>
    <div className={s.hero}>
      <div>
        <div className={s.tag}>{t('Software & AI engineering','هندسة البرمجيات والذكاء الاصطناعي')}</div>
        <h1 id="hero-title">{t('From first','من أول')}<br/>{t('prototype','نموذج أولي')}<br/>{t('to launch','إلى الإطلاق')}<b>.</b></h1>
        <p>{t('We build web and mobile products, connect AI to the tools you use, and keep your software running in the cloud.','نطوّر تطبيقات الويب والجوال، وندمج الذكاء الاصطناعي في أدواتك، وندير تشغيل برمجياتك على السحابة.')}</p>
        <div className={s.links}><Link href={path('contact')}>{t('Start a project','ابدأ مشروعك')} {arrow}</Link><Link href={path('work')}>{t('Explore our work','تصفّح أعمالنا')} {arrow}</Link></div>
      </div>
      <HeroFlow ar={ar}/>
    </div>
    <div id="services" className={s.split}>
      <div><div className={s.tag}>{t('Expertise','خبراتنا')}</div><h2>{t('What we build','ما نطوّره')}</h2></div>
      <div>{offers.map(([name,arabic,url,d],i)=><Link id={i===1?'ai-solutions':i===5?'technology':undefined} className={s.offer} key={name} href={path(url)}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={d}/></svg>{t(name,arabic)}{arrow}</Link>)}</div>
    </div>
    <div id="work" className={s.work}>
      <div className={s.tag}>{t('Portfolio','أعمالنا')}</div>
      <h2>{t('Selected projects','مشاريع مختارة')}</h2>
      <div className={s.photos}>{['Water Me Right','StatClash'].map((name,i)=><Link href={path('work')} key={name}><img src={'/images/project-'+(i?'statclash':'water-me-right')+'.jpg'} alt=""/>{name} {arrow}</Link>)}</div>
    </div>
    <div className={s.split} id="about"><div><div className={s.tag}>{t('The studio','فريقنا')}</div><h2>{t('How we work','طريقة عملنا')}</h2></div>
    <div><p id="process">{t('We start with your sketch, prototype or existing code. Together we agree on scope and milestones. You see working software at regular demos, then we deploy and monitor it on Azure, AWS or Google Cloud.','نبدأ من فكرتك أو نموذجك الأولي أو الكود الحالي. نتفق على نطاق العمل ومراحله ونعرض عليك نسخة تعمل في كل مرحلة، ثم ننشر المنتج ونتابع أداءه على Azure أو AWS أو Google Cloud.')}</p>
    <div className={s.links}><Link href={path('about')}>{t('Meet Aisrtix','تعرّف علينا')} {arrow}</Link><Link href={path('ai-solutions')}>{t('AI solutions','حلول الذكاء الاصطناعي')} {arrow}</Link></div></div></div>
  </div>
 </div>
}

