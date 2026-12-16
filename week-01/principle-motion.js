"use strict";
/* Renderer-independent motion: each light travels on an SVG path using the
   browser's native animation timeline. Diagrams remain 620 × 372 canvases. */
function mountPrincipleMotion(slide,onStarted=()=>{}) {
  const host=slide.querySelector("#caseSlideshow");
  if(!host)return {show(){},startPending(){return false;},isWaiting(){return false;},dispose(){}};
  const NS="http://www.w3.org/2000/svg";
  const C={blue:"#1455ce",cyan:"#007eae",violet:"#7238ce",green:"#087e48",red:"#c21d43"};
  const el=(name,attrs={},parent)=>{
    const node=document.createElementNS(NS,name);
    Object.entries(attrs).forEach(([key,value])=>node.setAttribute(key,String(value)));
    if(parent)parent.append(node);
    return node;
  };
  let svg=null,playing=true,disposed=false,finished=false,waiting=false,active=0,monitor=0;
  const periods=[6.9,6.9,8.9];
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
  function flow(d,start,end,period,col,size=1,compact=false){
    const segment=el("g",{},svg);
    opacityWindow(segment,start,end,period,compact ? .43 : .62);
    el("path",{d,fill:"none",stroke:col,"stroke-width":compact ? 5.4 : 9,"stroke-opacity":.16,"stroke-linecap":"round","stroke-linejoin":"round"},segment);
    el("path",{d,fill:"none",stroke:col,"stroke-width":compact ? 2.1 : 3.3,"stroke-opacity":.85,"stroke-linecap":"round","stroke-linejoin":"round"},segment);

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
  const line=(pts,a,b,p,col,size=1,compact=false)=>flow(pathOf(pts),a,b,p,col,size,compact);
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
    const p=6.9;
    // One demonstration of the logic tree, not two separate loan cases.
    // Exact mirrors across y=177: A starts at the center of its bottom
    // edge; B starts at the center of its top edge. Same speed and duration.
    exampleText("판정 결과에 따라 참 또는 거짓 경로를 선택",.04,6.60,p,C.cyan);
    flow("M 103 164 H 31 Q 20 164 20 153 V 105 Q 20 94 31 94 H 175 Q 186 94 186 105 V 129",.04,1.32,p,C.blue,.88);
    flow("M 103 190 H 31 Q 20 190 20 201 V 249 Q 20 260 31 260 H 175 Q 186 260 186 249 V 225",.04,1.32,p,C.blue,.88);
    // Merge the inputs before entering the decision diamond.
    line([[186,129],[229,129],[229,177]],1.30,2.31,p,C.blue);
    line([[186,225],[229,225],[229,177]],1.30,2.31,p,C.blue);
    line([[229,177],[258,177]],2.30,2.76,p,C.blue,.8);
    // Light travels around both halves, converging at the outgoing vertex.
    line([[258,177],[319,129],[380,177]],2.74,3.68,p,C.cyan,.9);
    line([[258,177],[319,225],[380,177]],2.74,3.68,p,C.cyan,.9);
    line([[380,177],[416,177]],3.66,4.15,p,C.cyan,.86);
    // The two colored branches visualize alternative possible outcomes,
    // not the simultaneous granting and rejection of one application.
    line([[416,177],[416,129],[450,129]],4.13,5.34,p,C.green);
    line([[416,177],[416,225],[450,225]],4.13,5.34,p,C.red);
    // Start at each incoming left midpoint; the two loops mirror across y=177.
    flow("M 450 129 V 105 Q 450 94 461 94 H 589 Q 600 94 600 105 V 153 Q 600 164 589 164 H 461 Q 450 164 450 153 V 129",5.32,6.60,p,C.green,.88);
    flow("M 450 225 V 249 Q 450 260 461 260 H 589 Q 600 260 600 249 V 201 Q 600 190 589 190 H 461 Q 450 190 450 201 V 225",5.32,6.60,p,C.red,.88);
  }
  function ml(){
    const p=6.9,x=42,y=80,w=412,h=230;
    // Highlight both training clusters in the same pass, with opposed
    // directions, then trace the single learned decision boundary.
    const rx=w*.17,ry=h*.17;
    ellipse(x+w*.23,y+h*.73,rx,ry,.04,1.30,p,C.blue);
    const bx=x+w*.75,by=y+h*.24;
    flow(`M ${bx-rx} ${by} A ${rx} ${ry} 0 1 0 ${bx+rx} ${by} A ${rx} ${ry} 0 1 0 ${bx-rx} ${by}`,.04,1.30,p,C.violet,.78);
    line([[x+w*.05,y+h*.04],[x+w*.95,y+h*.96]],1.28,2.90,p,C.cyan);
    const px=x+w*.65,py=y+h*.31;
    diamond(px,py,12,12,2.88,3.61,p,C.green,.64);
    // The new sample belongs to the B side of the learned boundary in
    // this illustrative example; do not animate an alternative prediction.
    line([[px+11,py],[462,217]],3.59,5.27,p,C.green);
    rect(468,205,131,76,10,5.25,6.65,p,C.green);
  }
  function dl(){
    const p=8.9;
    // Exact coordinates of the visible 3-4-4-2 fully connected network.
    const layers=[
      [75,[113,181,249]], [230,[92,151,210,269]],
      [390,[92,151,210,269]], [545,[147,215]]
    ];
    const cols=[C.blue,C.violet,C.violet,C.green];
    const nodeWindows=[[.04,.97],[2.52,3.39],[4.92,5.79],[7.32,8.62]];
    const edgeWindows=[[.95,2.54],[3.37,4.94],[5.77,7.34]];
    // Every neuron within a layer lights at the very same time.
    layers.forEach(([x,ys],i)=>ys.forEach(y=>
      ellipse(x,y,15.6,15.6,...nodeWindows[i],p,cols[i],.62)));
    // Every edge in each adjacent layer pair carries a simultaneous signal.
    // Keep all dots compact so intersecting connections remain legible.
    for(let i=0;i<layers.length-1;i++){
      const [x1,ys1]=layers[i],[x2,ys2]=layers[i+1],col=i===0?C.blue:i===1?C.violet:C.green;
      for(const y1 of ys1)for(const y2 of ys2){
        const len=Math.hypot(x2-x1,y2-y1),u=(x2-x1)/len,v=(y2-y1)/len;
        line([[x1+u*14.5,y1+v*14.5],[x2-u*14.5,y2-v*14.5]],...edgeWindows[i],p,col,.50,true);
      }
    }
  }
  // Generative AI and Agentic / Physical AI deliberately remain static.
  const scenes=[symbolic,ml,dl,null,null];

  function syncToggle(){
    toggle.textContent=waiting?"▶ 효과 시작":finished?"↻ 효과 다시 재생":playing?"Ⅱ 효과 일시정지":"▶ 효과 재생";
    toggle.title=waiting?"Enter 또는 오른쪽 방향키로 효과 시작":finished?"현재 개념도의 빛 효과를 처음부터 1회 재생":playing?"움직이는 빛 효과 일시정지":"멈춘 위치부터 빛 효과 재생";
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
  function show(i,autoplay=true){
    if(disposed)return;
    stopMonitor();svg?.remove();svg=null;
    active=Math.max(0,Math.min(4,i));waiting=false;
    if(!scenes[active]){
      playing=false;finished=false;toggle.hidden=true;return;
    }
    toggle.hidden=false;
    if(!autoplay){waiting=true;playing=false;finished=false;syncToggle();return;}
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
  function startPending(){
    if(!waiting||disposed)return false;
    show(active);onStarted();return true;
  }
  function onToggle(){
    if(startPending())return;
    if(!svg)return;
    if(finished){show(active);return;}
    playing=!playing;
    if(playing){svg.unpauseAnimations();startMonitor();}else{svg.pauseAnimations();stopMonitor();}
    syncToggle();
  }
  const onKey=e=>{if(e.key==="Enter"||e.key===" ")e.stopPropagation();};
  toggle.addEventListener("click",onToggle);toggle.addEventListener("keydown",onKey);
  return {show,startPending,isWaiting:()=>waiting,dispose(){disposed=true;stopMonitor();svg?.remove();svg=null;toggle.remove();}};
}
