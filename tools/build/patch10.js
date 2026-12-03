const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.split(a).join(b)};
const fnRange=(name,prefix)=>{const key='\n'+(prefix||'function ')+name+'(';const i=s.indexOf(key);if(i<0)throw new Error('fn miss '+name);const re=/\n(async function |function |const |let |\/\* =====|window\.)/g;re.lastIndex=i+5;const m=re.exec(s);return [i,m.index]};
const removeFn=(n,p)=>{const [i,j]=fnRange(n,p);s=s.slice(0,i)+s.slice(j)};
removeFn('openChestModal');removeFn('showStages');
rep('\nfunction synChips(side){','\n'+fs.readFileSync('build/feat10.js','utf8')+'\nfunction synChips(side){');
// result screen
rep("  const m=modal(`<h3 style=\"color:${win?'#ffd667':'#ff7b6b'}\">${win?'승리!':'패배'}</h3>\n  <div class=\"rw\">${st.timeout?'라운드 제한 · 체력 비율로 판정<br>':''}${parts.join(' &nbsp; ')}</div>${extra}",
"  const stars=win?battleStars():0;const trB=save.trophies-dT;\n  const m=modal(`${win?'<div class=\"rays on\"></div>':''}<div class=\"resban ${win?'win':'lose'}\">${win?'승리!':'패배'}</div>${win?`<div class=\"rstars\">${[1,2,3].map(k=>`<span class=\"${k<=stars?'on':''}\" style=\"animation-delay:${.25+k*.22}s\">★</span>`).join('')}</div>`:''}\n  <div style=\"font-size:12px;opacity:.75\">${st.timeout?'라운드 제한 · 체력 비율로 판정':win?`남은 지휘관 체력 ${st.cmd.p.hp}/${st.cmd.p.max}`:''}</div>\n  <div class=\"rrows\">${dT?`<div class=\"rrow\">${ico('trophy','qi')}<span>트로피</span><b class=\"cnt\" data-v=\"${dT}\">0</b></div>`:''}<div class=\"rrow\">${ico('coin','qi')}<span>골드</span><b class=\"cnt\" data-v=\"${gold}\">0</b></div>${gems?`<div class=\"rrow\">${ico('gem','qi')}<span>보석</span><b class=\"cnt\" data-v=\"${gems}\">0</b></div>`:''}</div>\n  ${cfg.mode==='arena'?(()=>{const li2=leagueIdx(save.trophies),L2=LEAGUES[li2],N2=LEAGUES[li2+1];const p0=N2?Math.max(0,(trB-L2.t)/(N2.t-L2.t)):1,p1=N2?(save.trophies-L2.t)/(N2.t-L2.t):1;return `<div class=\"rleague\"><span style=\"color:${L2.c}\">${L2.n} 리그</span><div class=\"bar\"><i class=\"tb\" style=\"width:${Math.min(100,p0*100)}%\" data-to=\"${Math.min(100,p1*100)}\"></i></div><span>${save.trophies}${N2?' / '+N2.t:''}</span></div>`})():''}${extra}");
rep("  const go=fn=>()=>{sfx('tick');m.remove();st=null;","  m.querySelector('.box').classList.add('resbox');\n  setTimeout(()=>{m.querySelectorAll('.cnt').forEach(e=>countUp(e,+e.dataset.v,700));const tb=m.querySelector('.tb');if(tb)tb.style.width=tb.dataset.to+'%'},350);\n  bgmStop();\n  const go=fn=>()=>{sfx('tick');m.remove();st=null;");
// turn banners + tutorial + bgm in battle
rep("const b0=c.mode==='daily'?'보스전 시작!':c.mode==='arena'?'아레나 전투!':'전투 시작!';banner(b0);await sleep(900);",
"const b0=c.mode==='daily'?'보스전 시작!':c.mode==='arena'?'아레나 전투!':'전투 시작!';banner(b0);bgmStart('battle');await sleep(900);");
rep("    ui.log='내 턴';await doFx(startTurnEffects(st,'p'));if(st.over)break;","    ui.log='내 턴';if(st.round===1||st.round%5===0)turnBanner(st.round+' 라운드','rnd');else turnBanner('내 턴','me');await sleep(350);await doFx(startTurnEffects(st,'p'));if(st.over)break;");
rep("    ui.phase='choose';renderBattle();\n    const act=await new Promise(r=>ui.resolve=r);",
"    ui.phase='choose';renderBattle();\n    tutTip('pick','<b>1. 카드 고르기</b><br>아래 카드 중 하나를 누르세요. 같은 카드가 2~3장 나오면 ★로 합쳐져서 더 강해요.');\n    const act=await new Promise(r=>ui.resolve=r);tutClear();");
rep("    ui.log='적 턴';renderBattle();await sleep(300);","    if(save.tut&&!save.tut.lane&&st.round===1)tutTip('lane','<b>2. 라인 막기</b><br>영웅은 자기 줄의 적만 공격해요. 그 줄에 적이 없으면 적 지휘관을 바로 때려요. 내 줄이 비어 있으면 나도 맞아요!');\n    ui.log='적 턴';turnBanner('적 턴','en');renderBattle();await sleep(500);");
rep("    st.round++;\n    if(st.round>MAX_ROUND){st.over=true;st.timeout=true;break}",
"    st.round++;\n    if(st.round===3)tutTip('syn','<b>3. 진영 시너지</b><br>같은 진영(성채·들숲·잿불)이 2기, 4기 모이면 보너스가 켜져요. 지휘관 아래 아이콘을 누르면 효과가 보여요.');\n    if(st.round>MAX_ROUND){st.over=true;st.timeout=true;break}");
// select-card tutorial step 2
rep("BD.bot.querySelectorAll('.card').forEach(c=>c.onclick=()=>{if(ui.phase!=='choose')return;ui.targeting=false;const i=+c.dataset.hi;ui.sel=ui.sel===i?-1:i;sfx('tick');renderBattle()});",
"BD.bot.querySelectorAll('.card').forEach(c=>c.onclick=()=>{if(ui.phase!=='choose')return;ui.targeting=false;const i=+c.dataset.hi;ui.sel=ui.sel===i?-1:i;sfx('tick');renderBattle();if(ui.sel>=0&&save.tut&&save.tut.pick!==2){save.tut.pick=1;tutTip('place','<b>노란 칸에 놓기</b><br>근접은 앞쪽 두 열, 원거리·마법은 뒤쪽 두 열에 놓을 수 있어요.')}});");
// tut init for new players; lobby bgm + mute button
rep("save=loadSave();persist();","save=loadSave();if(save.tut===undefined)save.tut=(save.stats.w+save.stats.l===0)?{}:null;persist();\naddEventListener('pointerdown',()=>{if(!BGM.on&&!save.mute)bgmStart(screen==='battle'?'battle':'lobby')},{once:true});");
rep("function showLobby(){\n  screen='lobby';ensureDaily();tickChests();","function showLobby(){\n  screen='lobby';ensureDaily();tickChests();if(BGM.on&&BGM.mode!=='lobby')bgmStart('lobby');");
rep('<div class="cur"><span class="cpill">${ico(\'coin\',\'ci2\')}<b>${save.gold}</b><button class="plus" data-shop>+</button></span>','<div class="cur"><button class="mute" id="bMute">${save.mute?\'🔇\':\'🔊\'}</button><span class="cpill">${ico(\'coin\',\'ci2\')}<b>${save.gold}</b><button class="plus" data-shop>+</button></span>');
rep("bind('#bQuest',showQuests);bind('#bEvent',showEventInfo);","bind('#bQuest',showQuests);bind('#bEvent',showEventInfo);bind('#bMute',()=>{toggleMute();showLobby()});");
rep("const VERSION='v0.9 베타';","const VERSION='v1.0 베타';");rep('const ASSET_V="9";','const ASSET_V="10";');
rep('"bg_lobby","i_battle"','"bg_lobby","bg_map","i_battle"');
// CSS
rep('</style>',`
/* v1.0 */
.rays{position:absolute;left:50%;top:45%;width:900px;height:900px;margin:-450px 0 0 -450px;background:repeating-conic-gradient(#fff3c833 0 10deg,#0000 10deg 20deg);border-radius:50%;opacity:0;transition:opacity .4s;pointer-events:none;animation:spin 14s linear infinite;-webkit-mask:radial-gradient(circle,#000 20%,#0000 65%);mask:radial-gradient(circle,#000 20%,#0000 65%)}
.rays.on{opacity:1}
@keyframes spin{to{transform:rotate(360deg)}}
.modal.copen{flex-direction:column;cursor:pointer;background:radial-gradient(circle at 50% 45%,#3a2a6acc,#000e 70%)}
.modal.copen.flash{animation:flashw .45s}
@keyframes flashw{0%{background-color:#fff}100%{background-color:#0000}}
.cstage{position:relative;display:flex;flex-direction:column;align-items:center;gap:10px;z-index:2;text-align:center}
.cbig .cico{width:230px;height:180px}
.shake2{animation:shk .5s ease-in-out infinite}
@keyframes shk{0%,100%{transform:rotate(0)}25%{transform:rotate(-6deg) scale(1.03)}75%{transform:rotate(6deg) scale(1.03)}}
.burst2{animation:bst .3s ease-out}
@keyframes bst{0%{transform:scale(1)}50%{transform:scale(1.35);filter:brightness(2.5)}100%{transform:scale(1)}}
.ctip{font-size:14px;opacity:.8;animation:blinkt 1.2s infinite}
@keyframes blinkt{50%{opacity:.35}}
.rcard{position:relative;width:200px;padding:10px;border-radius:18px;background:linear-gradient(#352a5e,#1d1736);border:4px solid var(--tc);box-shadow:0 0 30px var(--tc),0 10px 30px #000;animation:flip .5s ease-out}
@keyframes flip{0%{transform:perspective(600px) rotateY(90deg) scale(.6)}100%{transform:perspective(600px) rotateY(0) scale(1)}}
.rcard .rart{position:relative;height:200px;border-radius:12px;overflow:hidden}
.rcard .rart .pt{width:100%;height:100%}
.rcard .rname{font-size:22px;margin-top:6px}
.rcard .rtier{font-size:12px;opacity:.8}
.rcard .rx{position:absolute;top:-14px;right:-14px;background:#ffd667;color:#3a1a00;border:3px solid #5a2e00;border-radius:16px;padding:2px 10px;font-size:20px}
.rcard .rnew{position:absolute;top:-12px;left:-12px;background:#ff3b30;color:#fff;border:3px solid #fff;border-radius:12px;padding:1px 8px;font-size:15px;animation:pulse2 .8s infinite}
@keyframes pulse2{50%{transform:scale(1.12)}}
.rw2{font-size:16px}
.resbox{overflow:hidden}
.resbox .rays{top:60px;width:600px;height:600px;margin:-300px 0 0 -300px}
.resban{position:relative;align-self:center;margin-top:-48px;font-size:34px;padding:6px 50px;color:#fff;text-shadow:0 3px 0 #0008;clip-path:polygon(0 0,100% 0,93% 50%,100% 100%,0 100%,7% 50%);animation:spawn .5s}
.resban.win{background:linear-gradient(#ffd667,#e28a1a);color:#4a2200;text-shadow:0 2px 0 #fff8}
.resban.lose{background:linear-gradient(#8a8a9a,#4a4a5a)}
.rstars{display:flex;justify-content:center;gap:6px;font-size:44px;line-height:1;position:relative}
.rstars span{color:#3a3350;text-shadow:0 2px 0 #000;transform:scale(0);animation:starin .45s forwards}
.rstars span.on{color:#ffd667;text-shadow:0 0 14px #ffb84d,0 3px 0 #7a3c00}
@keyframes starin{0%{transform:scale(0) rotate(-40deg)}70%{transform:scale(1.3)}100%{transform:scale(1)}}
.rrows{display:flex;justify-content:center;gap:10px;position:relative}
.rrow{display:flex;align-items:center;gap:5px;background:#0006;border:1px solid #ffffff22;border-radius:12px;padding:5px 12px;font-size:13px}
.rrow b{font-size:20px;color:#ffe9a8;min-width:34px;text-align:right}
.rrow .qi{width:26px;height:26px}
.rleague{display:flex;align-items:center;gap:8px;font-size:13px;position:relative}
.rleague .bar{flex:1;height:12px}
.rleague .tb{transition:width 1s ease-out}
.mapscr{background:url(assets/bg_map.webp?v=10) center/cover}
.mapscr .topbar{z-index:5}
.mpath{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.mpath line{stroke:#00000088;stroke-width:5;stroke-dasharray:2 10;stroke-linecap:round}
.mpath line.done{stroke:#ffd667;filter:drop-shadow(0 0 3px #ffb84d)}
.mnode{position:absolute;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;padding:0;z-index:3}
.mnode .mp{width:100%;height:100%;border-radius:50%;overflow:hidden;border:4px solid #ffd667;box-shadow:0 0 0 3px #5a2e00,0 6px 10px #000a}
.mnode .mp .pt{width:100%;height:100%}
.mnode.lock .mp{filter:grayscale(1) brightness(.5);border-color:#888;box-shadow:0 0 0 3px #222,0 6px 10px #000a}
.mnode.done .mp{border-color:#7dffa1;box-shadow:0 0 0 3px #0b4a20,0 6px 10px #000a}
.mnode.cur{animation:pulse2 1s infinite}
.mnode.cur .mp{box-shadow:0 0 0 3px #5a2e00,0 0 18px #ffd667}
.mn{position:absolute;left:-6px;bottom:-6px;width:24px;height:24px;border-radius:50%;background:#2b2350;border:2px solid #ffd667;font-size:13px;line-height:20px;color:#fff}
.mck{position:absolute;right:-6px;bottom:-6px;width:22px;height:22px;border-radius:50%;background:#23a650;border:2px solid #fff;font-size:13px;line-height:18px;color:#fff}
.mflag{position:absolute;left:50%;top:-24px;transform:translateX(-50%);background:#ff5a3a;border:2px solid #fff;border-radius:8px;padding:0 6px;font-size:12px;color:#fff;white-space:nowrap}
.mapinfo{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);background:#000a;border:1px solid #ffd66766;border-radius:12px;padding:5px 14px;font-size:13px;z-index:4}
.sart{width:120px;height:120px;flex:none;border-radius:50%;overflow:hidden;border:4px solid #ffd667;box-shadow:0 0 0 3px #5a2e00}
.sart .pt{width:100%;height:100%}
.sdeck{display:flex;gap:4px;flex-wrap:wrap}
.sd{width:38px;height:42px;border-radius:7px;overflow:hidden;border:2px solid var(--tc)}
.sd .pt{width:100%;height:100%}
.tbanner{position:absolute;left:0;right:0;top:40%;height:56px;margin-top:-28px;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:45;animation:tban 1.1s ease-in-out forwards}
.tbanner span{font-size:30px;color:#fff;text-shadow:0 3px 0 #0009;letter-spacing:2px}
.tbanner.me{background:linear-gradient(90deg,#0000,#2f6fd8dd 30%,#2f6fd8dd 70%,#0000)}
.tbanner.en{background:linear-gradient(90deg,#0000,#d8432add 30%,#d8432add 70%,#0000)}
.tbanner.rnd{background:linear-gradient(90deg,#0000,#c98a00dd 30%,#c98a00dd 70%,#0000)}
@keyframes tban{0%{transform:translateX(-100%);opacity:0}25%{transform:translateX(0);opacity:1}75%{transform:translateX(0);opacity:1}100%{transform:translateX(100%);opacity:0}}
#tut{position:absolute;left:50%;top:44px;transform:translateX(-50%);z-index:55}
.tutbox{width:420px;background:linear-gradient(#fff8e0,#ffe9a8);color:#3a2200;border:3px solid #5a2e00;border-radius:14px;padding:10px 14px;font-size:14px;line-height:1.45;box-shadow:0 8px 20px #000a;display:flex;flex-direction:column;gap:6px;align-items:flex-start;animation:spawn .35s}
.tutbox b{color:#a0400a}
.tutbox .btn{align-self:flex-end}
.mute{background:#000a;border:2px solid #ffffff33;border-radius:50%;width:34px;height:34px;font-size:15px;padding:0}
</style>`);
fs.writeFileSync('index.html',s);
new Function(s.split('<script>')[1].split('</script>')[0]);
console.log('ok',(s.match(/function openChestModal\(/g)||[]).length,(s.match(/function showStages\(/g)||[]).length);
