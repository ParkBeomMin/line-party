/* ===================== v3.5 시즌 · 부대 · 난투/연습 · 시련의 던전 · 영혼 결속 ===================== */
// ---- 공통
const DAY=864e5,SEASON_EPOCH=Date.UTC(2026,10,15,15),SEASON_LEN=14*DAY;
function seasonNo(){return Math.floor((Date.now()-SEASON_EPOCH)/SEASON_LEN)+1}
function seasonLeft(){return SEASON_EPOCH+seasonNo()*SEASON_LEN-Date.now()}
function weekNo(){return Math.floor((Date.now()-SEASON_EPOCH)/(7*DAY))}
function fmtDH(ms){const d=Math.floor(ms/DAY),h=Math.floor(ms%DAY/36e5);return d>0?d+'일 '+h+'시간':h+'시간 '+Math.floor(ms%36e5/6e4)+'분'}
function heroBases(){return Object.keys(HEROES).filter(b=>!HEROES[b].token)}
function aiDeck(tier,R,fac){R=R||Math.random;const pool=heroBases().filter(b=>HEROES[b].cls!=='building'||R()<.5);const f=fac||FAC_KEYS[Math.floor(R()*3)];const main=pool.filter(b=>HEROES[b].fac===f);const d=[];for(let i=0;i<8;i++){const b=(i<5&&main.length)?main[Math.floor(R()*main.length)]:pool[Math.floor(R()*pool.length)];d.push(toVid(b,tier))}return d}
function lvMap(deck,lv){const o={};deck.forEach(k=>o[k]=Math.max(1,Math.min(MAX_LV,lv)));return o}
function avgLv(){const d=save.deck.map(id=>(save.owned[id]||{lv:1}).lv);return d.reduce((a,b)=>a+b,0)/Math.max(1,d.length)}
function addDust(n){save.dust=(save.dust|0)+n}
function giveCardsRandom(n){const pool=save.deck.filter(id=>save.owned[id]);if(!pool.length)return null;const id=pool[Math.floor(Math.random()*pool.length)];save.owned[id].cards+=n;return id}
// ---- 시즌
const SEASON_REWARD=li=>({gold:100*(li+1),gems:5*li,dust:10*(li+1),chest:li>=5?'gold':li>=2?'silver':'wood'});
function checkSeason(){const cur=seasonNo();if(!save.season){save.season={n:cur,best:leagueIdx(save.trophies)};persist();return}
  if(save.season.n>=cur)return;const best=save.season.best|0,R=SEASON_REWARD(best),before=save.trophies;
  save.gold+=R.gold;save.gems+=R.gems;addDust(R.dust);if(save.trophies>700)save.trophies=700+Math.floor((save.trophies-700)/2);
  const old=save.season.n;save.season={n:cur,best:leagueIdx(save.trophies)};persist();track('season_reward',{season:old,best});
  setTimeout(()=>{const m=modal(`<div class="ribbon">시즌 ${old} 종료!</div><div class="rw" style="line-height:1.8">이번 시즌 최고 리그: <b style="color:${LEAGUES[best].c}">${LEAGUES[best].n}</b><br>${ico('coin','mi')} ${R.gold} · ${ico('gem','mi')} ${R.gems} · <span class="dusti">✦</span> 영혼 가루 ${R.dust}<br>+ ${CHESTS[R.chest].n}<br><small style="opacity:.7">트로피 ${before} → ${save.trophies} · 시즌 ${cur} 시작!</small></div><div class="btns"><button class="btn" id="snGo">상자 열기</button></div>`);m.querySelector('#snGo').onclick=()=>{m.remove();openChestModal(R.chest,showLobby)}},700)}
async function fbTopRank(){try{const r=await fbFetch(FB_BASE+':runQuery',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({structuredQuery:{from:[{collectionId:'decks'}],orderBy:[{field:{fieldPath:'trophies'},direction:'DESCENDING'}],limit:30}})},5000);if(!r.ok)return null;const j=await r.json();return j.filter(x=>x.document).map(x=>{const f=x.document.fields||{};return {uid:x.document.name.split('/').pop(),name:fbDec(f.name),wl:fbDec(f.wl),tr:fbDec(f.trophies)}})}catch(e){return null}}
function showSeason(){checkSeason();const best=save.season.best|0;
  const m=modal(`<div class="ribbon">시즌 ${seasonNo()}</div><div class="rw">남은 기간 <b>${fmtDH(seasonLeft())}</b> · 이번 시즌 최고 <b style="color:${LEAGUES[best].c}">${LEAGUES[best].n}</b></div>
   <div class="sn2"><div class="snrw"><b>시즌 보상 (최고 리그 기준)</b>${LEAGUES.map((L,i)=>{const R=SEASON_REWARD(i);return `<div class="${i===best?'on':''}"><span style="color:${L.c}">${L.n}</span><small>${R.gold}골드 · 보석 ${R.gems} · 가루 ${R.dust} · ${CHESTS[R.chest].n}</small></div>`}).join('')}<small style="opacity:.6">시즌이 끝나면 700 트로피를 넘는 만큼 절반이 줄어요</small></div>
   <div class="snrk"><b>전체 랭킹</b><div id="rkList" class="rklist">불러오는 중...</div></div></div><div class="btns"><button class="btn sm" data-close>닫기</button></div>`);
  m.querySelector('.box').classList.add('wide');
  fbTopRank().then(L=>{const el=m.querySelector('#rkList');if(!el)return;const me=fbStore().uid;if(!L||!L.length){el.innerHTML='<small style="opacity:.6">아직 랭킹이 없어요</small>';return}
    el.innerHTML=L.map((x,i)=>`<div class="${x.uid===me?'me':''}"><span class="rk">${i+1}</span><b>${esc(x.name||'?')}</b><small>${(WARLORDS[x.wl]||{}).n||''}</small><span>${ico('trophy','mi')}${x.tr}</span></div>`).join('')})}
// ---- 부대 여러 개 (지휘관마다 덱 1개, 장르 공통 방식)
function setWarlord(id){save.decks=save.decks||{};if(save.warlord)save.decks[save.warlord]=save.deck.slice();save.warlord=id;const d=save.decks[id];if(d&&d.length===8&&d.every(k=>save.owned[k]))save.deck=d.slice();persist()}
function squadOf(id){save.decks=save.decks||{};return id===save.warlord?save.deck:(save.decks[id]||[])}
// ---- 도전 허브
function showChallenge(){screen='challenge';ensureDaily();ensureDungeon();const D=save.dg,M=DG_MODES[D.mode];const bw=brawlState();
  const cards=[
    {id:'adv',n:'모험',d:`스테이지 ${Math.min(save.cleared+1,STAGES.length)}/${STAGES.length}`,ic:'map',c:'#7fc8ff'},
    {id:'boss',n:'오늘의 보스',d:bossLeft()>0?`남은 도전 ${bossLeft()}`:'내일 다시',ic:'boss',c:'#ff8a7a',dot:bossLeft()>0},
    {id:'brawl',n:'난투',d:`져도 잃는 것 없음 · 보상 ${bw.w}/${BRAWL_MAX}`,ic:'battle',c:'#ffd667',dot:bw.w<BRAWL_MAX},
    {id:'train',n:'연습',d:'내 부대끼리 붙여 보기',ic:'hero',c:'#9dffb9'},
    {id:'dg',n:'시련의 던전',d:`이번 주: ${M.n} · ${fmtDH(weekLeft())} 남음`,ic:'crate',c:'#c77dff',dot:true}
  ];
  app.innerHTML=`<div class="screen"><div class="topbar"><button class="back" id="bk">← 로비</button><span class="h2">도전</span>${resBar()}</div>
  <div class="body"><div class="chgrid">${cards.map(c=>`<button class="chcard" data-ch="${c.id}" style="--cc:${c.c}">${ico(c.ic,'chico')}<b>${c.n}</b><small>${c.d}</small>${c.dot?'<i class="dot"></i>':''}</button>`).join('')}</div></div></div>`;
  bind('#bk',showLobby);
  app.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{sfx('tick');const k=b.dataset.ch;if(k==='adv')showStages();else if(k==='boss')startDaily();else if(k==='brawl')startBrawl();else if(k==='train')showTraining();else showDungeon()})}
// ---- 난투
const BRAWL_MAX=5;
function brawlState(){const td=new Date().toDateString();if(!save.brawl||save.brawl.d!==td)save.brawl={d:td,w:0};return save.brawl}
async function startBrawl(){ensureDeck();const li=leagueIdx(save.trophies);const W=WL();
  const mm=document.createElement('div');mm.className='modal vsm';mm.innerHTML=`<div class="vsbox"><div class="vside me"><img src="assets/k_${W.art}.webp?v=${ASSET_V}"><b>${esc(myNick())}</b><small>난투 · 져도 트로피 그대로</small></div><div class="vsx">VS</div><div class="vside en searching"><div class="vsq">?</div><b>상대 찾는 중...</b></div><div class="vstitle">난투</div></div>`;app.appendChild(mm);
  const opp=await findOpponentT(3000);let c;const en=mm.querySelector('.vside.en');en.classList.remove('searching');
  if(opp){const OW=WARLORDS[opp.wl];const elv={},erb={},esb={};opp.deck.forEach(k=>{const raw=(opp.lvs[k]|0)||1;elv[k]=raw%10||1;erb[k]=Math.floor(raw/10)%10;esb[k]=Math.floor(raw/100)});
    en.innerHTML=`<img src="assets/k_${OW.art}.webp?v=${ASSET_V}"><b>${esc(opp.name)}</b><small><span class="ubadge">유저 덱</span> ${OW.n}</small>`;
    c={mode:'brawl',online:null,eName:opp.name,eLook:'art:'+OW.art,eWl:opp.wl,eWlLv:opp.wlLv|0||1,eHp:OW.hp+((opp.wlLv|0||1)-1)+leagueIdx(opp.trophies||0)*2,eDeck:opp.deck.slice(),eLvs:elv,eRbs:erb,eSbs:esb,noise:2,pHp:wlHp()+li*2}}
  else{const d=aiDeck(Math.min(3,Math.floor(li/2)));en.innerHTML=`<img src="assets/k_c_rival2.webp?v=${ASSET_V}"><b>난투 도전자</b><small>AI</small>`;c={mode:'brawl',eName:'난투 도전자',eLook:'art:c_rival2',eHp:20+li*2,eDeck:d,eLvs:lvMap(d,Math.round(avgLv())),noise:3,pHp:wlHp()+li*2}}
  mm.querySelector('.vstitle').textContent='난투 상대 발견!';sfx('whoosh');setTimeout(()=>{mm.remove();startBattle(c)},1500)}
// ---- 연습
function showTraining(){const ids=Object.keys(WARLORDS).filter(k=>wlUnlocked(k)&&squadOf(k).length===8);
  const m=modal(`<div class="ribbon">연습</div><div class="rw">내 부대와 붙일 상대 부대를 고르세요. 보상과 트로피 변화는 없어요.</div><div class="trlist">${ids.map(k=>{const W=WARLORDS[k];return `<button class="trsq" data-tr="${k}"><img src="assets/k_${W.art}.webp?v=${ASSET_V}"><b>${W.n}</b><small>${k===save.warlord?'지금 부대 (거울전)':'부대'}</small></button>`}).join('')}</div><div class="btns"><button class="btn sub sm" data-close>닫기</button></div>`);
  m.querySelectorAll('[data-tr]').forEach(b=>b.onclick=()=>{const k=b.dataset.tr,W=WARLORDS[k];const d=squadOf(k).slice();const lv={},rb={},sb={};d.forEach(id=>{const o=save.owned[id]||{lv:1};lv[id]=o.lv;rb[id]=o.rb|0;sb[id]=sbOf(baseOf(id))});m.remove();
    startBattle({mode:'train',eName:W.n+' 부대',eLook:'art:'+W.art,eWl:k,eWlLv:wlLv(k),eHp:wlHp(k),eDeck:d,eLvs:lv,eRbs:rb,eSbs:sb,noise:2,pHp:wlHp()})})}
// ---- 시련의 던전 (주마다 바뀜)
const DG_MODES={tower:{n:'어둠의 탑',d:'층을 하나씩 올라가요. 높이 오를수록 적이 강해지고 보상이 커져요.'},raid:{n:'거신 레이드',d:'체력이 아주 많은 거신에게 하루 3번 도전해 피해를 누적해요. 쓰러뜨리면 큰 보상!'},pit:{n:'핏빛 구덩이',d:'지휘관 체력이 이어지는 연전이에요. 몇 연승까지 갈 수 있을까요? 하루 3판.'}};
function weekLeft(){return SEASON_EPOCH+(weekNo()+1)*7*DAY-Date.now()}
function ensureDungeon(){const wk=weekNo();if(!save.dg||save.dg.wk!==wk){save.dg={wk,mode:['tower','raid','pit'][((wk%3)+3)%3],floor:1,raidLv:1,raidHp:0,pitBest:0,run:null};persist()}const td=new Date().toDateString();if(save.dg.day!==td){save.dg.day=td;save.dg.tries=3;persist()}return save.dg}
function raidMax(lv){return 90+lv*40}
function showDungeon(){const D=ensureDungeon(),M=DG_MODES[D.mode];if(D.mode==='raid'&&!D.raidHp)D.raidHp=raidMax(D.raidLv);
  let body='';
  if(D.mode==='tower')body=`<div class="dgbig">${D.floor}층</div><div class="rw">다음 보상: 골드 ${30+D.floor*6} · 가루 ${3+Math.floor(D.floor/3)}${D.floor%5===0?' · 보석 5':''}</div><div class="btns"><button class="btn" id="dgGo">${D.floor}층 도전</button></div>`;
  if(D.mode==='raid')body=`<div class="dgboss"><img src="assets/k_c_boss.webp?v=${ASSET_V}"><div class="bar q" style="height:14px;width:260px"><i style="width:${D.raidHp/raidMax(D.raidLv)*100}%;background:linear-gradient(#ff7b7b,#c22)"></i></div><b>거신 Lv${D.raidLv} · ${D.raidHp}/${raidMax(D.raidLv)}</b></div><div class="rw">오늘 남은 도전 ${D.tries}/3 · 준 피해 1당 골드 4, 5당 가루 1</div><div class="btns"><button class="btn" id="dgGo" ${D.tries>0?'':'disabled'}>거신에게 도전</button></div>`;
  if(D.mode==='pit')body=`<div class="dgbig">${D.run?D.run.w+'연승 중':'최고 '+D.pitBest+'연승'}</div><div class="rw">${D.run?`지휘관 체력 ${D.run.hp} 남음 · 이길수록 상대가 강해져요`:`오늘 남은 도전 ${D.tries}/3 · 1승마다 골드 25, 가루 2`}</div><div class="btns"><button class="btn" id="dgGo" ${D.run||D.tries>0?'':'disabled'}>${D.run?'다음 상대':'구덩이 입장'}</button>${D.run?'<button class="btn sub" id="dgStop">여기서 그만</button>':''}</div>`;
  app.innerHTML=`<div class="screen"><div class="topbar"><button class="back" id="bk">← 도전</button><span class="h2">시련의 던전</span>${resBar()}</div>
  <div class="body"><div class="dgwrap"><div class="dgtabs">${Object.entries(DG_MODES).map(([k,x])=>`<span class="${k===D.mode?'on':''}">${x.n}</span>`).join('')}<small>매주 바뀌어요 · ${fmtDH(weekLeft())} 남음</small></div>
  <div class="dgcard"><h3>${M.n}</h3><p>${M.d}</p>${body}</div></div></div></div>`;
  bind('#bk',showChallenge);bind('#dgGo',startDungeon);bind('#dgStop',()=>{const w=D.run.w;D.pitBest=Math.max(D.pitBest,w);D.run=null;persist();toast(w+'연승으로 마쳤어요');showDungeon()})}
function startDungeon(){ensureDeck();const D=ensureDungeon();const li=leagueIdx(save.trophies);
  if(D.mode==='tower'){const f=D.floor;const d=aiDeck(Math.min(3,Math.floor(f/7)),mulberry(D.wk*100+f));startBattle({mode:'tower',eName:'어둠의 탑 '+f+'층',eLook:['goblin','beast','knightc','flame','ice','storm','grave','dragonl'][f%8],eHp:Math.round(14+f*1.6),eDeck:d,eLvs:lvMap(d,1+Math.floor(f/3)),noise:Math.max(1,10-f*.4),pHp:wlHp()})}
  if(D.mode==='raid'){if(D.tries<=0)return;D.tries--;persist();const lv=D.raidLv;const d=aiDeck(Math.min(3,1+Math.floor(lv/2)),mulberry(D.wk*7+lv),'ember');startBattle({mode:'raid',eName:'거신 Lv'+lv,eLook:'boss',bossSig:'boss',eHp:D.raidHp,eHpMax:raidMax(lv),eDeck:d,eLvs:lvMap(d,Math.round(avgLv())+lv),noise:2,pHp:wlHp()+li*2,raidStart:D.raidHp})}
  if(D.mode==='pit'){if(!D.run){if(D.tries<=0)return;D.tries--;D.run={w:0,hp:wlHp()+li*2};persist()}const w=D.run.w;const d=aiDeck(Math.min(3,Math.floor((w+li)/3)));startBattle({mode:'pit',eName:'구덩이 '+(w+1)+'번째 상대',eLook:['beast','goblin','grave','storm','flame'][w%5],eHp:16+w*3,eDeck:d,eLvs:lvMap(d,Math.round(avgLv())+Math.floor(w/2)),noise:Math.max(1,8-w),pHp:D.run.hp,pHpMax:wlHp()+li*2})}}
const SPECIAL_MODES=['brawl','train','tower','raid','pit'];
function specialEnd(win){const D=save.dg;let gold=0,gems=0,dust=0,txt='';
  if(cfg.mode==='train')txt='<div style="font-size:13px;opacity:.75">연습이라 보상과 트로피 변화가 없어요</div>';
  if(cfg.mode==='brawl'){const b=brawlState();if(win&&b.w<BRAWL_MAX){b.w++;gold=30;dust=5;const id=giveCardsRandom(3);txt=`<div style="font-size:13px">난투 보상 ${b.w}/${BRAWL_MAX}${id?' · '+V(id).name+' 카드 3장':''}</div>`}else if(win)txt='<div style="font-size:13px;opacity:.75">오늘 난투 보상을 다 받았어요</div>';else txt='<div style="font-size:13px;opacity:.75">난투는 져도 잃는 게 없어요</div>'}
  if(cfg.mode==='tower'){if(win){const f=D.floor;gold=30+f*6;dust=3+Math.floor(f/3);if(f%5===0)gems=5;D.floor++;txt=`<div style="font-size:14px;color:#ffd667">${f}층 돌파! 다음은 ${D.floor}층</div>`}}
  if(cfg.mode==='raid'){const dmg=Math.max(0,cfg.raidStart-st.cmd.e.hp);D.raidHp=Math.max(0,D.raidHp-dmg);gold=dmg*4;dust=Math.floor(dmg/5);txt=`<div style="font-size:14px">거신에게 <b style="color:#ff8a8a">${dmg}</b> 피해 · 남은 체력 ${D.raidHp}</div>`;if(D.raidHp<=0){gems=20;dust+=30;txt+=`<div style="font-size:15px;font-weight:900;color:#ffd667">거신 처치! 보석 20 · 가루 +30 · 다음 거신 Lv${D.raidLv+1}</div>`;D.raidLv++;D.raidHp=raidMax(D.raidLv)}}
  if(cfg.mode==='pit'){if(win&&D.run){D.run.w++;D.run.hp=Math.min(cfg.pHpMax||st.cmd.p.max,st.cmd.p.hp+3);gold=25;dust=2;D.pitBest=Math.max(D.pitBest,D.run.w);txt=`<div style="font-size:14px;color:#ffd667">${D.run.w}연승! 지휘관 체력 ${D.run.hp} (+3 회복)</div>`}else if(D.run){txt=`<div style="font-size:14px">${D.run.w}연승으로 끝났어요 · 이번 주 최고 ${D.pitBest}연승</div>`;D.run=null}}
  persist();return {gold,gems,dust,txt}}
function specialAgain(){if(cfg.mode==='brawl')return startBrawl();if(cfg.mode==='train')return showTraining();return showDungeon()}
// ---- 영혼 결속
const SB_MAX=4,SB_LEAGUE=2,SB_DUST=[15,30,50,80];
function sbOf(b){return (save.sb&&save.sb[b])|0}
function sbPartners(b,k){const P=heroBases().filter(x=>x!==b&&HEROES[x].cls!=='building'&&heroLeague(x)<=Math.max(2,heroLeague(b)));let h=0;for(const ch of b)h=(h*31+ch.charCodeAt(0))>>>0;const a=P[(h+k*7)%P.length],c=P[(h+k*13+3)%P.length];return a===c?[a,P[(h+k*13+4)%P.length]]:[a,c]}
function bestLv(b){let m=0;Object.keys(save.owned).forEach(id=>{if(baseOf(id)===b)m=Math.max(m,save.owned[id].lv)});return m}
function sbReq(b){const k=sbOf(b)+1;if(k>SB_MAX)return null;return {k,lv:k+1,parts:sbPartners(b,k),dust:SB_DUST[k-1],gold:200*k}}
function sbHTML(id){const b=baseOf(id);if(HEROES[b].token)return '';const n=sbOf(b),R=sbReq(b);
  const gems=Array.from({length:SB_MAX},(_,i)=>`<i class="${i<n?'on':''}">◆</i>`).join('');
  if(!R)return `<div class="sbbox"><b>영혼 결속</b> <span class="sbg">${gems}</span> <small>최대 결속 완료</small></div>`;
  const ok=R.parts.every(p=>bestLv(p)>=R.lv),lockL=save.bestLeague<SB_LEAGUE;
  return `<div class="sbbox"><b>영혼 결속</b> <span class="sbg">${gems}</span> <small>${n}/${SB_MAX} · 결속할 때마다 체력 +2${R.k%2===0?', 공격 +1':''} (모든 버전)</small>
   <div class="sbreq">${R.parts.map(p=>{const have=bestLv(p);return `<div class="${have>=R.lv?'ok':''}"><div class="sbp">${portrait(vid(p,HEROES[p].rar))}</div><small>${HEROES[p].name} Lv${R.lv}${have>=R.lv?' ✓':' ('+(have||'-')+')'}</small></div>`}).join('')}
   <button class="btn sm ${ok&&!lockL?'grn':'sub'}" id="dSb" ${ok&&!lockL&&(save.dust|0)>=R.dust&&save.gold>=R.gold?'':'disabled'}>결속 · <span class="dusti">✦</span>${R.dust} · <span class="coin" style="width:10px;height:10px"></span>${R.gold}</button></div>
   ${lockL?`<small style="opacity:.6">${LEAGUES[SB_LEAGUE].n} 리그부터 열려요</small>`:''}</div>`}
function doSoulbind(id){const b=baseOf(id),R=sbReq(b);if(!R||save.bestLeague<SB_LEAGUE)return;if(!R.parts.every(p=>bestLv(p)>=R.lv))return toast('조건 영웅의 레벨이 부족해요');if((save.dust|0)<R.dust||save.gold<R.gold)return toast('영혼 가루나 골드가 부족해요');
  save.dust-=R.dust;save.gold-=R.gold;save.sb=save.sb||{};save.sb[b]=R.k;persist();sfx('win');track('soulbind',{b,k:R.k});toast(HEROES[b].name+' 영혼 결속 '+R.k+'단계!');document.querySelectorAll('.modal').forEach(x=>x.remove());heroDetail(id)}
function playerSbs(){const o={};Object.keys(save.owned).forEach(id=>o[id]=sbOf(baseOf(id)));return o}
