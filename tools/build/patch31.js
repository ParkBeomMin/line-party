const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.split(a).join(b)};
// --- data
const caldLine=s.slice(s.indexOf("  caldera:{fac"),s.indexOf("\n",s.indexOf("  caldera:{fac"))+1);
rep(caldLine,caldLine+`  hart:{fac:'bastion',name:'하르트',cls:'ranged',rar:1,atk:3,hp:5,skill:'mark',sv:1,desc:'표식: 맞은 적은 다음에 받는 피해 +1',look:{}},
  cecil:{fac:'bastion',name:'세실',cls:'support',rar:2,atk:0,hp:7,skill:'inspire',sv:1,desc:'고무: 내 턴마다 공격 +1, 무작위 아군 한 명에게 (영구)',look:{}},
  valen:{fac:'bastion',name:'발렌',cls:'melee',rar:3,atk:5,hp:11,skill:'bulwark',sv:0,desc:'방벽: 놓을 때 나와 모든 아군에게 철갑',look:{}},
  koko:{fac:'wild',name:'코코',cls:'ranged',rar:1,atk:2,hp:5,skill:'boomer',sv:0,desc:'부메랑: 줄의 맨 앞과 맨 뒤 적을 함께 공격',look:{}},
  luna:{fac:'wild',name:'루나',cls:'magic',rar:2,atk:3,hp:6,skill:'drain',sv:0,desc:'흡수: 준 피해만큼 가장 다친 아군을 회복',look:{}},
  eila:{fac:'wild',name:'에일라',cls:'magic',rar:3,atk:4,hp:8,skill:'bloom',sv:1,desc:'번성: 공격할 때마다 모든 아군 체력 1 회복',look:{}},
  mog:{fac:'ember',name:'모그',cls:'support',rar:1,atk:0,hp:6,skill:'sacrifice',sv:1,desc:'제물: 아군이 쓰러질 때마다 적 지휘관에게 1 피해',look:{}},
  berk:{fac:'ember',name:'베르크',cls:'ranged',rar:2,atk:3,hp:5,skill:'scatter',sv:1,desc:'산탄: 공격할 때 옆 줄 맨 앞 적에게도 1 피해',look:{}},
  azra:{fac:'ember',name:'아즈라',cls:'ranged',rar:3,atk:4,hp:7,skill:'ignite',sv:2,desc:'점화: 독에 걸린 적에게 2배 피해, 맞은 적에게 독',look:{}},
`);
rep("  caldera:[null,null,null,'칼데라'],","  caldera:[null,null,null,'칼데라'],\n  hart:[null,'하르트','정예 석궁병 하르트','왕실 저격수 하르트'],cecil:[null,null,'세실','승리의 전령 세실'],valen:[null,null,null,'발렌'],\n  koko:[null,'코코','바람 부메랑 코코','숲의 수호자 코코'],luna:[null,null,'루나','달의 대드루이드 루나'],eila:[null,null,null,'에일라'],\n  mog:[null,'모그','불씨 제사장 모그','업화의 대제사장 모그'],berk:[null,null,'베르크','화염포수 베르크'],azra:[null,null,null,'아즈라'],");
rep("  caldera:{id:'breath',d:'분화: 놓을 때 같은 라인 적 전부 2 피해'}\n};","  caldera:{id:'breath',d:'분화: 놓을 때 같은 라인 적 전부 2 피해'},\n  hart:{id:'pierceshot',d:'관통 볼트: 줄의 두 번째 적도 함께 맞힌다'},cecil:{id:'rally',d:'승전가: 고무 대상이 2명으로 늘어난다'},valen:{id:'guard',d:'수호: 같은 라인 뒷줄 아군이 받는 피해 -1'},\n  koko:{id:'volley',d:'회오리 부메랑: 옆 라인 적 1명에게도 1 피해'},luna:{id:'moonlight',d:'달빛: 내 턴마다 모든 아군 체력 1 회복'},eila:{id:'spring',d:'봄의 축복: 놓을 때 모든 아군 체력 3 회복'},\n  mog:{id:'bloodpact',d:'피의 계약: 제물 피해 2배'},berk:{id:'crit',d:'용포: 지휘관에게 2배 피해'},azra:{id:'phoenix',d:'불사조: 처음 쓰러지면 체력 절반으로 되살아난다'}\n};");
rep("un:['bear','bron','bush']","un:['bear','bron','bush','koko']");
rep("un:['sniper','toto','powder']","un:['sniper','toto','powder','hart']");
rep("un:['drum','laila','watchtower']","un:['drum','laila','watchtower','mog']");
rep("un:['knight','pipi','volka','altar']","un:['knight','pipi','volka','altar','berk']");
rep("un:['bolt','raven','elia','lifetree']","un:['bolt','raven','elia','lifetree','luna']");
rep("un:['necro','oakwood','kael']","un:['necro','oakwood','kael','cecil']");
rep("un:['dragon','solaris','ciel','caldera']","un:['dragon','solaris','ciel','caldera','valen','eila','azra']");
rep("breath:'화염 숨결'};","breath:'화염 숨결',pierceshot:'관통 볼트',rally:'승전가',moonlight:'달빛',spring:'봄의 축복',bloodpact:'피의 계약',phoenix:'불사조 부활'};");
// --- mechanics: hitUnit mark
rep("  if(t.armor&&dmg>0){t.armor=false;fx.push({to:'u'+t.uid,txt:'철갑!',k:'info',fxk:'shield'});return 0}\n","  if(t.armor&&dmg>0){t.armor=false;fx.push({to:'u'+t.uid,txt:'철갑!',k:'info',fxk:'shield'});return 0}\n  if(t.mark&&dmg>0){dmg+=t.mark;t.mark=0}\n");
// attack: ignite double dmg
rep("const dmgX=(v.skill==='execute'&&t.hp<=t.max/2)?atk*2:atk;if(dmgX>atk)fx.push({to:'u'+t.uid,txt:'처형!',k:'info',fxk:'exec'});","const ign=v.skill==='ignite'&&t.poison>0;const dmgX=((v.skill==='execute'&&t.hp<=t.max/2)||ign)?atk*2:atk;if(dmgX>atk)fx.push({to:'u'+t.uid,txt:ign?'점화!':'처형!',k:'info',fxk:ign?'inferno':'exec'});");
rep("          if(v.skill==='lance'){const t2=order.filter(x=>x!==t&&x.hp>0)[0];if(t2)hitUnit(st,t2,atk,fx)}","          if(v.skill==='lance'||v.ex==='pierceshot'){const t2=order.filter(x=>x!==t&&x.hp>0)[0];if(t2){if(v.ex==='pierceshot')fx.push({to:'u'+u.uid,k:'skill',sk:'pierceshot'});hitUnit(st,t2,atk,fx)}}\n          if(v.skill==='boomer'){const t3=order.filter(x=>x!==t&&x.hp>0).slice(-1)[0];if(t3){fx.push({to:'u'+t3.uid,txt:'부메랑',k:'info',fxk:'dash'});hitUnit(st,t3,atk,fx)}}\n          if(v.skill==='mark'&&t.hp>0){t.mark=Math.max(t.mark||0,skillVal(u));fx.push({to:'u'+t.uid,txt:'표식',k:'info',fxk:'curse'})}\n          if(v.skill==='ignite'&&t.hp>0){t.poison=Math.max(t.poison,skillVal(u));fx.push({to:'u'+t.uid,txt:'독',k:'info',fxk:'poison'})}\n          if(v.skill==='drain'&&dealt>0){let w=null;eachUnit(st,side,o=>{if(o.hp>0&&o.hp<o.max&&(!w||o.max-o.hp>w.max-w.hp))w=o});if(w){const h=Math.min(dealt,w.max-w.hp);w.hp+=h;fx.push({to:'u'+w.uid,dmg:h,k:'heal'})}}");
rep("          if(v.skill==='radiant'||v.skill==='gale'){","          if(v.skill==='radiant'||v.skill==='gale'||v.skill==='scatter'){");
rep("        if(v.skill==='inferno'&&acted&&k===0){","        if(v.skill==='bloom'&&acted&&k===0){eachUnit(st,side,o=>{if(o.hp>0&&o.hp<o.max){const h=Math.min(skillVal(u),o.max-o.hp);o.hp+=h;fx.push({to:'u'+o.uid,dmg:h,k:'heal'})}})}\n        if(v.skill==='inferno'&&acted&&k===0){");
// start turn: inspire, moonlight
rep("    if(sk==='root'&&u.hp<u.max){u.hp+=1;fx.push({to:'u'+u.uid,dmg:1,k:'heal'})}","    if(sk==='root'&&u.hp<u.max){u.hp+=1;fx.push({to:'u'+u.uid,dmg:1,k:'heal'})}\n    if(sk==='inspire'){const al=[];eachUnit(st,side,o=>{if(o.hp>0&&o!==u&&['melee','ranged','magic'].includes(V(o.key).cls))al.push(o)});if(x==='rally'&&al.length)fx.push({to:'u'+u.uid,k:'skill',sk:'rally'});for(let i=0;i<(x==='rally'?2:1)&&al.length;i++){const o=al.splice(Math.floor(Math.random()*al.length),1)[0];o.atk+=skillVal(u);fx.push({to:'u'+o.uid,txt:'고무 +'+skillVal(u),k:'info',fxk:'rage'})}}\n    if(x==='moonlight'){const hurt=[];eachUnit(st,side,o=>{if(o.hp>0&&o.hp<o.max)hurt.push(o)});if(hurt.length){fx.push({to:'u'+u.uid,k:'skill',sk:'moonlight'});hurt.forEach(o=>{o.hp+=1;fx.push({to:'u'+o.uid,dmg:1,k:'heal'})})}}");
// place: bulwark, spring
rep("  if(v.ex==='breath'){fx.push({to:'u'+u.uid,k:'skill',sk:'breath',wave:'fire',side:foe,lane:l});","  if(v.skill==='bulwark'&&!merged){eachUnit(st,side,o=>{if(!o.armor){o.armor=true;fx.push({to:'u'+o.uid,txt:'방벽',k:'info',fxk:'shield'})}})}\n  if(v.ex==='spring'&&!merged){fx.push({to:'u'+u.uid,k:'skill',sk:'spring'});eachUnit(st,side,o=>{if(o!==u&&o.hp>0&&o.hp<o.max){const h=Math.min(3,o.max-o.hp);o.hp+=h;fx.push({to:'u'+o.uid,dmg:h,k:'heal'})}})}\n  if(v.ex==='breath'){fx.push({to:'u'+u.uid,k:'skill',sk:'breath',wave:'fire',side:foe,lane:l});");
// cleanup: phoenix + sacrifice
rep("    const u=st.board[side][r][l];if(u&&u.hp<=0){st.board[side][r][l]=null;dead.push({u,r,l})}","    const u=st.board[side][r][l];if(u&&u.hp<=0){if(V(u.key).ex==='phoenix'&&!u.reborn){u.reborn=1;u.hp=Math.ceil(u.max/2);u.poison=0;fx.push({to:'u'+u.uid,k:'skill',sk:'phoenix'});fx.push({to:'u'+u.uid,dmg:u.hp,k:'heal'});continue}st.board[side][r][l]=null;dead.push({u,r,l})}");
rep("    if(V(d.u.key).skill==='bomb')bombs.push(d);","    if(V(d.u.key).skill==='bomb')bombs.push(d);\n    eachUnit(st,d.u.side,o=>{const ov=V(o.key);if(ov.skill==='sacrifice'&&o.hp>0&&!st.over){fx.push({to:'u'+o.uid,txt:'제물',k:'info',fxk:'curse'});hitCmd(st,foeOf(d.u.side),skillVal(o)*(ov.ex==='bloodpact'?2:1),fx,null)}});");
rep("const VERSION='v2.8 베타';","const VERSION='v2.9 베타';");
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
