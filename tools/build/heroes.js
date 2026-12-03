function showHeroes(){
  screen='heroes';ensureDeck();
  const ub=unlockedBases();
  const bases=Object.keys(HEROES).filter(b=>!HEROES[b].token).sort((a,b)=>(ub.includes(b)?0:1)-(ub.includes(a)?0:1)||HEROES[a].rar-HEROES[b].rar);
  let cards='';
  bases.forEach(b=>{
    if(!ub.includes(b)){const L=LEAGUES.find(L=>L.un.includes(b));cards+=`<div class="hcard locked"><div class="art" style="filter:brightness(0)">${portrait(vid(b,HEROES[b].rar))}</div><div class="inf"><div class="nm">???</div><div style="font-size:10px">${L?L.n+' 리그 도달 시 합류':''}</div></div></div>`;return}
    versionsOf(b).forEach(id=>{
      const v=V(id),o=save.owned[id],t=tierOf(id);
      if(!o){cards+=`<div class="hcard unk t${t}" data-id="${id}"><div class="art" style="filter:brightness(.15) saturate(0)">${portrait(id)}</div><div class="inf"><div class="nm" style="color:${RAR[t].c}">${RAR[t].n}</div><div style="font-size:10px;opacity:.7">미발견 · 상자에서 획득</div></div></div>`;return}
      const inD=save.deck.filter(x=>x===id).length;const max=o.lv>=MAX_LV;const need=max?1:lvNeed(id);
      const up=canLevel(id),ev=evoInfo(id).ok;
      cards+=`<div class="hcard t${t} ${inD?'indeck':''}" data-id="${id}"><div class="art">${portrait(id)}<span class="lvb">Lv${o.lv}</span>${inD?`<span class="dk">덱${inD>1?' x'+inD:''}</span>`:''}${up||ev?`<span class="upd">${ev?'진화':'강화'}</span>`:''}</div>
      <div class="inf"><div class="nm">${v.name}</div><div class="tn" style="color:${RAR[t].c}">${RAR[t].n} · ${CLS[v.cls].n}</div>
      <div class="cb ${up?'ok':''}"><i style="width:${max?100:Math.min(100,o.cards/need*100)}%"></i><b>${max?'최대 · '+o.cards:o.cards+' / '+need}</b></div></div></div>`;
    });
  });
  app.innerHTML=`<div class="screen"><div class="topbar"><button class="back" id="bk">← 로비</button><span class="h2">영웅 · 덱</span>${resBar()}</div>
  <div class="body">
    <div class="deckrow"><span style="font-size:12px;font-weight:800;margin-right:4px">덱 ${save.deck.length}/8</span>${Array.from({length:8},(_,i)=>{const id=save.deck[i];return `<div class="ds ${id?'t'+tierOf(id):''}" ${id?`data-id="${id}"`:''}>${id?portrait(id):''}</div>`}).join('')}
    <span style="font-size:11px;opacity:.65;margin-left:6px">영웅을 누르면 강화, 진화, 덱 편성을 할 수 있어요.<br>${save.bestLeague>=EVO_LEAGUE?'진화: 같은 영웅 카드를 모아 상위 등급 카드로 바꿔요.':'진화는 '+LEAGUES[EVO_LEAGUE].n+' 리그부터 열려요.'}</span></div>
    <div class="herogrid">${cards}</div></div></div>`;
  bind('#bk',showLobby);
  app.querySelectorAll('[data-id]').forEach(h=>h.onclick=()=>{sfx('tick');heroDetail(h.dataset.id)});
}
function heroDetail(id){
  const v=V(id),o=save.owned[id],t=tierOf(id),b=baseOf(id);
  const line=versionsOf(b).map(x=>{const ow=save.owned[x];return `<div class="evo ${x===id?'cur':''} t${tierOf(x)}" data-go="${x}"><div class="art" ${ow?'':'style="filter:brightness(.15) saturate(0)"'}>${portrait(x)}</div><div style="color:${RAR[tierOf(x)].c}">${RAR[tierOf(x)].n}</div></div>`}).join('<span class="arr">›</span>');
  let body='';
  if(!o){body=`<div class="rw">아직 발견하지 못한 버전이에요.<br>상자에서 한 장 이상 얻으면 진화 대상으로 열려요.</div>`}
  else{
    const st0=baseStats(id,o.lv,1);const max=o.lv>=MAX_LV;const need=max?0:lvNeed(id);const g=max?0:lvGold(id);
    const ei=evoInfo(id);const inD=save.deck.filter(x=>x===id).length;
    body=`<div class="dstat"><span class="a">${v.cls==='support'?'-':st0.a}</span> 공격 &nbsp; <span class="h">${st0.h}</span> 체력 &nbsp; Lv ${o.lv}/${MAX_LV} &nbsp; 카드 ${o.cards}장</div>
    <div class="dsk"><b>${v.desc}</b>${t===3&&v.exd?`<br><span style="color:#ffd667">전설 스킬 · ${v.exd}</span>`:v.exd?`<br><span style="opacity:.55">전설 등급이 되면 · ${v.exd}</span>`:''}</div>
    <div class="dbtns">
      <button class="btn sm ${canLevel(id)?'grn':'sub'}" id="dUp" ${!max&&canLevel(id)&&save.gold>=g?'':'disabled'}>${max?'최대 레벨':`레벨업 · 카드 ${need} · <span class="coin" style="width:10px;height:10px"></span>${g}`}</button>
      ${ei.max?'':`<button class="btn sm ${ei.ok?'':'sub'}" id="dEvo" ${ei.ok?'':'disabled'}>진화 · 카드 ${ei.E.need}장 → ${V(ei.nx).name} ${ei.E.get}장 · <span class="coin" style="width:10px;height:10px"></span>${ei.E.gold}</button>`}
      <button class="btn sm sub" id="dDeck">${inD?(inD<2&&save.deck.length<8?'덱에 1장 더':'덱에서 빼기'):'덱에 넣기'}</button>
      ${inD?'<button class="btn sm sub" id="dOut">덱에서 빼기</button>':''}
    </div>${ei.max?'':`<div style="font-size:11px;opacity:.7">${ei.ok?'진화할 수 있어요!':ei.why}</div>`}`;
  }
  const m=modal(`<div class="dwrap"><div class="dart t${t}">${portrait(id)}</div><div class="dinfo"><div class="dname">${v.name}</div><div style="color:${RAR[t].c};font-weight:800;font-size:13px">${RAR[t].n} · ${CLS[v.cls].n}</div>${body}</div></div>
  <div class="evoline">${line}</div><div class="btns"><button class="btn sub sm" data-close>닫기</button></div>`,showHeroes);
  m.querySelector('.box').classList.add('wide');
  m.querySelectorAll('[data-go]').forEach(e=>e.onclick=()=>{m.remove();heroDetail(e.dataset.go)});
  const up=m.querySelector('#dUp');if(up)up.onclick=()=>{if(!canLevel(id)||save.gold<lvGold(id))return;save.gold-=lvGold(id);o.cards-=lvNeed(id);o.lv++;persist();qp('upgrade');sfx('merge');m.remove();toast(`${v.name} Lv${o.lv}!`);heroDetail(id)};
  const evb=m.querySelector('#dEvo');if(evb)evb.onclick=()=>{const r=doEvolve(id);if(!r)return;sfx('win');m.remove();evolveFx(id,r.nx,r.E.get)};
  const dd=m.querySelector('#dDeck');if(dd)dd.onclick=()=>{const n=save.deck.filter(x=>x===id).length;if(n&&!(n<2&&save.deck.length<8)){save.deck.splice(save.deck.lastIndexOf(id),1)}else if(save.deck.length<8)save.deck.push(id);else{toast('덱이 가득 찼어요. 먼저 하나를 빼세요');return}persist();sfx('place');m.remove();heroDetail(id)};
  const dO=m.querySelector('#dOut');if(dO)dO.onclick=()=>{save.deck.splice(save.deck.lastIndexOf(id),1);persist();sfx('tick');m.remove();heroDetail(id)};
}
function evolveFx(from,to,n){
  const m=modal(`<h3 style="color:${RAR[tierOf(to)].c}">진화 성공!</h3><div class="evofx"><div class="art t${tierOf(from)}">${portrait(from)}</div><span class="arr">›</span><div class="art t${tierOf(to)} glowin">${portrait(to)}</div></div>
  <div class="rw"><b>${V(to).name}</b> 카드 ${n}장을 얻었어요</div><div class="btns"><button class="btn" data-close>확인</button></div>`,()=>heroDetail(to));
}
