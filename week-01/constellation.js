function mountConstellation(slide) {
const canvas=slide.querySelector("#constellation");if(!canvas)return ()=>{};const ctx=canvas.getContext("2d");
let W=1440,H=810,dpr=1,prev=0,animationId=null,watchdog=null,lastRender=0;
const rnd=(()=>{let s=539861;return ()=>{s=(1664525*s+1013904223)>>>0;return s/4294967296}})();
const nodes=Array.from({length:100},(_,i)=>{
 const theta=rnd()*Math.PI*2,speed=.030+rnd()*.029;
 return {x:rnd(),y:rnd(),vx:Math.cos(theta)*speed,vy:Math.sin(theta)*speed,phase:rnd()*Math.PI*2,r:1.3+rnd()*1.65};
});
let phase=0;
function fitCanvas(){
 W=slide.offsetWidth;H=slide.offsetHeight;dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw(0);
}
function glow(x,y,r,a){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,"rgba(94,198,255,"+a+")");g.addColorStop(.25,"rgba(58,159,244,"+(a*.3)+")");g.addColorStop(1,"rgba(25,91,210,0)");ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
}
function draw(dt){
 phase+=dt;
 ctx.clearRect(0,0,W,H);
 const s=Math.min(W/1440,H/810),count=nodes.length,limit=180*s;
 for(const n of nodes){
  if(dt){n.x+=n.vx*dt;n.y+=n.vy*dt;if(n.x<0){n.x=0;n.vx=Math.abs(n.vx)}if(n.x>1){n.x=1;n.vx=-Math.abs(n.vx)}if(n.y<0){n.y=0;n.vy=Math.abs(n.vy)}if(n.y>1){n.y=1;n.vy=-Math.abs(n.vy)}}
 }
 for(let i=0;i<count;i++){
  const p=nodes[i],x=p.x*W,y=p.y*H;
  for(let j=i+1;j<count;j++){
   const q=nodes[j],x2=q.x*W,y2=q.y*H,d=Math.hypot(x-x2,y-y2);
   if(d<limit){
    const proximity=1-d/limit;const alpha=proximity*.68;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.strokeStyle="rgba(64,159,243,"+alpha+")";ctx.lineWidth=Math.max(.85,1.25*s);ctx.stroke();
    // Sparse traveling data pulses on some edges.
    if(((i*17+j*7)%11)===0&&d>28*s){
      const f=(phase*.38+((i+j)%7)/7)%1,px=x+f*(x2-x),py=y+f*(y2-y);
      glow(px,py,10*s,.65*proximity);ctx.beginPath();ctx.arc(px,py,2.1*s,0,Math.PI*2);ctx.fillStyle="rgba(166,239,255,"+(.42+proximity*.45)+")";ctx.fill();
    }
   }
  }
 }
 for(let i=0;i<count;i++){
  const p=nodes[i],x=p.x*W,y=p.y*H,twinkle=.55+.45*(.5+.5*Math.sin(phase*1.1+p.phase)),r=p.r*s;
  glow(x,y,Math.max(5,r*5.3),.43*twinkle);ctx.beginPath();ctx.arc(x,y,Math.max(.8,r),0,Math.PI*2);ctx.fillStyle="rgba(107,209,255,"+(.48+twinkle*.43)+")";ctx.fill();
 }
}
function step(ts){
 const dt=prev?Math.min(Math.max((ts-prev)/1000,0),.25):0;
 prev=ts;lastRender=ts;draw(dt);
}
function tick(ts){
 animationId=null;
 // ~30 FPS is smooth enough and avoids overloading the projector browser.
 if(!lastRender||ts-lastRender>=29)step(ts);
 animationId=requestAnimationFrame(tick);
}
function start(){
 if(animationId===null){prev=0;lastRender=0;animationId=requestAnimationFrame(tick)}
 // A timer resumes drawing even if an embedded browser throttles animation frames.
 if(watchdog===null)watchdog=setInterval(()=>{const now=performance.now();if(now-lastRender>140)step(now)},150);
}
function stop(){if(animationId!==null)cancelAnimationFrame(animationId);if(watchdog!==null)clearInterval(watchdog);animationId=null;watchdog=null;prev=0;lastRender=0}

const observer=new ResizeObserver(fitCanvas);observer.observe(slide);fitCanvas();start();return ()=>{observer.disconnect();stop()};
}
