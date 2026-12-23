import Link from 'next/link';

function Wordmark() {
  return <Link className="wordmark" href="/" aria-label="AISRTIX home" dir="ltr">
    <svg aria-hidden="true" width="33" height="32" viewBox="0 0 36 32" fill="#ef4924"><path d="M0 31 14 1h8L8 31zm12 0L24 5l4 9-8 17zm12 0 6-13 6 13z"/></svg>
    AISRTIX
  </Link>
}

function Arrow(){
  return <svg className="diagonal" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 17 17 3M4 3h13v13"/></svg>
}

const links = [
  ['/work','Work'], ['/services','Services'], ['/ai-solutions','AI solutions'],
  ['/how-we-work','Process'], ['/about','About']
]

export function Header(){
  return <header className="studio-bar"><div className="studio-width">
    <Wordmark/>
    <nav id="main-nav" aria-label="Primary">
      <button type="button" aria-label="Toggle navigation" className="nav-toggle" aria-controls="studio-links" aria-expanded="false"><span/><span/></button>
      <ul id="studio-links">{links.map(([path,label])=><li key={path}><Link href={path}>{label}</Link></li>)}</ul>
    </nav>
    <div className="tools">
      <Link className="inquiry" href="/contact">Get in touch<Arrow/></Link>
    </div>
  </div></header>
}

export function Footer(){
  return <footer className="studio-foot"><div className="studio-width">
    <Link href="/contact" className="foot-inquiry">Start a project<Arrow/></Link>
    <div className="foot-base"><Wordmark/><nav aria-label="Footer">{[...links,['/privacy','Privacy']].map(([path,label])=><Link key={path} href={path}>{label}</Link>)}</nav>
      <small dir="ltr">© AISRTIX 2026</small>
    </div>
  </div></footer>
}
