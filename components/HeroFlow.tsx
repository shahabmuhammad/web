'use client';
import {useEffect,useRef,useState} from 'react';
import {run} from './heroScene';
import s from './HomeStudio.module.css';

const LINES=[
  ['learned by AI.','يتعلّمها الذكاء الاصطناعي.'],
  ['answering questions.','تجيب عن الأسئلة.'],
  ['running workflows.','تدير سير العمل.'],
  ['built into apps and sites.','داخل تطبيقاتك ومواقعك.'],
];

export default function HeroFlow({ar}:{ar:boolean}){
  const canvas=useRef<HTMLCanvasElement>(null),film=useRef<ReturnType<typeof run>|null>(null);
  const [scene,setScene]=useState(0),[playing,setPlaying]=useState(true);
  useEffect(()=>{
    const f=film.current=run(canvas.current!,ar,setScene);
    // Visitors who ask for less motion get a still picture, and can press play.
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){setPlaying(false);f.still()}
    return f.stop;
  },[ar]);
  function toggle(){film.current?.play(!playing);setPlaying(!playing)}
  return <figure className={s.figure}>
    <canvas ref={canvas} role="img" aria-label={ar
      ?'رسم متحرك: يقرأ الذكاء الاصطناعي مستندًا، فتتحول المعرفة إلى إجابة في محادثة، ثم إلى سير عمل، ثم إلى تطبيق.'
      :'Animation: AI reads a document, and that knowledge becomes a chat answer, then a workflow, then an app.'}/>
    <figcaption aria-hidden="true">{ar?'معرفتك،':'Your knowledge,'}<span key={scene}>{LINES[scene][ar?1:0]}</span></figcaption>
    <button type="button" className={s.play} onClick={toggle} aria-label={playing?(ar?'إيقاف الحركة':'Pause animation'):(ar?'تشغيل الحركة':'Play animation')}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d={playing?'M2 1h3v12H2zM9 1h3v12H9z':'M3 1l9 6-9 6z'}/></svg>
    </button>
  </figure>;
}
