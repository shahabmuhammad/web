'use client';
import {useEffect,useRef,useState} from 'react';
import {run} from './heroScene';
import s from './HomeStudio.module.css';

const SCENES=[
  ['Learn','يتعلّم','AI that knows your business, from your own documents and experience.','ذكاء اصطناعي يعرف عملك من مستنداتك وخبرتك.'],
  ['Answer','يجيب','Ask it a question and get an answer from your own files.','اسأله، فيجيبك من ملفاتك.'],
  ['Automate','يؤتمت','It does the repeated steps, and you approve the result.','ينجز الخطوات المتكررة، وأنت توافق على النتيجة.'],
  ['Build','يبني','We build the website, dashboard, app or CRM around it.','ونطوّر حوله الموقع أو لوحة التحكم أو التطبيق أو نظام العملاء.'],
];

export default function HeroFlow({ar}:{ar:boolean}){
  const canvas=useRef<HTMLCanvasElement>(null),bars=useRef<HTMLDivElement>(null);
  const film=useRef<ReturnType<typeof run>|null>(null);
  const [scene,setScene]=useState(0),[playing,setPlaying]=useState(true);
  useEffect(()=>{
    const f=film.current=run(canvas.current!,ar,(now,progress)=>{
      setScene(now);
      bars.current?.querySelectorAll('i').forEach((bar,i)=>{bar.style.transform=`scaleX(${i===now?progress:0})`});
    });
    // Visitors who ask for less motion get still scenes, and can press Play.
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){setPlaying(false);f.play(false);f.go(0)}
    return f.stop;
  },[ar]);
  function toggle(){film.current?.play(!playing);setPlaying(!playing)}
  return <figure className={s.figure}>
    <canvas ref={canvas} role="img" aria-label={ar
      ?'رسم متحرك: تدخل مستندات الشركة وخبرتها إلى الذكاء الاصطناعي، فيجيب عن الأسئلة منها، وينجز خطوات العمل، ويشغّل موقعًا ولوحة تحكم وتطبيقًا ونظام عملاء.'
      :'Animation: a business’s documents and know-how go into an AI, which answers questions from them, runs a workflow, and powers a website, dashboard, mobile app and CRM.'}/>
    <div className={s.steps} ref={bars}>{SCENES.map(([en,arabic],i)=>
      <button type="button" key={en} aria-current={i===scene?'step':undefined} onClick={()=>film.current?.go(i)}>{ar?arabic:en}<i/></button>)}
    </div>
    <figcaption><span>{SCENES[scene][ar?3:2]}</span>
      <button type="button" className={s.play} onClick={toggle}>{playing?(ar?'إيقاف':'Pause'):(ar?'تشغيل':'Play')}</button>
    </figcaption>
  </figure>;
}
