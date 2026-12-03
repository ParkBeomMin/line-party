const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep1=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw new Error('count '+n+': '+a.slice(0,90));s=s.replace(a,b)};
// 1) chests: auto-start queue (timer starts by itself, next chest continues when one finishes)
rep1("function tickChests(){let ch=false;save.chests.forEach(c=>{if(c&&c.st==='unlocking'&&c.readyAt<=Date.now()){c.st='ready';ch=true}});if(ch)persist();return ch}",
`function tickChests(){let ch=false;const now=Date.now();let last=0;
  save.chests.forEach(c=>{if(c&&c.st==='unlocking'&&c.readyAt<=now){c.st='ready';last=Math.max(last,c.readyAt);ch=true}});
  for(let g=0;g<6;g++){if(save.chests.some(c=>c&&c.st==='unlocking'))break;const c=save.chests.find(c=>c&&c.st==='locked');if(!c)break;
    const start=last||now;c.st='unlocking';c.readyAt=start+chestSec(c.t)*1000;ch=true;if(c.readyAt<=now){c.st='ready';last=c.readyAt}else break}
  if(ch)persist();return ch}`);
rep1("function addChest(t){const i=save.chests.findIndex(c=>!c);if(i<0)return false;save.chests[i]={t,st:CHESTS[t].sec?'locked':'ready'};persist();return true}",
"function addChest(t){const i=save.chests.findIndex(c=>!c);if(i<0)return false;save.chests[i]={t,st:CHESTS[t].sec?'locked':'ready'};persist();tickChests();return true}");
// locked chest label: it is waiting in line
rep1("${unlockingNow()?'대기 · '+fmtT(chestSec(c.t)):'열기 · '+fmtT(chestSec(c.t))}","${'대기 · '+fmtT(chestSec(c.t))}");
// 2) league promotion moves out of the result screen into its own popup after leaving the result
rep1("if(after>save.bestLeague){leagueUp=LEAGUES[after];gems+=10*(after);unlocks=checkLeagueUnlock();if(after>=EVO_LEAGUE&&before<EVO_LEAGUE)setTimeout(()=>toast('진화가 열렸어요! 영웅 화면에서 확인하세요'),300)}",
"if(after>save.bestLeague){leagueUp=LEAGUES[after];const pg=10*after;save.gems+=pg;unlocks=checkLeagueUnlock();save.promo={li:after,gems:pg,un:unlocks,evo:after>=EVO_LEAGUE&&before<EVO_LEAGUE}}");
rep1("  if(leagueUp)extra+=`<div style=\"font-size:15px;font-weight:900;color:${leagueUp.c}\">${leagueUp.n} 리그 승급!</div>`;\n","");
rep1("  unlocks.forEach(k=>extra+=`<div style=\"display:flex;align-items:center;justify-content:center;gap:8px\"><div style=\"width:52px;height:58px;border-radius:9px;overflow:hidden\">${portrait(k)}</div><b style=\"color:#ffd667\">${V(k).name}</b> 합류!</div>`);\n","");
rep1("const go=fn=>()=>{sfx('tick');m.remove();st=null;if(direct){const d=direct;direct=null;openChestModal(d,fn)}else fn()};",
"const go=fn=>()=>{sfx('tick');m.remove();st=null;const next=()=>showPromo(fn);if(direct){const d=direct;direct=null;openChestModal(d,next)}else next()};");
rep1("function tickChests(){",`function showPromo(then){const P=save.promo;if(!P){then&&then();return}save.promo=null;persist();
  if(then)showLobby();const L=LEAGUES[P.li]||LEAGUES[0];
  const m=modal(\`<div class="rays on"></div><div class="promo"><div class="pmbadge" style="--lc:\${L.c}"><span>\${P.li+1}</span></div><div class="pmtit" style="color:\${L.c}">\${L.n} 리그 승급!</div>
    <div class="rrow" style="justify-content:center">\${ico('gem','qi')}<span>승급 보상</span><b>+\${P.gems}</b></div>
    \${(P.un||[]).length?\`<div class="pmsub">새 영웅 합류</div><div class="pmun">\${P.un.map(k=>\`<div class="pmh t\${tierOf(k)}"><div class="pmart">\${portrait(k)}</div><b>\${V(k).name}</b></div>\`).join('')}</div>\`:''}
    \${P.evo?'<div class="pmsub" style="color:#7dffa1">진화가 열렸어요! 파티 화면에서 확인하세요</div>':''}</div>
    <div class="btns"><button class="btn" id="pmOk">좋아요!</button></div>\`);
  m.querySelector('.box').classList.add('resbox','promobox');sfx('levelup');
  m.querySelector('#pmOk').onclick=()=>{sfx('tick');m.remove();if(then&&then!==showLobby)then()}}
function tickChests(){`);
// 3) result/promo popups scroll instead of being cut off
const css=`
.resbox{overflow-x:hidden!important;overflow-y:auto!important;max-height:calc(100% - 16px)!important;overscroll-behavior:contain}
.resbox>*{flex-shrink:0}
.promo{display:flex;flex-direction:column;align-items:center;gap:8px;position:relative}
.pmbadge{width:84px;height:84px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff8,transparent 45%),radial-gradient(var(--lc),#1a1530 120%);border:4px solid #fff;box-shadow:0 0 0 4px var(--lc),0 0 30px var(--lc);display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;color:#fff;text-shadow:0 2px 0 #0008;animation:glowin .7s ease-out}
.pmtit{font-size:26px;font-weight:900;text-shadow:0 3px 0 #000}
.pmsub{font-size:13.5px;font-weight:800;opacity:.9}
.pmun{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;max-width:440px}
.pmh{width:76px;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12px}
.pmart{width:70px;height:78px;border-radius:10px;overflow:hidden;border:2px solid #ffd667}
.pmh b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:76px}
</style>`;
const ci=s.indexOf('</style>');s=s.slice(0,ci)+css+s.slice(ci+8);
// lobby: show pending promo (e.g. app closed on result)
rep1("  screen='lobby';ensureDaily();tickChests();checkSeason();","  screen='lobby';ensureDaily();tickChests();checkSeason();if(save.promo&&!document.querySelector('.promobox'))setTimeout(()=>{if(screen==='lobby'&&save.promo)showPromo(null)},400);");
rep1("v3.8 베타","v3.8.1 베타");
const sc=[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);sc.forEach(c=>new Function(c));
fs.writeFileSync('index.html',s);console.log('ok');
