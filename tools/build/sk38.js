/* ===================== v3.6 장르 공통 스킬 전부 · 영웅별 합체 · 덱 중복 금지 ===================== */
function VU(u){const v=V(u.key);if(!u.sil)return v;return u._sv||(u._sv={...v,skill:'none',ex:null,sv:0,exd:''})}
function isFlyV(v){return v.skill==='flying'||!!(HEROES[v.base]&&HEROES[v.base].fly)}
function isImm(u){return !!(u.imm2||(HEROES[baseOf(u.key)]||{}).imm)}
function hasAcc(u){return !!(HEROES[baseOf(u.key)]||{}).acc}
function canAffect(t){return !isImm(t)&&V(t.key).cls!=='building'}
function clearNeg(u){u.poison=0;u.frozen=false;u.bleed=0;u.toxin=0;u.miss=0;u.mark=0;u.cursed=false}
// ---- 영웅별 합체 (◆)
const TANK_SK=['block','root','armor','thorns','bulwark','counter','forge'],DPS_SK=['charge','rage','execute','hunt','lance','assassin','bleed','flying','radiant','siege'];
function mergeProf(id){const v=V(id),H=HEROES[v.base]||{};if(H.mp)return H.mp;
  if(v.cls==='building')return {a:1,h:1.7};if(v.cls==='support')return {a:1,h:1.5};
  if(v.cls==='melee')return TANK_SK.includes(v.skill)?{a:1.2,h:1.75}:DPS_SK.includes(v.skill)?{a:1.65,h:1.3}:{a:1.45,h:1.45};
  return {a:1.55,h:1.25}}
const MERGE_FX={sword:['recharge','다시 돌진'],priest:['healall','아군 전체 2 회복'],miel:['healall','아군 전체 2 회복'],necro:['charges','망령 소환 +2회'],toto:['spores','즉시 포자 살포'],knight:['armorlane','같은 줄 아군 철갑'],bron:['armorlane','같은 줄 아군 철갑'],valen:['armorlane','같은 줄 아군 철갑'],bolt:['chain','연쇄 번개 한 번 더'],frost:['freezefront','같은 줄 맨 앞 적 빙결'],poison:['poisonlane','같은 줄 적 전체 독 2'],berserk:['rage2','공격 +2'],bear:['fullheal','체력 전부 회복'],oakwood:['fullheal','체력 전부 회복'],pin:['evade','회피 +2'],drum:['inspire','같은 줄 아군 공격 +1'],cecil:['inspire','같은 줄 아군 공격 +1'],raven:['hexfront','맨 앞 적 공격 -2'],graul:['bleedlane','같은 줄 적 전체 출혈'],zak:['execfront','맨 앞 적 체력 절반 이하면 즉사'],obel:['silencefront','맨 앞 적 침묵'],nora:['splashlane','같은 줄 적 전체 1 피해'],leon:['armorself','자신에게 철갑'],sylphia:['healall','아군 전체 2 회복']};
function mergeTxt(id){const P=mergeProf(id),fx=MERGE_FX[baseOf(id)];return `합체 ◆2 공격 ×${P.a} · 체력 ×${P.h}${fx?' · '+fx[1]:''}`}
function mergeEffect(st,side,u,l,fx){const k=(MERGE_FX[baseOf(u.key)]||[])[0];if(!k)return;const foe=foeOf(side);const front=laneUnits(st,foe,l)[0];
  fx.push({to:'u'+u.uid,txt:'합체 효과!',k:'info',fxk:'rage'});
  if(k==='recharge'){if(front)hitUnit(st,front,skillVal(u),fx);else hitCmd(st,foe,skillVal(u),fx,u)}
  if(k==='healall')eachUnit(st,side,o=>{if(o.hp>0&&o.hp<o.max){const h=Math.min(2,o.max-o.hp);o.hp+=h;fx.push({to:'u'+o.uid,dmg:h,k:'heal'})}});
  if(k==='charges')u.charges+=2;
  if(k==='spores'){const es=[];eachUnit(st,foe,e=>{if(e.hp>0)es.push(e)});es.slice(0,2).forEach(e=>{e.poison=Math.max(e.poison,skillVal(u))})}
  if(k==='armorlane')laneUnits(st,side,l).forEach(o=>o.armor=true);
  if(k==='armorself')u.armor=true;
  if(k==='chain')eachUnit(st,foe,t=>hitUnit(st,t,1,fx));
  if(k==='freezefront'&&front&&canAffect(front))front.frozen=true;
  if(k==='poisonlane')laneUnits(st,foe,l).forEach(t=>{if(canAffect(t))t.poison=Math.max(t.poison,2)});
  if(k==='rage2')u.atk+=2;
  if(k==='fullheal')u.hp=u.max;
  if(k==='evade')u.eva=(u.eva|0)+2;
  if(k==='inspire')laneUnits(st,side,l).forEach(o=>{if(o!==u&&o.atk>0)o.atk+=1});
  if(k==='hexfront'&&front&&canAffect(front))front.atk=Math.max(0,front.atk-2);
  if(k==='bleedlane')laneUnits(st,foe,l).forEach(t=>{if(canAffect(t))t.bleed=Math.max(t.bleed|0,2)});
  if(k==='execfront'&&front&&front.hp<=front.max/2&&tierOf(front.key)<3){front.hp=0;fx.push({to:'u'+front.uid,txt:'즉사!',k:'info',fxk:'exec'})}
  if(k==='silencefront'&&front&&canAffect(front)){front.sil=true;front.armor=false;front.bonus=0;front._sv=null}
  if(k==='splashlane')laneUnits(st,foe,l).forEach(t=>hitUnit(st,t,1,fx))}
// ---- 덱 중복 금지 (같은 영웅은 버전이 달라도 1장)
function sameBaseInDeck(id){return save.deck.find(x=>x!==id&&baseOf(x)===baseOf(id))||null}
function dedupeDeck(d){const seen=new Set(),out=[];(d||[]).forEach(id=>{const b=baseOf(id);if(seen.has(b))return;seen.add(b);out.push(id)});return out}
// ---- 변신(공성): 감시탑으로
function siegeTransform(st,u,fx){const p=findPos(st,u);if(!p)return;const t=Math.max(1,tierOf(u.key));const nu=makeUnit({key:'watchtower_1',lv:Math.min(MAX_LV,u.lv+t),star:1},u.side);if(VU(u).ex==='fortress'){const b=u.aw?10:5;nu.max+=b;nu.hp+=b}
  st.board[u.side][p[0]][p[1]]=nu;fx.push({to:'cell-'+u.side+'-'+p[0]+'-'+p[1],txt:'감시탑으로 변신!',k:'info',fxk:'shield'})}
// ---- 변이: 개구리
function polymorph(st,t,fx){const p=findPos(st,t);if(!p)return false;const nu=makeUnit({key:'frog_0',lv:1,star:1},t.side);nu.hp=Math.min(nu.max,Math.max(1,t.hp));st.board[t.side][p[0]][p[1]]=nu;fx.push({to:'cell-'+t.side+'-'+p[0]+'-'+p[1],txt:'개구리로 변이!',k:'info',fxk:'curse'});return true}
function splashTargets(st,side,t){const p=findPos(st,t);if(!p)return [];const out=[];[[p[0]-1,p[1]],[p[0]+1,p[1]],[p[0],p[1]-1],[p[0],p[1]+1]].forEach(([r,l])=>{if(r>=0&&r<COLS&&l>=0&&l<LANES){const o=st.board[side][r][l];if(o&&o.hp>0)out.push(o)}});return out}
