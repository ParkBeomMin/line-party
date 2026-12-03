/* ===================== 전장 렌더링 (캐릭터 + 애니메이션) ===================== */
let BD=null; // 전투 DOM 캐시
function sprImg(id){return `<img class="spr" src="assets/b_${id}.webp?v=${ASSET_V}" alt="" draggable="false">`}
function scaleS(){return +app.dataset.s||1}
function centerOf(el,yf){const s=scaleS(),a=app.getBoundingClientRect(),r=el.getBoundingClientRect();return {x:(r.left-a.left+r.width/2)/s,y:(r.top-a.top+r.height*(yf==null?.5:yf))/s}}
function appPoint(el){return centerOf(el,.35)}
function buildBattleDOM(){
  let pg='',eg='',lanes='';
  for(let l=0;l<LANES;l++){
    pg+=`<div class="cell" id="cell-p-1-${l}" data-side="p" data-r="1" data-l="${l}" style="z-index:${l+1}"><div class="tile"></div></div><div class="cell" id="cell-p-0-${l}" data-side="p" data-r="0" data-l="${l}" style="z-index:${l+1}"><div class="tile"></div></div>`;
    eg+=`<div class="cell" id="cell-e-0-${l}" data-side="e" data-r="0" data-l="${l}" style="z-index:${l+1}"><div class="tile"></div></div><div class="cell" id="cell-e-1-${l}" data-side="e" data-r="1" data-l="${l}" style="z-index:${l+1}"><div class="tile"></div></div>`;
    lanes+=`<span>${l+1}</span>`;
  }
  app.innerHTML=`<div class="screen battle field">
   <div class="btop" id="bTop"></div>
   <div class="bmid">
     <div class="cmdp p" id="cmd-p"></div>
     <div class="grid p" id="gP">${pg}</div>
     <div class="lanecol">${lanes}</div>
     <div class="grid e" id="gE">${eg}</div>
     <div class="cmdp e" id="cmd-e"></div>
   </div>
   <div class="bbot" id="bBot"></div>
   <div class="fxl" id="fxl"></div>
  </div>`;
  BD={sig:'',top:app.querySelector('#bTop'),cp:app.querySelector('#cmd-p'),ce:app.querySelector('#cmd-e'),bot:app.querySelector('#bBot'),fxl:app.querySelector('#fxl')};
  app.querySelector('#gP').onclick=e=>{const c=e.target.closest('.cell');if(!c)return;const r=+c.dataset.r,l=+c.dataset.l;
    const sel=ui.sel>=0?ui.hand[ui.sel]:null;
    if(ui.phase==='choose'&&sel&&validCells(st,'p',sel).some(x=>x[0]===r&&x[1]===l)){ui.resolve({type:'place',hi:ui.sel,r,l});return}
    const u=st.board.p[r][l];if(u){ui.info=infoText(u);renderBattle()}};
  app.querySelector('#gE').onclick=e=>{const c=e.target.closest('.cell');if(!c)return;const r=+c.dataset.r,l=+c.dataset.l;const u=st.board.e[r][l];
    if(ui.targeting&&u){ui.targeting=false;ui.skillCd=3;const fx=[];const el=document.getElementById('u'+u.uid);if(el)strikeFx(el);hitUnit(st,u,3,fx);cleanup(st,fx);qp('skill');sfx('cmd');doFx(fx).then(()=>renderBattle());return}
    if(u){ui.info=infoText(u);renderBattle()}};
}
function unitEl(u){
  const d=document.createElement('div');d.id='u'+u.uid;d.dataset.uid=u.uid;
  const H=V(u.key);
  d.className=`unit ${u.side} t${H.tier} cls-${H.cls}`;
  d.innerHTML=`<div class="shadow"></div><div class="body" style="animation-delay:-${(Math.random()*1.6).toFixed(2)}s">${sprImg(u.key)}</div><div class="ic"></div><div class="stat"><span class="a"></span><span class="mid">${facIcon(H.fac,'fe3')}<span class="st"></span></span><span class="h"></span></div>`;
  return d;
}
function updateUnitEl(d,u){
  const H=V(u.key);
  d.querySelector('.a').textContent=H.skill==='heal'?'+'+skillVal(u):H.cls==='support'?'-':effAtk(st,u);
  const h=d.querySelector('.h');h.textContent=u.hp;h.classList.toggle('hurt',u.hp<u.max);
  d.querySelector('.st').textContent='★'.repeat(u.star);
  const ic=[];if(u.poison>0)ic.push(`<span style="color:#9f9">독${u.poison}</span>`);if(u.armor)ic.push('<span>철갑</span>');if(u.charges)ic.push(`<span>혼${u.charges}</span>`);
  const icH=ic.join('');const icEl=d.querySelector('.ic');if(icEl.innerHTML!==icH)icEl.innerHTML=icH;
  d.classList.toggle('frozen',!!u.frozen);
  if(d.dataset.star&&+d.dataset.star<u.star){const b=d.querySelector('.body');b.animate([{filter:'brightness(3)',transform:'scale(1.25)'},{filter:'brightness(1)',transform:'scale(1)'}],{duration:500});}
  d.dataset.star=u.star;
}
function reconcileBoard(){
  const valid=(ui.phase==='choose'&&ui.sel>=0&&ui.hand[ui.sel])?validCells(st,'p',ui.hand[ui.sel]).map(x=>x.join(',')):[];
  const alive=new Set();for(const side of ['p','e'])eachUnit(st,side,u=>alive.add(String(u.uid)));
  for(const side of ['p','e'])for(let r=0;r<COLS;r++)for(let l=0;l<LANES;l++){
    const cell=document.getElementById(`cell-${side}-${r}-${l}`);if(!cell)continue;
    cell.classList.toggle('valid',side==='p'&&valid.includes(r+','+l));
    const u=st.board[side][r][l];
    cell.classList.toggle('target',side==='e'&&!!ui.targeting&&!!u);
    [...cell.querySelectorAll('.unit:not(.dying)')].forEach(el=>{
      if(u&&el.dataset.uid===String(u.uid))return;
      if(!alive.has(el.dataset.uid))dieFx(el);else el.remove();
    });
    if(u){let el=cell.querySelector(`.unit[data-uid="${u.uid}"]`);if(!el){el=unitEl(u);cell.appendChild(el);spawnFx(el,cell)}updateUnitEl(el,u)}
  }
}
function dieFx(el){
  el.classList.add('dying');const dir=el.classList.contains('p')?-1:1;
  el.animate([{opacity:1,transform:'translate(0,0) rotate(0)'},{opacity:.9,transform:`translate(${dir*10}px,-8px) rotate(${dir*-12}deg)`,offset:.3},{opacity:0,transform:`translate(${dir*22}px,14px) rotate(${dir*-70}deg) scale(.85)`}],{duration:650/SPEED,easing:'ease-in',fill:'forwards'});
  setTimeout(()=>el.remove(),700/SPEED);
}
function spawnFx(el,cell){
  el.querySelector('.body').animate([{transform:'translateY(-70px)',opacity:0},{transform:'translateY(4px)',opacity:1,offset:.7},{transform:'translateY(0)'}],{duration:380/SPEED,easing:'ease-in'});
  const d=document.createElement('div');d.className='dust';cell.appendChild(d);setTimeout(()=>d.remove(),600);
}
function cmdPanelHTML(side){
  const c=st.cmd[side];
  if(side==='p')return `<div class="pt">${cmdPortrait('player')}</div><div class="nm">나의 지휘관</div><div class="hpbar"><i style="width:${c.hp/c.max*100}%"></i><b>${c.hp} / ${c.max}</b></div>${synChips('p')}`;
  return `<div class="pt">${cmdPortrait(cfg.eLook)}</div><div class="nm">${esc(cfg.eName)}</div>${cfg.passiveName?`<div class="sub">${cfg.passiveName}</div>`:''}<div class="hpbar"><i style="width:${c.hp/c.max*100}%"></i><b>${c.hp} / ${c.max}</b></div>${synChips('e')}`;
}
function renderBattle(){
  if(!st||screen!=='battle')return;
  if(!BD||!document.getElementById('gP'))buildBattleDOM();
  BD.top.innerHTML=`<span>${st.round}/${MAX_ROUND} 라운드</span><span class="log">${esc(ui.log)}</span><span><button class="speed" id="bSpeed">${SPEED>1?'x2':'x1'}</button><button class="speed" id="bGive">포기</button></span>`;
  const cpH=cmdPanelHTML('p'),ceH=cmdPanelHTML('e');
  if(BD.cpH!==cpH){BD.cp.innerHTML=cpH;BD.cpH=cpH}
  if(BD.ceH!==ceH){BD.ce.innerHTML=ceH;BD.ceH=ceH}
  reconcileBoard();
  const sel=ui.sel>=0?ui.hand[ui.sel]:null;
  const descTxt=ui.targeting?'<b>번개 일격</b><br>공격할 적 유닛을 누르세요':(sel?`<b style="color:${RAR[V(sel.key).tier].c}">${V(sel.key).name}</b> ${'★'.repeat(sel.star)} (<span style="color:${FAC[V(sel.key).fac].c}">${FAC[V(sel.key).fac].n}</span> ${CLS[V(sel.key).cls].n})<br>${V(sel.key).desc}${V(sel.key).ex?'<br><span style="color:#ffd667">'+V(sel.key).exd+'</span>':''}<br><span style="opacity:.7">빛나는 자리에 놓으세요. 같은 영웅 위면 합체!</span>`:ui.info||(ui.phase==='choose'?'카드를 고르고 내 쪽 빈 자리에 놓으세요.<br><span style="opacity:.7">영웅을 누르면 정보가 보여요.</span>':ui.phase==='spin'?'소환 중...':''));
  const noValid=ui.phase==='choose'&&ui.hand.every(c=>validCells(st,'p',c).length===0);
  const sig=JSON.stringify([ui.reels,ui.hand,ui.sel,ui.phase,ui.skillCd,ui.targeting,descTxt,noValid]);
  if(sig!==BD.sig){
    BD.sig=sig;
    let handArea;
    if(ui.reels)handArea=[0,1,2].map(()=>`<div class="reel spin">${portrait(save.deck[0])}</div>`).join('');
    else handArea=ui.hand.map((c,i)=>{const H=V(c.key);const b=baseStats(c.key,c.lv,c.star);return `<div class="card t${H.tier} ${i===ui.sel?'sel':''} ${c.star>1&&!ui.handShown?'merged':''}" data-hi="${i}">${portrait(c.key)}${facIcon(H.fac)}<div class="nm">${H.name}</div><div class="st">${'★'.repeat(c.star)}</div><div class="stat"><span class="a">${H.cls==='support'?'-':b.a}</span><span class="h">${b.h}</span></div></div>`}).join('');
    if(!ui.reels&&ui.hand.length)ui.handShown=true;
    BD.bot.innerHTML=`<div class="desc">${descTxt}</div><div class="hand">${handArea}</div>
     <div class="bside"><button class="btn sub skillbtn" id="bSkill" ${ui.phase!=='choose'||ui.skillCd>0?'disabled':''}>번개 일격<small>${ui.skillCd>0?ui.skillCd+'턴 후':'사용 가능'}</small></button>
     ${noValid?'<button class="btn sm sub" id="bPass">넘기기</button>':''}</div>`;
    BD.bot.querySelectorAll('.card').forEach(c=>c.onclick=()=>{if(ui.phase!=='choose')return;ui.targeting=false;const i=+c.dataset.hi;ui.sel=ui.sel===i?-1:i;sfx('tick');renderBattle()});
    bind('#bSkill',()=>{let any=false;eachUnit(st,'e',()=>any=true);if(!any)return toast('공격할 적 유닛이 없어요');ui.targeting=!ui.targeting;ui.sel=-1;renderBattle()});
    bind('#bPass',()=>ui.resolve&&ui.resolve({type:'pass'}));
  }
  app.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{const F=FAC[c.dataset.fac];ui.info=`<b style="color:${F.c}">${F.n}</b> 진영 시너지<br>${F.s2}<br>${F.s4}`;renderBattle()});
  bind('#bSpeed',()=>{SPEED=SPEED>1?1:2;renderBattle()});
  bind('#bGive',()=>{const m=modal(`<h3>포기할까요?</h3><div class="rw">${cfg.mode==='arena'?'아레나는 패배로 처리돼요':''}</div><div class="btns"><button class="btn" id="gy">포기</button><button class="btn sub" data-close>계속</button></div>`);m.querySelector('#gy').onclick=()=>{st.over=true;st.gaveUp=true;st.cmd.p.hp=0;m.remove();if(ui.resolve)ui.resolve({type:'pass'})}});
}
/* --- 공격 연출 --- */
const PROJ={archer:'arrow',sniper:'arrow',poison:'dart',fire:'fireball',frost:'ice',bolt:'spark',dragon:'fireball'};
function firstTarget(e){const f=(e.fx||[]).find(f=>f.k==='dmg'&&f.to!=='u'+e.from);return f?document.getElementById(f.to):null}
function lastTarget(e){const fs=(e.fx||[]).filter(f=>f.k==='dmg'&&f.to!=='u'+e.from);return fs.length?document.getElementById(fs[fs.length-1].to):null}
async function animAttack(e){
  const el=document.getElementById('u'+e.from);if(!el)return;
  const v=V(e.key);const body=el.querySelector('.body');
  const tgt=(v.skill==='pierce'?lastTarget(e):firstTarget(e))||firstTarget(e);
  const s=scaleS();
  if(v.cls==='melee'){
    const a=centerOf(el,.6);let b;
    if(tgt){b=centerOf(tgt,.6);if(tgt.id.startsWith('cmd'))b={x:a.x+(b.x-a.x)*.55,y:a.y}}else b={x:a.x+(e.side==='p'?60:-60),y:a.y};
    const dx=(b.x-a.x)*.82,dy=(b.y-a.y)*.82;
    el.style.zIndex=20;
    const an=el.animate([{transform:'translate(0,0)'},{transform:`translate(${dx*.15}px,${dy*.15-10}px)`,offset:.2},{transform:`translate(${dx}px,${dy}px)`,offset:.45},{transform:`translate(${dx}px,${dy}px)`,offset:.58},{transform:'translate(0,0)'}],{duration:620/SPEED,easing:'ease-in-out'});
    body.animate([{transform:'rotate(0)'},{transform:`rotate(${e.side==='p'?-10:10}deg)`,offset:.3},{transform:`rotate(${e.side==='p'?14:-14}deg) scale(1.08)`,offset:.48},{transform:'rotate(0)'}],{duration:620/SPEED});
    await sleep(280);
    if(tgt)slashFx(tgt,e.side);
    await sleep(120);
    an.finished.then(()=>{el.style.zIndex=''});
  }else{
    body.animate([{transform:'translateX(0)'},{transform:`translateX(${e.side==='p'?-7:7}px) scale(1.04)`,offset:.4},{transform:'translateX(0)'}],{duration:300/SPEED});
    await sleep(110);
    const a=centerOf(el,.45);let b=tgt?centerOf(tgt,.5):{x:a.x+(e.side==='p'?120:-120),y:a.y};
    await projectile(PROJ[v.base]||(v.cls==='magic'?'orb':'arrow'),a,b);
    if(tgt)burstFx(tgt,PROJ[v.base]);
  }
}
function projectile(kind,a,b){
  const p=document.createElement('div');p.className='proj '+kind;BD.fxl.appendChild(p);
  const ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
  const dist=Math.hypot(b.x-a.x,b.y-a.y);
  const dur=Math.max(180,Math.min(420,dist*1.1))/SPEED;
  const arc=kind==='fireball'||kind==='orb'||kind==='ice'?-28:-10;
  const an=p.animate([{transform:`translate(${a.x}px,${a.y}px) rotate(${ang}deg)`},{transform:`translate(${(a.x+b.x)/2}px,${(a.y+b.y)/2+arc}px) rotate(${ang}deg)`,offset:.5},{transform:`translate(${b.x}px,${b.y}px) rotate(${ang}deg)`}],{duration:dur,easing:'linear'});
  sfx(kind==='fireball'?'cmd':'tick');
  return an.finished.then(()=>p.remove());
}
function burstFx(tgt,kind){const c=centerOf(tgt,.5);const d=document.createElement('div');d.className='burst '+(kind||'');d.style.left=c.x+'px';d.style.top=c.y+'px';BD.fxl.appendChild(d);setTimeout(()=>d.remove(),450)}
function slashFx(tgt,side){const c=centerOf(tgt,.45);const d=document.createElement('div');d.className='slash '+(side==='p'?'r':'l');d.style.left=c.x+'px';d.style.top=c.y+'px';BD.fxl.appendChild(d);setTimeout(()=>d.remove(),380)}
function strikeFx(el){const c=centerOf(el,.5);const d=document.createElement('div');d.className='strike';d.style.left=c.x+'px';d.style.top=c.y+'px';BD.fxl.appendChild(d);setTimeout(()=>d.remove(),500)}
async function animHeal(e){
  const el=document.getElementById('u'+e.from);if(el)el.querySelector('.body').animate([{filter:'brightness(1)'},{filter:'brightness(1.8) drop-shadow(0 0 10px #fff3a0)'},{filter:'brightness(1)'}],{duration:450/SPEED});
  sfx('heal');
  (e.fx||[]).forEach(f=>{if(f.k!=='heal')return;const t=document.getElementById(f.to);if(!t)return;const c=centerOf(t,.5);const d=document.createElement('div');d.className='sparkle';d.style.left=c.x+'px';d.style.top=c.y+'px';BD.fxl.appendChild(d);setTimeout(()=>d.remove(),700)});
  await sleep(250);
}
async function runPhase(side){
  for(const e of attackPhase(st,side)){
    if(e.t==='atk')await animAttack(e);
    else if(e.t==='heal')await animHeal(e);
    await doFx(e.fx,false,true);
    renderBattle();
    await sleep(140);
  }
  renderBattle();
}
async function doFx(fx,quick,noRender){
  if(!fx||!fx.length){if(!noRender)renderBattle();return}
  let hit=false;
  for(const f of fx){
    const el=document.getElementById(f.to);if(!el)continue;
    const p=document.createElement('div');p.className='pop'+(f.k==='heal'?' heal':f.k==='info'?' info':'');
    p.textContent=f.k==='info'?f.txt:(f.k==='heal'?'+':'-')+f.dmg;
    const pt=appPoint(el);p.style.left=pt.x+'px';p.style.top=pt.y+'px';
    app.appendChild(p);setTimeout(()=>p.remove(),850);
    if(f.k==='dmg'){
      hit=true;
      if(f.to.startsWith('cmd')){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');sfx('cmd');setTimeout(()=>el.classList.remove('shake'),400)}
      else{const b=el.querySelector('.body');const dir=el.classList.contains('p')?-1:1;if(b)b.animate([{transform:'translateX(0)',filter:'brightness(1)'},{transform:`translateX(${dir*9}px)`,filter:'brightness(3) saturate(0)',offset:.25},{transform:'translateX(0)',filter:'brightness(1)'}],{duration:320/SPEED})}
    }
  }
  if(hit)sfx('hit');
  if(!noRender)renderBattle();
  await sleep(quick?260:300);
}
