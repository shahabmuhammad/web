// Landing animation: the coil is the AI. It lights up as a business's knowledge goes in,
// then answers from it, runs a workflow, and powers the products built around it.
// draw() depends only on the time, so any moment can be drawn on its own.

const INK='#18231f',RED='#ef4924',PAPER='#fffdf8',LINE='#18231f38',SOFT='#18231f1f';
const STARTS=[0,5.6,11.2,16.8],TOTAL=22.4;
const STILLS=[2.75,4.9,4.6,4.6]; // a telling moment in each scene, for when motion is off

const WORDS={
  en:{
    cards:['Documents','Price lists','Past emails','Team know-how'],
    ask:['Can we ship to','Perth by Friday?'],reply:['Yes. Order by noon','on Wednesday.'],source:'From your shipping policy',
    flow:['New lead comes in','CRM updated','Quote drafted','Ready for your OK'],
    built:['Website','Dashboard','Mobile app','CRM'],
  },
  ar:{
    cards:['المستندات','قوائم الأسعار','رسائل سابقة','خبرة الفريق'],
    ask:['هل يصل الشحن إلى','دبي قبل الجمعة؟'],reply:['نعم، إذا طلبت قبل','ظهر الأربعاء.'],source:'من سياسة الشحن لديك',
    flow:['عميل محتمل جديد','تحديث نظام العملاء','إعداد عرض السعر','بانتظار موافقتك'],
    built:['موقع ويب','لوحة تحكم','تطبيق جوال','إدارة العملاء'],
  },
};

type Ctx=CanvasRenderingContext2D;
type Point=[number,number];
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const ease=(v:number)=>v<.5?4*v*v*v:1-Math.pow(2-2*v,3)/2;
const step=(t:number,from:number,to:number)=>ease(clamp((t-from)/(to-from)));
const mix=(a:number,b:number,p:number)=>a+(b-a)*p;
const curve=(a:Point,b:Point,c:Point,p:number):Point=>{
  const q=1-p;
  return [q*q*a[0]+2*q*p*b[0]+p*p*c[0],q*q*a[1]+2*q*p*b[1]+p*p*c[1]];
};

// Coil position and size in each scene: x, y, scale.
const CORE=[[116,0,.68],[-218,186,.28],[-196,0,.37],[0,-4,.33]];

// Each plate of the coil is drawn once per width and then reused, which keeps slow laptops smooth.
const plates=new Map<number,HTMLCanvasElement>();
const RADIUS=84,PAD=2,WIDTHS=14;
const half=(width:number)=>4+width/WIDTHS*RADIUS;
function plate(width:number,lit:boolean){
  const key=width*2+(lit?1:0),known=plates.get(key);
  if(known)return known;
  const b=half(width),image=document.createElement('canvas'),c=image.getContext('2d')!;
  image.width=Math.ceil((b+PAD)*4);image.height=(RADIUS+PAD)*4;
  c.setTransform(2,0,0,2,image.width/2,image.height/2);
  c.beginPath();c.ellipse(0,0,b,RADIUS,0,0,Math.PI*2);
  if(lit){
    const g=c.createLinearGradient(0,-RADIUS,0,RADIUS);
    g.addColorStop(0,'#ffb08a');g.addColorStop(.09,'#ff5523');g.addColorStop(.5,'#df3111');g.addColorStop(.93,'#7c1907');g.addColorStop(1,'#41170e');
    c.fillStyle=g;c.fill();c.strokeStyle='#701904';c.lineWidth=2;c.stroke();
    c.beginPath();c.ellipse(0,0,b,RADIUS,0,Math.PI,2*Math.PI);c.strokeStyle='#ff9861';c.lineWidth=1.6;c.stroke();
  }else{c.fillStyle='#f1eee4';c.fill();c.strokeStyle='#8d948c';c.lineWidth=1.8;c.stroke()}
  plates.set(key,image);
  return image;
}

function coil(c:Ctx,x:number,y:number,scale:number,yaw:number,lit:number){
  const pitch=.63,cp=Math.cos(pitch),sp=Math.sin(pitch),count=96;
  const stack=Array.from({length:count},(_,i)=>{
    const t=i*2*Math.PI/count,a=t+yaw,r=157+21*Math.cos(3*t);
    const u=r*Math.cos(a),v=r*Math.sin(a),w=66*Math.sin(3*t);
    const dx=-Math.sin(a),dy=Math.cos(a)*cp-1.17*Math.cos(3*t)*sp;
    const dz=Math.cos(a)*sp+1.17*Math.cos(3*t)*cp;
    return {u,v:v*cp-w*sp,z:v*sp+w*cp,angle:Math.atan2(dy,dx),width:WIDTHS*Math.abs(dz)/Math.hypot(dx,dy,dz),size:1+.18*Math.sin(3*t),on:clamp(lit*(count+6)/6-i/6)};
  }).sort((a,b)=>a.z-b.z);
  c.save();c.translate(x,y);c.scale(scale,scale);
  const alpha=c.globalAlpha;
  for(const p of stack){
    c.save();c.translate(p.u,p.v);c.rotate(p.angle);
    c.scale(p.size,p.on>0&&Math.sin(p.angle+.8)<0?-p.size:p.size);
    for(const on of [false,true]){
      if(on?p.on<=0:p.on>=1)continue;
      const near=Math.round(p.width),image=plate(near,on),w=image.width/2*half(p.width)/half(near);
      c.globalAlpha=on?alpha*p.on:alpha;
      c.drawImage(image,-w/2,-image.height/4,w,image.height/2);
    }
    c.restore();
  }
  c.restore();
}

export function draw(c:Ctx,time:number,ar=false){
  const words=ar?WORDS.ar:WORDS.en,m=ar?-1:1;
  const t=((time%TOTAL)+TOTAL)%TOTAL;
  let scene=0;while(scene<3&&t>=STARTS[scene+1])scene++;
  const u=t-STARTS[scene],length=(STARTS[scene+1]??TOTAL)-STARTS[scene];
  const leave=1-step(u,length-.45,length);

  // Everything below is laid out left to right; m mirrors it for Arabic.
  const box=(x:number,y:number,w:number,h:number,fill:string|null,stroke:string|null,width=2)=>{
    c.beginPath();c.rect(m*x-w/2,y-h/2,w,h);
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
  };
  const text=(value:string,x:number,y:number,size:number,color=INK,weight=500,align:CanvasTextAlign='start')=>{
    c.font=`${weight} ${size}px ${ar?"'IBM Plex Sans Arabic',":''}Arial,sans-serif`;
    c.direction=ar?'rtl':'ltr';c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(value,m*x,y);
  };
  const path=(a:Point,b:Point,d:Point,to:number,color:string,width=2,start=0)=>{
    if(to<=start)return;
    c.beginPath();
    for(let i=0;i<=24;i++){const [x,y]=curve(a,b,d,mix(start,to,i/24));c.lineTo(m*x,y)}
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  };
  const packet=(a:Point,b:Point,d:Point,p:number)=>{
    if(p<=0||p>=1)return;
    const [x,y]=curve(a,b,d,p);box(x,y,15,15,RED,null);
  };
  const check=(x:number,y:number,p:number)=>{
    box(x,y,32,32,p>0?RED:null,p>0?RED:LINE);
    if(p<=0)return;
    const cx=m*x;c.beginPath();c.moveTo(cx-8,y);c.lineTo(cx-2,y+7);c.lineTo(cx+9,y-7);
    c.strokeStyle='#fff';c.lineWidth=3.5;c.setLineDash([26*p,40]);c.stroke();c.setLineDash([]);
  };
  const page=(x:number,y:number,w:number,h:number,hot:number)=>{
    box(x,y,w,h,PAPER,INK);
    if(hot>0){const old=c.globalAlpha;c.globalAlpha=old*hot;box(x,y,w,h,RED,RED);c.globalAlpha=old}
    for(let i=0;i<3;i++)box(x-(i===2?w*.12:0),y-h*.22+i*h*.21,i===2?w*.36:w*.6,3,hot>.5?'#fff':'#18231f70',null);
  };
  const show=(alpha:number,paint:()=>void)=>{
    if(alpha<=0)return;
    c.save();c.globalAlpha*=clamp(alpha);paint();c.restore();
  };

  // The coil travels between scenes, always in view.
  const from=CORE[(scene+3)%4],to=CORE[scene],move=time<STARTS[1]?1:step(u,0,.95);
  const cx=mix(from[0],to[0],move),cy=mix(from[1],to[1],move);
  let size=mix(from[2],to[2],move),lit=1;
  if(scene===0){
    lit=0;
    for(let i=0;i<4;i++)lit+=.25*step(u,1.7+i*.72,2.5+i*.72);
    lit=Math.max(lit,time<TOTAL?0:1-step(u,0,.8));
  }
  const drawCoil=()=>coil(c,m*cx,cy,size,m*(.5+t*2*Math.PI/TOTAL),lit);

  if(scene===0){
    drawCoil();
    const wait=time<TOTAL?0:.35;
    words.cards.forEach((label,i)=>{
      const y=-201+i*134,go=step(u,.95+i*.72,1.95+i*.72);
      const [x,py]=curve([-197,y],[-20,y*1.15],[cx,cy],go),k=mix(1,.12,go);
      show(step(u,wait+i*.08,wait+.4+i*.08)*(1-step(go,.86,1)),()=>{
        c.translate(m*x,py);c.scale(k,k);c.translate(-m*x,-py);
        box(x,py,194,108,PAPER,go>.02?RED:INK,go>.02?3:2);
        text(label,x-81,py-24,22);
        box(x-8,py+9,146,5,SOFT,null);box(x-31,py+28,100,5,SOFT,null);
      });
      show(step(go,.9,1)*.9,()=>box(-197,y,194,108,null,SOFT));
    });
  }

  if(scene===1){
    show(leave,()=>{
      const ask=step(u,.55,.95),typed=clamp((u-.8)/.9);
      show(ask,()=>{
        box(88,-212+14*(1-ask),384,124,INK,null);
        const all=words.ask[0].length+words.ask[1].length,n=Math.ceil(typed*all);
        text(words.ask[0].slice(0,n),-76,-232+14*(1-ask),32,'#fff');
        text(words.ask[1].slice(0,Math.max(0,n-words.ask[0].length)),-76,-190+14*(1-ask),32,'#fff');
      });
      // It looks through the business's own files and stops at the right one.
      const files=step(u,1.5,1.95),scan=clamp((u-1.95)/.85)*4.6,found=u>2.8;
      show(files,()=>{
        path([cx+30,cy-62],[cx+20,-46],[-103,-46],step(u,1.6,2),LINE);
        for(let i=0;i<5;i++)page(-76+i*82,-46,50,66,found?(i===3?1:0):clamp(1-Math.abs(scan-i-.3)*1.6));
      });
      const reply=step(u,3,3.4),said=clamp((u-3.25)/.7);
      show(reply,()=>{
        path([170,-12],[170,20],[170,56],reply,RED,3);
        box(84,153+14*(1-reply),392,192,PAPER,INK);
        const all=words.reply[0].length+words.reply[1].length,n=Math.ceil(said*all);
        text(words.reply[0].slice(0,n),-88,99,32);
        text(words.reply[1].slice(0,Math.max(0,n-words.reply[0].length)),-88,141,32);
      });
      show(step(u,4,4.35),()=>{
        box(84,196,392,2,SOFT,null);page(-77,223,22,28,1);
        text(words.source,-54,224,23,'#b53212');
      });
    });
    drawCoil();
  }

  if(scene===2){
    const at=[.75,2.1,2.95,3.8]; // when each step lights up
    show(leave,()=>{
      words.flow.forEach((label,i)=>{
        const y=-204+i*136,on=step(u,at[i],at[i]+.35),into=step(u,.35+i*.08,.75+i*.08);
        const gate:Point=[-52,y],bend:Point=[cx+40,y],heart:Point=[cx,cy];
        show(into,()=>path(heart,bend,gate,1,LINE,2,.2));
        path(heart,bend,gate,i?step(u,at[i]-.6,at[i]):on,RED,3,.2);
        if(i)packet(heart,bend,gate,step(u,at[i]-.6,at[i]));
        else packet(gate,bend,heart,step(u,1,1.6));
        show(into*mix(.55,1,on),()=>{
          box(122,y,348,96,PAPER,on>0?INK:LINE);
          check(-14,y,on);
          text(label,22,y+1,28);
        });
      });
    });
    size*=1+.09*Math.sin(Math.PI*clamp((u-1.5)/.5));
    drawCoil();
  }

  if(scene===3){
    show(leave,()=>{
      const spots:Point[]=[[-174,-190],[174,-190],[-174,150],[174,150]];
      spots.forEach(([x,y],i)=>{
        const s=.6+i*.5,on=step(u,s,s+.5),fill=(k:number)=>step(u,s+.4+k*.12,s+.8+k*.12);
        const edge:Point=[x*.62,y<0?-100:62],bend:Point=[x*.2,y*.4];
        path([cx,cy],bend,edge,on,RED,3,.25);
        for(const k of [0,1.5])packet([cx,cy],bend,edge,clamp((u-s-.9-k)/.8));
        show(on,()=>{
          const w=i===2?124:236,h=i===2?200:172;
          c.translate(m*x,y);c.scale(mix(.92,1,on),mix(.92,1,on));c.translate(-m*x,-y);
          box(x,y,w,h,PAPER,INK);
          if(i===0){
            box(x,y-70,w,2,INK,null);
            for(let k=0;k<3;k++)box(x-104+k*13,y-78,6,6,k?'#18231f60':RED,null);
            show(fill(0),()=>{box(x-56,y-38,90,12,INK,null);box(x-68,y-17,66,12,INK,null)});
            show(fill(1),()=>{box(x-59,y+7,84,4,LINE,null);box(x-66,y+18,70,4,LINE,null)});
            show(fill(2),()=>box(x-73,y+48,56,24,RED,null));
            show(fill(3),()=>{box(x+54,y+7,96,122,'#e6e2d5',null);box(x+54,y+42,96,52,INK,null);box(x+76,y-26,22,22,RED,null)});
          }
          if(i===1){
            [.42,.62,.5,.78,.92].forEach((v,k)=>{
              const tall=v*112*fill(k*.8);box(x-84+k*42,y+66-tall/2,26,tall,k===4?RED:INK,null);
            });
            box(x,y+67,208,2,INK,null);
            show(fill(1),()=>{box(x-76,y-66,56,8,INK,null);box(x-84,y-50,40,5,LINE,null)});
          }
          if(i===2){
            box(x,y-88,34,5,INK,null);
            show(fill(0),()=>box(x-10,y-62,76,28,'#e6e2d5',null));
            show(fill(1),()=>box(x+10,y-24,76,28,INK,null));
            show(fill(2),()=>box(x-10,y+14,76,28,'#e6e2d5',null));
            show(fill(3),()=>box(x,y+68,96,30,RED,null));
          }
          if(i===3)for(let k=0;k<3;k++){
            const row=y-54+k*54;
            show(fill(k),()=>{
              box(x-89,row,28,28,k===1?RED:INK,null);
              box(x-22,row-6,76,7,INK,null);box(x-32,row+8,56,5,LINE,null);
              box(x+76,row,48,20,k===1?RED:null,k===1?RED:INK);
            });
            if(k)box(x,row-27,w,1.5,SOFT,null);
          }
        });
        show(step(u,s+.35,s+.7),()=>text(words.built[i],x,y<0?-81:277,24,INK,500,'center'));
      });
    });
    drawCoil();
  }
}

/** Runs the animation on a canvas. onTime gets the scene (0 to 3) and how far through it is (0 to 1). */
export function run(canvas:HTMLCanvasElement,ar:boolean,onTime:(scene:number,progress:number)=>void){
  const c=canvas.getContext('2d');
  let time=.35,last=0,frame=0,playing=true,visible=true;
  const paint=()=>{
    const size=Math.min(1400,Math.round(canvas.clientWidth*devicePixelRatio));
    if(!c||!size)return;
    if(canvas.width!==size)canvas.width=canvas.height=size;
    c.setTransform(size/600,0,0,size/600,size/2,size/2);
    c.clearRect(-300,-300,600,600);
    draw(c,time,ar);
    const t=time%TOTAL;
    let i=0;while(i<3&&t>=STARTS[i+1])i++;
    onTime(i,playing?(t-STARTS[i])/((STARTS[i+1]??TOTAL)-STARTS[i]):1);
  };
  const tick=(now:number)=>{
    time+=Math.min(.1,(now-last)/1000);last=now;paint();
    frame=requestAnimationFrame(tick);
  };
  const sync=()=>{
    cancelAnimationFrame(frame);
    if(playing&&visible){last=performance.now();frame=requestAnimationFrame(tick)}else paint();
  };
  const resize=new ResizeObserver(paint);resize.observe(canvas);
  const watch=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});watch.observe(canvas);
  document.fonts?.ready.then(paint);
  return {
    play(on:boolean){playing=on;sync()},
    go(scene:number){time=STARTS[scene]+(playing?0:STILLS[scene])+(scene?0:TOTAL);sync()},
    stop(){cancelAnimationFrame(frame);resize.disconnect();watch.disconnect()},
  };
}
