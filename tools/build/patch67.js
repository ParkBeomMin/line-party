const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.replace(a,b)};
R("const VERSION='v3.25 베타';","const VERSION='v3.26 베타';");
R("function bossLeft(){",`/* ---- 앱 업데이트 알림 (v3.26, Play 인앱 업데이트) ---- */
let updDone=false,updTry=0;
async function checkAppUpdate(){if(updDone||!inNativeApp())return;
  try{const P=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.AppUpdate;if(!P){updDone=true;return}
    const info=await P.getAppUpdateInfo();if(!info||info.updateAvailability!==2){updDone=true;return}
    if(screen!=='lobby'||document.querySelector('.modal')){if(++updTry<6)setTimeout(checkAppUpdate,8000);return}
    updDone=true;track('app_update_seen',{v:info.availableVersionCode||''});
    const m=modal(\`<div class="ribbon">새 버전이 있어요</div><div class="rw">더 좋아진 히어로 레인으로 업데이트할까요?<br><small style="opacity:.7">진행 상황은 그대로 이어져요</small></div><div class="btns"><button class="btn grn" id="upGo">업데이트</button><button class="btn sub" data-close>나중에</button></div>\`);
    m.querySelector('#upGo').onclick=async()=>{m.remove();track('app_update',{v:info.availableVersionCode||''});
      try{if(info.immediateUpdateAllowed){const r=await P.performImmediateUpdate();if(r&&r.code===0)return}await P.openAppStore()}catch(e){try{await P.openAppStore()}catch(e2){}}};
  }catch(e){updDone=true}}
function bossLeft(){`);
R("if(inNativeApp())setTimeout(notiAsk,1800);","if(inNativeApp()){setTimeout(notiAsk,1800);setTimeout(checkAppUpdate,2600)}");
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
