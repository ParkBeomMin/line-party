/* ===================== 지휘관 원정 ===================== */
const EXP_DEST=[
  {id:'forest',n:'속삭이는 숲',min:30,cards:8,gold:[40,70],gems:[0,0],tierBoost:0,xp:20,d:'가까운 숲을 정찰해요'},
  {id:'ruins',n:'잊힌 유적',min:120,cards:20,gold:[100,160],gems:[1,3],tierBoost:.5,xp:50,d:'오래된 유적에서 보물을 찾아요'},
  {id:'peaks',n:'용의 산맥',min:360,cards:45,gold:[220,320],gems:[4,8],tierBoost:1.2,xp:110,d:'위험하지만 보상이 큰 산맥 원정'}
];
const EXP_SPEC={
  asten:{d:'성채 영웅 카드 위주 · 골드 +20%',fac:'bastion',gold:1.2},
  seraphine:{d:'보석 +3~5 · 골드 +40%',gold:1.4,gems:[3,5]},
  orwan:{d:'들숲 영웅 카드 위주 · 상위 등급 확률 상승',fac:'wild',tier:.6},
  maya:{d:'카드 양 1.5배 (진영 무작위)',cards:1.5},
  kardum:{d:'잿불 영웅 카드 위주 · 골드 +60%',fac:'ember',gold:1.6},
  nox:{d:'희귀 이상 카드 확률 크게 상승 · 가끔 보석',tier:1.4,gems:[0,2]}
};
function expMins(dest){return Math.round(dest.min*(ev('chestfest')?.5:1))}
function wlCount(){return Object.keys(WARLORDS).filter(id=>wlUnlocked(id)).length}
function expOf(id){save.exp=save.exp||{};return save.exp[id]}
function expDone(id){const e=expOf(id);return e&&Date.now()>=e.end}
function anyExpDone(){save.exp=save.exp||{};return Object.keys(save.exp).some(expDone)}
function expRoll(wid,destId){
  const D=EXP_DEST.find(x=>x.id===destId),S=EXP_SPEC[wid]||{},lvm=1+(wlLv(wid)-1)*.1;
  const pool=[];unlockedBases().forEach(b=>versionsOf(b).forEach(id=>pool.push(id)));
  const TW=tierWeights().map((w,t)=>w*(t>0?1+(D.tierBoost+(S.tier||0))*t*.5:1));
  const pick=(facPref)=>{let cand=pool;if(facPref&&Math.random()<.7){const f=pool.filter(id=>V(id).fac===facPref);if(f.length)cand=f}const ws=cand.map(id=>TW[tierOf(id)]);const tot=ws.reduce((a,b)=>a+b,0);let x=Math.random()*tot;for(let i=0;i<cand.length;i++){x-=ws[i];if(x<=0)return cand[i]}return cand[0]};
  let n=Math.round(D.cards*lvm*(S.cards||1));
  const got={};const kinds=rr(3,6);const parts=[];for(let i=0;i<kinds;i++)parts.push(pick(S.fac));
  const PW=[1,.55,.3,.15];const pw=parts.map(id=>PW[tierOf(id)]);const ptot=pw.reduce((a,b)=>a+b,0);
  parts.forEach((id,i)=>got[id]=(got[id]||0)+Math.max(1,Math.round(n*pw[i]/ptot)));
  const gold=Math.round(rr(D.gold[0],D.gold[1])*lvm*(S.gold||1));
  let gems=rr(D.gems[0],D.gems[1]);if(S.gems)gems+=rr(S.gems[0],S.gems[1]);
  const found=[];Object.entries(got).forEach(([id,c])=>{if(!save.owned[id]){save.owned[id]={lv:1,cards:0};found.push(id)}save.owned[id].cards+=c});
  save.gold+=gold;save.gems+=gems;
  // 지휘관 경험치
  save.wlx=save.wlx||{};const o=save.wlx[wid]||(save.wlx[wid]={lv:1,xp:0});let up=0;if(o.lv<WL_MAX){o.xp+=D.xp;while(o.lv<WL_MAX&&o.xp>=wlNeed(o.lv)){o.xp-=wlNeed(o.lv);o.lv++;up++}}
  persist();
  return {got,gold,gems,found,xp:D.xp,up};
}
function showExpeditions(){
  screen='exped';save.exp=save.exp||{};
  if(wlCount()<2){
    app.innerHTML=`<div class="screen expscr"><div class="topbar"><button class="back" id="bk">← 로비</button><span class="h2">지휘관 원정</span>${resBar()}</div>
    <div class="body" style="display:flex;align-items:center;justify-content:center"><div class="panel" style="max-width:460px;text-align:center;padding:20px;font-size:15px;line-height:1.6">지휘관을 <b>2명 이상</b> 보유하면 원정을 보낼 수 있어요.<br>전투에 쓰지 않는 지휘관을 원정 보내서 영웅 카드, 골드, 보석을 얻어 오세요.<br><span style="opacity:.7;font-size:13px">세라핀은 청동 리그에서 합류해요.</span></div></div></div>`;
    bind('#bk',showLobby);return;
  }
  const ids=Object.keys(WARLORDS).filter(id=>wlUnlocked(id));
  const card=id=>{const W=WARLORDS[id],S=EXP_SPEC[id],e=expOf(id);const cur=save.warlord===id;
    let st='';
    if(cur)st=`<span class="lk">전투 지휘관이라 원정 불가</span>`;
    else if(e){const D=EXP_DEST.find(x=>x.id===e.dest);const left=e.end-Date.now();
      st=left<=0?`<button class="btn sm grn" data-claim="${id}">보상 받기</button>`:`<div class="expprog"><div class="bar q"><i style="width:${Math.min(100,(Date.now()-e.start)/(e.end-e.start)*100)}%"></i></div><small>${D.n} · ${fmtT(left/1000)} 남음</small></div><div class="expbtns"><button class="btn sm" data-rush="${id}">${ico('gem','mi')} ${Math.max(1,Math.ceil(left/60000/10))} 즉시 귀환</button><button class="btn sm grn" data-ad="${id}" ${adLeft('chest')>0?'':'disabled'}>광고 -30분</button></div>`}
    else st=`<div class="expbtns">${EXP_DEST.map(D=>`<button class="btn sm sub" data-send="${id}" data-dest="${D.id}">${D.n}<small>${fmtT(expMins(D)*60)}</small></button>`).join('')}</div>`;
    return `<div class="expcard ${cur?'cur':''} ${e&&expDone(id)?'done':''}" style="--fc:${FAC[W.fac].c}"><div class="eart"><img src="assets/k_${W.art}.webp?v=${ASSET_V}"></div><div class="einfo"><div class="wname">${W.n} <small style="color:#ffd667">Lv${wlLv(id)}</small> ${facIcon(W.fac,'ci')}</div><div class="espec">원정 특기 · ${S.d}</div>${st}</div></div>`};
  app.innerHTML=`<div class="screen expscr"><div class="topbar"><button class="back" id="bk">← 로비</button><span class="h2">지휘관 원정</span>${resBar()}</div>
  <div class="body"><div class="expdest">${EXP_DEST.map(D=>`<div class="edest"><b>${D.n}</b> <small>${fmtT(expMins(D)*60)}</small><div>${D.d}</div><div class="erw">카드 약 ${D.cards}장 · 골드 ${D.gold[0]}~${D.gold[1]}${D.gems[1]?` · 보석 ${D.gems[0]}~${D.gems[1]}`:''} · 지휘관 경험치 ${D.xp}</div></div>`).join('')}</div>
  <div class="expgrid">${ids.map(card).join('')}</div>
  <div style="font-size:11px;opacity:.6;text-align:center;margin-top:8px">지휘관 레벨이 1 오를 때마다 원정 보상 +10%. 원정 중인 지휘관은 전투 지휘관으로 고를 수 없어요.</div></div></div>`;
  bind('#bk',showLobby);
  app.querySelectorAll('[data-send]').forEach(b=>b.onclick=()=>{const id=b.dataset.send,D=EXP_DEST.find(x=>x.id===b.dataset.dest);save.exp[id]={dest:D.id,start:Date.now(),end:Date.now()+expMins(D)*60000};persist();qp('exped');track('expedition_send',{wl:id,dest:D.id});sfx('whoosh');toast(WARLORDS[id].n+' 출발! '+D.n);showExpeditions()});
  app.querySelectorAll('[data-claim]').forEach(b=>b.onclick=()=>{const id=b.dataset.claim,e=expOf(id);if(!e||!expDone(id))return;const res=expRoll(id,e.dest);delete save.exp[id];persist();track('expedition_claim',{wl:id,dest:e.dest});expRewardModal(id,e.dest,res)});
  app.querySelectorAll('[data-rush]').forEach(b=>b.onclick=()=>{const id=b.dataset.rush,e=expOf(id);const cost=Math.max(1,Math.ceil((e.end-Date.now())/60000/10));if(save.gems<cost)return toast('보석이 부족해요');save.gems-=cost;e.end=Date.now();persist();sfx('coin');showExpeditions()});
  app.querySelectorAll('[data-ad]').forEach(b=>b.onclick=()=>{const id=b.dataset.ad;showRewardAd('chest','원정 시간을 30분 줄여드려요',()=>{const e=expOf(id);if(e){e.end-=30*60000;persist()}showExpeditions()})});
  clearInterval(window.__expT);window.__expT=setInterval(()=>{if(screen!=='exped'){clearInterval(window.__expT);return}if(!app.querySelector('.modal'))showExpeditions()},5000);
}
function expRewardModal(id,dest,res){
  const W=WARLORDS[id],D=EXP_DEST.find(x=>x.id===dest);sfx('fanfare');
  const m=modal(`<div class="ribbon">원정 귀환</div><div class="dwrap" style="align-items:center"><div class="eart" style="width:110px;height:140px"><img src="assets/k_${W.art}.webp?v=${ASSET_V}"></div><div class="dinfo"><div class="dname">${W.n}</div><div style="font-size:13px">${D.n}에서 돌아왔어요!</div>
  <div class="gotgrid" style="justify-content:flex-start">${Object.entries(res.got).sort((a,b)=>tierOf(b[0])-tierOf(a[0])).map(([k,c],i)=>`<div class="got" style="animation-delay:${i*.08}s"><div class="art t${tierOf(k)}">${portrait(k)}</div><div class="x">x${c}</div>${res.found.includes(k)?'<div class="newb">NEW</div>':''}<div class="n" style="color:${RAR[tierOf(k)].c}">${V(k).name}</div></div>`).join('')}</div>
  <div class="rw2">${ico('coin','mi')} ${res.gold}${res.gems?` &nbsp; ${ico('gem','mi')} ${res.gems}`:''} &nbsp; ⚔ 경험치 ${res.xp}${res.up?` <b style="color:#ffd667">레벨 업!</b>`:''}</div></div></div>
  <div class="btns"><button class="btn" data-close>확인</button></div>`,showExpeditions);
  m.querySelector('.box').classList.add('wide');
}
