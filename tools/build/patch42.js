const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep1=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw new Error('count '+n+': '+a.slice(0,90));s=s.replace(a,b)};
// 1) full-width: app width follows screen ratio (960~1280), board stays centered
rep1("function fit(){const s=Math.min(innerWidth/960,innerHeight/540);app.style.transform=`scale(${s})`;app.dataset.s=s}",
"function fit(){const W=Math.round(Math.min(1280,Math.max(960,540*innerWidth/Math.max(1,innerHeight))));app.style.width=W+'px';app.style.setProperty('--bx',((W-960)/2)+'px');const s=Math.min(innerWidth/W,innerHeight/540);app.style.transform=`scale(${s})`;app.dataset.s=s}");
const css=`
/* v3.8 wide screens */
.b2 .bsvg{left:var(--bx,0px)!important;width:960px!important}
.b2 .cell{margin-left:var(--bx,0px)}
.b2 .cmdx.p{margin-left:calc(var(--bx,0px)*.5)}.b2 .cmdx.e{margin-right:calc(var(--bx,0px)*.5)}
.mapscr .mnode{margin-left:calc(var(--bx,0px) - 29px)}
/* v3.8 chest text */
.chestrow .chests2{height:78px!important}
.chestrow .slot{height:78px!important;gap:0!important;line-height:1.2;justify-content:center}
.chestrow .slot .cico{width:44px!important;height:30px!important;flex:none}
/* v3.8 power */
.hc2pw{position:absolute;left:50%;transform:translateX(-50%);bottom:47px;z-index:2;background:#000b;border:1px solid #ffd66788;color:#ffd667;font-size:11.5px;font-weight:900;border-radius:8px;padding:0 6px;white-space:nowrap;line-height:17px}
.hs2pw{display:block;text-align:center;color:#ffd667;font-weight:900;font-size:13px;margin-bottom:4px;white-space:nowrap}
.hs2pw small{display:block;font-size:10.5px;opacity:.7;color:#fff;font-weight:700}
/* v3.8 drag */
.b2 .hand .card{touch-action:none}
.dragghost{position:absolute!important;z-index:300;pointer-events:none;transform:translate(-50%,-70%) scale(1.08)!important;opacity:.92;filter:drop-shadow(0 8px 10px #000a);margin:0!important}
.b2 .gp.dhov{fill:#7dffa1aa!important;stroke:#fff!important;stroke-width:3!important}
</style>`;
const ci=s.indexOf('</style>');s=s.slice(0,ci)+css+s.slice(ci+8);
// 2) result stars only in adventure stages
rep1("${win?`<div class=\"rstars\">","${win&&cfg.mode==='stage'?`<div class=\"rstars\">");
// 3) hero power
rep1("function isAwake(id,lv,rb){","function heroPower(id,o){o=o||save.owned[id]||{lv:1};const v=V(id),b=baseStats(id,o.lv||1,1,o.rb|0,o.sb|0);return Math.round(b.a*10+b.h*5+(v.sv||0)*8+v.tier*20+(v.cls==='support'?25:v.cls==='building'?15:0)+(isAwake(id,o.lv,o.rb)?20:0))}\nfunction deckPower(){return (save.deck||[]).reduce((n,id)=>n+(save.owned[id]?heroPower(id):0),0)}\nfunction isAwake(id,lv,rb){");
rep1("<span class=\"hc2lv\">${o.lv}</span>","<span class=\"hc2lv\">${o.lv}</span><span class=\"hc2pw\">⚔ ${heroPower(id,o)}</span>");
rep1("<div class=\"hs2side\"><div class=\"hs2syn\">","<div class=\"hs2side\"><div class=\"hs2pw\">⚔ ${deckPower()}<small>파티 전투력</small></div><div class=\"hs2syn\">");
// 4) drag and drop from hand
rep1("BD.bot.querySelectorAll('.card').forEach(c=>c.onclick=()=>{if(ui.phase!=='choose')return;","BD.bot.querySelectorAll('.card').forEach(c=>c.onpointerdown=e=>cardDrag(e,c));\n    BD.bot.querySelectorAll('.card').forEach(c=>c.onclick=()=>{if(c._noClick||ui.phase!=='choose')return;");
rep1("function cmdPanelHTML(side){",`function cardDrag(e,c){
  if(ui.phase!=='choose'||ui.reels||(e.button!=null&&e.button>0))return;const i=+c.dataset.hi;const card=ui.hand[i];if(!card)return;
  const sx=e.clientX,sy=e.clientY,valid=validCells(st,'p',card);let ghost=null,moved=false,hov=null;
  const mv=ev=>{if(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)<10)return;
    const s2=scaleS(),a=app.getBoundingClientRect();
    if(!moved){moved=true;ui.targeting=false;const w=c.offsetWidth,h=c.offsetHeight;ghost=c.cloneNode(true);ghost.classList.add('dragghost');ghost.style.width=w+'px';ghost.style.height=h+'px';if(ui.sel!==i){ui.sel=i;renderBattle()}app.appendChild(ghost);sfx('tick')}
    ghost.style.left=((ev.clientX-a.left)/s2)+'px';ghost.style.top=((ev.clientY-a.top)/s2)+'px';
    const el=document.elementFromPoint(ev.clientX,ev.clientY);const g=el&&el.closest?el.closest('polygon.gp'):null;let nh=null;
    if(g&&g.dataset.side==='p'&&valid.some(v=>v[0]===+g.dataset.r&&v[1]===+g.dataset.l))nh=g;
    if(hov!==nh){if(hov)hov.classList.remove('dhov');if(nh)nh.classList.add('dhov');hov=nh}};
  const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
    if(ghost)ghost.remove();if(hov)hov.classList.remove('dhov');
    if(moved){c._noClick=true;setTimeout(()=>{c._noClick=false},60);
      if(hov&&ui.phase==='choose'&&ui.resolve){ui.resolve({type:'place',hi:i,r:+hov.dataset.r,l:+hov.dataset.l})}}};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);
}
function cmdPanelHTML(side){`);
// guide text
s=s.replace("'노란 칸에 놓기</b>근접은","'노란 칸에 놓기</b>카드를 끌어다 놓거나 눌러서 고른 뒤 칸을 눌러요. 근접은");
rep1("v3.7.2 베타","v3.8 베타");
const sc=[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);sc.forEach(c=>new Function(c));
fs.writeFileSync('index.html',s);console.log('ok');
