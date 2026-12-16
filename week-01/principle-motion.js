"use strict";
/* High-contrast signal flow for the five principle diagrams (620 × 372).
   The original diagram remains unchanged; this transparent layer follows its coordinates. */
function mountPrincipleMotion(slide) {
  const host=slide.querySelector("#caseSlideshow");
  if(!host) return {show(){},dispose(){}};
  const canvas=document.createElement("canvas");
  canvas.className="principle-motion";
  canvas.setAttribute("aria-hidden","true");
  canvas.width=1240;canvas.height=744;
  host.append(canvas);
  const c=canvas.getContext("2d");
  if(!c){canvas.remove();return {show(){},dispose(){}};}
  c.scale(2,2);c.lineCap="round";c.lineJoin="round";
  const color={blue:"#1557d4",cyan:"#0077a6",violet:"#6834c8",green:"#087d45",red:"#c21d43"};
  const clamp=n=>Math.max(0,Math.min(1,n));
  const smooth=n=>{n=clamp(n);return n*n*(3-2*n)};
  // Hold each completed stage, so the whole causal flow remains evident.
  const reveal=(t,start,end)=>smooth((t-start+.12)/.34)*smooth((end+.22-t)/.35);
  function shape(make,col,a,width=4.5,fill=false){
    if(a<=.001)return;
    c.save();c.beginPath();make();
    if(fill){c.globalAlpha=a*.075;c.fillStyle=col;c.fill();}
    c.globalAlpha=a*.22;c.strokeStyle=col;c.lineWidth=width+10;c.stroke();
    c.globalAlpha=a*.3;c.lineWidth=width+4;c.stroke();
    c.globalAlpha=a*.97;c.lineWidth=width;c.stroke();
    c.restore();
  }
  const outline=(x,y,w,h,r,col,a)=>shape(()=>c.roundRect(x,y,w,h,r),col,a,4.5,true);
  const ring=(x,y,r,col,a)=>shape(()=>c.arc(x,y,r,0,2*Math.PI),col,a,4.4,false);
  const diamond=(x,y,rx,ry,col,a)=>shape(()=>{c.moveTo(x,y-ry);c.lineTo(x+rx,y);c.lineTo(x,y+ry);c.lineTo(x-rx,y);c.closePath()},col,a,4.5,true);
  const pathLength=path=>path.slice(1).reduce((n,p,i)=>n+Math.hypot(p[0]-path[i][0],p[1]-path[i][1]),0);
  function pointAt(path,d){
    let left=Math.max(0,d);
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
      if(left<=len||i===path.length-1){const f=len?clamp(left/len):0;return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];}
      left-=len;
    }
    return path[0];
  }
  function traced(path,len,col,a){
    if(len<=0||a<=.001)return;
    let left=len;
    shape(()=>{
      c.moveTo(...path[0]);
      for(let i=1;i<path.length&&left>0;i++){
        const p=path[i-1],q=path[i],d=Math.hypot(q[0]-p[0],q[1]-p[1]);
        if(d<=left){c.lineTo(...q);left-=d;}
        else{const f=left/d;c.lineTo(p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f);break;}
      }
    },col,a,5.2);
  }
  // A bright, larger moving head and a persistent colored trace. Compared with
  // a tiny dot, this stays visible even on a bright lecture-room projector.
  function signal(path,t,start,arrival,end,col){
    if(t<start||t>end+.22)return;
    const len=pathLength(path),p=clamp((t-start)/(arrival-start)),d=len*p;
    const fade=smooth((end+.22-t)/.35);
    traced(path,d,col,(p<1?.98:.66)*fade);
    if(p>=1)return;
    const [x,y]=pointAt(path,d);
    c.save();
    c.globalAlpha=fade;
    c.fillStyle=col;
    c.shadowColor=col;c.shadowBlur=22;
    c.beginPath();c.arc(x,y,8.2,0,2*Math.PI);c.fill();
    c.shadowBlur=0;c.strokeStyle="#fff";c.lineWidth=2;
    c.stroke();
    c.fillStyle="#fff";c.beginPath();c.arc(x,y,3.1,0,2*Math.PI);c.fill();
    c.restore();
  }
  function caption(str,x,y,col,a){
    c.save();c.globalAlpha=a;c.font='750 17px Pretendard,"Noto Sans KR","Malgun Gothic",Arial,sans-serif';
    c.textAlign="center";c.textBaseline="middle";c.fillStyle=col;c.fillText(str,x,y);c.restore();
  }

  function symbolic(sec){
    const period=6.4,t=sec%period,ok=Math.floor(sec/period)%2===0,end=6.08;
    const result=ok?color.green:color.red,b=ok?color.blue:color.red;
    caption(ok?"A = 참, B = 참  →  허용":"A = 참, B = 거짓  →  거부",310,76,result,reveal(t,-.3,end));
    // Each example carries exactly one logically correct output.
    outline(20,94,166,70,11,color.blue,reveal(t,-.25,end));
    outline(20,190,166,70,11,b,reveal(t,-.25,end));
    signal([[186,129],[229,129],[229,177],[258,177]],t,.65,2.05,end,color.blue);
    signal([[186,225],[229,225],[229,177],[258,177]],t,.65,2.05,end,b);
    diamond(319,177,61,48,result,reveal(t,2.02,end));
    const y=ok?129:225;
    signal([[380,177],[416,177],[416,y],[450,y]],t,2.75,4.25,end,result);
    outline(450,ok?94:190,150,70,11,result,reveal(t,4.18,end));
  }
  function ml(sec){
    const t=sec%6.8,end=6.48,x=42,y=80,w=412,h=230;
    [[.23,.73,color.blue],[.75,.24,color.violet]].forEach(([px,py,col])=>
      shape(()=>c.ellipse(x+w*px,y+h*py,w*.17,h*.17,0,0,2*Math.PI),col,reveal(t,-.15,end),4));
    signal([[x+w*.05,y+h*.04],[x+w*.95,y+h*.96]],t,.75,2.55,end,color.cyan);
    const px=x+w*.65,py=y+h*.31;
    diamond(px,py,12,12,color.green,reveal(t,2.72,end));
    signal([[px+11,py],[462,217]],t,3.45,5.0,end,color.green);
    outline(468,205,131,76,10,color.green,reveal(t,4.95,end));
  }
  function dl(sec){
    const t=sec%6.7,end=6.38;
    const nodes=[[75,181],[230,151],[390,151],[545,215]],colors=[color.blue,color.violet,color.violet,color.green];
    const times=[-.2,1.78,3.12,4.47];
    for(let i=0;i<3;i++){
      const a=nodes[i],b=nodes[i+1],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
      const u=(b[0]-a[0])/len,v=(b[1]-a[1])/len;
      // Preserve each neuron's label rather than drawing through its center.
      const path=[[a[0]+u*16,a[1]+v*16],[b[0]-u*16,b[1]-v*16]];
      signal(path,t,.58+i*1.35,1.82+i*1.35,end,colors[i+1]);
    }
    nodes.forEach(([x,y],i)=>ring(x,y,15.5,colors[i],reveal(t,times[i],end)));
    outline(19,322,582,35,8,color.cyan,reveal(t,5.0,end));
  }
  function gen(sec){
    const t=sec%7.5,end=7.18;
    [20,101,182].forEach((x,i)=>outline(x,77,75,49,8,color.blue,reveal(t,-.15+i*.18,end)));
    signal([[262,102],[290,102]],t,.8,1.7,end,color.blue);
    outline(291,76,139,52,10,color.violet,reveal(t,1.66,end));
    signal([[430,102],[458,102]],t,2.2,3.1,end,color.cyan);
    outline(459,76,141,52,10,color.green,reveal(t,3.04,end));
    // Emphasize the illustrative selected token, not a change in probability.
    outline(88,171,300,24,5,color.cyan,reveal(t,3.65,end));
    outline(20,285,580,29,7,color.green,reveal(t,4.95,end));
    outline(19,322,582,35,8,color.cyan,reveal(t,6.0,end));
  }
  function track(t,y,col,returnX){
    const xx=[20,169,318,467],w=131,h=49,end=6.48;
    for(let i=0;i<3;i++)signal([[xx[i]+w,y+h/2],[xx[i+1]-3,y+h/2]],t,.55+i*.95,1.25+i*.95,end,col);
    xx.forEach((x,i)=>outline(x,y,w,h,9,col,reveal(t,i===0?-.2:1.2+(i-1)*.95,end)));
    signal([[xx[3]+w/2,y+h],[xx[3]+w/2,y+h+23],[returnX,y+h+23],[returnX,y+h+2]],t,3.55,5.65,end,col);
    // On arrival, draw an extra ring around the next decision's node.
    const ret=xx.find(x=>Math.abs(x+w/2-returnX)<1);
    if(ret!==undefined)shape(()=>c.roundRect(ret-3,y-3,w+6,h+6,11),col,reveal(t,5.59,end),3.5);
  }
  function agent(sec){
    const t=sec%13.6;
    if(t<6.8)track(t,106,color.cyan,169+131/2);
    else track(t-6.8,226,color.violet,20+131/2);
  }
  const scenes=[symbolic,ml,dl,gen,agent];
  const completed=[5.65,6.05,6.0,6.85,6.0];
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let active=0,elapsed=0,raf=0,previous=null,disposed=false,playing=!reduced.matches,manual=false;
  const toggle=document.createElement("button");
  toggle.type="button";toggle.className="principle-motion-toggle";
  slide.querySelector("#libraryVisual")?.append(toggle);
  function syncToggle(){
    toggle.textContent=playing?"Ⅱ 효과 일시정지":"▶ 효과 재생";
    toggle.title=playing?"현재 개념도의 빛 효과 일시정지":"현재 개념도의 빛 효과 재생";
    toggle.setAttribute("aria-label",toggle.title);
  }
  function paint(){
    c.clearRect(0,0,620,372);scenes[active](elapsed/1000);
  }
  function still(){
    c.clearRect(0,0,620,372);
    if(active===4){track(6.05,106,color.cyan,169+131/2);track(6.05,226,color.violet,20+131/2);}
    else scenes[active](completed[active]);
  }
  function render(now){
    raf=0;
    if(disposed||!canvas.isConnected||document.hidden||!playing)return;
    if(previous!==null)elapsed+=Math.min(now-previous,100);
    previous=now;paint();raf=requestAnimationFrame(render);
  }
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;previous=null;}
  function start(){stop();if(!disposed&&!document.hidden&&playing)raf=requestAnimationFrame(render);}
  function show(i){
    active=Math.max(0,Math.min(4,i));canvas.dataset.era=String(active);
    stop();elapsed=0;
    if(playing){paint();start();}else still();
    syncToggle();
  }
  function onVisibility(){if(document.hidden)stop();else if(playing)start();}
  function onPreference(){if(!manual){playing=!reduced.matches;show(active);}}
  function onToggle(){
    manual=true;playing=!playing;syncToggle();
    if(playing){elapsed=0;paint();start();}else stop();
  }
  // Keep keyboard activation of this control from also advancing the slide.
  const onKey=e=>{if(e.key==="Enter"||e.key===" ")e.stopPropagation();};
  toggle.addEventListener("click",onToggle);toggle.addEventListener("keydown",onKey);
  document.addEventListener("visibilitychange",onVisibility);
  reduced.addEventListener("change",onPreference);
  return {show,dispose(){
    disposed=true;stop();document.removeEventListener("visibilitychange",onVisibility);
    reduced.removeEventListener("change",onPreference);toggle.remove();canvas.remove();
  }};
}
