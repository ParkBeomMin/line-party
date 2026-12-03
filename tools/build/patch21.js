const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
rep('\nfunction synChips(side){','\n'+fs.readFileSync('build/exped.js','utf8')+'\nfunction synChips(side){');
// lobby button (right column)
rep('      <button class="sbtn" id="bBoss">','      <button class="sbtn" id="bExp">${ico(\'map\')}<span>원정</span>${anyExpDone()?\'<i class="dot"></i>\':\'\'}</button>\n      <button class="sbtn" id="bBoss">');
rep("bind('#bProf',showWarlords);","bind('#bProf',showWarlords);bind('#bExp',showExpeditions);");
// warlord pick blocked when on expedition
rep("${cur?'<span class=\"done\">사용 중</span>':un?`<button class=\"btn sm grn\" data-pick=\"${id}\">선택</button>`","${cur?'<span class=\"done\">사용 중</span>':(un&&expOf(id))?'<span class=\"lk\">원정 중</span>':un?`<button class=\"btn sm grn\" data-pick=\"${id}\">선택</button>`");
// quest
rep("  {id:'fac4',n:'한 판에 같은 진영 4기 모으기',goal:1,gold:60,gems:3}\n];","  {id:'fac4',n:'한 판에 같은 진영 4기 모으기',goal:1,gold:60,gems:3},\n  {id:'exped',n:'지휘관 원정 1번 보내기',goal:1,gold:50,gems:2}\n];");
// rules
rep("<p><b>건물</b>:","<p><b>원정</b>: 지휘관이 2명 이상이면, 전투에 쓰지 않는 지휘관을 원정 보내 영웅 카드, 골드, 보석을 얻어 와요. 지휘관마다 원정 특기가 달라서 가져오는 보상도 달라요.</p>\n  <p><b>건물</b>:");
rep("const VERSION='v2.0.1 베타';","const VERSION='v2.1 베타';");
rep('</style>',`
/* v2.1 원정 */
.expscr{background:linear-gradient(#0d0b16cc,#0d0b16ee),url(assets/bg_map.webp?v=10) center/cover}
.expdest{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px}
.edest{background:#0007;border:1px solid #ffd66744;border-radius:12px;padding:7px 10px;font-size:12px;line-height:1.45}
.edest b{font-size:15px;color:#ffe9a8}
.edest .erw{font-size:11px;color:#9fd8ff}
.expgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.expcard{display:flex;gap:10px;background:linear-gradient(#3b3168cc,#221b42cc);border:2px solid #ffffff22;border-radius:16px;padding:8px 10px}
.expcard.cur{opacity:.6}
.expcard.done{border-color:#7dffa1;box-shadow:0 0 14px #7dffa155}
.eart{width:78px;height:100px;flex:none;border-radius:12px;background:radial-gradient(circle at 50% 70%,color-mix(in srgb,var(--fc,#888) 40%,#1f1838),#1f1838 75%);display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
.eart img{width:100%;height:100%;object-fit:contain;object-position:50% 100%}
.einfo{flex:1;display:flex;flex-direction:column;gap:4px;font-size:12px}
.espec{font-size:11.5px;color:#9fd8ff}
.expbtns{display:flex;gap:5px;flex-wrap:wrap}
.expbtns .btn{display:flex;flex-direction:column;align-items:center;line-height:1.1;padding:4px 9px}
.expbtns .btn small{font-size:9.5px;opacity:.75}
.expprog .bar{height:9px}
.expprog small{font-size:11px;opacity:.75}
</style>`);
fs.writeFileSync('index.html',s);new Function(s.split('<script>')[1].split('</script>')[0]);console.log('ok');
