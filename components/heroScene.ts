// Landing animation: one outline and one orange dot. The dot reads what a business knows, and
// that becomes a chat answer, a workflow and an app. The words in each drawing say what the agency does for a business.
// draw() depends only on the time, so any moment can be drawn on its own.

const INK='#18231f',RED='#ef4924',WORD='#cf3a14',PAPER='#fffdf8',LINE=6.5;
const SCENE=6.6,MORPH=1.4,COUNT=4,FIRST=MORPH;

const WORDS={
  learn:['We teach AI','your business'],topics:['Services','Price list','Past emails','Team know-how'],
  chat:'It answers your customers',ask:'Do you ship to Perth?',answer:'Yes, in three days.',
  flow:['It runs your','workflow'],steps:['New order','Check stock','Send invoice','Update CRM'],
  build:['We build it into your','website, app or CRM'],
};
let family='Arial,sans-serif'; // run() swaps in the site's own typeface
const font=(size:number,weight:number)=>`${weight} ${size}px ${family}`;

type Point=[number,number];
type Box=[x:number,y:number,w:number,h:number,hot:number]; // from the left edge, centred vertically
type Shape={outline:Point[];boxes:Box[];dot:Point;fill:number};

const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const ease=(v:number)=>v<.5?4*v*v*v:1-Math.pow(2-2*v,3)/2;
const step=(t:number,from:number,to:number)=>ease(clamp((t-from)/(to-from)));
const mix=(a:number,b:number,p:number)=>a+(b-a)*p;
const blend=<T extends number[]>(a:T,b:T,p:number)=>a.map((v,i)=>mix(v,b[i],p)) as T;

// An outline is four sides with the same number of points each, so any one can turn into any other.
const SIDE=70;
function outline(...sides:Point[][]):Point[]{
  const points=sides.flatMap((side,k)=>{
    const line=[...side,sides[(k+1)%4][0]],reach=[0];
    for(let i=1;i<line.length;i++)reach.push(reach[i-1]+Math.hypot(line[i][0]-line[i-1][0],line[i][1]-line[i-1][1]));
    return Array.from({length:SIDE},(_,n):Point=>{
      const at=reach[reach.length-1]*n/SIDE;
      let i=1;while(reach[i]<at)i++;
      return blend(line[i-1],line[i],(at-reach[i-1])/(reach[i]-reach[i-1]));
    });
  });
  // Averaging neighbours rounds the corners.
  const size=points.length;
  return points.map((_,i)=>{
    let x=0,y=0;
    for(let k=-3;k<=3;k++){const p=points[(i+k+size)%size];x+=p[0]/7;y+=p[1]/7}
    return [x,y];
  });
}
const PAGE=outline([[-152,-205]],[[82,-205],[152,-135]],[[152,205]],[[-152,205]]);
const BUBBLE=outline([[-232,-165]],[[232,-165]],[[232,92],[-60,92],[-140,166],[-140,92]],[[-232,92]]);
const LOOP=outline([[-198,-140]],[[198,-140]],[[198,140]],[[-198,140]]);
const WINDOW=outline([[-218,-190]],[[218,-190]],[[218,190]],[[-218,190]]);

const ROWS=[-36,20,76,132],ANSWER:Point=[-190,24];
const CARDS:Point[]=[[-198,0],[0,-140],[198,0],[0,140]];
const STOPS:Point[]=[[-198,0],[-198,-140],[0,-140],[198,-140],[198,0],[198,140],[0,140],[-198,140],[-198,0]];

// How far each part of a scene has got, u seconds into it.
const learned=(u:number,row:number)=>ease(clamp((u-1.7-row*.75)/.7));
const answered=(u:number)=>ease(clamp((u-3)/1.3));
const ran=(u:number,card:number)=>card?step(u,1.55+card*.85,1.95+card*.85):step(u,1.4,1.8);

function shape(scene:number,u:number,answerWidth:number):Shape{
  const tucked=([x,y]:Point):Box[]=>CARDS.map(()=>[x,y,0,0,1]); // the boxes wait inside the dot
  if(scene===0){
    let y=ROWS[0];for(let i=1;i<4;i++)y=mix(y,ROWS[i],step(u,1.7+i*.75-.25,1.7+i*.75));
    const dot:Point=[-112,y];
    return {outline:PAGE,fill:1,dot,boxes:tucked(dot)};
  }
  if(scene===1){
    const dot:Point=[ANSWER[0]+14+(answerWidth+12)*answered(u),ANSWER[1]];
    return {outline:BUBBLE,fill:1,dot,boxes:tucked(dot)};
  }
  if(scene===2){
    // One lap in four moves, from card to card.
    const lap=clamp((u-1.75)/3.4)*4,leg=Math.min(3,Math.floor(lap)),along=ease(clamp(lap-leg));
    const [from,corner,to]=STOPS.slice(leg*2,leg*2+3),turn=(leg%2?198:140)/338; // where on the way the corner is
    const dot=along<turn?blend(from,corner,along/turn):blend(corner,to,(along-turn)/(1-turn));
    return {outline:LOOP,fill:0,dot,boxes:CARDS.map(([x,y],k)=>[x-92,y,184,76,ran(u,k)])};
  }
  const bar=(k:number,x:number,tall:number):Box=>{
    const h=tall*step(u,2+k*.5,3.1+k*.5);
    return [x,158-h/2,72,h,1];
  };
  return {outline:WINDOW,fill:1,dot:[-184,-158],boxes:[bar(0,-146,50),[-218,-126,436,0,0],bar(2,74,132),bar(1,-36,88)]};
}

// Work that comes out the same on every frame is done once.
let answerWidth=0;
const paths=new Map<Point[],Path2D>();
function trace(points:Point[],keep:boolean){
  let path=paths.get(points);
  if(!path){
    path=new Path2D();
    for(const [x,y] of points)path.lineTo(x,y);
    path.closePath();
    if(keep)paths.set(points,path);
  }
  return path;
}

export function draw(c:CanvasRenderingContext2D,time:number){
  const scene=Math.floor(time/SCENE)%COUNT,u=time%SCENE;
  if(!answerWidth){c.font=font(34,700);answerWidth=c.measureText(WORDS.answer).width}
  const width=answerWidth,morphing=u<MORPH&&time>=SCENE;
  let now=shape(scene,u,width),under=scene===2;
  if(morphing){
    const from=shape((scene+COUNT-1)%COUNT,SCENE,width),p=ease(u/MORPH);
    now={outline:now.outline.map((v,i)=>blend(from.outline[i],v,p)),boxes:now.boxes.map((v,i)=>blend(from.boxes[i],v,p)),
      dot:blend(from.dot,now.dot,p),fill:mix(from.fill,now.fill,p)};
    if(p<.5)under=scene===3;
  }
  c.save();
  c.lineJoin=c.lineCap='round';c.lineWidth=LINE;
  const path=trace(now.outline,!morphing);
  if(now.fill>0){c.globalAlpha=now.fill;c.fillStyle=PAPER;c.fill(path);c.globalAlpha=1}
  c.strokeStyle=INK;c.stroke(path);
  const dot=()=>{c.beginPath();c.arc(now.dot[0],now.dot[1],15,0,Math.PI*2);c.fillStyle=RED;c.fill()};
  if(under)dot(); // in the workflow the dot passes behind the cards
  for(const [x,y,w,h,hot] of now.boxes){
    if(w<1)continue;
    if(h<1){c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.strokeStyle=hot>.5?RED:INK;c.stroke();continue}
    c.beginPath();c.roundRect(x,y-h/2,w,h,Math.min(10,h/2));
    c.fillStyle=PAPER;c.fill();c.strokeStyle=INK;c.stroke();
    if(hot>0){c.globalAlpha=hot;c.fillStyle=c.strokeStyle=RED;c.fill();c.stroke();c.globalAlpha=1}
  }
  if(!under)dot();

  // Words arrive once the drawing has settled and leave just before it changes.
  const leave=1-step(u,SCENE-.4,SCENE),first=time<SCENE;
  c.direction='ltr';c.textBaseline='middle';
  const say=(text:string,x:number,y:number,size:number,weight:number,color:string,alpha:number,centre=false)=>{
    if(alpha<=0)return;
    c.globalAlpha=alpha*leave;c.font=font(size,weight);c.textAlign=centre?'center':'start';
    c.fillStyle=color;c.fillText(text,x,y);c.globalAlpha=1;
  };
  // Shows only the part of a word that has been reached so far.
  const reveal=(x:number,y:number,reach:number,paint:()=>void)=>{
    if(reach<=0)return;
    c.save();c.beginPath();c.rect(x,y-30,reach,60);c.clip();paint();c.restore();
  };
  const title=first?1:step(u,MORPH-.4,MORPH+.1);
  if(scene===0){
    WORDS.learn.forEach((text,i)=>say(text,-122,-145+i*37,31,700,INK,title));
    WORDS.topics.forEach((text,i)=>{
      const seen=first?1:step(u,MORPH-.2+i*.1,MORPH+.3+i*.1),y=ROWS[i];
      say(text,-84,y,28,400,INK,seen);
      const all=c.measureText(text).width+6,x=-86;
      reveal(x,y,all*learned(u,i),()=>{
        c.fillStyle=PAPER;c.fillRect(x,y-22,all,44);
        say(text,-84,y,28,400,WORD,seen);
      });
    });
  }
  if(scene===1){
    say(WORDS.chat,-198,-114,31,700,INK,title);
    say(WORDS.ask,-198,-42,31,400,INK,step(u,1.8,2.2));
    const all=width+4;
    reveal(ANSWER[0]-10,ANSWER[1],all*answered(u),()=>say(WORDS.answer,ANSWER[0]-8,ANSWER[1],34,700,WORD,1));
  }
  if(scene===2){
    WORDS.flow.forEach((text,i)=>say(text,0,-17+i*34,28,700,INK,title,true));
    WORDS.steps.forEach((text,i)=>{
      const [x,y]=CARDS[i],done=ran(u,i);
      say(text,x,y+1,26,700,INK,title*(1-done),true);
      say(text,x,y+1,26,700,'#fff',title*done,true);
    });
  }
  if(scene===3)WORDS.build.forEach((text,i)=>say(text,-186,-84+i*39,33,700,INK,title));
  c.restore();
}

/** Runs the animation on a canvas. */
export function run(canvas:HTMLCanvasElement){
  const c=canvas.getContext('2d');
  family=getComputedStyle(canvas).fontFamily;
  let time=FIRST,last=0,frame=0,timer=0,playing=true,visible=true,ready=document.readyState==='complete';
  const paint=()=>{
    const width=Math.min(1400,Math.round(canvas.clientWidth*devicePixelRatio)),height=Math.round(width*.8);
    if(!c||!width)return;
    if(canvas.width!==width){canvas.width=width;canvas.height=height}
    c.setTransform(width/600,0,0,width/600,width/2,height/2);
    c.clearRect(-300,-240,600,480);
    draw(c,time);
  };
  const tick=(now:number)=>{
    time+=Math.min(.1,(now-last)/1000);last=now;paint();
    frame=requestAnimationFrame(tick);
  };
  const sync=()=>{
    cancelAnimationFrame(frame);
    if(playing&&visible&&ready){last=performance.now();frame=requestAnimationFrame(tick)}else paint();
  };
  // Words drawn before the typeface has arrived are measured and drawn again.
  Promise.all([400,700].map(weight=>document.fonts.load(font(30,weight)))).then(()=>{answerWidth=0;paint()},()=>{});
  const resize=new ResizeObserver(paint);resize.observe(canvas);
  // Changes can arrive together, so only the last one says whether the canvas is in view now.
  const watch=new IntersectionObserver(entries=>{visible=entries[entries.length-1].isIntersecting;sync()});watch.observe(canvas);
  // The first picture shows at once. It starts to move after the page has loaded, so it never slows the loading.
  const begin=()=>{timer=window.setTimeout(()=>{ready=true;sync()},1000)};
  if(!ready)addEventListener('load',begin,{once:true});
  return {
    play(on:boolean){playing=on;sync()},
    still(){playing=false;time=SCENE*2-.5;sync()}, // the finished chat answer
    stop(){cancelAnimationFrame(frame);clearTimeout(timer);removeEventListener('load',begin);resize.disconnect();watch.disconnect()},
  };
}
