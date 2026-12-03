const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.replace(a,b)};
R("const VERSION='v3.16.1 베타';","const VERSION='v3.17 베타';");
// 1) first 3 arena battles: AI only (no real player decks)
R("  const opp=await findOpponentT(3500);","  const newbie=((save.stats.w|0)+(save.stats.l|0))<3;\n  const opp=newbie?(await sleep(1200),null):await findOpponentT(3500);");
// 2) lobby guide
R("function showLobby(){","function guideStep(){if(!save.tut)return null;const g=save.guide=save.guide||{};const n=(save.stats.w|0)+(save.stats.l|0);\n  if(n===0)return {sel:'#bFight',txt:'첫 전투를 시작해 보세요!',pos:'up'};\n  const ri=save.chests.findIndex(c=>c&&c.st==='ready');if(!g.chest&&ri>=0)return {sel:`[data-c=\"${ri}\"]`,txt:'상자를 눌러 열어 보세요',pos:'up',k:'chest'};\n  if(!g.up&&anyUpgrade())return {sel:'#bHero',txt:'카드가 모였어요! 파티에서 강화해 보세요',pos:'up',k:'up'};\n  if(!g.adv&&n>=2&&(save.cleared|0)===0)return {sel:'#bAdv',txt:'모험 지도에서 보상도 받아 보세요',pos:'up',k:'adv'};\n  return null}\nfunction showGuide(){document.querySelectorAll('.lguide').forEach(e=>e.remove());if(screen!=='lobby'||document.querySelector('.modal'))return;const G=guideStep();if(!G)return;const el=app.querySelector(G.sel);if(!el)return;\n  const ar=app.getBoundingClientRect(),r=el.getBoundingClientRect(),sc=ar.width/app.offsetWidth||1;const d=document.createElement('div');d.className='lguide';\n  d.style.left=((r.left+r.width/2-ar.left)/sc)+'px';d.style.top=((r.top-ar.top)/sc)+'px';d.innerHTML=`<div class=\"lgb\">${G.txt}</div><div class=\"lgh\">👇</div>`;app.appendChild(d);el.classList.add('lgpulse');\n  if(G.k)el.addEventListener('click',()=>{save.guide[G.k]=1;persist()},{once:true,capture:true})}\nfunction showLobby(){setTimeout(showGuide,700);");
const i=s.indexOf('</style>');
s=s.slice(0,i)+`
.lguide{position:absolute;z-index:60;pointer-events:none;transform:translate(-50%,-100%);display:flex;flex-direction:column;align-items:center;animation:lgIn .35s ease-out both}
.lguide .lgb{background:#fff8e1;color:#3a2a10;font-size:14px;font-weight:800;padding:6px 12px;border-radius:12px;border:2px solid #ffb84d;box-shadow:0 3px 10px #0008;white-space:nowrap}
.lguide .lgh{font-size:26px;line-height:1;margin-top:-2px;animation:lgBob .8s ease-in-out infinite;filter:drop-shadow(0 2px 3px #0008)}
@keyframes lgBob{0%,100%{transform:translateY(-2px)}50%{transform:translateY(6px)}}
@keyframes lgIn{from{opacity:0;transform:translate(-50%,-80%)}to{opacity:1;transform:translate(-50%,-100%)}}
.lgpulse{animation:lgPulse 1.2s ease-in-out infinite}
@keyframes lgPulse{0%,100%{box-shadow:0 0 0 0 #ffd66700}50%{box-shadow:0 0 0 6px #ffd66788}}
`+s.slice(i);
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
