const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
rep('\nfunction synChips(side){','\n'+fs.readFileSync('build/feat11.js','utf8')+'\nfunction synChips(side){');
// --- skill fx hooks in rules ---
rep("if(pos&&pos[0]>=1){const f=st.board[t.side][pos[0]-1][pos[1]];if(f&&V(f.key).ex==='guard'&&dmg>0){dmg=Math.max(0,dmg-1)}}",
"if(pos&&pos[0]>=1){const f=st.board[t.side][pos[0]-1][pos[1]];if(f&&V(f.key).ex==='guard'&&dmg>0){dmg=Math.max(0,dmg-1);fx.push({to:'u'+f.uid,k:'skill',sk:'guard'})}}");
rep("if(v.ex==='breath'){laneUnits(st,foe,l).forEach(t=>hitUnit(st,t,2,fx));fx.push({to:'u'+u.uid,txt:'화염 숨결!',k:'info'})}",
"if(v.ex==='breath'){fx.push({to:'u'+u.uid,k:'skill',sk:'breath',wave:'fire',side:foe,lane:l});laneUnits(st,foe,l).forEach(t=>hitUnit(st,t,2,fx))}");
rep("      if(v.ex==='sanctuary')eachUnit(st,side,o=>{","      if(v.ex==='sanctuary'){fx.push({to:'u'+u.uid,k:'skill',sk:'sanctuary'})}\n      if(v.ex==='sanctuary')eachUnit(st,side,o=>{");
rep("    for(let k=0;k<times;k++){\n      if(st.over||u.hp<=0)break;","    for(let k=0;k<times;k++){\n      if(st.over||u.hp<=0)break;\n      if(k===1)fx.push({to:'u'+u.uid,k:'skill',sk:'double'});");
rep("if(enemies.length)enemies.forEach(t=>{hitUnit(st,t,atk,fx);if(v.ex==='burn'&&t.hp>0)t.poison=Math.max(t.poison,1)});","if(enemies.length){if(v.ex==='burn')fx.push({to:'u'+u.uid,k:'skill',sk:'burn',wave:'fire',side:foe,lane:l});enemies.forEach(t=>{hitUnit(st,t,atk,fx);if(v.ex==='burn'&&t.hp>0)t.poison=Math.max(t.poison,1)})}");
rep("if(v.ex==='lifesteal'&&dealt>0){const h=Math.min(dealt,u.max-u.hp);if(h>0){u.hp+=h;fx.push({to:'u'+u.uid,dmg:h,k:'heal'})}}","if(v.ex==='lifesteal'&&dealt>0){const h=Math.min(dealt,u.max-u.hp);if(h>0){u.hp+=h;fx.push({to:'u'+u.uid,k:'skill',sk:'lifesteal'});fx.push({to:'u'+u.uid,dmg:h,k:'heal'})}}");
rep("if(v.skill==='poison'){const tg=v.ex==='plague'?enemies:[t];","if(v.ex==='plague')fx.push({to:'u'+u.uid,k:'skill',sk:'plague',wave:'poison',side:foe,lane:l});\n          if(v.skill==='poison'){const tg=v.ex==='plague'?enemies:[t];");
rep("if(v.skill==='freeze'){const tg=v.ex==='blizzard'?enemies:[t];","if(v.ex==='blizzard')fx.push({to:'u'+u.uid,k:'skill',sk:'blizzard',wave:'ice',side:foe,lane:l});\n          if(v.skill==='freeze'){const tg=v.ex==='blizzard'?enemies:[t];");
rep("if(v.ex==='volley'){const side2=","if(v.ex==='volley'){fx.push({to:'u'+u.uid,k:'skill',sk:'volley'});const side2=");
rep("}else{hitCmd(st,foe,v.ex==='crit'?atk*2:atk,fx,u);acted=true}","}else{if(v.ex==='crit')fx.push({to:'u'+u.uid,k:'skill',sk:'crit'});hitCmd(st,foe,v.ex==='crit'?atk*2:atk,fx,u);acted=true}");
rep("if(x==='regrow'&&u.hp<u.max){const h=Math.min(2,u.max-u.hp);u.hp+=h;fx.push({to:'u'+u.uid,dmg:h,k:'heal'})}","if(x==='regrow'&&u.hp<u.max){const h=Math.min(2,u.max-u.hp);u.hp+=h;fx.push({to:'u'+u.uid,k:'skill',sk:'regrow'});fx.push({to:'u'+u.uid,dmg:h,k:'heal'})}");
rep("if(x==='reforge'&&!u.armor){u.armor=true;fx.push({to:'u'+u.uid,txt:'재무장',k:'info'})}","if(x==='reforge'&&!u.armor){u.armor=true;fx.push({to:'u'+u.uid,k:'skill',sk:'reforge'})}");
rep("if(x==='storm'){const es=[];eachUnit(st,foe,e=>{if(e.hp>0)es.push(e)});if(es.length)hitUnit(st,es[Math.floor(Math.random()*es.length)],2,fx)}","if(x==='storm'){const es=[];eachUnit(st,foe,e=>{if(e.hp>0)es.push(e)});if(es.length){const tg=es[Math.floor(Math.random()*es.length)];fx.push({to:'u'+u.uid,k:'skill',sk:'storm',strike:'u'+tg.uid});hitUnit(st,tg,2,fx)}}");
rep("if(nec&&!st.board[d.u.side][d.r][d.l]){nec.charges--;const strong=V(nec.key).ex==='legion';","if(nec&&!st.board[d.u.side][d.r][d.l]){nec.charges--;const strong=V(nec.key).ex==='legion';if(strong)fx.push({to:'u'+nec.uid,k:'skill',sk:'legion'});");
// --- doFx handles skill ---
rep("  for(const f of fx){\n    const el=document.getElementById(f.to);if(!el)continue;\n    const p=document.createElement('div');p.className='pop'",
"  for(const f of fx){\n    const el=document.getElementById(f.to);if(!el)continue;\n    if(f.k==='skill'){skillCall(el,SKILL_FX[f.sk]||f.sk);if(f.wave)laneWave(f.side,f.lane,f.wave);if(f.strike){const se=document.getElementById(f.strike);if(se)strikeFx(se)}sfx('merge');continue}\n    const p=document.createElement('div');p.className='pop'");
// --- ads: chest speed-up, trophy protect, shop gems ---
rep("<div class=\"btns\"><button class=\"btn\" id=\"cNow\" ${save.gems<cost?'disabled':''}><span class=\"gem\"></span> ${cost} 바로 열기</button><button class=\"btn sub\" data-close>닫기</button></div>`);",
"<div class=\"btns\"><button class=\"btn\" id=\"cNow\" ${save.gems<cost?'disabled':''}><span class=\"gem\"></span> ${cost} 바로 열기</button>${c.st==='unlocking'?`<button class=\"btn grn\" id=\"cAd\" ${adLeft('chest')>0?'':'disabled'}>광고 보고 30분 단축 (${adLeft('chest')})</button>`:''}<button class=\"btn sub\" data-close>닫기</button></div>`);\n    const ca=m.querySelector('#cAd');if(ca)ca.onclick=()=>{m.remove();showRewardAd('chest','상자 여는 시간을 30분 줄여드려요',()=>{const cc=save.chests[i];if(cc&&cc.st==='unlocking'){cc.readyAt-=30*60000;tickChests();persist()}toast('30분 단축!');showLobby()})};");
rep("{id:'coins',t:null,n:'골드 꾸러미',d:'골드 500',cost:30,cur:'gem'}","{id:'coins',t:null,n:'골드 꾸러미',d:'골드 500',cost:30,cur:'gem'},\n    {id:'adgem',t:null,n:'광고 보고 보석',d:'보석 5개 · 오늘 '+adLeft('gems')+'번 남음',cost:0,cur:'ad',dis:adLeft('gems')<=0}");
rep("<button class=\"btn sm ${it.cur==='free'?'grn':''}\" data-buy=\"${it.id}\" ${it.dis||(it.cur==='gem'&&save.gems<it.cost)?'disabled':''}>${it.cur==='free'?(it.dis?'내일 다시':'무료 받기'):`<span class=\"gem\"></span> ${it.cost}`}</button>",
"<button class=\"btn sm ${it.cur==='free'||it.cur==='ad'?'grn':''}\" data-buy=\"${it.id}\" ${it.dis||(it.cur==='gem'&&save.gems<it.cost)?'disabled':''}>${it.cur==='free'?(it.dis?'내일 다시':'무료 받기'):it.cur==='ad'?(it.dis?'내일 다시':'광고 보기'):`<span class=\"gem\"></span> ${it.cost}`}</button>");
rep("    if(it.cur==='free'){if(save.shop.free)return;","    if(it.cur==='ad'){showRewardAd('gems','보석 5개를 드려요',()=>{save.gems+=5;persist();toast('보석 5개!');showShop()});return}\n    if(it.cur==='free'){if(save.shop.free)return;");
rep("${it.t?chestSVG(it.t):'<div style=\"height:68px;display:flex;align-items:center;gap:4px\"><span class=\"coin\" style=\"width:30px;height:30px\"></span><span class=\"coin\" style=\"width:24px;height:24px\"></span><span class=\"coin\" style=\"width:30px;height:30px\"></span></div>'}",
"${it.t?chestSVG(it.t):`<div style=\"height:76px;display:flex;align-items:center\">${ico(it.cur==='ad'?'gem':'coin','shico')}</div>`}");
// trophy protect on arena loss
rep("  <div class=\"btns\">${cfg.mode==='arena'?'<button class=\"btn\" id=\"rAgain\">다음 아레나</button>'","  ${cfg.mode==='arena'&&!win&&dT<0?`<button class=\"btn grn sm\" id=\"rProt\" ${adLeft('trophy')>0?'':'disabled'}>광고 보고 트로피 ${-dT} 돌려받기 (${adLeft('trophy')})</button>`:''}\n  <div class=\"btns\">${cfg.mode==='arena'?'<button class=\"btn\" id=\"rAgain\">다음 아레나</button>'");
rep("  const a=m.querySelector('#rAgain');if(a)a.onclick=go(startArena);","  const pr=m.querySelector('#rProt');if(pr)pr.onclick=()=>showRewardAd('trophy','이번 패배로 잃은 트로피를 돌려드려요',()=>{save.trophies-=dT;persist();pr.disabled=true;pr.textContent='트로피를 돌려받았어요';toast('트로피 복구!')});\n  const a=m.querySelector('#rAgain');if(a)a.onclick=go(startArena);");
// settings button in lobby
rep('<div class="cur"><button class="mute" id="bMute">${save.mute?\'🔇\':\'🔊\'}</button>','<div class="cur"><button class="mute" id="bSet">⚙</button><button class="mute" id="bMute">${save.mute?\'🔇\':\'🔊\'}</button>');
rep("bind('#bMute',()=>{toggleMute();showLobby()});","bind('#bMute',()=>{toggleMute();showLobby()});bind('#bSet',showSettings);");
// analytics hooks
rep("  screen='battle';tryLandscape();","  screen='battle';tryLandscape();track('battle_start',{mode:c.mode,stage:c.idx??-1});");
rep("  if(win)save.stats.w++;else save.stats.l++;","  if(win)save.stats.w++;else save.stats.l++;\n  track('battle_end',{mode:cfg.mode,win:win?1:0,round:st.round,stage:cfg.idx??-1,league:leagueIdx(save.trophies)});if(leagueUp)track('league_up',{league:leagueUp.n});if(save.stats.w+save.stats.l===1)track('first_battle_done',{win:win?1:0});");
rep("  const res=rollChest(t);\n  const items=","  const res=rollChest(t);track('chest_open',{type:t});\n  const items=");
rep("function doEvolve(id){const r=evoInfo(id);if(!r.ok)return false;","function doEvolve(id){const r=evoInfo(id);if(!r.ok)return false;track('evolve',{to:r.nx});");
rep("const VERSION='v1.0 베타';","const VERSION='v1.1 베타';");
rep('</style>',`
/* v1.1 */
.skillcall{position:absolute;transform:translate(-50%,-100%);white-space:nowrap;font-size:15px;color:#3a1a00;background:linear-gradient(#fff3b0,#ffc547);border:2px solid #7a3c00;border-radius:10px;padding:1px 9px;box-shadow:0 0 12px #ffcf6a,0 3px 6px #000a;animation:scall 1.2s ease-out forwards;z-index:40}
@keyframes scall{0%{opacity:0;transform:translate(-50%,-60%) scale(.5)}15%{opacity:1;transform:translate(-50%,-100%) scale(1.15)}30%{transform:translate(-50%,-100%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-150%)}}
.aura{position:absolute;width:110px;height:110px;margin:-55px 0 0 -55px;border-radius:50%;border:4px solid #ffd667;box-shadow:0 0 20px #ffd667,inset 0 0 20px #ffd66788;animation:aura .7s ease-out forwards}
@keyframes aura{0%{transform:scale(.3);opacity:1}100%{transform:scale(1.3);opacity:0}}
.wave{position:absolute;height:68px;border-radius:34px;animation:wave .8s ease-out forwards;mix-blend-mode:screen}
.wave.fire{background:linear-gradient(90deg,#0000,#ff7a2acc 20%,#ffd65acc 50%,#ff7a2acc 80%,#0000)}
.wave.ice{background:linear-gradient(90deg,#0000,#9fe0ffcc 20%,#ffffffcc 50%,#9fe0ffcc 80%,#0000)}
.wave.poison{background:linear-gradient(90deg,#0000,#7aff7acc 20%,#c9ffc9aa 50%,#7aff7acc 80%,#0000)}
@keyframes wave{0%{transform:scaleX(.1);opacity:0}30%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1.05);opacity:0}}
.adbox{display:flex;flex-direction:column;gap:8px}
.adph{height:120px;border-radius:12px;background:repeating-linear-gradient(45deg,#2b2350,#2b2350 12px,#332a5e 12px,#332a5e 24px);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:18px;border:2px dashed #ffffff44}
.adph small{font-size:11px;opacity:.7;margin-top:4px}
.setrow{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#0005;border-radius:12px;padding:8px 12px;font-size:14px}
.setrow.col{flex-direction:column;align-items:stretch}
.setrow textarea{height:46px;border-radius:8px;border:1px solid #ffffff33;background:#000a;color:#fff;font-size:10px;padding:6px;resize:none;font-family:monospace}
.shico{width:64px;height:64px;object-fit:contain}
</style>`);
fs.writeFileSync('index.html',s);
new Function(s.split('<script>')[1].split('</script>')[0]);
console.log('ok');
