// v3.35 (사용자 직접 지시 2026-12-14 "보상형 광고 곳곳에 넣어놓자 웹버전"): 웹에 AdSense H5 게임 광고(보상형 adBreak) 연결
// 앱에 있던 광고 자리 6곳(상자 칩·상자 창, 원정 -30분, 승리 골드 2배, 상점 보석 5개, 패배 트로피 복구)을 웹에서도 연다. 일일 한도는 기존 AD_LIMIT 공유.
// 광고를 끝까지 봤을 때만 보상, 광고가 없거나 중간에 닫으면 보상 없음. 운영 주소(parkbeommin.github.io) 최상위 창에서만 광고 스크립트를 불러온다.
const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(s.split(a).length!==2)throw new Error('miss/dup: '+a.slice(0,90));s=s.replace(a,b)};
R("const VERSION='v3.34 베타';","const VERSION='v3.35 베타';");
R("function adOn(){return inNativeApp()} // 광고 보상은 앱에만",
`/* 웹: AdSense H5 게임 광고 (보상형 adBreak, 게시자 ID는 스핀 디펜스와 같은 계정) */
const H5={client:'ca-pub-7426857657290789',on:false,ready:false,inAd:false};
(function h5Init(){try{if(inNativeApp()||window.self!==window.top)return;const prod=location.hostname==='parkbeommin.github.io';const test=/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname)&&/[?&]adtest=1/.test(location.search);if(!prod&&!test)return;
  H5.on=true;window.adsbygoogle=window.adsbygoogle||[];window.adBreak=window.adConfig=o=>window.adsbygoogle.push(o);
  const sc=document.createElement('script');sc.async=true;sc.crossOrigin='anonymous';sc.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+H5.client;sc.setAttribute('data-ad-client',H5.client);if(test)sc.setAttribute('data-adbreak-test','on');sc.setAttribute('data-ad-frequency-hint','30s');document.head.appendChild(sc);
  window.adConfig({preloadAdBreaks:'on',sound:'on',onReady:()=>{H5.ready=true}})}catch(e){H5.on=false}})();
function adOn(){return inNativeApp()||(H5.on&&H5.ready)} // 앱: AdMob, 웹: H5 게임 광고가 준비됐을 때만`);
R("  if(typeof window.adBreak==='function'){try{window.adBreak({type:'reward',name:kind,beforeReward:show=>show(),adViewed:done,adDismissed:()=>toast('광고를 끝까지 보면 보상을 받아요'),afterAd:()=>{}});return}catch(e){}}",
`  if(!inNativeApp()&&H5.on){if(H5.inAd)return;let got=false,shown=false;const bgm=BGM.on;
    try{window.adBreak({type:'reward',name:'hl_'+kind,beforeAd(){H5.inAd=true;if(bgm)bgmStop()},afterAd(){H5.inAd=false;if(bgm&&!save.mute)bgmStart(screen==='battle'?'battle':'lobby')},
      beforeReward(show){shown=true;show()},adDismissed(){toast('광고를 끝까지 보면 보상을 받아요')},adViewed(){if(got)return;got=true;sfx('coin');done()},
      adBreakDone(i){H5.inAd=false;if(!shown&&!got)toast('지금은 볼 수 있는 광고가 없어요. 잠시 뒤 다시 해 주세요');track('h5_ad',{kind,st:(i&&i.breakStatus)||'?'})}})}catch(e){H5.inAd=false;toast('지금은 볼 수 있는 광고가 없어요. 잠시 뒤 다시 해 주세요')}
    return}`);
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
