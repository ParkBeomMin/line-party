let wlView=null;
function showWarlords(){
  screen='warlords';const ids=Object.keys(WARLORDS);if(!wlView||!WARLORDS[wlView])wlView=save.warlord||'asten';
  const id=wlView,W=WARLORDS[id],un=wlUnlocked(id),cur=save.warlord===id,lv=wlLv(id);
  const sk=wskList(id).map((S,i)=>{const lock=lv<WSK_LV[i];return `<div class="wsk2 ${lock?'off':''}"><span class="wsi">${i+1}</span><div><b>${S.n}</b> <small>${WSK_TURN[i]}턴부터${lock?' · 🔒 Lv'+WSK_LV[i]:''}</small><p>${S.d}</p></div></div>`}).join('');
  const btn=cur?'<span class="wcur">사용 중</span>':(un&&expOf(id))?'<span class="wlk">원정 중</span>':un?`<button class="btn grn" data-pick="${id}">이 지휘관으로 출전</button>`:W.unlock.t==='gems'?`<button class="btn" data-buy="${id}" ${save.gems<W.unlock.v?'disabled':''}>${ico('gem','mi')} ${W.unlock.v} 영입</button>`:`<span class="wlk">🔒 ${W.unlock.d}</span>`;
  app.innerHTML=`<div class="screen wl2" style="--fc:${FAC[W.fac].c}"><div class="topbar"><button class="back" id="bk">← 로비</button><span class="h2">지휘관</span>${resBar()}</div>
  <div class="wl2main">
    <div class="wl2art ${un?'':'lock'}"><div class="wl2glow"></div><img src="assets/k_${W.art}.webp?v=${ASSET_V}" alt=""></div>
    <div class="wl2info">
      <div class="wl2name">${W.n} <span class="wl2fac">${facIcon(W.fac,'ci')}${FAC[W.fac].n}</span></div>
      <div class="wl2stat"><span class="hrt">♥</span> 체력 <b>${wlHp(id)}</b> <span class="wl2lv">Lv ${lv}/${WL_MAX}</span>${un&&lv<WL_MAX?`<div class="bar q wl2xp"><i style="width:${wlXp(id)/wlNeed(lv)*100}%"></i></div>`:''}</div>
      <div class="wl2pas"><b>패시브</b> ${W.pas}</div>
      <div class="wl2sk">${sk}<div class="wsk2 strk"><span class="wsi">⚔</span><div><b>지휘관 일격</b> <small>스킬을 다 쓰면</small><p>매 턴 1개씩 쌓이고, 늦게 쓸수록 1개당 피해가 커져요</p></div></div></div>
      <div class="wl2btn">${btn}</div>
    </div>
  </div>
  <div class="wl2list">${ids.map(k=>{const K=WARLORDS[k],u2=wlUnlocked(k);return `<button class="wl2th ${k===id?'on':''} ${u2?'':'lock'} ${save.warlord===k?'cur':''}" data-view="${k}" style="--fc:${FAC[K.fac].c}"><img src="assets/k_${K.art}.webp?v=${ASSET_V}" alt=""><span>${K.n}</span>${save.warlord===k?'<i>출전</i>':u2?`<em>Lv${wlLv(k)}</em>`:'<em>🔒</em>'}</button>`}).join('')}</div>
  </div>`;
  bind('#bk',showLobby);
  app.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{sfx('tick');wlView=b.dataset.view;showWarlords()});
  app.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{sfx('merge');save.warlord=b.dataset.pick;persist();track('warlord_pick',{id:save.warlord});toast(WARLORDS[save.warlord].n+' 출전!');showWarlords()});
  app.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const k=b.dataset.buy,K=WARLORDS[k];if(save.gems<K.unlock.v)return;save.gems-=K.unlock.v;save.wl=save.wl||{};save.wl[k]=true;save.warlord=k;persist();sfx('win');toast(K.n+' 영입!');showWarlords()});
}
function showHeroes(){
  screen='heroes';ensureDeck();
  const ub=unlockedBases();const W=WARLORDS[save.warlord]||WARLORDS.asten;
  const fOk=b=>(heroFilter==='all'||HEROES[b].fac===heroFilter)&&(heroCls==='all'||HEROES[b].cls===heroCls);
  const own=[],unk=[];
  Object.keys(HEROES).filter(b=>!HEROES[b].token&&fOk(b)).forEach(b=>{
    versionsOf(b).filter(id=>heroTier==='all'||tierOf(id)===+heroTier).forEach(id=>{if(save.owned[id])own.push(id);else if(!heroOwned&&ub.includes(b))unk.push(id)});
    if(!heroOwned&&!ub.includes(b))unk.push('L:'+b);
  });
  own.sort((a,b)=>(save.deck.includes(b)?1:0)-(save.deck.includes(a)?1:0)||tierOf(b)-tierOf(a)||save.owned[b].lv-save.owned[a].lv);
  const card=id=>{const v=V(id),o=save.owned[id],t=tierOf(id);const inD=save.deck.filter(x=>x===id).length;const max=o.lv>=MAX_LV;const need=max?1:lvNeed(id);const up=canLevel(id),ev=evoInfo(id).ok;
    return `<div class="hc2 t${t} ${inD?'indeck':''}" data-id="${id}"><div class="hc2art">${portrait(id)}</div>${facIcon(v.fac,'hc2fac')}<span class="hc2lv">${o.lv}</span>${isAwake(id,o.lv,o.rb)?'<span class="hc2aw">각성</span>':''}${inD?`<span class="hc2dk">덱${inD>1?'×'+inD:''}</span>`:''}${up||ev?`<span class="hc2up">${ev?'진화':'강화'}</span>`:''}
      <div class="hc2nm">${v.name}</div><div class="hc2rb">${rbStars(id,o.rb)}</div><div class="hc2bar ${up?'ok':''}"><i style="width:${max?100:Math.min(100,o.cards/need*100)}%"></i><b>${max?'MAX':o.cards+'/'+need}</b></div></div>`};
  const unkCard=x=>{if(x.startsWith('L:')){const b=x.slice(2);const L=LEAGUES.find(L=>L.un.includes(b));return `<div class="hc2 lock"><div class="hc2art" style="filter:brightness(0) opacity(.6)">${portrait(vid(b,HEROES[b].rar))}</div><div class="hc2nm">???</div><div class="hc2sub">${L?L.n+' 리그':''}</div></div>`}
    const t=tierOf(x);return `<div class="hc2 unk t${t}" data-id="${x}"><div class="hc2art" style="filter:brightness(.18) saturate(0)">${portrait(x)}</div><div class="hc2nm" style="color:${RAR[t].c}">${RAR[t].n}</div><div class="hc2sub">미발견</div></div>`};
  const fc=f=>save.deck.filter(id=>V(id).fac===f).length;
  app.innerHTML=`<div class="screen hs2"><div class="topbar"><button class="back" id="bk">← 로비</button><span class="h2">부대</span>${resBar()}</div>
  <div class="hs2top">
    <button class="hs2wl" id="hWl" style="--fc:${FAC[W.fac].c}"><img src="assets/k_${W.art}.webp?v=${ASSET_V}" alt=""><b>${W.n}</b><small>Lv${wlLv()} · 지휘관</small></button>
    <div class="hs2deck">${Array.from({length:8},(_,i)=>{const id=save.deck[i];if(!id)return '<div class="hs2slot empty">+</div>';const o=save.owned[id]||{lv:1};return `<div class="hs2slot t${tierOf(id)}" data-id="${id}">${portrait(id)}<span>${o.lv}</span></div>`}).join('')}</div>
    <div class="hs2side"><div class="hs2syn">${FAC_KEYS.map(f=>`<span style="color:${FAC[f].c}">${facIcon(f,'ci')}${fc(f)}</span>`).join('')}</div><button class="btn sm" data-auto="">추천 덱</button></div>
  </div>
  <div class="hs2filter">${['all',...FAC_KEYS].map(f=>`<button class="fchip ${heroFilter===f?'on':''}" data-f="${f}" ${f!=='all'?`style="--fc:${FAC[f].c}"`:''}>${f==='all'?'전체':facIcon(f,'ci')}</button>`).join('')}<i class="fsep"></i>${['all',0,1,2,3].map(t=>`<button class="fchip ${String(heroTier)===String(t)?'on':''}" data-tier="${t}" ${t!=='all'?`style="--fc:${RAR[t].c};color:${RAR[t].c}"`:''}>${t==='all'?'등급':RAR[t].n}</button>`).join('')}<i class="fsep"></i>${['all','melee','ranged','magic','support','building'].map(c=>`<button class="fchip ${heroCls===c?'on':''}" data-cls="${c}">${c==='all'?'유형':CLS[c].n}</button>`).join('')}<button class="fchip wide ${heroOwned?'':'on'}" id="fOwn">${heroOwned?'미발견도 보기':'보유만 보기'}</button></div>
  <div class="hs2grid">${own.map(card).join('')}${unk.map(unkCard).join('')||''}${!own.length&&!unk.length?'<div class="hs2none">조건에 맞는 영웅이 없어요</div>':''}</div>
  </div>`;
  if(save.bestLeague>=EVO_LEAGUE)tutTip('evo','<b>진화</b>같은 버전 카드를 모아 상위 등급 카드로 바꿀 수 있어요. 영웅을 눌러 진화 버튼을 확인하세요.');
  bind('#bk',showLobby);bind('#hWl',()=>{wlView=save.warlord;showWarlords()});
  app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{sfx('tick');heroFilter=b.dataset.f;showHeroes()});
  app.querySelectorAll('[data-tier]').forEach(b=>b.onclick=()=>{sfx('tick');heroTier=b.dataset.tier;showHeroes()});
  app.querySelectorAll('[data-cls]').forEach(b=>b.onclick=()=>{sfx('tick');heroCls=b.dataset.cls;showHeroes()});
  bind('#fOwn',()=>{heroOwned=!heroOwned;showHeroes()});
  app.querySelectorAll('[data-auto]').forEach(b=>b.onclick=()=>{const d=autoDeck(null);save.deck=d;persist();sfx('merge');toast('덱을 자동으로 짰어요');showHeroes()});
  app.querySelectorAll('[data-id]').forEach(h=>h.onclick=()=>{sfx('tick');heroDetail(h.dataset.id)});
}
