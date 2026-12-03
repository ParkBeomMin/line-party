const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
const fnRange=(name,prefix)=>{const key='\n'+(prefix||'function ')+name+'(';const i=s.indexOf(key);if(i<0)throw new Error('fn miss '+name);const re=/\n(async function |function |const |let |\/\* ---|\/\* =====)/g;re.lastIndex=i+5;const m=re.exec(s);return [i,m.index]};
const removeFn=(n,p)=>{const [i,j]=fnRange(n,p);s=s.slice(0,i)+s.slice(j)};
removeFn('buildBattleDOM');removeFn('cmdPanelHTML');
rep('\nfunction unitEl(u){','\n'+fs.readFileSync('build/board2.js','utf8')+'\nfunction unitEl(u){');
// polygons follow cell state
rep("    cell.classList.toggle('target',side==='e'&&!!ui.targeting&&(!!u||((WARLORDS[st.wl]||{act:{}}).act.target==='lane'&&laneUnits(st,'e',l).length>0)));",
"    cell.classList.toggle('target',side==='e'&&!!ui.targeting&&(!!u||((WARLORDS[st.wl]||{act:{}}).act.target==='lane'&&laneUnits(st,'e',l).length>0)));\n    {const pg=document.getElementById(`pg-${side}-${r}-${l}`);if(pg){pg.classList.toggle('valid',cell.classList.contains('valid'));pg.classList.toggle('target',cell.classList.contains('target'));pg.classList.toggle('occ',!!u)}}");
// renderBattle: rebuild check, top bar, ctrl
rep("  if(!BD||!document.getElementById('gP'))buildBattleDOM();\n  BD.top.innerHTML=`<span>${st.round}/${MAX_ROUND} 라운드</span><span class=\"log\">${esc(ui.log)}</span><span><button class=\"speed\" id=\"bSpeed\">x${SPEED}</button><button class=\"speed\" id=\"bGive\">포기</button></span>`;",
"  if(!BD||!document.querySelector('.bsvg'))buildBattleDOM();\n  {const th=topBarHTML();if(BD.th!==th){BD.top.innerHTML=th;BD.th=th}}\n  {const sb=document.getElementById('bSpeed');if(sb)sb.textContent='x'+SPEED;const ab=document.getElementById('bAuto');if(ab){ab.textContent=ui.auto?'자동 ON':'자동';ab.classList.toggle('on',!!ui.auto)}}");
// bottom: tooltip + hand + pile + skill
rep("    BD.bot.innerHTML=`<div class=\"desc\">${descTxt}</div><div class=\"hand\">${handArea}</div><div class=\"pilec\" title=\"남은 덱\"><div class=\"pileb\"></div><div class=\"pileb\"></div><div class=\"pileb\"><b>${(ui.pile||[]).length}</b></div><small>덱</small></div>",
"    BD.bot.innerHTML=`${descTxt?`<div class=\"tip2\">${descTxt}</div>`:''}<div class=\"hand\">${handArea}</div><div class=\"pilec\" title=\"남은 덱\"><div class=\"pileb\"></div><div class=\"pileb\"></div><div class=\"pileb\"><b>${(ui.pile||[]).length}</b></div><small>덱</small></div>");
// default desc only when relevant (no idle text)
rep(":ui.info||(ui.phase==='choose'?'카드를 고르고 내 쪽 빈 자리에 놓으세요.<br><span style=\"opacity:.7\">영웅을 누르면 정보가 보여요.</span>':ui.phase==='spin'?'소환 중...':''));",":ui.info||'');");
// speed/auto/give binds
rep("  bind('#bSpeed',()=>{SPEED=SPEED>=3?1:SPEED+1;save.speed=SPEED;persist();renderBattle()});","  bind('#bSpeed',()=>{SPEED=SPEED>=3?1:SPEED+1;save.speed=SPEED;persist();renderBattle()});\n  bind('#bAuto',()=>{ui.auto=!ui.auto;save.autoOn=ui.auto;persist();renderBattle();if(ui.auto)autoPlay()});");
// auto play hook
rep("    ui.phase='choose';renderBattle();\n","    ui.phase='choose';renderBattle();if(ui.auto)autoPlay();\n");
rep("function topBarHTML(){","function autoPlay(){setTimeout(()=>{if(!ui.auto||ui.phase!=='choose'||!ui.resolve)return;const p=aiChoose(st,'p',ui.hand,1);if(p)ui.resolve({type:'place',hi:p.hi,r:p.r,l:p.l});else ui.resolve({type:'pass'})},450/SPEED)}\nfunction topBarHTML(){");
rep("  ui={hand:[],sel:-1,phase:'wait',","  ui={auto:!!save.autoOn,hand:[],sel:-1,phase:'wait',");
// info tap clears after a while
// rig size fix
rep("const r=img.getBoundingClientRect();const sc=scaleS();const w=Math.round(r.width/sc),h=Math.round(r.height/sc);","const r=img.getBoundingClientRect();const sc=scaleS();const w=img.offsetWidth||Math.round(r.width/sc),h=img.offsetHeight||Math.round(r.height/sc);");
// remove old per-lane scale rules
s=s.replace(/\.battle\.field \.cell\[data-l="[012]"\] \.unit \.ubody\{transform:scale\([.0-9]+\);transform-origin:50% 100%\}\n/g,'');
rep("const VERSION='v2.2 베타';","const VERSION='v2.3 베타';");
rep('</style>',`
/* v2.3 원근 보드 */
.b2{background:url(assets/bg_field2.webp?v=16) center 30%/cover!important}
.b2:before{background:linear-gradient(#0006 0%,#0000 14%,#0000 70%,#0a0814aa 86%,#0a0814ee 100%)!important}
.b2 .bsvg{position:absolute;inset:0;width:100%;height:100%;z-index:1}
.b2 .gp{fill:#ffffff08;stroke:#ffffffa8;stroke-width:1.6;cursor:pointer;transition:fill .15s}
.b2 .gp.e{fill:#ff6b6b08;stroke:#ffe0d8a8}
.b2 .gp.occ{fill:#00000014}
.b2 .gp.valid{fill:#ffd66766;stroke:#ffd667;stroke-width:3;animation:gpv 1s ease-in-out infinite}
@keyframes gpv{50%{fill:#ffd667a8}}
.b2 .gp.target{fill:#ff4b4b55;stroke:#ff6b6b;stroke-width:3}
.b2 .midl{stroke:#ffd667;stroke-width:2.5;stroke-dasharray:6 5;opacity:.7}
.b2 .cell{position:absolute!important;background:none!important;border:0!important;box-shadow:none!important;pointer-events:none;overflow:visible}
.b2 .cell .tile{display:none!important}
.b2 .unit{position:absolute;inset:0;scale:var(--sc);transform-origin:50% 82%}
.b2 .unit .ubody{width:104px!important;height:96px!important;margin-left:-52px!important;bottom:16%!important}
.b2 .unit .shadow{bottom:calc(16% - 5px)!important;left:26%;right:26%;height:11px}
.b2 .unit .stat{top:auto!important;bottom:calc(16% + 96px)!important;left:50%!important;right:auto!important;transform:translateX(-50%);gap:3px;justify-content:center}
.b2 .unit .stat .a,.b2 .unit .stat .h{min-width:24px;height:20px;line-height:17px;font-size:13px}
.b2 .unit .stat .a:before{content:"⚔";font-size:9px;margin-right:1px}
.b2 .unit .stat .h:before{content:"♥";font-size:9px;margin-right:1px}
.b2 .unit .mid{height:14px}
.b2 .unit .ic{bottom:calc(16% - 18px)!important;right:auto!important;left:50%;transform:translateX(-50%);flex-direction:row!important}
.b2 .cmdx{position:absolute;bottom:126px;width:140px;display:flex;flex-direction:column;align-items:center;z-index:7}
.b2 .cmdx.p{left:6px}.b2 .cmdx.e{right:6px}
.b2 .cmdx .cbody{width:140px;height:200px;margin:0}
.b2 .cmdx.e .cbody img{transform:scaleX(-1);animation:cidleE 2.2s ease-in-out infinite}
.b2 .cmdx.shake .cbody img{filter:brightness(2.5) saturate(0)}
.b2 .chp{font-size:30px;color:#fff;text-shadow:0 2px 0 #7a0a1a,0 0 8px #000;display:flex;align-items:baseline;gap:2px;margin-bottom:-6px;z-index:2;position:relative}
.b2 .chp .hrt{color:#ff3b4b;font-size:26px;text-shadow:0 2px 0 #5a0010}
.b2 .chp small{font-size:12px;opacity:.75}
.b2 .chp.low{animation:lowhp .8s ease-in-out infinite}
@keyframes lowhp{50%{transform:scale(1.12);color:#ffd0d0}}
.b2 .cmdx .syn{margin-top:-6px;background:#000a;border-radius:10px;padding:2px 4px}
.b2 .btop2{position:absolute;top:0;left:0;right:0;height:52px;display:flex;align-items:flex-start;justify-content:space-between;z-index:8;background:linear-gradient(#0b0918e6,#0b091800)}
.b2 .tname{display:flex;align-items:center;gap:6px;padding:8px 14px;font-size:16px}
.b2 .tname small{font-size:11px;opacity:.8}
.b2 .tname.e{flex-direction:row-reverse;text-align:right}
.b2 .tname.e b{color:#ffc9c0}
.b2 .tturn{position:absolute;left:50%;top:0;transform:translateX(-50%);min-width:150px;text-align:center;background:linear-gradient(#2b2350,#16122a);border:2px solid #ffd66788;border-top:0;border-radius:0 0 18px 18px;padding:2px 18px 4px;clip-path:polygon(0 0,100% 0,92% 100%,8% 100%)}
.b2 .tt{font-size:26px;color:#ffd667;text-shadow:0 2px 0 #5a2a00;line-height:1.1}
.b2 .tt small{font-size:12px;opacity:.7}
.b2 .ts{font-size:11px}.b2 .ts.me{color:#9fd8ff}.b2 .ts.en{color:#ff9a8a}
.b2 .bctrl{position:absolute;right:8px;top:56px;display:flex;flex-direction:column;gap:5px;z-index:9}
.b2 .bctrl .speed{min-width:58px;padding:5px 8px;font-size:12px;background:#000a;border:1.5px solid #ffffff40}
.b2 .bctrl .speed.on{background:#23a650;border-color:#7dffa1}
.b2 .bbot2{position:absolute;left:0;right:0;bottom:0;height:130px;z-index:9;pointer-events:none}
.b2 .bbot2>*{pointer-events:auto}
.b2 .bbot2 .hand{position:absolute;left:12px;bottom:8px;display:flex;gap:8px;align-items:flex-end;height:auto}
.b2 .bbot2 .card{width:104px!important;height:126px!important}
.b2 .bbot2 .card .stat{top:3px!important;bottom:auto!important}
.b2 .bbot2 .card .nm{bottom:4px!important}
.b2 .bbot2 .card .st{top:auto!important;bottom:22px;left:0;right:0;text-align:center}
.b2 .bbot2 .card .fe{top:auto!important;bottom:22px;right:4px}
.b2 .bbot2 .pilec{position:absolute;left:350px;bottom:22px}
.b2 .bbot2 .bside{position:absolute;right:12px;bottom:10px;display:flex;flex-direction:column;align-items:flex-end;gap:6px;width:auto;height:auto}
.b2 .bbot2 .skillbtn{width:96px;height:96px}
.b2 .tip2{position:absolute;left:12px;bottom:140px;max-width:340px;background:linear-gradient(#2b2350f2,#16122af2);border:2px solid #ffd66788;border-radius:12px;padding:7px 10px;font-size:12px;line-height:1.45;box-shadow:0 6px 16px #000a}
.b2 .lanecol{display:none}
.b2 .cmdx.e .cbody .rigc{transform:scaleX(-1)}
</style>`);
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
