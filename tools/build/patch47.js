// v3.10: steeper level costs (+reborn multiplier), level-up stat banner, battle juice
const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b,n=1)=>{const c=s.split(a).length-1;if(c!==n)throw new Error('count '+c+'/'+n+': '+a.slice(0,100));s=s.split(a).join(b)};
// ---- 2) level costs: cheap early, steep late, and every transcend makes the next climb pricier
R("const LV_CARDS=[0,2,4,10,20,40,70,110];","const LV_CARDS=[0,2,4,8,16,30,50,80];");
R("const LV_GOLD=[0,20,60,150,320,600,1000,1600];","const LV_GOLD=[0,30,80,180,400,800,1500,2600];const RB_COST_M=.5;");
R("function lvNeed(id){const o=save.owned[id];return Math.ceil(LV_CARDS[o.lv]*TIER_CARD_M[tierOf(id)])}","function lvNeed(id){const o=save.owned[id];return Math.ceil(LV_CARDS[o.lv]*TIER_CARD_M[tierOf(id)]*(1+RB_COST_M*(o.rb|0)))}");
R("function lvGold(id){return Math.round(LV_GOLD[save.owned[id].lv]*TIER_GOLD_M[tierOf(id)])}","function lvGold(id){const o=save.owned[id];return Math.round(LV_GOLD[o.lv]*TIER_GOLD_M[tierOf(id)]*(1+RB_COST_M*(o.rb|0))/5)*5}");
// level-up: stat gain banner
R("o.lv++;persist();qp('upgrade');sfx('merge');m.remove();toast(`${v.name} Lv${o.lv}!`);heroDetail(id)};",
"const sbB=sbOf(baseOf(id)),pre=baseStats(id,o.lv,1,o.rb,sbB);o.lv++;persist();qp('upgrade');sfx('levelup');m.remove();const post=baseStats(id,o.lv,1,o.rb,sbB);heroDetail(id);lvUpFx(v,o.lv,post.a-pre.a,post.h-pre.h)};");
R("function heroDetail(id){",`function lvUpFx(v,lv,da,dh){const d=document.createElement('div');d.className='lvupfx';d.innerHTML=\`<div class="lvr"></div><div class="lvt">LEVEL UP</div><div class="lvn">\${v.name} <b>Lv\${lv}</b></div><div class="lvs">\${v.cls==='support'||v.cls==='building'?'':\`<span class="a">공격 +\${da}</span>\`}<span class="h">체력 +\${dh}</span></div>\`;app.appendChild(d);setTimeout(()=>d.remove(),1600)}
function heroDetail(id){`);
// ---- 3) battle juice
// fix: v3.9 left the old "dmg>=5" big-hit rule (every hit counted as big)
R("hit=true;if(f.dmg>=5||(f.to.startsWith('cmd')&&f.dmg>=4))big=true;","hit=true;if(f.dmg>=60||(f.to.startsWith('cmd')&&f.dmg>=40))big=true;const tu=unitOfEl(f.to);if(tu&&f.dmg>=Math.max(60,tu.max*.4)){heavy=true;const tag=document.createElement('div');tag.className='critTag';tag.textContent='강타!';const pp=appPoint(el);tag.style.left=pp.x+'px';tag.style.top=(pp.y-34)+'px';app.appendChild(tag);setTimeout(()=>tag.remove(),800)}");
R("  let hit=false,big=false;\n  for(const f of fx){","  let hit=false,big=false,heavy=false;\n  for(const f of fx){\n    if(f.k==='info'&&f.txt==='쓰러짐'){const ce=document.getElementById(f.to);if(ce)killFx(ce)}");
R("    if(f.k==='skill'){skillCall(el,SKILL_FX[f.sk]||f.sk);","    if(f.k==='skill'){const su=unitOfEl(f.to);if(su&&tierOf(su.key)===3&&!su.exShown){su.exShown=1;await exCut(su,SKILL_FX[f.sk]||f.sk)}skillCall(el,SKILL_FX[f.sk]||f.sk);");
R("  if(big){const bm=app.querySelector('.bmid');if(bm){bm.classList.remove('bigshake');void bm.offsetWidth;bm.classList.add('bigshake')}sfx('cmd');await sleep(110)}",
"  if(big){const bm=app.querySelector('.b2')||app.querySelector('.bmid');if(bm){bm.classList.remove('bigshake');void bm.offsetWidth;bm.classList.add('bigshake')}sfx('cmd');await sleep(110)}\n  if(heavy){app.classList.add('hitstop');const fl=document.createElement('div');fl.className='hitflash';app.appendChild(fl);await sleep(110);app.classList.remove('hitstop');setTimeout(()=>fl.remove(),260)}");
R("async function doFx(fx,quick,noRender){",`function unitOfEl(to){if(!st||!to||!String(to).startsWith('u'))return null;const id=+String(to).slice(1);let f=null;for(const sd of ['p','e'])eachUnit(st,sd,u=>{if(u.uid===id)f=u});return f}
function killFx(el){const c=centerOf(el,.55);const d=document.createElement('div');d.className='killfx';d.style.left=c.x+'px';d.style.top=c.y+'px';for(let i=0;i<10;i++){const p=document.createElement('i');p.style.setProperty('--a',(i*36+Math.random()*18)+'deg');p.style.setProperty('--d',(34+Math.random()*26)+'px');d.appendChild(p)}(BD?BD.fxl:app).appendChild(d);sfx('boom');setTimeout(()=>d.remove(),700)}
function exCut(u,name){return new Promise(res=>{const v=V(u.key);const d=document.createElement('div');d.className='excut '+(u.side==='e'?'en':'me');d.innerHTML=\`<div class="exb"></div><img src="assets/\${artOf(u.key)}.webp?v=\${ASSET_V}"><div class="ext"><small>전설 스킬</small><b>\${name}</b><span>\${v.name}</span></div>\`;app.appendChild(d);sfx('fanfare');setTimeout(()=>d.classList.add('out'),700/SPEED);setTimeout(()=>{d.remove();res()},950/SPEED)})}
async function koFx(side){const el=document.getElementById('cmd-'+side);const scr=app.querySelector('.b2');if(!el||!scr)return;const c=centerOf(el,.45);
  scr.style.transformOrigin=c.x+'px '+c.y+'px';scr.classList.add('kozoom');sfx('boom');
  const k=document.createElement('div');k.className='kotxt '+(side==='e'?'win':'lose');k.textContent=side==='e'?'K.O.!':'패배...';app.appendChild(k);
  const f=document.createElement('div');f.className='hitflash ko';app.appendChild(f);
  await sleep(1300);scr.classList.remove('kozoom');k.remove();f.remove()}
async function doFx(fx,quick,noRender){`);
R("  await sleep(400);endBattle();\n}","  await sleep(400);if(!st.timeout&&(st.cmd.e.hp<=0||st.cmd.p.hp<=0))await koFx(st.cmd.e.hp<=0?'e':'p');endBattle();\n}");
// legendary entrance cut-in: stronger
R("d.className='cutin '+(opts.side==='e'?'en':'me')+' '+(opts.kind||'');d.innerHTML=`<div class=\"cband\"></div>","d.className='cutin '+(opts.side==='e'?'en':'me')+' '+(opts.kind||'');d.innerHTML=`<div class=\"cdim\"></div><div class=\"cspeed\"></div><div class=\"cflash\"></div><div class=\"cband\"></div>");
const css=`
.cutin .cdim{position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,#0000 20%,#000b 80%);animation:cdim .25s both}
.cutin .cspeed{position:absolute;left:-20%;right:-20%;top:22%;height:290px;transform:skewY(-6deg);background:repeating-linear-gradient(90deg,#fff0 0 38px,#ffffff26 38px 40px,#fff0 40px 90px,#ffd66733 90px 92px);animation:cspeed .5s linear infinite;opacity:.9}
.cutin.en .cspeed{animation-direction:reverse;background:repeating-linear-gradient(90deg,#fff0 0 38px,#ffffff22 38px 40px,#fff0 40px 90px,#ff6b6b33 90px 92px)}
.cutin .cflash{position:absolute;inset:0;background:#fff;animation:cflash .35s ease-out both;pointer-events:none}
.cutin:not(.wl) .cname{font-size:52px;letter-spacing:1px;animation:cname .5s .1s cubic-bezier(.2,1.6,.4,1) both}
@keyframes cdim{from{opacity:0}to{opacity:1}}
@keyframes cspeed{from{background-position:0 0}to{background-position:-180px 0}}
@keyframes cflash{0%{opacity:.85}100%{opacity:0}}
@keyframes cname{0%{transform:scale(2.2);opacity:0;filter:blur(4px)}100%{transform:scale(1);opacity:1;filter:none}}
.excut{position:absolute;left:0;right:0;top:34%;height:110px;z-index:72;pointer-events:none;display:flex;align-items:center;gap:14px;padding:0 18%;animation:exin .22s ease-out both}
.excut.en{flex-direction:row-reverse;text-align:right}
.excut .exb{position:absolute;inset:0;background:linear-gradient(90deg,#0000,#3b2a00e8 20%,#5a3d00f0 50%,#3b2a00e8 80%,#0000);border-top:3px solid #ffd667;border-bottom:3px solid #ffd667;box-shadow:0 0 30px #ffb84d88}
.excut.en .exb{background:linear-gradient(90deg,#0000,#4a1a1ae8 20%,#6a2222f0 50%,#4a1a1ae8 80%,#0000);border-color:#ff8a7a}
.excut img{position:relative;height:150px;margin-top:-40px;filter:drop-shadow(0 0 14px #ffd667) drop-shadow(0 4px 6px #000);animation:eximg .3s cubic-bezier(.2,1.5,.4,1) both}
.excut .ext{position:relative;display:flex;flex-direction:column;line-height:1.1}
.excut .ext small{font-size:13px;color:#ffd667;letter-spacing:3px}.excut .ext b{font-size:34px;color:#fff;text-shadow:0 3px 0 #6a3a00,0 0 16px #ffb84d}.excut .ext span{font-size:14px;opacity:.85}
.excut.out{animation:exout .25s ease-in forwards}
@keyframes exin{from{transform:scaleY(0);opacity:0}to{transform:scaleY(1);opacity:1}}
@keyframes exout{to{transform:scaleY(0);opacity:0}}
@keyframes eximg{from{transform:translateX(-80px) scale(.7);opacity:0}to{transform:none;opacity:1}}
.excut.en img{animation-name:eximgR}@keyframes eximgR{from{transform:translateX(80px) scale(.7);opacity:0}to{transform:none;opacity:1}}
.critTag{position:absolute;z-index:52;transform:translate(-50%,0);font-size:17px;font-weight:900;color:#fff;background:linear-gradient(#ff6a3d,#c2160a);border:2px solid #fff;border-radius:8px;padding:0 6px;pointer-events:none;animation:crit .8s forwards;white-space:nowrap}
@keyframes crit{0%{transform:translate(-50%,0) scale(.3) rotate(-12deg);opacity:0}20%{transform:translate(-50%,-6px) scale(1.25) rotate(-6deg);opacity:1}80%{opacity:1}100%{transform:translate(-50%,-26px) scale(1) rotate(-6deg);opacity:0}}
.hitstop *{animation-play-state:paused!important}
.hitflash{position:absolute;inset:0;z-index:65;background:#fff;opacity:.35;pointer-events:none;animation:cflash .26s ease-out both}
.hitflash.ko{opacity:.8;animation-duration:.6s}
.killfx{position:absolute;z-index:40;pointer-events:none}
.killfx::before{content:"";position:absolute;left:-40px;top:-40px;width:80px;height:80px;border-radius:50%;border:4px solid #fff;box-shadow:0 0 18px #ffd667;animation:kring .5s ease-out forwards}
.killfx i{position:absolute;left:-4px;top:-4px;width:8px;height:8px;border-radius:2px;background:#ffe9a8;box-shadow:0 0 6px #ffb84d;animation:kshard .6s ease-out forwards}
@keyframes kring{from{transform:scale(.2);opacity:1}to{transform:scale(1.6);opacity:0}}
@keyframes kshard{to{transform:rotate(var(--a)) translateX(var(--d)) scale(.3);opacity:0}}
.kozoom{transition:transform .5s cubic-bezier(.2,.8,.3,1),filter .5s;transform:scale(1.35);filter:saturate(.35) contrast(1.15)}
.kotxt{position:absolute;left:50%;top:40%;z-index:75;transform:translate(-50%,-50%);font-size:96px;font-weight:900;font-style:italic;color:#fff3b0;text-shadow:0 6px 0 #b3261e,0 0 30px #ff6a00,0 0 60px #ff9a00;animation:koin .5s cubic-bezier(.2,1.6,.4,1) both;pointer-events:none;letter-spacing:4px}
.kotxt.lose{color:#c9d4e2;text-shadow:0 6px 0 #33264a,0 0 24px #000;font-size:72px}
@keyframes koin{0%{transform:translate(-50%,-50%) scale(3);opacity:0}100%{transform:translate(-50%,-50%) scale(1);opacity:1}}
.lvupfx{position:absolute;left:50%;top:44%;z-index:120;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:2px;pointer-events:none;animation:lvin .4s cubic-bezier(.2,1.5,.4,1) both,lvout .3s 1.3s forwards}
.lvupfx .lvr{position:absolute;width:420px;height:420px;left:50%;top:50%;margin:-210px 0 0 -210px;background:repeating-conic-gradient(#ffe48a44 0 8deg,#0000 8deg 16deg);border-radius:50%;animation:spin 6s linear infinite;z-index:-1;-webkit-mask:radial-gradient(#000 20%,#0000 70%);mask:radial-gradient(#000 20%,#0000 70%)}
.lvupfx .lvt{font-size:44px;font-weight:900;font-style:italic;color:#ffe48a;text-shadow:0 4px 0 #7a3c00,0 0 20px #ffb84d;letter-spacing:3px}
.lvupfx .lvn{font-size:18px;font-weight:800;text-shadow:0 2px 2px #000}.lvupfx .lvn b{color:#ffd667}
.lvupfx .lvs{display:flex;gap:10px;font-size:20px;font-weight:900;text-shadow:0 2px 2px #000}.lvupfx .lvs .a{color:#ffb15a}.lvupfx .lvs .h{color:#7dffa1}
@keyframes lvin{from{transform:translate(-50%,-50%) scale(.3);opacity:0}to{transform:translate(-50%,-50%) scale(1);opacity:1}}
@keyframes lvout{to{opacity:0;transform:translate(-50%,-60%)}}
@keyframes spin{to{transform:rotate(360deg)}}
</style>`;
const ci=s.indexOf('</style>');s=s.slice(0,ci)+css+s.slice(ci+8);
R("v3.9 베타","v3.10 베타");
const sc=[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);sc.forEach(c=>new Function(c));
fs.writeFileSync('index.html',s);console.log('ok');
