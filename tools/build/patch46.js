// v3.9 step 3: fixed chest odds by rarity + legendary pity + odds display
const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b,n=1)=>{const c=s.split(a).length-1;if(c!==n)throw new Error('count '+c+'/'+n+': '+a.slice(0,100));s=s.split(a).join(b)};
R("function tierWeights(){const li=save.bestLeague;return [60,28+li*2,10+li*1.5,2+li*.6]}",
`// 상자 확률 (카드 종류 1개마다, 등급을 먼저 정한 뒤 그 등급 안에서 고르게 뽑음)
const CHEST_ODDS={wood:[70,25,4.5,.5],silver:[55,33,10,2],gold:[35,40,20,5],boss:[30,40,24,6]};
const PITY_N=40;
function tierWeights(t){return CHEST_ODDS[t]||CHEST_ODDS.wood}
function pityLeft(){return Math.max(1,PITY_N-(save.pity|0))}
function oddsHTML(){const RN=['일반','희귀','영웅','전설'];return \`<div class="oddst"><div class="oh"><span></span>\${RN.map((n,i)=>\`<b style="color:\${RAR[i].c}">\${n}</b>\`).join('')}</div>\${['wood','silver','gold','boss'].map(t=>\`<div><span>\${CHESTS[t].n}</span>\${CHEST_ODDS[t].map(p=>\`<i>\${p}%</i>\`).join('')}</div>\`).join('')}</div>
<div class="rw" style="font-size:12.5px;line-height:1.6">상자에 든 카드 종류마다 위 확률로 등급을 정하고, 그 등급의 열린 영웅 중에서 고르게 뽑아요. 황금 상자는 희귀 이상, 보스 상자는 영웅 이상 1종이 확정이에요.<br><b style="color:#ffb84d">전설 천장</b> · 상자 \${PITY_N}개 안에 전설이 안 나오면 \${PITY_N}번째 상자에 전설 1종 확정 (지금 \${pityLeft()}개 남음)</div>\`}
function showOdds(){const m=modal(\`<div class="ribbon">상자 확률</div>\${oddsHTML()}<div class="btns"><button class="btn" id="odOk">확인</button></div>\`);m.querySelector('#odOk').onclick=()=>m.remove()}`);
R("  const TW=tierWeights();\n  const pick=(minT)=>{const cand=pool.filter(id=>tierOf(id)>=(minT||0));const ws=cand.map(id=>TW[tierOf(id)]);const tot=ws.reduce((a,b)=>a+b,0);let x=Math.random()*tot;for(let i=0;i<cand.length;i++){x-=ws[i];if(x<=0)return cand[i]}return cand[0]};",
`  const TW=tierWeights(t);
  const byT=[0,1,2,3].map(k=>pool.filter(id=>tierOf(id)===k));
  const pick=(minT,forceT)=>{let tr;if(forceT!=null)tr=forceT;else{const ok=[0,1,2,3].filter(k=>k>=(minT||0)&&byT[k].length);const tot=ok.reduce((a,k)=>a+TW[k],0);let x=Math.random()*tot;tr=ok[ok.length-1];for(const k of ok){x-=TW[k];if(x<=0){tr=k;break}}}
    while(tr>0&&!byT[tr].length)tr--;const L=byT[tr];return L[Math.floor(Math.random()*L.length)]};
  save.pity=(save.pity|0)+1;const forceLeg=save.pity>=PITY_N&&byT[3].length;`);
R("  const kinds=rr(3,5);const parts=[];for(let i=0;i<kinds;i++)parts.push(pick());",
"  const kinds=rr(3,5);const parts=[];for(let i=0;i<kinds;i++)parts.push(i===0&&forceLeg?pick(0,3):pick());\n  let pityHit=false;if(Object.keys(got).concat(parts).some(id=>tierOf(id)===3)){pityHit=!!forceLeg;save.pity=0}");
R("  return {got,gold,gems,found};","  return {got,gold,gems,found,pityHit};");
// chest result: pity line + odds link
R("<div class=\"rw2\">${ico('coin','mi')} <b>${res.gold}</b> 골드${res.gems?` &nbsp; ${ico('gem','mi')} <b>${res.gems}</b> 보석`:''}</div><button class=\"btn\" data-done>확인</button>`;",
"<div class=\"rw2\">${ico('coin','mi')} <b>${res.gold}</b> 골드${res.gems?` &nbsp; ${ico('gem','mi')} <b>${res.gems}</b> 보석`:''}</div><div class=\"pityl\">${res.pityHit?'<b style=\"color:#ffb84d\">전설 천장 발동!</b> · ':''}전설 확정까지 상자 ${pityLeft()}개 · <a href=\"#\" data-odds>확률 보기</a></div><button class=\"btn\" data-done>확인</button>`;\n      {const oa=stage.querySelector('[data-odds]');if(oa)oa.onclick=e=>{e.preventDefault();e.stopPropagation();showOdds()}}");
// shop header link
R("<div class=\"shead\"><b>상자 · 재화</b></div>","<div class=\"shead\"><b>상자 · 재화</b> <a href=\"#\" class=\"oddsl\" onclick=\"event.preventDefault();showOdds()\">확률 보기 · 전설 확정까지 ${pityLeft()}개</a></div>");
const css=`
.oddst{display:grid;gap:3px;font-size:13px}.oddst>div{display:grid;grid-template-columns:1.3fr repeat(4,1fr);gap:4px;align-items:center;background:#0004;border-radius:7px;padding:4px 8px}
.oddst .oh{background:none}.oddst i{font-style:normal;font-weight:800;text-align:center}.oddst b{text-align:center}.oddst span{text-align:left;font-weight:800}
.pityl{font-size:12px;opacity:.85;margin:-2px 0 6px}.pityl a,.oddsl{color:#9fd8ff;text-decoration:underline}.oddsl{font-size:12px;margin-left:8px;font-weight:700}
</style>`;
const ci=s.indexOf('</style>');s=s.slice(0,ci)+css+s.slice(ci+8);
const sc=[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);sc.forEach(c=>new Function(c));
fs.writeFileSync('index.html',s);console.log('ok');
