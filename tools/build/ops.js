function unlockedBases(){const s=new Set(START_OWNED);for(let i=0;i<=save.bestLeague;i++)LEAGUES[i].un.forEach(b=>s.add(b));return [...s]}
function tierWeights(){const li=save.bestLeague;return [60,28+li*2,10+li*1.5,2+li*.6]}
function rollChest(t){
  const C=CHESTS[t];const pool=[];unlockedBases().forEach(b=>versionsOf(b).forEach(id=>pool.push(id)));
  let n=Math.round(C.cards*(ev('cards')?1.5:1));
  const TW=tierWeights();
  const pick=(minT)=>{const cand=pool.filter(id=>tierOf(id)>=(minT||0));const ws=cand.map(id=>TW[tierOf(id)]);const tot=ws.reduce((a,b)=>a+b,0);let x=Math.random()*tot;for(let i=0;i<cand.length;i++){x-=ws[i];if(x<=0)return cand[i]}return cand[0]};
  const got={};const add=(id,c)=>got[id]=(got[id]||0)+c;
  if(C.minRar){const id=pick(C.minRar);add(id,Math.max(1,Math.round(n*.15/(tierOf(id)+1))+1));}
  const kinds=rr(3,5);const parts=[];for(let i=0;i<kinds;i++)parts.push(pick());
  const PW=[1,.55,.3,.15];const pw=parts.map(id=>PW[tierOf(id)]);const ptot=pw.reduce((a,b)=>a+b,0);
  parts.forEach((id,i)=>add(id,Math.max(1,Math.round(n*pw[i]/ptot))));
  const gold=rr(C.gold[0],C.gold[1]),gems=rr(C.gems[0],C.gems[1]);
  const found=[];
  Object.entries(got).forEach(([id,c])=>{if(!save.owned[id]){save.owned[id]={lv:1,cards:0};found.push(id)}save.owned[id].cards+=c});
  save.gold+=gold;save.gems+=gems;persist();qp('chest');
  return {got,gold,gems,found};
}
function openChestModal(t,onDone){
  sfx('merge');
  const res=rollChest(t);
  modal(`<h3>${CHESTS[t].n}</h3><div class="chestbig">${chestSVG(t,true)}</div>
  <div class="gotgrid">${Object.entries(res.got).sort((a,b)=>tierOf(b[0])-tierOf(a[0])).map(([id,c],i)=>`<div class="got" style="animation-delay:${i*.12}s"><div class="art t${tierOf(id)}">${portrait(id)}</div><div class="x">x${c}</div>${res.found.includes(id)?'<div class="newb">NEW</div>':''}<div class="n" style="color:${RAR[tierOf(id)].c}">${V(id).name}</div></div>`).join('')}</div>
  <div class="rw"><span class="coin"></span> ${res.gold} 골드${res.gems?` · <span class="gem"></span> ${res.gems} 보석`:''}${res.found.length?`<br><b style="color:#ffd667">새 영웅 버전 발견! ${res.found.map(id=>V(id).name).join(', ')}</b>`:''}</div>
  <div class="btns"><button class="btn" data-close>확인</button></div>`,onDone);
}
function checkLeagueUnlock(){
  const li=leagueIdx(save.trophies);if(li>save.bestLeague)save.bestLeague=li;
  const out=[];
  for(let i=0;i<=save.bestLeague;i++)LEAGUES[i].un.forEach(b=>{if(!versionsOf(b).some(id=>save.owned[id])){const id=vid(b,HEROES[b].rar);save.owned[id]={lv:1,cards:0};out.push(id)}});
  persist();return out;
}
function lvNeed(id){const o=save.owned[id];return Math.ceil(LV_CARDS[o.lv]*TIER_CARD_M[tierOf(id)])}
function lvGold(id){return Math.round(LV_GOLD[save.owned[id].lv]*TIER_GOLD_M[tierOf(id)])}
function canLevel(id){const o=save.owned[id];if(!o||o.lv>=MAX_LV)return false;return o.cards>=lvNeed(id)}
function evoInfo(id){
  const t=tierOf(id);if(t>=3)return {ok:false,max:true};
  const nx=vid(baseOf(id),t+1),E=EVO[t],o=save.owned[id];
  const r={nx,E,ok:false,why:''};
  if(save.bestLeague<EVO_LEAGUE)r.why=`${LEAGUES[EVO_LEAGUE].n} 리그부터 진화할 수 있어요`;
  else if(!save.owned[nx])r.why=`${V(nx).name}을(를) 상자에서 한 번 이상 얻어야 해요`;
  else if(!o||o.cards<E.need)r.why=`카드 ${o?o.cards:0}/${E.need}장`;
  else if(save.gold<E.gold)r.why=`골드 ${E.gold} 필요`;
  else r.ok=true;
  return r;
}
function doEvolve(id){const r=evoInfo(id);if(!r.ok)return false;save.owned[id].cards-=r.E.need;save.gold-=r.E.gold;save.owned[r.nx].cards+=r.E.get;persist();qp('evolve');return r}
function anyUpgrade(){return Object.keys(save.owned).some(id=>(canLevel(id)&&save.gold>=lvGold(id))||evoInfo(id).ok)}
