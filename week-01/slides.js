const sources = {
 index:{title:"Stanford HAI — The 2026 AI Index Report",url:"https://hai.stanford.edu/ai-index/2026-ai-index-report",desc:"2026 · 기술 성능, 책임 있는 AI, 경제 및 사회 동향"},
 performance:{title:"Stanford HAI — Technical Performance, 2026 AI Index",url:"https://hai.stanford.edu/ai-index/2026-ai-index-report/technical-performance",desc:"2026 · 2025년 멀티모달, 추론, 에이전트 및 로봇 평가 결과"},
 dl:{title:"LeCun, Bengio & Hinton — Deep learning",url:"https://doi.org/10.1038/nature14539",desc:"Nature, 2015 · 다층 신경망의 학습"},
 attention:{title:"Vaswani et al. — Attention Is All You Need",url:"https://research.google/pubs/attention-is-all-you-need/",desc:"NeurIPS, 2017 · Transformer와 scaled dot-product attention"},
 gan:{title:"Goodfellow et al. — Generative Adversarial Nets",url:"https://arxiv.org/abs/1406.2661",desc:"NeurIPS, 2014 · 생성적 적대 신경망"},
 diffusion:{title:"Ho et al. — Denoising Diffusion Probabilistic Models",url:"https://arxiv.org/abs/2006.11239",desc:"NeurIPS, 2020 · 확률적 노이즈 제거 생성 모델"},
 rag:{title:"Lewis et al. — Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",url:"https://arxiv.org/abs/2005.11401",desc:"NeurIPS, 2020 · 검색 증강 생성"},
 reason:{title:"Snell et al. — Scaling LLM Test-Time Compute Optimally",url:"https://arxiv.org/abs/2408.03314",desc:"2024 · 추론 시 계산 자원의 추가 활용"},
 lora:{title:"Hu et al. — LoRA: Low-Rank Adaptation of Large Language Models",url:"https://arxiv.org/abs/2106.09685",desc:"ICLR, 2022 · 효율적인 파인튜닝"},
 vla:{title:"Kim et al. — OpenVLA",url:"https://arxiv.org/abs/2406.09246",desc:"2024 · 시각·언어·행동 모델 연구"},
 moe:{title:"Fedus et al. — Switch Transformers",url:"https://arxiv.org/abs/2101.03961",desc:"JMLR, 2022 · Mixture of Experts 기반 희소 모델"},
 nist:{title:"NIST — AI Risk Management Framework",url:"https://www.nist.gov/itl/ai-risk-management-framework",desc:"2023–2026 · 신뢰성, 위험 평가 및 AI 거버넌스"}
};
const arrow='<span class="arrow" aria-hidden="true">→</span>';
const node=(title,desc="",strong=false)=>`<div class="node ${strong?"strong":""}">${title}${desc?`<small>${desc}</small>`:""}</div>`;
const flow=(...items)=>`<div class="flow">${items.join(arrow)}</div>`;
const takeaway=t=>`<div class="takeaway">${t}</div>`;
const header=(k,t,sub="")=>`<header class="slide-header"><div class="kicker">${k}</div><h1>${t}</h1>${sub?`<p class="subtitle">${sub}</p>`:""}</header>`;
const wrap=(body)=>`<div class="slide-content">${body}</div>`;
const refLabel=(arr)=>arr.length?arr.map(k=>sources[k].title.split(" — ")[0]).filter((x,i,a)=>a.indexOf(x)===i).join(" · "):"교육용 개념도";
const slides=[
{
 title:"인공지능의 원리와 기술, 그리고 미래",part:0,seconds:20,theme:"dark cover",refs:["index"],
 html:`<div class="cover-copy"><div class="kicker">Artificial Intelligence · 2026</div><h1>인공지능의 원리와 기술,<br>그리고 <em>미래</em></h1><p class="subtitle">Artificial Intelligence:<br>Principles, Technologies & Emerging Trends</p><div class="line"></div><div class="cover-meta">박중현 교수 <small>AI·SW 전공 대학생 대상 · 12분</small></div><div class="cover-terms"><span>LEARNING</span><span>REASONING</span><span>ACTING</span></div></div>`,
 notes:[
  {"seconds":20,"heading":"강의 소개","cue":"표지에서 제목과 From Data to Value를 짚습니다.","script":"안녕하세요, 박중현 교수입니다. 오늘은 인공지능이 어떻게 학습하는지, 또 어떻게 새로운 콘텐츠를 만들고 행동하는지 살펴보겠습니다. 마지막에는 AI를 단순히 사용하는 것을 넘어, 우리가 어떤 가치를 만들어 낼 수 있는지 함께 생각해 보겠습니다."}
 ],
 extraNotes:"표지의 핵심 연결: 데이터 → 학습 → 문제 해결 및 새로운 가치. 자기소개가 필요한 경우 1문장 이내로 줄입니다."
},
{
 title:"AI는 어떻게 발전해 왔는가?",part:0,seconds:100,theme:"dark",refs:["dl","attention","index"],
 html:header("01 · AI Evolution","규칙에서 학습으로, 학습에서 행동으로","패러다임의 변화는 새로운 능력을 더해 왔으며, 이전 기술도 함께 활용된다.")+wrap(`<div class="timeline">${[
 ["1950–80년대","Symbolic AI","IF → THEN","규칙과 논리","전문가 시스템"],["1990–2000년대","Machine Learning","●  ◐  ○","데이터 기반 패턴 학습","분류 · 예측"],["2010년대","Deep Learning","● ─ ● ─ ●","특징의 자동 학습","영상 · 음성 인식"],["2020년대","Generative AI","A B → C","새로운 콘텐츠 생성","언어 · 이미지 · 코드"],["2024–2026","Agentic & Physical AI","계획 → 행동","목표 기반 실행","에이전트 · 로봇"]
 ].map(a=>`<article class="era"><span class="era-time">${a[0]}</span><span class="era-dot"></span><h2>${a[1]}</h2><div class="symbol">${a[2]}</div><p><b>${a[3]}</b><br>${a[4]}</p></article>`).join("")}</div>`+takeaway("AI의 역할이 ‘정해진 규칙을 실행’하는 것에서 ‘데이터를 학습하고 목표에 맞춰 행동’하는 것으로 확장되고 있다.")),
 notes:[
  {"seconds":20,"heading":"Symbolic AI · 규칙 기반 AI","cue":"2장 진입 후 처음에는 정적 그림입니다. 발전 흐름을 간단히 소개한 뒤 → 또는 Enter를 한 번 눌러 첫 그림의 빛 효과를 시작합니다. 조건 A·B가 판별 도형으로 모이고 분기 경로가 강조되는 순서를 따라 설명합니다. 다음 입력은 두 번째 그림으로 이동합니다.","script":"먼저 초기 인공지능입니다. 예를 들어 도서 대출에서 회원 자격과 대출 가능 여부를 사람이 미리 규칙으로 정합니다. 두 조건이 모두 참이면 대출을 허용하고, 하나라도 거짓이면 거부합니다. 판단 기준은 데이터에서 학습한 것이 아니라 사람이 직접 정한 규칙입니다."},
  {"seconds":19,"heading":"Machine Learning · 머신러닝","cue":"→ 또는 Enter를 눌러 두 번째 정적 그림을 표시합니다. 개념을 소개한 뒤 한 번 더 눌러 빛 효과를 시작합니다. 두 집단, 결정 경계, 새 데이터의 순서를 따라 설명합니다.","script":"하지만 복잡한 현실의 모든 규칙을 사람이 만들기는 어렵습니다. 머신러닝은 이미 분류된 파란색과 보라색 데이터를 보고 두 집단을 구분하는 결정 경계를 학습합니다. 새로운 초록색 데이터가 들어오면 학습한 경계에 따라 클래스 B로 예측합니다."},
  {"seconds":23,"heading":"Deep Learning · 딥러닝","cue":"→ 또는 Enter를 눌러 세 번째 정적 그림을 표시합니다. 신경망 구조를 먼저 소개한 뒤 한 번 더 눌러 애니메이션을 시작합니다. 세 입력 x1·x2·x3에서 은닉층 1, 은닉층 2, 출력층으로 전파되는 빛을 따라갑니다.","script":"딥러닝은 머신러닝의 한 방법으로, 여러 층의 인공신경망을 사용합니다. 왼쪽의 세 입력값이 은닉층 1로 전달되고, 가중치와 활성화 함수를 거쳐 은닉층 2로 이어집니다. 마지막 출력층에서 예측값을 계산합니다. 이런 변환을 여러 층에서 수행하면서 복잡한 특징을 학습할 수 있습니다."},
  {"seconds":18,"heading":"Generative AI · 생성형 AI","cue":"→ 또는 Enter. 네 번째 정적 그림의 문맥, LLM, 다음 토큰 확률을 순서대로 가리킵니다.","script":"생성형 AI는 학습한 패턴을 바탕으로 새로운 데이터도 만들어 냅니다. 언어모델은 ‘AI는 데이터를 학습’이라는 문맥을 보고 다음 토큰의 확률을 계산합니다. 선택한 토큰을 문맥에 추가하고 이 과정을 반복하면 문장이 생성됩니다."},
  {"seconds":20,"heading":"Agentic & Physical AI · 에이전트와 피지컬 AI","cue":"→ 또는 Enter. 다섯 번째 정적 그림의 위쪽과 아래쪽 피드백 흐름, 하단 핵심 메시지를 짚습니다. 다음 입력으로 3장 이동.","script":"최근에는 목표에 따라 계획을 세우고 도구를 실행하며 결과를 확인하는 에이전트 AI가 주목받습니다. 피지컬 AI는 센서로 실제 환경을 인식하고 제어를 통해 행동합니다. AI의 능력이 규칙 실행에서 학습, 생성, 행동으로 확장된 것입니다. 이전 기술도 여전히 사용됩니다."}
 ],
 extraNotes:"보충: A AND B는 두 조건이 모두 참일 때만 참입니다. 두 결과 경로의 빛은 가능한 대안을 표현한 것이지 두 결과가 동시에 발생한다는 의미가 아닙니다. 머신러닝 그림은 지도학습 분류의 가상 예시입니다. 딥러닝 그림은 학습이 완료된 신경망의 순전파를 단순화했습니다. 생성형 AI 확산 시기는 기술의 등장 시점과 다르며 이전 기술을 대체했다는 뜻은 아닙니다."
},
{
 title:"인공지능의 기술적 구조",part:0,seconds:35,theme:"",refs:["dl","index"],
 html:header("01 · AI Taxonomy","AI, ML, DL, 생성형 AI는 어떤 관계인가?","현대의 딥러닝 기반 생성형 AI를 중심으로 단순화한 기술 구조")+wrap(`<div class="grid2" style="flex:1;grid-template-columns:1.13fr .87fr;gap:30px"><div class="hierarchy" data-taxonomy-step="0"><h2>Artificial Intelligence</h2><p>지능적 기능을 구현하는 기술의 포괄적 영역</p><div class="nested" data-taxonomy-step="1"><h2>Machine Learning</h2><p>데이터로부터 패턴과 규칙을 학습</p><div class="nested n2" data-taxonomy-step="2"><h2>Deep Learning</h2><p>다층 신경망으로 특징과 표현을 학습</p><div class="nested n3" data-taxonomy-step="3"><h2>Deep Generative AI</h2><p>학습한 분포를 바탕으로 새로운 데이터 생성</p></div></div></div></div><div class="explain"><article data-taxonomy-step="0"><h3>AI · 인공지능</h3><p>규칙 기반 추론, 탐색, 학습 등 지능적 문제 해결의 전체 영역</p></article><article data-taxonomy-step="1"><h3>ML · 머신러닝</h3><p>예: 의사결정나무, SVM, Random Forest</p></article><article data-taxonomy-step="2"><h3>DL · 딥러닝</h3><p>예: CNN, LSTM, Transformer</p></article><article data-taxonomy-step="3"><h3>Generative AI · 생성형 AI</h3><p>예: LLM, GAN, Diffusion</p></article></div></div>`+takeaway("모든 AI가 머신러닝인 것은 아니며, 모든 딥러닝이 생성형 AI인 것도 아니다.").replace('class="takeaway"','class="takeaway" data-taxonomy-step="4"')),
 notes:[
  {"seconds":8,"heading":"AI · 인공지능","cue":"3장 진입 시 바깥쪽 AI 사각형과 오른쪽 설명이 서서히 등장합니다. 설명한 뒤 → 또는 Enter로 다음 단계로 진행합니다.","script":"인공지능은 가장 넓은 개념입니다. 규칙 기반 추론과 탐색, 데이터 학습 등 지능적 문제 해결 기술을 포함합니다."},
  {"seconds":7,"heading":"ML · 머신러닝","cue":"→ 또는 Enter. AI 안에 머신러닝 사각형과 오른쪽 설명이 등장합니다. 설명이 끝날 때까지 화면은 유지됩니다.","script":"그중 머신러닝은 데이터에서 패턴을 학습합니다. 의사결정나무나 SVM이 대표적인 예입니다."},
  {"seconds":7,"heading":"DL · 딥러닝","cue":"→ 또는 Enter. 머신러닝 안의 딥러닝 사각형과 오른쪽 설명을 가리킵니다.","script":"딥러닝은 머신러닝의 한 방법으로 다층 신경망을 이용해 데이터의 복잡한 특징을 학습합니다."},
  {"seconds":7,"heading":"Generative AI · 생성형 AI","cue":"→ 또는 Enter. 가장 안쪽의 생성형 AI 사각형과 오른쪽 예시를 가리킵니다.","script":"오늘 다루는 주류 생성형 AI는 딥러닝을 기반으로 새로운 문장, 이미지 같은 데이터를 만들어 냅니다."},
  {"seconds":6,"heading":"포함 관계와 예외","cue":"→ 또는 Enter. 하단 핵심 메시지를 강조합니다. 설명 후 한 번 더 눌러 4장으로 이동합니다.","script":"모든 AI가 머신러닝은 아니며, 모든 딥러닝이 생성형 AI인 것도 아닙니다."}
 ],
 extraNotes:"보충: 생성 모델은 딥러닝 이전에도 존재했습니다. 생성은 목적에 따른 분류이고, 딥러닝은 모델 구조와 표현 학습 방식에 따른 분류입니다. 이 그림은 현대 딥러닝 기반 생성형 AI 중심의 간략화입니다."
},
{
 title:"기계는 어떻게 학습하는가?",part:1,seconds:50,theme:"",refs:["dl"],
 html:header("02 · Learning Paradigms","기계는 어떤 신호로 학습하는가?","학습 목표와 학습 신호에 따라 대표적인 방법이 달라진다.")+wrap(`<div class="grid4 learning" style="flex:1"><article class="box"><canvas class="mini-canvas scatter" data-type="supervised" aria-label="두 종류의 색상 데이터와 분류 경계"></canvas><h3>지도학습</h3><span class="tag">Supervised</span><p>입력과 정답의 쌍을 학습해 새로운 입력의 정답을 예측</p><p class="caption">분류 · 회귀<br>예: 기업 부도 예측</p></article><article class="box"><canvas class="mini-canvas scatter" data-type="cluster" aria-label="데이터 세 개 군집"></canvas><h3>비지도학습</h3><span class="tag">Unsupervised</span><p>명시적 정답 없이 데이터의 잠재 구조와 패턴 발견</p><p class="caption">군집화 · 차원 축소<br>예: 고객 유형 분석</p></article><article class="box"><div class="learn-code"><div>AI learns from</div><div><span class="masked">[?]</span> → data</div><div class="micro">원문에서 학습 신호 구성</div></div><h3>자기지도학습</h3><span class="tag">Self-supervised</span><p>원본 데이터에서 목표를 자동으로 구성하여 표현 학습</p><p class="caption">다음 토큰 예측 · 마스킹<br>예: LLM 사전학습</p></article><article class="box"><div class="reinforce"><span class="node">Agent</span><span class="rl-mid">행동 →<br>← 상태·보상</span><span class="node">환경</span></div><h3>강화학습</h3><span class="tag">Reinforcement</span><p>환경과 상호작용하며 장기 누적 보상을 높이는 행동 정책 학습</p><p class="caption">게임 · 로봇 제어<br>예: 포트폴리오 조정</p></article></div>`+takeaway("학습(Training)은 모델 파라미터를 조정하는 과정, 추론(Inference)은 학습된 모델로 결과를 계산하는 과정이다.")),
 notes:[
  {"seconds":22,"heading":"지도학습과 비지도학습","cue":"첫 번째와 두 번째 그림을 비교합니다.","script":"기계는 어떤 신호로 학습할까요? 지도학습은 입력과 정답이 주어집니다. 기업 재무정보와 실제 부도 여부를 학습해 새로운 기업의 부도 가능성을 예측하는 것이 예입니다. 비지도학습은 정답 없이 데이터 사이의 유사성을 찾습니다. 고객 유형을 나누는 군집화가 대표적입니다."},
  {"seconds":18,"heading":"자기지도학습과 강화학습","cue":"세 번째 마스킹 예시와 네 번째 환경·보상 구조를 짚습니다.","script":"자기지도학습은 원래 데이터 자체로 학습 목표를 만듭니다. 앞 문맥에서 다음 토큰을 맞히는 언어모델의 사전학습이 대표적입니다. 강화학습은 환경과 상호작용하면서 행동의 보상을 얻고, 장기적인 누적 보상을 높이는 정책을 학습합니다."},
  {"seconds":10,"heading":"학습과 추론","cue":"하단 핵심 문장을 가리킵니다.","script":"이처럼 학습은 모델의 파라미터를 조정하는 과정이고, 추론은 학습된 모델에 새로운 데이터를 넣어 결과를 계산하는 과정입니다."}
 ],
 extraNotes:"보충: 지도학습의 분류는 이산 범주, 회귀는 연속값을 예측합니다. 비지도학습에는 차원 축소도 포함됩니다. 자기지도학습은 원본 데이터에서 학습 신호를 구성하며 강화학습의 목표는 즉시 보상이 아니라 장기 누적 보상입니다. 교수님의 기업 부도 예측 연구는 지도학습, 포트폴리오 재조정 연구는 강화학습 응용의 예로 연결할 수 있습니다."
},
{
 title:"인공신경망의 학습 원리",part:1,seconds:65,theme:"",refs:["dl"],
 html:header("02 · Neural Networks","신경망은 어떻게 정답에 가까워지는가?","순전파 → 손실 계산 → 역전파·최적화의 반복")+wrap(`<div class="network-wrap"><div class="net-panel"><div class="seg" aria-label="신경망 학습 단계"><span data-net="0" class="active" style="flex:1;text-align:center;padding:9px;border-radius:7px;font-weight:700;font-size:18px">순전파</span><span data-net="1" style="flex:1;text-align:center;padding:9px;border-radius:7px;font-weight:700;font-size:18px">손실 계산</span><span data-net="2" style="flex:1;text-align:center;padding:9px;border-radius:7px;font-weight:700;font-size:18px">역전파</span><span data-net="3" style="flex:1;text-align:center;padding:9px;border-radius:7px;font-weight:700;font-size:18px">학습 반복</span></div><canvas id="networkCanvas" class="network-canvas" aria-label="입력층, 은닉층, 출력층, 손실함수 네트워크"></canvas><div class="micro" style="text-align:center">Enter / → : 효과 시작 · 다음 단계</div></div><div class="step-panel" id="netExplanation"></div></div>`+takeaway("핵심은 데이터로부터 손실을 줄이는 가중치 W와 편향 b를 반복적으로 찾는 것이다.")),
 notes:[
  {"seconds":18,"heading":"순전파 · Forward Propagation","cue":"정적 그림을 설명한 뒤 Enter 또는 →로 순전파 효과를 1회 실행합니다.","script":"신경망이 어떻게 학습하는지 세 단계로 보겠습니다. 첫 번째는 순전파입니다. 각 뉴런은 입력값 x에 가중치 W를 곱하고 편향 b를 더한 뒤 활성화 함수를 적용합니다. 여러 층에 걸쳐 이 연산을 반복하면 출력층에서 예측값을 얻습니다. 가중치는 어떤 입력을 얼마나 반영할지를 결정합니다."},
  {"seconds":13,"heading":"손실 계산 · Loss","cue":"Enter 또는 →로 손실 계산 화면을 표시하고, 설명 후 다시 눌러 효과를 실행합니다.","script":"두 번째는 손실 계산입니다. 예측값을 실제 정답과 비교하여 오차를 수치로 나타냅니다. 회귀 문제에서는 예를 들어 평균 제곱 오차를 사용할 수 있습니다. 손실이 클수록 현재 모델의 예측이 정답에서 많이 벗어났다는 의미입니다."},
  {"seconds":20,"heading":"역전파와 최적화 · Backpropagation","cue":"Enter 또는 →로 역전파 화면을 표시하고, 설명 후 다시 눌러 기울기 전달과 가중치 갱신 효과를 실행합니다.","script":"세 번째는 역전파입니다. 손실이 각각의 가중치에 어떻게 영향을 받는지 연쇄법칙으로 기울기를 구합니다. 최적화 알고리즘은 이 기울기와 학습률을 이용하여 가중치를 조정합니다. 이렇게 가중치를 갱신하며 손실을 줄이는 방향으로 학습합니다."},
  {"seconds":14,"heading":"Batch · Iteration · Epoch","cue":"역전파 효과 종료 후 Enter 또는 →로 학습 반복 개념도를 표시합니다. 설명 후 다시 눌러 6장으로 이동합니다.","script":"한 배치에 대한 학습과 가중치 갱신을 한 Iteration이라고 합니다. 전체 데이터가 천 개이고 배치 크기가 250이면 네 번의 Iteration이 한 Epoch입니다. 여러 Epoch를 반복하여 모델을 학습합니다."}
 ],
 extraNotes:"보충: 활성화 함수는 비선형 표현을 가능하게 합니다. MSE는 회귀 손실의 예이며 분류에는 교차 엔트로피 등이 사용됩니다. 역전파는 기울기를 계산하고 옵티마이저가 파라미터를 갱신합니다. 학습률 η는 갱신 크기를 조절합니다. 검증·테스트 데이터로 일반화 성능을 평가해야 합니다."
},
{
 title:"딥러닝 아키텍처의 발전",part:1,seconds:50,theme:"",refs:["dl","attention"],
 html:header("02 · Architectures","데이터의 구조에 따라 모델을 설계한다","아키텍처는 어떤 정보를 효율적으로 학습할 수 있는지를 결정한다.")+wrap(`<div class="arch-grid">${[
 ["dnn","DNN / MLP","정형 데이터 · 특징 벡터","완전 연결층으로 입력 특징의 비선형 관계를 학습","회귀 · 분류"],["cnn","CNN","공간 구조 · 이미지","작은 필터로 경계·무늬 등 지역 특징 추출 및 가중치 공유","컴퓨터 비전"],["rnn","RNN / LSTM","시간 구조 · 순차 데이터","은닉 상태를 전달하며 순서 및 시간적 의존성을 학습","시계열 · 음성"],["transformer","Transformer","토큰 간 관계 · 문맥","Attention으로 입력 요소 간 관련도를 계산하고 문맥 표현을 학습","LLM · 멀티모달"]
 ].map(a=>`<article class="box arch"><canvas class="architecture" data-type="${a[0]}" aria-label="${a[1]} 구조 개념도"></canvas><div><h2>${a[1]}</h2><span class="tag">${a[2]}</span><p>${a[3]}</p><span class="caption">${a[4]}</span></div></article>`).join("")}</div>`+takeaway("Transformer는 순환 구조 대신 Attention으로 토큰 간 관계를 직접 모델링하며 현대 생성형 AI의 핵심 기반이 되었다.")),
 notes:[
  {"seconds":16,"heading":"DNN/MLP와 CNN","cue":"왼쪽 상단·오른쪽 상단 네트워크 개념도를 비교합니다.","script":"딥러닝도 데이터에 따라 구조가 달라집니다. DNN, 특히 MLP는 여러 층을 연결하여 입력과 출력의 복잡한 관계를 학습합니다. CNN은 작은 필터를 이동하며 이미지의 공간적 특징을 찾아냅니다."},
  {"seconds":17,"heading":"RNN/LSTM과 Transformer","cue":"왼쪽 하단 순환 구조와 오른쪽 하단 Attention 연결을 비교합니다.","script":"RNN은 이전 상태를 전달해 순서를 학습합니다. LSTM은 게이트를 통해 오래전 정보도 유지하도록 보완합니다. Transformer는 순환 구조 대신 Attention으로 토큰 사이의 관련도를 계산합니다."},
  {"seconds":17,"heading":"모델 선택과 Transformer의 의의","cue":"하단 핵심 문장에서 생성형 AI 장으로 연결합니다.","script":"Transformer는 학습 시 병렬 처리에 유리하여 현대 언어모델의 핵심 기반이 되었습니다. 하지만 모든 문제에 최신 모델이 적합한 것은 아닙니다. 데이터 특성과 계산 비용을 고려해야 합니다."}
 ],
 extraNotes:"보충: MLP의 완전 연결, CNN의 지역 연결 및 가중치 공유, LSTM의 게이트, Transformer의 Attention을 대비합니다. Transformer는 긴 문맥에서 계산량과 메모리가 증가할 수 있고, 자기회귀 생성 시 토큰 생성 자체는 순차적입니다."
},
{
 title:"생성형 AI의 핵심 기술",part:2,seconds:50,theme:"",refs:["attention","gan","diffusion"],
 html:header("03 · Generative AI","생성형 AI로 무엇을 만들 수 있는가?","학습할 때와 새로운 콘텐츠를 생성할 때의 과정을 비교한다.")+wrap(`<div class="grid3 gen-use gen-compare" style="flex:1"><article class="box gen-card"><div class="art"><div class="gen-paper"><b>AI 활용 보고서</b><i></i><i></i><i></i><div class="gen-code">&lt;/&gt; 코드 생성</div></div><span class="micro">문장 · 문서 · 코드</span></div><h2>LLM</h2><span class="tag">대규모 언어모델</span><p>문맥에 맞는 다음 토큰을 예측하여 문장이나 코드를 생성</p><div class="gen-use-case"><b>활용 사례</b><span>보고서 작성 · 번역 · 코딩</span></div></article>
 <article class="box gen-card gen-process"><h2>GAN <span class="tag">생성적 적대 신경망</span></h2>
 <section class="gen-stage training"><h3>학습 과정 <small>가중치 갱신</small></h3>
 <svg class="gan-training" viewBox="0 0 448 144" role="img" aria-label="무작위 노이즈를 생성자에 입력하고, 생성 이미지와 실제 이미지를 판별자가 비교하여 두 모델을 학습한다">
 <g stroke="#3868a7" stroke-width="1.8" fill="none"><path d="M80 78 H97 M92 73 L97 78 L92 83 M183 78 H199 M194 73 L199 78 L194 83 M282 78 H310 M305 73 L310 78 L305 83 M352 29 V59 M347 54 L352 59 L357 54"/></g>
 <g fill="#e5edff" stroke="#9eb6da"><rect x="1" y="57" width="79" height="42" rx="6"/><rect x="98" y="57" width="85" height="42" rx="6"/><rect x="200" y="57" width="82" height="42" rx="6"/><rect x="311" y="57" width="82" height="42" rx="6"/><rect x="298" y="2" width="108" height="27" rx="6" fill="#e1f3e9" stroke="#90bba6"/></g>
 <g fill="#173e75" font-size="15" text-anchor="middle" font-weight="700"><text x="41" y="74">무작위</text><text x="41" y="91">노이즈</text><text x="140" y="75">생성자 G</text><text x="140" y="91" font-size="12">가짜 생성</text><text x="241" y="75">생성</text><text x="241" y="91">이미지</text><text x="352" y="75">판별자 D</text><text x="352" y="91" font-size="12">진짜 / 가짜</text><text x="352" y="20" fill="#216340">실제 이미지</text></g>
 <path d="M352 100 V119 H140 V102 M135 107 L140 102 L145 107" stroke="#a76a22" stroke-width="1.8" stroke-dasharray="5 3" fill="none"/><text x="246" y="137" text-anchor="middle" fill="#88591d" font-size="15" font-weight="700">판별 결과로 G와 D 학습</text>
 </svg></section>
 <section class="gen-stage inference"><h3>이미지 생성 <small>가중치 고정</small></h3>
 <div class="gen-flow"><div class="gen-step"><canvas class="diffusion" data-noise="1" data-scene="2" aria-label="새 무작위 노이즈"></canvas><span>새 노이즈</span></div><span class="gen-arrow">→</span><div class="gen-step"><div class="gen-model">생성자 G</div><span>학습 완료</span></div><span class="gen-arrow">→</span><div class="gen-step"><canvas class="diffusion" data-noise="0" data-scene="2" aria-label="새 이미지 예시"></canvas><span>새 이미지</span></div></div>
 <p>생성자만 사용 (판별자 불필요)</p></section>
 <div class="gen-use-case"><b>활용 사례</b><span>가상 이미지 · 데이터 증강</span></div></article>
 <article class="box gen-card gen-process"><h2>Diffusion <span class="tag">확산 모델</span></h2>
 <section class="gen-stage training"><h3>학습 과정 <small>가중치 갱신</small></h3>
 <div class="gen-flow"><div class="gen-step"><canvas class="diffusion" data-noise="0" aria-label="실제 이미지 개념도"></canvas><span>원본 이미지</span></div><span class="gen-arrow">→</span><div class="gen-step"><canvas class="diffusion" data-noise=".45" aria-label="약한 노이즈"></canvas><span>노이즈 추가</span></div><span class="gen-arrow">→</span><div class="gen-step"><canvas class="diffusion" data-noise="1" aria-label="강한 노이즈"></canvas><span>강한 노이즈</span></div></div>
 <p>추가한 노이즈와 예측값을 비교해<br>노이즈 예측 신경망을 학습</p></section>
 <section class="gen-stage inference"><h3>이미지 생성 <small>가중치 고정</small></h3>
 <div class="gen-flow"><div class="gen-step"><canvas class="diffusion" data-noise="1" data-scene="1" aria-label="새 무작위 노이즈"></canvas><span>새 노이즈</span></div><span class="gen-arrow">→</span><div class="gen-step"><canvas class="diffusion" data-noise=".45" data-scene="1" aria-label="단계적 노이즈 제거"></canvas><span>노이즈 제거</span></div><span class="gen-arrow">→</span><div class="gen-step"><canvas class="diffusion" data-noise="0" data-scene="1" aria-label="원본과 다른 새 풍경 예시"></canvas><span>새 이미지</span></div></div>
 <p>원본 없이 노이즈를 반복 제거</p></section>
 <div class="gen-use-case"><b>활용 사례</b><span>이미지 · 영상 · 디자인</span></div></article></div>`+takeaway("GAN은 경쟁 학습, Diffusion은 노이즈 예측 학습으로 새 이미지를 생성한다. (개념도)")),
 notes:[
 {"seconds":10,"heading":"LLM · 글과 코드 생성","cue":"왼쪽 문서와 코드 예시를 가리킵니다.","script":"LLM은 문맥에 맞는 다음 토큰을 예측하여 글과 코드를 생성합니다. 보고서 작성과 번역 등에 활용할 수 있습니다."},
 {"seconds":18,"heading":"GAN · 경쟁 학습과 생성","cue":"가운데 위쪽 학습 과정과 아래쪽 생성 과정을 순서대로 가리킵니다.","script":"GAN은 생성자가 가짜 이미지를 만들고 판별자가 실제 이미지와 비교하도록 경쟁적으로 학습합니다. 학습이 끝나면 판별자는 필요하지 않습니다. 새로운 노이즈를 생성자에 입력하면 새 이미지가 만들어집니다."},
 {"seconds":22,"heading":"Diffusion · 노이즈 학습과 생성","cue":"오른쪽 위 원본 풍경과 아래 새 풍경을 비교합니다.","script":"Diffusion은 실제 이미지에 노이즈를 추가하고 어떤 노이즈가 들어갔는지 예측하도록 학습합니다. 생성할 때는 원본 이미지가 아니라 새로운 무작위 노이즈에서 출발합니다. 학습한 모델로 노이즈를 단계적으로 제거하면 원본과 다른 새로운 이미지가 만들어집니다. 그림은 과정을 설명하기 위한 개념도입니다."}
 ],
 extraNotes:"보충: DDPM의 대표적 학습 방식은 이미지에 알려진 무작위 노이즈를 여러 강도로 추가하고, 신경망이 예측한 노이즈와 실제 노이즈 사이의 오차를 줄이도록 학습한다. 실제로는 임의의 시간 단계에서 노이즈를 추가해 학습할 수 있다. 생성 과정에서는 가중치를 갱신하지 않고 새 무작위 노이즈에서 시작하여 여러 단계로 노이즈를 제거한다. 위아래 풍경은 다른 이미지의 예시이며 실제 모델 추론 결과가 아닌 개념도이다. GAN도 생성 시에는 학습된 생성자만 사용한다. LLM은 모델의 유형이고 GAN과 Diffusion은 생성 방식이라 분류 수준은 다르며 활용 분야는 겹칠 수 있다. 생성 결과의 사실성·저작권·편향을 확인해야 한다."
},
{
 title:"LLM은 어떻게 활용하는가?",part:2,seconds:65,theme:"",refs:["attention"],
 html:header("03 · Large Language Models","LLM에게 어떻게 질문해야 할까?","목적과 대상, 결과물의 형식을 구체적으로 알려주면 원하는 답변에 가까워진다.")+wrap(`<div class="grid2 prompt-compare" style="flex:1">
 <article class="box prompt-card">
 <h2>일반적인 질문</h2>
 <section class="prompt-input"><h3>사용자 질문 (Prompt)</h3><p>인공지능을 설명해 줘.</p></section>
 <section class="prompt-answer"><h3>AI 답변 예시 (설명용)</h3><p>인공지능은 인간의 지능을 모방하여 학습, 추론, 문제 해결 등을 수행하는 기술입니다.</p><p>대표적인 기술에는 머신러닝과 딥러닝 등이 있습니다.</p></section>
 <div class="prompt-result neutral">일반적인 개념 설명에 그침</div>
 </article>
 <article class="box prompt-card specific">
 <h2>목적이 명확한 질문</h2>
 <section class="prompt-input"><h3>사용자 질문 (Prompt)</h3><p><strong>대학생을 대상으로</strong> AI 활용 사례 <strong>3가지</strong>를<br><strong>각각 한 문장으로 쉽게 설명</strong>해 줘.</p></section>
 <section class="prompt-answer"><h3>AI 답변 예시 (설명용)</h3><ol><li><b>학습</b> : 어려운 개념을 알기 쉽게 설명받는다.</li><li><b>문서 작성</b> : 보고서 초안을 만들고 문장을 다듬는다.</li><li><b>코딩</b> : 프로그램 코드를 생성하고 오류를 찾는다.</li></ol></section>
 <div class="prompt-result success">대상과 목적에 맞춘 구체적인 활용 사례</div>
 </article>
 </div><div class="prompt-guide"><b>좋은 질문의 요소</b><span><strong>목적</strong> AI 활용 사례</span><span><strong>대상</strong> 대학생</span><span><strong>조건</strong> 3가지</span><span><strong>형식</strong> 짧고 쉬운 문장</span></div>`+takeaway("질문을 구체화하고, 답변을 검토하며 필요한 부분을 다시 요청한다.")),
 notes:[
 {"seconds":20,"heading":"일반적인 질문의 한계","cue":"왼쪽 질문과 답변을 가리킵니다.","script":"우리는 ChatGPT 같은 LLM에게 질문을 던져서 원하는 답변을 얻습니다. 예를 들어 인공지능을 설명해 달라고만 요청하면 AI는 질문의 대상이나 의도를 정확히 알 수 없어서 일반적인 개념을 설명합니다. 이 답변이 잘못된 것은 아니지만, 우리가 실제로 무엇을 필요로 하는지 충분히 반영하지 못할 수 있습니다."},
 {"seconds":25,"heading":"구체적인 질문 작성하기","cue":"오른쪽 질문에서 강조된 대상, 조건, 형식을 가리킨 다음 답변 예시를 비교합니다.","script":"동일한 주제라도 대학생을 대상으로 AI 활용 사례 세 가지를 각 한 문장으로 쉽게 설명해 달라고 요청해 보겠습니다. 그러면 학습, 문서 작성, 코딩처럼 대상에게 필요한 실제 활용 사례를 정리한 답변을 기대할 수 있습니다. 핵심은 내가 원하는 목적, 대상, 조건, 결과물의 형식을 명확하게 전달하는 것입니다. 화면의 답변은 차이를 보여주기 위해 작성한 예시입니다."},
 {"seconds":20,"heading":"질문과 검증의 반복","cue":"하단 네 요소와 핵심 문장을 가리킵니다.","script":"한 번의 질문으로 완벽한 결과를 얻을 필요는 없습니다. 원하는 결과가 아니면 예시를 추가하거나 분량과 형식을 조정해 다시 질문하면 됩니다. 다만 구체적으로 요청해도 답변이 항상 정확하다는 보장은 없습니다. 사실이나 수치, 출처는 반드시 검토해야 합니다. 다음 페이지에서는 LLM의 한계를 보완하는 방법을 살펴보겠습니다."}
 ],
 extraNotes:"보충: LLM은 입력 문장을 토큰으로 나누어 벡터로 표현하고, 문맥을 반영하여 다음 토큰의 확률을 계산한다. Transformer의 Attention은 Q와 K의 관련도를 바탕으로 V의 가중합을 계산해 문맥을 반영하는 데 도움을 준다. 대표 수식은 Attention(Q,K,V)=softmax(QKᵀ/√dₖ)V이다. 자기회귀 모델은 선택한 토큰을 문맥에 추가하며 생성한다. 질문의 구체화는 원하는 출력에 영향을 줄 수 있으나 정확성을 보장하지는 않는다. 화면의 두 답변은 실제 모델 실행 결과가 아니라 설명용 비교 예시이다."
},
{
 title:"LLM의 한계와 보완 방법",part:2,seconds:55,theme:"",refs:["rag","lora","reason"],
 html:header("03 · Beyond the Base LLM","LLM의 한계, 어떻게 보완할까?","부족한 정보, 반복 업무, 복잡한 문제 해결에 맞는 기술을 선택한다.")+wrap(`<div class="extension-grid practical-extension">
 <article class="box extension-card">
 <h2>RAG <span class="tag">검색 증강 생성</span></h2><div class="ext-need">최신 정보나 내부 문서가 필요할 때</div>
 <div class="ext-example"><h3>활용 예시</h3><p>“이번 학기 휴학 신청 기간은?”</p></div>
 <div class="ext-process"><div class="ext-node"><b>학사 공지 검색</b><small>대학의 최신 공식 문서</small></div><span class="ext-arrow">↓</span><div class="ext-node ext-selected"><b>관련 문서 + LLM</b><small>찾은 정보를 입력으로 제공</small></div><span class="ext-arrow">↓</span><div class="ext-out">신청 기간 및 공지 출처 안내</div></div>
 <p class="ext-summary">외부 지식을 연결해 답변 보완</p><p class="ext-check">확인: 검색 자료의 최신성과 출처</p>
 </article>
 <article class="box extension-card">
 <h2>Fine-tuning <span class="tag">추가 학습</span></h2><div class="ext-need">특정 업무의 응답 방식을 익힐 때</div>
 <div class="ext-example"><h3>활용 예시</h3><p>“학생 문의에 대학 지정 양식으로 답변해 줘.”</p></div>
 <div class="ext-process"><div class="ext-node"><b>상담 질문·답변 사례</b><small>업무에 맞는 우수한 예시 데이터</small></div><span class="ext-arrow">↓</span><div class="ext-node ext-selected"><b>기존 모델 추가 학습</b><small>업무 방식에 맞게 가중치 조정</small></div><span class="ext-arrow">↓</span><div class="ext-out">일관된 상담 답변 양식</div></div>
 <p class="ext-summary">반복 업무에 맞는 모델 특화</p><p class="ext-check">확인: 학습 데이터와 답변 품질</p>
 </article>
 <article class="box extension-card">
 <h2>Reasoning <span class="tag">추론 전략</span></h2><div class="ext-need">여러 조건을 함께 해결해야 할 때</div>
 <div class="ext-example"><h3>활용 예시</h3><p>“수업이 겹치지 않게 18학점 시간표를 구성해 줘.”</p></div>
 <div class="ext-process"><div class="ext-node"><b>조건 파악</b><small>수업 시간, 학점, 선수과목</small></div><span class="ext-arrow">↓</span><div class="ext-node ext-selected"><b>후보 탐색 및 검토</b><small>조건에 맞는 조합 비교</small></div><span class="ext-arrow">↓</span><div class="ext-out">조건을 고려한 시간표 제안</div></div>
 <p class="ext-summary">복잡한 문제의 해결 과정 강화</p><p class="ext-check">확인: 조건 충족 여부와 결과 검증</p>
 </article></div>`+takeaway("필요한 정보는 RAG, 반복 업무 특화는 Fine-tuning, 복잡한 문제는 Reasoning으로 보완한다.")),
 notes:[
 {"seconds":18,"heading":"RAG · 필요한 자료 연결","cue":"왼쪽 휴학 기간 질문에서 공식 학사 공지와 출처 안내까지 짚습니다.","script":"LLM이 대학의 최신 휴학 신청 기간을 알고 있다고 보장할 수는 없습니다. RAG는 공식 학사 공지를 먼저 검색하고 관련 내용을 답변의 근거로 제공하는 방식입니다. 모델을 다시 학습하지 않고도 최신 정보나 내부 문서를 활용할 수 있습니다. 실제 사용 시에는 안내 내용과 원문을 함께 확인해야 합니다."},
 {"seconds":18,"heading":"Fine-tuning · 반복 업무의 특화","cue":"가운데 상담 질문과 모범 답변에 기반한 추가 학습을 가리킵니다.","script":"대학 상담 업무에서 반복적으로 동일한 형식의 답변이 필요하다고 가정해 보겠습니다. 좋은 상담 질문과 답변 사례를 준비해 기존 모델을 추가 학습시키면 특정 업무 방식에 맞는 모델을 만들 수 있습니다. 간단한 일회성 업무라면 먼저 프롬프트를 활용하고, 반복적으로 특화가 필요할 때 추가 학습을 고려할 수 있습니다."},
 {"seconds":19,"heading":"Reasoning · 복잡한 조건 검토","cue":"오른쪽 시간표 예시와 조건 탐색을 가리킨 뒤 하단을 정리합니다.","script":"수업이 겹치지 않으면서 18학점을 채우는 시간표를 만들려면 여러 조건을 동시에 확인해야 합니다. 추론에 특화된 모델이나 전략은 가능한 조합을 탐색하고 검토하는 데 도움을 줍니다. 그 결과가 항상 정확한 것은 아니므로 실제 시간표로 검증해야 합니다. 세 방법은 목적에 따라 함께 사용할 수도 있습니다."}
 ],
 extraNotes:"보충: RAG는 검색된 문서를 입력 문맥에 넣으므로 기본 모델을 추가 학습하지 않고 외부 지식을 활용할 수 있다. Fine-tuning은 모델 파라미터 또는 LoRA 같은 어댑터의 파라미터를 조정해 특화한다. 최신 사실을 수시로 갱신하는 용도로는 RAG가 적합할 수 있다. Reasoning은 모델과 방법에 따라 추론 시간의 추가 계산, 후보 탐색, 도구 또는 검증기를 활용할 수 있으며 비용과 지연이 늘어날 수 있다. 3가지 활용 사례는 설명용이며 실제 시스템의 실행 결과가 아니다. 중요한 학사 정보와 제약 조건은 반드시 공식 자료로 검증한다."
},
{
 title:"이미지 생성과 멀티모달 AI 활용",part:3,seconds:50,theme:"",refs:["gan","diffusion","attention"],
 html:header("04 · Visual & Multimodal AI","텍스트를 넘어 이미지와 영상을 활용하는 AI","이미지를 만들고 변환하는 기술과 다양한 형태의 정보를 이해하는 기술")+wrap(`<div class="visual-use"><div class="visual-group">이미지 생성 및 변환 기술</div><div class="visual-group visual-understanding">정보 이해 및 연결 기술</div>
 <article class="box visual-card"><h2>GAN <span class="tag">이미지 변환</span></h2><div class="visual-art gan-art" role="img" aria-label="같은 오래된 건물 사진의 훼손된 모습과 선명하게 복원된 모습의 예시"></div><div class="visual-pair"><span>오래된 사진</span><span>복원 예시</span></div><h3>사진 복원</h3><p>훼손되거나 흐릿한 이미지를 더 선명하게 변환</p><div class="visual-use-list"><b>그 밖의 활용</b><span>스타일 변환, 가상 학습 데이터 생성</span></div></article>
 <article class="box visual-card"><h2>Diffusion <span class="tag">콘텐츠 생성</span></h2><div class="visual-art diffusion-art" role="img" aria-label="친환경 미래 대학 캠퍼스의 건축 디자인 예시"></div><div class="visual-pair"><span>텍스트 요청</span><span>이미지 생성</span></div><h3>디자인 시안 제작</h3><p>“친환경 미래 대학 캠퍼스를 그려 줘.”</p><div class="visual-use-list"><b>그 밖의 활용</b><span>광고 이미지, 제품 디자인, 영상 생성</span></div></article>
 <article class="box visual-card"><h2>Multimodal AI</h2><div class="visual-art multimodal-art" role="img" aria-label="일부 잎이 노랗게 변한 식물 예시 사진"></div><div class="visual-pair"><span>사진 + 질문</span><span>텍스트 답변</span></div><h3>사진 분석</h3><p>“이 식물의 잎 상태를 설명해 줘.”<br><b class="visual-response">일부 잎이 노랗게 변해 있습니다.</b></p><div class="visual-use-list"><b>그 밖의 활용</b><span>음성의 문자 변환, 문서·영상 요약</span></div></article>
 </div>`+takeaway("이미지 생성과 정보 분석을 목적에 맞게 활용한다. (이미지는 AI 생성 개념 예시)")),
 notes:[
 {"seconds":17,"heading":"GAN · 이미지 변환","cue":"왼쪽의 훼손된 사진과 복원 예시를 비교합니다.","script":"앞서 배운 GAN은 실제로 오래된 사진을 선명하게 만들거나 이미지의 스타일을 바꾸는 데 활용될 수 있습니다. 또 부족한 학습 데이터를 보완하기 위한 가상 이미지를 만드는 데도 사용됩니다. 복원된 세부 정보는 정확한 원본을 보장하지 않으므로 확인이 필요합니다."},
 {"seconds":17,"heading":"Diffusion · 새로운 콘텐츠","cue":"가운데 미래 캠퍼스 디자인 예시와 텍스트 요청을 짚습니다.","script":"Diffusion은 텍스트로 원하는 이미지를 설명해 새로운 이미지를 만들어 낼 수 있습니다. 예를 들어 친환경 미래 대학 캠퍼스를 그려 달라고 요청하면 시각적인 디자인 시안을 얻을 수 있습니다. 광고 포스터나 제품 디자인, 영상 제작에도 활용할 수 있습니다."},
 {"seconds":16,"heading":"Multimodal AI · 정보 이해","cue":"오른쪽 식물 사진과 질문, 답변을 가리킵니다.","script":"멀티모달 AI는 이미지나 음성, 영상과 텍스트 등 서로 다른 형태의 정보를 연결합니다. 사진을 보여 주며 잎 상태를 설명해 달라고 질문하거나 회의 음성을 문자로 바꾸고 영상을 요약할 수도 있습니다. 생성과 분석은 함께 사용할 수 있지만, 분석 결과는 검증해야 합니다."}
 ],
 extraNotes:"보충: GAN과 Diffusion은 이미지 생성 및 변환에 사용할 수 있는 생성 모델 계열이고, Multimodal AI는 복수의 정보 유형을 연결하여 처리하는 모델 또는 시스템을 뜻한다. 분류 수준이 다르며 서로 결합될 수도 있다. 예를 들어 텍스트 조건부 Diffusion은 텍스트와 이미지의 정보를 연결한다. 화면의 이미지는 활용 방식을 보여주는 AI 생성 설명용 예시로 특정 GAN 또는 Diffusion 모델의 실제 실행 결과가 아니다. 이미지 복원은 실제로 없던 세부 정보를 생성할 위험이 있으며, 이미지의 저작권 및 편향과 분석 결과의 정확성을 확인해야 한다."
},
{
 title:"Agentic AI",part:3,seconds:50,theme:"",refs:["performance"],
 html:header("04 · Agentic AI","답변하는 AI에서 실행하는 AI로","목표를 주면 필요한 작업을 계획하고, 도구를 사용해 실행하며, 결과를 검토한다.")+wrap(`<div class="agent-compare">
 <article class="box agent-example advice"><h2>일반 질의응답형 AI</h2>
 <div class="agent-request"><h3>사용자 질문</h3><p>“설문 데이터 분석 보고서는<br>어떻게 작성해야 해?”</p></div>
 <div class="agent-advice"><h3>AI의 응답 예시</h3><ol><li>설문 데이터를 정리하세요.</li><li>응답 결과를 집계하고 그래프를 만드세요.</li><li>결과를 해석하고 보고서를 작성하세요.</li></ol></div>
 <div class="agent-conclusion"><b>사용자</b>가 안내에 따라 직접 작업</div>
 </article>
 <article class="box agent-example execute"><h2>Agentic AI <span class="tag">목표 중심 실행</span></h2>
 <div class="agent-request"><h3>사용자 요청</h3><p>“첨부한 설문 데이터를 분석하고<br>그래프와 보고서를 만들어 줘.”</p></div>
 <div class="agent-stages"><div class="agent-stage"><b>계획</b><small>분석 방법 결정</small></div><span>→</span><div class="agent-stage"><b>실행</b><small>데이터 집계<br>그래프·문서 생성</small></div><span>→</span><div class="agent-stage"><b>검토</b><small>수치 확인<br>필요 시 수정</small></div></div>
 <div class="agent-deliverables"><div class="agent-deliverable"><div class="agent-mini-table" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><b>분석표</b></div><div class="agent-deliverable"><div class="agent-mini-chart" aria-hidden="true"><i></i><i></i><i></i><i></i></div><b>그래프</b></div><div class="agent-deliverable"><div class="agent-mini-doc" aria-hidden="true"><i></i><i></i><i></i><i></i></div><b>보고서 파일</b></div></div>
 <div class="agent-conclusion"><b>AI</b>가 허용된 도구로 작업을 수행</div>
 </article>
 </div>`+takeaway("목표와 작업 범위를 지정하고, 중요한 실행은 사람이 승인하며 결과를 검증한다.")),
 notes:[
 {"seconds":15,"heading":"일반 질의응답과 차이","cue":"왼쪽 질문과 안내 형식의 답변을 가리킵니다.","script":"일반적인 질의응답형 AI에게 설문 데이터 분석 보고서를 작성하는 방법을 물으면 데이터 정리, 분석, 보고서 작성 방법을 알려 줍니다. 사용자는 이 안내를 보고 실제 작업을 직접 수행합니다."},
 {"seconds":23,"heading":"Agentic AI의 실제 업무 수행","cue":"오른쪽 요청과 계획, 실행, 검토 과정 및 세 결과물을 짚습니다.","script":"반면 Agentic AI에는 설문 데이터를 첨부하고 분석 보고서를 만들어 달라는 목표를 줄 수 있습니다. AI는 분석 계획을 세우고, 허용된 코드 실행이나 문서 작성 도구를 활용해 데이터를 집계하고 그래프와 문서를 만듭니다. 이후 수치나 결과를 검토하고 필요하면 수정합니다. 단순한 답변을 넘어 실제 결과물을 만드는 것이 핵심입니다."},
 {"seconds":12,"heading":"사람의 판단과 감독","cue":"하단의 작업 범위, 승인, 검증 문장을 가리킵니다.","script":"물론 모든 AI가 이런 도구를 사용할 수 있는 것은 아닙니다. 개인정보와 작업 권한을 관리하고, 중요한 외부 실행은 사람의 승인을 받도록 해야 합니다. 결과 역시 직접 검증해야 합니다."}
 ],
 extraNotes:"보충: Agentic AI는 사용자 목표에 따라 계획, 실행, 관찰·검토, 필요 시 수정하는 시스템으로 구현될 수 있다. LLM은 이러한 시스템의 구성 요소가 될 수 있으므로 일반 LLM과 Agentic AI가 완전히 별개인 모델이라는 뜻은 아니다. 실제 실행 가능 여부는 도구 연결과 권한, 설정에 따라 달라진다. 분석표, 그래프, 보고서 아이콘은 결과물의 종류를 보여주는 개념도이며 실제 분석 수치는 아니다. MCP 등은 외부 도구와 데이터의 연결 방식으로 활용될 수 있다. 기존 OSWorld 벤치마크 수치는 본문에서 제외했다. 해당 벤치마크는 특정 컴퓨터 작업 평가에 한정되고 실제 업무 전반의 성공률을 의미하지 않는다."
},
{
 title:"Physical AI",part:3,seconds:40,theme:"",refs:["vla","performance"],
 html:header("04 · Physical AI","현실 세계에서 행동하는 AI","센서로 실제 환경을 인식하고 판단한 뒤 물리적 장치를 움직여 작업을 수행한다.")+wrap(`<div class="physical-use">
 <article class="box physical-case"><div class="physical-art driving-art" role="img" aria-label="보행자가 횡단보도를 건너는 동안 정차한 자율주행차 예시"></div><h2>자율주행</h2><p>보행자와 도로 상황을 인식해<br>차량의 속도와 방향을 제어</p></article>
 <article class="box physical-case"><div class="physical-art factory-art" role="img" aria-label="컨베이어에서 부품을 집어 분류하는 산업용 로봇 팔 예시"></div><h2>스마트공장</h2><p>제품의 위치와 상태를 파악해<br>로봇 팔로 부품을 분류하고 운반</p></article>
 <article class="box physical-case"><div class="physical-art service-art" role="img" aria-label="복도에서 물품을 운반하는 이동형 서비스 로봇 예시"></div><h2>서비스 로봇</h2><p>주변 장애물과 목적지를 확인해<br>물품 운반이나 안내 업무 수행</p></article></div>
 <div class="physical-cycle"><div class="physical-cycle-title">공통 작동 과정 <small>AI 생성 예시 이미지</small></div><div class="physical-cycle-row"><div class="physical-cycle-node"><b>환경 인식</b><small>카메라·센서</small></div><span>→</span><div class="physical-cycle-node"><b>판단 및 계획</b><small>어떻게 움직일까?</small></div><span>→</span><div class="physical-cycle-node action"><b>행동</b><small>모터·로봇 제어</small></div><span>→</span><div class="physical-cycle-node"><b>결과 확인</b><small>센서로 상태 재확인</small></div></div><div class="physical-repeat">↶ 환경 변화와 행동 결과를 다시 반영</div></div>`+takeaway("Agentic AI는 목표 수행, Physical AI는 현실의 물리적 행동에 중점을 둔다. 두 기술은 결합될 수 있다.")),
 notes:[
 {"seconds":12,"heading":"Agentic AI와 Physical AI의 차이","cue":"제목과 상단의 세 가지 실제 환경을 가리킵니다.","script":"앞에서 본 Agentic AI는 목표를 달성하기 위한 계획과 실행에 초점을 둡니다. Physical AI는 실제 환경을 인식하고 자동차나 로봇 같은 물리적 장치를 움직여 작업을 수행하는 데 초점을 둡니다. 두 기술은 결합될 수 있습니다."},
 {"seconds":17,"heading":"현실에서의 AI 활용 사례","cue":"자율주행, 스마트공장, 서비스 로봇을 왼쪽부터 가리킵니다.","script":"자율주행차는 보행자와 도로를 인식하여 차량을 제어합니다. 스마트공장에서는 로봇 팔이 제품을 인식하고 분류하거나 운반합니다. 서비스 로봇은 장애물을 확인하면서 목적지로 이동해 물품 운반이나 안내 업무를 수행할 수 있습니다."},
 {"seconds":11,"heading":"공통 과정과 안전","cue":"하단 인식, 판단, 행동, 결과 확인 순서와 되돌아가는 흐름을 짚습니다.","script":"세 사례 모두 환경 인식, 판단과 계획, 행동, 결과 확인이라는 공통적인 과정이 있습니다. 실제 환경의 변화에 대응해야 하므로 센서와 제어의 안전성을 지속적으로 검증해야 합니다."}
 ],
 extraNotes:"보충: Physical AI는 실제 물리 환경에서 센서·구동기 등을 활용해 인식, 판단, 행동하는 AI 시스템을 포괄한다. Agentic AI는 목표 수행의 자율성과 계획·도구 실행·검토에 초점을 두며, Physical AI와 상호 배타적이지 않다. VLA(Vision-Language-Action)는 시각과 자연어를 조건으로 행동을 생성하는 모델이다. World Model은 환경 변화 예측, Sim-to-Real은 가상 환경에서 학습한 정책을 실제 시스템에 이전하는 접근이다. 세 이미지는 AI 생성 교육용 사례이며 특정 제품 또는 실제 작동 장면이 아니다. 실제 물리적 행동에는 충돌 방지, 센서 오차, 비정형 환경, 인간 감독 등을 고려해야 한다."
},
{
 title:"AI 선택과 활용 기준",part:3,seconds:40,theme:"",refs:["nist","moe"],
 html:header("04 · Responsible AI Use","AI를 활용할 때 무엇을 확인해야 할까?","좋은 AI 활용은 문제에 맞는 도구를 선택하고 결과를 책임 있게 검증하는 것에서 시작한다.")+wrap(`<div class="ai-criteria">
 <article class="box criterion criterion-fit"><div class="criterion-heading"><h2>적합성 <span>Suitability</span></h2></div><h3>내가 해결할 문제에 적합한가?</h3><div class="criterion-example"><b>예시</b><span>보고서 작성은 LLM, 이미지 디자인은 Diffusion 등 목적에 맞는 도구 선택</span></div></article>
 <article class="box criterion criterion-eff"><div class="criterion-heading"><h2>효율성 <span>Efficiency</span></h2></div><h3>시간과 비용을 줄일 수 있는가?</h3><div class="criterion-example"><b>예시</b><span>간단한 문서 요약에는 빠르고 비용이 적은 모델부터 비교</span></div></article>
 <article class="box criterion criterion-trust"><div class="criterion-heading"><h2>신뢰성 <span>Reliability</span></h2></div><h3>AI의 답변과 결과를 검증했는가?</h3><div class="criterion-example"><b>예시</b><span>학사 정보는 공식 문서, 데이터 분석 결과는 원자료와 대조</span></div></article>
 <article class="box criterion criterion-safe"><div class="criterion-heading"><h2>안전성 <span>Safety</span></h2></div><h3>정보와 작업 권한을 보호하는가?</h3><div class="criterion-example"><b>예시</b><span>개인정보는 불필요하게 입력하지 않고 중요한 외부 실행은 직접 승인</span></div></article>
 </div>`+takeaway("AI에게 작업을 맡기더라도 최종 판단과 책임은 사람이 가진다.")),
 notes:[
 {"seconds":10,"heading":"적합성 · 목적에 맞는 기술 선택","cue":"왼쪽 위 적합성과 LLM·Diffusion의 예시를 가리킵니다.","script":"앞에서 여러 AI 기술을 살펴보았습니다. 중요한 것은 모든 문제에 동일한 AI를 쓰는 것이 아니라 보고서 작성, 이미지 디자인 등 자신의 목적에 맞는 도구를 선택하는 것입니다."},
 {"seconds":10,"heading":"효율성 · 시간과 비용","cue":"오른쪽 위 효율성 항목을 가리킵니다.","script":"항상 가장 큰 모델이 필요한 것은 아닙니다. 간단한 업무라면 빠르고 비용이 적은 모델을 먼저 비교해 보는 것이 효율적입니다. 정확도와 필요한 자원을 함께 고려해야 합니다."},
 {"seconds":10,"heading":"신뢰성 · 결과 검증","cue":"왼쪽 아래 신뢰성 항목을 가리킵니다.","script":"AI 답변이 자연스럽다고 해서 반드시 사실인 것은 아닙니다. 학사 정보는 공식 문서로, 데이터 분석 결과는 원자료와 비교하여 제대로 처리되었는지 검증해야 합니다."},
 {"seconds":10,"heading":"안전성 · 권한과 책임","cue":"오른쪽 아래 안전성과 하단 문장을 짚습니다.","script":"개인정보는 불필요하게 입력하지 않고 중요한 작업은 직접 승인해야 합니다. 결국 우리는 AI를 활용하되 최종 판단과 책임은 사람이 가진다는 원칙을 지켜야 합니다."}
 ],
 extraNotes:"보충: 기존 Efficient AI 기술은 SLM(작은 언어모델), MoE(입력에 따라 일부 전문가 활성화), Quantization(정밀도를 낮춰 자원 부담 완화), Edge AI(기기에서 직접 추론) 등이 있다. 효율성은 비용·지연·출력 품질을 실제 업무에 맞춰 비교해야 한다. Trustworthy AI에는 XAI(설명 가능 AI), Robustness(예외 상황과 입력 변화 평가), Security(데이터 및 권한 보호), Governance(편향과 감독 체계 관리) 등이 포함된다. 양자화가 동일 성능을 보장하지 않으며 Edge AI 역시 자동으로 보안이나 개인정보 보호를 보장하지 않는다. 설명 가능성과 설명의 신뢰성도 별도로 검증해야 한다. 참고: NIST AI Risk Management Framework."
},
{
 title:"우리는 AI를 어떻게 받아들이고 활용해야 하는가?",part:4,seconds:50,theme:"dark conclusion",refs:["nist","index"],
 html:header("05 · Human & AI","우리는 AI를 어떻게 받아들이고<br>활용해야 하는가?","두려워하지도, 맹신하지도 말고 인간의 주도성을 지키며 활용하자.")+wrap(`<div class="pillars">${[
 ["#63daef","Understand","이해","AI의 원리와 가능성, 한계를 정확히 이해한다."],["#58dbba","Utilize","활용","문제에 적합한 AI를 선택하고 주도적으로 활용한다."],["#b4a1ff","Evaluate","판단","AI의 결과를 비판적으로 검증하고 책임 있게 판단한다."],["#ffd377","Create","창조","인간의 전문성과 AI를 결합해 새로운 가치를 설계한다."]
 ].map(a=>`<article class="pillar" style="--pillar:${a[0]}"><div class="pillar-top"></div><div class="en">${a[1]}</div><h2>${a[2]}</h2><p>${a[3]}</p></article>`).join("")}</div><div class="closing"><div class="question">인공지능이 무엇을 할 수 있는가를 넘어,</div><h2>우리는 인공지능을 통해 <strong>무엇을 할 수 있는가?</strong></h2><div class="en">Beyond using AI, become a designer of new possibilities.</div></div>`),
 notes:[
  {"seconds":14,"heading":"전체 강의 정리","cue":"결론 제목을 보여 주고 학생들에게 잠시 시선을 돌립니다.","script":"지금까지 AI가 규칙 실행에서 학습과 생성, 그리고 목표에 맞게 행동하는 기술로 확장된 과정을 살펴보았습니다. 그렇다면 이런 변화 속에서 우리는 AI를 어떻게 받아들여야 할까요?"},
  {"seconds":22,"heading":"이해 · 활용 · 판단 · 창조","cue":"네 개 핵심 키워드를 순서대로 가리킵니다.","script":"저는 AI를 두려워하지도, 맹신하지도 말아야 한다고 생각합니다. 원리와 한계를 이해하고, 문제에 맞게 주도적으로 활용해야 합니다. 결과를 검증하고 책임 있게 판단하며, 자신의 전문성과 창의력을 AI와 결합해 새로운 가치를 창조해야 합니다."},
  {"seconds":14,"heading":"마무리 메시지","cue":"마지막 질문을 가리킨 뒤 한 박자 쉬고 인사합니다.","script":"결국 중요한 것은 AI가 무엇을 할 수 있는가를 넘어, 우리가 AI를 통해 무엇을 할 수 있는가입니다. 여러분이 단순한 사용자가 아니라 새로운 가능성을 설계하는 사람이 되기를 바랍니다. 감사합니다."}
 ],
 extraNotes:"보충: 교수님의 교육 철학인 ‘어려운 것을 쉽게 이해하고 활용하는 것’과 연결해 마무리할 수 있습니다. 마지막 질문 뒤 잠시 쉬어 메시지를 강조하고 시간을 넘기지 않도록 합니다."
}];
