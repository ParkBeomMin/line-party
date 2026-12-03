/* ===================== 버전(등급) 데이터 ===================== */
const VNAMES={
  shield:['토르크','철벽 토르크','성문지기 토르크','불굴의 토르크'],
  sword:['레나','칼바람 레나','홍련검 레나','검성 레나'],
  archer:['피오','연발궁 피오','태엽궁 피오','천공 사수 피오'],
  poison:['니즈','독쟁이 니즈','연금술사 니즈','역병 여왕 니즈'],
  frost:['프리아','눈송이 프리아','서리꽃 프리아','빙하의 프리아'],
  priest:['루미','햇살 루미','성광 루미','태양의 성녀 루미'],
  berserk:[null,'그롬','전쟁광 그롬','대족장 그롬'],
  bear:[null,'바루','고목 수호자 바루','황금숲 바루'],
  sniper:[null,'실바','달그림자 실바','별사수 실바'],
  fire:[null,'이그나','불새 이그나','불사조 여제 이그나'],
  drum:[null,'둥둥','룬북 둥둥','대지울림 둥둥'],
  knight:[null,null,'아델','성기사 아델'],
  bolt:[null,null,'볼트','뇌제 볼트'],
  necro:[null,null,'모르가','망자의 여왕 모르가'],
  dragon:[null,null,null,'이그니르'],
  skel:['해골']
};
const EX={
  shield:{id:'guard',d:'수호: 같은 라인 뒷줄 아군이 받는 피해 -1'},
  sword:{id:'double',d:'연속 베기: 한 턴에 2번 공격'},
  archer:{id:'volley',d:'일제 사격: 옆 라인 적 1명에게도 1 피해'},
  poison:{id:'plague',d:'역병: 같은 라인 적 모두에게 독'},
  frost:{id:'blizzard',d:'눈보라: 같은 라인 적 모두 빙결'},
  priest:{id:'sanctuary',d:'성역: 치유할 때 모든 아군 1 추가 회복'},
  berserk:{id:'lifesteal',d:'피의 갈증: 준 피해만큼 체력 회복'},
  bear:{id:'regrow',d:'재생: 내 턴마다 체력 2 회복'},
  sniper:{id:'crit',d:'별의 화살: 지휘관에게 2배 피해'},
  fire:{id:'burn',d:'화상: 맞은 적 모두 독 1'},
  drum:{id:'warsong',d:'전쟁의 노래: 앞뒤 줄 모든 아군 공격 +1'},
  knight:{id:'reforge',d:'재무장: 내 턴마다 철갑 회복'},
  bolt:{id:'storm',d:'폭풍: 내 턴마다 무작위 적 유닛에 2 피해'},
  necro:{id:'legion',d:'망자의 군단: 소환 4회, 해골 ★2'},
  dragon:{id:'breath',d:'화염 숨결: 놓을 때 같은 라인 적 전부 2 피해'}
};
const TIER_CARD_M=[1,.7,.45,.3],TIER_GOLD_M=[1,1.5,2.2,3.2];
const EVO=[{need:20,get:3,gold:100},{need:24,get:2,gold:300},{need:12,get:1,gold:800}];
const EVO_LEAGUE=1; // 청동 리그부터 진화 가능
const VC={};
const vid=(b,t)=>b+'_'+t;
const baseOf=id=>id.split('_')[0];
const tierOf=id=>+id.split('_')[1];
function V(id){
  if(VC[id])return VC[id];
  const b=baseOf(id),t=tierOf(id),H=HEROES[b],d=Math.max(0,t-H.rar);
  const sv=H.sv?H.sv+d:0;
  const o={id,base:b,tier:t,name:VNAMES[b][t]||H.name,cls:H.cls,skill:H.skill,sv,
    atk:H.atk?H.atk+Math.ceil(H.atk*.4*d):0,hp:H.hp+Math.ceil(H.hp*.45*d),
    ex:t===3&&EX[b]?EX[b].id:null,exd:EX[b]?EX[b].d:'',token:!!H.token,
    desc:H.sv&&d?H.desc.replace(String(H.sv),String(sv)):H.desc};
  return VC[id]=o;
}
function versionsOf(b){const out=[];for(let t=HEROES[b].rar;t<=3;t++)out.push(vid(b,t));return out}
function artOf(id){const b=baseOf(id),t=tierOf(id);return t===HEROES[b].rar?'h_'+b:'h_'+b+'_'+t}
function toVid(b,t){return vid(b,Math.max(HEROES[b].rar,Math.min(3,t)))}

/* ===================== 전투 규칙 ===================== */
let UID=1;
const emptyBoard=()=>Array.from({length:COLS},()=>Array(LANES).fill(null));
function baseStats(id,lv,star){
  const v=V(id);let a=v.atk?v.atk+Math.floor((lv-1)/2):0,h=v.hp+(lv-1);
  if(star===2){a+=Math.ceil(a*.5);h+=Math.ceil(h*.5)}
  if(star>=3){a*=2;h*=2}
  return {a,h};
}
function skillVal(u){return V(u.key).sv+(u.star-1)+Math.floor((u.lv-1)/3)}
function makeUnit(card,side){
  const b=baseStats(card.key,card.lv,card.star);const v=V(card.key);
  return {uid:UID++,key:card.key,lv:card.lv,star:card.star,side,atk:b.a,hp:b.h,max:b.h,bonus:0,frozen:false,poison:0,armor:v.skill==='armor',charges:v.skill==='necro'?(v.ex==='legion'?4:2):0};
}
const foeOf=s=>s==='p'?'e':'p';
function eachUnit(st,side,fn){for(let r=0;r<COLS;r++)for(let l=0;l<LANES;l++){const u=st.board[side][r][l];if(u)fn(u,r,l)}}
function findPos(st,u){for(let r=0;r<COLS;r++)for(let l=0;l<LANES;l++)if(st.board[u.side][r][l]===u)return [r,l];return null}
function effAtk(st,u){
  let a=u.atk+u.bonus;const pos=findPos(st,u);if(!pos)return a;
  eachUnit(st,u.side,(o,r)=>{if(o===u)return;const ov=V(o.key);if(ov.skill!=='drum')return;if(ov.ex==='warsong'||r===pos[0])a+=skillVal(o)});
  return a;
}
function canAttack(st,u,r,l){
  const v=V(u.key);if(v.cls==='support')return false;
  if(v.cls==='melee'&&r===1&&v.skill!=='flying'&&st.board[u.side][0][l])return false;
  return true;
}
function hitCmd(st,side,dmg,fx){
  if(st.passive==='iron'&&side==='e')dmg=Math.max(0,dmg-1);
  st.cmd[side].hp=Math.max(0,st.cmd[side].hp-dmg);fx.push({to:'cmd-'+side,dmg,k:'dmg'});
  return dmg;
}
function hitUnit(st,t,dmg,fx){
  const v=V(t.key);
  if(t.armor&&dmg>0){t.armor=false;fx.push({to:'u'+t.uid,txt:'철갑!',k:'info'});return 0}
  if(v.skill==='block')dmg=Math.max(0,dmg-skillVal(t));
  const pos=findPos(st,t);
  if(pos&&pos[0]===1){const f=st.board[t.side][0][pos[1]];if(f&&V(f.key).ex==='guard'&&dmg>0){dmg=Math.max(0,dmg-1)}}
  t.hp-=dmg;fx.push({to:'u'+t.uid,dmg,k:'dmg'});
  if(v.skill==='rage'&&t.hp>0&&dmg>0){t.atk+=1;fx.push({to:'u'+t.uid,txt:'분노 +1',k:'info'})}
  return dmg;
}
function cleanup(st,fx){
  const dead=[];
  for(const side of ['p','e'])for(let r=0;r<COLS;r++)for(let l=0;l<LANES;l++){
    const u=st.board[side][r][l];if(u&&u.hp<=0){st.board[side][r][l]=null;dead.push({u,r,l})}
  }
  for(const d of dead){
    if(d.u.side==='e')st.kills=(st.kills||0)+1;
    fx.push({to:'cell-'+d.u.side+'-'+d.r+'-'+d.l,txt:'쓰러짐',k:'info'});
    if(baseOf(d.u.key)==='skel')continue;
    let nec=null;eachUnit(st,d.u.side,o=>{if(!nec&&V(o.key).skill==='necro'&&o.charges>0)nec=o});
    if(nec&&!st.board[d.u.side][d.r][d.l]){nec.charges--;const strong=V(nec.key).ex==='legion';st.board[d.u.side][d.r][d.l]=makeUnit({key:'skel_0',lv:strong?3:1,star:strong?2:1},d.u.side);fx.push({to:'cell-'+d.u.side+'-'+d.r+'-'+d.l,txt:'해골 소환',k:'info'})}
  }
  if(st.cmd.p.hp<=0||st.cmd.e.hp<=0)st.over=true;
}
function place(st,side,card,r,l){
  const fx=[];const foe=foeOf(side);
  let u=st.board[side][r][l],merged=false;
  if(u){u.star=Math.min(3,u.star+card.star);const b=baseStats(u.key,u.lv,u.star);u.atk=b.a;u.max=b.h;u.hp=b.h;u.poison=0;u.frozen=false;merged=true;fx.push({to:'u'+u.uid,txt:'합체! ★'+u.star,k:'info'})}
  else{u=makeUnit(card,side);st.board[side][r][l]=u;if(side==='p'&&st.passive==='venom')u.poison=1}
  const v=V(u.key);
  if(v.skill==='charge'){const t=st.board[foe][0][l]||st.board[foe][1][l];if(t)hitUnit(st,t,skillVal(u),fx);else hitCmd(st,foe,skillVal(u),fx)}
  if(v.skill==='chain')eachUnit(st,foe,t=>hitUnit(st,t,skillVal(u),fx));
  if(v.ex==='breath'){[st.board[foe][0][l],st.board[foe][1][l]].filter(Boolean).forEach(t=>hitUnit(st,t,2,fx));fx.push({to:'u'+u.uid,txt:'화염 숨결!',k:'info'})}
  cleanup(st,fx);
  return {u,fx,merged};
}
function* attackPhase(st,side){
  const foe=foeOf(side);
  for(let l=0;l<LANES;l++)for(let r=0;r<COLS;r++){
    if(st.over)return;
    const u=st.board[side][r][l];if(!u||u.hp<=0)continue;
    const v=V(u.key);const fx=[];
    if(u.frozen){u.frozen=false;fx.push({to:'u'+u.uid,txt:'얼어붙음',k:'info'});yield {t:'skip',from:u.uid,fx};continue}
    if(v.skill==='heal'){
      let best=null,bd=0;eachUnit(st,side,o=>{const d=o.max-o.hp;if(d>bd){bd=d;best=o}});
      const hv=skillVal(u);
      if(best){const h=Math.min(hv,best.max-best.hp);best.hp+=h;fx.push({to:'u'+best.uid,dmg:h,k:'heal'})}
      else if(st.cmd[side].hp<st.cmd[side].max){st.cmd[side].hp=Math.min(st.cmd[side].max,st.cmd[side].hp+1);fx.push({to:'cmd-'+side,dmg:1,k:'heal'})}
      if(v.ex==='sanctuary')eachUnit(st,side,o=>{if(o.hp<o.max&&o!==best){o.hp+=1;fx.push({to:'u'+o.uid,dmg:1,k:'heal'})}});
      if(fx.length)yield {t:'heal',from:u.uid,side,fx};
      continue;
    }
    if(!canAttack(st,u,r,l))continue;
    const times=v.ex==='double'?2:1;
    let acted=false;
    for(let k=0;k<times;k++){
      if(st.over||u.hp<=0)break;
      const atk=effAtk(st,u);if(atk<=0)break;
      const front=st.board[foe][0][l],back=st.board[foe][1][l];
      const enemies=[front,back].filter(Boolean);
      if(v.skill==='pierce'){
        if(enemies.length)enemies.forEach(t=>{hitUnit(st,t,atk,fx);if(v.ex==='burn'&&t.hp>0)t.poison=Math.max(t.poison,1)});else hitCmd(st,foe,atk,fx);
        acted=true;
      }else{
        const order=(v.skill==='snipe'?[back,front]:[front,back]).filter(Boolean);
        const meleeGround=v.cls==='melee'&&v.skill!=='flying';
        let t=null;
        if(order.length){t=order.find(x=>!(meleeGround&&V(x.key).skill==='flying'));if(!t){if(!acted)fx.push({to:'u'+u.uid,txt:'닿지 않음',k:'info'});break}}
        if(t){
          const dealt=hitUnit(st,t,atk,fx);acted=true;
          if(v.ex==='lifesteal'&&dealt>0){const h=Math.min(dealt,u.max-u.hp);if(h>0){u.hp+=h;fx.push({to:'u'+u.uid,dmg:h,k:'heal'})}}
          if(v.skill==='poison'){const tg=v.ex==='plague'?enemies:[t];tg.forEach(x=>{if(x.hp>0)x.poison=Math.max(x.poison,skillVal(u))})}
          if(v.skill==='freeze'){const tg=v.ex==='blizzard'?enemies:[t];tg.forEach(x=>{if(x.hp>0)x.frozen=true})}
          if(V(t.key).skill==='thorns')hitUnit(st,u,skillVal(t),fx);
          if(v.ex==='volley'){const side2=[l-1,l+1].filter(x=>x>=0&&x<LANES).flatMap(x=>[st.board[foe][0][x],st.board[foe][1][x]]).filter(Boolean);if(side2.length)hitUnit(st,side2[Math.floor(Math.random()*side2.length)],1,fx)}
        }else{hitCmd(st,foe,v.ex==='crit'?atk*2:atk,fx);acted=true}
      }
      cleanup(st,fx);
    }
    if(acted||fx.length)yield {t:acted?'atk':'skip',from:u.uid,side,fx};
  }
}
function startTurnEffects(st,side){
  const fx=[];const foe=foeOf(side);
  eachUnit(st,side,u=>{if(u.poison>0){u.poison--;u.hp-=1;fx.push({to:'u'+u.uid,dmg:1,k:'dmg'})}});
  eachUnit(st,side,u=>{if(u.hp<=0)return;const x=V(u.key).ex;
    if(x==='regrow'&&u.hp<u.max){const h=Math.min(2,u.max-u.hp);u.hp+=h;fx.push({to:'u'+u.uid,dmg:h,k:'heal'})}
    if(x==='reforge'&&!u.armor){u.armor=true;fx.push({to:'u'+u.uid,txt:'재무장',k:'info'})}
    if(x==='storm'){const es=[];eachUnit(st,foe,e=>{if(e.hp>0)es.push(e)});if(es.length)hitUnit(st,es[Math.floor(Math.random()*es.length)],2,fx)}
  });
  if(side==='e'&&st.passive==='warlord'){st.eTurns=(st.eTurns||0)+1;if(st.eTurns%3===0)eachUnit(st,'e',u=>{u.bonus+=1;fx.push({to:'u'+u.uid,txt:'공격 +1',k:'info'})})}
  cleanup(st,fx);
  return fx;
}
function drawHand(deck,lvs){
  const reels=[];for(let i=0;i<3;i++)reels.push(deck[Math.floor(Math.random()*deck.length)]);
  const cnt={};reels.forEach(k=>cnt[k]=(cnt[k]||0)+1);
  return {reels,hand:Object.keys(cnt).map(k=>({key:k,star:cnt[k],lv:lvs[k]||1}))};
}
function validCells(st,side,card){
  const out=[];for(let r=0;r<COLS;r++)for(let l=0;l<LANES;l++){const u=st.board[side][r][l];if(!u||(u.key===card.key&&u.star<3))out.push([r,l])}
  return out;
}

