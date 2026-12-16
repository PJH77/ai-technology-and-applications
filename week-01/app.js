const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const frame=$("#frame"), slide=$("#slide"), stage=$("#stage"), panel=$("#panel");
let era=0, taxonomyStep=0, principleMotion=null, cleanupMotion=()=>{}, slideTimerHandle=null, slideDeadline=0;
let netPending=true, netRAF=0;
let index=0, panelMode="", netStep=0, timer=null, touchX=0,touchY=0;
const formatTime=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
const pad=n=>String(n).padStart(2,"0");
const total=slides.reduce((a,b)=>a+b.seconds,0);
let remaining=total;
function resize(){
 if(matchMedia("(max-width:600px) and (orientation:portrait)").matches){frame.style.width="";frame.style.height="";slide.style.transform="";return}
 const availableW=stage.clientWidth-24,availableH=stage.clientHeight-16;
 const scale=Math.max(.1,Math.min(availableW/1440,availableH/810));
 frame.style.width=1440*scale+"px";frame.style.height=810*scale+"px";slide.style.transform=`scale(${scale})`;
}
function updateSlideClock(){
 const el=$("#slideTimer");if(!el)return;
 const seconds=Math.max(0,Math.ceil((slideDeadline-performance.now())/1000));
 el.textContent=formatTime(seconds);el.setAttribute("datetime","PT"+seconds+"S");
 if(!seconds&&slideTimerHandle!==null){clearInterval(slideTimerHandle);slideTimerHandle=null;}
}
function startSlideClock(seconds){
 if(slideTimerHandle!==null)clearInterval(slideTimerHandle);
 slideDeadline=performance.now()+seconds*1000;updateSlideClock();
 slideTimerHandle=setInterval(updateSlideClock,125);
}
function updateEraNextTitle(){
 $("#next").title=principleMotion?.isWaiting()?"현재 개념도 효과 시작":era===4?"다음 슬라이드":"다음 개념도";
}
function setEra(i,syncNotes=true,autoplay=false){
 era=Math.max(0,Math.min(4,i));
 $$(".era-row").forEach((row,j)=>{row.classList.toggle("current",era===j);row.setAttribute("aria-pressed",era===j?"true":"false")});
 $$(".case-image").forEach((img,j)=>{img.classList.toggle("active",era===j);img.setAttribute("aria-hidden",era===j?"false":"true")});
 $("#counter").textContent="02 / 14 · "+(era+1)+"/5";
 $("#prev").title=era===0?"이전 슬라이드":"이전 개념도";
 principleMotion?.show(era,autoplay);
 updateEraNextTitle();
 if(syncNotes&&panel.open&&panelMode==="notes"){
   populatePanel("notes");
   panel.querySelector(".note-section.current")?.scrollIntoView({block:"nearest"});
 }
}
function setTaxonomy(i,animate=true,syncNotes=true){
 taxonomyStep=Math.max(0,Math.min(4,i));
 $$("[data-taxonomy-step]").forEach(el=>{
   const step=Number(el.dataset.taxonomyStep),visible=step<=taxonomyStep;
   const newlyVisible=visible&&el.dataset.revealed!=="true";
   if(!visible)el.classList.remove("taxonomy-enter");
   el.dataset.revealed=String(visible);
   el.setAttribute("aria-hidden",String(!visible));
   if(animate&&newlyVisible&&step===taxonomyStep)el.classList.add("taxonomy-enter");
 });
 $("#counter").textContent=pad(index+1)+" / "+pad(slides.length)+" · "+(taxonomyStep+1)+"/5";
 $("#prev").title=taxonomyStep===0?"이전 슬라이드":"이전 단계";
 $("#next").title=taxonomyStep===4?"다음 슬라이드":"다음 단계";
 if(syncNotes&&panel.open&&panelMode==="notes"){
   populatePanel("notes");
   panel.querySelector(".note-section.current")?.scrollIntoView({block:"nearest"});
 }
}
function render(i,updateHash=true,entryEra=0){
 cleanupMotion();cleanupMotion=()=>{}; cancelAnimationFrame(netRAF);
 index=Math.min(slides.length-1,Math.max(0,i));const s=slides[index];
 slide.className="slide "+s.theme;
 const custom=index<=1;
 slide.innerHTML=s.html+(custom?"":`<footer class="slide-foot"><button data-current-refs aria-label="이 슬라이드의 출처">${s.refs.length?"참고: "+refLabel(s.refs):""}</button><span>${pad(index+1)} / ${pad(slides.length)} · <time id="slideTimer" role="timer" aria-label="슬라이드 남은 시간" aria-live="off" datetime="PT${s.seconds}S">${formatTime(s.seconds)}</time></span></footer>`);
 $("#counter").textContent=pad(index+1)+" / "+pad(slides.length);
 $("#reviewStatus").textContent="검토본 · 수정 적용";
 $("#prev").disabled=index===0;$("#next").disabled=index===slides.length-1;$("#progress").style.width=(index+1)/slides.length*100+"%";
 $("#prev").title="이전 슬라이드";$("#next").title="다음 슬라이드";
 $(".progress-track").setAttribute("aria-valuenow",index+1);
 $$(".chapters button").forEach((b,i)=>{b.classList.toggle("active",i===s.part);b.setAttribute("aria-current",i===s.part?"step":"false")});
 if(updateHash)history.replaceState(null,"","#slide-"+(index+1));
 stage.scrollTop=0;
 drawVisuals();resize();
 if(index===4)setNet(entryEra===3?3:0);
 if(index===0)cleanupMotion=mountConstellation(slide);
 if(index===1){
   drawPrincipleDiagrams();
   principleMotion=mountPrincipleMotion(slide,()=>{
     updateEraNextTitle();
     if(panel.open&&panelMode==="notes")populatePanel("notes");
   });
   cleanupMotion=()=>{principleMotion?.dispose();principleMotion=null;};
   setEra(entryEra,false);
   $$(".era-row").forEach((row,j)=>row.addEventListener("click",()=>setEra(j)));
 }
 if(index===2)setTaxonomy(entryEra,entryEra===0,false);
 resetLater();
 startSlideClock(s.seconds);
 slide.querySelector("[data-current-refs]")?.addEventListener("click",()=>showPanel("slideSources"));
 if(panel.open&&panelMode==="notes"){populatePanel("notes");panel.scrollTop=0;}
}
let laterStep=0,laterAnimations=[];
const laterSelectors={5:[".arch[data-unused]",".arch:nth-child(2)",".arch:nth-child(3)",".arch:nth-child(4)"],6:[".gen-card:nth-child(3)"],10:[".agent-flow .goal",".agent-flow .flow .node:nth-of-type(1)",".agent-flow .flow .node:nth-of-type(2)",".agent-flow .flow .node:nth-of-type(3)",".agent-flow .feedback"],11:[".physical-flow .flow",".feedback-loop"],13:[".closing"]};
function resetLater(){
 laterAnimations.forEach(x=>x.cancel());laterAnimations=[];laterStep=0;
 if(index===13){
  const closing=slide.querySelector(".closing");if(closing)closing.style.visibility="hidden";
  const canvas=document.createElement("canvas");canvas.id="constellation";canvas.className="constellation-layer closing-stars";canvas.setAttribute("aria-hidden","true");slide.prepend(canvas);
  cleanupMotion=mountConstellation(slide);
  $("#next").disabled=false;$("#next").title="마무리 메시지 표시";
 }
 if([5,10,11].includes(index))$("#next").title="개념도 효과 시작";
}
function laterNext(){
 const groups={5:[[".arch:nth-child(1)"],[".arch:nth-child(2)"],[".arch:nth-child(3)"],[".arch:nth-child(4)"]],10:[[".agent-flow .goal",".agent-flow .flow .node",".agent-flow .feedback"]],11:[[".physical-flow .flow .node",".feedback-loop"]],13:[[".closing"]]}[index];
 if(!groups||laterStep>=groups.length)return false;
 const current=groups[laterStep++];laterAnimations.forEach(x=>x.cancel());laterAnimations=[];
 if(index===13){const el=slide.querySelector(".closing");el.style.visibility="visible";laterAnimations.push(el.animate([{opacity:0},{opacity:1}],{duration:950,fill:"both"}));$("#next").disabled=true;return true;}
 const els=current.flatMap(q=>Array.from(slide.querySelectorAll(q)));
 els.forEach((el,i)=>{laterAnimations.push(el.animate([{boxShadow:"0 0 0 0 rgba(42,112,225,0)"},{boxShadow:"0 0 0 4px rgba(42,112,225,.65),0 0 22px rgba(42,112,225,.35)"},{boxShadow:"0 0 0 0 rgba(42,112,225,0)"}],{duration:850,delay:i*650}));});
 if(index===5){
 const cv=els[0]?.querySelector("canvas");if(cv){const start=performance.now(),kind=cv.dataset.type,slideIndex=index,step=laterStep;
 function tick(now){if(index!==slideIndex||laterStep!==step||!cv.isConnected)return;const t=Math.min(1,(now-start)/2600);drawArch(cv);const ctx=cv.getContext("2d");ctx.save();ctx.strokeStyle="#ed9b24";ctx.fillStyle="#ed9b24";ctx.lineWidth=2.5;ctx.shadowColor="#f3b44d";ctx.shadowBlur=7;
 if(kind==="dnn"){
 const cols=[[27,[43,78,113]],[91,[28,61,94,127]],[158,[59,98]]];
 if(t<.12||t>=.88){const col=cols[t<.12?0:2];for(const y of col[1]){ctx.beginPath();ctx.arc(col[0],y,11,0,Math.PI*2);ctx.stroke();}}
 else {const k=t<.50?0:1,u=k===0?(t-.12)/.38:(t-.50)/.38;for(const y of cols[k][1])for(const yy of cols[k+1][1]){const x=cols[k][0]+(cols[k+1][0]-cols[k][0])*u,py=y+(yy-y)*u;ctx.beginPath();ctx.moveTo(cols[k][0],y);ctx.lineTo(x,py);ctx.stroke();ctx.beginPath();ctx.arc(x,py,2.8,0,Math.PI*2);ctx.fill();}}
 }
 if(kind==="cnn"){const k=Math.min(8,Math.floor(t*9));ctx.strokeRect(10+(k%3)*12,37+Math.floor(k/3)*12,35,35);}
 if(kind==="rnn"){const x=30+124*t;ctx.beginPath();ctx.arc(x,77,4,0,Math.PI*2);ctx.fill();}
 if(kind==="transformer"){const xs=[27,72,117,162],k=Math.min(3,Math.floor(t*4));for(let j=0;j<=k;j++){ctx.beginPath();ctx.moveTo(xs[k],47);ctx.lineTo(xs[j],105);ctx.stroke();}}
 ctx.restore();if(t<1)requestAnimationFrame(tick);}
 requestAnimationFrame(tick);}
 }
 if(index===6){const cv=slide.querySelector(".gen-card:nth-child(3) canvas:last-of-type");if(cv){const start=performance.now();function tick(now){if(index!==6||!cv.isConnected)return;const t=Math.min(1,(now-start)/2700);cv.dataset.noise=String(1-t);drawDiff(cv);if(t<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);}}
 $("#next").title=laterStep<groups.length?"다음 개념도 효과":"다음 슬라이드";return true;
}
function change(n){
 if(n>0&&laterNext())return;
 if(index===1){
   if(n>0&&principleMotion?.startPending())return;
   if(n>0&&era<4){setEra(era+1);return;}
   if(n<0&&era>0){setEra(era-1);return;}
 }
 if(index===2){
   if(n>0&&taxonomyStep<4){setTaxonomy(taxonomyStep+1);return;}
   if(n<0&&taxonomyStep>0){setTaxonomy(taxonomyStep-1,false);return;}
 }
 if(index===4){if(n>0&&netPending){netPending=false;playNet();return;}if(n>0&&netStep<3){setNet(netStep+1);return;}if(n<0&&netStep>0){setNet(netStep-1);return;}}
 if(n>0&&index===slides.length-1||n<0&&index===0)return;
 render(index+n,true,(index===2||index===3)&&n<0?4:index===5&&n<0?3:0);
}
function hashIndex(){const m=location.hash.match(/^#slide-(\d+)$/);return m?Math.min(slides.length-1,Math.max(0,Number(m[1])-1)):0}
function populatePanel(type){
 panelMode=type;let title,body;
 if(type==="toc"){
 title=`강의 목차 · ${slides.length}장 / ${Math.floor(total/60)}분${total%60?` ${total%60}초`:""}`;body=`<div class="toc-list">${slides.map((s,i)=>`<button class="toc-item ${i===index?"current":""}" data-go="${i}"><strong>${pad(i+1)}</strong><span>${s.title}<small>${formatTime(s.seconds)}</small></span></button>`).join("")}</div>`;
 }else if(type==="notes"){
 const s=slides[index],before=slides.slice(0,index).reduce((a,x)=>a+x.seconds,0);
 const escapeText=v=>String(v).replace(/[&<>"]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
 const stepNotes=index===1||index===2||index===4;
 const noteStep=index===1?era:index===4?netStep:taxonomyStep,stepLabel=index===1?"그림":"단계";
 title=`발표자 노트 · ${pad(index+1)} / ${pad(slides.length)}${stepNotes?` · ${stepLabel} ${noteStep+1}/${index===4?4:5}`:""}`;
 let elapsed=0;
 const sections=s.notes.map((note,j)=>{
   const start=elapsed;elapsed+=note.seconds;
   const current=stepNotes&&noteStep===j;
   return `<section class="note-section${current?" current":""}"${current?' aria-current="step"':""}><div class="note-heading"><strong>${escapeText(note.heading)}</strong><time>${formatTime(start)}–${formatTime(elapsed)}</time></div><div class="note-cue"><b>진행</b> ${escapeText(note.cue)}</div><p class="note-script">${escapeText(note.script)}</p></section>`;
 }).join("");
 body=`<div class="notes-meta">권장 시간 ${formatTime(s.seconds)} · 누적 목표 ${formatTime(before+s.seconds)} / ${formatTime(total)}</div><h3 class="note-title">${escapeText(s.title)}</h3><p class="note-guide">시간은 슬라이드 진입 기준입니다. ‘진행’은 조작 안내이며, 본문만 발표합니다.</p><div class="notes-text">${sections}</div><details class="note-extra"><summary>보충 설명 · 질문 시 활용 (12분 대본 제외)</summary><p>${escapeText(s.extraNotes)}</p></details><div class="note-nav"><button data-note-move="-1" ${index===0?"disabled":""}>${stepNotes&&noteStep>0?"이전 "+stepLabel:"이전 슬라이드"}</button><button data-note-move="1" ${index===slides.length-1?"disabled":""}>${(index===1&&principleMotion?.isWaiting()||index===4&&netPending)?"효과 시작":stepNotes&&noteStep<(index===4?3:4)?"다음 "+stepLabel:"다음 슬라이드"}</button></div>`;
 }else{
 const keys=type==="slideSources"?slides[index].refs:Object.keys(sources);
 title=type==="slideSources"?"현재 슬라이드 출처":"강의 참고문헌";
 body=`<p style="color:#a9c0dd;margin:0 0 15px">원천 논문과 2026년 주요 동향 보고서입니다. 도표 중 가상 데이터와 개념도는 각 슬라이드에 구분했습니다.</p><div class="refs">${keys.map(k=>{const r=sources[k];return `<a class="ref" href="${r.url}" target="_blank" rel="noopener noreferrer">${r.title}<span>${r.desc}</span></a>`}).join("")}</div>${type==="slideSources"?'<div class="note-nav"><button data-all-refs>전체 참고문헌</button></div>':""}`;
 }
 $("#panelTitle").textContent=title;$("#panelBody").innerHTML=body;
 $$("#panelBody [data-go]").forEach(b=>b.addEventListener("click",()=>{render(Number(b.dataset.go));panel.close()}));
 $$("#panelBody [data-note-move]").forEach(b=>b.addEventListener("click",()=>change(Number(b.dataset.noteMove))));
 $("#panelBody [data-all-refs]")?.addEventListener("click",()=>populatePanel("sources"));
}
function showPanel(type){populatePanel(type);if(!panel.open)panel.showModal();panel.scrollTop=0;if(type==="notes"&&((index===1&&era>0)||(index===2&&taxonomyStep>0)))panel.querySelector(".note-section.current")?.scrollIntoView({block:"nearest"});}
function togglePanel(type){if(panel.open&&panelMode===type)panel.close();else showPanel(type)}
function full(){if(document.fullscreenElement){document.exitFullscreen?.().catch(()=>{});}else if(document.documentElement.requestFullscreen){document.documentElement.requestFullscreen().catch(()=>showFullscreenHint())}else showFullscreenHint()}
function showFullscreenHint(){const b=$("#fullBtn");const old=b.innerHTML;b.textContent="브라우저 전체 화면 사용";setTimeout(()=>b.innerHTML=old,2400)}
function updateTimer(){const t=$("#timer");t.textContent=formatTime(remaining);$("#timerBtn").classList.toggle("timer-expired",remaining===0)}
function toggleTimer(){
 if(timer){clearInterval(timer);timer=null;$("#timerBtn").title="타이머 다시 시작";return}
 if(remaining<=0)remaining=total;
 $("#timerBtn").title="타이머 일시정지";updateTimer();
 let target=Date.now()+remaining*1000;
 timer=setInterval(()=>{remaining=Math.max(0,Math.ceil((target-Date.now())/1000));updateTimer();if(!remaining){clearInterval(timer);timer=null}},250)
}
function controls(){
 $("#prev").onclick=()=>change(-1);$("#next").onclick=()=>change(1);$("#tocBtn").onclick=()=>togglePanel("toc");$("#notesBtn").onclick=()=>togglePanel("notes");$("#sourcesBtn").onclick=()=>togglePanel("sources");$("#fullBtn").onclick=full;$("#closePanel").onclick=()=>panel.close();$("#timerBtn").onclick=toggleTimer;
 $$(".chapters button").forEach(b=>b.onclick=()=>render(Number(b.dataset.jump)));
 document.addEventListener("fullscreenchange",()=>{const b=$("#fullBtn");b.innerHTML=document.fullscreenElement?"⛶ <span>전체 화면 종료</span>":"⛶ <span>전체 화면</span>";requestAnimationFrame(resize)});
 window.addEventListener("resize",resize);window.addEventListener("hashchange",()=>render(hashIndex(),false));
 document.addEventListener("keydown",e=>{
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.repeat){if(["ArrowLeft","ArrowRight","PageDown","PageUp","Enter"," "].includes(e.key))e.preventDefault();return;}
  if(panel.open){if(panelMode==="notes"&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();change(e.key==="ArrowLeft"?-1:1)}return}
  if(e.key==="ArrowRight"||e.key==="PageDown"||e.key==="Enter"||(e.key===" "&&e.target.tagName!=="BUTTON"&&e.target.tagName!=="A")){e.preventDefault();change(1)}
  if(e.key==="ArrowLeft"||e.key==="PageUp"){e.preventDefault();change(-1)}
  if(e.key==="Home"){e.preventDefault();render(0)}
  if(e.key==="End"){e.preventDefault();render(slides.length-1)}
  if(e.key.toLowerCase()==="f")full();
  if(e.key.toLowerCase()==="m")showPanel("toc");
  if(e.key.toLowerCase()==="n")showPanel("notes");
 });
 stage.addEventListener("touchstart",e=>{touchX=e.changedTouches[0].screenX;touchY=e.changedTouches[0].screenY},{passive:true});
 stage.addEventListener("touchend",e=>{if(e.target.closest("button"))return;const x=e.changedTouches[0].screenX-touchX,y=e.changedTouches[0].screenY-touchY;if(Math.abs(x)>70&&Math.abs(x)>Math.abs(y)*1.5)change(x<0?1:-1)},{passive:true});
 panel.addEventListener("click",e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}});
}
function ctxFor(canvas,w,h){canvas.width=w*2;canvas.height=h*2;const c=canvas.getContext("2d");c.scale(2,2);c.lineCap="round";c.lineJoin="round";return c}
function circle(c,x,y,r,fill,stroke=null,sw=1){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=sw;c.stroke()}}
function line(c,x1,y1,x2,y2,color,width=1){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
function text(c,t,x,y,size=15,color="#304d78",weight=500,align="center"){c.font=`${weight} ${size}px Arial, "Malgun Gothic", sans-serif`;c.fillStyle=color;c.textAlign=align;c.textBaseline="middle";c.fillText(t,x,y)}
function arr(c,x1,y1,x2,y2,color,width=2){line(c,x1,y1,x2,y2,color,width);const a=Math.atan2(y2-y1,x2-x1),l=8;line(c,x2,y2,x2-l*Math.cos(a-.5),y2-l*Math.sin(a-.5),color,width);line(c,x2,y2,x2-l*Math.cos(a+.5),y2-l*Math.sin(a+.5),color,width)}
function rect(c,x,y,w,h,fill,stroke){c.fillStyle=fill;c.fillRect(x,y,w,h);if(stroke){c.strokeStyle=stroke;c.lineWidth=1.1;c.strokeRect(x,y,w,h)}}
function seeded(seed=1){return ()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
function drawScatter(cv){
 const c=ctxFor(cv,270,152),r=seeded(33),t=cv.dataset.type;
 for(let x=25;x<=250;x+=37)line(c,x,10,x,139,"#dae6f7");for(let y=19;y<142;y+=26)line(c,12,y,258,y,"#dae6f7");
 const groups=t==="supervised"?[[76,99,"#3978df"],[193,51,"#d78349"]]:[[66,48,"#3978df"],[125,110,"#0eabaf"],[211,55,"#a66be2"]];
 groups.forEach((g,j)=>{for(let k=0;k<19;k++){const a=r()*Math.PI*2,d=10+25*r();circle(c,g[0]+Math.cos(a)*d,g[1]+Math.sin(a)*d*.7,3.8,g[2])}});
 if(t==="supervised"){c.setLineDash([5,4]);line(c,90,13,170,142,"#526e97",2);c.setLineDash([])}else{groups.forEach(g=>{c.beginPath();c.ellipse(g[0],g[1],41,31,0,0,2*Math.PI);c.strokeStyle=g[2];c.lineWidth=1.5;c.setLineDash([4,3]);c.stroke();c.setLineDash([])})}
}
const netInfo=[
 {label:"01 · FORWARD PROPAGATION",title:"순전파: 예측값 계산",formula:"ŷ = f(Wx + b)",desc:"입력 x에 가중치 W와 편향 b를 적용하고 활성화 함수를 통과시킨다. 이 연산이 각 층에서 반복된다.",extra:"Input → Hidden → Output"},
 {label:"02 · LOSS FUNCTION",title:"손실: 예측 오차 측정",formula:"L = (1/N) Σ(yᵢ − ŷᵢ)²",desc:"예측값 ŷ와 실제 정답 y의 차이를 계산한다. 평균 제곱 오차(MSE)는 회귀 문제의 대표적인 손실 함수다.",extra:"Prediction + Label → Loss"},
 {label:"03 · BACKPROPAGATION",title:"역전파와 가중치 갱신",formula:"Wₜ₊₁ = Wₜ − η∇<sub>W</sub>L",desc:"연쇄법칙으로 손실의 기울기를 구하고, 최적화 알고리즘이 학습률 η에 따라 가중치를 업데이트한다.",extra:"Gradient → Weight Update"}
];
function drawNetwork(step){
 let cv=$("#networkCanvas");if(!cv)return;const c=ctxFor(cv,730,328);const cols=[[82,[65,145,225]],[255,[46,112,178,244]],[425,[98,192]]];let backward=step===2;
 cols.slice(0,-1).forEach((col,i)=>col[1].forEach(y=>cols[i+1][1].forEach(yy=>line(c,col[0],y,cols[i+1][0],yy,backward?"#d484276e":"#8cafe6",1.7))));
 cols.forEach((col,i)=>col[1].forEach((y,j)=>{circle(c,col[0],y,23,i===0?"#7185a5":i===1?(backward?"#d7852b":"#326ddf"):"#0e9eb9","#fff",2);text(c,i===0?"x"+(j+1):i===1?"σ":"ŷ"+(j+1),col[0],y,17,"#fff",700)}));
 cols[2][1].forEach(y=>line(c,448,y,551,145,"#94a9c9",2));
 rect(c,552,119,125,54,step===1?"#d95159":"#61718e");text(c,"Loss",615,145,20,"#fff",700);
 text(c,"정답 y",615,89,15,"#436082",600);arr(c,615,100,615,118,"#7896b9",1.6);
 text(c,"Input",82,290,16);text(c,"Hidden",255,290,16);text(c,"Output",425,290,16);text(c,"Loss",615,290,16);
 if(step===0){arr(c,105,22,449,22,"#2e73e6",3);text(c,"Forward",280,11,13,"#2867d8",700)}
 if(step===1){circle(c,615,145,40,"#d9515900","#ed9a9f",2)}
 if(step===2){c.setLineDash([7,4]);arr(c,615,195,615,263,"#d7852b",2.8);arr(c,615,263,82,263,"#d7852b",2.8);c.setLineDash([]);text(c,"Gradient",351,278,14,"#b56918",700)}
 const data=netInfo[step];$("#netExplanation").innerHTML=`<div class="tag">${data.label}</div><h2>${data.title}</h2><div class="formula">${data.formula}</div><p>${data.desc}</p><div class="pill" style="align-self:flex-start">${data.extra}</div>`;
 Array.from(document.querySelectorAll("[data-net]")).forEach(b=>{b.classList.toggle("active",Number(b.dataset.net)===step);b.setAttribute("aria-pressed",String(Number(b.dataset.net)===step))})
}
function drawArch(cv){
 const c=ctxFor(cv,190,150),type=cv.dataset.type;
 if(type==="dnn"){const cols=[[27,[43,78,113]],[91,[28,61,94,127]],[158,[59,98]]];cols.slice(0,-1).forEach((col,i)=>col[1].forEach(y=>cols[i+1][1].forEach(yy=>line(c,col[0],y,cols[i+1][0],yy,"#94b5e9",1.4))));cols.forEach((a,i)=>a[1].forEach(y=>circle(c,a[0],y,9,i===1?"#2866da":"#0a8ea8","#fff",1.5)))}
 if(type==="cnn"){for(let i=0;i<5;i++)for(let j=0;j<5;j++)rect(c,10+i*12,37+j*12,11,11,i>=1&&i<=3&&j>=1&&j<=3?"#557ce2":"#c3d8f4","#fff");arr(c,73,65,98,65,"#527aa7");for(let a=2;a>=0;a--)for(let i=0;i<3;i++)for(let j=0;j<3;j++)rect(c,106+i*14+a*7,51+j*14-a*7,13,13,`rgba(31,114,207,${.45+a*.2})`,"#e9f4ff");text(c,"Filter",40,117,13);text(c,"Feature maps",137,117,12)}
 if(type==="rnn"){[30,92,154].forEach((x,i)=>{rect(c,x-20,58,40,38,"#2b6cdd");text(c,"h"+(i+1),x,77,16,"#fff",700);arr(c,x,125,x,99,"#668fbf");text(c,"x"+(i+1),x,137,13);if(i<2)arr(c,x+21,77,x+40,77,"#426caa");c.beginPath();c.arc(x,47,12,Math.PI*.15,Math.PI*1.85);c.strokeStyle="#799cc9";c.lineWidth=1.6;c.stroke()})}
 if(type==="transformer"){const xs=[27,72,117,162];xs.forEach(x=>circle(c,x,35,12,"#3575dc"));xs.forEach((x,i)=>xs.forEach((xx,j)=>{if(j<=i)line(c,x,47,xx,105,`rgba(54,103,213,${i===j?.85:.25})`,i===j?2.7:1.5)}));xs.forEach(x=>circle(c,x,113,12,"#0d99ae"));text(c,"Attention",95,75,13,"#255293",700)}
}
function drawDiff(cv){
 const w=62,h=62;
 const scene=Number(cv.dataset.scene||0),ctx=ctxFor(cv,w,h), noise=Number(cv.dataset.noise),r=seeded(243+scene*53);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const sky=[176,218,250],sun=[251,191,72],mount=[55,118,160],hill=[74,154,155],water=[36,103,157];
  let base=sky;if(Math.hypot(x-45,y-15)<8)base=sun;
  if(y>16+Math.abs(x-20)*1.15)base=mount;
  if(y>26+Math.abs(x-44)*.8)base=hill;
  if(y>43)base=water;
  if(scene===1){base=[231,197,170];if(Math.hypot(x-14,y-15)<7)base=[255,233,148];if(y>19+Math.abs(x-43)*.9)base=[107,94,151];if(y>30+Math.abs(x-17)*.65)base=[181,111,105];if(y>47)base=[110,139,166];}
  if(scene===2){base=[181,223,228];if(Math.hypot(x-33,y-13)<8)base=[255,211,112];if(y>13+Math.abs(x-35)*1.15)base=[85,137,113];if(y>31+Math.abs(x-10)*.7)base=[130,171,94];if(y>48)base=[69,123,142];}
  const v=base.map(k=>Math.round((1-noise)*k+noise*r()*255));ctx.fillStyle=`rgb(${v.join(",")})`;ctx.fillRect(x,y,1,1)
 }
}

function drawEpoch(){
 const cv=$("#networkCanvas"),c=ctxFor(cv,730,328);
 Array.from(document.querySelectorAll("[data-net]")).forEach(b=>{b.classList.toggle("active",Number(b.dataset.net)===3);b.setAttribute("aria-pressed",String(Number(b.dataset.net)===3))});
 text(c,"전체 학습 데이터 1,000개 = 1 Epoch",365,24,23,"#194680",750);
 for(let i=0;i<4;i++){
 const x=20+i*176;
 rect(c,x,51,162,45,"#dceaff","#87a9df");text(c,"Batch "+(i+1)+" · 250개",x+81,73,17,"#194680",700);
 ["순전파","손실 계산","역전파","가중치 갱신"].forEach((label,j)=>{const y=108+j*39;rect(c,x,y,162,31,["#2863df","#d95159","#d7852b","#16816b"][j]);text(c,label,x+81,y+15,16,"#fff",700);});
 text(c,"Iteration "+(i+1),x+81,278,17,"#194680",700);
 }
 text(c,"4 Iterations = 1 Epoch",365,311,23,"#194680",800);
 $("#netExplanation").innerHTML='<div class="tag">04 · TRAINING LOOP</div><h2>Batch · Iteration · Epoch</h2><p><b>Batch</b> : 한 번에 처리하는 데이터 묶음</p><p><b>Iteration</b> : 한 배치의 순전파·손실·역전파·가중치 갱신</p><p><b>Epoch</b> : 전체 학습 데이터를 한 번 처리</p><div class="pill">1,000 ÷ 250 = 4 Iterations / Epoch</div>';
}
function setNet(i){
 cancelAnimationFrame(netRAF);netStep=i;netPending=i<3; if(i<3)drawNetwork(i);else drawEpoch();
 $("#counter").textContent="05 / 14 · "+(i+1)+"/4";
 $("#next").title=i===3?"다음 슬라이드":"현재 단계 효과 시작";
 if(panel.open&&panelMode==="notes")populatePanel("notes");
}
function playNet(){
 const step=netStep,cv=$("#networkCanvas"),start=performance.now(),duration=[4000,3000,5000][step];
 $("#next").title="다음 단계";
 if(panel.open&&panelMode==="notes")populatePanel("notes");
 const layers=[[82,[65,145,225]],[255,[46,112,178,244]],[425,[98,192]]];
 const color=["#1674ed","#e23b50","#e58a18"][step];
 const edges=(i,reverse=false)=>layers[i][1].flatMap(y=>layers[i+1][1].map(z=>reverse?[[layers[i+1][0],z],[layers[i][0],y]]:[[layers[i][0],y],[layers[i+1][0],z]]));
 function frame(now){
  if(index!==4||netStep!==step||!cv.isConnected)return;
  const t=Math.min(1,(now-start)/duration);drawNetwork(step);
  const c=cv.getContext("2d");
  function pulse(x,y,r=25){c.save();c.shadowColor=color;c.shadowBlur=13;circle(c,x,y,r,"transparent",color,3);c.restore();}
  function travel(paths,u){u=Math.max(0,Math.min(1,u));for(const [a,b] of paths){const x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u;line(c,a[0],a[1],x,y,color,2);circle(c,x,y,4.5,color,"#fff",1);}}
  if(step===0){
   if(t<.15)layers[0][1].forEach(y=>pulse(82,y));
   else if(t<.48)travel(edges(0),(t-.15)/.33);
   else if(t<.60)layers[1][1].forEach(y=>pulse(255,y));
   else if(t<.90)travel(edges(1),(t-.60)/.30);
   else layers[2][1].forEach(y=>pulse(425,y));
  }else if(step===1){
   if(t<.72)travel([[[448,98],[552,145]],[[448,192],[552,145]],[[615,100],[615,119]]],t/.72);
   else {c.save();c.strokeStyle=color;c.lineWidth=4;c.shadowColor=color;c.shadowBlur=14;c.strokeRect(549,116,131,60);c.restore();}
  }else{
   if(t<.18)travel([[[552,145],[448,98]],[[552,145],[448,192]]],t/.18);
   else if(t<.49)travel(edges(1,true),(t-.18)/.31);
   else if(t<.80)travel(edges(0,true),(t-.49)/.31);
   else {for(const [a,b] of [...edges(0),...edges(1)])line(c,...a,...b,color,2.6);text(c,"Weight Update",350,310,17,color,750);}
  }
  if(t<1)netRAF=requestAnimationFrame(frame);
 }
 netRAF=requestAnimationFrame(frame);
}

function drawVisuals(){
 $$(".scatter").forEach(drawScatter);$$(".architecture").forEach(drawArch);$$(".diffusion").forEach(drawDiff);
 if($("#networkCanvas")){netStep=0;drawNetwork(netStep);}
 $$("[data-token]").forEach(b=>b.onclick=()=>{$("#chosenToken").textContent=b.dataset.token;$$("[data-token]").forEach(other=>{other.classList.toggle("selected",other===b);other.setAttribute("aria-pressed",String(other===b))})})
}
controls();render(hashIndex(),false);updateTimer();
document.addEventListener("visibilitychange",()=>{if(!document.hidden)updateSlideClock()});
