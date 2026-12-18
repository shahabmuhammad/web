const mini:Record<string,string>={
  orbit:'<circle cx="100" cy="70" r="38"/><circle cx="100" cy="70" r="5"/><circle cx="138" cy="70" r="5"/>',
  bars:'<path d="M35 112V82M60 112V54M85 112V70M110 112V38M135 112V62M160 112V48"/>',
  nodes:'<path d="M40 45L100 30 155 55 120 108 55 100Z"/><circle cx="40" cy="45" r="6"/><circle cx="100" cy="30" r="6"/><circle cx="155" cy="55" r="6"/><circle cx="120" cy="108" r="6"/><circle cx="55" cy="100" r="6"/>',
  wave:'<path d="M20 72c18-45 35 45 53 0s35-45 53 0 35 45 54 0"/>',
  grid:'<path d="M45 30v80M75 30v80M105 30v80M135 30v80M30 45h120M30 75h120M30 105h120"/>',
  pulse:'<path d="M20 75h35l12-32 22 60 18-43 12 15h45"/>',
  flow:'<path d="M35 40h90l-20 25 20 25H35l20 20"/>',
  globe:'<circle cx="100" cy="70" r="42"/><ellipse cx="100" cy="70" rx="19" ry="42"/><path d="M59 70h82M67 48h66M67 92h66"/>'
};
export function initVisuals():()=>void {
  const observers:IntersectionObserver[]=[];const frames:number[]=[];
  document.querySelectorAll<HTMLElement>('.mini-visual[data-visual]').forEach((el,index)=>{const kind=el.dataset.visual||'';if(!mini[kind])return;el.innerHTML=`<svg viewBox="0 0 200 140" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.24)" stroke-width="1"><path d="M15 20H185M15 120H185"/></g><g class="mini-shape mini-${kind}" fill="none" stroke="var(--accent)" stroke-width="2">${mini[kind]}</g></svg>`;const shape=el.querySelector<SVGGElement>('.mini-shape');if(!shape)return;let active=false;const draw=()=>{if(!active||document.hidden)return;shape.style.transform=`translateY(${Math.sin(performance.now()/900+index)*3}px)`;frames.push(requestAnimationFrame(draw));};if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const io=new IntersectionObserver(entries=>{active=entries.some(e=>e.isIntersecting);if(active)frames.push(requestAnimationFrame(draw));});io.observe(el);observers.push(io);});
  const page=location.pathname.split('/').filter(Boolean).pop()||'index';const hero=document.querySelector<HTMLElement>('.hero-visual');
  if(hero){const label=({services:'AISRTIX',product:'SHIP PRODUCT',scale:'p95 180ms',ai:'GROUNDED ANSWERS',mobile:'MOBILE RELEASE',web:'WEB PRODUCT',work:'3M USERS','how-we-work':'DISCOVERY → LAUNCH',about:'PKT · GST · CET · EST',contact:'MESSAGE SENT','404':'404',index:'AISRTIX'} as Record<string,string>)[page]||'AISRTIX';hero.innerHTML=`<svg viewBox="0 0 440 300" role="presentation" aria-hidden="true"><rect x="42" y="35" width="356" height="230" rx="14" fill="#090d0b" stroke="var(--line)"/><path d="M72 210h296M72 160h296M72 110h296" fill="none" stroke="rgba(255,255,255,.22)" stroke-dasharray="5 8"/><path d="M76 205l54-45 49 16 52-66 45 22 54-48 40 24" fill="none" stroke="var(--accent)" stroke-width="3"/><circle cx="130" cy="160" r="5" fill="var(--accent)"/><circle cx="231" cy="110" r="5" fill="var(--accent)"/><circle cx="370" cy="79" r="5" fill="var(--accent)"/><text x="78" y="248" fill="var(--text-2)" font-family="JetBrains Mono,monospace" font-size="12">${label.replaceAll('&','&amp;').replaceAll('<','&lt;')}</text></svg>`;}
  return ()=>{observers.forEach(o=>o.disconnect());frames.forEach(cancelAnimationFrame);};
}
