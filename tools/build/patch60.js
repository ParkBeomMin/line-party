const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b,all)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=all?s.split(a).join(b):s.replace(a,b)};
R("const VERSION='v3.20 베타';","const VERSION='v3.21 베타';");
R("wood:{n:'나무 상자',sec:60,","wood:{n:'나무 상자',sec:15*60,");
R("silver:{n:'은 상자',sec:15*60,","silver:{n:'은 상자',sec:60*60,");
R("gold:{n:'황금 상자',sec:60*60,","gold:{n:'황금 상자',sec:3*3600,");
R("epic:{n:'영웅 상자',sec:90*60,","epic:{n:'영웅 상자',sec:5*3600,");
R("legend:{n:'전설 상자',sec:3*3600,","legend:{n:'전설 상자',sec:8*3600,");
R("function chestSec(t){return Math.round(CHESTS[t].sec*(ev('chestfest')?.5:1))}\nfunction addChest(t){const i=save.chests.findIndex(c=>!c);if(i<0)return false;save.chests[i]={t,st:CHESTS[t].sec?'locked':'ready'};",
`// 같은 날 같은 종류 상자를 또 받으면 여는 시간이 늘어난다 (자정에 초기화). 처음 3승까지는 나무·은 상자 1분
const CHEST_STEPS={wood:[1,2,4,8],silver:[1,2,3],gold:[1,4/3,2],epic:[1,1.6],legend:[1,1.5]};
function chestSecFor(t){if(!CHESTS[t].sec)return 0;const d=dayKey();if(!save.chestDay||save.chestDay.d!==d)save.chestDay={d,n:{}};const n=save.chestDay.n[t]|0;save.chestDay.n[t]=n+1;const st=CHEST_STEPS[t]||[1];let x=CHESTS[t].sec*st[Math.min(n,st.length-1)];if((save.stats.w|0)<3&&(t==='wood'||t==='silver'))x=60;return Math.round(x)}
function chestSec(t,c){const base=c&&c.sec?c.sec:CHESTS[t].sec;return Math.round(base*(ev('chestfest')?.5:1))}
function adCut(c){return Math.max(30*60000,Math.round((c.readyAt-Date.now())/3))}
function addChest(t){const i=save.chests.findIndex(c=>!c);if(i<0)return false;save.chests[i]={t,st:CHESTS[t].sec?'locked':'ready',sec:chestSecFor(t)};`);
R("chestSec(c.t)","chestSec(c.t,c)",true);
R("${adOn()&&adLeft('chest')>0?`<span class=\"adchip\" data-adc=\"${i}\">${adW('▶ -30분','무료 -30분')}</span>`:''}","${adOn()&&adLeft('chest')>0?`<span class=\"adchip\" data-adc=\"${i}\">${adW('▶ -','무료 -')+fmtT(adCut(c)/1000)}</span>`:''}");
R("showRewardAd('chest','상자 여는 시간을 30분 줄여드려요',()=>{const cc=save.chests[i];if(cc&&cc.st==='unlocking'){cc.readyAt-=30*60000;tickChests();persist()}toast('30분 단축!');if(screen==='lobby')showLobby()})","showRewardAd('chest','상자 여는 시간을 줄여드려요',()=>{const cc=save.chests[i];if(cc&&cc.st==='unlocking'){cc.readyAt-=adCut(cc);tickChests();persist()}toast('시간 단축!');if(screen==='lobby')showLobby()})");
R("${adW('광고 보고 30분 단축','무료로 30분 단축')}","${adW('광고 보고 ','무료로 ')+fmtT(adCut(c)/1000)+' 단축'}");
R("showRewardAd('chest','상자 여는 시간을 30분 줄여드려요',()=>{const cc=save.chests[i];if(cc&&cc.st==='unlocking'){cc.readyAt-=30*60000;tickChests();persist()}toast('30분 단축!');showLobby()})","showRewardAd('chest','상자 여는 시간을 줄여드려요',()=>{const cc=save.chests[i];if(cc&&cc.st==='unlocking'){cc.readyAt-=adCut(cc);tickChests();persist()}toast('시간 단축!');showLobby()})");
// AdMob: native bridge exposes plugins on Capacitor.Plugins (no core bundle -> registerPlugin may be missing)
R("let A=null;try{A=window.Capacitor.registerPlugin?window.Capacitor.registerPlugin('AdMob'):null}catch(e){A=null}if(!A)return;","let A=null;try{A=(window.Capacitor.Plugins||{}).AdMob||(window.Capacitor.registerPlugin?window.Capacitor.registerPlugin('AdMob'):null)}catch(e){A=null}if(!A){track('app_ad_noplugin',{});return}");
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
