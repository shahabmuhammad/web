'use client';
import {useEffect,useRef} from 'react';
import s from './HomeStudio.module.css';

// The main headline deletes itself and types the next line, on a loop. Each line has three short rows,
// at most 7.2em wide, so it fits a phone and never changes the height of the page.
const LINES=[
  'AI agents that\nanswer your\ncustomers',
  'Workflows that\nclear your\nadmin work',
  'Software that\nworks with\nyour tools',
  'Software that\nbrings your\nidea to life',
  'Web apps that\nfit the way\nyou work',
];
const ROW=1.04; // the line height of the headline in HomeStudio.module.css
const TYPE=42,ERASE=18,HOLD=2400; // milliseconds a letter, and how long a finished line stays

export default function Headline(){
  const box=useRef<HTMLDivElement>(null),words=useRef<HTMLSpanElement>(null),dot=useRef<HTMLElement>(null);
  useEffect(()=>{
    const live=box.current!,out=words.current!,end=dot.current!,letter=document.createRange();
    let line=0,text=LINES[0],timer=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,loaded=false;
    // The dot follows the last letter. It is moved with a transform, which browsers don't count as the page jumping.
    const show=(value:string)=>{
      text=value;out.textContent=value;
      let x=0;
      if(value){
        letter.setStart(out.firstChild!,value.length-1);letter.setEnd(out.firstChild!,value.length);
        x=(letter.getBoundingClientRect().right-live.getBoundingClientRect().left)/parseFloat(getComputedStyle(live).fontSize);
      }
      end.style.transform=`translate(${x.toFixed(3)}em,${(value.split('\n').length-1)*ROW}em)`;
    };
    const wait=(ms:number)=>{clearTimeout(timer);if(playing&&visible&&loaded)timer=window.setTimeout(step,ms)};
    function step(){
      const target=LINES[(line+1)%LINES.length];
      if(target.startsWith(text)){
        const next=text.length+1;
        show(target.slice(0,target[next-1]==='\n'?next+1:next)); // a new row starts with its first letter
        if(text!==target)return wait(TYPE);
        line=(line+1)%LINES.length;
        return wait(HOLD);
      }
      show(text.slice(0,-1).trimEnd());
      wait(ERASE);
    }
    // The real h1 stays on the page for search engines and screen readers. This copy is drawn over it.
    const start=()=>{
      if(!live.hidden)return;
      live.hidden=false;show(text);live.parentElement!.dataset.live='';
    };
    const sync=()=>{
      if(playing&&loaded){start();wait(HOLD)}else{clearTimeout(timer);if(!live.hidden)show(LINES[line])}
    };
    const ready=()=>{loaded=true;sync()};
    if(document.readyState==='complete')ready();else addEventListener('load',ready,{once:true});
    // The pause button of the animation beside it stops the headline too.
    const pressed=(e:Event)=>{playing=(e as CustomEvent<boolean>).detail;sync()};
    addEventListener('hero-motion',pressed);
    const watch=new IntersectionObserver(entries=>{
      const now=entries[entries.length-1].isIntersecting;
      if(now!==visible){visible=now;wait(HOLD)}
    });
    watch.observe(live.parentElement!);
    return ()=>{clearTimeout(timer);removeEventListener('load',ready);removeEventListener('hero-motion',pressed);watch.disconnect()};
  },[]);
  return <div className={s.headline}>
    <h1 id="hero-title">AI agents that<br/>answer your<br/>customers<b>.</b></h1>
    <div ref={box} className={s.rewrite} aria-hidden="true" hidden><span ref={words}/><b ref={dot}>.</b></div>
  </div>;
}
