import Link from 'next/link';
import Headline from './Headline';
import HeroFlow from './HeroFlow';
import s from './HomeStudio.module.css';
import { CTA_LABEL } from './blocks';
import { aiPath } from '../lib/aiPages';

const paths: [string, string, string, string, [string, string][]][] = [
 ['Automate work with AI','/ai-solutions','AI assistants and agents that answer, qualify, book and update your systems, with a person approving what matters.','M3 8h16l-5-5M21 16H5l5 5',
  [['AI chat assistants',aiPath('chat-assistants')],['Workflow automation',aiPath('workflow-automation')],['AI sales and CRM agents',aiPath('sales-agents')]]],
 ['Build or fix a web product','/services','Web apps, SaaS, portals, websites and stores. New builds, or finishing one that stalled.','M3 4h18v16H3zM3 9h18M7 6v1',
  [['Custom web apps, SaaS and MVPs','/services#web-apps'],['Integrations and APIs','/services#integrations'],['Rescue, fix and finish','/services#rescue']]],
];

const projects=[['Water Me Right','/images/project-water-me-right'],['StatClash','/images/project-statclash']];

export default function Studio(){
 const arrow=<span aria-hidden="true">↗</span>;
 return <div className={s.studio}>
  <div className={s.wrap}>
    <div className={s.hero}>
      <div>
        <Headline/>
        <p>We build AI agents, automation and web apps that connect to the systems your business already uses. After launch, we stay to keep them running.</p>
        <div className={s.links}><Link href="/contact">{CTA_LABEL} {arrow}</Link><Link href="#paths">See what we build {arrow}</Link></div>
      </div>
      <HeroFlow/>
    </div>
    <div id="paths" className={s.split}>
      <div><h2>Two ways we help</h2></div>
      <div className={s.paths}>{paths.map(([name,url,text,d,items])=><div key={name} className={s.path}>
        <Link className={s.offer} href={url}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={d}/></svg>{name}{arrow}</Link>
        <p>{text}</p>
        <ul>{items.map(([label,href])=><li key={href}><Link href={href}>{label}</Link></li>)}</ul>
      </div>)}</div>
    </div>
    <div id="work" className={s.work}>
      <h2>Selected projects</h2>
      <div className={s.photos}>{projects.map(([name,file])=><Link href="/work" key={name}><img src={`${file}-800.webp`} srcSet={`${file}-480.webp 480w, ${file}-800.webp 800w, ${file}-1248.webp 1248w`} sizes="(max-width:800px) 90vw, 44vw" width={1248} height={832} loading="lazy" decoding="async" alt={name+' project screenshot'}/>{name} {arrow}</Link>)}</div>
    </div>
  </div>
 </div>
}
