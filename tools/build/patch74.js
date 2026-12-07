// v3.34 (운영 매니저 지시서 2026-12-07): 로비 안내 말풍선을 위/왼쪽/오른쪽/아래 중 화면 안에 들어오고 주요 UI를 가리지 않는 자리에 둔다
const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(s.split(a).length!==2)throw new Error('miss/dup: '+a.slice(0,90));s=s.replace(a,b)};
R("const VERSION='v3.33 베타';","const VERSION='v3.34 베타';");
const i=s.indexOf("  const ar=app.getBoundingClientRect(),r=el.getBoundingClientRect(),sc=ar.width/app.offsetWidth||1;const d=document.createElement('div');d.className='lguide';");
const j=s.indexOf("\n}\nfunction showLobby(){",i);if(i<0||j<0)throw new Error('guide block');
const NEW=`  const ar=app.getBoundingClientRect(),r=el.getBoundingClientRect(),sc=ar.width/app.offsetWidth||1;const d=document.createElement('div');d.className='lguide';app.appendChild(d);el.classList.add('lgpulse');
  const hit=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  const sab=(parseFloat(getComputedStyle(app).getPropertyValue('--sab'))||0)*sc;
  const vb={left:Math.max(ar.left,0)+sab+4,top:Math.max(ar.top,0)+4,right:Math.min(ar.right,innerWidth)-sab-4,bottom:Math.min(ar.bottom,innerHeight)-4};
  const avoid=['.ltop .cur','.ltop .prof','#bFight','.lstrip'].map(q=>app.querySelector(q)).filter(e=>e&&e!==el&&!e.contains(el)).map(e=>e.getBoundingClientRect());
  const X=v=>(v-ar.left)/sc,Y=v=>(v-ar.top)/sc;
  const modes=[['up','👇',X(r.left+r.width/2),Y(r.top)],['left','👉',X(r.left)-6,Y(r.top+r.height/2)],['right','👈',X(r.right)+6,Y(r.top+r.height/2)],['down','👆',X(r.left+r.width/2),Y(r.bottom)]];
  const put=m=>{d.className='lguide g'+m[0];d.innerHTML=m[0]==='right'||m[0]==='down'?\`<div class="lgh">\${m[1]}</div><div class="gdbub">\${G.txt}</div>\`:\`<div class="gdbub">\${G.txt}</div><div class="lgh">\${m[1]}</div>\`;d.style.left=m[2]+'px';d.style.top=m[3]+'px';return d.getBoundingClientRect()};
  const fits=b=>b.left>=vb.left&&b.right<=vb.right&&b.top>=vb.top&&b.bottom<=vb.bottom;
  let best=null;for(const m of modes){const b=put(m);if(fits(b)&&!avoid.some(a=>hit(b,a))&&!hit(b,r)){best=m;break}if(!best&&fits(b))best=best||null}
  if(!best){best=modes.find(m=>fits(put(m)))||modes[0]}
  const b=put(best);let dx=0,dy=0;if(b.left<vb.left)dx=vb.left-b.left;else if(b.right>vb.right)dx=vb.right-b.right;if(b.top<vb.top)dy=vb.top-b.top;else if(b.bottom>vb.bottom)dy=vb.bottom-b.bottom;
  if(dx||dy){d.style.left=(parseFloat(d.style.left)+dx/sc)+'px';d.style.top=(parseFloat(d.style.top)+dy/sc)+'px'}`;
s=s.slice(0,i)+NEW+s.slice(j);
R("</style>\n</head>",`/* v3.34 말풍선 방향 */
.lguide.gup{transform:translate(-50%,-100%);flex-direction:column}
.lguide.gleft{transform:translate(-100%,-50%);flex-direction:row;gap:2px}
.lguide.gright{transform:translate(0,-50%);flex-direction:row;gap:2px}
.lguide.gdown{transform:translate(-50%,0);flex-direction:column}
.lguide.gleft .lgh,.lguide.gright .lgh{margin:0;animation:lgBobX .8s ease-in-out infinite}
.lguide.gright .lgh{animation-name:lgBobXr}
.lguide.gdown .lgh{margin:0 0 -2px;animation:lgBobUp .8s ease-in-out infinite}
@keyframes lgBobXr{50%{transform:translateX(-5px)}}
@keyframes lgBobUp{50%{transform:translateY(-4px)}}
</style>\n</head>`);
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
// 후속 수정은 patch74b.js
fs.writeFileSync('index.html',s);console.log('ok');
