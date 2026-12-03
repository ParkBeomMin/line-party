const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.split(a).join(b)};
rep("async function startArena(){",fs.readFileSync('build/acct28.js','utf8')+"async function startArena(){");
// refresh keeps google/email
rep("if(r.ok){const j=await r.json();a={uid:j.user_id,","if(r.ok){const j=await r.json();a={...a,uid:j.user_id,");
// persist timestamp
rep("function persist(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){}}","function persist(){try{save._ts=Date.now();localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){}}");
// lobby hooks
rep("function showLobby(){setTimeout(()=>syncDeck(),1200);","function showLobby(){setTimeout(()=>{syncDeck();cloudAuto()},1200);linkNudge();");
// end battle push
rep("function endBattle(){\n","function endBattle(){setTimeout(cloudAuto,800);\n");
// boot pull
rep("ensureDaily();showLobby();app.appendChild(L)};","ensureDaily();showLobby();app.appendChild(L);if(isLinked())setTimeout(()=>cloudReconcile(false),600)};");
// settings rows
rep("  <div class=\"setrow\"><span>닉네임 <small","  ${isLinked()?`<div class=\"setrow\"><span>구글 계정 연동됨 <small style=\"opacity:.7\">${esc(fbStore().email||'')} · 자동 저장 중</small></span><span style=\"display:flex;gap:6px\"><button class=\"btn sm grn\" id=\"stGSave\">지금 저장</button><button class=\"btn sm sub\" id=\"stGOut\">로그아웃</button></span></div>`:`<div class=\"setrow\"><span>구글 계정 연동 <small style=\"opacity:.7\">(자동 클라우드 저장, 다른 기기·앱에서 이어하기)</small></span><button class=\"btn sm grn\" id=\"stG\">구글로 연동</button></div>`}\n  <div class=\"setrow\"><span>닉네임 <small");
rep("  m.querySelector('#stNickSave').onclick=","  if(!isLinked())fbSdk().catch(()=>{});\n  bind('#stG',async()=>{const ok=await googleLogin();if(ok){m.remove();if(!document.querySelector('.modal'))showSettings()}});\n  bind('#stGSave',async()=>{const ok=await cloudPut();toast(ok?'구글 계정에 저장했어요':'저장에 실패했어요')});\n  bind('#stGOut',()=>{if(!confirm('로그아웃할까요? 이 기기 진행은 남지만 자동 저장이 멈춰요.'))return;googleLogout();m.remove();showSettings()});\n  m.querySelector('#stNickSave').onclick=");
rep("const VERSION='v2.6 베타';","const VERSION='v2.7 베타';");
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
