import Link from 'next/link';

function Wordmark({ar}:{ar:boolean}) {
  return <Link className="wordmark" href={ar?'/ar':'/'} aria-label={ar?'الرئيسية AISRTIX':'AISRTIX home'} dir="ltr">
    <svg aria-hidden="true" width="33" height="32" viewBox="0 0 36 32" fill="#ef4924"><path d="M0 31 14 1h8L8 31zm12 0L24 5l4 9-8 17zm12 0 6-13 6 13z"/></svg>
    AISRTIX
  </Link>
}

function Arrow(){
  return <svg className="diagonal" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 17 17 3M4 3h13v13"/></svg>
}

const links = [
  ['/work','Work','أعمالنا'], ['/services','Services','خدماتنا'], ['/ai-solutions','AI solutions','حلول الذكاء الاصطناعي'],
  ['/how-we-work','Process','منهجيتنا'], ['/about','About','من نحن']
]

export function Header({ar}:{ar:boolean}){
  const root=ar?'/ar':''
  return <header className="studio-bar"><div className="studio-width">
    <Wordmark ar={ar}/>
    <nav id="main-nav" aria-label={ar?'القائمة الرئيسية':'Primary'}>
      <button type="button" aria-label={ar?'القائمة':'Toggle navigation'} className="nav-toggle" aria-controls="studio-links" aria-expanded="false"><span/><span/></button>
      <ul id="studio-links">{links.map(([path,en,arabic])=><li key={path}><Link href={root+path}>{ar?arabic:en}</Link></li>)}</ul>
    </nav>
    <div className="tools">
      <a className="language" href={ar?'/':'/ar'} hrefLang={ar?'en':'ar'} lang={ar?'en':'ar'}>
        <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true"><circle cx="10" cy="10" r="8.5"/><ellipse cx="10" cy="10" rx="3.6" ry="8.5"/><path d="M1 10h18"/></svg>
        {ar?'English':'العربية'}
      </a>
      <Link className="inquiry" href={root+'/contact'}>{ar?'تواصل معنا':'Get in touch'}<Arrow/></Link>
    </div>
  </div></header>
}

export function Footer({ar}:{ar:boolean}){
  const root=ar?'/ar':''
  return <footer className="studio-foot"><div className="studio-width">
    <Link href={root+'/contact'} className="foot-inquiry">{ar?'لنناقش مشروعك':'Discuss your project'}<Arrow/></Link>
    <div className="foot-base"><Wordmark ar={ar}/><nav aria-label={ar?'روابط':'Footer'}>{links.map(([path,en,arabic])=><Link key={path} href={root+path}>{ar?arabic:en}</Link>)}</nav>
      <small dir="ltr">© AISRTIX 2026</small>
    </div>
  </div></footer>
}
