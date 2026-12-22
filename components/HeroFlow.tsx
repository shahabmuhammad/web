'use client';
import {useEffect,useRef,useState} from 'react';
import {run} from './heroScene';
import s from './HomeStudio.module.css';

export default function HeroFlow({ar}:{ar:boolean}){
  const canvas=useRef<HTMLCanvasElement>(null),film=useRef<ReturnType<typeof run>|null>(null);
  const [playing,setPlaying]=useState(true);
  useEffect(()=>{
    const f=film.current=run(canvas.current!,ar);
    // Visitors who ask for less motion get a still picture, and can press play.
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){setPlaying(false);f.still()}
    return f.stop;
  },[ar]);
  function toggle(){film.current?.play(!playing);setPlaying(!playing)}
  return <figure className={s.figure}>
    <canvas ref={canvas} role="img" aria-label={ar
      ?'رسم متحرك: نعلّم الذكاء الاصطناعي عملك، فيجيب عن أسئلة عملائك ويدير سير عملك، وندمجه في موقعك أو تطبيقك أو نظامك.'
      :'Animation: we teach AI your business. It answers your customers and runs your workflow, and we build it into your website, app or CRM.'}/>
    <button type="button" className={s.play} onClick={toggle} aria-label={playing?(ar?'إيقاف الحركة':'Pause animation'):(ar?'تشغيل الحركة':'Play animation')}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d={playing?'M2 1h3v12H2zM9 1h3v12H9z':'M3 1l9 6-9 6z'}/></svg>
    </button>
  </figure>;
}
