function ico(n,cls){return `<img class="${cls||'ico'}" src="assets/i_${n}.webp?v=${ASSET_V}" alt="" draggable="false">`}
function questDot(){ensureDaily();return save.quests.list.some(q=>!q.claimed&&q.prog>=QUEST_POOL.find(x=>x.id===q.id).goal)||(!save.quests.bonus&&save.quests.list.every(q=>q.claimed))}
function showQuests(){
  ensureDaily();const mul=ev('quest2')?2:1;const allDone=save.quests.list.every(q=>q.claimed);
  const m=modal(`<div class="ribbon">일일 퀘스트</div><div style="font-size:11px;opacity:.65;margin-top:-4px">자정에 새 퀘스트로 바뀌어요${mul>1?' · 오늘은 보상 2배!':''}</div>
  <div class="qlist">${save.quests.list.map((q,i)=>{const Q=QUEST_POOL.find(x=>x.id===q.id);const done=q.prog>=Q.goal;
    return `<div class="qrow">${ico('quest','qi')}<div class="qt"><b>${Q.n}</b><div class="bar q"><i style="width:${q.prog/Q.goal*100}%"></i><span>${q.prog} / ${Q.goal}</span></div></div>
    <div class="qr">${ico('coin','mi')}${Q.gold*mul} ${ico('gem','mi')}${Q.gems*mul}</div>
    ${q.claimed?'<span class="done">완료</span>':`<button class="btn sm grn" data-q="${i}" ${done?'':'disabled'}>받기</button>`}</div>`}).join('')}
    <div class="qrow bonus">${chestSVG('silver')}<div class="qt"><b>3개 모두 완료 보너스</b><div style="font-size:11px;opacity:.7">은 상자 1개</div></div>${save.quests.bonus?'<span class="done">완료</span>':`<button class="btn sm grn" id="qBonus" ${allDone?'':'disabled'}>받기</button>`}</div></div>
  <div class="btns"><button class="btn sub sm" data-close>닫기</button></div>`,showLobby);
  m.querySelector('.box').classList.add('wide');
  m.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const q=save.quests.list[+b.dataset.q];const Q=QUEST_POOL.find(x=>x.id===q.id);q.claimed=true;save.gold+=Q.gold*mul;save.gems+=Q.gems*mul;persist();sfx('coin');m.remove();showQuests()});
  const qb=m.querySelector('#qBonus');if(qb)qb.onclick=()=>{if(!addChest('silver'))return toast('상자 칸이 가득 찼어요');save.quests.bonus=true;persist();sfx('merge');m.remove();showQuests()};
}
function showEventInfo(){
  const E=todayEvent();const days=['일','월','화','수','목','금','토'];
  modal(`<div class="ribbon pink">요일 이벤트</div>
  <div class="evlist">${EVENTS.map(e=>`<div class="evrow ${E&&E.id===e.id?'on':''}"><b>${e.days.map(d=>days[d]).join('·')}</b><span>${e.n}</span><small>${e.d}</small></div>`).join('')}</div>
  <div style="font-size:11px;opacity:.7">${E?`오늘은 <b style="color:#ff8ab0">${E.n}</b> · 자정까지 ${fmtT((new Date().setHours(24,0,0,0)-Date.now())/1000)}`:''}</div>
  <div class="btns"><button class="btn sub sm" data-close>닫기</button></div>`);
}
function showLobby(){
  screen='lobby';ensureDaily();tickChests();
  const li=leagueIdx(save.trophies),L=LEAGUES[li],N=LEAGUES[li+1];
  const prog=N?(save.trophies-L.t)/(N.t-L.t):1;
  const E=todayEvent();
  const lead=save.deck[0],side1=save.deck[1],side2=save.deck[2];
  app.innerHTML=`<div class="screen lobby2">
    <div class="ltop">
      <div class="prof"><div class="ava">${cmdPortrait('player')}</div><div class="pinfo"><div class="pname">지휘관</div>
        <div class="lg"><span class="lgb" style="--lc:${L.c}">${li+1}</span><div class="lbar2"><div class="lbn">${L.n} 리그 ${ico('trophy','mi')}${save.trophies}</div><div class="bar"><i style="width:${prog*100}%"></i></div></div></div></div></div>
      <div class="logo2">라인 파티</div>
      <div class="cur"><span class="cpill">${ico('coin','ci2')}<b>${save.gold}</b><button class="plus" data-shop>+</button></span><span class="cpill">${ico('gem','ci2')}<b>${save.gems}</b><button class="plus" data-shop>+</button></span></div>
    </div>
    <div class="lside left2">
      <button class="sbtn" id="bQuest">${ico('quest')}<span>퀘스트</span>${questDot()?'<i class="dot"></i>':''}</button>
      <button class="sbtn" id="bEvent">${ico('gift')}<span>${E?E.n:'이벤트'}</span>${E?'<i class="dot pink"></i>':''}</button>
      <button class="sbtn" id="bRule">${ico('map')}<span>규칙</span></button>
    </div>
    <div class="lside right2">
      <button class="sbtn" id="bIdle">${ico('crate')}<span id="idleAmt">${idleAmount()}</span><small>보급 창고</small></button>
      <button class="sbtn" id="bShop">${ico('shop')}<span>상점</span>${!save.shop.free?'<i class="dot"></i>':''}</button>
      <button class="sbtn" id="bBoss">${ico('boss')}<span>오늘의 보스</span>${bossLeft()>0?'<i class="dot"></i>':''}</button>
    </div>
    <div class="stage3">
      ${side1?`<div class="hero2 s1"><img src="assets/b_${side1}.webp?v=${ASSET_V}"></div>`:''}
      ${side2?`<div class="hero2 s2"><img src="assets/b_${side2}.webp?v=${ASSET_V}"></div>`:''}
      ${lead?`<div class="hero2 lead t${tierOf(lead)}"><img src="assets/b_${lead}.webp?v=${ASSET_V}"><div class="hplate" style="--tc:${RAR[tierOf(lead)].c}">${facIcon(V(lead).fac,'ci')}${V(lead).name}<small>Lv${save.owned[lead]?save.owned[lead].lv:1}</small></div></div>`:''}
    </div>
    <div class="lbot">
      <button class="navb" id="bHero">${ico('hero')}<span>영웅</span>${anyUpgrade()?'<i class="dot"></i>':''}</button>
      <div class="chests2" id="chests">${chestSlotsHTML()}</div>
      <button class="navb" id="bAdv">${ico('map')}<span>모험 ${Math.min(save.cleared+1,STAGES.length)}/${STAGES.length}</span></button>
      <button class="fightb" id="bFight">${ico('battle','fi')}<span>전투</span><small>${L.n} 리그 아레나</small></button>
    </div>
    <div class="ver2">${VERSION} · ${save.stats.w}승 ${save.stats.l}패</div>
  </div>`;
  bind('#bFight',startArena);bind('#bAdv',showStages);bind('#bBoss',startDaily);bind('#bHero',showHeroes);bind('#bShop',showShop);bind('#bRule',showRules);bind('#bQuest',showQuests);bind('#bEvent',showEventInfo);
  app.querySelectorAll('[data-shop]').forEach(b=>b.onclick=()=>{sfx('tick');showShop()});
  bind('#bIdle',()=>{const a=idleAmount();if(a<1)return toast(`분당 ${idleRate().toFixed(1)}골드씩 쌓여요 (최대 8시간)`);save.gold+=a;save.idle.last=Date.now();persist();sfx('coin');toast(`보급 ${a}골드를 받았어요`);showLobby()});
  bindChests();
  clearInterval(lobbyTimer);
  lobbyTimer=setInterval(()=>{if(screen!=='lobby'){clearInterval(lobbyTimer);return}
    tickChests();const c=document.getElementById('chests');if(c){c.innerHTML=chestSlotsHTML();bindChests()}
    const ia=document.getElementById('idleAmt');if(ia)ia.textContent=idleAmount()},1000);
}
