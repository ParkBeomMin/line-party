const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,110));s=s.split(a).join(b)};
const rep1=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw new Error('count '+n+': '+a.slice(0,90));s=s.replace(a,b)};
rep1("async function startArena(){",fs.readFileSync('build/sk38.js','utf8')+"async function startArena(){");
// ---------- heroes data
rep1("skill:'gale',sv:0,desc:'돌풍: 자기 줄과 위아래 줄 맨 앞 적을 함께 공격'","skill:'gale',fly:true,sv:0,desc:'돌풍: 자기 줄과 위아래 줄 맨 앞 적을 함께 공격 · 비행'");
rep1("skill:'ignite',sv:2,desc:'점화: 독에 걸린 적에게 2배 피해, 맞은 적에게 독',look:{}},","skill:'ignite',fly:true,sv:2,desc:'점화: 독에 걸린 적에게 2배 피해, 맞은 적에게 독 · 비행',look:{}},\n"+`  leon:{fac:'bastion',name:'레온',cls:'melee',rar:1,atk:3,hp:7,skill:'counter',sv:0,desc:'반격: 근접 공격을 받으면 한 번 되받아친다',look:{}},
  miel:{fac:'bastion',name:'미엘',cls:'support',rar:1,atk:0,hp:7,skill:'cleanse',sv:1,desc:'정화: 내 턴마다 아군의 나쁜 효과를 지우고 체력 1 회복',look:{}},
  godwin:{fac:'bastion',name:'고드윈',cls:'melee',rar:2,atk:4,hp:9,skill:'siege',sv:0,desc:'공성 변신: 2번 공격하면 감시탑으로 변신한다',look:{}},
  aurora:{fac:'bastion',name:'아우로라',cls:'magic',rar:3,atk:3,hp:8,skill:'invul',imm:true,fly:true,sv:0,desc:'성스러운 장막: 내 턴마다 가장 위태로운 아군이 다음 적 턴 동안 무적 · 면역 · 비행',look:{}},
  pin:{fac:'wild',name:'핀',cls:'ranged',rar:1,atk:3,hp:5,skill:'evade',acc:true,sv:2,desc:'회피: 원거리·마법 공격을 2번 피한다 · 정확',look:{}},
  nora:{fac:'wild',name:'노라',cls:'magic',rar:1,atk:2,hp:5,skill:'splash',sv:1,desc:'범위: 맞은 적 주변의 적에게 1 피해',look:{}},
  graul:{fac:'wild',name:'그라울',cls:'melee',rar:2,atk:4,hp:8,skill:'bleed',sv:2,desc:'출혈: 맞은 적은 공격할 때마다 1 피해 (2회)',look:{}},
  sylphia:{fac:'wild',name:'실피아',cls:'support',rar:3,atk:0,hp:10,skill:'buffhp',imm:true,sv:1,desc:'생명의 노래: 내 턴마다 모든 아군 체력 +1 (최대치를 넘어 3번까지) · 면역',look:{}},
  zak:{fac:'ember',name:'자크',cls:'melee',rar:1,atk:3,hp:5,skill:'assassin',acc:true,sv:3,desc:'즉사: 체력 3 이하인 적을 즉시 쓰러뜨린다 · 그림자 일격(가시·반격 무시) · 정확',look:{}},
  mei:{fac:'ember',name:'메이',cls:'magic',rar:1,atk:2,hp:5,skill:'dazzle',sv:0,desc:'현혹: 맞은 적의 다음 공격이 빗나간다',look:{}},
  obel:{fac:'ember',name:'오벨',cls:'magic',rar:2,atk:3,hp:6,skill:'silence',sv:0,desc:'침묵: 맞은 적의 스킬과 강화를 영원히 지운다',look:{}},
  velze:{fac:'ember',name:'벨제',cls:'magic',rar:3,atk:4,hp:8,skill:'polymorph',sv:0,desc:'변이: 2턴마다 맞은 적(전설 제외)을 개구리로 바꾼다',look:{}},
  frog:{fac:'wild',name:'개구리',cls:'melee',rar:0,atk:0,hp:3,skill:'none',sv:0,token:true,fixed:true,desc:'변이된 개구리 (공격하지 못함)',look:{}},
`);
rep1("azra:[null,null,null,'아즈라'],","azra:[null,null,null,'아즈라'],\n  leon:[null,'레온','방패검사 레온','불굴의 반격자 레온'],miel:[null,'미엘','정화의 미엘','성수의 대사제 미엘'],godwin:[null,null,'고드윈','요새 기사 고드윈'],aurora:[null,null,null,'아우로라'],\n  pin:[null,'핀','바람걸음 핀','숲그림자 핀'],nora:[null,'노라','가시덩굴 노라','대지의 마녀 노라'],graul:[null,null,'그라울','피의 송곳니 그라울'],sylphia:[null,null,null,'실피아'],\n  zak:[null,'자크','그림자 칼날 자크','처형인 자크'],mei:[null,'메이','환영술사 메이','몽환의 여제 메이'],obel:[null,null,'오벨','침묵의 현자 오벨'],velze:[null,null,null,'벨제'],frog:['개구리'],");
rep1("azra:{id:'phoenix',d:'불사조: 처음 쓰러지면 체력 절반으로 되살아난다'}","azra:{id:'phoenix',d:'불사조: 처음 쓰러지면 체력 절반으로 되살아난다'},\n  leon:{id:'charge3',d:'충전: 3번째 공격마다 2배 피해'},miel:{id:'immaura',d:'정화의 빛: 정화한 같은 줄 아군은 이번 판 면역'},godwin:{id:'fortress',d:'요새: 변신한 감시탑 체력 +5'},aurora:{id:'lightbless',d:'빛의 축복: 내 턴마다 모든 아군 체력 1 회복'},\n  pin:{id:'volley',d:'회오리 탄: 옆 라인 적 1명에게도 1 피해'},nora:{id:'thornsplash',d:'가시 폭발: 범위 피해를 받은 적에게 독 1'},graul:{id:'stealatk',d:'강탈: 맞은 적 공격 -1, 내 공격 +1'},sylphia:{id:'cleansex',d:'정화의 바람: 내 턴마다 모든 아군의 나쁜 효과 제거'},\n  zak:{id:'toxin',d:'독소: 맞은 적은 공격할 때마다 공격 -1 (2회)'},mei:{id:'swap',d:'뒤바꿈: 놓을 때 같은 줄 맨 앞 적의 공격과 체력을 맞바꾼다'},obel:{id:'curselink',d:'저주 연결: 맞은 적들은 서로 맞을 때 1 피해를 나눠 받는다'},velze:{id:'setatk',d:'쇠약: 맞은 적(전설 제외)의 공격력을 1로 만든다'}");
rep1("phoenix:'부활 체력 절반 → 전부'};","phoenix:'부활 체력 절반 → 전부',charge3:'충전 3번째 → 2번째 공격마다',immaura:'정화 범위 같은 줄 → 유지',fortress:'감시탑 체력 +5 → +10',lightbless:'회복 1 → 2',thornsplash:'독 1 → 2',stealatk:'강탈 1 → 2',cleansex:'정화할 때 체력 1 회복',toxin:'독소 2회 → 3회',swap:'두 번째 적까지',curselink:'저주 피해 1 → 2',setatk:'전설에게도 통함'};");
rep1("phoenix:'불사조 부활'};","phoenix:'불사조 부활',charge3:'충전 일격',immaura:'정화의 빛',fortress:'요새',lightbless:'빛의 축복',thornsplash:'가시 폭발',stealatk:'강탈',cleansex:'정화의 바람',toxin:'독소',swap:'뒤바꿈',curselink:'저주 연결',setatk:'쇠약'};");
rep("un:['bear','bron','bush','koko']","un:['bear','bron','bush','koko','pin']");
rep("un:['sniper','toto','powder','hart']","un:['sniper','toto','powder','hart','leon']");
rep("un:['drum','laila','watchtower','mog']","un:['drum','laila','watchtower','mog','nora','zak']");
rep("un:['knight','pipi','volka','altar','berk']","un:['knight','pipi','volka','altar','berk','miel','mei']");
rep("un:['bolt','raven','elia','lifetree','luna']","un:['bolt','raven','elia','lifetree','luna','godwin','graul']");
rep("un:['necro','oakwood','kael','cecil']","un:['necro','oakwood','kael','cecil','obel']");
rep("un:['dragon','solaris','ciel','caldera','valen','eila','azra']","un:['dragon','solaris','ciel','caldera','valen','eila','azra','aurora','sylphia','velze']");
// ---------- merge profile stats
rep1("  if(star===2){a+=Math.ceil(a*.5);h+=Math.ceil(h*.5)}\n  if(star>=3){a*=2;h*=2}","  if(star>=2){const P=mergeProf(id);const ma=star>=3?1+(P.a-1)*2:P.a,mh=star>=3?1+(P.h-1)*2:P.h;a=Math.round(a*ma);h=Math.round(h*mh)}");
rep1("const b=baseStats(u.key,u.lv,u.star,u.rb,u.sb);u.atk=b.a;u.max=b.h;u.hp=b.h;u.poison=0;u.frozen=false;merged=true;fx.push({to:'u'+u.uid,txt:'합체! ★'+u.star,k:'info'})}","const b=baseStats(u.key,u.lv,u.star,u.rb,u.sb);u.atk=b.a;u.max=b.h;u.hp=Math.min(b.h,Math.max(0,u.hp)+Math.ceil(b.h/2));clearNeg(u);u.sil=false;u._sv=null;merged=true;fx.push({to:'u'+u.uid,txt:'합체! ◆'+u.star,k:'info'});mergeEffect(st,side,u,l,fx)}");
rep1("  if(v.skill==='bulwark'&&!merged)","  if(v.ex==='swap'&&!merged){laneUnits(st,foe,l).slice(0,u.aw?2:1).forEach(t=>{if(canAffect(t)&&t.atk>0){const a=t.atk,h=t.hp;t.atk=Math.max(0,h);t.hp=Math.max(1,a);t.max=Math.max(t.max,t.hp);fx.push({to:'u'+t.uid,k:'skill',sk:'swap'})}})}\n  if(v.skill==='bulwark'&&!merged)");
// ---------- flying everywhere
rep1("  const v=V(u.key);if(v.cls==='support')return false;\n  if(v.cls==='melee'&&v.skill!=='flying')","  const v=VU(u);if(v.cls==='support')return false;\n  if(v.cls==='melee'&&!isFlyV(v))");
rep1("const meleeGround=v.cls==='melee'&&v.skill!=='flying';","const meleeGround=v.cls==='melee'&&!isFlyV(v);");
rep1("t=order.find(x=>!(meleeGround&&V(x.key).skill==='flying'))","t=order.find(x=>!(meleeGround&&isFlyV(V(x.key))))");
// ---------- attackPhase
rep1("    const v=V(u.key);const fx=[];\n    if(u.frozen)","    const v=VU(u);const fx=[];\n    if(u.frozen)");
rep1("if(k===1)atk=Math.ceil(atk*(u.aw?0.6:0.45));if(atk<=0)break;","if(k===1)atk=Math.ceil(atk*(u.aw?0.6:0.45));if(atk<=0)break;\n      if(u.miss>0&&!hasAcc(u)){u.miss--;fx.push({to:'u'+u.uid,txt:'빗나감',k:'info'});acted=true;break}");
rep1("          const ign=v.skill==='ignite'&&t.poison>0;","          if(t.eva>0&&(v.cls==='ranged'||v.cls==='magic')&&!hasAcc(u)){t.eva--;fx.push({to:'u'+t.uid,txt:'회피!',k:'info',fxk:'dash'});acted=true;cleanup(st,fx);continue}\n          if(v.skill==='assassin'&&t.hp<=skillVal(u)&&tierOf(t.key)<3&&V(t.key).cls!=='building'){t.hp=0;fx.push({to:'u'+t.uid,txt:'즉사!',k:'info',fxk:'exec'});acted=true;cleanup(st,fx);continue}\n          const ign=v.skill==='ignite'&&t.poison>0;");
rep1("          const dealt=hitUnit(st,t,dmgX,fx);acted=true;","          let dmgY=dmgX;if(v.ex==='charge3'){u.chg=(u.chg|0)+1;if(u.chg%(u.aw?2:3)===0){dmgY*=2;fx.push({to:'u'+u.uid,k:'skill',sk:'charge3'})}}\n          const dealt=hitUnit(st,t,dmgY,fx);acted=true;");
rep1("          if(v.skill==='hex'&&t.hp>0&&t.atk>0)","          if(t.hp>0&&findPos(st,t)&&canAffect(t)){\n            if(v.skill==='bleed'){t.bleed=Math.max(t.bleed|0,skillVal(u));fx.push({to:'u'+t.uid,txt:'출혈',k:'info',fxk:'spike'})}\n            if(v.skill==='dazzle'){t.miss=1;fx.push({to:'u'+t.uid,txt:'현혹',k:'info',fxk:'curse'})}\n            if(v.skill==='silence'&&!t.sil){t.sil=true;t.armor=false;t.bonus=0;t._sv=null;fx.push({to:'u'+t.uid,txt:'침묵',k:'info',fxk:'curse'})}\n            if(v.ex==='curselink'){t.cursed=true;fx.push({to:'u'+t.uid,txt:'저주 연결',k:'info',fxk:'curse'})}\n            if(v.ex==='toxin'){t.toxin=Math.max(t.toxin|0,u.aw?3:2);fx.push({to:'u'+t.uid,txt:'독소',k:'info',fxk:'poison'})}\n            if(v.ex==='setatk'&&(tierOf(t.key)<3||u.aw)&&t.atk>1){t.atk=1;t.bonus=0;fx.push({to:'u'+u.uid,k:'skill',sk:'setatk'})}\n            if(v.skill==='polymorph'&&!(u.polyT>0)&&tierOf(t.key)<3){if(polymorph(st,t,fx))u.polyT=2}\n          }\n          if(v.ex==='stealatk'&&t.hp>0&&t.atk>0){const s2=Math.min(t.atk,u.aw?2:1);t.atk-=s2;u.atk+=s2;fx.push({to:'u'+u.uid,k:'skill',sk:'stealatk'})}\n          if(v.skill==='splash'){splashTargets(st,foe,t).forEach(n=>{hitUnit(st,n,skillVal(u),fx);if(v.ex==='thornsplash'&&n.hp>0&&canAffect(n))n.poison=Math.max(n.poison,u.aw?2:1)})}\n          if(v.skill==='hex'&&t.hp>0&&t.atk>0)");
rep1("          if(V(t.key).skill==='thorns'){fx.push({to:'u'+t.uid,txt:'가시!',k:'info',fxk:'spike'});hitUnit(st,u,skillVal(t),fx)}","          if(VU(t).skill==='thorns'&&v.skill!=='assassin'){fx.push({to:'u'+t.uid,txt:'가시!',k:'info',fxk:'spike'});hitUnit(st,u,skillVal(t),fx)}\n          if(VU(t).skill==='counter'&&t.hp>0&&!t.ctrUsed&&v.cls==='melee'&&v.skill!=='assassin'&&findPos(st,t)){t.ctrUsed=true;fx.push({to:'u'+t.uid,txt:'반격!',k:'info',fxk:'dash'});hitUnit(st,u,effAtk(st,t),fx)}");
rep1("      cleanup(st,fx);\n    }\n    if(acted||fx.length)yield {t:acted?'atk':'skip',from:u.uid,key:u.key,side,fx};","      cleanup(st,fx);\n    }\n    if(acted&&u.hp>0&&findPos(st,u)){if(u.bleed>0){u.bleed--;fx.push({to:'u'+u.uid,txt:'출혈',k:'info',fxk:'spike'});hitUnit(st,u,1,fx)}if(u.toxin>0){u.toxin--;u.atk=Math.max(0,u.atk-1);fx.push({to:'u'+u.uid,txt:'독소 -1',k:'info',fxk:'poison'})}if(v.skill==='siege'){u.atkN=(u.atkN|0)+1;if(u.atkN>=2)siegeTransform(st,u,fx)}cleanup(st,fx)}\n    if(acted||fx.length)yield {t:acted?'atk':'skip',from:u.uid,key:u.key,side,fx};");
// ---------- hitUnit
rep1("function hitUnit(st,t,dmg,fx){\n  const v=V(t.key);\n","function hitUnit(st,t,dmg,fx){\n  const v=VU(t);\n  if(t.inv>0&&dmg>0){fx.push({to:'u'+t.uid,txt:'무적',k:'info',fxk:'shield'});return 0}\n");
rep1("if(f&&V(f.key).ex==='guard'&&dmg>0)","if(f&&VU(f).ex==='guard'&&dmg>0)");
rep1("  t.hp-=dmg;fx.push({to:'u'+t.uid,dmg,k:'dmg'});\n","  t.hp-=dmg;fx.push({to:'u'+t.uid,dmg,k:'dmg'});\n  if(t.cursed&&dmg>0&&!st._cl){st._cl=1;eachUnit(st,t.side,o=>{if(o!==t&&o.cursed&&o.hp>0){o.hp-=1;fx.push({to:'u'+o.uid,dmg:1,k:'dmg'})}});st._cl=0}\n");
// ---------- effAtk / cleanup silence-aware
rep1("eachUnit(st,u.side,(o,r)=>{if(o===u)return;const ov=V(o.key);","eachUnit(st,u.side,(o,r)=>{if(o===u)return;const ov=VU(o);");
rep1("if(o!==u&&V(o.key).skill==='altar')","if(o!==u&&VU(o).skill==='altar')");
rep1("if(V(d.u.key).skill==='bomb')bombs.push(d);","if(VU(d.u).skill==='bomb')bombs.push(d);");
rep1("eachUnit(st,d.u.side,o=>{const ov=V(o.key);if(ov.skill==='sacrifice'","eachUnit(st,d.u.side,o=>{const ov=VU(o);if(ov.skill==='sacrifice'");
rep1("if(V(u.key).ex==='phoenix'&&!u.reborn)","if(VU(u).ex==='phoenix'&&!u.reborn)");
rep1("if(!nec&&V(o.key).skill==='necro'&&o.charges>0)","if(!nec&&VU(o).skill==='necro'&&o.charges>0)");
// ---------- start turn
rep1("function startTurnEffects(st,side){\n  const fx=[];const foe=foeOf(side);\n","function startTurnEffects(st,side){\n  const fx=[];const foe=foeOf(side);\n  eachUnit(st,side,u=>{u.ctrUsed=false;if(u.inv>0)u.inv--;if(u.polyT>0)u.polyT--;if(isImm(u))clearNeg(u)});\n");
rep1("  eachUnit(st,side,u=>{if(u.hp<=0)return;const x=V(u.key).ex;","  eachUnit(st,side,u=>{if(u.hp<=0)return;const x=VU(u).ex;");
rep1("    const sk=V(u.key).skill;","    const sk=VU(u).skill;");
rep1("    if(sk==='root'&&u.hp<u.max){u.hp+=1;fx.push({to:'u'+u.uid,dmg:1,k:'heal'})}","    if(sk==='root'&&u.hp<u.max){u.hp+=1;fx.push({to:'u'+u.uid,dmg:1,k:'heal'})}\n    if(sk==='cleanse'){const up=findPos(st,u);eachUnit(st,side,o=>{if(o.hp<=0)return;const bad=o.poison||o.frozen||o.bleed||o.toxin||o.miss||o.mark||o.cursed;clearNeg(o);const op=findPos(st,o);if(x==='immaura'&&up&&op&&op[1]===up[1])o.imm2=true;if(bad)fx.push({to:'u'+o.uid,txt:'정화',k:'info',fxk:'shield'});if(o.hp<o.max&&V(o.key).cls!=='building'){const h=Math.min(skillVal(u),o.max-o.hp);o.hp+=h;fx.push({to:'u'+o.uid,dmg:h,k:'heal'})}})}\n    if(sk==='invul'){let w=null;eachUnit(st,side,o=>{if(o.hp>0&&V(o.key).cls!=='building'&&(!w||o.hp/o.max<w.hp/w.max))w=o});if(w){w.inv=1;fx.push({to:'u'+w.uid,txt:'무적!',k:'info',fxk:'shield'})}}\n    if(x==='lightbless'){const hl=[];eachUnit(st,side,o=>{if(o.hp>0&&o.hp<o.max)hl.push(o)});if(hl.length){fx.push({to:'u'+u.uid,k:'skill',sk:'lightbless'});hl.forEach(o=>{const h=Math.min(u.aw?2:1,o.max-o.hp);o.hp+=h;fx.push({to:'u'+o.uid,dmg:h,k:'heal'})})}}\n    if(sk==='buffhp'){eachUnit(st,side,o=>{if(o.hp>0&&(o.bhp|0)<3&&V(o.key).cls!=='building'){o.bhp=(o.bhp|0)+1;o.max+=skillVal(u);o.hp+=skillVal(u);fx.push({to:'u'+o.uid,txt:'체력 +'+skillVal(u),k:'info',fxk:'rage'})}})}\n    if(x==='cleansex'){fx.push({to:'u'+u.uid,k:'skill',sk:'cleansex'});eachUnit(st,side,o=>{if(o.hp>0){clearNeg(o);if(u.aw&&o.hp<o.max)o.hp+=1}})}");
// ---------- unit visuals
rep1("  d.className=`unit ${u.side} t${H.tier} cls-${H.cls}${u.aw?' aw':''}`;","  d.className=`unit ${u.side} t${H.tier} cls-${H.cls}${u.aw?' aw':''}${isFlyV(H)?' fly':''}`;");
rep1("const ic=[];if(u.poison>0)ic.push(`<span style=\"color:#9f9\">독${u.poison}</span>`);if(u.armor)ic.push('<span>철갑</span>');if(u.charges)ic.push(`<span>혼${u.charges}</span>`);",
"const ic=[];const B=(c,t,tip)=>ic.push(`<span class=\"sb ${c}\" title=\"${tip}\">${t}</span>`);if(u.poison>0)B('psn','☠'+u.poison,'독');if(u.bleed>0)B('bld','🩸'+u.bleed,'출혈');if(u.toxin>0)B('tox','☣'+u.toxin,'독소');if(u.mark)B('mrk','🎯','표식');if(u.miss)B('mis','💫','현혹');if(u.sil)B('sil','🔇','침묵');if(u.cursed)B('cur','⛓','저주 연결');if(u.eva>0)B('eva','💨'+u.eva,'회피');if(u.inv>0)B('inv','✨','무적');if(isImm(u))B('imm','🛡','면역');if(u.charges)B('chg','👻'+u.charges,'망령');d.classList.toggle('armored',!!u.armor);d.classList.toggle('invul',u.inv>0);d.classList.toggle('silenced',!!u.sil);");
rep1("d.querySelector('.st').textContent='★'.repeat(u.star);","d.querySelector('.st').textContent='◆'.repeat(u.star);");
// evade charges on spawn
rep1("rb:card.rb|0,sb:card.sb|0,aw,side,","rb:card.rb|0,sb:card.sb|0,aw,eva:v.skill==='evade'?v.sv:0,side,");
// ---------- deck: no duplicates
rep1("  save.deck=save.deck.filter(id=>save.owned[id]);const own=Object.keys(save.owned);let i=0;\n  while(save.deck.length<8&&i<60){const id=own[i%own.length];if(save.deck.filter(x=>x===id).length<2)save.deck.push(id);i++}","  save.deck=dedupeDeck(save.deck.filter(id=>save.owned[id]));const own=Object.keys(save.owned).filter(id=>!HEROES[baseOf(id)].token);let i=0;\n  while(save.deck.length<8&&i<own.length){const id=own[i];if(!save.deck.some(x=>baseOf(x)===baseOf(id)))save.deck.push(id);i++}");
rep1("  let i=0;while(deck.length<8&&list.length&&i<20){const id=list[i%list.length];if(deck.filter(x=>x===id).length<2)deck.push(id);i++}\n  if(deck.length<8){Object.keys(save.owned).forEach(id=>{if(deck.length<8&&!deck.includes(id))deck.push(id)})}\n  return deck.slice(0,8);","  return dedupeDeck(deck).slice(0,8);");
rep1("${!inD||(inD<2&&save.deck.length<8)?`<button class=\"btn sm sub\" id=\"dDeck\">${inD?'덱에 1장 더':'덱에 넣기'}</button>`:''}","${!inD?`<button class=\"btn sm sub\" id=\"dDeck\">${sameBaseInDeck(id)?'덱의 '+V(sameBaseInDeck(id)).name+'와 교체':'덱에 넣기'}</button>`:''}");
rep1("const dd=m.querySelector('#dDeck');if(dd)dd.onclick=()=>{if(save.deck.length<8)save.deck.push(id);else{toast('덱이 가득 찼어요. 먼저 하나를 빼세요');return}","const dd=m.querySelector('#dDeck');if(dd)dd.onclick=()=>{const sb2=sameBaseInDeck(id);if(sb2)save.deck[save.deck.indexOf(sb2)]=id;else if(save.deck.length<8)save.deck.push(id);else{toast('덱이 가득 찼어요. 먼저 하나를 빼세요');return}");
rep1("function setWarlord(id){save.decks=save.decks||{};if(save.warlord)save.decks[save.warlord]=save.deck.slice();save.warlord=id;const d=save.decks[id];if(d&&d.length===8&&d.every(k=>save.owned[k]))save.deck=d.slice();persist()}","function setWarlord(id){save.decks=save.decks||{};if(save.warlord)save.decks[save.warlord]=save.deck.slice();save.warlord=id;const d=dedupeDeck(save.decks[id]);if(d&&d.length===8&&d.every(k=>save.owned[k]))save.deck=d.slice();persist()}");
// boot: dedupe existing saves
rep1("save=loadSave();if(!save.warlord)save.warlord='asten';","save=loadSave();if(save.deck)save.deck=dedupeDeck(save.deck);if(!save.warlord)save.warlord='asten';");
// ---------- hero detail: merge info
rep1("${sbHTML(id)}<div class=\"dbtns\">","<div class=\"mgline\">${v.cls==='building'?'':mergeTxt(id)}</div>${sbHTML(id)}<div class=\"dbtns\">");
// ---------- guide: skills tab + merge text
rep1("['합체','같은 영웅 위에 놓으면 합체해서 강해지고 체력이 다 차요 (최대 3단계).']","['합체 ◆','같은 영웅 카드가 다시 손에 오면 그 영웅 위에 겹쳐 놓아 합체할 수 있어요. 영웅마다 오르는 능력치와 합체 효과가 달라요 (최대 ◆3). 덱에는 같은 영웅을 1장만 넣을 수 있어요.']");
rep1("let ruleTab=0;","RULE_TABS.splice(1,0,{n:'스킬',p:[['비행','근접 공격(비행 아님)에 맞지 않아요.'],['철갑·무적','철갑은 피해 1번 무시, 무적은 한 턴 동안 모든 피해 무시.'],['면역','독, 빙결, 출혈 같은 나쁜 효과에 걸리지 않아요.'],['회피·정확','회피는 원거리·마법 공격을 피해요. 정확이 있으면 회피와 현혹을 무시해요.'],['반격·가시','반격은 근접 공격을 되받아치고, 가시는 때린 적에게 피해를 줘요.'],['출혈·독소','출혈은 공격할 때마다 피해, 독소는 공격할 때마다 공격력이 줄어요.'],['침묵','스킬과 강화가 영원히 사라져요.'],['현혹','다음 공격이 빗나가요.'],['변신·변이','공성 기사는 감시탑으로 변신하고, 변이는 적을 개구리로 만들어요.'],['범위·관통','범위는 대상 주변, 관통은 같은 줄 적 전부를 때려요.'],['즉사','체력이 낮은 적을 바로 쓰러뜨려요.'],['저주 연결','연결된 적끼리 피해를 나눠 받아요.']]});\nlet ruleTab=0;");
rep("const VERSION='v3.5.2 베타';","const VERSION='v3.6 베타';");
rep('</style>',`/* v3.6 상태 표시 */
.unit.fly .ubody{bottom:calc(16% + 16px)!important;animation:hoverf 2.2s ease-in-out infinite!important}
@keyframes hoverf{50%{transform:translateY(-7px)}}
.unit.fly .shadow{opacity:.45;transform:scale(.75)}
.unit.armored .ubody:before,.unit.invul .ubody:before{content:"";position:absolute;left:4%;right:4%;top:4%;bottom:-2%;border-radius:50% 50% 45% 45%;border:2px solid #9fd8ffcc;background:radial-gradient(circle at 50% 35%,#9fd8ff10,#4aa8ff33 70%,#9fd8ff66);box-shadow:0 0 10px #4aa8ff88,inset 0 0 12px #9fd8ff66;pointer-events:none;z-index:2;animation:shp 1.6s ease-in-out infinite}
.unit.invul .ubody:before{border-color:#ffe48acc;background:radial-gradient(circle at 50% 35%,#fff7d010,#ffd66744 70%,#ffe48a88);box-shadow:0 0 14px #ffd667}
@keyframes shp{50%{opacity:.65}}
.unit.silenced .ubody img{filter:grayscale(.75) brightness(.85)}
.b2 .unit .ic{gap:2px!important;flex-wrap:wrap;justify-content:center;max-width:110px}
.unit .ic .sb{font-size:10.5px;line-height:15px;padding:0 3px;border-radius:7px;background:#000b;border:1px solid #ffffff33;white-space:nowrap}
.sb.psn{color:#9dff9d}.sb.bld{color:#ff8a8a}.sb.tox{color:#c8ff6a}.sb.inv{color:#ffe48a}.sb.imm{color:#9fd8ff}.sb.eva{color:#d8fff0}
.mgline{font-size:12.5px;color:#9fd8ff;margin:2px 0 3px}
</style>`);
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
