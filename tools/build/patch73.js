// v3.33 (운영 매니저 지시서 2026-12-05): 로비 안내 말풍선 위치, 출석 받기 표시, 전투 튜토리얼 상자 위치
const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(s.split(a).length!==2)throw new Error('miss/dup: '+a.slice(0,90));s=s.replace(a,b)};
R("const VERSION='v3.32 베타';","const VERSION='v3.33 베타';");
// 1) 로비 말풍선: 위쪽 재화 칸과 겹치면 대상 왼쪽에 둔다
R("d.style.left=((r.left+r.width/2-ar.left)/sc)+'px';d.style.top=((r.top-ar.top)/sc)+'px';d.innerHTML=`<div class=\"gdbub\">${G.txt}</div><div class=\"lgh\">👇</div>`;app.appendChild(d);el.classList.add('lgpulse');",
"d.style.left=((r.left+r.width/2-ar.left)/sc)+'px';d.style.top=((r.top-ar.top)/sc)+'px';d.innerHTML=`<div class=\"gdbub\">${G.txt}</div><div class=\"lgh\">👇</div>`;app.appendChild(d);el.classList.add('lgpulse');\n  const hit=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;const cur=app.querySelector('.ltop .cur'),prof=app.querySelector('.ltop .prof');\n  if((cur&&hit(d.getBoundingClientRect(),cur.getBoundingClientRect()))||(prof&&hit(d.getBoundingClientRect(),prof.getBoundingClientRect()))){d.classList.add('side');d.innerHTML=`<div class=\"gdbub\">${G.txt}</div><div class=\"lgh\">👉</div>`;d.style.left=((r.left-ar.left)/sc-6)+'px';d.style.top=((r.top+r.height/2-ar.top)/sc)+'px'}");
// 2) 출석: 오늘 칸에 '눌러서 받기' 표시 + 위쪽 받기 버튼
R("<div class=\"ndd\">${today?'오늘':LANG==='en'?'Day '+(i+1):(i+1)+'일째'}</div>","<div class=\"ndd\">${today?'오늘':LANG==='en'?'Day '+(i+1):(i+1)+'일째'}</div>${today?'<div class=\"ndget\">눌러서 받기</div>':''}");
R("<div class=\"attcd\">${ready?'<b>오늘 보상을 받을 수 있어요</b>':'다음 보상까지 <b id=\"attCd\"></b>'}</div>\n   <div class=\"trail\">","${ready?'<button class=\"attcd attgo\" id=\"attGo2\">오늘 보상 받기</button>':'<div class=\"attcd\">다음 보상까지 <b id=\"attCd\"></b></div>'}\n   <div class=\"trail\">");
R("  const g=m.querySelector('#attGo');if(g)g.onclick=()=>{const a=ATT2[cur];","  const g=m.querySelector('#attGo'),g2=m.querySelector('#attGo2');if(g&&g2)g2.onclick=()=>g.onclick();if(g)g.onclick=()=>{const a=ATT2[cur];");
// 3) 전투 튜토리얼 상자: 놓을 수 있는 내 쪽 칸을 가리지 않게 상대 쪽 위에 둔다
R("function tutClear(){","function fitTut(){try{const t=document.getElementById('tut');if(!t)return;const bx=t.querySelector('.tutbox');if(screen!=='battle'){t.style.left='';t.style.top='';t.style.transform='';if(bx)bx.style.width='';return}\n  const cells=[...app.querySelectorAll('.cell')];if(!cells.length)return;const sc=+app.dataset.s||1,ar=app.getBoundingClientRect();let L=1e9,R=-1e9;cells.forEach(c=>{const q=c.getBoundingClientRect();L=Math.min(L,q.left);R=Math.max(R,q.right)});\n  const x0=((L+R)/2-ar.left)/sc+14,w=Math.min(440,app.offsetWidth-x0-200);if(w<240)return;t.style.left=x0+'px';t.style.top='52px';t.style.transform='none';if(bx)bx.style.width=w+'px'}catch(e){}}\nfunction tutClear(){");
R("t.querySelector('#tutOk').onclick=()=>{save.tut[key]=1;persist();t.remove()}}","t.querySelector('#tutOk').onclick=()=>{save.tut[key]=1;persist();t.remove()};fitTut()}");
R("    fitTip2();\n","    fitTip2();fitTut();\n");
R("</style>\n</head>",`/* v3.33 */
.lguide.side{transform:translate(-100%,-50%);flex-direction:row;gap:2px}
.lguide.side .lgh{margin:0;animation:lgBobX .8s ease-in-out infinite}
@keyframes lgBobX{50%{transform:translateX(5px)}}
.nd .ndget{position:absolute;top:-44px;left:50%;transform:translateX(-50%);white-space:nowrap;background:linear-gradient(#7dff6a,#2fae2a);color:#08300a;font-weight:900;font-size:13px;border-radius:12px;padding:3px 11px;border:2px solid #eaffe0;box-shadow:0 0 14px #7dff6aaa,0 3px 0 #0a5a0a;animation:ndg 1s ease-in-out infinite;pointer-events:none;z-index:3}
@keyframes ndg{50%{transform:translate(-50%,-4px)}}
.attcd.attgo{cursor:pointer;background:linear-gradient(#7dff6a,#2fae2a);color:#08300a;font-weight:900;font-size:15px;border:2px solid #eaffe0;box-shadow:0 0 14px #7dff6a88,0 3px 0 #0a5a0a;padding:6px 16px;animation:ndg2 1.2s ease-in-out infinite}
@keyframes ndg2{50%{transform:translateY(-2px)}}
</style>\n</head>`);
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
