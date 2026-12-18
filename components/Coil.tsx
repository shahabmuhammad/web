'use client';
import {useRef,useEffect} from 'react';
import s from './HomeStudio.module.css';

export default function Coil({ar}:{ar:boolean}){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const el=ref.current!, c=el.getContext('2d');
    if(!c) return;
    const ctx=c;
    let yaw=.5,pitch=.63,x=0,y=0,pressed=false;
    function render(){
      const size=Math.min(1500, Math.round(el.clientWidth*devicePixelRatio));
      if(!size)return;
      el.width=el.height=size;
      ctx.setTransform(size/600,0,0,size/600,size/2,size/2);
      const cp=Math.cos(pitch),sp=Math.sin(pitch);
      const plates=Array.from({length:108},(_,i)=>{
        const t=i*Math.PI/54,a=t+yaw,r=157+21*Math.cos(3*t);
        const u=r*Math.cos(a),v=r*Math.sin(a),w=66*Math.sin(3*t);
        const dx=-Math.sin(a),dy=Math.cos(a)*cp-1.17*Math.cos(3*t)*sp;
        const dz=Math.cos(a)*sp+1.17*Math.cos(3*t)*cp;
        return {u,v:v*cp-w*sp,z:v*sp+w*cp,angle:Math.atan2(dy,dx),ratio:Math.abs(dz)/Math.hypot(dx,dy,dz),radius:84+15*Math.sin(3*t)};
      }).sort((a,b)=>a.z-b.z);
      for(const p of plates){
        ctx.save();
        ctx.translate(p.u,p.v);
        ctx.rotate(p.angle);
        const a=p.radius,b=4+p.ratio*a,light=Math.sin(p.angle+.8);
        const g=ctx.createLinearGradient(0,-a,0,a);
        g.addColorStop(0,'#ffb08a');g.addColorStop(.09,'#ff5523');g.addColorStop(.5,'#df3111');g.addColorStop(.93,'#7c1907');g.addColorStop(1,'#41170e');
        ctx.scale(1,light<0?-1:1);
        ctx.beginPath();ctx.ellipse(0,0,b,a,0,0,Math.PI*2);
        ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#701904';ctx.lineWidth=2;ctx.stroke();
        ctx.beginPath();ctx.ellipse(0,0,b,a,0,Math.PI,2*Math.PI);
        ctx.strokeStyle='#ff9861';ctx.lineWidth=1.6;ctx.stroke();
        ctx.restore();
      }
    }
    function down(e:PointerEvent){pressed=true;x=e.clientX;y=e.clientY;el.setPointerCapture(e.pointerId)}
    function move(e:PointerEvent){if(pressed){yaw+=(e.clientX-x)*.012;pitch+=(e.clientY-y)*.012;x=e.clientX;y=e.clientY;render()}}
    function up(){pressed=false}
    function key(e:KeyboardEvent){
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return;
      e.preventDefault(); yaw+=e.key==='ArrowLeft'?-.16:e.key==='ArrowRight'?.16:0;
      pitch+=e.key==='ArrowUp'?-.16:e.key==='ArrowDown'?.16:0; render()
    }
    const ro=new ResizeObserver(render);ro.observe(el);
    el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('lostpointercapture',up);el.addEventListener('keydown',key);
    return ()=>{ro.disconnect();el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);el.removeEventListener('lostpointercapture',up);el.removeEventListener('keydown',key)}
  },[]);
  return <figure className={s.figure}><canvas ref={ref} tabIndex={0} role="img" aria-label={ar?'مجسم حلقي ثلاثي الأبعاد. اسحب أو استخدم الأسهم للتدوير':'3D loop. Drag or use arrow keys to rotate'}/><figcaption><span dir="ltr">FIG. 01 / HELIX</span><span>{ar?'اسحب للتدوير':'Drag to rotate'} ↔</span></figcaption></figure>
}

