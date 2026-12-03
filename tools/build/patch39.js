const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,110));s=s.split(a).join(b)};
const rep1=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw new Error('count '+n+': '+a.slice(0,90));s=s.replace(a,b)};
// ---------- heroes
rep1("  frog:{fac:'wild',name:'개구리'",`  theo:{fac:'bastion',name:'테오',cls:'melee',rar:1,atk:3,hp:7,skill:'shatter',sv:2,desc:'파쇄: 철갑·무적을 깨뜨리고, 깨뜨리면 피해 +2',look:{}},
  lucia:{fac:'bastion',name:'루시아',cls:'magic',rar:1,atk:2,hp:5,skill:'sunheal',sv:1,desc:'햇살: 공격할 때마다 같은 줄 아군 모두 1 회복',look:{}},
  bas:{fac:'bastion',name:'바스',cls:'ranged',rar:1,atk:3,hp:4,skill:'cmdshot',sv:1,desc:'지휘관 저격: 적 유닛을 맞힐 때 적 지휘관에게도 1 피해',look:{}},
  emma:{fac:'bastion',name:'엠마',cls:'support',rar:1,atk:0,hp:7,skill:'aegis',sv:1,desc:'등불의 가호: 같은 줄 다른 아군이 받는 피해 -1 (합체하면 -2)',look:{}},
  toma:{fac:'wild',name:'밤톨',cls:'melee',rar:1,atk:2,hp:8,skill:'grow',sv:1,desc:'성장: 내 턴마다 최대 체력과 체력 +1 (5번까지)',look:{}},
  ria:{fac:'wild',name:'리아',cls:'ranged',rar:1,atk:2,hp:5,skill:'viper',sv:2,desc:'독사 사냥: 독이 없는 적을 먼저 노리고 독 2를 건다',look:{}},
  urk:{fac:'wild',name:'우르',cls:'melee',rar:1,atk:3,hp:6,skill:'bloodlust',sv:2,desc:'피의 사냥: 적을 쓰러뜨리면 공격 +2, 체력 2 회복',look:{}},
  miru:{fac:'wild',name:'미루',cls:'magic',rar:1,atk:2,hp:5,skill:'frostnova',sv:0,desc:'서리 폭발: 놓을 때 같은 줄 적 모두 빙결',look:{}},
  rag:{fac:'ember',name:'라그',cls:'melee',rar:1,atk:3,hp:6,skill:'reckless',sv:2,desc:'무모: 공격 피해 +2, 공격할 때마다 자신도 1 피해',look:{}},
  rio:{fac:'ember',name:'리오',cls:'ranged',rar:1,atk:2,hp:4,skill:'firebomb',sv:1,desc:'화염병: 맞은 적 뒤의 적에게도 1 피해, 둘 다 독 1',look:{}},
  kaya:{fac:'ember',name:'카야',cls:'magic',rar:1,atk:2,hp:5,skill:'overheat',sv:1,desc:'과열: 공격할 때마다 공격 +1 (3번까지)',look:{}},
  gor:{fac:'ember',name:'고르',cls:'support',rar:1,atk:0,hp:7,skill:'warcry',sv:1,desc:'전쟁 함성: 놓을 때 아군 모두 공격 +1, 아군이 쓰러질 때마다 무작위 아군 공격 +1',look:{}},
  frog:{fac:'wild',name:'개구리'`);
rep1("desc:'화약고: 무너지면 같은 줄 적 전체에 3 피해',look:{}},",`desc:'화약고: 무너지면 같은 줄 적 전체에 3 피해',look:{}},
  wall:{fac:'bastion',name:'성벽',cls:'building',fixed:true,rar:0,atk:0,hp:13,skill:'block',sv:1,desc:'성벽: 받는 피해가 1 줄어든다',look:{}},
  catapult:{fac:'bastion',name:'투석기',cls:'building',fixed:true,rar:1,atk:0,hp:8,skill:'catapult',sv:1,desc:'투석: 내 턴마다 적 지휘관에게 1 피해',look:{}},
  shroom:{fac:'wild',name:'버섯 고리',cls:'building',fixed:true,rar:1,atk:0,hp:8,skill:'shroom',sv:1,desc:'포자 고리: 내 턴마다 같은 줄 적 모두 독 1',look:{}},
  vinewall:{fac:'wild',name:'덩굴 벽',cls:'building',fixed:true,rar:0,atk:0,hp:10,skill:'snare',sv:0,desc:'휘감기: 나를 때린 근접 적은 다음 공격을 못 한다',look:{}},
  lavapit:{fac:'ember',name:'용암 구덩이',cls:'building',fixed:true,rar:1,atk:0,hp:7,skill:'lavapit',sv:1,desc:'용암: 내 턴마다 같은 줄 적 모두 1 피해',look:{}},
  totem:{fac:'ember',name:'저주 토템',cls:'building',fixed:true,rar:2,atk:0,hp:9,skill:'totem',sv:1,desc:'저주 토템: 내 턴마다 같은 줄 맨 앞 적 공격 -1 (1 아래로는 안 내려감)',look:{}},`);
// ---------- version names
rep1("velze:[null,null,null,'벨제'],frog:['개구리'],","velze:[null,null,null,'벨제'],frog:['개구리'],\n  theo:[null,'테오','창기사 테오','천공의 창 테오'],lucia:[null,'루시아','햇살 마법사 루시아','태양의 사제 루시아'],bas:[null,'바스','파수 궁수 바스','독수리 사수 바스'],emma:[null,'엠마','등불지기 엠마','수호의 성녀 엠마'],\n  toma:[null,'밤톨','단단한 밤톨','고목의 수호자 밤톨'],ria:[null,'리아','독사 사냥꾼 리아','독사의 여왕 리아'],urk:[null,'우르','멧돼지 전사 우르','멧돼지 왕 우르'],miru:[null,'미루','서리 여우 미루','설원의 무녀 미루'],\n  rag:[null,'라그','처형검 라그','업화의 집행자 라그'],rio:[null,'리오','폭탄 도깨비 리오','화염 마왕 리오'],kaya:[null,'카야','용암술사 카야','화산의 여제 카야'],gor:[null,'고르','피의 주술사 고르','혼불의 대주술사 고르'],");
rep1("powder:['화약고'],","powder:['화약고'],wall:['성벽'],catapult:[null,'투석기'],shroom:[null,'버섯 고리'],vinewall:['덩굴 벽'],lavapit:[null,'용암 구덩이'],totem:[null,null,'저주 토템'],");
// ---------- legendary awakening skills (reuse existing ids)
rep1("velze:{id:'setatk',d:'쇠약: 맞은 적(전설 제외)의 공격력을 1로 만든다'}","velze:{id:'setatk',d:'쇠약: 맞은 적(전설 제외)의 공격력을 1로 만든다'},\n  theo:{id:'reforge',d:'천공의 갑주: 내 턴마다 철갑 회복'},lucia:{id:'storm',d:'태양 광선: 내 턴마다 무작위 적 유닛에 2 피해'},bas:{id:'pierceshot',d:'관통 화살: 줄의 두 번째 적도 함께 맞힌다'},emma:{id:'moonlight',d:'성녀의 등불: 내 턴마다 모든 아군 체력 1 회복'},\n  toma:{id:'regrow',d:'고목의 재생: 내 턴마다 체력 2 회복'},ria:{id:'plague',d:'독사의 둥지: 같은 라인 적 모두에게 독'},urk:{id:'lifesteal',d:'멧돼지 왕의 포식: 준 피해만큼 체력 회복'},miru:{id:'volley',d:'얼음 파편: 옆 라인 적 1명에게도 1 피해'},\n  rag:{id:'crit',d:'집행: 지휘관에게 2배 피해'},rio:{id:'breath',d:'대폭발: 놓을 때 같은 라인 적 전부 2 피해'},kaya:{id:'charge3',d:'분화: 3번째 공격마다 2배 피해'},gor:{id:'lightbless',d:'혼불: 내 턴마다 모든 아군 체력 1 회복'}");
// ---------- league unlocks
rep("un:['bear','bron','bush','koko','pin']","un:['bear','bron','bush','koko','pin','wall','toma','ria']");
rep("un:['sniper','toto','powder','hart','leon']","un:['sniper','toto','powder','hart','leon','theo','urk','rio']");
rep("un:['drum','laila','watchtower','mog','nora','zak']","un:['drum','laila','watchtower','mog','nora','zak','lucia','vinewall','kaya']");
rep("un:['knight','pipi','volka','altar','berk','miel','mei']","un:['knight','pipi','volka','altar','berk','miel','mei','bas','miru','catapult']");
rep("un:['bolt','raven','elia','lifetree','luna','godwin','graul']","un:['bolt','raven','elia','lifetree','luna','godwin','graul','emma','gor','shroom','lavapit']");
rep("un:['necro','oakwood','kael','cecil','obel']","un:['necro','oakwood','kael','cecil','obel','totem']");
// ---------- merge profiles
rep1("const TANK_SK=['block','root','armor','thorns','bulwark','counter','forge'],DPS_SK=['charge','rage','execute','hunt','lance','assassin','bleed','flying','radiant','siege'];","const TANK_SK=['block','root','armor','thorns','bulwark','counter','forge','grow'],DPS_SK=['charge','rage','execute','hunt','lance','assassin','bleed','flying','radiant','siege','shatter','bloodlust','reckless'];");
rep1("sylphia:['healall','아군 전체 2 회복']};","sylphia:['healall','아군 전체 2 회복'],theo:['armorself','자신에게 철갑'],emma:['healall','아군 전체 2 회복'],toma:['fullheal','체력 전부 회복'],ria:['poisonlane','같은 줄 적 전체 독 2'],miru:['freezefront','같은 줄 맨 앞 적 빙결'],gor:['inspire','같은 줄 아군 공격 +1'],urk:['rage2','공격 +2']};");
// ---------- hitUnit: aegis
rep1("  const pos=findPos(st,t);\n  if(pos&&pos[0]>=1){","  const pos=findPos(st,t);\n  if(pos&&dmg>0&&v.cls!=='building'){let ag=0,ao=null;laneUnits(st,t.side,pos[1]).forEach(o=>{if(o!==t&&o.hp>0&&VU(o).skill==='aegis'&&Math.min(2,o.star)>ag){ag=Math.min(2,o.star);ao=o}});if(ag){dmg=Math.max(0,dmg-ag);fx.push({to:'u'+ao.uid,txt:'가호',k:'info',fxk:'shield'})}}\n  if(pos&&pos[0]>=1){");
// ---------- place: frostnova, warcry
rep1("  if(v.skill==='chain')eachUnit(","  if(v.skill==='frostnova'&&!merged){fx.push({to:'u'+u.uid,txt:'서리 폭발!',k:'info',fxk:'ice'});laneUnits(st,foe,l).forEach(t=>{if(canAffect(t)){t.frozen=true;fx.push({to:'u'+t.uid,txt:'빙결',k:'info',fxk:'ice'})}})}\n  if(v.skill==='warcry'&&!merged){fx.push({to:'u'+u.uid,txt:'전쟁 함성!',k:'info',fxk:'rage'});const wv=Math.min(2,skillVal(u));eachUnit(st,side,o=>{if(o!==u&&o.hp>0&&['melee','ranged','magic'].includes(V(o.key).cls)){o.atk+=wv;fx.push({to:'u'+o.uid,txt:'공격 +'+wv,k:'info',fxk:'rage'})}})}\n  if(v.skill==='chain')eachUnit(");
// ---------- cleanup: warcry on ally death
rep1("    if(VU(d.u).skill==='bomb')bombs.push(d);","    if(VU(d.u).skill==='bomb')bombs.push(d);\n    if(!st.over)eachUnit(st,d.u.side,o=>{if(o.hp>0&&VU(o).skill==='warcry'){const al=[];eachUnit(st,d.u.side,x=>{if(x.hp>0&&['melee','ranged','magic'].includes(V(x.key).cls))al.push(x)});if(al.length){const x=al[Math.floor(Math.random()*al.length)];x.atk+=1;fx.push({to:'u'+x.uid,txt:'함성 +1',k:'info',fxk:'rage'})}}});");
// ---------- attackPhase
rep1("      let atk=effAtk(st,u);if(k===1)","      let atk=effAtk(st,u);if(v.skill==='reckless')atk+=skillVal(u);if(k===1)");
rep1("        if(v.skill==='hunt')order=enemies.slice().sort((a,b)=>a.hp-b.hp);","        if(v.skill==='hunt')order=enemies.slice().sort((a,b)=>a.hp-b.hp);\n        if(v.skill==='viper')order=enemies.filter(x=>!(x.poison>0)).concat(enemies.filter(x=>x.poison>0));");
rep1("          const dealt=hitUnit(st,t,dmgY,fx);acted=true;","          if(v.skill==='shatter'&&(t.armor||t.inv>0)&&canAffect(t)){t.armor=false;t.inv=0;dmgY+=skillVal(u);fx.push({to:'u'+t.uid,txt:'파쇄!',k:'info',fxk:'exec'})}\n          const dealt=hitUnit(st,t,dmgY,fx);acted=true;\n          if(v.skill==='bloodlust'&&t.hp<=0){u.atk+=skillVal(u);const h=Math.min(skillVal(u),u.max-u.hp);fx.push({to:'u'+u.uid,txt:'피의 사냥 +'+skillVal(u),k:'info',fxk:'rage'});if(h>0){u.hp+=h;fx.push({to:'u'+u.uid,dmg:h,k:'heal'})}}\n          if(v.skill==='cmdshot'&&!st.over){fx.push({to:'u'+u.uid,txt:'지휘관 저격',k:'info',fxk:'dash'});hitCmd(st,foe,Math.min(2,skillVal(u)),fx,u)}\n          if(v.skill==='firebomb'){const nx=order.filter(x=>x!==t&&x.hp>0)[0];fx.push({to:'u'+t.uid,txt:'화염병',k:'info',fxk:'boom'});if(nx)hitUnit(st,nx,skillVal(u),fx);[t,nx].forEach(x=>{if(x&&x.hp>0&&canAffect(x))x.poison=Math.max(x.poison,1)})}");
rep1("          if(v.skill==='poison'){const tg=","          if(v.skill==='poison'||v.skill==='viper'){const tg=");
rep1("          if(VU(t).skill==='counter'&&","          if(VU(t).skill==='snare'&&v.cls==='melee'&&u.hp>0&&canAffect(u)&&!u.frozen){u.frozen=true;fx.push({to:'u'+u.uid,txt:'휘감김',k:'info',fxk:'ice'})}\n          if(VU(t).skill==='counter'&&");
rep1("        if(v.skill==='bloom'&&acted&&k===0){","        if(v.skill==='sunheal'&&acted&&k===0){const lp=findPos(st,u);if(lp)laneUnits(st,side,lp[1]).forEach(o=>{if(o.hp>0&&o.hp<o.max&&V(o.key).cls!=='building'){const h=Math.min(skillVal(u),o.max-o.hp);o.hp+=h;fx.push({to:'u'+o.uid,dmg:h,k:'heal'})}})}\n        if(v.skill==='bloom'&&acted&&k===0){");
rep1("if(v.skill==='siege'){u.atkN=(u.atkN|0)+1;if(u.atkN>=2)siegeTransform(st,u,fx)}cleanup(st,fx)}","if(v.skill==='siege'){u.atkN=(u.atkN|0)+1;if(u.atkN>=2)siegeTransform(st,u,fx)}if(v.skill==='reckless'){u.hp-=1;fx.push({to:'u'+u.uid,dmg:1,k:'dmg'})}if(v.skill==='overheat'&&(u.ohN|0)<3){u.ohN=(u.ohN|0)+1;u.atk+=1;fx.push({to:'u'+u.uid,txt:'과열 +1',k:'info',fxk:'inferno'})}cleanup(st,fx)}");
// ---------- startTurnEffects: grow + new buildings
rep1("    if(sk==='fountain'){","    if(sk==='grow'&&(u.grw|0)<5){u.grw=(u.grw|0)+1;u.max+=1;u.hp+=1;fx.push({to:'u'+u.uid,txt:'성장',k:'info',fxk:'rage'})}\n    if(sk==='catapult'&&!st.over){fx.push({to:'u'+u.uid,txt:'투석!',k:'info',fxk:'boom'});hitCmd(st,foe,skillVal(u),fx,null)}\n    if(sk==='shroom'||sk==='lavapit'||sk==='totem'){const p=findPos(st,u);if(p){const ls=laneUnits(st,foe,p[1]);\n      if(sk==='shroom')ls.forEach(t=>{if(t.hp>0&&canAffect(t)){t.poison=Math.max(t.poison,skillVal(u));fx.push({to:'u'+t.uid,txt:'포자 독',k:'info',fxk:'poison'})}});\n      if(sk==='lavapit'&&ls.length){fx.push({to:'u'+u.uid,txt:'용암!',k:'info',fxk:'inferno'});ls.forEach(t=>hitUnit(st,t,skillVal(u),fx))}\n      if(sk==='totem'){const t=ls[0];if(t&&canAffect(t)&&t.atk>1){t.atk-=1;fx.push({to:'u'+t.uid,txt:'저주 -1',k:'info',fxk:'curse'})}}}}\n    if(sk==='fountain'){");
// ---------- guide
rep1("['저주 연결','연결된 적끼리 피해를 나눠 받아요.']]});","['저주 연결','연결된 적끼리 피해를 나눠 받아요.'],['파쇄','철갑과 무적을 깨뜨리고 피해를 더 줘요.'],['성장·과열','성장은 체력이, 과열은 공격력이 턴마다 올라요.'],['휘감기','덩굴 벽을 때린 근접 적은 다음 공격을 못 해요.'],['투석','투석기는 적 지휘관을 직접 때려요.']]});");
// ---------- version
rep1("v3.6.1 베타","v3.7 베타");rep1('const ASSET_V="13";','const ASSET_V="14";');
// ---------- validate BEFORE save
const scripts=[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
scripts.forEach((c,i)=>{try{new Function(c)}catch(e){throw new Error('syntax in script '+i+': '+e.message)}});
fs.writeFileSync('index.html',s);console.log('ok',scripts.length,'scripts');
