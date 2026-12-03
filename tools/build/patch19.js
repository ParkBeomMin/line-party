const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
// mute check in old sfx
rep("function sfx(type){\n  try{","function sfx(type){\n  if(save&&save.mute)return;\n  if(SFX2[type]){sfx2(type);return}\n  try{");
// new synth library
rep("function sfx(type){","/* --- 합성 효과음 (자체 제작) --- */\nlet NOISE=null;\nfunction noiseBuf(){if(NOISE)return NOISE;const n=actx.sampleRate*0.6;const b=actx.createBuffer(1,n,actx.sampleRate);const d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return NOISE=b}\nfunction tone(f,t,d,type,vol,f2){const o=actx.createOscillator(),g=actx.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(actx.destination);o.start(t);o.stop(t+d+.03)}\nfunction nz(t,d,vol,ftype,f1,f2,q){const src=actx.createBufferSource();src.buffer=noiseBuf();const fl=actx.createBiquadFilter();fl.type=ftype||'bandpass';fl.frequency.setValueAtTime(f1,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+d);fl.Q.value=q||1;const g=actx.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);src.connect(fl);fl.connect(g);g.connect(actx.destination);src.start(t);src.stop(t+d+.03)}\nconst SFX2={\n  slash:t=>{nz(t,.16,.35,'bandpass',3200,900,2);tone(220,t,.12,'sawtooth',.08,90)},\n  thunk:t=>{nz(t,.08,.25,'lowpass',900,300);tone(160,t,.08,'triangle',.12,70)},\n  arrow:t=>{nz(t,.18,.18,'highpass',2500,6000,1)},\n  fire:t=>{nz(t,.45,.35,'lowpass',1600,250);tone(110,t,.35,'sawtooth',.06,60)},\n  ice:t=>{[1800,2400,3100].forEach((f,i)=>tone(f,t+i*.035,.25,'sine',.06));nz(t,.2,.12,'highpass',5000,8000)},\n  bolt:t=>{for(let i=0;i<5;i++)tone(400+Math.random()*1600,t+i*.025,.06,'square',.05);nz(t,.25,.2,'bandpass',4000,1500,3)},\n  poison:t=>{[300,380,260].forEach((f,i)=>tone(f,t+i*.06,.09,'sine',.09,f*1.6))},\n  magic:t=>{tone(500,t,.3,'sine',.08,1400);tone(750,t+.05,.3,'triangle',.05,2000)},\n  heal:t=>{[660,880,1100].forEach((f,i)=>tone(f,t+i*.07,.3,'sine',.07))},\n  shield:t=>{tone(1500,t,.18,'triangle',.1,1300);tone(2300,t,.12,'sine',.05)},\n  boom:t=>{nz(t,.6,.6,'lowpass',800,60);tone(70,t,.5,'sine',.3,30)},\n  death:t=>{tone(420,t,.4,'triangle',.1,110)},\n  land:t=>{nz(t,.12,.25,'lowpass',500,120);tone(120,t,.1,'sine',.12,60)},\n  fanfare:t=>{[523,659,784,1047].forEach((f,i)=>{tone(f,t+i*.09,.35,'square',.05);tone(f/2,t+i*.09,.35,'triangle',.06)});tone(1047,t+.38,.6,'triangle',.08)},\n  evolve:t=>{[392,494,587,784,988].forEach((f,i)=>tone(f,t+i*.07,.3,'triangle',.07))},\n  levelup:t=>{[523,784,1047].forEach((f,i)=>tone(f,t+i*.1,.4,'square',.05))},\n  whoosh:t=>{nz(t,.35,.25,'bandpass',600,3000,1.5)},\n  rage:t=>{tone(140,t,.25,'sawtooth',.1,220);nz(t,.2,.15,'lowpass',700,300)}\n};\nfunction sfx2(name){try{if(!actx)actx=new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime+.01;SFX2[name](t)}catch(e){}}\nfunction sfx(type){");
// attack sounds
rep("    if(tgt)slashFx(tgt,e.side);","    if(tgt){slashFx(tgt,e.side);sfx('slash')}");
rep("  sfx(kind==='fireball'?'cmd':'tick');","  sfx({fireball:'fire',ice:'ice',spark:'bolt',orb:'magic',dart:'poison',arrow:'arrow'}[kind]||'arrow');");
rep("    if(tgt)burstFx(tgt,PROJ[v.base]);","    if(tgt){burstFx(tgt,PROJ[v.base]);if((PROJ[v.base]||'arrow')==='arrow')sfx('thunk')}");
// efx sounds
rep("function efx(el,k){","function efx(el,k){const snd={poison:'poison',ice:'ice',spike:'thunk',shield:'shield',curse:'magic',rage:'rage',dash:'whoosh',boom:'boom',exec:'slash',inferno:'fire',bolt:'bolt'}[k];if(snd)sfx(snd);");
// death/land
rep("function dieFx(el){","function dieFx(el){sfx('death');");
rep("function spawnFx(el,cell){","function spawnFx(el,cell){sfx('land');");
// heal anim
rep("async function animHeal(e){","async function animHeal(e){sfx('heal');");
// chest legendary & evolve & level up
rep("if(tt>=2){sfx('win');m.classList.remove('flash')","if(tt>=2){sfx(tt===3?'fanfare':'evolve');m.classList.remove('flash')");
rep("function evolveFx(from,to,n){","function evolveFx(from,to,n){sfx('evolve');");
rep("if(wup)setTimeout(()=>{banner(WL().n+' Lv'+wlLv()+'!');sfx('win')},900);","if(wup)setTimeout(()=>{banner(WL().n+' Lv'+wlLv()+'!');sfx('levelup')},900);");
// cut-in function
rep("function efx(el,k){","function cutIn(opts){return new Promise(res=>{const d=document.createElement('div');d.className='cutin '+(opts.side==='e'?'en':'me')+' '+(opts.kind||'');d.innerHTML=`<div class=\"cband\"></div><div class=\"cimg\"><img src=\"assets/${opts.img}.webp?v=${ASSET_V}\"></div><div class=\"ctext\"><div class=\"ctag\">${opts.tag}</div><div class=\"cname\">${opts.name}</div><div class=\"cdesc\">${opts.desc||''}</div></div>`;app.appendChild(d);sfx(opts.snd||'fanfare');setTimeout(()=>{d.classList.add('out')},(opts.ms||1100)/SPEED);setTimeout(()=>{d.remove();res()},((opts.ms||1100)+280)/SPEED)})}\nfunction efx(el,k){");
// player legendary placement cut-in
rep("const res=place(st,'p',card,act.r,act.l);","if(V(card.key).tier===3&&!st.board.p[act.r][act.l]){const v=V(card.key);await cutIn({side:'p',img:artOf(card.key),tag:'전설 등장',name:v.name,desc:v.exd||v.desc})}\n      const res=place(st,'p',card,act.r,act.l);");
rep("const res=place(st,'e',card,pick.r,pick.l);","if(V(card.key).tier===3&&!st.board.e[pick.r][pick.l]){const v=V(card.key);await cutIn({side:'e',img:artOf(card.key),tag:'적 전설 등장',name:v.name,desc:v.exd||v.desc})}\n      const res=place(st,'e',card,pick.r,pick.l);");
// warlord skill cut-in (short)
rep("function useWarlordSkill(target){\n  const W=WARLORDS[st.wl]||WARLORDS.asten;const fx=[];","async function useWarlordSkill(target){\n  const W=WARLORDS[st.wl]||WARLORDS.asten;const fx=[];\n  ui.targeting=false;await cutIn({side:'p',img:'k_'+W.art,tag:'지휘관 스킬',name:W.act.n,desc:W.act.d,kind:'wl',ms:800,snd:'whoosh'});");
rep("const VERSION='v1.8 베타';","const VERSION='v1.9 베타';");
rep('</style>',`
/* v1.9 컷인 */
.cutin{position:absolute;inset:0;z-index:70;pointer-events:none;overflow:hidden}
.cutin .cband{position:absolute;left:-10%;right:-10%;top:30%;height:200px;transform:skewY(-6deg);background:linear-gradient(90deg,#0000,#2a1a4ef0 15%,#3a2a6af5 50%,#2a1a4ef0 85%,#0000);border-top:4px solid #ffd667;border-bottom:4px solid #ffd667;box-shadow:0 0 40px #ffd66788;animation:cbin .3s ease-out both}
.cutin.en .cband{border-color:#ff6b6b;box-shadow:0 0 40px #ff6b6b88;background:linear-gradient(90deg,#0000,#4a1a2af0 15%,#6a2a3af5 50%,#4a1a2af0 85%,#0000)}
@keyframes cbin{0%{transform:skewY(-6deg) scaleY(0)}100%{transform:skewY(-6deg) scaleY(1)}}
.cutin .cimg{position:absolute;top:18%;width:300px;height:300px;animation:cimg .45s cubic-bezier(.2,1.4,.4,1) both}
.cutin.me .cimg{left:12%}.cutin.en .cimg{right:12%}
.cutin.wl .cimg{top:12%;height:340px}
.cutin .cimg img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 18px #ffd667) drop-shadow(0 6px 10px #000)}
.cutin.en .cimg img{filter:drop-shadow(0 0 18px #ff6b6b) drop-shadow(0 6px 10px #000)}
@keyframes cimg{0%{transform:translateX(-160px) scale(.8);opacity:0}100%{transform:none;opacity:1}}
.cutin.en .cimg{animation-name:cimgR}
@keyframes cimgR{0%{transform:translateX(160px) scale(.8);opacity:0}100%{transform:none;opacity:1}}
.cutin .ctext{position:absolute;top:37%;display:flex;flex-direction:column;gap:2px;animation:ctx .4s .12s ease-out both}
.cutin.me .ctext{left:46%}.cutin.en .ctext{right:46%;text-align:right}
@keyframes ctx{0%{opacity:0;transform:translateY(12px)}100%{opacity:1;transform:none}}
.cutin .ctag{font-size:16px;color:#ffd667;letter-spacing:3px;text-shadow:0 2px 0 #000}
.cutin.en .ctag{color:#ff9a8a}
.cutin .cname{font-size:44px;color:#fff;text-shadow:0 3px 0 #5a2a00,0 0 18px #ffb84d}
.cutin .cdesc{font-size:15px;color:#ffe9a8;max-width:380px;text-shadow:0 2px 2px #000}
.cutin.out{animation:cout .28s ease-in forwards}
@keyframes cout{to{opacity:0;transform:translateX(40px)}}
</style>`);
fs.writeFileSync('index.html',s);new Function(s.split('<script>')[1].split('</script>')[0]);console.log('ok');
