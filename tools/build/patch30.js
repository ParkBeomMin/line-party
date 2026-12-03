const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.split(a).join(b)};
rep("async function startArena(){",fs.readFileSync('build/f30.js','utf8')+"async function startArena(){");
// timestamp decode
rep("const fbDec=f=>!f?null:'stringValue' in f?f.stringValue:","const fbDec=f=>!f?null:'timestampValue' in f?Date.parse(f.timestampValue):'booleanValue' in f?f.booleanValue:'stringValue' in f?f.stringValue:");
// anti-cheat in matchmaking
rep("o.deck.every(validKey)&&o.wlLv>=1;","o.deck.every(validKey)&&o.wlLv>=1&&plausibleDeck(o);");
// lobby hooks
rep("function showLobby(){setTimeout(()=>{syncDeck();cloudAuto()},1200);linkNudge();","function showLobby(){setTimeout(()=>{syncDeck();cloudAuto();defCheck();appBar()},1200);linkNudge();appNudge();");
// battle end: defense log
rep("function endBattle(){setTimeout(cloudAuto,800);\n  const win=st.timeout?st.cmd.p.hp/st.cmd.p.max>st.cmd.e.hp/st.cmd.e.max:(st.cmd.e.hp<=0&&st.cmd.p.hp>0);","function endBattle(){setTimeout(cloudAuto,800);\n  const win=st.timeout?st.cmd.p.hp/st.cmd.p.max>st.cmd.e.hp/st.cmd.e.max:(st.cmd.e.hp<=0&&st.cmd.p.hp>0);\n  if(cfg.mode==='arena'&&cfg.online&&!st.gaveUp)defLog(cfg.online.uid,!win);");
// expedition hook
rep("save.exp[id]={dest:D.id,start:Date.now(),end:Date.now()+expMins(D)*60000};persist();","save.exp[id]={dest:D.id,start:Date.now(),end:Date.now()+expMins(D)*60000};persist();setTimeout(()=>appCta('exped'),900);");
// settings: app row
rep("  <div class=\"setrow\"><span>닉네임 <small","  ${appMode()?`<div class=\"setrow\"><span>📱 ${appMode()==='tester'?'앱 테스터 신청':'안드로이드 앱 받기'}</span><button class=\"btn sm grn\" id=\"stApp\">열기</button></div>`:''}\n  ${save.def?`<div class=\"setrow\"><span>방어 기록 <small style=\"opacity:.7\">내 덱이 다른 유저와 싸운 결과</small></span><b>${save.def.w}승 ${save.def.l}패</b></div>`:''}\n  <div class=\"setrow\"><span>닉네임 <small");
rep("  bind('#stG',async()=>{","  bind('#stApp',()=>{m.remove();appCta('settings',true)});\n  bind('#stG',async()=>{");
rep("const VERSION='v2.7.1 베타';","const VERSION='v2.8 베타';");
rep('</style>',`.qr{display:block;margin:6px auto;width:170px;height:170px;border-radius:10px;background:#fff}
.appbar{position:absolute;top:6px;left:50%;transform:translateX(-50%);z-index:30;display:flex;align-items:center;gap:6px;background:linear-gradient(#2fbf60,#178a40);border:2px solid #9dffb9;border-radius:20px;padding:3px 6px 3px 12px;box-shadow:0 4px 10px #0008}
.appbar a{color:#fff;font-size:13px;text-decoration:none;font-weight:800}
.appbar button{background:#0004;border:0;color:#fff;border-radius:50%;width:22px;height:22px;font-size:11px;cursor:pointer}
.deflist{display:flex;flex-direction:column;gap:4px;margin:6px 0;max-height:170px;overflow:auto}
.deflist>div{background:#0005;border-radius:8px;padding:4px 10px;font-size:12px;text-align:left}
.deflist .dw b{color:#7dffa1}.deflist .dl b{color:#ff8a8a}.deflist small{opacity:.6;float:right}
a.btn{display:inline-block;text-decoration:none}
</style>`);
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
