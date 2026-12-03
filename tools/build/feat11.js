/* ===================== v1.1: 스킬 연출, 광고 자리, 백업, 분석 ===================== */
const SKILL_FX={guard:'수호',double:'연속 베기',volley:'일제 사격',plague:'역병',blizzard:'눈보라',sanctuary:'성역',lifesteal:'피의 갈증',regrow:'재생',crit:'별의 화살',burn:'화상',reforge:'재무장',storm:'폭풍',legion:'망자의 군단',breath:'화염 숨결'};
function skillCall(el,txt){const c=centerOf(el,0);const d=document.createElement('div');d.className='skillcall';d.textContent=txt;d.style.left=c.x+'px';d.style.top=(c.y-6)+'px';(BD?BD.fxl:app).appendChild(d);setTimeout(()=>d.remove(),1200);const a=document.createElement('div');a.className='aura';const c2=centerOf(el,.55);a.style.left=c2.x+'px';a.style.top=c2.y+'px';(BD?BD.fxl:app).appendChild(a);setTimeout(()=>a.remove(),700)}
function laneWave(side,l,kind){const c0=document.getElementById(`cell-${side}-0-${l}`),c2=document.getElementById(`cell-${side}-2-${l}`);if(!c0||!c2)return;const a=centerOf(c0,.55),b=centerOf(c2,.55);const d=document.createElement('div');d.className='wave '+kind;d.style.left=Math.min(a.x,b.x)-56+'px';d.style.top=a.y-34+'px';d.style.width=Math.abs(b.x-a.x)+112+'px';(BD?BD.fxl:app).appendChild(d);setTimeout(()=>d.remove(),800)}
/* --- 보상형 광고 (연동 전에는 3초 자리표시) --- */
const AD_LIMIT={chest:5,trophy:3,gems:3};
function adLeft(kind){const d=dayKey();if(!save.ads||save.ads.date!==d)save.ads={date:d,n:{}};return AD_LIMIT[kind]-(save.ads.n[kind]||0)}
function showRewardAd(kind,label,onReward){
  if(adLeft(kind)<=0)return toast('오늘 광고 보상을 다 받았어요');
  const done=()=>{save.ads.n[kind]=(save.ads.n[kind]||0)+1;persist();track('ad_reward',{kind});onReward()};
  if(typeof window.adBreak==='function'){try{window.adBreak({type:'reward',name:kind,beforeReward:show=>show(),adViewed:done,adDismissed:()=>toast('광고를 끝까지 보면 보상을 받아요'),afterAd:()=>{}});return}catch(e){}}
  const m=modal(`<div class="ribbon">광고 보상</div><div class="rw">${label}</div><div class="adbox"><div class="adph">광고 자리<br><small>광고 연동 전이라 3초 뒤 바로 보상을 드려요</small></div><div class="bar"><i id="adBar" style="width:0%"></i></div></div><div class="btns"><button class="btn sub sm" data-close>취소</button></div>`);
  const t0=Date.now();const iv=setInterval(()=>{const k=Math.min(1,(Date.now()-t0)/3000);const b=m.querySelector('#adBar');if(!b){clearInterval(iv);return}b.style.width=k*100+'%';if(k>=1){clearInterval(iv);m.remove();sfx('coin');done()}},50);
}
/* --- 저장 백업/복원 --- */
function encodeSave(){return btoa(unescape(encodeURIComponent(JSON.stringify(save))))}
function decodeSave(code){const o=JSON.parse(decodeURIComponent(escape(atob(code.trim()))));if(!o||!o.owned||!o.deck)throw new Error('bad');return o}
function showSettings(){
  const m=modal(`<div class="ribbon">설정</div>
  <div class="setrow"><span>소리</span><button class="btn sm ${save.mute?'sub':'grn'}" id="stMute">${save.mute?'꺼짐':'켜짐'}</button></div>
  <div class="setrow col"><span>저장 코드 (다른 기기로 옮기거나 백업할 때)</span><textarea id="stCode" readonly>${encodeSave()}</textarea><button class="btn sm" id="stCopy">코드 복사</button></div>
  <div class="setrow col"><span>코드 불러오기</span><textarea id="stIn" placeholder="저장 코드를 붙여넣으세요"></textarea><button class="btn sm sub" id="stLoad">불러오기</button></div>
  <div class="setrow"><span style="opacity:.7">처음부터 다시 하기</span><button class="btn sm sub" id="stReset">초기화</button></div>
  <div class="btns"><button class="btn sub sm" data-close>닫기</button></div>`,showLobby);
  m.querySelector('.box').classList.add('wide');
  m.querySelector('#stMute').onclick=()=>{toggleMute();m.remove();showSettings()};
  m.querySelector('#stCopy').onclick=async()=>{const t=m.querySelector('#stCode');t.select();try{await navigator.clipboard.writeText(t.value);toast('저장 코드를 복사했어요')}catch(e){document.execCommand('copy');toast('저장 코드를 복사했어요')}};
  m.querySelector('#stLoad').onclick=()=>{try{const o=decodeSave(m.querySelector('#stIn').value);if(!confirm('지금 진행 상황을 이 코드로 덮어쓸까요?'))return;save=o;if(save.v===2){localStorage.setItem(SAVE_KEY,JSON.stringify(save));save=loadSave()}persist();toast('불러왔어요');m.remove();showLobby()}catch(e){toast('코드가 올바르지 않아요')}};
  m.querySelector('#stReset').onclick=()=>{if(!confirm('모든 진행 상황이 지워져요. 정말 처음부터 할까요?'))return;save=defaultSave();save.tut={};persist();m.remove();showLobby()};
}
/* --- 분석 이벤트 (GA4) --- */
const GA_ID='';
function track(name,params){try{if(window.gtag&&GA_ID)window.gtag('event',name,params||{})}catch(e){}}
(function loadGA(){if(!GA_ID)return;const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA_ID)})();
