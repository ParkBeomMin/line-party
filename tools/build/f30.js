/* ===================== 앱 유도 (플레이 콘솔 등록 후 링크만 채우면 켜짐) ===================== */
const APP_CFG={playUrl:'',testerUrl:''};
function inNativeApp(){return !!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())}
function appMode(){if(inNativeApp())return '';return APP_CFG.playUrl?'play':APP_CFG.testerUrl?'tester':''}
function appLink(where){if(APP_CFG.playUrl){const u=APP_CFG.playUrl;return u+(u.includes('?')?'&':'?')+'referrer='+encodeURIComponent('utm_source=web&utm_medium='+where)}return APP_CFG.testerUrl}
const isAndroid=()=>/Android/i.test(navigator.userAgent),isIOS=()=>/iPhone|iPad|iPod/i.test(navigator.userAgent),isDesktop=()=>!/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
function appCta(where,force){const md=appMode();if(!md)return false;const td=new Date().toDateString();if(!force&&(save.ctaDay===td||document.querySelector('.modal')))return false;save.ctaDay=td;persist();track('app_cta_show',{where,mode:md});
  const link=appLink(where);const tester=md==='tester';
  const body=isIOS()?'<div class="rw" style="opacity:.8">지금은 안드로이드 앱만 준비돼 있어요. 아이폰은 웹에서 계속 즐겨 주세요!</div>'
    :isDesktop()?`<div class="rw">폰 카메라로 찍으면 바로 열려요</div><img class="qr" src="https://api.qrserver.com/v1/create-qr-code/?size=170x170&margin=6&data=${encodeURIComponent(link)}" alt="QR">`
    :`<div class="btns"><a class="btn grn" id="ctaGo" href="${link}" target="_blank" rel="noopener">${tester?'테스터 신청하기':'앱으로 계속하기'}</a></div>`;
  const m=modal(`<div class="ribbon">${tester?'앱 테스터 모집':'앱으로 더 편하게'}</div><div class="rw" style="line-height:1.75;text-align:left">
    ${tester?'라인 파티 안드로이드 앱을 먼저 해 볼 테스터를 모집해요.<br>':''}· 구글 계정으로 지금 진행 그대로 이어서<br>· 원정 완료, 상자 열림 알림<br>· 전체 화면으로 더 쾌적하게${tester?'<br>· 정식 출시 때 <b style="color:#ffd667">초기 테스터 보상</b>':''}</div>
    ${body}<div class="btns"><button class="btn sub sm" data-close>나중에</button></div>`);
  const go=m.querySelector('#ctaGo');if(go)go.onclick=()=>{track('app_cta_click',{where,mode:md});setTimeout(()=>m.remove(),300)};return true}
function appNudge(){if(!appMode())return;const td=new Date().toDateString();if(!isLinked()&&save.nudgeDay!==td&&((save.trophies|0)>=150||(save.cleared|0)>=3))return;
  const wins=((save.stats||{}).wins|0);if(wins<3&&(save.bestLeague|0)<1)return;setTimeout(()=>{if(screen==='lobby')appCta('lobby')},2600)}
function appBar(){if(!appMode()||!isAndroid()||screen!=='lobby')return;if((save.barHide|0)>Date.now())return;if(app.querySelector('.appbar'))return;
  const b=document.createElement('div');b.className='appbar';b.innerHTML=`<a href="${appLink('bar')}" target="_blank" rel="noopener" id="abGo">📱 ${appMode()==='tester'?'앱 테스터 모집 중':'앱으로 계속하기'}</a><button id="abX">✕</button>`;app.appendChild(b);
  b.querySelector('#abGo').onclick=()=>track('app_cta_click',{where:'bar',mode:appMode()});b.querySelector('#abX').onclick=()=>{save.barHide=Date.now()+3*864e5;persist();b.remove()}}
/* ===================== 방어 기록 ===================== */
async function defLog(uid,defWon){try{const a=await fbAuth();if(!uid||uid===a.uid)return;const id=[...crypto.getRandomValues(new Uint8Array(15))].map(x=>TR_AB[x%32]).join('');
  const w={update:{name:`projects/${FB.p}/databases/(default)/documents/defense/${uid}/log/${id}`,fields:{n:fbEnc(myNick()),w:{booleanValue:!!defWon},a:fbEnc(a.uid)}},updateTransforms:[{fieldPath:'t',setToServerValue:'REQUEST_TIME'}]};
  await fbFetch(FB_BASE+':commit',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+a.tok},body:JSON.stringify({writes:[w]})})}catch(e){}}
let defLast=0;
async function defCheck(){if(Date.now()-defLast<120000)return;defLast=Date.now();try{const st0=fbStore();if(!st0.uid)return;const a=await fbAuth();
  const r=await fbFetch(FB_BASE+'/defense/'+a.uid+':runQuery',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+a.tok},body:JSON.stringify({structuredQuery:{from:[{collectionId:'log'}],limit:50}})});
  if(!r.ok)return;const j=await r.json();const docs=j.filter(x=>x.document);if(!docs.length)return;
  const ent=docs.map(x=>{const f=x.document.fields||{};return {n:fbDec(f.n)||'?',w:!!(f.w&&f.w.booleanValue),t:f.t&&f.t.timestampValue?Date.parse(f.t.timestampValue):Date.now(),path:x.document.name}}).sort((p,q)=>q.t-p.t);
  const td=new Date().toDateString();if(save.defDay!==td){save.defDay=td;save.defGold=0}
  const wins=ent.filter(e=>e.w).length,loss=ent.length-wins;const gold=Math.max(0,Math.min(wins*5,50-(save.defGold|0)));
  save.def=save.def||{w:0,l:0,hist:[]};save.def.w+=wins;save.def.l+=loss;save.def.hist=[...ent.map(e=>({n:e.n,w:e.w,t:e.t})),...save.def.hist].slice(0,20);save.gold+=gold;save.defGold=(save.defGold|0)+gold;persist();
  ent.forEach(e=>fbFetch('https://firestore.googleapis.com/v1/'+e.path,{method:'DELETE',headers:{Authorization:'Bearer '+a.tok}}).catch(()=>{}));track('defense_seen',{n:ent.length,w:wins});
  const show=()=>{if(screen!=='lobby'||document.querySelector('.modal')){toast(`방어 기록: ${ent.length}번 중 ${wins}승${gold?' · +'+gold+' 골드':''}`);return}
    const m=modal(`<div class="ribbon">방어 기록</div><div class="rw">내가 없는 동안 내 덱이 <b>${ent.length}번</b> 싸웠어요</div>
     <div class="deflist">${ent.slice(0,8).map(e=>`<div class="${e.w?'dw':'dl'}"><b>${e.w?'방어 성공':'방어 실패'}</b> ${esc(e.n)} <small>${new Date(e.t).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}</small></div>`).join('')}</div>
     <div class="rw">${wins}승 ${loss}패${gold?` · 방어 보상 <b style="color:#ffd667">+${gold} 골드</b>`:''}<br><small style="opacity:.6">누적 ${save.def.w}승 ${save.def.l}패 · 방어 보상은 하루 50골드까지</small></div>
     <div class="btns"><button class="btn sm" data-close>확인</button></div>`,showLobby)};show()}catch(e){}}
/* ===================== 핵 방지: 비정상 덱 거르기 ===================== */
function baseOfKey(k){const i=k.lastIndexOf('_');return [k.slice(0,i),+k.slice(i+1)]}
function heroLeague(b){if(START_OWNED.includes(b))return 0;const i=LEAGUES.findIndex(L=>L.un.includes(b));return i<0?99:i}
function plausibleDeck(o){const T=o.trophies|0,li=leagueIdx(T);const lvCap=Math.min(MAX_LV,3+Math.floor(T/300));
  if(o.wl==='seraphine'&&li<1||o.wl==='maya'&&li<2)return false;if((o.wlLv|0)>Math.min(WL_MAX,2+li*2))return false;
  if(o.t&&Date.now()-o.t>30*864e5)return false;
  return o.deck.every(k=>{const [b,tr]=baseOfKey(k);if(!HEROES[b]||b==='skel')return false;const lv=(o.lvs[k]|0)||1;if(lv<1||lv>lvCap)return false;if(heroLeague(b)>li+1)return false;if(tr>HEROES[b].rar&&li<1)return false;return true})}
