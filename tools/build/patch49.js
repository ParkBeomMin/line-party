const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,80));s=s.replace(a,b)};
R("const VERSION='v3.13 베타';","const VERSION='v3.14 베타';");
R("  boss:{n:'보스 상자',sec:0,cards:30,gold:[150,200],gems:[2,4],c1:'#7a1a3a',c2:'#ff5a8a',band:'#3a0a1a',minRar:2}\n};",
"  boss:{n:'보스 상자',sec:0,cards:30,gold:[150,200],gems:[2,4],c1:'#7a1a3a',c2:'#ff5a8a',band:'#3a0a1a',minRar:2},\n  epic:{n:'영웅 상자',sec:3*3600,cards:40,gold:[260,360],gems:[5,8],c1:'#5a2a9a',c2:'#c79bff',band:'#2a0a5a',minRar:2,minN:2},\n  legend:{n:'전설 상자',sec:8*3600,cards:60,gold:[450,600],gems:[10,15],c1:'#c9500a',c2:'#ffcf5a',band:'#7a2a00',minRar:3}\n};\n// 아레나 승리 상자: 매번 확률로 종류를 뽑는다 (첫 2승은 나무 상자)\nconst WIN_CHEST=[['wood',55],['silver',30],['gold',11],['epic',3],['legend',1]];\nfunction rollWinChest(){if((save.stats.w|0)<2)return 'wood';let x=Math.random()*100;for(const [t,p] of WIN_CHEST){x-=p;if(x<0)return t}return 'wood'}\nconst CHEST_RANK={wood:0,silver:1,gold:2,boss:2,epic:3,legend:4};");
R("const CHEST_ODDS={wood:[70,25,4.5,.5],silver:[55,33,10,2],gold:[40,42,15,3],boss:[30,45,22,3]};","const CHEST_ODDS={wood:[70,25,4.5,.5],silver:[55,33,10,2],gold:[40,42,15,3],boss:[30,45,22,3],epic:[30,40,25,5],legend:[25,40,27,8]};");
R("  if(C.minRar){const id=pick(C.minRar);add(id,Math.max(1,Math.round(n*.15/(tierOf(id)+1))+1));}",
  "  if(C.minRar)for(let k=0;k<(C.minN||1);k++){const id=pick(C.minRar);add(id,Math.max(1,Math.round(n*.15/(tierOf(id)+1))+1));}");
// odds table: include new chests + win chest odds
R("${['wood','silver','gold','boss'].map(t=>`<div><span>${CHESTS[t].n}</span>","${['wood','silver','gold','boss','epic','legend'].map(t=>`<div><span>${CHESTS[t].n}</span>");
R("function showOdds(){const m=modal(`<div class=\"ribbon\">상자 확률</div>${oddsHTML()}",
  "function winChestHTML(){return `<div class=\"wodds\"><b>아레나 승리 상자</b>${WIN_CHEST.map(([t,p])=>`<span class=\"r${CHEST_RANK[t]}\">${CHESTS[t].n} ${p}%</span>`).join('')}</div>`}\nfunction showOdds(){const m=modal(`<div class=\"ribbon\">상자 확률</div>${winChestHTML()}${oddsHTML()}");
// arena win
R("gold=20*gm;chest=nextCycleChest();if(!addChest(chest)){chestFail=true;gold+=10}qp('arenaWin')}",
  "gold=20*gm;chest=rollWinChest();track('win_chest',{type:chest});if(!addChest(chest)){if(CHEST_RANK[chest]>=2){direct=chest;chest=null}else{chestFail=true;gold+=10}}qp('arenaWin')}");
R("if(chest&&!chestFail)extra+=`<div style=\"display:flex;align-items:center;justify-content:center;gap:8px\"><div style=\"width:70px;height:52px\">${chestSVG(chest)}</div><span>${CHESTS[chest].n} 획득! 로비 상자 칸에 들어갔어요</span></div>`;",
  "if(chest&&!chestFail)extra+=CHEST_RANK[chest]>=3?`<div class=\"chdrop r${CHEST_RANK[chest]}\"><div class=\"chglow\"></div><div class=\"chimg\">${chestSVG(chest)}</div><div><b>${CHESTS[chest].n}</b> 획득!<br><small>로비 상자 칸에 들어갔어요</small></div></div>`:`<div style=\"display:flex;align-items:center;justify-content:center;gap:8px\"><div style=\"width:70px;height:52px\">${chestSVG(chest)}</div><span>${CHESTS[chest].n} 획득! 로비 상자 칸에 들어갔어요</span></div>`;");
R("if(direct)extra+=`<div style=\"font-size:13px;color:#ffd667\">${CHESTS[direct].n} 보상! 확인을 누르면 바로 열려요</div>`;",
  "if(direct)extra+=cfg.mode==='arena'?`<div class=\"chdrop r${CHEST_RANK[direct]}\"><div class=\"chglow\"></div><div class=\"chimg\">${chestSVG(direct)}</div><div><b>${CHESTS[direct].n}</b> 획득!<br><small>상자 칸이 가득 차서 확인을 누르면 바로 열려요</small></div></div>`:`<div style=\"font-size:13px;color:#ffd667\">${CHESTS[direct].n} 보상! 확인을 누르면 바로 열려요</div>`;");
// fanfare for big chest after result shows
R("  const go=fn=>()=>{sfx('tick');m.remove();",
  "  const bigC=cfg.mode==='arena'&&Math.max(CHEST_RANK[chest]|0,CHEST_RANK[direct]|0)>=3;if(bigC)setTimeout(()=>{sfx('fanfare');if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}},650);\n  const go=fn=>()=>{sfx('tick');m.remove();");
// preload
R('["wood","silver","gold","boss"].forEach(k=>add(A("x_"+k)));','["wood","silver","gold","boss","epic","legend"].forEach(k=>add(A("x_"+k)));');
// event dot: only until seen today
R("${E?'<i class=\"dot pink\"></i>':''}","${E&&save.evSeen!==dayKey()?'<i class=\"dot pink\"></i>':''}");
R("function showEventInfo(){\n  const E=todayEvent();","function showEventInfo(){\n  const E=todayEvent();if(save.evSeen!==dayKey()){save.evSeen=dayKey();persist();const d=document.querySelector('#bEvent .dot');if(d)d.remove()}");
// CSS
const i=s.indexOf('</style>');
s=s.slice(0,i)+`
.chdrop{position:relative;display:flex;align-items:center;justify-content:center;gap:12px;margin:4px auto;padding:6px 16px;border-radius:14px;font-size:15px;animation:chdIn .55s cubic-bezier(.2,1.6,.4,1) both .35s}
.chdrop.r3{background:linear-gradient(90deg,#5a2a9a00,#5a2a9a88,#5a2a9a00);color:#e3c8ff}
.chdrop.r4{background:linear-gradient(90deg,#c9500a00,#c9500a99,#c9500a00);color:#ffe08a}
.chdrop b{font-size:18px}.chdrop small{font-size:12px;opacity:.8;color:#fff}
.chdrop .chimg{width:92px;height:76px;position:relative;z-index:1;animation:chdBob 1.4s ease-in-out infinite}
.chdrop .chimg .cico{width:100%;height:100%;max-width:none;max-height:none}
.chdrop .chglow{position:absolute;left:50%;top:50%;width:150px;height:150px;margin:-75px 0 0 -120px;border-radius:50%;pointer-events:none;animation:chdSpin 4s linear infinite;opacity:.8}
.chdrop.r3 .chglow{background:repeating-conic-gradient(#c79bff55 0 12deg,transparent 12deg 30deg);-webkit-mask:radial-gradient(circle,#000 30%,transparent 70%);mask:radial-gradient(circle,#000 30%,transparent 70%)}
.chdrop.r4 .chglow{background:repeating-conic-gradient(#ffd66777 0 12deg,transparent 12deg 30deg);-webkit-mask:radial-gradient(circle,#000 30%,transparent 70%);mask:radial-gradient(circle,#000 30%,transparent 70%)}
@keyframes chdIn{0%{transform:scale(.3);opacity:0}100%{transform:scale(1);opacity:1}}
@keyframes chdBob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-4px) rotate(2deg)}}
@keyframes chdSpin{to{transform:rotate(360deg)}}
.wodds{display:flex;flex-wrap:wrap;gap:6px 10px;justify-content:center;align-items:center;font-size:13px;margin:2px 0 8px}
.wodds b{width:100%;text-align:center;font-size:13.5px;color:#ffd667}
.wodds span{padding:2px 8px;border-radius:8px;background:#ffffff10}
.wodds .r3{color:#d6b4ff;background:#7a3ad033}.wodds .r4{color:#ffcf5a;background:#ff8a3a33}
`+s.slice(i);
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
