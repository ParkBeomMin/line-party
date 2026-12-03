/* ===================== 지휘관 ===================== */
const WARLORDS={
  asten:{n:'아스테른',fac:'bastion',art:'c_player',hp:22,pas:'성채 영웅을 놓을 때 체력 +1',act:{n:'천둥 일격',d:'적 유닛 하나에 3 피해',cd:3,target:'unit'},unlock:{t:'none',d:'기본 지휘관'}},
  seraphine:{n:'세라핀',fac:'bastion',art:'w_seraphine',hp:26,pas:'지휘관 체력이 높다 (기본 26)',act:{n:'축복의 빛',d:'모든 아군 체력 2 회복',cd:3,target:'none'},unlock:{t:'league',v:1,d:'청동 리그 도달'}},
  orwan:{n:'오르완',fac:'wild',art:'w_orwan',hp:22,pas:'들숲 영웅을 놓을 때 체력 +2',act:{n:'덩굴 속박',d:'고른 줄의 적 전체에 1 피해 + 빙결',cd:4,target:'lane'},unlock:{t:'stage',v:3,d:'모험 3 클리어'}},
  maya:{n:'마야',fac:'wild',art:'w_maya',hp:22,pas:'내 턴마다 무작위 아군 체력 1 회복',act:{n:'야성 해방',d:'모든 아군 공격 +1 (영구)',cd:5,target:'none'},unlock:{t:'league',v:2,d:'은빛 리그 도달'}},
  kardum:{n:'카르둠',fac:'ember',art:'w_kardum',hp:20,pas:'잿불 영웅이 지휘관에게 주는 피해 +1',act:{n:'유성 낙하',d:'적 유닛 하나에 5 피해',cd:4,target:'unit'},unlock:{t:'stage',v:6,d:'모험 6 클리어'}},
  nox:{n:'녹스',fac:'ember',art:'w_nox',hp:21,pas:'적 유닛이 쓰러질 때마다 지휘관 체력 1 회복',act:{n:'그림자 저주',d:'적 유닛 하나의 공격 -2, 독 2',cd:3,target:'unit'},unlock:{t:'gems',v:150,d:'보석 150으로 영입'}}
};
function WL(){return WARLORDS[save.warlord]||WARLORDS.asten}
function wlUnlocked(id){const W=WARLORDS[id];if(save.wl&&save.wl[id])return true;const u=W.unlock;if(u.t==='none')return true;if(u.t==='league')return save.bestLeague>=u.v;if(u.t==='stage')return save.cleared>=u.v;return false}
function wlArt(id){return `<div class="pt" style="background:radial-gradient(circle at 50% 30%,#4a3a7a,#1f1838 75%)">${artImg(WARLORDS[id].art)}</div>`}
function showWarlords(){
  screen='warlords';
  app.innerHTML=`<div class="screen"><div class="topbar"><button class="back" id="bk">← 로비</button><span class="h2">지휘관</span>${resBar()}</div>
  <div class="body"><div class="wlgrid">${Object.entries(WARLORDS).map(([id,W])=>{const un=wlUnlocked(id),cur=save.warlord===id;
    return `<div class="wlcard ${cur?'cur':''} ${un?'':'lock'}" style="--fc:${FAC[W.fac].c}"><div class="wart">${wlArt(id)}</div><div class="winfo">
    <div class="wname">${W.n} ${facIcon(W.fac,'ci')}<span style="color:${FAC[W.fac].c};font-size:12px">${FAC[W.fac].n}</span></div>
    <div class="wl">체력 ${W.hp}</div><div class="wl"><b>패시브</b> ${W.pas}</div><div class="wl"><b style="color:#ffd667">${W.act.n}</b> (${W.act.cd}턴) ${W.act.d}</div>
    <div class="wbtn">${cur?'<span class="done">사용 중</span>':un?`<button class="btn sm grn" data-pick="${id}">선택</button>`:W.unlock.t==='gems'?`<button class="btn sm" data-buy="${id}" ${save.gems<W.unlock.v?'disabled':''}>${ico('gem','mi')} ${W.unlock.v} 영입</button>`:`<span class="lk">🔒 ${W.unlock.d}</span>`}</div></div></div>`}).join('')}</div></div></div>`;
  bind('#bk',showLobby);
  app.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{sfx('merge');save.warlord=b.dataset.pick;persist();track('warlord_pick',{id:save.warlord});showWarlords()});
  app.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const id=b.dataset.buy,W=WARLORDS[id];if(save.gems<W.unlock.v)return;save.gems-=W.unlock.v;save.wl=save.wl||{};save.wl[id]=true;save.warlord=id;persist();sfx('win');toast(W.n+' 영입!');showWarlords()});
}
function useWarlordSkill(target){
  const W=WARLORDS[st.wl]||WARLORDS.asten;const fx=[];
  if(st.wl==='asten'||!WARLORDS[st.wl]){const el=document.getElementById('u'+target.uid);if(el)strikeFx(el);hitUnit(st,target,3,fx)}
  else if(st.wl==='kardum'){const el=document.getElementById('u'+target.uid);if(el){strikeFx(el);burstFx(el,'fireball')}hitUnit(st,target,5,fx)}
  else if(st.wl==='nox'){target.atk=Math.max(0,target.atk-2);target.poison=Math.max(target.poison,2);fx.push({to:'u'+target.uid,txt:'공격 -2 · 독 2',k:'info'})}
  else if(st.wl==='orwan'){laneWave('e',target,'poison');laneUnits(st,'e',target).forEach(t=>{hitUnit(st,t,1,fx);if(t.hp>0)t.frozen=true})}
  else if(st.wl==='seraphine'){eachUnit(st,'p',u=>{const h=Math.min(2,u.max-u.hp);if(h>0){u.hp+=h;fx.push({to:'u'+u.uid,dmg:h,k:'heal'})}});const c=document.getElementById('cmd-p');if(c)burstFx(c,'')}
  else if(st.wl==='maya'){eachUnit(st,'p',u=>{u.atk+=1;fx.push({to:'u'+u.uid,txt:'공격 +1',k:'info'})})}
  ui.skillCd=W.act.cd;ui.targeting=false;cleanup(st,fx);qp('skill');track('warlord_skill',{id:st.wl});sfx('cmd');
  const cp=document.getElementById('cmd-p');if(cp)skillCall(cp,W.act.n);
  doFx(fx).then(()=>{renderBattle();if(st.over&&ui.resolve)ui.resolve({type:'pass'})});
}
