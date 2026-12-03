const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
// ---------- LOBBY (장르 레퍼런스: 하단 탭바 + 가운데 큰 전투 버튼 + 상자 줄)
rep('app.innerHTML=`<div class="screen lobby2">','app.innerHTML=`<div class="screen lobby2 lobby3">');
rep('<div class="cur"><button class="mute" id="bSet">⚙</button>','<div class="cur"><button class="mute" id="bRule" title="규칙">?</button><button class="mute" id="bSet">⚙</button>');
rep('      <button class="sbtn" id="bRule">${ico(\'map\')}<span>규칙</span></button>\n','');
rep('      <button class="sbtn" id="bShop">${ico(\'shop\')}<span>상점</span>${!save.shop.free?\'<i class="dot"></i>\':\'\'}</button>\n','');
const a=s.indexOf('    <div class="lbot">');const b=s.indexOf('    <div class="ver2">',a);if(a<0||b<0)throw new Error('lbot');
s=s.slice(0,a)+`    <div class="chestrow"><div class="chests2" id="chests">\${chestSlotsHTML()}</div></div>
    <div class="lnav">
      <button class="nav3" id="bShop">\${ico('shop')}<span>상점</span>\${!save.shop.free||dealsFresh()?'<i class="dot"></i>':''}</button>
      <button class="nav3" id="bHero">\${ico('hero')}<span>부대</span>\${anyUpgrade()?'<i class="dot"></i>':''}</button>
      <button class="fightb" id="bFight">\${ico('battle','fi')}<span>전투</span><small>\${L.n} 리그 아레나</small></button>
      <button class="nav3" id="bAdv">\${ico('map')}<span>모험 \${Math.min(save.cleared+1,STAGES.length)}/\${STAGES.length}</span></button>
      <button class="nav3" id="bWl">\${wlArt(save.warlord in WARLORDS?save.warlord:'asten')}<span>지휘관</span></button>
    </div>
`+s.slice(b);
rep("bind('#bFight',startArena);bind('#bAdv',showStages);","bind('#bFight',startArena);bind('#bAdv',showStages);bind('#bWl',()=>{wlView=save.warlord;showWarlords()});");
// ---------- SHOP daily deals
rep("function showShop(){",`const DEAL_N=[12,6,3,1],DEAL_COST=[150,320,700,45],DEAL_CUR=['gold','gold','gold','gem'];
function dealsFresh(){const d=save.shop&&save.shop.deals;return !d||d.d!==new Date().toDateString()||d.items.some(x=>!x.b)}
function ensureDeals(){save.shop=save.shop||{};const td=new Date().toDateString();if(save.shop.deals&&save.shop.deals.d===td)return save.shop.deals;
  let pool=Object.keys(save.owned).filter(id=>HEROES[baseOf(id)]&&!HEROES[baseOf(id)].token&&save.owned[id].lv<MAX_LV);
  if(pool.length<3)pool=pool.concat(START_OWNED.map(b=>vid(b,HEROES[b].rar)));pool=[...new Set(pool)];
  const items=[];while(items.length<3&&pool.length){const id=pool.splice(Math.floor(Math.random()*pool.length),1)[0];const t=tierOf(id);items.push({id,n:DEAL_N[t],cost:DEAL_COST[t],cur:DEAL_CUR[t],b:false})}
  save.shop.deals={d:td,items};persist();return save.shop.deals}
function showShop(){`);
rep("  app.innerHTML=`<div class=\"screen\"><div class=\"topbar\"><button class=\"back\" id=\"bk\">← 로비</button><span class=\"h2\">상점</span>${resBar()}</div>\n  <div class=\"body\"><div class=\"shopgrid\">",
"  const DL=ensureDeals();const msLeft=new Date(new Date().setHours(24,0,0,0))-Date.now();\n  app.innerHTML=`<div class=\"screen\"><div class=\"topbar\"><button class=\"back\" id=\"bk\">← 로비</button><span class=\"h2\">상점</span>${resBar()}</div>\n  <div class=\"body\"><div class=\"shead\"><b>일일 특가</b><small>새 특가까지 ${Math.floor(msLeft/3600000)}시간 ${Math.floor(msLeft%3600000/60000)}분</small></div>\n  <div class=\"dealgrid\">${DL.items.map((x,i)=>{const v=V(x.id),t=tierOf(x.id);return `<div class=\"deal t${t} ${x.b?'sold':''}\"><div class=\"dart2\">${portrait(x.id)}<span class=\"dn\">×${x.n}</span></div><div class=\"dnm\">${v.name}</div><div class=\"dtier\" style=\"color:${RAR[t].c}\">${RAR[t].n} 카드</div><button class=\"btn sm ${x.b?'sub':''}\" data-deal=\"${i}\" ${x.b||(x.cur==='gold'?save.gold<x.cost:save.gems<x.cost)?'disabled':''}>${x.b?'구매 완료':(x.cur==='gold'?'<span class=\"coin\" style=\"width:12px;height:12px\"></span>':'<span class=\"gem\"></span>')+' '+x.cost}</button></div>`}).join('')}</div>\n  <div class=\"shead\"><b>상자 · 재화</b></div><div class=\"shopgrid\">");
rep("  bind('#bk',showLobby);\n  app.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const it=items.find(x=>x.id===b.dataset.buy);",
"  bind('#bk',showLobby);\n  app.querySelectorAll('[data-deal]').forEach(b=>b.onclick=()=>{const x=DL.items[+b.dataset.deal];if(!x||x.b)return;if(x.cur==='gold'){if(save.gold<x.cost)return;save.gold-=x.cost}else{if(save.gems<x.cost)return;save.gems-=x.cost}x.b=true;save.owned[x.id]=save.owned[x.id]||{lv:1,cards:0};save.owned[x.id].cards+=x.n;persist();sfx('coin');track('deal_buy',{id:x.id});toast(V(x.id).name+' 카드 '+x.n+'장!');showShop()});\n  app.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const it=items.find(x=>x.id===b.dataset.buy);");
// ---------- RULES tabs
const ra=s.indexOf('\nfunction showRules(){');const rb=s.indexOf('\n}\n',ra)+3;
s=s.slice(0,ra+1)+`const RULE_TABS=[
 {n:'전투',p:[['목표','적 지휘관 체력을 0으로 만들면 이겨요. '+MAX_ROUND+'턴이 지나면 체력 비율이 높은 쪽이 이겨요.'],['보드','양쪽 4줄 × 3열. 가운데에 가까운 열이 앞열이에요. 근접은 앞쪽 두 열, 원거리·마법은 뒤쪽 두 열, 지원과 건물은 어디든 놓을 수 있어요.'],['내 턴','덱 8장 중 손에 4장을 들어요. 카드 1장을 놓으면 내 유닛 전원이 공격하고 1장을 새로 뽑아요.'],['라인 막기','유닛은 자기 줄의 적만 때려요. 그 줄에 적이 없으면 적 지휘관을 바로 때려요. 내 줄이 비면 나도 맞아요.'],['합체','같은 영웅 위에 놓으면 합체해서 강해지고 체력이 다 차요 (최대 3단계).'],['진영','성채(보호), 들숲(재생), 잿불(공격). 같은 진영이 2기, 4기 모이면 시너지가 켜져요.'],['건물','공격하지 않지만 줄을 막고 매 턴 효과를 내요. 독과 빙결에 걸리지 않아요.']]},
 {n:'지휘관',p:[['지휘관 스킬','지휘관마다 고유 스킬 3개를 1턴, 3턴, 6턴부터 순서대로 한 번씩 써요. 2번은 지휘관 Lv3, 3번은 Lv6에 열려요.'],['지휘관 일격','스킬을 다 쓰면 매 턴 1개씩 쌓여요. 늦게 쓸수록 1개당 피해가 커서 모아 뒀다 한 번에 써도 돼요.'],['상대 지휘관','상대도 자기 지휘관 스킬과 일격을 써요.'],['원정','전투에 안 쓰는 지휘관을 원정 보내 카드, 골드, 보석을 얻어요. 지휘관마다 특기가 달라요.']]},
 {n:'성장',p:[['레벨','같은 카드를 모으고 골드를 내면 레벨업 (최대 Lv8).'],['진화','같은 버전 카드를 모아 상위 등급 버전으로 바꿔요. 청동 리그부터, 상위 버전을 상자에서 한 번은 얻어야 해요.'],['각성','전설 버전이 Lv5가 되면 전설 스킬이 한 단계 강해지고 금빛으로 빛나요.'],['환생','황금 리그부터, Lv8 영웅을 환생시키면 Lv1로 돌아가는 대신 별이 하나 채워지고 공격 +1, 체력 +2를 영구로 받아요.']]},
 {n:'대전·운영',p:[['아레나','비슷한 트로피의 실제 유저 덱과 붙어요. 상대 덱은 AI가 조종해요 (다른 카드 배틀 게임과 같은 방식). 상대가 없으면 AI 도전자와 붙어요.'],['방어 기록','다른 유저가 내 덱과 싸우면 기록이 남고, 방어에 성공하면 골드를 받아요.'],['계정','설정에서 구글 계정을 연동하면 자동으로 저장되고 다른 기기에서도 이어서 해요.'],['매일','일일 퀘스트, 일일 특가, 요일 이벤트, 오늘의 보스, 출석, 보급 창고.']]}
];
let ruleTab=0;
function showRules(){const T=RULE_TABS[ruleTab];
  const m=modal(\`<div class="ribbon">게임 가이드</div><div class="rtabs">\${RULE_TABS.map((t,i)=>\`<button class="rtab \${i===ruleTab?'on':''}" data-rt="\${i}">\${t.n}</button>\`).join('')}</div>
  <div class="rlist">\${T.p.map(([h,d])=>\`<div class="ritem"><b>\${h}</b><p>\${d}</p></div>\`).join('')}</div><div class="btns"><button class="btn sm" data-close>확인</button></div>\`);
  m.querySelector('.box').classList.add('wide');
  m.querySelectorAll('[data-rt]').forEach(b=>b.onclick=()=>{ruleTab=+b.dataset.rt;sfx('tick');m.remove();showRules()});
}
`+s.slice(rb);
rep("const VERSION='v3.3 베타';","const VERSION='v3.4 베타';");
rep('</style>',`/* v3.4 로비 (장르 공통 하단 탭바) */
.lobby3 .stage3{bottom:170px;height:250px}
.lobby3 .hero2.lead{width:205px;height:225px;margin-left:-102px}
.lobby3 .lside{top:76px}
.lobby3 .sbtn{transform:scale(.88);transform-origin:top center;margin-bottom:-8px}
.chestrow{position:absolute;left:50%;bottom:88px;width:520px;margin-left:-260px;z-index:2}
.chestrow .chests2{height:76px}
.lnav{position:absolute;left:0;right:0;bottom:0;height:80px;z-index:3;display:flex;align-items:flex-end;justify-content:center;gap:12px;padding-bottom:6px;background:linear-gradient(#0e0b1c00,#140f2ae6 30%,#0e0b1cf8);border-top:1px solid #ffd66733}
.nav3{position:relative;width:96px;height:66px;border-radius:14px;border:2px solid #ffd66755;background:linear-gradient(#3b3168f2,#221b42f2);box-shadow:0 3px 0 #0008,inset 0 1px 0 #fff3;color:#fff;font-family:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;padding:0}
.nav3 .ic,.nav3 img.ico{width:30px;height:30px}
.nav3 span{font-size:13px;font-weight:900;text-shadow:0 1px 2px #000}
.nav3 .pt{width:34px;height:34px;border-radius:50%;overflow:hidden;border:2px solid #ffd667}
.nav3 .dot{position:absolute;top:-4px;right:-4px}
.lnav .fightb{width:210px;height:92px;margin:0 6px;transform:translateY(-6px)}
.lobby3 .ver2{bottom:84px}
.mute#bRule{font-weight:900;font-size:15px}
/* 상점 일일 특가 */
.shead{display:flex;align-items:baseline;gap:8px;margin:2px 4px 6px}.shead b{font-size:16px;color:#ffd667}.shead small{font-size:12.5px;opacity:.65}
.dealgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px}
.deal{display:flex;flex-direction:column;align-items:center;gap:3px;background:linear-gradient(#2b2350,#1a1530);border:2.5px solid var(--tc,#666);border-radius:14px;padding:8px}
.deal.t0{--tc:#9aa3b5}.deal.t1{--tc:#4aa8ff}.deal.t2{--tc:#c066ff}.deal.t3{--tc:#ffb84d}
.deal.sold{opacity:.5}
.dart2{position:relative;width:96px;height:96px;border-radius:12px;overflow:hidden}.dart2 .pt{width:100%;height:100%}
.dart2 .dn{position:absolute;right:3px;bottom:3px;background:#000c;color:#ffd667;font-weight:900;font-size:15px;border-radius:8px;padding:0 6px}
.dnm{font-size:14px;font-weight:900}.dtier{font-size:12px;font-weight:800}
/* 게임 가이드 탭 */
.rtabs{display:flex;gap:6px;justify-content:center;margin:4px 0 8px}
.rtab{border:1.5px solid #ffd66766;background:#0006;color:#fff;border-radius:14px;padding:5px 14px;font-family:inherit;font-size:14px;font-weight:800;cursor:pointer}
.rtab.on{background:#ffd667;color:#2b1a00}
.rlist{display:grid;grid-template-columns:1fr 1fr;gap:6px;max-height:240px;overflow:auto;text-align:left}
.ritem{background:#0005;border-radius:10px;padding:7px 10px}.ritem b{color:#ffd667;font-size:14px}.ritem p{margin:2px 0 0;font-size:13px;line-height:1.45;opacity:.92}
</style>`);
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
