"use strict";
/* Renderer-independent motion: each light travels on an SVG path using the
   browser's native animation timeline. Diagrams remain 620 × 372 canvases. */
function mountPrincipleMotion(slide) {
  const host=slide.querySelector("#caseSlideshow");
  if(!host)return {show(){},dispose(){}};
  const NS="http://www.w3.org/2000/svg";
  const C={blue:"#1455ce",cyan:"#007eae",violet:"#7238ce",green:"#087e48",red:"#c21d43"};
  const el=(name,attrs={},parent)=>{
    const node=document.createElementNS(NS,name);
    Object.entries(attrs).forEach(([key,value])=>node.setAttribute(key,String(value)));
    if(parent)parent.append(node);
    return node;
  };
  let svg=null,playing=true,disposed=false,finished=false,active=0,monitor=0;
  const periods=[12.8,6.9,6.8,8.8,14];
  const toggle=document.createElement("button");
  toggle.type="button";toggle.className="principle-motion-toggle";
  slide.querySelector("#libraryVisual")?.append(toggle);
  const n=v=>Number(v.toFixed(5)).toString();
  const times=(values,period)=>values.map(v=>n(v/period)).join(";");
  const pathOf=points=>"M "+points.map(p=>p.join(" ")).join(" L ");
  function roundPath(x,y,w,h,r){
    return `M ${x+w} ${y+h/2} V ${y+h-r} Q ${x+w} ${y+h} ${x+w-r} ${y+h} H ${x+r} Q ${x} ${y+h} ${x} ${y+h-r} V ${y+r} Q ${x} ${y} ${x+r} ${y} H ${x+w-r} Q ${x+w} ${y} ${x+w} ${y+r} Z`;
  }
  function ellipsePath(x,y,rx,ry){
    return `M ${x+rx} ${y} A ${rx} ${ry} 0 1 1 ${x-rx} ${y} A ${rx} ${ry} 0 1 1 ${x+rx} ${y}`;
  }
  function diamondPath(x,y,rx,ry){
    return pathOf([[x-rx,y],[x,y-ry],[x+rx,y],[x,y+ry],[x-rx,y]]);
  }
  // Show an element only for its active stage; hide it again afterwards.
  // No completed-state frame is substituted when selecting a new concept.
  function opacityWindow(parent,start,end,period,strength=1){
    const a=Math.max(.001,start-.04),b=start+.06;
    const c=Math.max(b+.01,end-.08),d=Math.min(period-.001,end+.14);
    parent.setAttribute("opacity","0");
    el("animate",{
      attributeName:"opacity",dur:period+"s",begin:"0s",repeatCount:"1",
      calcMode:"linear",values:[0,0,strength,strength,0,0].join(";"),
      keyTimes:times([0,a,b,c,d,period],period)
    },parent);
  }
  // A clear, color-rimmed comet travels around a node or along an existing
  // arrow. The SVG timeline controls its actual position (not a static fill).
  function flow(d,start,end,period,col,size=1){
    const segment=el("g",{},svg);
    opacityWindow(segment,start,end,period,.62);
    el("path",{d,fill:"none",stroke:col,"stroke-width":9,"stroke-opacity":.16,"stroke-linecap":"round","stroke-linejoin":"round"},segment);
    el("path",{d,fill:"none",stroke:col,"stroke-width":3.3,"stroke-opacity":.85,"stroke-linecap":"round","stroke-linejoin":"round"},segment);

    const head=el("g",{"data-light":"moving",opacity:0},svg);
    opacityWindow(head,start,end,period);
    el("animateMotion",{
      path:d,dur:period+"s",begin:"0s",repeatCount:"1",
      calcMode:"linear",keyPoints:"0;0;1;1",keyTimes:times([0,start,end,period],period),
      rotate:"auto"
    },head);
    const bead=el("g",{transform:`scale(${size})`},head);
    el("path",{d:"M -25 0 Q -15 -6 -6 -5 L 0 -5 L 0 5 L -6 5 Q -15 6 -25 0 Z",fill:col,opacity:.52},bead);
    el("circle",{r:11.5,fill:col,opacity:.17},bead);
    el("circle",{r:7,fill:col,stroke:"#fff","stroke-width":1.1},bead);
    el("circle",{r:4,fill:"#fff"},bead);
  }
  const line=(pts,a,b,p,col,size=1)=>flow(pathOf(pts),a,b,p,col,size);
  const rect=(x,y,w,h,r,a,b,p,col,size=.88)=>flow(roundPath(x,y,w,h,r),a,b,p,col,size);
  const ellipse=(x,y,rx,ry,a,b,p,col,size=.78)=>flow(ellipsePath(x,y,rx,ry),a,b,p,col,size);
  const diamond=(x,y,rx,ry,a,b,p,col,size=.86)=>flow(diamondPath(x,y,rx,ry),a,b,p,col,size);
  function exampleText(str,a,b,p,col){
    const text=el("text",{x:310,y:76,fill:col,"font-size":17,"font-weight":750,
      "font-family":"Pretendard, Noto Sans KR, Malgun Gothic, Arial, sans-serif",
      "dominant-baseline":"middle","text-anchor":"middle"},svg);
    text.textContent=str;opacityWindow(text,a,b,p);
  }

  function symbolic(){
    const p=12.8;
    // In the first pass both conditions are true. In the second only A is
    // true. Each signal follows precisely the branch implied by AND.
    for(const ok of [true,false]){
      const o=ok?0:6.4,b=ok?C.blue:C.red,result=ok?C.green:C.red;
      exampleText(ok?"예시: A = 참, B = 참":"예시: A = 참, B = 거짓",o+.04,o+6.15,p,result);
      rect(20,94,166,70,11,o+.04,o+1.15,p,C.blue);
      rect(20,190,166,70,11,o+.04,o+1.15,p,b);
      line([[186,129],[229,129],[229,177],[258,177]],o+1.13,o+2.55,p,C.blue);
      line([[186,225],[229,225],[229,177],[258,177]],o+1.13,o+2.55,p,b);
      diamond(319,177,61,48,o+2.54,o+3.62,p,result);
      const y=ok?129:225;
      line([[380,177],[416,177],[416,y],[450,y]],o+3.60,o+4.92,p,result);
      rect(450,ok?94:190,150,70,11,o+4.90,o+6.15,p,result);
    }
  }
  function ml(){
    const p=6.9,x=42,y=80,w=412,h=230;
    [[.23,.73,C.blue],[.75,.24,C.violet]].forEach(([px,py,col])=>
      ellipse(x+w*px,y+h*py,w*.17,h*.17,.04,1.30,p,col));
    line([[x+w*.05,y+h*.04],[x+w*.95,y+h*.96]],1.28,2.9,p,C.cyan);
    const px=x+w*.65,py=y+h*.31;
    diamond(px,py,12,12,2.88,3.61,p,C.green,.64);
    line([[px+11,py],[462,217]],3.59,5.27,p,C.green);
    rect(468,205,131,76,10,5.25,6.65,p,C.green);
  }
  function dl(){
    const p=6.8,points=[[75,181],[230,151],[390,151],[545,215]];
    const cols=[C.blue,C.violet,C.violet,C.green];
    const nodeWindows=[[.04,.84],[2.09,2.79],[3.98,4.65],[5.83,6.55]];
    points.forEach(([x,y],i)=>ellipse(x,y,15.6,15.6,...nodeWindows[i],p,cols[i],.62));
    const arrowWindows=[[.83,2.1],[2.78,3.99],[4.64,5.84]];
    for(let i=0;i<3;i++){
      const a=points[i],b=points[i+1],len=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/len,v=(b[1]-a[1])/len;
      line([[a[0]+u*16,a[1]+v*16],[b[0]-u*16,b[1]-v*16]],...arrowWindows[i],p,cols[i+1]);
    }
  }
  function gen(){
    const p=8.8;
    [20,101,182].forEach((x,i)=>rect(x,77,75,49,8,.04+i*.15,1.05+i*.15,p,C.blue,.68));
    line([[262,102],[290,102]],1.35,2.05,p,C.blue,.75);
    rect(291,76,139,52,10,2.03,3.20,p,C.violet);
    line([[430,102],[458,102]],3.18,3.86,p,C.cyan,.75);
    rect(459,76,141,52,10,3.84,4.77,p,C.green);
    // Sweep the perimeter of the selected probability bar: the bar's
    // numerical value and size remain unchanged.
    rect(88,171,300,24,5,4.75,5.98,p,C.cyan,.78);
    rect(20,285,580,29,7,5.96,7.12,p,C.green,.82);
    rect(19,322,582,35,8,7.10,8.55,p,C.cyan,.82);
  }
  function track(y,o,p,col,returnX){
    const x=[20,169,318,467],w=131,h=49;
    const nodes=[[.04,.72],[1.37,2.04],[2.69,3.36],[4.01,4.80]];
    const arrows=[[.70,1.39],[2.02,2.71],[3.34,4.03]];
    x.forEach((xx,i)=>rect(xx,y,w,h,9,o+nodes[i][0],o+nodes[i][1],p,col,.72));
    for(let i=0;i<3;i++)line([[x[i]+w,y+h/2],[x[i+1]-3,y+h/2]],o+arrows[i][0],o+arrows[i][1],p,col,.65);
    line([[x[3]+w/2,y+h],[x[3]+w/2,y+h+23],[returnX,y+h+23],[returnX,y+h+2]],o+4.78,o+6.15,p,col);
    const returning=x.find(xx=>Math.abs(xx+w/2-returnX)<1);
    if(returning!==undefined)rect(returning,y,w,h,9,o+6.13,o+6.75,p,col,.72);
  }
  function agent(){const p=14;track(106,0,p,C.cyan,169+131/2);track(226,7,p,C.violet,20+131/2);}
  const scenes=[symbolic,ml,dl,gen,agent];

  function syncToggle(){
    toggle.textContent=finished?"↻ 효과 다시 재생":playing?"Ⅱ 효과 일시정지":"▶ 효과 재생";
    toggle.title=finished?"현재 개념도의 빛 효과를 처음부터 1회 재생":playing?"움직이는 빛 효과 일시정지":"멈춘 위치부터 빛 효과 재생";
    toggle.setAttribute("aria-label",toggle.title);
  }
  function stopMonitor(){if(monitor){clearInterval(monitor);monitor=0;}}
  function finish(){
    if(disposed||!svg||finished)return;
    playing=false;finished=true;
    // At the end every opacity animation returns to its hidden base value.
    // Freeze the completed timeline; the original diagram remains visible.
    svg.pauseAnimations();stopMonitor();syncToggle();
  }
  function startMonitor(){
    stopMonitor();
    monitor=setInterval(()=>{
      if(!disposed&&svg&&playing&&svg.getCurrentTime()>=periods[active])finish();
    },100);
  }
  function show(i){
    if(disposed)return;
    stopMonitor();svg?.remove();
    active=Math.max(0,Math.min(4,i));
    svg=el("svg",{class:"principle-motion",viewBox:"0 0 620 372",preserveAspectRatio:"xMidYMid meet","aria-hidden":"true","data-era":active,"focusable":"false"});
    scenes[active]();
    // A single native completion event is paired with the timeline monitor.
    // It follows actual SVG time (including a presenter's pause).
    const root=svg;
    const sentinel=el("g",{opacity:0},root);
    const ending=el("animate",{attributeName:"opacity",from:0,to:0,begin:"0s",dur:periods[active]+"s",repeatCount:"1"},sentinel);
    ending.addEventListener("endEvent",()=>{if(svg===root&&playing&&root.getCurrentTime()>=periods[active]-.05)finish();});
    host.append(svg);
    // A new concept starts one complete demonstration automatically.
    playing=true;finished=false;
    svg.setCurrentTime(0);svg.unpauseAnimations();
    syncToggle();startMonitor();
  }
  function onToggle(){
    if(!svg)return;
    if(finished){show(active);return;}
    playing=!playing;
    if(playing){svg.unpauseAnimations();startMonitor();}else{svg.pauseAnimations();stopMonitor();}
    syncToggle();
  }
  const onKey=e=>{if(e.key==="Enter"||e.key===" ")e.stopPropagation();};
  toggle.addEventListener("click",onToggle);toggle.addEventListener("keydown",onKey);
  return {show,dispose(){disposed=true;stopMonitor();svg?.remove();svg=null;toggle.remove();}};
}
