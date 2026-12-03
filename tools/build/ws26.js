const STRIKE={id:'strike',n:'지휘관 일격',d:'고유 스킬을 다 쓰면 매 턴 1개씩 쌓여요. 쓸 때의 턴이 늦을수록 피해가 커져요.',target:'none'};
const FAC_WL={bastion:['asten','seraphine'],wild:['orwan','maya'],ember:['kardum','nox']};
function wsOf(side){return st.ws[side||'p']}
function wsId(side){return (side||'p')==='p'?st.wl:(cfg.eWl||'asten')}
function wsLv(side){return (side||'p')==='p'?wlLv(st.wl):(cfg.eWlLv||1)}
function wsPow(side){return Math.floor((wsLv(side)-1)/3)}
function wskUnl(side){return WSK_LV.filter(v=>wsLv(side)>=v).length}
function strikePhase(side){return wsOf(side).used>=wskUnl(side)}
function curIdx(side){return strikePhase(side)?3:wsOf(side).used}
function wskList(id){return WSK[id]||WSK.asten}
function wskAt(i,side){return i===3?STRIKE:wskList(wsId(side))[i]}
function wskTurn(i,side){return WSK_TURN[i]-(i===2&&wsLv(side)>=WL_MAX?1:0)}
function wskState(i,side){const w=wsOf(side);if(i===3){if(!strikePhase(side))return 'queue';return w.ch>0?'ready':'wait'}if(i<w.used)return 'used';if(wsLv(side)<WSK_LV[i])return 'lock';if(i>w.used)return 'queue';if(st.round<wskTurn(i,side))return 'wait';return 'ready'}
function curWsk(side){return wskAt(curIdx(side),side)}
function strikeDmg(){return 1+Math.floor(st.round/4)}
function wsTick(side){const w=wsOf(side);if(strikePhase(side)&&w.doneR<st.round){w.ch++;return true}return false}
function wantStrike(side){const w=wsOf(side),F=foeOf(side);if(w.ch<=0)return false;return w.ch*strikeDmg()>=st.cmd[F].hp||st.round>=MAX_ROUND||st.cmd[side].hp<=st.cmd[side].max*.3}
function summonS(side,key,n,fx,pref){let c=0;const card={key,lv:1,star:1};const cells=validCells(st,side,card).filter(([r,l])=>!st.board[side][r][l]);
  cells.sort((a,b)=>pref==='back'?b[0]-a[0]:a[0]-b[0]);
  const pick=[];const lanes=new Set();for(const x of cells){if(pick.length>=n)break;if(!lanes.has(x[1])){pick.push(x);lanes.add(x[1])}}for(const x of cells){if(pick.length>=n)break;if(!pick.includes(x))pick.push(x)}
  for(const [r,l] of pick){const res=place(st,side,{...card},r,l);fx.push({to:'u'+res.u.uid,txt:'소환!',k:'info',fxk:'shield'});res.fx.forEach(f=>fx.push(f));c++}
  return c}
function wsAiTarget(side){const S=curWsk(side),F=foeOf(side),M=side;const foes=[],mine=[];eachUnit(st,F,u=>{if(u.hp>0)foes.push(u)});eachUnit(st,M,u=>{if(u.hp>0)mine.push(u)});
  if(S.target==='unit'){if(!foes.length)return undefined;return foes.sort((a,b)=>(effAtk(st,b)+b.hp)-(effAtk(st,a)+a.hp))[0]}
  if(S.target==='lane'){let bl=-1,bn=0;for(let l=0;l<LANES;l++){const n=laneUnits(st,F,l).length;if(n>bn){bn=n;bl=l}}return bl>=0?bl:undefined}
  const id=S.id;
  if(['rally','grove','legion'].includes(id)){const key=id==='rally'?'archer_0':id==='grove'?'oakwood_2':'skel_0';return validCells(st,M,{key,lv:1,star:1}).some(([r,l])=>!st.board[M][r][l])?null:undefined}
  if(id==='bless')return mine.some(u=>u.hp<u.max)?null:undefined;
  if(id==='prayer')return (st.cmd[M].hp<=st.cmd[M].max-4||mine.length>=2)?null:undefined;
  if(['wild','roar','aegis'].includes(id))return mine.length>=2?null:undefined;
  return foes.length?null:undefined}
async function castWsk(side,target){
  const M=side,F=foeOf(side),S=curWsk(side),pw=wsPow(side),w=wsOf(side),fx=[];
  const myEl=document.getElementById('cmd-'+M),foeEl=document.getElementById('cmd-'+F);
  const art=M==='p'?(WARLORDS[st.wl]||WARLORDS.asten).art:lookArt(cfg.eLook);
  if(S.id==='strike'){w.ch--;renderBattle();if(myEl)rigPlay(myEl.querySelector('.cbody img'),'cast',600);skillCall(myEl,S.n);sfx('whoosh');await sleep(350/SPEED);
    const d=strikeDmg();if(foeEl){strikeFx(foeEl);burstFx(foeEl,'')}hitCmd(st,F,d,fx,null);cleanup(st,fx);if(M==='p'){qp('skill');track('warlord_strike',{id:st.wl,r:st.round})}sfx('cmd');await doFx(fx);return}
  w.used++;if(strikePhase(side))w.doneR=st.round;renderBattle();
  await cutIn({side:M,img:'k_'+art,tag:(M==='p'?'지휘관 스킬 ':'적 지휘관 스킬 ')+w.used,name:S.n,desc:S.d,kind:'wl',ms:800,snd:'whoosh'});
  const foes=()=>{const o=[];eachUnit(st,F,u=>{if(u.hp>0)o.push(u)});return o};
  const allies=()=>{const o=[];eachUnit(st,M,u=>{if(u.hp>0)o.push(u)});return o};
  const elOf=u=>document.getElementById('u'+u.uid);
  const cmdHeal=h=>{h=Math.min(h,st.cmd[M].max-st.cmd[M].hp);if(h>0){st.cmd[M].hp+=h;fx.push({to:'cmd-'+M,dmg:h,k:'heal'})}};
  switch(S.id){
    case 'thunder':{const el=elOf(target);if(el)strikeFx(el);hitUnit(st,target,3+pw,fx);break}
    case 'meteor':{const el=elOf(target);if(el){strikeFx(el);burstFx(el,'fireball')}hitUnit(st,target,5+pw,fx);break}
    case 'curse':{target.atk=Math.max(0,target.atk-2-pw);target.poison=Math.max(target.poison,2+pw);fx.push({to:'u'+target.uid,txt:'공격 -'+(2+pw)+' · 독 '+(2+pw),k:'info',fxk:'curse'});break}
    case 'vines':{laneWave(F,target,'poison');laneUnits(st,F,target).forEach(t=>{hitUnit(st,t,1+pw,fx);if(t.hp>0){t.frozen=true;fx.push({to:'u'+t.uid,txt:'',k:'info',fxk:'ice'})}});break}
    case 'bless':{allies().forEach(u=>{const h=Math.min(2+pw,u.max-u.hp);if(h>0){u.hp+=h;fx.push({to:'u'+u.uid,dmg:h,k:'heal'})}});if(myEl)burstFx(myEl,'');break}
    case 'wild':{allies().forEach(u=>{const a=1+(wsLv(M)>=7?1:0);u.atk+=a;fx.push({to:'u'+u.uid,txt:'공격 +'+a,k:'info',fxk:'rage'})});break}
    case 'rally':summonS(M,'archer_0',2,fx,'back');break;
    case 'grove':summonS(M,'oakwood_2',1,fx,'front');break;
    case 'legion':{summonS(M,'skel_0',3,fx,'front');foes().forEach(t=>{t.poison=Math.max(t.poison,1+pw);fx.push({to:'u'+t.uid,txt:'독 '+(1+pw),k:'info',fxk:'curse'})});break}
    case 'storm':foes().forEach(t=>{const el=elOf(t);if(el)strikeFx(el);hitUnit(st,t,2+pw,fx)});break;
    case 'quake':foes().forEach(t=>{hitUnit(st,t,1+pw,fx);if(t.hp>0){t.frozen=true;fx.push({to:'u'+t.uid,txt:'',k:'info',fxk:'ice'})}});break;
    case 'doom':{foes().forEach(t=>{const el=elOf(t);if(el)burstFx(el,'fireball');hitUnit(st,t,2+pw,fx)});hitCmd(st,F,3+pw,fx,null);break}
    case 'firewall':{laneWave(F,target,'fire');laneUnits(st,F,target).forEach(t=>hitUnit(st,t,3+pw,fx));break}
    case 'hunt':{foes().sort(()=>Math.random()-.5).slice(0,3).forEach(t=>{const el=elOf(t);if(el)strikeFx(el);hitUnit(st,t,2+pw,fx)});break}
    case 'drain':{const before=target.hp;const el=elOf(target);if(el)burstFx(el,'');hitUnit(st,target,4+pw,fx);cmdHeal(Math.max(0,before-Math.max(0,target.hp)));break}
    case 'aegis':allies().forEach(u=>{if(!u.armor){u.armor=true;fx.push({to:'u'+u.uid,txt:'철갑',k:'info',fxk:'shield'})}});break;
    case 'prayer':{cmdHeal(6+2*pw);allies().forEach(u=>{u.max+=2;u.hp+=2;fx.push({to:'u'+u.uid,dmg:2,k:'heal'})});break}
    case 'roar':allies().forEach(u=>{u.atk+=2;u.max+=2;u.hp+=2;fx.push({to:'u'+u.uid,txt:'공격 +2 · 체력 +2',k:'info',fxk:'rage'})});break;
  }
  cleanup(st,fx);if(M==='p'){qp('skill');track('warlord_skill',{id:st.wl,n:w.used})}sfx('cmd');
  if(myEl){rigPlay(myEl.querySelector('.cbody img'),'cast',700);skillCall(myEl,S.n);const b2=myEl.querySelector('.cbody img');if(b2)b2.animate([{filter:'brightness(1)'},{filter:'brightness(2.2) drop-shadow(0 0 16px #ffd667)'},{filter:'brightness(1)'}],{duration:700})}
  await doFx(fx);
}
async function useWarlordSkill(target){
  if(ui.casting||wskState(curIdx('p'),'p')!=='ready')return;ui.casting=true;ui.targeting=false;
  try{await castWsk('p',target)}finally{ui.casting=false}
  renderBattle();if(st.over&&ui.resolve)ui.resolve({type:'pass'});
}
async function enemyWsk(){
  for(let k=0;k<8&&!st.over;k++){const i=curIdx('e');if(wskState(i,'e')!=='ready')break;
    if(i===3){if(!wantStrike('e'))break;await castWsk('e',null);continue}
    const tg=wsAiTarget('e');if(tg===undefined)break;await castWsk('e',tg);await sleep(200/SPEED)}
}
function ewskHTML(){if(!st.ws)return '';const w=wsOf('e');const pips=[0,1,2].map(i=>{const s=wskState(i,'e');return `<span class="ep ${s}" data-ewsk="${i}">${s==='used'?'✓':s==='lock'?'·':i+1}</span>`}).join('');
  return `<div class="ewsk">${pips}${strikePhase('e')?`<span class="ep strk ${w.ch?'ready':''}" data-ewsk="3">⚔${w.ch}</span>`:''}</div>`}
