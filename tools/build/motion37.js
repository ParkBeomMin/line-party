/* ===================== v3.37 전투 동작 고도화 · 표정 ===================== */
Object.assign(MOTIONS,{
  look:[[0,{}],[.28,{head:10*DEG}],[.55,{head:10*DEG,torso:-2*DEG}],[.78,{head:-4*DEG}],[1,{}]],
  grip:[[0,{}],[.35,{arm:-30*DEG,torso:-3*DEG}],[.55,{arm:-8*DEG}],[.75,{arm:-16*DEG}],[1,{}]],
  breathe:[[0,{}],[.5,{torso:-4*DEG,head:-4*DEG,arm:-6*DEG}],[1,{}]],
  cheer:[[0,{}],[.22,{arm:-85*DEG,head:-10*DEG,torso:-4*DEG}],[.45,{arm:-60*DEG,head:-5*DEG}],[.7,{arm:-85*DEG,head:-11*DEG,torso:-4*DEG}],[1,{arm:-20*DEG}]],
  slump:[[0,{}],[.6,{head:15*DEG,torso:8*DEG,arm:14*DEG}],[1,{head:16*DEG,torso:9*DEG,arm:15*DEG}]]
});
// 관절 애니메이션: 같은 그림에 새 동작이 오면 앞 동작을 바로 끊고 이어받음(겹쳐 그려지지 않게). idle은 다른 동작 중이면 건너뜀, hold는 마지막 자세 유지
rigPlay=function(img,motion,ms,opt){
  return new Promise(res=>{
    if(!img||!img.naturalWidth||save.noRig||!img.parentNode){res();return}
    if(opt&&opt.idle&&img._cv){res();return}
    if(img._cv){img._cv.remove();img._cv=null}
    const r=img.getBoundingClientRect();const sc=scaleS();const w=img.offsetWidth||Math.round(r.width/sc),h=img.offsetHeight||Math.round(r.height/sc);if(!w||!h){res();return}
    const dpr=Math.min(2,(window.devicePixelRatio||1)*sc);
    const cv=document.createElement('canvas');cv.className=img.className+' rigc';cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);cv.style.width=w+'px';cv.style.height=h+'px';
    const ctx=cv.getContext('2d');const box={w,h,dpr};
    img.parentNode.insertBefore(cv,img);img.style.visibility='hidden';
    const tok=img._rt=(img._rt|0)+1;img._cv=cv;
    const t0=performance.now(),dur=(ms||600)/SPEED;
    const step=now=>{const t=Math.min(1,(now-t0)/dur);if(cv.isConnected)rigDraw(ctx,img,box,poseAt(motion,t));
      if(t<1&&cv.isConnected)requestAnimationFrame(step);
      else{if(opt&&opt.hold&&cv.isConnected){res();return}cv.remove();if(img._rt===tok){img.style.visibility='';img._cv=null}res()}};
    requestAnimationFrame(step);
  });
};
function hitKB(dmg,u){if(!u||!u.max)return 9;return Math.round(8+Math.min(14,dmg/u.max*28))}
function puff(cell){if(!cell||!cell.appendChild)return;const d=document.createElement('div');d.className='dust';cell.appendChild(d);setTimeout(()=>d.remove(),600)}
function ghostOf(el,op){if(!el||!el.isConnected||!el.parentNode)return;
  const g=el.cloneNode(true);g.removeAttribute('id');g.removeAttribute('data-uid');g.classList.add('ghost','dying');
  g.querySelectorAll('canvas,.emo,.castc,.glint').forEach(x=>x.remove());g.querySelectorAll('img').forEach(i=>i.style.visibility='');
  g.style.transform=getComputedStyle(el).transform;g.style.zIndex=19;g.style.opacity=op;el.parentNode.insertBefore(g,el);
  g.animate([{opacity:op},{opacity:0}],{duration:260/SPEED,fill:'forwards'}).finished.then(()=>g.remove(),()=>g.remove())}
function hopBody(el){const b=el&&el.querySelector('.ubody');if(!b||save.noRig)return;b.animate([{transform:'none'},{transform:'translateY(-9px) scale(1.04)',offset:.35},{transform:'none'}],{duration:380/SPEED,easing:'ease-out'})}
// 감정 말풍선 (글자 없는 SVG)
const EMO={
  anger:'<svg viewBox="0 0 24 24"><g fill="none" stroke="#e8352b" stroke-width="3" stroke-linecap="round"><path d="M9 3v4a2 2 0 0 1-2 2H3"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/><path d="M9 21v-4a2 2 0 0 0-2-2H3"/><path d="M15 21v-4a2 2 0 0 1 2-2h4"/></g></svg>',
  sweat:'<svg viewBox="0 0 24 24"><path d="M12 2C9 7 6 10.5 6 14.5a6 6 0 0 0 12 0C18 10.5 15 7 12 2z" fill="#5ec8ff" stroke="#1d6fb8" stroke-width="1.6"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2 2.4" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',
  heart:'<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="#ff5c8a" stroke="#b3204f" stroke-width="1.6"/></svg>',
  up:'<svg viewBox="0 0 24 24"><g fill="none" stroke="#ff8a1f" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l7-7 7 7"/><path d="M5 19l7-7 7 7"/></g></svg>',
  dizzy:'<svg viewBox="0 0 24 24"><path d="M12 12m-1.5 0a1.5 1.5 0 1 0 3 0a3 3 0 1 0-6 0a4.5 4.5 0 1 0 9 0a6 6 0 1 0-12 0" fill="none" stroke="#8a5cff" stroke-width="2" stroke-linecap="round"/><path d="M19 3l.8 1.7 1.7.8-1.7.8L19 8l-.8-1.7-1.7-.8 1.7-.8z" fill="#ffc21a"/></svg>',
  dots:'<svg viewBox="0 0 24 24"><g fill="#555"><circle cx="5" cy="13" r="2.4"/><circle cx="12" cy="13" r="2.4"/><circle cx="19" cy="13" r="2.4"/></g></svg>',
  ice:'<svg viewBox="0 0 24 24"><g stroke="#3aa8e8" stroke-width="2.4" stroke-linecap="round"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/></g></svg>',
  sick:'<svg viewBox="0 0 24 24"><g fill="none" stroke="#3fae3a" stroke-width="2.4" stroke-linecap="round"><path d="M3 8c2-2 4 2 6 0s4 2 6 0 4 2 6 0"/><path d="M3 15c2-2 4 2 6 0s4 2 6 0 4 2 6 0"/></g></svg>',
  excl:'<svg viewBox="0 0 24 24"><path d="M10 3h4l-.8 12h-2.4z" fill="#ff4b2b"/><circle cx="12" cy="19.5" r="2.2" fill="#ff4b2b"/></svg>',
  note:'<svg viewBox="0 0 24 24"><path d="M9 17V5l10-2v12" fill="none" stroke="#2f7fd6" stroke-width="2.2"/><ellipse cx="6.5" cy="17.5" rx="3" ry="2.4" fill="#2f7fd6"/><ellipse cx="16.5" cy="15.5" rx="3" ry="2.4" fill="#2f7fd6"/></svg>',
  sad:'<svg viewBox="0 0 24 24"><g stroke="#4b6bd6" stroke-width="2.4" stroke-linecap="round"><path d="M6 4v9M12 4v12M18 4v9"/></g></svg>'
};
function emote(el,k,opt){
  if(!el||!el.isConnected||!EMO[k]||el.classList.contains('dying')||el.classList.contains('cls-building'))return;
  const now=performance.now(),force=opt&&opt.force;
  if(!force&&el._emoT&&now-el._emoT<650)return;
  if(!force&&document.querySelectorAll('.emo').length>=4)return;
  el.querySelectorAll('.emo').forEach(x=>x.remove());
  const d=document.createElement('div');d.className='emo';d.dataset.k=k;d.innerHTML=EMO[k];
  const ms=Math.round(1100/Math.sqrt(SPEED));d.style.setProperty('--ed',ms+'ms');el.appendChild(d);el._emoT=now;setTimeout(()=>d.remove(),ms+30);
}
// 상태 변화 → 표정·들썩·휘청
const _uu37=updateUnitEl;
updateUnitEl=function(d,u){
  const H=V(u.key),pv=d._pv,pStar=+d.dataset.star||0;
  _uu37(d,u);
  if(H.cls==='building')return;
  const atk=(H.cls==='support')?0:(+effAtk(st,u)||0);
  const cur={hp:u.hp,atk,fz:!!u.frozen,ms:!!u.miss,sl:!!u.sil,ps:(u.poison|0)+(u.toxin|0)};d._pv=cur;
  const weak=u.hp>0&&u.hp<=u.max*.3;d.classList.toggle('weak',weak&&!u.frozen&&!save.noRig);
  if(!pv)return;
  if(pStar&&u.star>pStar){emote(d,'up',{force:true});return}
  if(cur.fz&&!pv.fz)emote(d,'ice');
  else if(cur.ms&&!pv.ms)emote(d,'dizzy');
  else if(cur.sl&&!pv.sl)emote(d,'dots');
  else if(cur.hp<pv.hp&&weak&&pv.hp>u.max*.3)emote(d,'sweat');
  else if(cur.hp<pv.hp&&pv.hp-cur.hp>=u.max*.35)emote(d,'anger');
  else if(cur.hp>pv.hp)emote(d,'heart');
  else if(cur.atk>pv.atk){emote(d,'up');hopBody(d)}
  else if(cur.ps>pv.ps&&!pv.ps)emote(d,'sick');
};
// 스킬 발동 → 느낌표
const _sc37=skillCall;
skillCall=function(el,txt){_sc37(el,txt);if(el&&el.classList&&el.classList.contains('unit'))emote(el,'excl',{force:true})};
// 예비동작 + 잔상
const _aa37=animAttack;
animAttack=async function(e){
  const el=document.getElementById('u'+e.from);
  if(!el||save.noRig)return _aa37(e);
  const v=V(e.key),body=el.querySelector('.ubody'),dir=e.side==='p'?1:-1,cell=el.parentNode;
  try{
    if(v.cls==='melee'&&body){
      await body.animate([{transform:'none'},{transform:`translateX(${-dir*7}px) scale(1.07,.86)`}],{duration:120/SPEED,easing:'ease-out'}).finished;
      puff(cell);
      [70,130,190].forEach((t,i)=>setTimeout(()=>ghostOf(el,.42-i*.11),t/SPEED));
      setTimeout(()=>{if(el.isConnected)puff(cell)},600/SPEED);
    }else if(v.cls==='ranged'&&body){
      const g=document.createElement('div');g.className='glint';g.style.animationDuration=(320/SPEED)+'ms';el.appendChild(g);setTimeout(()=>g.remove(),360/SPEED);
      await body.animate([{transform:'none'},{transform:`translateX(${-dir*5}px) rotate(${-dir*5}deg)`}],{duration:130/SPEED,easing:'ease-out'}).finished;
    }else if(v.cls==='magic'&&body){
      const c=document.createElement('div');c.className='castc';c.style.animationDuration=(450/SPEED)+'ms';el.insertBefore(c,body);setTimeout(()=>c.remove(),480/SPEED);
      rigPlay(unitImg(el),'cast',260);
      await sleep(150);
    }
  }catch(_){}
  return _aa37(e);
};
// 대기 개성: 영웅마다 엇갈려서 두리번·무기 고쳐 잡기·숨 고르기
function fidgetTick(){
  if(screen!=='battle'||!st||st.over||save.noRig||document.hidden)return;
  const us=[...document.querySelectorAll('.unit:not(.dying):not(.cls-building):not(.frozen)')].filter(x=>x.id&&x.id[0]==='u');if(!us.length)return;
  const now=performance.now();
  for(let n=us.length>6?2:1;n>0;n--){
    const el=us[Math.floor(Math.random()*us.length)];if(el._fid&&now-el._fid<3500)continue;
    const img=unitImg(el);if(!img||img._cv)continue;el._fid=now;
    const m=['look','grip','breathe','look'][Math.floor(Math.random()*4)];rigPlay(img,m,m==='breathe'?900:800,{idle:1});
  }
}
if(!window._fid37)window._fid37=setInterval(fidgetTick,700);
// 승패 포즈
async function endPose(){
  if(!st||screen!=='battle')return;
  const pWin=st.timeout?st.cmd.p.hp/st.cmd.p.max>st.cmd.e.hp/st.cmd.e.max:(st.cmd.e.hp<=0&&st.cmd.p.hp>0);
  const W=pWin?'p':'e',L=pWin?'e':'p';
  const els=sd=>[...document.querySelectorAll('.unit.'+sd+':not(.dying):not(.cls-building)')].filter(x=>x.id&&x.id[0]==='u');
  const ws=els(W),ls=els(L);if(!ws.length&&!ls.length)return;
  ws.forEach((el,i)=>setTimeout(()=>{if(!el.isConnected)return;if(i<5)emote(el,i%2?'heart':'note',{force:true});if(save.noRig)return;
    el.classList.remove('weak');rigPlay(unitImg(el),'cheer',900);const b=el.querySelector('.ubody');if(b)b.animate([{transform:'none'},{transform:'translateY(-16px)',offset:.25},{transform:'none',offset:.5},{transform:'translateY(-10px)',offset:.72},{transform:'none'}],{duration:900/SPEED,easing:'ease-out'})},i*70/SPEED));
  ls.forEach((el,i)=>setTimeout(()=>{if(!el.isConnected)return;if(i<4)emote(el,i%2?'sweat':'sad',{force:true});if(save.noRig)return;
    el.classList.remove('weak');const dir=el.classList.contains('p')?-1:1;rigPlay(unitImg(el),'slump',700,{hold:1});const b=el.querySelector('.ubody');if(b)b.animate([{transform:'none',filter:'brightness(1)'},{transform:`translateY(4px) rotate(${dir*5}deg)`,filter:'brightness(.7) saturate(.7)'}],{duration:700/SPEED,easing:'ease-out',fill:'forwards'})},i*60/SPEED));
  await sleep(950);
}
