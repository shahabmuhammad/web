import Link from 'next/link';
import HeroFlow from './HeroFlow';
import s from './HomeStudio.module.css';

const offers=[
 ['Prototype to production','services#production','M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5'],
 ['AI integration','ai-solutions#llm','M3 12h18M12 3v18M5 5l14 14M5 19L19 5'],
 ['Agents & automation','ai-solutions#agents','M3 8h16l-5-5M21 16H5l5 5'],
 ['Web applications','services#software','M3 4h18v16H3zM3 9h18M7 6v1'],
 ['Mobile applications','services#software','M6 2h12v20H6zM10 18h4'],
 ['Cloud & DevOps','services#cloud','M3 18h14a5 5 0 0 0 0-10A7 7 0 0 0 4 11a4 4 0 0 0 0 7']
];
export default function Studio(){
 const path=(page:string)=> '/'+page;
 const arrow=<span aria-hidden="true">↗</span>;
 return <div className={s.studio}>
  <div className={s.wrap}>
    <div className={s.hero}>
      <div>
        <h1 id="hero-title">From first<br/>prototype<br/>to launch<b>.</b></h1>
        <p>We build web and mobile products, connect AI to the tools you use, and keep your software running in the cloud.</p>
        <div className={s.links}><Link href={path('contact')}>Start a project {arrow}</Link><Link href={path('work')}>Explore our work {arrow}</Link></div>
      </div>
      <HeroFlow/>
    </div>
    <div id="services" className={s.split}>
      <div><h2>What we build</h2></div>
      <div>{offers.map(([name,url,d],i)=><Link id={i===1?'ai-solutions':i===5?'technology':undefined} className={s.offer} key={name} href={path(url)}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={d}/></svg>{name}{arrow}</Link>)}</div>
    </div>
    <div id="work" className={s.work}>
      <h2>Selected projects</h2>
      <div className={s.photos}>{['Water Me Right','StatClash'].map((name,i)=><Link href={path('work')} key={name}><img src={'/images/project-'+(i?'statclash':'water-me-right')+'.jpg'} alt=""/>{name} {arrow}</Link>)}</div>
    </div>
    <div className={s.split} id="about"><div><h2>How we work</h2></div>
    <div><p id="process">We start with your sketch, prototype or existing code. Together we agree on scope and milestones. You see working software at regular demos, then we deploy and monitor it on Azure, AWS or Google Cloud.</p>
    <div className={s.links}><Link href={path('about')}>Meet Aisrtix {arrow}</Link><Link href={path('ai-solutions')}>AI solutions {arrow}</Link></div></div></div>
  </div>
 </div>
}

