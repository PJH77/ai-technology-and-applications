"use strict";
/* A transparent, active-diagram-only animation layer.
   Coordinates are identical to the 620 × 372 static principle drawings.
   Only the signal path is animated; the background, labels, and diagrams remain still. */
function mountPrincipleMotion(slide) {
  const host=slide.querySelector("#caseSlideshow");
  if(!host) return {show(){},dispose(){}};
  const canvas=document.createElement("canvas");
  canvas.className="principle-motion";
  canvas.setAttribute("aria-hidden","true");
  canvas.width=1240;canvas.height=744;
  host.append(canvas);
  const c=canvas.getContext("2d");
  c.scale(2,2);c.lineCap="round";c.lineJoin="round";
  const C={blue:"#2869cf",cyan:"#087eaa",violet:"#7653ba",green:"#16916a",red:"#c94358"};
  const clamp=n=>Math.max(0,Math.min(1,n)), ease=n=>{n=clamp(n);return n*n*(3-2*n)};
  function windowAlpha(t,a,b,edge=.22){
    return ease((t-a)/edge)*ease((b-t)/edge);
  }
  function stroke(make,color,alpha,width=2.5) {
    if(alpha<=.001)return;
    c.save();c.globalAlpha=alpha;c.strokeStyle=color;c.lineWidth=width;
    c.shadowColor=color;c.shadowBlur=7;
    c.beginPath();make();c.stroke();c.restore();
  }
  function outline(x,y,w,h,r,color,alpha){
    stroke(()=>c.roundRect(x,y,w,h,r),color,alpha,3);
  }
  function ring(x,y,r,color,alpha){
    stroke(()=>c.arc(x,y,r,0,2*Math.PI),color,alpha,2.8);
  }
  function diamond(x,y,rx,ry,color,alpha){
    stroke(()=>{c.moveTo(x,y-ry);c.lineTo(x+rx,y);c.lineTo(x,y+ry);c.lineTo(x-rx,y);c.closePath()},color,alpha,3);
  }
  function pointAt(path,d){
    let left=Math.max(0,d);
    for(let n=1;n<path.length;n++){
      const a=path[n-1],b=path[n],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
      if(left<=len||n===path.length-1){const f=len?clamp(left/len):0;return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];}
      left-=len;
    }return path[0];
  }
  function pathLength(path){return path.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p[0]-path[i][0],p[1]-path[i][1]),0)}
  // A short, feathered trail follows the existing arrow without obscuring labels.
  function signal(path,t,start,end,color){
    if(t<start||t>end)return;
    const progress=clamp((t-start)/(end-start)),len=pathLength(path),dist=len*progress;
    const alpha=Math.min(1,progress*8,(1-progress)*8);
    const trail=Math.min(35,len*.28);
    c.save();
    for(let i=0;i<9;i++){
      const d=dist-trail*i/9;if(d<0)break;
      const [x,y]=pointAt(path,d);
      c.globalAlpha=alpha*(1-i/9)*.72;c.fillStyle=color;c.beginPath();c.arc(x,y,2.8*(1-i/14),0,Math.PI*2);c.fill();
    }
    const [x,y]=pointAt(path,dist);
    c.globalAlpha=alpha;c.shadowColor=color;c.shadowBlur=9;c.fillStyle=color;c.beginPath();c.arc(x,y,4.6,0,Math.PI*2);c.fill();
    c.shadowBlur=0;c.fillStyle="#fff";c.beginPath();c.arc(x,y,1.8,0,Math.PI*2);c.fill();c.restore();
  }
  function caption(text,x,y,color,alpha=1) {
    c.save();c.globalAlpha=alpha;c.font='650 15px Pretendard,"Noto Sans KR","Malgun Gothic",Arial,sans-serif';c.fillStyle=color;c.textAlign="center";c.textBaseline="middle";c.fillText(text,x,y);c.restore();
  }

  function symbolic(sec) {
    // An AND decision activates exactly one branch at a time: both true,
    // then a true / false input example. The current branch matches the inputs.
    const period=4.8,cycle=Math.floor(sec/period),t=sec%period,ok=cycle%2===0;
    const output=ok?C.green:C.red,bColor=ok?C.blue:C.red;
    caption(ok?"예시: A = 참, B = 참":"예시: A = 참, B = 거짓",310,76,output,windowAlpha(t,0,4.8,.28));
    outline(20,94,166,70,11,C.blue,windowAlpha(t,.02,1.5));
    outline(20,190,166,70,11,bColor,windowAlpha(t,.02,1.5));
    signal([[186,129],[229,129],[229,177],[258,177]],t,.62,1.95,C.blue);
    signal([[186,225],[229,225],[229,177],[258,177]],t,.62,1.95,bColor);
    diamond(319,177,61,48,output,windowAlpha(t,1.7,2.85));
    const y=ok?129:225;
    signal([[380,177],[416,177],[416,y],[450,y]],t,2.55,3.72,output);
    outline(450,ok?94:190,150,70,11,output,windowAlpha(t,3.4,4.72,.28));
  }
  function ml(sec){
    const t=sec%5.6;
    // Highlight the training groups, then the learned boundary; the new point
    // stays fixed where it is measured, and only its prediction signal moves.
    const x=42,y=80,w=412,h=230;
    const groups=[[.23,.73,C.blue],[.75,.24,C.violet]];
    groups.forEach(([px,py,color])=>stroke(()=>c.ellipse(x+w*px,y+h*py,w*.17,h*.17,0,0,2*Math.PI),color,windowAlpha(t,.06,1.35),2.1));
    const path=[[x+w*.05,y+h*.04],[x+w*.95,y+h*.96]];
    signal(path,t,1.05,2.5,C.cyan);
    const px=x+w*.65,py=y+h*.31;
    diamond(px,py,12,12,C.green,windowAlpha(t,2.25,3.35));
    signal([[px+11,py],[462,217]],t,3.0,4.35,C.green);
    outline(468,205,131,76,10,C.green,windowAlpha(t,4.05,5.48));
  }
  function dl(sec){
    const t=sec%4.8;
    // Trace the highlighted forward path through one example neuron per layer.
    const nodes=[[75,181],[230,151],[390,151],[545,215]],colors=[C.blue,C.violet,C.violet,C.green];
    nodes.forEach(([x,y],i)=>ring(x,y,16,colors[i],windowAlpha(t,.08+i*1.06,1.12+i*1.06)));
    for(let i=0;i<3;i++)signal([nodes[i],nodes[i+1]],t,.53+i*1.04,1.52+i*1.04,[C.blue,C.violet,C.green][i]);
    outline(19,322,582,35,8,C.cyan,windowAlpha(t,3.72,4.72));
  }
  function gen(sec){
    const t=sec%5.8;
    [20,101,182].forEach((x,i)=>outline(x,77,75,49,8,C.blue,windowAlpha(t,.08+i*.24,.95+i*.24)));
    signal([[257,102],[291,102]],t,.92,1.75,C.blue);
    outline(291,76,139,52,10,C.violet,windowAlpha(t,1.5,2.55));
    signal([[430,102],[459,102]],t,2.18,3.03,C.cyan);
    outline(459,76,141,52,10,C.green,windowAlpha(t,2.82,3.67));
    // Explain a possible token selection, rather than altering its probability.
    outline(88,171,300,24,5,C.cyan,windowAlpha(t,3.25,4.34));
    outline(20,285,580,29,7,C.green,windowAlpha(t,4.05,5.13));
    outline(19,322,582,35,8,C.cyan,windowAlpha(t,4.94,5.7));
  }
  function track(t,y,color,returnX){
    const xx=[20,169,318,467],ww=131,hh=49;
    xx.forEach((x,i)=>outline(x,y,ww,hh,9,color,windowAlpha(t,.04+i*.57,.83+i*.57,.17)));
    for(let i=0;i<3;i++)signal([[xx[i]+ww,y+hh/2],[xx[i+1]-3,y+hh/2]],t,.42+i*.57,.95+i*.57,color);
    signal([[xx[3]+ww/2,y+hh],[xx[3]+ww/2,y+hh+23],[returnX,y+hh+23],[returnX,y+hh+2]],t,2.05,3.88,color);
    const returning=xx.find(x=>Math.abs(x+ww/2-returnX)<1);
    if(returning!==undefined)outline(returning,y,ww,hh,9,color,windowAlpha(t,3.52,4.22));
  }
  function agent(sec){
    const t=sec%8.8;
    if(t<4.4)track(t,106,C.cyan,169+131/2);
    else track(t-4.4,226,C.violet,20+131/2);
  }
  const scenes=[symbolic,ml,dl,gen,agent];
  let active=0,start=performance.now(),raf=0,last=0,disposed=false;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  function render(now){
    raf=0;
    if(disposed||!canvas.isConnected||document.hidden||reduced.matches)return;
    if(now-last>=25){
      c.clearRect(0,0,620,372);
      scenes[active]((now-start)/1000);
      last=now;
    }
    raf=requestAnimationFrame(render);
  }
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;c.clearRect(0,0,620,372);}
  function show(i){
    active=Math.max(0,Math.min(4,i));canvas.dataset.era=String(active);
    stop();start=performance.now();last=0;
    if(!disposed&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(render);
  }
  function onVisibility(){if(document.hidden){stop();}else show(active);}
  function onPreference(){show(active);}
  document.addEventListener("visibilitychange",onVisibility);
  reduced.addEventListener("change",onPreference);
  return {show,dispose(){
    disposed=true;stop();document.removeEventListener("visibilitychange",onVisibility);
    reduced.removeEventListener("change",onPreference);canvas.remove();
  }};
}
