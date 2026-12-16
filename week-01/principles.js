"use strict";
// Each illustration is drawn from the underlying concept rather than a decorative photograph.
// All numbers and point locations in the examples are illustrative.
function drawPrincipleDiagrams() {
  const W=620,H=372;
  const P={bg:"#ffffff",ink:"#16253b",muted:"#526782",blue:"#3476d5",cyan:"#176ba0",violet:"#7653ba",green:"#157c63",red:"#b53050",line:"#92a8c3",panel:"#eaf2ff",dim:"#536782"};
  let c;
  const font=(size=19,weight=600)=>weight+" "+size+"px 'Pretendard','Noto Sans KR','Malgun Gothic',Arial,sans-serif";
  function text(t,x,y,size=19,col=P.ink,weight=600,align="center"){
    c.font=font(size,weight);c.textAlign=align;c.textBaseline="middle";c.fillStyle=col;c.fillText(t,x,y);
  }
  function round(x,y,w,h,r=11,fill=P.panel,stroke=P.line,lw=1.4){
    c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
    if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}
  }
  function line(x1,y1,x2,y2,color=P.line,lw=2,dash=null){
    c.beginPath();c.lineWidth=lw;c.strokeStyle=color;c.setLineDash(dash||[]);c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.setLineDash([]);
  }
  function arrow(x1,y1,x2,y2,color=P.cyan,lw=2.5){
    line(x1,y1,x2,y2,color,lw);const a=Math.atan2(y2-y1,x2-x1),len=9;
    line(x2,y2,x2-len*Math.cos(a-.48),y2-len*Math.sin(a-.48),color,lw);
    line(x2,y2,x2-len*Math.cos(a+.48),y2-len*Math.sin(a+.48),color,lw);
  }
  function pathArrow(points,color=P.cyan,lw=2.2){
    for(let i=0;i<points.length-2;i++)line(...points[i],...points[i+1],color,lw);
    arrow(...points[points.length-2],...points[points.length-1],color,lw);
  }
  function circle(x,y,r,fill,stroke=null,lw=1.6){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}}
  function box(x,y,w,h,a,b,color=P.cyan){round(x,y,w,h,11,"#eaf2ff",color,1.5);text(a,x+w/2,y+h*.34,20,P.ink,750);if(b)text(b,x+w/2,y+h*.68,17,P.muted,550)}
  function heading(t,sub){text(t,20,26,24,P.cyan,800,"left");if(sub)text(sub,20,55,17,P.muted,500,"left")}
  function footer(t){round(19,322,582,35,8,"#eaf2ff","#b5cbed");text(t,310,339.5,17,P.cyan,650)}
  function diamond(x,y,rX,rY,color=P.cyan){
    c.beginPath();c.moveTo(x,y-rY);c.lineTo(x+rX,y);c.lineTo(x,y+rY);c.lineTo(x-rX,y);c.closePath();c.fillStyle="#e1ebff";c.fill();c.strokeStyle=color;c.lineWidth=2.4;c.stroke();
  }
  function symbolic(mini){
    if(mini){
      round(22,70,160,82,12,"#eaf2ff",P.blue,3);text("A",102,111,39,P.ink,800);round(22,214,160,82,12,"#eaf2ff",P.blue,3);text("B",102,255,39,P.ink,800);
      line(182,111,230,111,P.blue,4);line(182,255,230,255,P.blue,4);line(230,111,230,255,P.blue,4);arrow(230,183,262,183,P.blue,5);
      diamond(324,183,61,59);text("AND",324,183,35,P.ink,800);
      pathArrow([[385,183],[420,183],[420,111],[453,111]],P.green,5);pathArrow([[385,183],[420,183],[420,255],[453,255]],P.red,5);
      round(453,70,141,82,12,"#e2f5ed",P.green,2);text("✓",523,111,47,P.green,800);round(453,214,141,82,12,"#fbe9ed",P.red,2);text("×",523,255,47,P.red,800);return;
    }
    heading("규칙과 논리 추론","사람이 정한 조건을 입력 사실에 적용");
    box(20,94,166,70,"조건 A","회원 자격",P.blue);box(20,190,166,70,"조건 B","대출 가능",P.blue);
    line(186,129,229,129,P.blue);line(186,225,229,225,P.blue);line(229,129,229,225,P.blue);arrow(229,177,258,177,P.blue);
    diamond(319,177,61,48);text("A AND B",319,170,17,P.ink,800);text("참인가?",319,190,16,P.muted,600);
    pathArrow([[380,177],[416,177],[416,129],[450,129]],P.green);text("참",414,111,15,P.green,700);
    pathArrow([[380,177],[416,177],[416,225],[450,225]],P.red);text("거짓",414,243,15,P.red,700);
    box(450,94,150,70,"대출 허용","THEN",P.green);box(450,190,150,70,"대출 거부","ELSE",P.red);
    footer("지능적 판단의 기준: 사람이 정의한 규칙");
  }
  function rng(seed){let a=seed;return()=>{a=(1664525*a+1013904223)>>>0;return a/4294967296}}
  function ml(mini){
    const x=mini?32:42,y=mini?25:80,w=mini?555:412,h=mini?315:230,r=rng(11);
    if(!mini)heading("데이터에서 결정 경계를 학습","두 클래스를 분류하는 가상 데이터");
    round(x,y,w,h,10,"#f8faff","#bdcee3");
    for(let i=1;i<5;i++){line(x+w*i/5,y+8,x+w*i/5,y+h-8,"#dbe5f2",1);line(x+8,y+h*i/5,x+w-8,y+h*i/5,"#dbe5f2",1)}
    const center=[[.23,.73,P.blue],[.75,.24,P.violet]];
    for(let j=0;j<center.length;j++){
      const [cx,cy,color]=center[j];
      for(let k=0;k<25;k++){const a=r()*Math.PI*2,rr=Math.sqrt(r())*.15,px=x+(cx+Math.cos(a)*rr)*w,py=y+(cy+Math.sin(a)*rr)*h;circle(px,py,mini?5:4.3,color);}
    }
    line(x+w*.05,y+h*.04,x+w*.95,y+h*.96,P.cyan,mini?4:2.5,[mini?11:7,mini?7:5]);
    const px=x+w*.65,py=y+h*.31;
    diamond(px,py,mini?12:9,mini?12:9,P.green);circle(px,py,mini?3.5:3,P.green);
    if(mini)return;
    text("특징 1",x+w/2,y+h-10,14,P.dim,600);text("특징 2",x+52,y+13,14,P.dim,600);
    text("결정 경계",x+w*.51,y+h*.65,15,P.cyan,700);
    round(468,85,131,104,10,"#f4f8ff","#b5cbed");
    circle(483,111,5,P.blue);text("클래스 A",496,111,15,P.ink,600,"left");
    circle(483,137,5,P.violet);text("클래스 B",496,137,15,P.ink,600,"left");
    diamond(483,163,6,6,P.green);text("새 데이터",496,163,15,P.ink,600,"left");
    arrow(px+11,py,462,217,P.green,2);round(468,205,131,76,10,"#e2f5ed",P.green);
    text("예측 결과",534,228,16,P.muted,600);text("클래스 B",534,254,22,P.green,800);
    footer("판단 기준을 직접 작성하지 않고 데이터로 학습");
  }
  function dl(mini){
    if(!mini)heading("다층 신경망의 표현 학습","가중치와 활성화 함수로 입력을 반복 변환");
    const cols=mini?[[75,[85,181,277]],[232,[62,140,218,296]],[395,[62,140,218,296]],[548,[135,230]]]:[[75,[113,181,249]],[230,[92,151,210,269]],[390,[92,151,210,269]],[545,[147,215]]];
    const colors=[P.blue,P.violet,P.violet,P.green],radius=mini?17:13.5;
    for(let i=0;i<cols.length-1;i++)for(const yy of cols[i][1])for(const y2 of cols[i+1][1])line(cols[i][0],yy,cols[i+1][0],y2,"#91a7c280",mini?2.1:1.5);
    // Preserve the original thumbnail styling; the full-size illustration has
    // no privileged single path because all connections carry the forward pass.
    if(mini)for(let i=0;i<cols.length-1;i++){const yy=cols[i][1][Math.min(1,cols[i][1].length-1)],y2=cols[i+1][1][Math.min(1,cols[i+1][1].length-1)];line(cols[i][0],yy,cols[i+1][0],y2,P.cyan,4);}
    cols.forEach(([x,ys],i)=>ys.forEach((y,j)=>{circle(x,y,radius,"#fff",colors[i],mini?2.5:2);if(!mini)text(i===0?"x"+(j+1):i===3?"ŷ"+(j+1):"σ",x,y,14,colors[i],750);}));
    if(mini)return;
    text("입력층",75,296,17,P.blue,700);text("은닉층 1",230,296,17,P.violet,700);text("은닉층 2",390,296,17,P.violet,700);text("출력층",545,296,17,P.green,700);
    footer("각 층: h = σ(Wx + b)  ·  여러 층에서 특징을 학습");
  }
  function gen(mini){
    if(mini){
      for(let i=0;i<3;i++){round(20+i*74,54,62,55,8,"#e4efff",P.blue,3);text(["A","B","C"][i],51+i*74,81,31,P.ink,750)}
      arrow(245,81,274,81,P.cyan,5);round(275,38,138,86,10,"#eee9ff",P.violet,3);text("LLM",344,81,34,P.ink,800);arrow(414,81,450,81,P.cyan,5);
      round(451,54,143,55,9,"#e2f5ed",P.green,3);text("D",522,81,32,P.green,800);
      const vals=[.75,.18,.07];
      vals.forEach((v,i)=>{let yy=162+i*57;round(42,yy,536,39,7,"#e6edf6",null);round(42,yy,536*v,39,7,i===0?"#176ba0":"#7653ba",null);});
      return;
    }
    heading("다음 토큰을 예측하고 생성","언어모델(LLM)의 예시");
    ["AI는","데이터를","학습"].forEach((t,i)=>{const x=20+i*81;round(x,77,75,49,8,"#e7f0ff",P.blue,1.3);text(t,x+37.5,102,17,P.ink,700)});
    arrow(262,102,290,102,P.cyan);round(291,76,139,52,10,"#eee9ff",P.violet,1.6);text("학습된 LLM",360,102,19,P.violet,800);
    arrow(430,102,458,102,P.cyan);round(459,76,141,52,10,"#e2f5ed",P.green,1.6);text("다음 토큰",529,102,18,P.green,800);
    text("다음 토큰 확률 (가상 예시)",22,150,17,P.muted,650,"left");
    const opts=[["한다",.75,P.cyan],["했다",.18,P.blue],["하는",.07,P.violet]];
    opts.forEach(([t,v,col],i)=>{const yy=171+34*i;text(t,22,yy+12,17,P.ink,750,"left");round(88,yy,400,24,5,"#e6edf6",null);round(88,yy,400*v,24,5,col,null);text(Math.round(v*100)+"%",505,yy+12,16,col,750,"left")});
    round(20,285,580,29,7,"#e2f5ed",P.green);text("예시 생성 결과   AI는 데이터를 학습한다",310,300,16,P.green,700);
    footer("생성한 토큰을 문맥에 추가한 뒤 다음 토큰 예측 반복");
  }
  function agent(mini){
    const tracks=[
      {name:"Agentic AI",y:mini?65:106,color:P.cyan,items:["목표","계획","도구 실행","결과 관찰"]},
      {name:"Physical AI",y:mini?222:226,color:P.violet,items:["센서 입력","제어 정책","구동기","환경"]}
    ];
    if(!mini)heading("목표 기반 실행과 피드백","디지털 에이전트와 물리적 AI의 대표적 작동 방식");
    tracks.forEach((tr,idx)=>{
      const y=tr.y,xx=[20,169,318,467],ww=131,hh=mini?62:49;
      if(!mini)text(tr.name,20,y-17,18,tr.color,800,"left");
      else text(idx===0?"AGENT":"PHYSICAL",20,y-19,29,tr.color,800,"left");
      tr.items.forEach((t,i)=>{round(xx[i],y,ww,hh,9,"#f2f6fd",tr.color,mini?3:1.6);if(mini)circle(xx[i]+ww/2,y+hh/2,12,tr.color);else text(t,xx[i]+ww/2,y+hh/2,18,P.ink,750);if(i<3)arrow(xx[i]+ww,y+hh/2,xx[i+1]-3,y+hh/2,tr.color,mini?4.8:2.1)});
      const returnX=idx===0?xx[1]+ww/2:xx[0]+ww/2;
      pathArrow([[xx[3]+ww/2,y+hh],[xx[3]+ww/2,y+hh+23],[returnX,y+hh+23],[returnX,y+hh+2]],tr.color,mini?3.4:2);
      if(!mini)text(idx===0?"관찰 결과에 따라 재계획":"환경 변화가 새로운 센서 입력으로",idx===0?405:326,y+hh+32,14,tr.color,650);
    });
    if(!mini)footer("실행 결과와 환경 정보를 다음 판단에 반영");
  }
  const fns={symbolic,ml,dl,gen,agent};
  for(const el of document.querySelectorAll("canvas[data-principle]")){
    el.width=W*2;el.height=H*2;c=el.getContext("2d");c.scale(2,2);c.lineCap="round";c.lineJoin="round";
    const g=c.createRadialGradient(310,180,28,310,180,380);g.addColorStop(0,"#ffffff");g.addColorStop(1,P.bg);
    c.fillStyle=g;c.fillRect(0,0,W,H);
    fns[el.dataset.principle](el.dataset.mini==="true");
  }
}
