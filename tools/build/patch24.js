const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.split(a).join(b)};
// 1. skill data
rep("const WL_MAX=10;",`const WL_MAX=10;
const WSK={
  asten:[{id:'thunder',n:'천둥 일격',d:'적 유닛 하나에 3 피해',target:'unit'},{id:'rally',n:'성채 소집',d:'빈 뒤쪽 칸에 궁수 피오 2명 소환',target:'none'},{id:'storm',n:'천둥 폭풍',d:'모든 적 유닛에 2 피해',target:'none'}],
  seraphine:[{id:'bless',n:'축복의 빛',d:'모든 아군 체력 2 회복',target:'none'},{id:'aegis',n:'수호의 날개',d:'모든 아군에게 철갑 (다음 피해 1번 무시)',target:'none'},{id:'prayer',n:'성녀의 기도',d:'지휘관 체력 6 회복, 모든 아군 최대 체력 +2',target:'none'}],
  orwan:[{id:'vines',n:'덩굴 속박',d:'고른 줄의 적 전체에 1 피해 + 빙결',target:'lane'},{id:'grove',n:'숲지기 부름',d:'빈 앞쪽 칸에 오크우드 1명 소환',target:'none'},{id:'quake',n:'대지의 분노',d:'모든 적 유닛에 1 피해 + 빙결',target:'none'}],
  maya:[{id:'wild',n:'야성 해방',d:'모든 아군 공격 +1 (영구)',target:'none'},{id:'hunt',n:'사냥 본능',d:'무작위 적 3명에게 2 피해',target:'none'},{id:'roar',n:'야수의 포효',d:'모든 아군 공격 +2, 체력 +2',target:'none'}],
  kardum:[{id:'meteor',n:'유성 낙하',d:'적 유닛 하나에 5 피해',target:'unit'},{id:'firewall',n:'화염 장벽',d:'고른 줄의 적 전체에 3 피해',target:'lane'},{id:'doom',n:'종말의 불비',d:'모든 적 유닛에 2 피해, 적 지휘관에 3 피해',target:'none'}],
  nox:[{id:'curse',n:'그림자 저주',d:'적 유닛 하나의 공격 -2, 독 2',target:'unit'},{id:'drain',n:'영혼 흡수',d:'적 유닛 하나에 4 피해, 준 만큼 지휘관 회복',target:'unit'},{id:'legion',n:'망자의 군단',d:'빈 칸에 해골 3명 소환, 모든 적 독 1',target:'none'}]
};
const WSK_LV=[1,3,6],WSK_TURN=[1,3,6];
function wskTurn(i,id){return WSK_TURN[i]-(i===2&&wlLv(id||st.wl)>=WL_MAX?1:0)}
function wskList(id){return WSK[id]||WSK.asten}
function wskState(i){const id=st.wl,L=wskList(id);if(i<ui.wsUsed)return 'used';if(wlLv(id)<WSK_LV[i])return 'lock';if(i>ui.wsUsed)return 'queue';if(st.round<wskTurn(i,id))return 'wait';return 'ready'}
function curWsk(){return wskList(st.wl)[Math.min(ui.wsUsed,2)]}
function summonP(key,n,fx,pref){let c=0;const card={key,lv:1,star:1};const cells=validCells(st,'p',card).filter(([r,l])=>!st.board.p[r][l]);
  cells.sort((a,b)=>pref==='back'?b[0]-a[0]:a[0]-b[0]);
  const pick=[];const lanes=new Set();for(const x of cells){if(pick.length>=n)break;if(!lanes.has(x[1])){pick.push(x);lanes.add(x[1])}}for(const x of cells){if(pick.length>=n)break;if(!pick.includes(x))pick.push(x)}
  for(const [r,l] of pick){const res=place(st,'p',{...card},r,l);fx.push({to:'u'+res.u.uid,txt:'소환!',k:'info',fxk:'shield'});res.fx.forEach(f=>fx.push(f));c++}
  if(!c)fx.push({to:'cmd-p',txt:'빈 칸이 없어요',k:'info'});return c}`);
rep("function wlCd(id){const W=WARLORDS[id]||WARLORDS.asten;return W.act.cd-(wlLv(id)>=WL_MAX?1:0)}","");
// keep W.act in sync with skill 1 (descs elsewhere)
rep("async function useWarlordSkill(target){",`for(const k in WARLORDS)WARLORDS[k].act={...WSK[k][0],cd:0};
async function useWarlordSkill(target){`);
// 2. replace use logic
const a=s.indexOf("async function useWarlordSkill(target){");const b=s.indexOf("\n}\n",a);
s=s.slice(0,a)+`async function useWarlordSkill(target){
  if(ui.casting||wskState(ui.wsUsed)!=='ready')return;ui.casting=true;
  const W=WARLORDS[st.wl]||WARLORDS.asten;const S=curWsk();const fx=[];const pw=wlPow(st.wl);
  ui.targeting=false;ui.wsUsed++;renderBattle();await cutIn({side:'p',img:'k_'+W.art,tag:'지휘관 스킬 '+ui.wsUsed,name:S.n,desc:S.d,kind:'wl',ms:800,snd:'whoosh'});
  const enemies=()=>{const o=[];eachUnit(st,'e',u=>{if(u.hp>0)o.push(u)});return o};
  const allies=()=>{const o=[];eachUnit(st,'p',u=>{if(u.hp>0)o.push(u)});return o};
  const elOf=u=>document.getElementById('u'+u.uid);
  const cmdHeal=h=>{h=Math.min(h,st.cmd.p.max-st.cmd.p.hp);if(h>0){st.cmd.p.hp+=h;fx.push({to:'cmd-p',dmg:h,k:'heal'})}};
  switch(S.id){
    case 'thunder':{const el=elOf(target);if(el)strikeFx(el);hitUnit(st,target,3+pw,fx);break}
    case 'meteor':{const el=elOf(target);if(el){strikeFx(el);burstFx(el,'fireball')}hitUnit(st,target,5+pw,fx);break}
    case 'curse':{target.atk=Math.max(0,target.atk-2-pw);target.poison=Math.max(target.poison,2+pw);fx.push({to:'u'+target.uid,txt:'공격 -'+(2+pw)+' · 독 '+(2+pw),k:'info',fxk:'curse'});break}
    case 'vines':{laneWave('e',target,'poison');laneUnits(st,'e',target).forEach(t=>{hitUnit(st,t,1+pw,fx);if(t.hp>0){t.frozen=true;fx.push({to:'u'+t.uid,txt:'',k:'info',fxk:'ice'})}});break}
    case 'bless':{allies().forEach(u=>{const h=Math.min(2+pw,u.max-u.hp);if(h>0){u.hp+=h;fx.push({to:'u'+u.uid,dmg:h,k:'heal'})}});const c=document.getElementById('cmd-p');if(c)burstFx(c,'');break}
    case 'wild':{allies().forEach(u=>{const a=1+(wlLv(st.wl)>=7?1:0);u.atk+=a;fx.push({to:'u'+u.uid,txt:'공격 +'+a,k:'info',fxk:'rage'})});break}
    case 'rally':summonP('archer_0',2,fx,'back');break;
    case 'grove':summonP('oakwood_2',1,fx,'front');break;
    case 'legion':{summonP('skel_0',3,fx,'front');enemies().forEach(t=>{t.poison=Math.max(t.poison,1+pw);fx.push({to:'u'+t.uid,txt:'독 '+(1+pw),k:'info',fxk:'curse'})});break}
    case 'storm':enemies().forEach(t=>{const el=elOf(t);if(el)strikeFx(el);hitUnit(st,t,2+pw,fx)});break;
    case 'quake':enemies().forEach(t=>{hitUnit(st,t,1+pw,fx);if(t.hp>0){t.frozen=true;fx.push({to:'u'+t.uid,txt:'',k:'info',fxk:'ice'})}});break;
    case 'doom':{enemies().forEach(t=>{const el=elOf(t);if(el)burstFx(el,'fireball');hitUnit(st,t,2+pw,fx)});hitCmd(st,'e',3+pw,fx,null);break}
    case 'firewall':{laneWave('e',target,'fire');laneUnits(st,'e',target).forEach(t=>hitUnit(st,t,3+pw,fx));break}
    case 'hunt':{const es=enemies().sort(()=>Math.random()-.5).slice(0,3);es.forEach(t=>{const el=elOf(t);if(el)strikeFx(el);hitUnit(st,t,2+pw,fx)});break}
    case 'drain':{const before=target.hp;const el=elOf(target);if(el)burstFx(el,'');hitUnit(st,target,4+pw,fx);cmdHeal(Math.max(0,before-Math.max(0,target.hp)));break}
    case 'aegis':allies().forEach(u=>{if(!u.armor){u.armor=true;fx.push({to:'u'+u.uid,txt:'철갑',k:'info',fxk:'shield'})}});break;
    case 'prayer':{cmdHeal(6+2*pw);allies().forEach(u=>{u.max+=2;u.hp+=2;fx.push({to:'u'+u.uid,dmg:2,k:'heal'})});break}
    case 'roar':allies().forEach(u=>{u.atk+=2;u.max+=2;u.hp+=2;fx.push({to:'u'+u.uid,txt:'공격 +2 · 체력 +2',k:'info',fxk:'rage'})});break;
  }
  ui.targeting=false;cleanup(st,fx);qp('skill');track('warlord_skill',{id:st.wl,n:ui.wsUsed});sfx('cmd');
  const cp=document.getElementById('cmd-p');if(cp){rigPlay(cp.querySelector('.cbody img'),'cast',700);skillCall(cp,S.n);const b2=cp.querySelector('.cbody img');if(b2)b2.animate([{filter:'brightness(1)',transform:'scale(1)'},{filter:'brightness(2.2) drop-shadow(0 0 16px #ffd667)',transform:'scale(1.12) translateY(-6px)'},{filter:'brightness(1)',transform:'scale(1)'}],{duration:700})}
  doFx(fx).then(()=>{ui.casting=false;renderBattle();if(st.over&&ui.resolve)ui.resolve({type:'pass'})});
`+s.slice(b);
// 3. battle state
rep("reels:null,skillCd:1,targeting:false,","reels:null,wsUsed:0,targeting:false,");
rep("    if(ui.skillCd>0)ui.skillCd--;\n","");
rep("if(ui.skillCd===0&&st.round>=2)tutTip('wlskill','<b>지휘관 스킬</b>오른쪽 아래 둥근 버튼이 빛나면 지휘관 스킬을 쓸 수 있어요. 지휘관마다 ","if(wskState(ui.wsUsed)==='ready')tutTip('wlskill','<b>지휘관 스킬</b>오른쪽 아래 둥근 버튼이 빛나면 지휘관 스킬을 쓸 수 있어요. 스킬은 3개, 한 판에 한 번씩 순서대로 써요. 지휘관마다 ");
// targeting refs
s=s.split("(WARLORDS[st.wl]||WARLORDS.asten).act").join("curWsk()");
s=s.split("(WARLORDS[st.wl]||{act:{}}).act").join("curWsk()");
// skill buttons
const oldBtn=s.slice(s.indexOf('<div class="bside"><button class="btn sub skillbtn" id="bSkill"'),s.indexOf('</button>',s.indexOf('id="bSkill"'))+9);
s=s.split(oldBtn).join('<div class="bside"><div class="wskrow">${wskButtons()}</div>');
rep("ui.skillCd,ui.targeting,descTxt","ui.wsUsed,st.round,ui.targeting,descTxt");
rep("    bind('#bSkill',()=>{","    BD.bot.querySelectorAll('[data-wsk]').forEach(b=>b.onclick=()=>{const i=+b.dataset.wsk,S=wskList(st.wl)[i],stt=wskState(i);if(stt!=='ready'||ui.phase!=='choose'){ui.info=`<b style=\"color:#ffd667\">스킬 ${i+1} · ${S.n}</b><br>${S.d}<br><span style=\"opacity:.7\">${stt==='used'?'이번 판에 이미 썼어요':stt==='lock'?'지휘관 Lv'+WSK_LV[i]+'에 열려요':stt==='queue'?'앞 스킬을 먼저 써야 해요':stt==='wait'?wskTurn(i)+'턴부터 쓸 수 있어요':'내 차례에 쓸 수 있어요'}</span>`;renderBattle();return}\n      const A=S;if(A.target==='none'){useWarlordSkill(null);return}let any=false;eachUnit(st,'e',()=>any=true);if(!any)return toast('대상이 될 적 유닛이 없어요');ui.targeting=!ui.targeting;ui.sel=-1;renderBattle()});\n    bind('#bSkillX',()=>{");
rep("function autoPlay(){",`function wskButtons(){const L=wskList(st.wl);return L.map((S,i)=>{const stt=wskState(i);const big=i===Math.min(ui.wsUsed,2)&&stt!=='used';
  const lab=stt==='used'?'✓':stt==='lock'?'🔒':stt==='wait'?wskTurn(i):stt==='queue'?wskTurn(i):'';
  return \`<button class="wsk \${stt} \${big?'big':''} \${ui.targeting&&big?'tg':''}" data-wsk="\${i}" \${ui.phase!=='choose'&&stt==='ready'?'data-off="1"':''}><span class="wn">\${i+1}</span>\${lab!==''?\`<b>\${lab}</b>\`:''}\${big?\`<small>\${S.n}</small>\`:''}</button>\`}).join('')}
function autoPlay(){`);
// auto mode: use ready no-target skill too
rep("const p=aiChoose(st,'p',ui.hand,1);if(p)ui.resolve","if(wskState(ui.wsUsed)==='ready'&&!ui.casting){const S=curWsk();let tg=null;if(S.target==='unit'){let b=null;eachUnit(st,'e',u=>{if(!b||effAtk(st,u)+u.hp>effAtk(st,b)+b.hp)b=u});tg=b}else if(S.target==='lane'){let bl=-1,bn=0;for(let l=0;l<LANES;l++){const n=laneUnits(st,'e',l).length;if(n>bn){bn=n;bl=l}}tg=bl>=0?bl:null}if(S.target==='none'||tg!==null){useWarlordSkill(tg);setTimeout(autoPlay,1600/SPEED);return}}const p=aiChoose(st,'p',ui.hand,1);if(p)ui.resolve");
// warlord screen
rep("3레벨마다 스킬 강화, 10레벨에 쿨타임 -1","3레벨마다 스킬 위력 +1 · Lv10에 3번 스킬 1턴 빨리");
rep('<div class="wl"><b style="color:#ffd667">${W.act.n}</b> (${W.act.cd}턴) ${W.act.d}</div>','<div class="wsl">${wskList(id).map((S,i)=>`<div class="${wlLv(id)<WSK_LV[i]?\'off\':\'\'}"><span class="wsn">${i+1}</span><b>${S.n}</b> <small>${WSK_TURN[i]}턴~${wlLv(id)<WSK_LV[i]?\' · 🔒Lv\'+WSK_LV[i]:\'\'}</small><br><span class="wsd">${S.d}</span></div>`).join(\'\')}</div>');
rep("const VERSION='v2.3 베타';","const VERSION='v2.4 베타';");
rep('</style>',`
/* v2.4 지휘관 스킬 3개 */
.b2 .bbot2 .bside{bottom:8px!important}
.wskrow{display:flex;align-items:flex-end;gap:6px}
.wsk{position:relative;width:46px;height:46px;border-radius:50%;border:2.5px solid #ffffff55;background:radial-gradient(circle at 50% 35%,#3a3270,#15122c);color:#fff;font-family:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 3px 8px #000a}
.wsk .wn{position:absolute;top:-4px;left:-4px;width:17px;height:17px;border-radius:50%;background:#16122a;border:1.5px solid #ffd66799;font-size:10px;line-height:14px}
.wsk b{font-size:18px;text-shadow:0 2px 0 #000}
.wsk small{font-size:10px;line-height:1.1;max-width:84px;text-align:center;margin-top:2px}
.wsk.big{width:92px;height:92px}
.wsk.big:before{content:"";width:30px;height:30px;background:url(assets/i_bolt.webp?v=9) center/contain no-repeat;filter:drop-shadow(0 2px 2px #000)}
.wsk.big b{font-size:24px}
.wsk.ready{border-color:#ffd667;background:radial-gradient(circle at 50% 35%,#7a68d8,#2b2360);animation:wskr 1.2s ease-in-out infinite}
@keyframes wskr{50%{box-shadow:0 0 0 4px #ffd66744,0 0 22px #ffd667}}
.wsk.ready[data-off]{animation:none;filter:brightness(.7)}
.wsk.tg{border-color:#ff6b6b;background:radial-gradient(circle at 50% 35%,#d85a68,#5a1424)}
.wsk.wait,.wsk.queue{filter:grayscale(.5) brightness(.75)}
.wsk.lock{filter:grayscale(1) brightness(.55)}
.wsk.used{filter:grayscale(1) brightness(.45)}
.wsk.used b{color:#7dffa1}
.wsl{display:flex;flex-direction:column;gap:3px;margin-top:3px;font-size:12px}
.wsl>div{background:#0004;border-radius:8px;padding:3px 6px}
.wsl>div.off{opacity:.5}
.wsl .wsn{display:inline-block;width:16px;height:16px;border-radius:50%;background:#ffd667;color:#2b1a00;text-align:center;font-size:10px;line-height:16px;margin-right:3px;font-weight:800}
.wsl b{color:#ffd667}.wsl small{opacity:.7}.wsl .wsd{opacity:.85;font-size:11px}
</style>`);
if(/skillCd|wlCd\(/.test(s))throw new Error('leftover: '+s.match(/.{60}(skillCd|wlCd\().{60}/)[0]);
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
