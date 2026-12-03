const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
// ---- heroes ----
rep("  skel:{fac:'ember',name:'해골',","  bron:{fac:'bastion',name:'브론',cls:'melee',rar:1,atk:3,hp:7,skill:'forge',sv:0,desc:'담금질: 놓을 때 같은 줄 아군 모두에게 철갑',look:{}},\n  elia:{fac:'bastion',name:'엘리아',cls:'melee',rar:2,atk:4,hp:7,skill:'lance',sv:0,desc:'돌격창: 줄 앞의 적 2명을 함께 공격',look:{}},\n  pipi:{fac:'bastion',name:'피피',cls:'magic',rar:1,atk:2,hp:4,skill:'barrier',sv:0,desc:'보호 마법: 내 턴마다 철갑 없는 가장 약한 아군에게 철갑',look:{}},\n  solaris:{fac:'bastion',name:'솔라리스',cls:'melee',rar:3,atk:5,hp:10,skill:'radiant',sv:1,desc:'광휘: 공격할 때 위아래 줄 맨 앞 적에게 1 피해',look:{}},\n  toto:{fac:'wild',name:'토토',cls:'support',rar:1,atk:0,hp:6,skill:'spores',sv:1,desc:'포자: 내 턴마다 무작위 적에게 독 1',look:{}},\n  laila:{fac:'wild',name:'라일라',cls:'melee',rar:1,atk:4,hp:5,skill:'hunt',sv:0,desc:'사냥: 줄에서 체력이 가장 낮은 적을 노린다',look:{}},\n  oakwood:{fac:'wild',name:'오크우드',cls:'melee',rar:2,atk:2,hp:11,skill:'root',sv:1,desc:'뿌리: 받는 피해 -1, 내 턴마다 체력 1 회복',look:{}},\n  ciel:{fac:'wild',name:'시엘',cls:'ranged',rar:3,atk:3,hp:7,skill:'gale',sv:0,desc:'돌풍: 자기 줄과 위아래 줄 맨 앞 적을 함께 공격',look:{}},\n  volka:{fac:'ember',name:'볼카',cls:'ranged',rar:1,atk:2,hp:4,skill:'bomb',sv:2,desc:'유폭: 쓰러지면 같은 줄 적 전체에 2 피해',look:{}},\n  kael:{fac:'ember',name:'카엘',cls:'melee',rar:2,atk:4,hp:6,skill:'execute',sv:0,desc:'처형: 체력이 절반 이하인 적에게 2배 피해',look:{}},\n  raven:{fac:'ember',name:'레이븐',cls:'magic',rar:1,atk:2,hp:4,skill:'hex',sv:1,desc:'저주: 맞은 적의 공격력 영구 -1',look:{}},\n  caldera:{fac:'ember',name:'칼데라',cls:'magic',rar:3,atk:4,hp:7,skill:'inferno',sv:1,desc:'업화: 공격 후 적 유닛 전체에 1 피해',look:{}},\n  skel:{fac:'ember',name:'해골',");
rep("  skel:['해골']\n};","  bron:[null,'브론','룬망치 브론','대장장이 왕 브론'],\n  pipi:[null,'피피','룬술사 피피','대마법사 피피'],\n  toto:[null,'토토','수정 버섯 토토','버섯 왕 토토'],\n  laila:[null,'라일라','달빛 사냥꾼 라일라','무리의 여왕 라일라'],\n  volka:[null,'볼카','연금 폭탄병 볼카','폭파 대장 볼카'],\n  raven:[null,'레이븐','깃털 마녀 레이븐','까마귀 여왕 레이븐'],\n  elia:[null,null,'엘리아','창성 엘리아'],\n  oakwood:[null,null,'오크우드','고목 거신 오크우드'],\n  kael:[null,null,'카엘','혈맹검사 카엘'],\n  solaris:[null,null,null,'솔라리스'],\n  ciel:[null,null,null,'시엘'],\n  caldera:[null,null,null,'칼데라'],\n  skel:['해골']\n};");
rep("  dragon:{id:'breath',d:'화염 숨결: 놓을 때 같은 라인 적 전부 2 피해'}\n};","  dragon:{id:'breath',d:'화염 숨결: 놓을 때 같은 라인 적 전부 2 피해'},\n  bron:{id:'reforge',d:'재무장: 내 턴마다 철갑 회복'},\n  elia:{id:'crit',d:'별의 창: 지휘관에게 2배 피해'},\n  pipi:{id:'storm',d:'폭풍: 내 턴마다 무작위 적 유닛에 2 피해'},\n  solaris:{id:'lifesteal',d:'태양의 은총: 준 피해만큼 체력 회복'},\n  toto:{id:'regrow',d:'재생: 내 턴마다 체력 2 회복'},\n  laila:{id:'double',d:'연속 사냥: 한 턴에 2번 공격'},\n  oakwood:{id:'guard',d:'수호: 같은 라인 뒷줄 아군이 받는 피해 -1'},\n  ciel:{id:'volley',d:'회오리: 옆 라인 적 1명에게도 1 피해'},\n  volka:{id:'breath',d:'개시 폭발: 놓을 때 같은 라인 적 전부 2 피해'},\n  kael:{id:'lifesteal',d:'피의 맹세: 준 피해만큼 체력 회복'},\n  raven:{id:'storm',d:'까마귀 폭풍: 내 턴마다 무작위 적 유닛에 2 피해'},\n  caldera:{id:'breath',d:'분화: 놓을 때 같은 라인 적 전부 2 피해'}\n};");
// leagues unlock lists
rep("{n:'청동',t:100,c:'#c27a3a',un:['bear']}","{n:'청동',t:100,c:'#c27a3a',un:['bear','bron']}");
rep("{n:'은빛',t:250,c:'#b8c4d6',un:['sniper']}","{n:'은빛',t:250,c:'#b8c4d6',un:['sniper','toto']}");
rep("{n:'황금',t:450,c:'#ffc547',un:['drum']}","{n:'황금',t:450,c:'#ffc547',un:['drum','laila']}");
rep("{n:'백금',t:700,c:'#7fe8e0',un:['knight']}","{n:'백금',t:700,c:'#7fe8e0',un:['knight','pipi','volka']}");
rep("{n:'다이아',t:1000,c:'#7fc8ff',un:['bolt']}","{n:'다이아',t:1000,c:'#7fc8ff',un:['bolt','raven','elia']}");
rep("{n:'영웅',t:1350,c:'#c77dff',un:['necro']}","{n:'영웅',t:1350,c:'#c77dff',un:['necro','oakwood','kael']}");
rep("{n:'전설',t:1750,c:'#ff8a3a',un:['dragon']}","{n:'전설',t:1750,c:'#ff8a3a',un:['dragon','solaris','ciel','caldera']}");
// stage decks
rep("const CMD_LOOK={","[[4,7,'volka'],[5,6,'bron'],[6,7,'toto'],[7,7,'elia'],[8,7,'pipi'],[9,7,'laila'],[10,7,'raven'],[11,7,'caldera']].forEach(([i,j,b])=>STAGES[i].deck[j]=b);\nconst CMD_LOOK={");
// cmd art filenames
rep('const CMD_ART={player:"player",goblin:"goblin",swamp:"swamp",beast:"beast",elf:"elf",flame:"flame",ice:"ice",knightc:"knightc",storm:"storm",grave:"grave",dragonl:"dragonl",boss:"boss",rival1:"rival1",rival2:"rival2",rival3:"rival1",rival4:"rival2"};',
 'const CMD_ART={player:"player",goblin:"goblin",swamp:"swamp",beast:"beast",elf:"elf",flame:"flame",ice:"ice",knightc:"knightc",storm:"storm",grave:"grave",dragonl:"dragonl",boss:"boss",boss2:"boss2",boss3:"boss3",boss4:"boss4",rival1:"rival1",rival2:"rival2",rival3:"rival1",rival4:"rival2"};\nconst RIVAL_ART=["c_rival1","c_rival2","w_seraphine","w_orwan","w_maya","w_kardum","w_nox"];');
rep('function cmdPortrait(id){return `<div class="pt" style="background:radial-gradient(circle at 50% 30%,#4a3a7a,#1f1838 75%)">${artImg("c_"+(CMD_ART[id]||"player"))}</div>`}',
 'function cmdPortrait(id){const f=id&&id.startsWith("art:")?id.slice(4):"c_"+(CMD_ART[id]||"player");return `<div class="pt" style="background:radial-gradient(circle at 50% 30%,#4a3a7a,#1f1838 75%)">${artImg(f)}</div>`}');
// arena rival looks
rep("startBattle({mode:'arena',eName:nm,eLook:'rival'+rr(1,4),","startBattle({mode:'arena',eName:nm,eLook:'art:'+RIVAL_ART[rnd(RIVAL_ART.length)],");
rep("eHp:20+li*2,eDeck:deck,eLvs:elv,noise:Math.max(1,10-li*1.2),pHp:22+li*2});","eHp:20+li*2,eDeck:deck,eLvs:elv,noise:Math.max(1,10-li*1.2),pHp:WL().hp+li*2});");
// daily boss look variety + player hp
rep("startBattle({mode:'daily',eName:nm,eLook:'boss',","startBattle({mode:'daily',pHp:WL().hp,eName:nm,eLook:bossLook,");
rep("const nm=['검은 뿔','잿빛 왕관','붉은 눈','폭풍 송곳니','심연의 문지기'][Math.floor(R()*5)];","const nm=['검은 뿔','잿빛 왕관','붉은 눈','폭풍 송곳니','심연의 문지기','서리 턱 왕','태엽 여왕','늪의 세 머리'][Math.floor(R()*8)];const bossLook=['boss','boss2','boss3','boss4'][Math.floor(R()*4)];");
rep("<div style=\"width:96px;height:96px;flex:none;border-radius:50%;overflow:hidden;border:3px solid #ff3a6a\">${cmdPortrait('boss')}</div>","<div style=\"width:96px;height:96px;flex:none;border-radius:50%;overflow:hidden;border:3px solid #ff3a6a\">${cmdPortrait(bossLook)}</div>");
rep("  startBattle({mode:'stage',idx:i,eName:S.n,","  startBattle({mode:'stage',idx:i,pHp:WL().hp,eName:S.n,");
// state carries warlord
rep("function newState(c){return {board:{p:emptyBoard(),e:emptyBoard()},","function newState(c){return {wl:save.warlord||'asten',board:{p:emptyBoard(),e:emptyBoard()},");
// ---- new skill mechanics ----
// root (damage reduction) + bastion handled; add after block
rep("  if(v.skill==='block')dmg=Math.max(0,dmg-skillVal(t));","  if(v.skill==='block')dmg=Math.max(0,dmg-skillVal(t));\n  if(v.skill==='root')dmg=Math.max(0,dmg-skillVal(t));");
// place hooks: forge, warlord passives
rep("  if(v.skill==='chain')eachUnit(st,foe,t=>hitUnit(st,t,skillVal(u),fx));","  if(v.skill==='chain')eachUnit(st,foe,t=>hitUnit(st,t,skillVal(u),fx));\n  if(v.skill==='forge'&&!merged){laneUnits(st,side,l).forEach(o=>{if(o!==u&&!o.armor){o.armor=true;fx.push({to:'u'+o.uid,txt:'담금질',k:'info'})}})}\n  if(side==='p'&&!merged){if(st.wl==='asten'&&v.fac==='bastion'){u.max+=1;u.hp+=1}if(st.wl==='orwan'&&v.fac==='wild'){u.max+=2;u.hp+=2}}");
// hitCmd kardum passive
rep("  if(src&&V(src.key).fac==='ember'&&facLv(st,src.side,'ember')>=2)dmg+=2;","  if(src&&V(src.key).fac==='ember'&&facLv(st,src.side,'ember')>=2)dmg+=2;\n  if(src&&src.side==='p'&&st.wl==='kardum'&&V(src.key).fac==='ember')dmg+=1;");
// cleanup: bomb + nox
rep("  for(const d of dead){\n    if(d.u.side==='e')st.kills=(st.kills||0)+1;","  let bombs=[];\n  for(const d of dead){\n    if(d.u.side==='e')st.kills=(st.kills||0)+1;\n    if(d.u.side==='e'&&st.wl==='nox'&&st.cmd.p.hp>0&&st.cmd.p.hp<st.cmd.p.max){st.cmd.p.hp+=1;fx.push({to:'cmd-p',dmg:1,k:'heal'})}\n    if(V(d.u.key).skill==='bomb')bombs.push(d);");
rep("  if(st.cmd.p.hp<=0||st.cmd.e.hp<=0)st.over=true;\n}","  if(bombs.length&&!st.bombDepth){st.bombDepth=1;bombs.forEach(d=>{const foe=foeOf(d.u.side);fx.push({to:'cell-'+d.u.side+'-'+d.r+'-'+d.l,txt:'유폭!',k:'info'});laneUnits(st,foe,d.l).forEach(t=>hitUnit(st,t,V(d.u.key).sv+(d.u.star-1),fx))});st.bombDepth=0;cleanup(st,fx);return}\n  if(st.cmd.p.hp<=0||st.cmd.e.hp<=0)st.over=true;\n}");
// attack path: hunt, lance, execute, hex, radiant, gale, inferno
rep("        const order=v.skill==='snipe'?enemies.slice().reverse():enemies;","        let order=v.skill==='snipe'?enemies.slice().reverse():enemies;\n        if(v.skill==='hunt')order=enemies.slice().sort((a,b)=>a.hp-b.hp);");
rep("          const dealt=hitUnit(st,t,atk,fx);acted=true;","          const dmgX=(v.skill==='execute'&&t.hp<=t.max/2)?atk*2:atk;if(dmgX>atk)fx.push({to:'u'+u.uid,txt:'처형!',k:'info'});\n          const dealt=hitUnit(st,t,dmgX,fx);acted=true;\n          if(v.skill==='lance'){const t2=order.filter(x=>x!==t&&x.hp>0)[0];if(t2)hitUnit(st,t2,atk,fx)}\n          if(v.skill==='hex'&&t.hp>0&&t.atk>0){t.atk=Math.max(0,t.atk-skillVal(u));fx.push({to:'u'+t.uid,txt:'저주 -'+skillVal(u),k:'info'})}");
rep("          if(V(t.key).skill==='thorns')hitUnit(st,u,skillVal(t),fx);","          if(V(t.key).skill==='thorns')hitUnit(st,u,skillVal(t),fx);\n          if(v.skill==='radiant'||v.skill==='gale'){[l-1,l+1].forEach(x=>{if(x<0||x>=LANES)return;const f=laneUnits(st,foe,x)[0];if(f)hitUnit(st,f,v.skill==='gale'?atk:skillVal(u),fx)})}");
rep("        }else{if(v.ex==='crit')fx.push({to:'u'+u.uid,k:'skill',sk:'crit'});hitCmd(st,foe,v.ex==='crit'?atk*2:atk,fx,u);acted=true}","        }else{if(v.ex==='crit')fx.push({to:'u'+u.uid,k:'skill',sk:'crit'});hitCmd(st,foe,v.ex==='crit'?atk*2:atk,fx,u);acted=true;\n          if(v.skill==='gale'){[l-1,l+1].forEach(x=>{if(x<0||x>=LANES)return;const f=laneUnits(st,foe,x)[0];if(f)hitUnit(st,f,atk,fx)})}}\n        if(v.skill==='inferno'&&acted&&k===0){fx.push({to:'u'+u.uid,txt:'업화!',k:'info'});eachUnit(st,foe,e=>{if(e.hp>0)hitUnit(st,e,skillVal(u),fx)})}");
// turn start: barrier, spores, root regen, maya
rep("    if(x==='storm'){","    const sk=V(u.key).skill;\n    if(sk==='root'&&u.hp<u.max){u.hp+=1;fx.push({to:'u'+u.uid,dmg:1,k:'heal'})}\n    if(sk==='spores'){const es=[];eachUnit(st,foe,e=>{if(e.hp>0)es.push(e)});if(es.length){const tg=es[Math.floor(Math.random()*es.length)];tg.poison=Math.max(tg.poison,skillVal(u));fx.push({to:'u'+tg.uid,txt:'포자 독',k:'info'})}}\n    if(sk==='barrier'){let w=null;eachUnit(st,side,o=>{if(o.hp>0&&!o.armor&&(!w||o.hp<w.hp))w=o});if(w){w.armor=true;fx.push({to:'u'+w.uid,txt:'보호 마법',k:'info'})}}\n    if(x==='storm'){");
rep("  if(facLv(st,side,'bastion')>=1&&st.cmd[side].hp<st.cmd[side].max){","  if(side==='p'&&st.wl==='maya'){const al=[];eachUnit(st,'p',o=>{if(o.hp>0&&o.hp<o.max)al.push(o)});if(al.length){const o=al[Math.floor(Math.random()*al.length)];o.hp+=1;fx.push({to:'u'+o.uid,dmg:1,k:'heal'})}}\n  if(facLv(st,side,'bastion')>=1&&st.cmd[side].hp<st.cmd[side].max){");
// ---- warlord system ----
rep('\nfunction synChips(side){','\n'+fs.readFileSync('build/warlord.js','utf8')+'\nfunction synChips(side){');
// battle UI: skill button + targeting
rep("bind('#bSkill',()=>{let any=false;eachUnit(st,'e',()=>any=true);if(!any)return toast('공격할 적 유닛이 없어요');ui.targeting=!ui.targeting;ui.sel=-1;renderBattle()});",
"bind('#bSkill',()=>{const A=(WARLORDS[st.wl]||WARLORDS.asten).act;if(A.target==='none'){useWarlordSkill(null);return}let any=false;eachUnit(st,'e',()=>any=true);if(!any)return toast('대상이 될 적 유닛이 없어요');ui.targeting=!ui.targeting;ui.sel=-1;renderBattle()});");
rep("<button class=\"btn sub skillbtn\" id=\"bSkill\" ${ui.phase!=='choose'||ui.skillCd>0?'disabled':''}>번개 일격<small>${ui.skillCd>0?ui.skillCd+'턴 후':'사용 가능'}</small></button>",
"<button class=\"btn sub skillbtn\" id=\"bSkill\" ${ui.phase!=='choose'||ui.skillCd>0?'disabled':''}>${(WARLORDS[st.wl]||WARLORDS.asten).act.n}<small>${ui.skillCd>0?ui.skillCd+'턴 후':'사용 가능'}</small></button>");
rep("const descTxt=ui.targeting?'<b>번개 일격</b><br>공격할 적 유닛을 누르세요'","const descTxt=ui.targeting?`<b style=\"color:#ffd667\">${(WARLORDS[st.wl]||WARLORDS.asten).act.n}</b><br>${(WARLORDS[st.wl]||WARLORDS.asten).act.d}<br><span style=\"opacity:.7\">${(WARLORDS[st.wl]||WARLORDS.asten).act.target==='lane'?'적 줄 하나를 누르세요':'적 유닛을 누르세요'}</span>`");
rep("    if(ui.targeting&&u){ui.targeting=false;ui.skillCd=3;const fx=[];const el=document.getElementById('u'+u.uid);if(el)strikeFx(el);hitUnit(st,u,3,fx);cleanup(st,fx);qp('skill');sfx('cmd');doFx(fx).then(()=>renderBattle());return}",
"    if(ui.targeting){const A=(WARLORDS[st.wl]||WARLORDS.asten).act;if(A.target==='lane'){if(!laneUnits(st,'e',l).length)return toast('적이 있는 줄을 고르세요');useWarlordSkill(l);return}if(u){useWarlordSkill(u);return}}");
// target highlight for lane mode: cells in lane with units
rep("cell.classList.toggle('target',side==='e'&&!!ui.targeting&&!!u);","cell.classList.toggle('target',side==='e'&&!!ui.targeting&&(!!u||((WARLORDS[st.wl]||{act:{}}).act.target==='lane'&&laneUnits(st,'e',l).length>0)));");
// commander panel shows warlord
rep("if(side==='p')return `<div class=\"pt\">${cmdPortrait('player')}</div><div class=\"nm\">나의 지휘관</div>","if(side==='p')return `<div class=\"pt\">${wlArt(st.wl in WARLORDS?st.wl:'asten')}</div><div class=\"nm\">${(WARLORDS[st.wl]||WARLORDS.asten).n}</div>");
// lobby: profile -> warlords, avatar art
rep('<div class="prof"><div class="ava">${cmdPortrait(\'player\')}</div><div class="pinfo"><div class="pname">지휘관</div>','<div class="prof" id="bProf"><div class="ava">${wlArt(save.warlord in WARLORDS?save.warlord:\'asten\')}</div><div class="pinfo"><div class="pname">${WL().n} <small style="opacity:.7">지휘관 변경 ›</small></div>');
rep("bind('#bQuest',showQuests);","bind('#bProf',showWarlords);bind('#bQuest',showQuests);");
// save defaults + startup unlock sync
rep("save=loadSave();if(save.tut===undefined)","save=loadSave();if(!save.warlord)save.warlord='asten';if(!save.wl)save.wl={};checkLeagueUnlock();if(save.tut===undefined)");
// rules text
rep("<p><b>진영</b>:","<p><b>지휘관</b>: 로비 왼쪽 위 프로필을 눌러 지휘관을 고를 수 있어요. 지휘관마다 체력, 패시브, 전투 스킬이 달라요. 리그, 모험 진행, 보석으로 새 지휘관을 해금해요.</p>\n  <p><b>진영</b>:");
rep("const VERSION='v1.1.1 베타';","const VERSION='v1.2 베타';");rep('const ASSET_V="11";','const ASSET_V="12";');
// preload warlords+bosses
rep('"bg_lobby","bg_map","i_battle"','"bg_lobby","bg_map","w_seraphine","w_orwan","w_maya","w_kardum","w_nox","c_boss2","c_boss3","c_boss4","i_battle"');
// css
rep('</style>',`
/* v1.2 */
.wlgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.wlcard{display:flex;gap:10px;background:linear-gradient(#3b3168cc,#221b42cc);border:2px solid #ffffff22;border-radius:16px;padding:10px}
.wlcard.cur{border-color:var(--fc);box-shadow:0 0 14px var(--fc)}
.wlcard.lock .wart{filter:grayscale(.9) brightness(.55)}
.wart{width:96px;height:110px;flex:none;border-radius:12px;overflow:hidden;border:3px solid var(--fc)}
.wart .pt{width:100%;height:100%}
.winfo{flex:1;display:flex;flex-direction:column;gap:3px;font-size:11.5px;line-height:1.35}
.wname{font-size:17px;display:flex;align-items:center;gap:4px}
.wl b{color:#9fd8ff}
.wbtn{margin-top:auto}
.wbtn .done{color:#7dffa1;font-size:13px}
.wbtn .lk{font-size:11px;opacity:.75}
.prof{cursor:pointer}
.pname small{font-size:10px}
</style>`);
fs.writeFileSync('index.html',s);
new Function(s.split('<script>')[1].split('</script>')[0]);
console.log('ok',Object.keys(eval('('+s.match(/const HEROES=(\{[\s\S]*?\n\});/)[1]+')')).length);
