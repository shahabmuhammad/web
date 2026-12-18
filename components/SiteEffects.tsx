'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { formatPrice, PRICES } from '../lib/pricing';
import { initVisuals } from '../lib/visuals';

export default function SiteEffects(){
  const pathname=usePathname();
  useEffect(()=>{
    const cleanupVisuals=initVisuals();
    const cleanups:(()=>void)[]=[]; const timers:number[]=[]; const rafs:number[]=[]; const observers:IntersectionObserver[]=[];
    const listen=(target:EventTarget,type:string,fn:EventListener,opts?:AddEventListenerOptions)=>{target.addEventListener(type,fn,opts);cleanups.push(()=>target.removeEventListener(type,fn,opts));};
    const later=(fn:()=>void,ms:number)=>{const id=window.setTimeout(fn,ms);timers.push(id);return id;};
    const every=(fn:()=>void,ms:number)=>{const id=window.setInterval(fn,ms);timers.push(id);};
    const addObserver=(io:IntersectionObserver)=>observers.push(io);
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches, lang=document.documentElement.lang, ar=lang==='ar';
    const qs=<T extends Element>(s:string,root:ParentNode=document)=>Array.from(root.querySelectorAll<T>(s));
    const q=<T extends Element>(s:string,root:ParentNode=document)=>root.querySelector<T>(s);
    const nav=q<HTMLButtonElement>('.nav-toggle');
    if(nav){
      const close=()=>{nav.setAttribute('aria-expanded','false');q('#main-nav')?.classList.remove('is-open')};
      close();
      listen(document,'keydown',e=>{if((e as KeyboardEvent).key==='Escape'&&nav.getAttribute('aria-expanded')==='true'){close();nav.focus()}});
      listen(document,'click',e=>{if(!(e.target instanceof Element && e.target.closest('.nav-toggle')))close()});
      qs<HTMLAnchorElement>('#studio-links a').forEach(link=>{if(link.pathname===pathname)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')});
      const toggle=()=>{const open=nav.getAttribute('aria-expanded')==='true';nav.setAttribute('aria-expanded',String(!open));q('#main-nav')?.classList.toggle('is-open',!open);};listen(nav,'click',toggle);}
    qs<HTMLDetailsElement>('details').forEach(item=>listen(item,'toggle',()=>{if(item.open)qs<HTMLDetailsElement>('details[open]').forEach(other=>{if(other!==item)other.open=false;});}));
    qs<HTMLImageElement>('img').forEach(img=>{const fail=()=>img.classList.add('img-missing');listen(img,'error',fail);if(img.complete&&img.naturalWidth===0)fail();});
    const filters=qs<HTMLButtonElement>('.filter'), cards=qs<HTMLElement>('[data-category]'), count=q<HTMLElement>('[data-project-count]');
    const categoryOf=(button:HTMLButtonElement)=>{const declared=button.dataset.filter||button.dataset.category||'';if(declared)return declared.toLowerCase();const label=(button.textContent||'').toLowerCase();if(/all/.test(label))return'all';if(/ai/.test(label))return'ai';if(/web/.test(label))return'web';if(/mobile/.test(label))return'mobile';return(['all','ai','web','mobile','cloud'][filters.indexOf(button)]||'cloud');};
    const applyFilter=(selected:string,active:HTMLButtonElement)=>{filters.forEach(button=>{const on=button===active;button.classList.toggle('is-on',on);button.setAttribute('aria-pressed',String(on));});let visible=0;cards.forEach(card=>{card.hidden=selected!=='all'&&(card.dataset.category||'').toLowerCase()!==selected;if(!card.hidden)visible++;});if(count)count.textContent=`Showing ${visible} ${visible===1?'project':'projects'}`;};
    filters.forEach(button=>listen(button,'click',()=>applyFilter(categoryOf(button),button)));const initial=filters.find(button=>button.getAttribute('aria-pressed')==='true')||filters[0];if(initial&&cards.length)applyFilter(categoryOf(initial),initial);
    const form=q<HTMLFormElement>('form'), draft=q<HTMLElement>('#draft');
    if(form && draft){
      const preview=draft.querySelector('textarea')!,status=draft.querySelector('p')!;
      listen(form,'input',()=>{draft.hidden=true});
      listen(form,'submit',event=>{
        event.preventDefault();
        const description=form.querySelector<HTMLTextAreaElement>('[name=message]')!;
        if(description.value.trim().length<20){
          description.setCustomValidity(ar?'اكتب 20 حرفًا على الأقل':'Please enter at least 20 characters.');
          description.reportValidity();
          listen(description,'input',()=>description.setCustomValidity(''),{once:true});
          return;
        }
        const data=new FormData(form);
        const lines=Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input[id],select[id]')).map(field=>
          (field.labels?.[0]?.textContent||field.name)+' — '+(field instanceof HTMLSelectElement?field.selectedOptions[0].text:field.value)
        );
        if(data.has('nda')) lines.push(ar?'أحتاج إلى اتفاقية عدم إفصاح':'NDA required');
        preview.value=[...lines,'',description.value].join('\n');
        draft.querySelector('a')!.href='mailto:hello@aisrtix.com?subject=Project%20enquiry&body='+encodeURIComponent(preview.value);
        draft.hidden=false;
        status.textContent=ar?'المسودة جاهزة ولم تُرسل بعد.':'Draft ready. No email has been sent.';
        preview.focus();
      });
      listen(draft.querySelector('button')!,'click',async ()=>{
        try{await navigator.clipboard.writeText(preview.value);status.textContent=ar?'تم النسخ':'Brief copied.'}
        catch{preview.select();status.textContent=ar?'انسخ النص المحدد':'Copy the selected text.'}
      });
    }
    const languageLink=q<HTMLAnchorElement>(`a[hreflang="${ar?'en':'ar'}"]`);
    if(languageLink){const clean=pathname.replace(/^\/ar(?=\/|$)/,'')||'/';languageLink.href=ar?clean:`/ar${clean==='/'?'':clean}`;}
    const select=q<HTMLSelectElement>('#currency'); const storageKey=ar?'aisrtix-currency-ar':'aisrtix-currency'; const allowed=ar?['AED','SAR','USD']:['USD','EUR','GBP','AED','SAR','PKR'];
    let currency=''; try{currency=localStorage.getItem(storageKey)||'';}catch{}
    if(!allowed.includes(currency)){const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'';currency=ar?'AED':zone==='Asia/Dubai'?'AED':zone==='Asia/Riyadh'?'SAR':zone==='Europe/London'?'GBP':zone.startsWith('Europe/')?'EUR':zone==='Asia/Karachi'?'PKR':'USD';}
    let activeSelect=select;
    if(ar&&!activeSelect&&q('.price-lines')){const label=document.createElement('label');label.className='currency-label';label.htmlFor='currency';label.append(document.createTextNode('العملة '));activeSelect=document.createElement('select');activeSelect.id='currency';activeSelect.setAttribute('aria-label','العملة');['AED','SAR','USD'].forEach(code=>{const o=document.createElement('option');o.value=code;o.textContent=code;activeSelect!.append(o);});label.append(activeSelect);q('.price-lines')?.before(label);}
    const renderPrices=()=>qs<HTMLElement>('[data-price]').forEach(el=>{const key=el.dataset.price||'';if(PRICES[key]!==undefined)el.textContent=formatPrice(PRICES[key],currency);});
    if(activeSelect){activeSelect.value=currency;listen(activeSelect,'change',()=>{currency=activeSelect!.value;try{localStorage.setItem(storageKey,currency);}catch{}renderPrices();});} renderPrices();
    qs<HTMLTableElement>('table').forEach(table=>{const labels=qs('thead th',table).map(x=>x.textContent?.trim()||'');qs<HTMLTableRowElement>('tbody tr',table).forEach(row=>Array.from(row.cells).forEach((cell,i)=>{if(labels[i])cell.dataset.label=labels[i];}));});
    const clocks=q<HTMLElement>('[data-clocks]'); if(clocks){const fmt=(z:string)=>new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:z}).format(new Date());const tick=()=>{const z=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';clocks.textContent=ar?`توقيتك ${fmt(z)} · توقيتنا ${fmt('Asia/Karachi')} · 4 ساعات تداخل مع لندن`:`Your time ${fmt(z)} · Our time ${fmt('Asia/Karachi')} · 4h overlap with London`;};tick();every(tick,60000);}
    const reveal=qs<HTMLElement>('[data-reveal]'); const showAll=()=>reveal.forEach(el=>el.classList.add('is-visible'));
    if(reduce||!('IntersectionObserver'in window))showAll();else{const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){(e.target as HTMLElement).classList.add('is-visible');io.unobserve(e.target);}}),{threshold:0,rootMargin:'0px 0px -10% 0px'});reveal.forEach((el,i)=>{el.style.setProperty('--i',String(i%6));io.observe(el);});addObserver(io);later(showAll,3000);}
    const header=q<HTMLElement>('.site-header'); let navFrame=0; const onScroll=()=>{if(navFrame)return;navFrame=requestAnimationFrame(()=>{header?.classList.toggle('is-scrolled',scrollY>40);navFrame=0;});};listen(window,'scroll',onScroll,{passive:true});onScroll();
    const panels=qs<HTMLElement>('.side-panel'); const updatePanels=()=>{panels.forEach(panel=>{const section=panel.closest('section');if(!section)return;const r=section.getBoundingClientRect();panel.style.setProperty('--p',String(Math.max(0,Math.min(1,(innerHeight-r.top)/(r.height+innerHeight))).toFixed(3)));});};listen(window,'scroll',updatePanels,{passive:true});updatePanels();
    qs<HTMLElement>('.rotator').forEach(el=>{const words=(el.dataset.words||'').split('|').filter(Boolean);if(reduce||words.length<2)return;let i=0;every(()=>{el.classList.add('out');later(()=>{i=(i+1)%words.length;el.textContent=words[i];el.classList.remove('out');el.classList.add('in');requestAnimationFrame(()=>el.classList.remove('in'));},350);},2800);});
    qs<HTMLElement>('[data-count]').forEach(el=>{const target=el.querySelector<HTMLElement>('.ph')||el;const final=el.dataset.countFormat||target.textContent?.trim()||'';if(reduce||!('IntersectionObserver'in window)){target.textContent=final;return;}const number=Number(el.dataset.count),io=new IntersectionObserver(entries=>{if(!entries.some(e=>e.isIntersecting))return;const start=performance.now();const step=(now:number)=>{const p=Math.min(1,(now-start)/1200),v=Math.round(number*(1-Math.pow(1-p,3)));target.textContent=p===1?final:number>=1000000?(v/1000000).toFixed(v<10000000?1:0)+'M':String(v);if(p<1)rafs.push(requestAnimationFrame(step));};rafs.push(requestAnimationFrame(step));io.disconnect();},{threshold:0,rootMargin:'0px 0px -10% 0px'});io.observe(el);addObserver(io);});
    const bars=qs<HTMLElement>('[data-bar]');if(reduce||!('IntersectionObserver'in window))bars.forEach(b=>b.classList.add('grown'));else if(bars.length){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){bars.forEach((b,i)=>later(()=>b.classList.add('grown'),i*80));io.disconnect();}},{rootMargin:'0px 0px -10% 0px'});if(bars[0].closest('.impact-chart'))io.observe(bars[0].closest('.impact-chart')!);addObserver(io);}
    qs<HTMLCanvasElement>('.fx-dots').forEach(canvas=>{const ctx=canvas.getContext('2d');if(!ctx)return;let w=0,h=0,dpr=1,active=false,frame=0,t=0,pointer={x:-999,y:-999};const draw=()=>{ctx.clearRect(0,0,w,h);for(let y=12;y<h;y+=13)for(let x=10;x<w;x+=13){const n=(Math.sin(x*.018+t*.00025)+Math.cos(y*.022-t*.0002)+Math.sin((x+y)*.009+t*.00014))/6+.5,dist=Math.hypot(pointer.x-x,pointer.y-y),glow=Math.max(0,1-dist/170)*.12;ctx.fillStyle=`rgba(255,255,255,${Math.min(.35,.18+n*.17+glow)})`;ctx.beginPath();ctx.arc(x,y,1,0,Math.PI*2);ctx.fill();}};const resize=()=>{const r=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw();};const loop=(now:number)=>{if(!active||document.hidden)return;t=now;draw();frame=requestAnimationFrame(loop);};const io=new IntersectionObserver(es=>{active=es.some(e=>e.isIntersecting);if(active&&!reduce&&!document.hidden)frame=requestAnimationFrame(loop);else cancelAnimationFrame(frame);});io.observe(canvas);addObserver(io);listen(canvas,'pointermove',((e:PointerEvent)=>{const r=canvas.getBoundingClientRect();pointer={x:e.clientX-r.left,y:e.clientY-r.top};if(!active||reduce)draw();}) as EventListener,{passive:true});listen(window,'resize',resize,{passive:true});listen(document,'visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(frame);else if(active&&!reduce)frame=requestAnimationFrame(loop);});resize();if(reduce)draw();});
    const timeline=q<HTMLElement>('.timeline');if(timeline){const update=()=>{const r=timeline.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight-r.top)/(r.height+innerHeight*.2)));timeline.style.setProperty('--tl-progress',String(p));timeline.querySelectorAll('li').forEach((li,i)=>li.classList.toggle('tl-visible',p>(i+.35)/timeline.children.length));};listen(window,'scroll',update,{passive:true});update();}
    if(matchMedia('(hover:hover) and (pointer:fine)').matches)qs<HTMLElement>('.card,.service-list li,.price-lines,.closing form,.work-case').forEach(el=>listen(el,'pointermove',((e:PointerEvent)=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',`${e.clientX-r.left}px`);el.style.setProperty('--my',`${e.clientY-r.top}px`);el.style.setProperty('--glow','.13');}) as EventListener,{passive:true}));

    return ()=>{cleanupVisuals();observers.forEach(o=>o.disconnect());cleanups.forEach(fn=>fn());timers.forEach(id=>{clearTimeout(id);clearInterval(id);});rafs.forEach(cancelAnimationFrame);if(navFrame)cancelAnimationFrame(navFrame);};
  },[pathname]);
  return null;
}
