const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.replace(a,b)};
R("const VERSION='v3.14 베타';","const VERSION='v3.15 베타';");
R("const AD_LIMIT={chest:5,trophy:3,gems:3};","const AD_LIMIT={chest:6,trophy:3,gems:3,gold:5};\n/* 앱: AdMob 보상형 광고. 보상은 보상 이벤트를 받고 광고가 닫힌 뒤에만. 광고가 없으면 무료 보너스로 대신 */\nconst APPAD={plug:null,ready:false,loading:false,fails:0,unit:'',test:false,inAd:false};\nfunction admobLoad(){const A=APPAD.plug;if(!A||APPAD.loading||APPAD.ready)return;APPAD.loading=true;\n  A.prepareRewardVideoAd({adId:APPAD.unit,isTesting:APPAD.test}).then(()=>{APPAD.ready=true;APPAD.loading=false;APPAD.fails=0}).catch(()=>{APPAD.loading=false;APPAD.fails++;setTimeout(admobLoad,Math.min(120000,15000*APPAD.fails))})}\nfunction admobInit(){if(!inNativeApp())return;let A=null;try{A=window.Capacitor.registerPlugin?window.Capacitor.registerPlugin('AdMob'):null}catch(e){A=null}if(!A)return;\n  APPAD.plug=A;APPAD.test=window.LP_AD_TEST===true;APPAD.unit=APPAD.test?'ca-app-pub-3940256099942544/5224354917':'ca-app-pub-7426857657290789/8731421467';\n  (async()=>{try{await A.initialize({initializeForTesting:APPAD.test});try{const ci=await A.requestConsentInfo();if(ci&&ci.isConsentFormAvailable&&ci.status==='REQUIRED')await A.showConsentForm()}catch(e){}admobLoad()}catch(e){APPAD.plug=null;track('app_ad_init_fail',{})}})()}\nasync function admobShow(done,kind){const A=APPAD.plug;APPAD.ready=false;APPAD.inAd=true;let got=false,closed=false,onClose=null;const hs=[];\n  try{hs.push(await A.addListener('onRewardedVideoAdReward',()=>{got=true}));hs.push(await A.addListener('onRewardedVideoAdDismissed',()=>{closed=true;if(onClose)onClose()}));hs.push(await A.addListener('onRewardedVideoAdFailedToShow',()=>{closed=true;if(onClose)onClose()}))}catch(e){}\n  try{await A.showRewardVideoAd();got=true}catch(e){closed=true}\n  if(!closed)await new Promise(r=>{onClose=r;setTimeout(r,120000)});\n  hs.forEach(h=>{try{h.remove()}catch(e){}});APPAD.inAd=false;\n  track('app_reward',{kind,got:got?1:0});if(got)done();else toast('광고를 끝까지 보면 보상을 받아요');admobLoad()}");
R("function freeAd(){return inNativeApp()&&typeof window.adBreak!=='function'}","function freeAd(){return inNativeApp()&&!APPAD.plug&&typeof window.adBreak!=='function'}");
R("  if(freeAd()){sfx('coin');done();return}",
"  if(freeAd()){sfx('coin');done();return}\n  if(inNativeApp()&&APPAD.plug){if(APPAD.ready){admobShow(done,kind);return}\n    admobLoad();const wm=modal(`<div class=\"ribbon\">광고 보상</div><div class=\"rw\">${label}</div><div class=\"rw\" style=\"opacity:.75\">광고를 불러오는 중...</div>`);const t0=Date.now();\n    const iv=setInterval(()=>{if(!wm.isConnected){clearInterval(iv);return}if(APPAD.ready){clearInterval(iv);wm.remove();admobShow(done,kind)}else if(Date.now()-t0>5000){clearInterval(iv);wm.remove();toast('지금은 광고가 없어서 그냥 드려요');sfx('coin');track('app_reward_nofill',{kind});done()}},250);return}");
// lobby chest slot ad chip
R("if(c.st==='unlocking')return `<button class=\"slot full\" data-c=\"${i}\">${chestSVG(c.t)}",
  "if(c.st==='unlocking')return `<button class=\"slot full\" data-c=\"${i}\">${adLeft('chest')>0?`<span class=\"adchip\" data-adc=\"${i}\">${adW('▶ -30분','무료 -30분')}</span>`:''}${chestSVG(c.t)}");
R("function bindChests(){\n  app.querySelectorAll('[data-c]')",
  "function bindChests(){\n  app.querySelectorAll('[data-adc]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const i=+b.dataset.adc;showRewardAd('chest','상자 여는 시간을 30분 줄여드려요',()=>{const cc=save.chests[i];if(cc&&cc.st==='unlocking'){cc.readyAt-=30*60000;tickChests();persist()}toast('30분 단축!');if(screen==='lobby')showLobby()})});\n  app.querySelectorAll('[data-c]')");
// arena win: gold x2
R("  ${cfg.mode==='arena'&&!win&&dT<0?`<button class=\"btn grn sm\" id=\"rProt\"",
  "  ${cfg.mode==='arena'&&win&&gold>0?`<button class=\"btn grn sm\" id=\"rDbl\" ${adLeft('gold')>0?'':'disabled'}>${adW('광고 보고 ','무료로 ')}골드 2배 +${gold} (${adLeft('gold')})</button>`:''}\n  ${cfg.mode==='arena'&&!win&&dT<0?`<button class=\"btn grn sm\" id=\"rProt\"");
R("  const pr=m.querySelector('#rProt');",
  "  const db=m.querySelector('#rDbl');if(db)db.onclick=()=>showRewardAd('gold','이번 승리 골드를 한 번 더 드려요',()=>{save.gold+=gold;persist();db.disabled=true;db.textContent='골드 2배 받았어요';toast('골드 +'+gold)});\n  const pr=m.querySelector('#rProt');");
// back button during ad
R("try{P.App&&P.App.addListener('backButton',()=>{","try{P.App&&P.App.addListener('backButton',()=>{if(APPAD.inAd)return;");
R("save=loadSave();try{nativeSetup()}catch(e){}","save=loadSave();try{nativeSetup()}catch(e){}try{admobInit()}catch(e){}");
const i=s.indexOf('</style>');
s=s.slice(0,i)+`
.slot .adchip{position:absolute;top:3px;left:3px;z-index:2;font-size:10.5px;line-height:1.3;padding:1px 6px;border-radius:8px;background:#2fbf5a;color:#fff;font-weight:800;box-shadow:0 1px 3px #0006;cursor:pointer}
`+s.slice(i);
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
