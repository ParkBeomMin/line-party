const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
// class
rep("const CLS={melee:{n:'근접',","const CLS={building:{n:'건물',bg:'#4a4a5a',bg2:'#8a8a9a'},melee:{n:'근접',");
// heroes
rep("  skel:{fac:'ember',name:'해골',","  watchtower:{fac:'bastion',name:'감시탑',cls:'building',fixed:true,rar:1,atk:0,hp:9,skill:'tower',sv:2,desc:'감시탑: 내 턴마다 같은 줄 맨 앞 적에게 2 피해',look:{}},\n  fountain:{fac:'bastion',name:'치유의 샘',cls:'building',fixed:true,rar:0,atk:0,hp:8,skill:'fountain',sv:1,desc:'치유의 샘: 내 턴마다 같은 줄 아군 모두 1 회복',look:{}},\n  bush:{fac:'wild',name:'가시 덤불',cls:'building',fixed:true,rar:0,atk:0,hp:11,skill:'thorns',sv:2,desc:'가시: 나를 때린 적에게 2 피해',look:{}},\n  lifetree:{fac:'wild',name:'생명의 나무',cls:'building',fixed:true,rar:2,atk:0,hp:12,skill:'lifetree',sv:2,desc:'생명의 나무: 내 턴마다 가장 다친 아군 2 회복, 지휘관 1 회복',look:{}},\n  altar:{fac:'ember',name:'화염 제단',cls:'building',fixed:true,rar:1,atk:0,hp:8,skill:'altar',sv:1,desc:'화염 제단: 같은 줄 아군 공격 +1',look:{}},\n  powder:{fac:'ember',name:'화약고',cls:'building',fixed:true,rar:0,atk:0,hp:6,skill:'bomb',sv:3,desc:'화약고: 무너지면 같은 줄 적 전체에 3 피해',look:{}},\n  skel:{fac:'ember',name:'해골',");
rep("  skel:['해골']\n};","  watchtower:[null,'감시탑'],fountain:['치유의 샘'],bush:['가시 덤불'],lifetree:[null,null,'생명의 나무'],altar:[null,'화염 제단'],powder:['화약고'],\n  skel:['해골']\n};");
// versions: buildings fixed
rep("function versionsOf(b){const out=[];for(let t=HEROES[b].rar;t<=3;t++)out.push(vid(b,t));return out}","function versionsOf(b){if(HEROES[b].fixed)return [vid(b,HEROES[b].rar)];const out=[];for(let t=HEROES[b].rar;t<=3;t++)out.push(vid(b,t));return out}");
rep("function toVid(b,t){return vid(b,Math.max(HEROES[b].rar,Math.min(3,t)))}","function toVid(b,t){if(HEROES[b].fixed)return vid(b,HEROES[b].rar);return vid(b,Math.max(HEROES[b].rar,Math.min(3,t)))}");
rep("function evoInfo(id){\n  const t=tierOf(id);if(t>=3)return {ok:false,max:true};","function evoInfo(id){\n  const t=tierOf(id);if(t>=3||HEROES[baseOf(id)].fixed)return {ok:false,max:true};");
// building stat growth: hp grows with level more
// poison immunity
rep("eachUnit(st,side,u=>{if(u.poison>0){u.poison--;u.hp-=1;fx.push({to:'u'+u.uid,dmg:1,k:'dmg'})}});","eachUnit(st,side,u=>{if(V(u.key).cls==='building'){u.poison=0;u.frozen=false;return}if(u.poison>0){u.poison--;u.hp-=1;fx.push({to:'u'+u.uid,dmg:1,k:'dmg'})}});");
// building turn effects
rep("    if(sk==='root'&&u.hp<u.max){","    if(sk==='tower'){const t=laneUnits(st,foe,(findPos(st,u)||[0,0])[1])[0];if(t){fx.push({to:'u'+u.uid,txt:'',k:'info',fxk:'spike'});hitUnit(st,t,skillVal(u),fx)}}\n    if(sk==='fountain'){const p=findPos(st,u);if(p)laneUnits(st,side,p[1]).forEach(o=>{if(o!==u&&o.hp>0&&o.hp<o.max){const h=Math.min(skillVal(u),o.max-o.hp);o.hp+=h;fx.push({to:'u'+o.uid,dmg:h,k:'heal'})}})}\n    if(sk==='lifetree'){let w=null;eachUnit(st,side,o=>{if(o.hp>0&&o.hp<o.max&&(!w||o.max-o.hp>w.max-w.hp))w=o});if(w){const h=Math.min(skillVal(u),w.max-w.hp);w.hp+=h;fx.push({to:'u'+w.uid,dmg:h,k:'heal'})}if(st.cmd[side].hp<st.cmd[side].max){st.cmd[side].hp+=1;fx.push({to:'cmd-'+side,dmg:1,k:'heal'})}}\n    if(sk==='root'&&u.hp<u.max){");
// altar aura in effAtk
rep("  if(V(u.key).fac==='ember'&&facLv(st,u.side,'ember')>=1)a+=1;","  if(V(u.key).fac==='ember'&&facLv(st,u.side,'ember')>=1)a+=1;\n  laneUnits(st,u.side,pos[1]).forEach(o=>{if(o!==u&&V(o.key).skill==='altar')a+=skillVal(o)});");
// display '-' for buildings
rep("${v.cls==='support'?'-':st0.a}","${v.cls==='support'||v.cls==='building'?'-':st0.a}");
rep("H.skill==='heal'?'+'+skillVal(u):H.cls==='support'?'-':effAtk(st,u);","H.skill==='heal'?'+'+skillVal(u):(H.cls==='support'||H.cls==='building')?'-':effAtk(st,u);");
rep("<span class=\"a\">${H.cls==='support'?'-':b.a}</span>","<span class=\"a\">${H.cls==='support'||H.cls==='building'?'-':b.a}</span>");
// placement hint
rep("${V(sel.key).cls==='melee'?'근접: 앞쪽 두 열':V(sel.key).cls==='support'?'지원: 어느 열이든':'원거리·마법: 뒤쪽 두 열'}","${V(sel.key).cls==='melee'?'근접: 앞쪽 두 열':V(sel.key).cls==='support'?'지원: 어느 열이든':V(sel.key).cls==='building'?'건물: 어느 열이든, 공격하지 않고 줄을 막아요':'원거리·마법: 뒤쪽 두 열'}");
// AI: buildings in back or front fine; small bonus
rep("if(c==='support'&&r===2)s+=.6});","if(c==='support'&&r===2)s+=.6;if(c==='building'&&r===0)s+=.4});");
// leagues
rep("{n:'견습',t:0,c:'#8a8f99',un:[]}","{n:'견습',t:0,c:'#8a8f99',un:['fountain']}");
rep("un:['bear','bron']}","un:['bear','bron','bush']}");
rep("un:['sniper','toto']}","un:['sniper','toto','powder']}");
rep("un:['drum','laila']}","un:['drum','laila','watchtower']}");
rep("un:['knight','pipi','volka']}","un:['knight','pipi','volka','altar']}");
rep("un:['bolt','raven','elia']}","un:['bolt','raven','elia','lifetree']}");
// rules
rep("<p><b>지휘관</b>:","<p><b>건물</b>: 감시탑, 치유의 샘 같은 건물은 어느 열에든 놓을 수 있어요. 공격은 하지 않지만 줄을 막아 지휘관을 지키고, 매 턴 고유 효과를 내요. 독과 빙결에 걸리지 않고, 진화 없이 레벨업만 해요.</p>\n  <p><b>지휘관</b>:");
// stage decks: sprinkle buildings
rep("[[4,7,'volka'],","[[1,6,'fountain'],[3,6,'bush'],[6,6,'watchtower'],[9,6,'altar'],[10,6,'powder'],[4,7,'volka'],");
rep("const VERSION='v1.6 베타';","const VERSION='v1.7 베타';");
rep('</style>',`
.unit.cls-building .ubody{animation:none!important}
.unit.cls-building .spr{object-position:50% 100%}
</style>`);
fs.writeFileSync('index.html',s);new Function(s.split('<script>')[1].split('</script>')[0]);console.log('ok');
