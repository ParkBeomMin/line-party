/* ===================== v1.0 연출 ===================== */
function openChestModal(t,onDone){
  const res=rollChest(t);
  const items=Object.entries(res.got).sort((a,b)=>tierOf(a[0])-tierOf(b[0])||a[1]-b[1]);
  const m=document.createElement('div');m.className='modal copen';
  m.innerHTML=`<div class="rays"></div><div class="cstage"><div class="cbig shake2">${chestSVG(t)}</div><div class="ctip">눌러서 열기</div></div>`;
  app.appendChild(m);sfx('tick');
  let step=-1,busy=false,done=false;
  const stage=m.querySelector('.cstage');
  const next=async()=>{
    if(busy||done)return;busy=true;
    if(step===-1){const cb=m.querySelector('.cbig');cb.classList.remove('shake2');cb.classList.add('burst2');sfx('merge');await sleep(260);cb.innerHTML=chestSVG(t,true);m.querySelector('.rays').classList.add('on');await sleep(380)}
    step++;
    if(step<items.length){
      const [id,c]=items[step];const tt=tierOf(id),v=V(id);
      stage.innerHTML=`<div class="rcard t${tt}"><div class="rart">${portrait(id)}${facIcon(v.fac,'fe2')}</div><div class="rname" style="color:${RAR[tt].c}">${v.name}</div><div class="rtier">${RAR[tt].n} · ${FAC[v.fac].n} · ${CLS[v.cls].n}</div><div class="rx">x${c}</div>${res.found.includes(id)?'<div class="rnew">NEW!</div>':''}</div><div class="ctip">${step+1} / ${items.length} · 눌러서 계속</div>`;
      if(tt>=2){sfx('win');m.classList.remove('flash');void m.offsetWidth;m.classList.add('flash');banner(tt===3?'전설 등급!':'영웅 등급!')}else sfx('place');
    }else{
      done=true;
      stage.innerHTML=`<div class="ribbon">획득 보상</div><div class="gotgrid">${Object.entries(res.got).sort((a,b)=>tierOf(b[0])-tierOf(a[0])).map(([id,c],i)=>`<div class="got" style="animation-delay:${i*.08}s"><div class="art t${tierOf(id)}">${portrait(id)}</div><div class="x">x${c}</div>${res.found.includes(id)?'<div class="newb">NEW</div>':''}<div class="n" style="color:${RAR[tierOf(id)].c}">${V(id).name}</div></div>`).join('')}</div>
      <div class="rw2">${ico('coin','mi')} <b>${res.gold}</b> 골드${res.gems?` &nbsp; ${ico('gem','mi')} <b>${res.gems}</b> 보석`:''}</div><button class="btn" data-done>확인</button>`;
      stage.querySelector('[data-done]').onclick=e=>{e.stopPropagation();sfx('tick');m.remove();onDone&&onDone()};
    }
    busy=false;
  };
  m.onclick=()=>next();
}
function battleStars(){const r=st.cmd.p.hp/st.cmd.p.max;return r>.66?3:r>.33?2:1}
function countUp(el,to,ms){const t0=performance.now();const f=now=>{const k=Math.min(1,(now-t0)/ms);el.textContent=(to<0?'':'+')+Math.round(to*k);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
/* --- 모험 지도 --- */
const MAP_NODES=[[110,452],[322,402],[560,372],[742,288],[172,250],[690,98],[112,130],[322,84],[534,78],[612,172],[862,190],[868,74]];
function showStages(){
  screen='stages';
  let path='';for(let i=0;i<MAP_NODES.length-1;i++){const [x1,y1]=MAP_NODES[i],[x2,y2]=MAP_NODES[i+1];path+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${i<save.cleared?'done':''}"/>`}
  app.innerHTML=`<div class="screen mapscr"><svg class="mpath" viewBox="0 0 960 540">${path}</svg>
  ${STAGES.map((s,i)=>{const [x,y]=MAP_NODES[i];const lock=i>save.cleared,done=i<save.cleared,cur=i===save.cleared;
    return `<button class="mnode ${lock?'lock':''} ${done?'done':''} ${cur?'cur':''}" data-i="${i}" style="left:${x}px;top:${y}px"><div class="mp">${cmdPortrait(s.cmd)}</div><span class="mn">${i+1}</span>${done?'<span class="mck">✓</span>':''}${cur?'<span class="mflag">도전!</span>':''}</button>`}).join('')}
  <div class="topbar"><button class="back" id="bk">← 로비</button><span class="h2">모험 지도</span>${resBar()}</div>
  <div class="mapinfo">${ico('crate','mi')} 보급 창고 분당 ${idleRate().toFixed(1)}골드 · 스테이지 첫 클리어마다 +0.8</div></div>`;
  bind('#bk',showLobby);
  app.querySelectorAll('.mnode').forEach(b=>b.onclick=()=>{sfx('tick');const i=+b.dataset.i;if(i>save.cleared)return toast('이전 스테이지를 먼저 깨야 해요');stageInfo(i)});
}
function stageInfo(i){
  const S=STAGES[i];const done=i<save.cleared;const t=S.t||0;
  const facs={};S.deck.forEach(b=>facs[HEROES[b].fac]=(facs[HEROES[b].fac]||0)+1);const mf=Object.entries(facs).sort((a,b)=>b[1]-a[1])[0][0];
  const m=modal(`<div class="ribbon">스테이지 ${i+1}</div><div class="dwrap" style="align-items:center"><div class="sart">${cmdPortrait(S.cmd)}</div><div class="dinfo"><div class="dname">${S.n}</div>
  <div style="font-size:13px">지휘관 체력 ${S.hp} · 적 <span style="color:${RAR[t].c}">${RAR[t].n}</span> Lv${S.lv}</div>
  <div style="font-size:13px">주력 진영 ${facIcon(mf,'ci')} <span style="color:${FAC[mf].c}">${FAC[mf].n}</span></div>
  <div class="sdeck">${[...new Set(S.deck)].map(b=>`<div class="sd t${toVid(b,t).split('_')[1]}">${portrait(toVid(b,t))}</div>`).join('')}</div>
  <div style="font-size:12px;color:#ffd667">${done?'클리어 · 승리 골드 '+(30+i*12):'첫 승리: 은 상자 · 보급 창고 +0.8/분 · 골드 '+(30+i*12)}</div></div></div>
  <div class="btns"><button class="btn" id="sGo">${ico('battle','mi')} 도전</button><button class="btn sub" data-close>닫기</button></div>`);
  m.querySelector('.box').classList.add('wide');
  m.querySelector('#sGo').onclick=()=>{sfx('tick');m.remove();startStage(i)};
}
/* --- 턴 배너 --- */
function turnBanner(txt,cls){const b=document.createElement('div');b.className='tbanner '+(cls||'');b.innerHTML=`<span>${txt}</span>`;app.appendChild(b);setTimeout(()=>b.remove(),1100/SPEED)}
/* --- 튜토리얼 --- */
function tutTip(key,html){if(!save.tut||save.tut[key])return;let t=document.getElementById('tut');if(!t){t=document.createElement('div');t.id='tut';app.appendChild(t)}t.innerHTML=`<div class="tutbox">${html}<button class="btn sm" id="tutOk">알겠어요</button></div>`;t.querySelector('#tutOk').onclick=()=>{save.tut[key]=1;persist();t.remove()}}
function tutClear(){const t=document.getElementById('tut');if(t)t.remove()}
/* --- 배경음악 (자체 작곡, WebAudio 합성) --- */
const BGM={on:false,timer:null,step:0,mode:'lobby',gain:null};
const BGM_SONGS={
  lobby:{bpm:92,chords:[[48,55,64],[45,52,60],[41,48,57],[43,50,59]],mel:[67,69,72,69,67,64,62,64,65,64,62,60,62,64,67,64]},
  battle:{bpm:128,chords:[[45,52,60],[41,48,57],[43,50,59],[40,47,55]],mel:[69,72,76,74,72,69,71,72,74,72,71,67,69,71,72,76]}
};
function mtof(n){return 440*Math.pow(2,(n-69)/12)}
function bgmNote(f,t,d,type,vol){const o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(BGM.gain);o.start(t);o.stop(t+d+.05)}
function bgmTick(){
  if(!BGM.on||!actx)return;const S=BGM_SONGS[BGM.mode];const beat=60/S.bpm/2;const t=actx.currentTime+.05;const i=BGM.step++;
  const ch=S.chords[Math.floor(i/8)%S.chords.length];
  if(i%8===0)ch.forEach(n=>bgmNote(mtof(n),t,beat*7.5,'sine',.035));
  if(i%2===0)bgmNote(mtof(ch[0]-12),t,beat*1.6,'triangle',.06);
  if(i%2===1||BGM.mode==='battle')bgmNote(mtof(S.mel[i%S.mel.length]),t,beat*1.2,'square',.012);
  if(BGM.mode==='battle'&&i%4===0)bgmNote(90,t,.12,'sine',.08);
  BGM.timer=setTimeout(bgmTick,beat*1000);
}
function bgmStart(mode){
  if(save.mute)return;try{if(!actx)actx=new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume()}catch(e){return}
  if(!BGM.gain){BGM.gain=actx.createGain();BGM.gain.gain.value=.8;BGM.gain.connect(actx.destination)}
  if(BGM.on&&BGM.mode===mode)return;
  clearTimeout(BGM.timer);BGM.mode=mode;BGM.step=0;BGM.on=true;bgmTick();
}
function bgmStop(){BGM.on=false;clearTimeout(BGM.timer)}
function toggleMute(){save.mute=!save.mute;persist();if(save.mute)bgmStop();else bgmStart(screen==='battle'?'battle':'lobby');toast(save.mute?'소리 끔':'소리 켬')}
