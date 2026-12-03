const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
// 1. lobby art fallback
rep("function showLobby(){","const B_SET=new Set(['shield_0','shield_1','shield_2','shield_3','sword_0','sword_1','sword_2','sword_3','archer_0','archer_1','archer_2','archer_3','poison_0','poison_1','poison_2','poison_3','frost_0','frost_1','frost_2','frost_3','priest_0','priest_1','priest_2','priest_3','berserk_1','berserk_2','berserk_3','bear_1','bear_2','bear_3','sniper_1','sniper_2','sniper_3','fire_1','fire_2','fire_3','drum_1','drum_2','drum_3','knight_2','knight_3','bolt_2','bolt_3','necro_2','necro_3','dragon_3','skel_0']);\nfunction lobbyArt(id){return (B_SET.has(id)?'b_':'s_')+id}\nfunction showLobby(){");
rep('<div class="hero2 s1"><img src="assets/b_${side1}.webp?v=${ASSET_V}"></div>','<div class="hero2 s1"><img src="assets/${lobbyArt(side1)}.webp?v=${ASSET_V}"></div>');
rep('<div class="hero2 s2"><img src="assets/b_${side2}.webp?v=${ASSET_V}"></div>','<div class="hero2 s2"><img src="assets/${lobbyArt(side2)}.webp?v=${ASSET_V}"></div>');
rep('<div class="hero2 lead t${tierOf(lead)}"><img src="assets/b_${lead}.webp?v=${ASSET_V}">','<div class="hero2 lead t${tierOf(lead)}"><img src="assets/${lobbyArt(lead)}.webp?v=${ASSET_V}">');
// 2. speed persisted + x3
rep("let SPEED=1;","let SPEED=1;try{SPEED=+(JSON.parse(localStorage.getItem('lineparty_v2')||'{}').speed)||1}catch(e){}");
rep("<button class=\"speed\" id=\"bSpeed\">${SPEED>1?'x2':'x1'}</button>","<button class=\"speed\" id=\"bSpeed\">x${SPEED}</button>");
rep("bind('#bSpeed',()=>{SPEED=SPEED>1?1:2;renderBattle()});","bind('#bSpeed',()=>{SPEED=SPEED>=3?1:SPEED+1;save.speed=SPEED;persist();renderBattle()});");
// 3. MVP tracking
rep("    if(e.t==='atk')await animAttack(e);","    if(e.side==='p'&&e.fx){const d=e.fx.filter(f=>f.k==='dmg'&&f.to!=='u'+e.from).reduce((a,f)=>a+f.dmg,0);if(d){st.mvp=st.mvp||{};const m=st.mvp[e.from]||(st.mvp[e.from]={key:e.key,d:0});m.d+=d}}\n    if(e.t==='atk')await animAttack(e);");
rep("  const stars=win?battleStars():0;const trB=save.trophies-dT;","  const stars=win?battleStars():0;const trB=save.trophies-dT;\n  const mvp=st.mvp?Object.values(st.mvp).sort((a,b)=>b.d-a.d)[0]:null;");
rep("  <div class=\"rrows\">${dT?","  ${mvp?`<div class=\"mvp\"><div class=\"mart t${tierOf(mvp.key)}\">${portrait(mvp.key)}</div><div><div class=\"mtag\">MVP</div><b style=\"color:${RAR[tierOf(mvp.key)].c}\">${V(mvp.key).name}</b><div style=\"font-size:11px;opacity:.8\">총 피해 ${mvp.d}</div></div></div>`:''}\n  <div class=\"rrows\">${dT?");
// 4. arena matchup screen
rep("  startBattle({mode:'arena',eName:nm,eLook:'art:'+RIVAL_ART[rnd(RIVAL_ART.length)],","  const rArt=RIVAL_ART[rnd(RIVAL_ART.length)];\n  const fc={};deck.forEach(id=>{const f=V(id).fac;fc[f]=(fc[f]||0)+1});const mfv=Object.entries(fc).sort((a,b)=>b[1]-a[1])[0][0];\n  const W=WL();const mm=document.createElement('div');mm.className='modal vsm';mm.innerHTML=`<div class=\"vsbox\"><div class=\"vside me\"><img src=\"assets/k_${W.art}.webp?v=${ASSET_V}\"><b>${W.n}</b><small>Lv${wlLv()} · ${LEAGUES[li].n} 리그</small></div><div class=\"vsx\">VS</div><div class=\"vside en\"><img src=\"assets/k_${rArt}.webp?v=${ASSET_V}\"><b>${esc(nm.replace('AI 도전자 · ',''))}</b><small>AI 도전자 · 주력 ${FAC[mfv].n}</small></div><div class=\"vstitle\">상대 발견!</div></div>`;app.appendChild(mm);sfx('whoosh');\n  setTimeout(()=>{mm.remove();\n  startBattle({mode:'arena',eName:nm,eLook:'art:'+rArt,");
rep("eHp:20+li*2,eDeck:deck,eLvs:elv,noise:Math.max(1,10-li*1.2),pHp:wlHp()+li*2});","eHp:20+li*2,eDeck:deck,eLvs:elv,noise:Math.max(1,10-li*1.2),pHp:wlHp()+li*2});\n  },1700);");
// 5. enemy card reveal
rep("    if(pick){const card=eHand.splice(pick.hi,1)[0];ePile.push(card.key);","    if(pick){const card=eHand.splice(pick.hi,1)[0];ePile.push(card.key);await enemyCardFx(card,pick.r,pick.l);");
rep("function cutIn(opts){","function enemyCardFx(card,r,l){return new Promise(res=>{const from=document.getElementById('cmd-e'),to=document.getElementById(`cell-e-${r}-${l}`);if(!from||!to){res();return}const a=centerOf(from,.35),b=centerOf(to,.5);const H=V(card.key);const d=document.createElement('div');d.className='ecard card t'+H.tier;d.innerHTML=`${portrait(card.key)}<div class=\"nm\">${H.name}</div>`;d.style.left=a.x+'px';d.style.top=a.y+'px';(BD?BD.fxl:app).appendChild(d);const an=d.animate([{transform:'translate(-50%,-50%) scale(.4) rotate(-10deg)',opacity:0},{transform:'translate(-50%,-50%) scale(1) rotate(0)',opacity:1,offset:.35},{transform:`translate(calc(-50% + ${b.x-a.x}px),calc(-50% + ${b.y-a.y}px)) scale(.55)`,opacity:.9}],{duration:620/SPEED,easing:'ease-in-out'});sfx('whoosh');an.finished.then(()=>{d.remove();res()})})}\nfunction cutIn(opts){");
rep("const VERSION='v2.1 베타';","const VERSION='v2.2 베타';");
rep('</style>',`
/* v2.2 */
.mvp{display:flex;align-items:center;gap:10px;justify-content:center;background:#0006;border:1px solid #ffd66766;border-radius:12px;padding:6px 12px;align-self:center;position:relative}
.mvp .mart{width:54px;height:60px;border-radius:9px;overflow:hidden;border:2px solid var(--tc)}
.mvp .mart .pt{width:100%;height:100%}
.mvp .mtag{font-size:11px;color:#3a1a00;background:linear-gradient(#ffe38a,#ffb84d);border-radius:6px;padding:0 6px;display:inline-block}
.vsm{background:radial-gradient(circle,#3a2a6aee,#000e 70%)}
.vsbox{position:relative;width:100%;height:100%}
.vside{position:absolute;bottom:80px;display:flex;flex-direction:column;align-items:center;gap:2px;width:300px}
.vside img{height:250px;object-fit:contain;filter:drop-shadow(0 0 14px #ffd667) drop-shadow(0 6px 8px #000)}
.vside b{font-size:22px}.vside small{font-size:12px;opacity:.8}
.vside.me{left:60px;animation:vsl .5s cubic-bezier(.2,1.3,.4,1) both}
.vside.en{right:60px;animation:vsr .5s cubic-bezier(.2,1.3,.4,1) both}
.vside.en img{transform:scaleX(-1);filter:drop-shadow(0 0 14px #ff6b6b) drop-shadow(0 6px 8px #000)}
@keyframes vsl{0%{transform:translateX(-300px);opacity:0}100%{transform:none;opacity:1}}
@keyframes vsr{0%{transform:translateX(300px);opacity:0}100%{transform:none;opacity:1}}
.vsx{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);font-size:72px;color:#ffd667;text-shadow:0 4px 0 #7a3c00,0 0 30px #ff9a3a;animation:vsx .6s .25s ease-out both}
@keyframes vsx{0%{transform:translate(-50%,-50%) scale(3);opacity:0}100%{transform:translate(-50%,-50%) scale(1);opacity:1}}
.vstitle{position:absolute;left:0;right:0;top:40px;text-align:center;font-size:28px;color:#fff;text-shadow:0 3px 0 #000}
.ecard{position:absolute;width:74px;height:88px;pointer-events:none;z-index:38}
.ecard .nm{bottom:4px!important;font-size:10px!important}
</style>`);
fs.writeFileSync('index.html',s);new Function(s.split('<script>')[1].split('</script>')[0]);console.log('ok');
