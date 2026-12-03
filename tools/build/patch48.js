// v3.11: app build support (back button, status bar, no Google popup in app), delete-my-data, privacy link
const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b,n=1)=>{const c=s.split(a).length-1;if(c!==n)throw new Error('count '+c+'/'+n+': '+a.slice(0,100));s=s.split(a).join(b)};
// settings: Google link row in app -> note
R("${isLinked()?`<div class=\"setrow\"><span>구글 계정 연동됨","${inNativeApp()&&!isLinked()?`<div class=\"setrow\"><span>구글 계정 연동 <small style=\"opacity:.7\">(앱에서는 준비 중이에요. 웹 진행은 아래 기기 이전 코드로 옮겨 주세요)</small></span></div>`:isLinked()?`<div class=\"setrow\"><span>구글 계정 연동됨");
// settings: account id, delete my data, privacy
R("  <div class=\"setrow\"><span style=\"opacity:.7\">처음부터 다시 하기</span><button class=\"btn sm sub\" id=\"stReset\">초기화</button></div>",
"  <div class=\"setrow\"><span style=\"opacity:.7\">처음부터 다시 하기</span><button class=\"btn sm sub\" id=\"stReset\">초기화</button></div>\n  <div class=\"setrow\"><span style=\"opacity:.7\">내 데이터 삭제 <small style=\"opacity:.7\">(서버 저장·대전 덱·방어 기록·기기 저장 모두)</small></span><button class=\"btn sm sub\" id=\"stDel\">삭제</button></div>\n  <div class=\"setrow\"><span style=\"opacity:.6;font-size:12px\">계정 ID <span id=\"stUid\" style=\"user-select:all\">${esc((fbStore().uid||'-').slice(0,12))}</span> · ${VERSION}</span><a href=\"https://parkbeommin.github.io/line-party/privacy.html\" target=\"_blank\" rel=\"noopener\" style=\"color:#9fd8ff;font-size:12.5px\">개인정보처리방침</a></div>");
R("  m.querySelector('#stReset').onclick=","  bind('#stDel',async()=>{if(!confirm('서버와 이 기기에 있는 라인 파티 데이터를 모두 지울까요? 되돌릴 수 없어요.'))return;if(!confirm('정말 지울까요? 영웅, 재화, 트로피가 전부 사라져요.'))return;toast('지우는 중...');const ok=await deleteMyData();alert(ok?'데이터를 지웠어요. 처음 화면으로 돌아가요.':'서버 데이터 일부를 지우지 못했어요. 기기 저장은 지웠어요. 남은 데이터는 개인정보처리방침의 이메일로 요청해 주세요.');location.reload()});\n  m.querySelector('#stReset').onclick=");
R("function showSettings(){",`async function deleteMyData(){let ok=true;try{const a=await fbAuth();const H={headers:{Authorization:'Bearer '+a.tok}};
    for(const p of ['/decks/','/saves/']){try{const r=await fbFetch(FB_BASE+p+a.uid,{method:'DELETE',...H},6000);if(!r.ok&&r.status!==404)ok=false}catch(e){ok=false}}
    try{const r=await fbFetch(FB_BASE+'/defense/'+a.uid+'/log?pageSize=300',H,6000);if(r.ok){const j=await r.json();for(const d of (j.documents||[])){try{await fbFetch('https://firestore.googleapis.com/v1/'+d.name,{method:'DELETE',...H},4000)}catch(e){}}}}catch(e){}
    try{await fbFetch('https://identitytoolkit.googleapis.com/v1/accounts:delete?key='+FB.k,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken:a.tok})},6000)}catch(e){}
  }catch(e){ok=false}
  try{Object.keys(localStorage).filter(k=>k.startsWith('lineparty')).forEach(k=>localStorage.removeItem(k))}catch(e){}
  track('data_delete',{ok:ok?1:0});return ok}
function showSettings(){`);
// nudge for Google login: not in app
R("m.querySelector('#nzGo').onclick=async()=>{m.remove();await googleLogin()}},2500)}","m.querySelector('#nzGo').onclick=async()=>{m.remove();await googleLogin()}},2500)}\nfunction nativeSetup(){if(!inNativeApp())return;const P=window.Capacitor.Plugins||{};document.documentElement.classList.add('native');\n  try{P.StatusBar&&P.StatusBar.hide()}catch(e){}\n  try{P.App&&P.App.addListener('backButton',()=>{const ms=[...document.querySelectorAll('.modal')];if(ms.length){const t=ms[ms.length-1];const c=t.querySelector('[data-close],#pmOk,[data-done]');if(c)c.click();else t.remove();return}if(screen==='battle'){toast('전투 중에는 포기 버튼으로 나갈 수 있어요');return}if(screen!=='lobby'){showLobby();return}if(confirm('라인 파티를 종료할까요?'))P.App.exitApp()})}catch(e){}\n  try{P.App&&P.App.addListener('appStateChange',st2=>{if(st2.isActive){try{P.StatusBar&&P.StatusBar.hide()}catch(e){}}else{try{persist()}catch(e){}}})}catch(e){}}");
// call nativeSetup at boot
R("save=loadSave();if(save.deck)save.deck=dedupeDeck(save.deck);","save=loadSave();try{nativeSetup()}catch(e){}if(save.deck)save.deck=dedupeDeck(save.deck);");
R("v3.10 베타","v3.11 베타");
const sc=[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);sc.forEach(c=>new Function(c));
fs.writeFileSync('index.html',s);console.log('ok');
