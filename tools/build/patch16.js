const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
// ===== 1. 추천 덱 =====
rep("let heroFilter='all';","let heroFilter='all';\nfunction autoDeck(fac){\n  const own=Object.keys(save.owned).filter(id=>!fac||V(id).fac===fac);\n  const best={};own.forEach(id=>{const b=baseOf(id),sc=tierOf(id)*10+save.owned[id].lv;if(!best[b]||sc>best[b].sc)best[b]={id,sc}});\n  let list=Object.values(best).sort((a,b)=>b.sc-a.sc).map(x=>x.id);\n  const mel=list.filter(id=>V(id).cls==='melee'),rng=list.filter(id=>V(id).cls!=='melee');\n  const deck=[];mel.slice(0,4).forEach(id=>deck.push(id));rng.slice(0,4).forEach(id=>deck.push(id));\n  list.forEach(id=>{if(deck.length<8&&!deck.includes(id))deck.push(id)});\n  let i=0;while(deck.length<8&&list.length&&i<20){const id=list[i%list.length];if(deck.filter(x=>x===id).length<2)deck.push(id);i++}\n  if(deck.length<8){Object.keys(save.owned).forEach(id=>{if(deck.length<8&&!deck.includes(id))deck.push(id)})}\n  return deck.slice(0,8);\n}");
rep("<span class=\"dsyn\">덱 진영","<span class=\"autob\"><button class=\"btn sm sub\" data-auto=\"\">추천 덱</button>${FAC_KEYS.map(f=>`<button class=\"btn sm sub\" data-auto=\"${f}\" style=\"--fc:${FAC[f].c}\">${facIcon(f,'ci')}${FAC[f].n}</button>`).join('')}</span><span class=\"dsyn\">덱 진영");
rep("  app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{sfx('tick');heroFilter=b.dataset.f;showHeroes()});","  app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{sfx('tick');heroFilter=b.dataset.f;showHeroes()});\n  app.querySelectorAll('[data-auto]').forEach(b=>b.onclick=()=>{const f=b.dataset.auto||null;const d=autoDeck(f);if(f&&d.filter(id=>V(id).fac===f).length<4){toast(FAC[f].n+' 영웅이 아직 적어서 다른 진영도 섞었어요')}save.deck=d;persist();sfx('merge');toast('덱을 자동으로 짰어요');showHeroes()});");
// ===== 2. 보스 고유 패턴 =====
rep("const BOSS_PASSIVES=[","const BOSS_SIG={\n  boss:{n:'망자 소환',d:'적 턴 3번마다 빈 자리에 해골 병사(★2)를 부른다'},\n  boss2:{n:'혹한의 숨결',d:'적 턴마다 내 유닛 하나를 얼린다'},\n  boss3:{n:'태엽 장갑',d:'적 턴마다 철갑 없는 적 유닛 하나에 철갑을 씌운다'},\n  boss4:{n:'세 머리 재생',d:'적 턴마다 보스 체력 2 회복, 내 유닛 하나에 독 2'}\n};\nconst BOSS_PASSIVES=[");
rep("startBattle({mode:'daily',pHp:WL().hp,eName:nm,eLook:bossLook,","startBattle({mode:'daily',pHp:WL().hp,bossSig:bossLook,eName:nm,eLook:bossLook,");
rep("특성 <b style=\"color:#ff8aa8\">${P.n}</b>: ${P.d}<br>","특성 <b style=\"color:#ff8aa8\">${P.n}</b>: ${P.d}<br>고유 패턴 <b style=\"color:#ffb86b\">${BOSS_SIG[bossLook].n}</b>: ${BOSS_SIG[bossLook].d}<br>");
rep("function newState(c){return {wl:save.warlord||'asten',","function newState(c){return {bossSig:c.bossSig||null,wl:save.warlord||'asten',");
rep("  if(side==='e'&&st.passive==='warlord'){st.eTurns","  if(side==='e'&&st.bossSig){st.bTurns=(st.bTurns||0)+1;const sig=st.bossSig;\n    if(sig==='boss'&&st.bTurns%3===0){const empt=[];for(let r=0;r<COLS;r++)for(let l=0;l<LANES;l++)if(!st.board.e[r][l])empt.push([r,l]);if(empt.length){const [r,l]=empt[Math.floor(Math.random()*empt.length)];const sk=makeUnit({key:'skel_0',lv:3,star:2},'e');st.board.e[r][l]=sk;fx.push({to:'cmd-e',txt:'망자 소환!',k:'info',fxk:'curse'})}}\n    if(sig==='boss2'){const ps=[];eachUnit(st,'p',u=>{if(u.hp>0&&!u.frozen)ps.push(u)});if(ps.length){const t=ps[Math.floor(Math.random()*ps.length)];t.frozen=true;fx.push({to:'u'+t.uid,txt:'혹한!',k:'info',fxk:'ice'})}}\n    if(sig==='boss3'){const es=[];eachUnit(st,'e',u=>{if(u.hp>0&&!u.armor)es.push(u)});if(es.length){const t=es[Math.floor(Math.random()*es.length)];t.armor=true;fx.push({to:'u'+t.uid,txt:'태엽 장갑',k:'info',fxk:'shield'})}}\n    if(sig==='boss4'){if(st.cmd.e.hp<st.cmd.e.max){st.cmd.e.hp=Math.min(st.cmd.e.max,st.cmd.e.hp+2);fx.push({to:'cmd-e',dmg:2,k:'heal'})}const ps=[];eachUnit(st,'p',u=>{if(u.hp>0)ps.push(u)});if(ps.length){const t=ps[Math.floor(Math.random()*ps.length)];t.poison=Math.max(t.poison,2);fx.push({to:'u'+t.uid,txt:'독',k:'info',fxk:'poison'})}}\n  }\n  if(side==='e'&&st.passive==='warlord'){st.eTurns");
// ===== 3. 스킬 이펙트 태그 =====
rep("if(t.armor&&dmg>0){t.armor=false;fx.push({to:'u'+t.uid,txt:'철갑!',k:'info'});return 0}","if(t.armor&&dmg>0){t.armor=false;fx.push({to:'u'+t.uid,txt:'철갑!',k:'info',fxk:'shield'});return 0}");
rep("if(v.skill==='rage'&&t.hp>0&&dmg>0){t.atk+=1;fx.push({to:'u'+t.uid,txt:'분노 +1',k:'info'})}","if(v.skill==='rage'&&t.hp>0&&dmg>0){t.atk+=1;fx.push({to:'u'+t.uid,txt:'분노 +1',k:'info',fxk:'rage'})}");
rep("  if(v.skill==='charge'){const t=laneUnits(st,foe,l)[0];","  if(v.skill==='charge'){fx.push({to:'u'+u.uid,txt:'돌진!',k:'info',fxk:'dash'});const t=laneUnits(st,foe,l)[0];");
rep("  if(v.skill==='chain')eachUnit(st,foe,t=>hitUnit(st,t,skillVal(u),fx));","  if(v.skill==='chain')eachUnit(st,foe,t=>{fx.push({to:'u'+t.uid,txt:'',k:'info',fxk:'bolt'});hitUnit(st,t,skillVal(u),fx)});");
rep("if(v.skill==='forge'&&!merged){laneUnits(st,side,l).forEach(o=>{if(o!==u&&!o.armor){o.armor=true;fx.push({to:'u'+o.uid,txt:'담금질',k:'info'})}})}","if(v.skill==='forge'&&!merged){laneUnits(st,side,l).forEach(o=>{if(o!==u&&!o.armor){o.armor=true;fx.push({to:'u'+o.uid,txt:'담금질',k:'info',fxk:'shield'})}})}");
rep("if(v.skill==='poison'){const tg=v.ex==='plague'?enemies:[t];tg.forEach(x=>{if(x.hp>0)x.poison=Math.max(x.poison,skillVal(u))})}","if(v.skill==='poison'){const tg=v.ex==='plague'?enemies:[t];tg.forEach(x=>{if(x.hp>0){x.poison=Math.max(x.poison,skillVal(u));fx.push({to:'u'+x.uid,txt:'독',k:'info',fxk:'poison'})}})}");
rep("if(v.skill==='freeze'){const tg=v.ex==='blizzard'?enemies:[t];tg.forEach(x=>{if(x.hp>0)x.frozen=true})}","if(v.skill==='freeze'){const tg=v.ex==='blizzard'?enemies:[t];tg.forEach(x=>{if(x.hp>0){x.frozen=true;fx.push({to:'u'+x.uid,txt:'빙결',k:'info',fxk:'ice'})}})}");
rep("if(V(t.key).skill==='thorns')hitUnit(st,u,skillVal(t),fx);","if(V(t.key).skill==='thorns'){fx.push({to:'u'+t.uid,txt:'가시!',k:'info',fxk:'spike'});hitUnit(st,u,skillVal(t),fx)}");
rep("if(dmgX>atk)fx.push({to:'u'+u.uid,txt:'처형!',k:'info'});","if(dmgX>atk)fx.push({to:'u'+t.uid,txt:'처형!',k:'info',fxk:'exec'});");
rep("fx.push({to:'u'+t.uid,txt:'저주 -'+skillVal(u),k:'info'})","fx.push({to:'u'+t.uid,txt:'저주 -'+skillVal(u),k:'info',fxk:'curse'})");
rep("fx.push({to:'u'+u.uid,txt:'업화!',k:'info'});","fx.push({to:'u'+u.uid,txt:'업화!',k:'info',fxk:'inferno'});");
rep("fx.push({to:'cell-'+d.u.side+'-'+d.r+'-'+d.l,txt:'유폭!',k:'info'});","fx.push({to:'cell-'+d.u.side+'-'+d.r+'-'+d.l,txt:'유폭!',k:'info',fxk:'boom'});");
rep("if(w){w.armor=true;fx.push({to:'u'+w.uid,txt:'보호 마법',k:'info'})}","if(w){w.armor=true;fx.push({to:'u'+w.uid,txt:'보호 마법',k:'info',fxk:'shield'})}");
// ===== 4. doFx: 이펙트, 큰 타격 흔들림/멈춤 =====
rep("    if(f.k==='skill'){skillCall(el,SKILL_FX[f.sk]||f.sk);","    if(f.fxk)efx(el,f.fxk);\n    if(f.k==='info'&&!f.txt)continue;\n    if(f.k==='skill'){skillCall(el,SKILL_FX[f.sk]||f.sk);");
rep("    p.textContent=f.k==='info'?f.txt:(f.k==='heal'?'+':'-')+f.dmg;\n    const pt=appPoint(el);p.style.left=pt.x+'px';p.style.top=pt.y+'px';\n    app.appendChild(p);setTimeout(()=>p.remove(),850);\n    if(f.k==='dmg'){\n      hit=true;",
"    p.textContent=f.k==='info'?f.txt:(f.k==='heal'?'+':'-')+f.dmg;\n    if(f.k==='dmg'&&f.dmg>=5)p.classList.add('big');\n    const pt=appPoint(el);p.style.left=pt.x+'px';p.style.top=pt.y+'px';\n    app.appendChild(p);setTimeout(()=>p.remove(),850);\n    if(f.k==='dmg'){\n      hit=true;if(f.dmg>=5||(f.to.startsWith('cmd')&&f.dmg>=4))big=true;");
rep("  let hit=false;\n  for(const f of fx){\n    const el=document.getElementById(f.to);if(!el)continue;\n    if(f.fxk)","  let hit=false,big=false;\n  for(const f of fx){\n    const el=document.getElementById(f.to);if(!el)continue;\n    if(f.fxk)");
rep("  if(hit)sfx('hit');\n  if(!noRender)renderBattle();","  if(hit)sfx('hit');\n  if(big){const bm=app.querySelector('.bmid');if(bm){bm.classList.remove('bigshake');void bm.offsetWidth;bm.classList.add('bigshake')}sfx('cmd');await sleep(110)}\n  if(!noRender)renderBattle();");
rep("function skillCall(el,txt){","function efx(el,k){const c=centerOf(el,.5);const d=document.createElement('div');d.className='ef ef-'+k;d.style.left=c.x+'px';d.style.top=c.y+'px';if(k==='poison'||k==='ice'||k==='spike'){for(let i=0;i<6;i++){const p=document.createElement('i');p.style.setProperty('--a',(i*60+Math.random()*20)+'deg');p.style.setProperty('--d',(22+Math.random()*16)+'px');d.appendChild(p)}}(BD?BD.fxl:app).appendChild(d);if(k==='bolt')strikeFx(el);if(k==='inferno'){const f=document.createElement('div');f.className='ef-flash';(BD?BD.fxl:app).appendChild(f);setTimeout(()=>f.remove(),500)}setTimeout(()=>d.remove(),800)}\nfunction skillCall(el,txt){");
rep("const VERSION='v1.5.1 베타';","const VERSION='v1.6 베타';");
rep('</style>',`
/* v1.6 이펙트 */
.ef{position:absolute;width:0;height:0;pointer-events:none;z-index:35}
.ef:before,.ef:after{content:"";position:absolute;left:0;top:0;transform:translate(-50%,-50%)}
.ef i{position:absolute;left:0;top:0;width:8px;height:8px;margin:-4px;border-radius:50%;animation:efp .7s ease-out forwards;transform:rotate(var(--a)) translateX(0)}
@keyframes efp{to{transform:rotate(var(--a)) translateX(var(--d)) scale(.4);opacity:0}}
.ef-poison i{background:radial-gradient(circle,#d9ffb0,#5ad13a);box-shadow:0 0 6px #7aff7a}
.ef-poison:before{width:46px;height:46px;border-radius:50%;background:radial-gradient(circle,#7aff7a88,#0000 70%);animation:burst .6s ease-out forwards}
.ef-ice i{width:6px;height:14px;border-radius:2px;background:linear-gradient(#fff,#9fe0ff);box-shadow:0 0 6px #9fe0ff}
.ef-ice:before{width:60px;height:60px;background:radial-gradient(circle,#ffffffcc,#9fe0ff88 40%,#0000 70%);border-radius:50%;animation:burst .6s ease-out forwards}
.ef-spike i{width:4px;height:16px;border-radius:2px;background:linear-gradient(#fff,#c9a24a)}
.ef-shield:before{width:64px;height:64px;border-radius:12px;border:3px solid #9fd8ff;background:#7fc8ff33;box-shadow:0 0 14px #7fc8ff;animation:efsh .55s ease-out forwards;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)}
@keyframes efsh{0%{transform:translate(-50%,-50%) scale(.5);opacity:1}100%{transform:translate(-50%,-50%) scale(1.25);opacity:0}}
.ef-curse:before{width:64px;height:64px;border-radius:50%;border:3px dashed #c77dff;box-shadow:0 0 14px #c77dff;animation:efcu .7s ease-out forwards}
@keyframes efcu{0%{transform:translate(-50%,-50%) rotate(0) scale(.6);opacity:1}100%{transform:translate(-50%,-50%) rotate(220deg) scale(1.2);opacity:0}}
.ef-rage:before{width:70px;height:70px;border-radius:50%;background:radial-gradient(circle,#ff4b4b66,#0000 70%);box-shadow:0 0 20px #ff4b4b;animation:burst .6s ease-out forwards}
.ef-dash:before{width:120px;height:40px;background:repeating-linear-gradient(0deg,#fff0 0 6px,#ffffffcc 6px 8px);-webkit-mask:linear-gradient(90deg,#0000,#000 40%,#000 60%,#0000);mask:linear-gradient(90deg,#0000,#000 40%,#000 60%,#0000);animation:efda .45s ease-out forwards}
@keyframes efda{0%{transform:translate(-90%,-50%);opacity:1}100%{transform:translate(0,-50%);opacity:0}}
.ef-boom:before{width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,#fff6b0,#ff8a2a 40%,#ff4a1a88 60%,#0000 72%);animation:burst .6s ease-out forwards}
.ef-boom:after{width:90px;height:90px;border-radius:50%;border:4px solid #ffb84d;animation:aura .6s ease-out forwards}
.ef-exec:before,.ef-exec:after{width:80px;height:8px;background:linear-gradient(90deg,#0000,#ff2a2a,#fff,#ff2a2a,#0000);box-shadow:0 0 12px #ff2a2a;animation:efex .5s ease-out forwards}
.ef-exec:before{rotate:45deg}.ef-exec:after{rotate:-45deg}
@keyframes efex{0%{scale:.2 1;opacity:1}60%{scale:1.2 1;opacity:1}100%{scale:1.2 1;opacity:0}}
.ef-inferno:before{width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,#ffd65a,#ff5a1a 50%,#0000 72%);animation:burst .7s ease-out forwards}
.ef-flash{position:absolute;inset:0;background:radial-gradient(circle,#ff9a3a55,#ff5a1a22 60%,#0000);animation:fadeo .5s ease-out forwards}
@keyframes fadeo{to{opacity:0}}
.ef-bolt:before{width:40px;height:40px;border-radius:50%;background:radial-gradient(circle,#fff,#ffe14a 40%,#0000 70%);animation:burst .4s ease-out forwards}
.pop.big{font-size:32px;color:#ffdf3a;text-shadow:0 3px 0 #a33,0 0 10px #f00}
.bigshake{animation:bshake .32s}
@keyframes bshake{20%{transform:translate(-5px,3px)}40%{transform:translate(5px,-3px)}60%{transform:translate(-3px,2px)}80%{transform:translate(2px,-1px)}}
.autob{display:flex;gap:4px;margin-left:10px}
.autob .btn{padding:3px 8px;font-size:11px;display:flex;align-items:center;gap:2px}
</style>`);
fs.writeFileSync('index.html',s);new Function(s.split('<script>')[1].split('</script>')[0]);console.log('ok');
