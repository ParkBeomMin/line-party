/* ===================== 구글 계정 연동 + 클라우드 저장 ===================== */
let FB_SDK=null;
function fbSdk(){if(!FB_SDK)FB_SDK=(async()=>{const SV='10.14.1';const [ap,au]=await Promise.all([import(`https://www.gstatic.com/firebasejs/${SV}/firebase-app.js`),import(`https://www.gstatic.com/firebasejs/${SV}/firebase-auth.js`)]);
  const app=ap.initializeApp({apiKey:FB.k,authDomain:FB.p+'.firebaseapp.com',projectId:FB.p,appId:'1:376895097100:web:7f81379f1eceeb79756129'});const auth=au.getAuth(app);await au.setPersistence(auth,au.inMemoryPersistence);return {au,auth}})().catch(e=>{FB_SDK=null;throw e});return FB_SDK}
function isLinked(){return !!fbStore().google}
async function googleLogin(){
  let sdk;try{sdk=await fbSdk()}catch(e){toast('로그인 모듈을 불러오지 못했어요');return false}
  const {au,auth}=sdk;let res;
  try{res=await au.signInWithPopup(auth,new au.GoogleAuthProvider())}catch(e){toast(e&&e.code==='auth/popup-blocked'?'팝업이 막혔어요. 팝업을 허용해 주세요':'로그인을 취소했어요');return false}
  const u=res.user;const tok=await u.getIdToken();const old=fbStore();
  if(old.uid&&!old.google&&old.uid!==u.uid){try{const a=await fbAuth();await fbFetch(FB_BASE+'/decks/'+a.uid,{method:'DELETE',headers:{Authorization:'Bearer '+a.tok}})}catch(e){}}
  localStorage.setItem('lineparty_fb',JSON.stringify({uid:u.uid,tok,rt:u.refreshToken,exp:Date.now()+3300*1000,google:1,email:u.email||''}));
  localStorage.removeItem('lineparty_fbsig');localStorage.removeItem('lineparty_cloudsig');
  try{await au.signOut(auth)}catch(e){}
  track('account_link',{});
  await cloudReconcile(true);return true;
}
function googleLogout(){['lineparty_fb','lineparty_fbsig','lineparty_cloudsig'].forEach(k=>localStorage.removeItem(k));track('account_unlink',{});toast('로그아웃했어요. 이 기기 진행은 그대로 남아요')}
function fsDoc(path,fields){return {update:{name:`projects/${FB.p}/databases/(default)/documents/${path}`,fields:Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,fbEnc(v)]))},updateTransforms:[{fieldPath:'t',setToServerValue:'REQUEST_TIME'}]}}
async function cloudGet(){const a=await fbAuth();const r=await fbFetch(FB_BASE+'/saves/'+a.uid,{headers:{Authorization:'Bearer '+a.tok}});if(r.status===404)return null;if(!r.ok)throw new Error('get '+r.status);const j=await r.json();const f=j.fields||{};return {data:fbDec(f.data),ts:fbDec(f.ts)||0,v:fbDec(f.v),t:j.updateTime}}
let cloudBusy=false,cloudLast=0;
async function cloudPut(){if(cloudBusy)return false;cloudBusy=true;try{const a=await fbAuth();const ts=save._ts||Date.now();
  const r=await fbFetch(FB_BASE+':commit',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+a.tok},body:JSON.stringify({writes:[fsDoc('saves/'+a.uid,{data:encodeSave(),ts,v:VERSION})]})},6000);
  if(r.ok){localStorage.setItem('lineparty_cloudsig',String(ts));cloudLast=Date.now()}return r.ok}catch(e){return false}finally{cloudBusy=false}}
function applyCloud(c){let o=decodeSave(c.data);localStorage.setItem(SAVE_KEY,JSON.stringify(o));o=loadSave();o._ts=c.ts;save=o;localStorage.setItem(SAVE_KEY,JSON.stringify(save));localStorage.setItem('lineparty_cloudsig',String(c.ts));localStorage.removeItem('lineparty_fbsig')}
function saveSummary(o){const n=Object.keys(o.owned||{}).length;return `트로피 ${o.trophies|0} · 골드 ${o.gold|0} · 보석 ${o.gems|0} · 영웅 ${n}종 · 모험 ${o.cleared|0}`}
async function cloudReconcile(interactive){if(!isLinked())return;
  let c;try{c=await cloudGet()}catch(e){if(interactive)toast('클라우드 연결에 실패했어요');return}
  if(!c){const ok=await cloudPut();if(interactive)toast(ok?'구글 계정에 진행 상황을 저장했어요':'저장에 실패했어요');if(interactive&&screen==='lobby')showLobby();return}
  const lts=save._ts||0;if(c.ts===lts)return;
  if(!interactive){if(c.ts>lts){try{applyCloud(c);toast('다른 기기 진행을 불러왔어요');if(screen==='lobby'||screen==='')showLobby()}catch(e){}}else cloudPut();return}
  let o=null;try{o=decodeSave(c.data)}catch(e){await cloudPut();return}
  const m=modal(`<div class="ribbon">진행 상황 고르기</div><div class="rw" style="text-align:left;line-height:1.7">이 구글 계정에 이미 저장된 진행이 있어요. 어느 쪽으로 할까요?<br>
   <b style="color:#9fd8ff">구글 계정(클라우드)</b> ${new Date(c.ts).toLocaleString('ko-KR')}<br><small>${saveSummary(o)}</small><br>
   <b style="color:#ffd667">이 기기</b> ${lts?new Date(lts).toLocaleString('ko-KR'):''}<br><small>${saveSummary(save)}</small></div>
   <div class="btns"><button class="btn" id="ccLoad">클라우드 불러오기</button><button class="btn sub" id="ccPush">이 기기로 덮어쓰기</button></div>`);
  m.querySelector('#ccLoad').onclick=()=>{try{applyCloud(c);toast('클라우드 진행을 불러왔어요')}catch(e){toast('불러오기 실패')}m.remove();document.querySelectorAll('.modal').forEach(x=>x.remove());showLobby()};
  m.querySelector('#ccPush').onclick=async()=>{if(!confirm('클라우드에 있던 진행이 이 기기 진행으로 바뀌어요. 계속할까요?'))return;save._ts=Date.now();persist();const ok=await cloudPut();toast(ok?'이 기기 진행으로 저장했어요':'저장 실패');m.remove()};
}
function cloudAuto(){if(!isLinked()||cloudBusy)return;if(localStorage.getItem('lineparty_cloudsig')===String(save._ts||0))return;if(Date.now()-cloudLast<15000){clearTimeout(cloudAuto.t);cloudAuto.t=setTimeout(cloudAuto,15500-(Date.now()-cloudLast));return}cloudPut()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&isLinked()&&localStorage.getItem('lineparty_cloudsig')!==String(save._ts||0)){cloudLast=0;cloudPut()}});
function linkNudge(){if(isLinked())return;const td=new Date().toDateString();if(save.nudgeDay===td)return;if(!((save.trophies|0)>=150||(save.cleared|0)>=3))return;
  setTimeout(()=>{if(screen!=='lobby'||document.querySelector('.modal'))return;save.nudgeDay=td;persist();track('link_nudge',{});
    const m=modal(`<div class="ribbon">진행 상황 지키기</div><div class="rw" style="line-height:1.7">지금 진행은 이 브라우저에만 저장돼 있어요.<br>브라우저 데이터가 지워지면 사라질 수 있어요.<br><b style="color:#ffd667">구글 계정에 연동</b>하면 자동으로 저장되고,<br>다른 기기나 나중에 나올 앱에서도 이어서 할 수 있어요.</div><div class="btns"><button class="btn grn" id="nzGo">구글로 연동</button><button class="btn sub" data-close>나중에</button></div>`);
    m.querySelector('#nzGo').onclick=async()=>{m.remove();await googleLogin()}},2500)}
