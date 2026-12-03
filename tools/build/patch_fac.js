const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.split(a).join(b)};
// 1. hero factions
const FACMAP={shield:'bastion',knight:'bastion',priest:'bastion',archer:'bastion',drum:'bastion',bear:'wild',poison:'wild',sniper:'wild',frost:'wild',berserk:'wild',sword:'ember',fire:'ember',bolt:'ember',dragon:'ember',necro:'ember',skel:'ember'};
for(const [k,f] of Object.entries(FACMAP)){const re=new RegExp('\\n  '+k+":\\{name:");if(!re.test(s))throw new Error('hero '+k);s=s.replace(re,m=>m+"/*f*/");s=s.replace("\n  "+k+":{name:/*f*/","\n  "+k+":{fac:'"+f+"',name:")}
// 2. faction data after CLS
rep("const RAR=[","const FAC={\n  bastion:{n:'성채',c:'#7fb4ff',d:'균형 잡힌 능력치, 지원과 보호',s2:'2기 이상: 내 턴마다 지휘관 체력 1 회복',s4:'4기 이상: 모든 아군이 받는 피해 -1'},\n  wild:{n:'들숲',c:'#6fdc7a',d:'높은 체력, 재생과 상태이상',s2:'2기 이상: 들숲 유닛이 내 턴마다 체력 1 회복',s4:'4기 이상: 새로 놓는 들숲 유닛 체력 +3'},\n  ember:{n:'잿불',c:'#ff8a4a',d:'높은 공격력, 폭발적인 피해',s2:'2기 이상: 잿불 유닛 공격 +1',s4:'4기 이상: 잿불 유닛이 지휘관에게 주는 피해 +2'}\n};\nconst FAC_KEYS=['bastion','wild','ember'];\nconst RAR=[");
// 3. V gets fac
rep("const o={id,base:b,tier:t,name:VNAMES[b][t]||H.name,cls:H.cls,","const o={id,base:b,tier:t,fac:H.fac,name:VNAMES[b][t]||H.name,cls:H.cls,");
// 4. synergy helpers + effects
rep("function canAttack(st,u,r,l){","function facCount(st,side,f){let n=0;eachUnit(st,side,u=>{if(u.hp>0&&V(u.key).fac===f)n++});return n}\nfunction facLv(st,side,f){const n=facCount(st,side,f);return n>=4?2:n>=2?1:0}\nfunction canAttack(st,u,r,l){");
// ember2 atk
rep("eachUnit(st,u.side,(o,r)=>{if(o===u)return;const ov=V(o.key);if(ov.skill!=='drum')return;if(ov.ex==='warsong'||r===pos[0])a+=skillVal(o)});\n  return a;",
"eachUnit(st,u.side,(o,r)=>{if(o===u)return;const ov=V(o.key);if(ov.skill!=='drum')return;if(ov.ex==='warsong'||r===pos[0])a+=skillVal(o)});\n  if(V(u.key).fac==='ember'&&facLv(st,u.side,'ember')>=1)a+=1;\n  return a;");
// hitCmd with src (ember4)
rep("function hitCmd(st,side,dmg,fx){\n  if(st.passive==='iron'&&side==='e')dmg=Math.max(0,dmg-1);",
"function hitCmd(st,side,dmg,fx,src){\n  if(src&&V(src.key).fac==='ember'&&facLv(st,src.side,'ember')>=2)dmg+=2;\n  if(st.passive==='iron'&&side==='e')dmg=Math.max(0,dmg-1);");
rep("if(t)hitUnit(st,t,skillVal(u),fx);else hitCmd(st,foe,skillVal(u),fx)}","if(t)hitUnit(st,t,skillVal(u),fx);else hitCmd(st,foe,skillVal(u),fx,u)}");
rep("if(enemies.length)enemies.forEach(t=>{hitUnit(st,t,atk,fx);if(v.ex==='burn'&&t.hp>0)t.poison=Math.max(t.poison,1)});else hitCmd(st,foe,atk,fx);",
"if(enemies.length)enemies.forEach(t=>{hitUnit(st,t,atk,fx);if(v.ex==='burn'&&t.hp>0)t.poison=Math.max(t.poison,1)});else hitCmd(st,foe,atk,fx,u);");
rep("}else{hitCmd(st,foe,v.ex==='crit'?atk*2:atk,fx);acted=true}","}else{hitCmd(st,foe,v.ex==='crit'?atk*2:atk,fx,u);acted=true}");
// bastion4 damage reduction
rep("  t.hp-=dmg;fx.push({to:'u'+t.uid,dmg,k:'dmg'});\n  if(v.skill==='rage'","  if(dmg>0&&facLv(st,t.side,'bastion')>=2)dmg=Math.max(0,dmg-1);\n  t.hp-=dmg;fx.push({to:'u'+t.uid,dmg,k:'dmg'});\n  if(v.skill==='rage'");
// wild4 on place
rep("else{u=makeUnit(card,side);st.board[side][r][l]=u;if(side==='p'&&st.passive==='venom')u.poison=1}",
"else{u=makeUnit(card,side);st.board[side][r][l]=u;if(side==='p'&&st.passive==='venom')u.poison=1;if(V(u.key).fac==='wild'&&facLv(st,side,'wild')>=2){u.max+=3;u.hp+=3;fx.push({to:'u'+u.uid,txt:'들숲의 축복 +3',k:'info'})}}\n  if(side==='p'&&FAC_KEYS.some(f=>facCount(st,'p',f)>=4))st.fac4=true;");
// bastion2 / wild2 at turn start
rep("  if(side==='e'&&st.passive==='warlord'){st.eTurns","  if(facLv(st,side,'bastion')>=1&&st.cmd[side].hp<st.cmd[side].max){st.cmd[side].hp+=1;fx.push({to:'cmd-'+side,dmg:1,k:'heal'})}\n  if(facLv(st,side,'wild')>=1)eachUnit(st,side,u=>{if(u.hp>0&&u.hp<u.max&&V(u.key).fac==='wild'){u.hp+=1;fx.push({to:'u'+u.uid,dmg:1,k:'heal'})}});\n  if(side==='e'&&st.passive==='warlord'){st.eTurns");
// 5. emblem helper + preload
rep('function chestSVG(t,open){','function facIcon(f,cls){return `<img class="${cls||\'fe\'}" src="assets/f_${f}.webp?v=${ASSET_V}" alt="" draggable="false">`}\nfunction chestSVG(t,open){');
rep('["wood","silver","gold","boss"].forEach(k=>{const i=new Image();i.src="assets/x_"+k+".webp?v="+ASSET_V;__imgs.push(i)})','["wood","silver","gold","boss"].forEach(k=>{const i=new Image();i.src="assets/x_"+k+".webp?v="+ASSET_V;__imgs.push(i)});FAC_KEYS.forEach(k=>{const i=new Image();i.src="assets/f_"+k+".webp?v="+ASSET_V;__imgs.push(i)})');
// 6. unit/card emblem
rep('<div class="st">${\'★\'.repeat(u.star)}</div><div class="ic">${ic.join(\'\')}</div>','<div class="st">${\'★\'.repeat(u.star)}</div>${facIcon(H.fac)}<div class="ic">${ic.join(\'\')}</div>');
rep('${portrait(c.key)}<div class="nm">${H.name}</div>','${portrait(c.key)}${facIcon(H.fac)}<div class="nm">${H.name}</div>');
// 7. synergy chips in commander panels
rep('<div class="cmdp p" id="cmd-p"><div class="pt">${cmdPortrait(\'player\')}</div><div class="nm">나의 지휘관</div><div class="hpbar"><i style="width:${cp.hp/cp.max*100}%"></i><b>${cp.hp} / ${cp.max}</b></div></div>',
'<div class="cmdp p" id="cmd-p"><div class="pt">${cmdPortrait(\'player\')}</div><div class="nm">나의 지휘관</div><div class="hpbar"><i style="width:${cp.hp/cp.max*100}%"></i><b>${cp.hp} / ${cp.max}</b></div>${synChips(\'p\')}</div>');
rep('<div class="hpbar"><i style="width:${ce.hp/ce.max*100}%"></i><b>${ce.hp} / ${ce.max}</b></div></div>','<div class="hpbar"><i style="width:${ce.hp/ce.max*100}%"></i><b>${ce.hp} / ${ce.max}</b></div>${synChips(\'e\')}</div>');
rep("function infoText(u){","function synChips(side){return `<div class=\"syn\">${FAC_KEYS.map(f=>{const n=facCount(st,side,f),lv=n>=4?2:n>=2?1:0;return `<div class=\"chip lv${lv}\" data-fac=\"${f}\" style=\"--fc:${FAC[f].c}\">${facIcon(f,'ci')}<b>${n}</b></div>`}).join('')}</div>`}\nfunction infoText(u){");
// synergy chip click -> info
rep("bind('#bSpeed',()=>{SPEED=SPEED>1?1:2;renderBattle()});","app.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{const F=FAC[c.dataset.fac];ui.info=`<b style=\"color:${F.c}\">${F.n}</b> 진영 시너지<br>${F.s2}<br>${F.s4}`;renderBattle()});\n  bind('#bSpeed',()=>{SPEED=SPEED>1?1:2;renderBattle()});");
// infoText faction line
rep("return `<b style=\"color:${RAR[H.tier].c}\">${H.name}</b> ${'★'.repeat(u.star)} Lv${u.lv} (${CLS[H.cls].n})<br>","return `<b style=\"color:${RAR[H.tier].c}\">${H.name}</b> ${'★'.repeat(u.star)} Lv${u.lv} (<span style=\"color:${FAC[H.fac].c}\">${FAC[H.fac].n}</span> ${CLS[H.cls].n})<br>");
rep("sel?`<b style=\"color:${RAR[V(sel.key).tier].c}\">${V(sel.key).name}</b> ${'★'.repeat(sel.star)} (${CLS[V(sel.key).cls].n})","sel?`<b style=\"color:${RAR[V(sel.key).tier].c}\">${V(sel.key).name}</b> ${'★'.repeat(sel.star)} (<span style=\"color:${FAC[V(sel.key).fac].c}\">${FAC[V(sel.key).fac].n}</span> ${CLS[V(sel.key).cls].n})");
// 8. quest for synergy 4
rep("  {id:'place',n:'유닛 20번 놓기',goal:20,gold:40,gems:1}\n];","  {id:'fac4',n:'한 판에 같은 진영 4기 모으기',goal:1,gold:60,gems:3}\n];");
rep("qp('kill',st.kills||0);","qp('kill',st.kills||0);if(st.fac4)qp('fac4');");
// 9. hero screen: filter + deck synergy + card emblem
rep("function showHeroes(){\n  screen='heroes';ensureDeck();","let heroFilter='all';\nfunction showHeroes(){\n  screen='heroes';ensureDeck();");
rep("  bases.forEach(b=>{\n    if(!ub.includes(b)){","  bases.filter(b=>heroFilter==='all'||HEROES[b].fac===heroFilter).forEach(b=>{\n    if(!ub.includes(b)){");
rep('cards+=`<div class="hcard t${t} ${inD?\'indeck\':\'\'}" data-id="${id}"><div class="art">${portrait(id)}<span class="lvb">Lv${o.lv}</span>','cards+=`<div class="hcard t${t} ${inD?\'indeck\':\'\'}" data-id="${id}"><div class="art">${portrait(id)}${facIcon(v.fac,\'fe2\')}<span class="lvb">Lv${o.lv}</span>');
rep('<div class="nm">${v.name}</div><div class="tn" style="color:${RAR[t].c}">${RAR[t].n} · ${CLS[v.cls].n}</div>','<div class="nm">${v.name}</div><div class="tn"><span style="color:${RAR[t].c}">${RAR[t].n}</span> · <span style="color:${FAC[v.fac].c}">${FAC[v.fac].n}</span> · ${CLS[v.cls].n}</div>');
rep('<div class="herogrid">${cards}</div></div></div>`;','<div class="ftabs">${[\'all\',...FAC_KEYS].map(f=>`<button class="ftab ${heroFilter===f?\'on\':\'\'}" data-f="${f}" ${f!==\'all\'?`style="--fc:${FAC[f].c}"`:\'\'}>${f===\'all\'?\'전체\':facIcon(f,\'ci\')+FAC[f].n}</button>`).join(\'\')}<span class="dsyn">덱 진영 ${FAC_KEYS.map(f=>{const n=save.deck.filter(id=>V(id).fac===f).length;return `<span style="color:${FAC[f].c}">${FAC[f].n} ${n}</span>`}).join(\' · \')}</span></div>\n    <div class="herogrid">${cards}</div></div></div>`;');
rep("  bind('#bk',showLobby);\n  app.querySelectorAll('[data-id]').forEach(h=>h.onclick=()=>{sfx('tick');heroDetail(h.dataset.id)});","  bind('#bk',showLobby);\n  app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{sfx('tick');heroFilter=b.dataset.f;showHeroes()});\n  app.querySelectorAll('[data-id]').forEach(h=>h.onclick=()=>{sfx('tick');heroDetail(h.dataset.id)});");
// detail: faction line
rep('<div style="color:${RAR[t].c};font-weight:800;font-size:13px">${RAR[t].n} · ${CLS[v.cls].n}</div>${body}','<div style="font-weight:800;font-size:13px;display:flex;align-items:center;gap:6px"><span style="color:${RAR[t].c}">${RAR[t].n}</span> · ${facIcon(v.fac,\'ci\')}<span style="color:${FAC[v.fac].c}">${FAC[v.fac].n}</span> · ${CLS[v.cls].n}</div><div style="font-size:11px;opacity:.7">${FAC[v.fac].d} · ${FAC[v.fac].s2.replace(\'2기 이상: \',\'2기: \')} / ${FAC[v.fac].s4.replace(\'4기 이상: \',\'4기: \')}</div>${body}');
// 10. themed AI decks: arena & daily pick a main faction
rep("const cap=Math.min(3,Math.floor(li/2));const deck=[];for(let i=0;i<8;i++){const b=pool[rnd(pool.length)];deck.push(toVid(b,rr(0,cap)))}",
"const cap=Math.min(3,Math.floor(li/2));const mf=FAC_KEYS[rnd(3)];const main=pool.filter(b=>HEROES[b].fac===mf);const deck=[];for(let i=0;i<8;i++){const b=(i<5&&main.length)?main[rnd(main.length)]:pool[rnd(pool.length)];deck.push(toVid(b,rr(0,cap)))}");
rep("const deck=[];for(let i=0;i<8;i++)deck.push(pool[Math.floor(R()*pool.length)]);\n  const lvs=Object.values(save.owned)","const bf=FAC_KEYS[Math.floor(R()*3)];const bmain=pool.filter(b=>HEROES[b].fac===bf);const deck=[];for(let i=0;i<8;i++)deck.push(i<6?bmain[Math.floor(R()*bmain.length)]:pool[Math.floor(R()*pool.length)]);\n  const lvs=Object.values(save.owned)");
rep("<div class=\"rw\"><b>${nm}</b> · 체력 ${30+lv*2} · 적 Lv${lv}<br>","<div class=\"rw\"><b>${nm}</b> · 체력 ${30+lv*2} · 적 Lv${lv}<br>주력 진영 <b style=\"color:${FAC[bf].c}\">${FAC[bf].n}</b><br>");
// 11. rules
rep("<p><b>등급과 진화</b>","<p><b>진영</b>: 모든 영웅은 성채(균형·보호), 들숲(체력·재생), 잿불(공격) 중 하나예요. 보드에 같은 진영이 2기, 4기 이상 있으면 시너지 효과가 켜져요. 전투 중 지휘관 아래 진영 아이콘을 누르면 효과를 볼 수 있어요.</p>\n  <p><b>등급과 진화</b>");
// 12. version
rep("const VERSION='v0.4 베타';","const VERSION='v0.5 베타';");rep('const ASSET_V="4";','const ASSET_V="5";');
// 13. css
rep('.ver{position:absolute;','.fe{position:absolute;top:2px;right:2px;width:17px;height:17px;object-fit:contain;filter:drop-shadow(0 1px 2px #000);z-index:2}\n.unit .ic{top:20px!important}\n.card .fe{width:20px;height:20px;top:3px;right:3px}\n.fe2{position:absolute;bottom:3px;left:3px;width:18px;height:18px;object-fit:contain;filter:drop-shadow(0 1px 2px #000)}\n.ci{width:15px;height:15px;object-fit:contain;vertical-align:-3px}\n.syn{display:flex;gap:4px;margin-top:2px}\n.chip{display:flex;align-items:center;gap:2px;background:#00000066;border:1.5px solid #ffffff22;border-radius:9px;padding:1px 5px 1px 3px;font-size:11px;cursor:pointer;opacity:.55}\n.chip.lv1{opacity:1;border-color:var(--fc)}\n.chip.lv2{opacity:1;border-color:var(--fc);background:color-mix(in srgb,var(--fc) 35%,#000);box-shadow:0 0 8px var(--fc)}\n.ftabs{display:flex;gap:6px;align-items:center;margin-bottom:8px}\n.ftab{background:#00000055;border:1.5px solid #ffffff22;border-radius:9px;padding:4px 10px;font-size:12px;font-weight:800;display:flex;align-items:center;gap:4px}\n.ftab.on{border-color:var(--fc,#ffd667);background:#ffffff18}\n.dsyn{margin-left:auto;font-size:12px;font-weight:800}\n.ver{position:absolute;');
fs.writeFileSync('index.html',s);
new Function(s.split('<script>')[1].split('</script>')[0]);
console.log('ok',(s.match(/fac:'/g)||[]).length);
