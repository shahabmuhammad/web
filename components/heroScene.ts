// Landing animation: one outline and one orange dot. The dot reads a document, and what it
// learned (always orange) becomes a chat answer, a workflow and an app.
// draw() depends only on the time, so any moment can be drawn on its own.

const INK='#18231f',RED='#ef4924',PAPER='#fffdf8',LINE=6.5;
const SCENE=3.8,MORPH=.95,COUNT=4,FIRST=.95;

type Point=[number,number];
type Box=[x:number,y:number,w:number,h:number,hot:number]; // from the left edge, centred vertically
type Shape={outline:Point[];boxes:Box[];dot:Point;fill:number;ticks:number};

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
const PAGE=outline([[-128,-168]],[[62,-168],[128,-102]],[[128,168]],[[-128,168]]);
const BUBBLE=outline([[-205,-140]],[[205,-140]],[[205,82],[-52,82],[-124,150],[-124,82]],[[-205,82]]);
const LOOP=outline([[-190,-112]],[[190,-112]],[[190,112]],[[-190,112]]);
const WINDOW=outline([[-205,-150]],[[205,-150]],[[205,150]],[[-205,150]]);

const READ:[number,number,number][]=[[-78,-84,76],[-78,-32,156],[-78,20,156],[-78,72,92]]; // x, y, width
const SAY:[number,number,number][]=[[-148,-82,296],[-148,-32,246],[-148,18,112]];
const STOPS:Point[]=[[-190,0],[-190,-112],[0,-112],[190,-112],[190,0],[190,112],[0,112],[-190,112],[-190,0]];

function shape(scene:number,u:number):Shape{
  if(scene===0){
    const at=clamp((u-1)/1.9)*4,line=Math.min(3,Math.floor(at));
    const swept=READ.map((_,i)=>ease(clamp((at-i)/.82)));
    const back=ease(clamp((at-line-.82)/.18)),[x,y,w]=READ[line],next=READ[Math.min(3,line+1)];
    const end:Point=[x+w*swept[line]+(line===3?34*swept[3]:0),y];
    return {outline:PAGE,fill:1,ticks:0,dot:line<3?blend(end,[next[0],next[1]],back):end,
      boxes:[2,0,1,3].map(i=>[READ[i][0],READ[i][1],READ[i][2],0,swept[i]])};
  }
  if(scene===1){
    const at=clamp((u-.95)/1.7)*3,line=Math.min(2,Math.floor(at));
    const said=SAY.map((_,i)=>ease(clamp((at-i)/.82)));
    const back=ease(clamp((at-line-.82)/.18)),[x,y,w]=SAY[line],next=SAY[Math.min(2,line+1)];
    const end:Point=[x+w*said[line]+34*(line===2?1:said[line]*.9),y];
    return {outline:BUBBLE,fill:1,ticks:0,dot:line<2?blend(end,[next[0],next[1]],back):blend([x,y],end,said[2]),
      boxes:[2,0,1,2].map(i=>[SAY[i][0],SAY[i][1],SAY[i][2]*said[i],0,1])};
  }
  if(scene===2){
    // One lap in four moves, from step to step.
    const lap=clamp((u-1)/2.3)*4,leg=Math.min(3,Math.floor(lap)),along=ease(clamp((lap-leg)/.9));
    const [from,corner,to]=STOPS.slice(leg*2,leg*2+3),turn=(leg%2?190:112)/302; // where on the way the corner is
    const dot=along<turn?blend(from,corner,along/turn):blend(corner,to,(along-turn)/(1-turn));
    const seen=(k:number)=>k===0?step(u,.85,1.1):step(lap,k-.22,k-.02);
    return {outline:LOOP,fill:0,ticks:1,dot,boxes:[[-190,0],[0,-112],[190,0],[0,112]].map(([x,y],k)=>[x-43,y,86,86,seen(k)])};
  }
  const bar=(k:number,x:number,tall:number):Box=>{
    const h=tall*step(u,.95+k*.28,1.75+k*.28);
    return [x,104-h/2,60,h,1];
  };
  return {outline:WINDOW,fill:1,ticks:0,dot:[-172,-121],
    boxes:[bar(0,-128,66),[-205,-92,410,0,0],bar(2,68,154),bar(1,-30,108)]};
}

export function draw(c:CanvasRenderingContext2D,time:number,ar=false){
  const scene=Math.floor(time/SCENE)%COUNT,u=time%SCENE;
  let now=shape(scene,u);
  if(u<MORPH&&time>=SCENE){
    const from=shape((scene+COUNT-1)%COUNT,SCENE),p=ease(u/MORPH);
    now={outline:now.outline.map((v,i)=>blend(from.outline[i],v,p)),boxes:now.boxes.map((v,i)=>blend(from.boxes[i],v,p)),
      dot:blend(from.dot,now.dot,p),fill:mix(from.fill,now.fill,p),ticks:mix(from.ticks,now.ticks,p)};
  }
  c.save();
  if(ar)c.scale(-1,1); // Arabic reads from the right
  c.lineJoin=c.lineCap='round';c.lineWidth=LINE;
  c.beginPath();now.outline.forEach(([x,y])=>c.lineTo(x,y));c.closePath();
  if(now.fill>0){c.globalAlpha=now.fill;c.fillStyle=PAPER;c.fill();c.globalAlpha=1}
  c.strokeStyle=INK;c.stroke();
  for(const [x,y,w,h,hot] of now.boxes){
    if(h<1){ // a line: orange as far as the dot has read
      if(w<1)continue;
      for(const [size,color] of [[w,INK],[w*hot,RED]] as const){
        if(size<1)continue;
        c.beginPath();c.moveTo(x,y);c.lineTo(x+size,y);c.strokeStyle=color;c.stroke();
      }
      continue;
    }
    c.beginPath();c.roundRect(x,y-h/2,w,h,Math.min(10,h/2));
    c.fillStyle=PAPER;c.fill();c.strokeStyle=INK;c.stroke();
    if(hot>0){c.globalAlpha=hot;c.fillStyle=c.strokeStyle=RED;c.fill();c.stroke();c.globalAlpha=1}
  }
  // White ticks on the finished workflow steps, drawn over the dot.
  const ticks=()=>{for(const [x,y,w,h,hot] of now.boxes){
    const a=now.ticks*clamp(hot*2-1);
    if(a<=0||h<60)continue;
    const cx=(x+w/2)*(ar?-1:1);
    c.globalAlpha=a;c.beginPath();c.moveTo(cx-15,y);c.lineTo(cx-4,y+11);c.lineTo(cx+16,y-12);c.strokeStyle='#fff';c.stroke();
  }c.globalAlpha=1};
  c.beginPath();c.arc(now.dot[0],now.dot[1],16,0,Math.PI*2);c.fillStyle=RED;c.fill();
  if(ar)c.scale(-1,1); // ticks are never mirrored
  ticks();
  c.restore();
}

/** Runs the animation on a canvas. onScene gets the scene on show, 0 to 3. */
export function run(canvas:HTMLCanvasElement,ar:boolean,onScene:(scene:number)=>void){
  const c=canvas.getContext('2d');
  let time=FIRST,last=0,frame=0,playing=true,visible=true;
  const paint=()=>{
    const width=Math.min(1400,Math.round(canvas.clientWidth*devicePixelRatio)),height=Math.round(width*2/3);
    if(!c||!width)return;
    if(canvas.width!==width){canvas.width=width;canvas.height=height}
    c.setTransform(width/600,0,0,width/600,width/2,height/2);
    c.clearRect(-300,-200,600,400);
    draw(c,time,ar);
    onScene(Math.floor((time-MORPH*.4)/SCENE)%COUNT);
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
  // Changes can arrive together, so only the last one says whether the canvas is in view now.
  const watch=new IntersectionObserver(entries=>{visible=entries[entries.length-1].isIntersecting;sync()});watch.observe(canvas);
  return {
    play(on:boolean){playing=on;sync()},
    still(){playing=false;time=SCENE*2-.4;sync()}, // the finished chat answer
    stop(){cancelAnimationFrame(frame);resize.disconnect();watch.disconnect()},
  };
}
