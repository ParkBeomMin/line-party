const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=f=>fs.readFileSync('build/'+f,'utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,80));s=s.split(a).join(b)};
const between=(a,b,txt)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);if(i<0||j<0)throw new Error('between miss '+a);s=s.slice(0,i)+txt+s.slice(j)};
const fnRange=(name)=>{const i=s.indexOf('\nfunction '+name+'(');if(i<0)throw new Error('fn miss '+name);const re=/\n(function |const |let |\/\* =====|window\.|ensureDaily\(\);showLobby)/g;re.lastIndex=i+5;const m=re.exec(s);return [i,m.index]};
const replaceFn=(name,txt)=>{const [i,j]=fnRange(name);s=s.slice(0,i)+'\n'+txt.trim()+s.slice(j)};
const removeFn=(name)=>{const [i,j]=fnRange(name);s=s.slice(0,i)+s.slice(j)};
// 1 battle rules
between('/* ===================== 전투 규칙','/* ===================== AI',R('rules.js'));
// 2 ops
replaceFn('rollChest',R('ops.js'));
removeFn('openChestModal');removeFn('checkLeagueUnlock');
// old canLevel/lvGold/anyUpgrade one-liners
s=s.replace(/\nfunction canLevel\(k\)\{const o=save\.owned\[k\];[^\n]*/,'');
s=s.replace(/\nfunction lvGold\(k\)\{[^\n]*/,'');
s=s.replace(/\nfunction anyUpgrade\(\)\{return Object\.keys\(save\.owned\)\.some\(k=>canLevel\(k\)[^\n]*/,'');
// 3 heroes screen
replaceFn('showHeroes',R('heroes.js'));
// 4 portrait
rep('function portrait(k){const H=HEROES[k];return `<div class="pt" style="background:radial-gradient(circle at 50% 30%,${CLS[H.cls].bg2},${CLS[H.cls].bg} 75%)">${artImg("h_"+k)}</div>`}',
 'function portrait(id){if(!id.includes("_"))id=id+"_"+HEROES[id].rar;const H=HEROES[baseOf(id)];return `<div class="pt" style="background:radial-gradient(circle at 50% 30%,${CLS[H.cls].bg2},${CLS[H.cls].bg} 75%)">${artImg(artOf(id))}</div>`}');
rep('(function preload(){window.__imgs=[];Object.keys(HEROES).forEach(k=>{const i=new Image();i.src="assets/h_"+k+".webp?v="+ASSET_V;__imgs.push(i)});',
 '(function preload(){window.__imgs=[];Object.keys(HEROES).forEach(b=>versionsOf(b).forEach(id=>{const i=new Image();i.src="assets/"+artOf(id)+".webp?v="+ASSET_V;__imgs.push(i)}));');
// preload must run after V defs: move preload IIFE to end of script
const pi=s.indexOf('(function preload(){');const pj=s.indexOf('})();',pi)+5;const pre=s.slice(pi,pj);s=s.slice(0,pi)+s.slice(pj);
rep('ensureDaily();showLobby();\n</script>',pre+'\nensureDaily();showLobby();\n</script>');
// 5 save
replaceFn('defaultSave',`function defaultSave(){
  const owned={};START_OWNED.forEach(k=>owned[vid(k,HEROES[k].rar)]={lv:1,cards:0});
  return {v:3,gold:150,gems:30,owned,deck:START_OWNED.map(k=>vid(k,HEROES[k].rar)),trophies:0,bestLeague:0,cleared:0,
    chests:[{t:'wood',st:'ready'},null,null,null],cycle:0,
    quests:null,idle:{last:Date.now()},daily:{date:0,wins:0},shop:{date:0,free:false},stats:{w:0,l:0},seen:{}};
}`);
replaceFn('loadSave',`function loadSave(){
  try{const s=JSON.parse(localStorage.getItem(SAVE_KEY));
    if(s&&s.v===2){const o={};Object.entries(s.owned).forEach(([k,v])=>{if(HEROES[k])o[vid(k,HEROES[k].rar)]=v});s.owned=o;s.deck=s.deck.filter(k=>HEROES[k]).map(k=>vid(k,HEROES[k].rar));s.v=3}
    if(s&&s.v===3)return s}catch(e){}
  return defaultSave();
}`);
// save object must load after V helpers: defer "let save=loadSave();" until after rules
rep('let save=loadSave();\n','let save=null;\n');
rep(pre+'\nensureDaily();showLobby();',"save=loadSave();persist();\n"+pre+'\nensureDaily();showLobby();');
// 6 hero data
rep("necro:{name:'모르가',cls:'support',rar:2,atk:0,hp:4,skill:'necro',sv:2,","necro:{name:'모르가',cls:'support',rar:2,atk:0,hp:4,skill:'necro',sv:0,");
// 7 deck helpers & enemy decks
replaceFn('ensureDeck',`function ensureDeck(){
  save.deck=save.deck.filter(id=>save.owned[id]);const own=Object.keys(save.owned);let i=0;
  while(save.deck.length<8&&i<60){const id=own[i%own.length];if(save.deck.filter(x=>x===id).length<2)save.deck.push(id);i++}
  persist();
}`);
replaceFn('playerLvs','function playerLvs(){const o={};Object.keys(save.owned).forEach(id=>o[id]=save.owned[id].lv);return o}');
rep("startBattle({mode:'stage',idx:i,eName:S.n,eLook:S.cmd,eHp:S.hp,eDeck:S.deck,eLvs:elv,","const eDeck=S.deck.map(b=>toVid(b,S.t||0));const elv2={};eDeck.forEach(id=>elv2[id]=S.lv);\n  startBattle({mode:'stage',idx:i,eName:S.n,eLook:S.cmd,eHp:S.hp,eDeck,eLvs:elv2,");
// daily
rep("const elv={};deck.forEach(k=>elv[k]=lv);\n  const P=BOSS_PASSIVES","const btier=Math.min(3,1+Math.floor(save.bestLeague/2));const vdeck=deck.map(b=>toVid(b,btier));const elv={};vdeck.forEach(k=>elv[k]=lv);\n  const P=BOSS_PASSIVES");
rep("eHp:30+lv*2,eDeck:deck,eLvs:elv,noise:0,passive:P.id","eHp:30+lv*2,eDeck:vdeck,eLvs:elv,noise:0,passive:P.id");
rep("const pool=Object.keys(HEROES).filter(k=>!HEROES[k].token);\n  const deck=[];for(let i=0;i<8;i++)deck.push(pool[Math.floor(R()*pool.length)]);\n  const lvs=Object.values(save.owned).map(o=>o.lv);const lv=Math.max(2,","const pool=Object.keys(HEROES).filter(k=>!HEROES[k].token);\n  const deck=[];for(let i=0;i<8;i++)deck.push(pool[Math.floor(R()*pool.length)]);\n  const lvs=Object.values(save.owned).map(o=>o.lv);const lv=Math.max(1,");
// arena
rep("const deck=[];for(let i=0;i<8;i++)deck.push(pool[rnd(pool.length)]);\n  const lvs=Object.values(save.owned).map(o=>o.lv);const avg=lvs.reduce((a,b)=>a+b,0)/lvs.length;\n  const lv=Math.max(1,Math.round(avg+(Math.random()*1.4-.6)+li*.25));\n  const elv={};deck.forEach(k=>elv[k]=lv);",
"const cap=Math.min(3,Math.floor(li/2));const deck=[];for(let i=0;i<8;i++){const b=pool[rnd(pool.length)];deck.push(toVid(b,rr(0,cap)))}\n  const dk=save.deck.map(id=>save.owned[id]?save.owned[id].lv:1);const avg=dk.reduce((a,b)=>a+b,0)/dk.length;\n  const lv=Math.max(1,Math.round(avg+(Math.random()*1.4-.6)+li*.15));\n  const elv={};deck.forEach(k=>elv[k]=lv);");
// 8 battle UI lookups
rep("ui.log=`적이 ${HEROES[card.key].name}","ui.log=`적이 ${V(card.key).name}");
rep("function unitHTML(u){\n  const H=HEROES[u.key];","function unitHTML(u){\n  const H=V(u.key);");
rep('return `<div class="unit ${u.side} ${u.frozen?\'frozen\':\'\'}','return `<div class="unit ${u.side} t${H.tier} ${u.frozen?\'frozen\':\'\'}');
rep("handArea=ui.hand.map((c,i)=>{const H=HEROES[c.key];const b=baseStats(c.key,c.lv,c.star);return `<div class=\"card ${i===ui.sel?'sel':''} ${c.star>1?'merged':''}\" data-hi=\"${i}\" style=\"border-color:${RAR[H.rar].c}\">",
"handArea=ui.hand.map((c,i)=>{const H=V(c.key);const b=baseStats(c.key,c.lv,c.star);return `<div class=\"card t${H.tier} ${i===ui.sel?'sel':''} ${c.star>1?'merged':''}\" data-hi=\"${i}\">");
rep("sel?`<b>${HEROES[sel.key].name}</b> ${'★'.repeat(sel.star)} (${CLS[HEROES[sel.key].cls].n})<br>${HEROES[sel.key].desc}","sel?`<b style=\"color:${RAR[V(sel.key).tier].c}\">${V(sel.key).name}</b> ${'★'.repeat(sel.star)} (${CLS[V(sel.key).cls].n})<br>${V(sel.key).desc}${V(sel.key).ex?'<br><span style=\"color:#ffd667\">'+V(sel.key).exd+'</span>':''}");
replaceFn('infoText',"function infoText(u){const H=V(u.key);return `<b style=\"color:${RAR[H.tier].c}\">${H.name}</b> ${'★'.repeat(u.star)} Lv${u.lv} (${CLS[H.cls].n})<br>공격 ${effAtk(st,u)} · 체력 ${u.hp}/${u.max}<br>${H.desc}${H.ex?'<br><span style=\"color:#ffd667\">'+H.exd+'</span>':''}`}");
rep("unlocks.forEach(k=>extra+=`<div style=\"display:flex;align-items:center;justify-content:center;gap:8px\"><div style=\"width:52px;height:58px;border-radius:9px;overflow:hidden\">${portrait(k)}</div><b style=\"color:#ffd667\">${HEROES[k].name}</b> 합류!</div>`);",
"unlocks.forEach(k=>extra+=`<div style=\"display:flex;align-items:center;justify-content:center;gap:8px\"><div style=\"width:52px;height:58px;border-radius:9px;overflow:hidden\">${portrait(k)}</div><b style=\"color:#ffd667\">${V(k).name}</b> 합류!</div>`);");
rep("if(after>save.bestLeague){leagueUp=LEAGUES[after];gems+=10*(after);unlocks=checkLeagueUnlock()}","if(after>save.bestLeague){leagueUp=LEAGUES[after];gems+=10*(after);unlocks=checkLeagueUnlock();if(after>=EVO_LEAGUE&&before<EVO_LEAGUE)setTimeout(()=>toast('진화가 열렸어요! 영웅 화면에서 확인하세요'),300)}");
// simulate deck lv
// 9 stages tiers & levels
const ST=[[1,0],[1,0],[2,0],[2,0],[2,1],[2,1],[3,1],[3,1],[3,2],[3,2],[4,2],[4,2]];
let si=0;s=s.replace(/(\{n:'[^']+',cmd:'[^']+',hp:\d+,)lv:\d+,/g,(m,a)=>{const x=ST[si++];return x?a+'lv:'+x[0]+',t:'+x[1]+',':m});
// stage list label
rep("<div class=\"ds\">체력 ${s.hp} · 적 Lv${s.lv}</div>","<div class=\"ds\">체력 ${s.hp} · 적 <span style=\"color:${RAR[s.t||0].c}\">${RAR[s.t||0].n}</span> Lv${s.lv}</div>");
// 10 rules text
rep("<p><b>성장</b>: 아레나에서 이기면 트로피와 상자.","<p><b>등급과 진화</b>: 영웅마다 일반, 희귀, 영웅, 전설 버전이 따로 있어요. 같은 버전 카드를 모아 상위 버전 카드로 바꾸는 게 진화예요 (청동 리그부터, 상위 버전을 상자에서 한 번은 얻어야 가능). 전설 버전은 전용 스킬이 하나 더 있어요.</p>\n  <p><b>성장</b>: 아레나에서 이기면 트로피와 상자.");
rep("const VERSION='v0.3 베타';","const VERSION='v0.4 베타';");
rep('const ASSET_V="3";','const ASSET_V="4";');
// quest
rep("{id:'kill',n:'적 유닛 15기 쓰러뜨리기',goal:15,gold:60,gems:2}","{id:'kill',n:'적 유닛 15기 쓰러뜨리기',goal:15,gold:60,gems:2},\n  {id:'place',n:'유닛 20번 놓기',goal:20,gold:40,gems:1}");
// 11 css
rep('.ver{position:absolute;','.t0{--tc:#c9d0da}.t1{--tc:#5fb0ff}.t2{--tc:#c77dff}.t3{--tc:#ffc04d}\n.card.t0,.card.t1,.card.t2,.card.t3{border-color:var(--tc)}\n.card.t2,.unit.t2{box-shadow:0 0 8px #c77dff99}\n.card.t3,.unit.t3{box-shadow:0 0 12px #ffc04dcc}\n.unit.t1:after,.unit.t2:after,.unit.t3:after{content:"";position:absolute;left:3px;top:15px;width:8px;height:8px;border-radius:50%;background:var(--tc);box-shadow:0 0 4px var(--tc);border:1px solid #000}\n.herogrid{grid-template-columns:repeat(6,1fr)!important;gap:7px!important}\n.hcard{border-color:var(--tc,#ffffff18)!important}\n.hcard.t3{box-shadow:0 0 10px #ffc04d88}\n.hcard.indeck{outline:2px solid #fff;outline-offset:-4px}\n.hcard .art{height:78px!important}\n.hcard .tn{font-size:10px;font-weight:800}\n.hcard.unk{opacity:.75}\n.hcard .upd{position:absolute;bottom:3px;right:3px;background:#23a650;border-radius:6px;font-size:10px;font-weight:900;padding:1px 6px;animation:glow3 1s infinite}\n.deckrow .ds{border:2px solid var(--tc,#ffffff33)}\n.got .art{border:2px solid var(--tc,#fff3)!important}\n.got .newb{position:absolute;top:-6px;left:-4px;background:#e0453a;color:#fff;font-size:10px;font-weight:900;border-radius:6px;padding:1px 5px}\n.modal .box.wide{width:620px}\n.dwrap{display:flex;gap:16px;text-align:left}\n.dart{width:170px;height:190px;flex:none;border-radius:14px;overflow:hidden;border:3px solid var(--tc)}\n.dart.t3{box-shadow:0 0 18px #ffc04d}\n.dinfo{flex:1;display:flex;flex-direction:column;gap:7px}\n.dname{font-size:22px;font-weight:900}\n.dstat{font-size:13px;display:flex;align-items:center;gap:4px;flex-wrap:wrap}\n.dsk{font-size:12px;line-height:1.5;background:#00000044;border-radius:10px;padding:7px 9px}\n.dbtns{display:flex;flex-wrap:wrap;gap:6px}\n.evoline{display:flex;align-items:center;justify-content:center;gap:6px}\n.evo{width:66px;font-size:10px;font-weight:800;text-align:center;cursor:pointer}\n.evo .art{width:66px;height:70px;border-radius:9px;overflow:hidden;border:2px solid var(--tc)}\n.evo.cur .art{outline:2px solid #fff;outline-offset:1px}\n.arr{font-size:22px;opacity:.6}\n.evofx{display:flex;align-items:center;justify-content:center;gap:14px}\n.evofx .art{width:120px;height:134px;border-radius:12px;overflow:hidden;border:3px solid var(--tc)}\n.glowin{animation:glowin 1.2s ease-out}\n@keyframes glowin{0%{transform:scale(.6);filter:brightness(4)}60%{transform:scale(1.08);filter:brightness(1.6)}100%{transform:scale(1)}}\n.ver{position:absolute;');
fs.writeFileSync('index.html',s);
const js=s.split('<script>')[1].split('</script>')[0];new Function(js);
console.log('ok',s.length,'HEROES[ refs left:',(s.match(/HEROES\[[a-z.]+\.key\]/g)||[]).length);
