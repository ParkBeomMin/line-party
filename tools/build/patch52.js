const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.replace(a,b)};
R("const VERSION='v3.15.1 베타';","const VERSION='v3.16 베타';");
R("function chestSec(t){return Math.round(CHESTS[t].sec*(ev('chestfest')?.5:1))}",
  "const APP_CHEST_M=.75; // 앱 보너스: 상자 여는 시간 25% 단축\nfunction chestSec(t){return Math.round(CHESTS[t].sec*(ev('chestfest')?.5:1)*(inNativeApp()?APP_CHEST_M:1))}");
R("<br>보석 ${cost}개로 지금 바로 열 수 있어요</div>\n",
  "<br>보석 ${cost}개로 지금 바로 열 수 있어요</div>${appMode()?`<a href=\"#\" class=\"apphint\" id=\"cApp\">📱 앱에서는 상자가 25% 더 빨리 열려요 ›</a>`:inNativeApp()?`<div class=\"apphint on\">📱 앱 보너스 · 상자 여는 시간 25% 단축 중</div>`:''}\n");
R("    const ca=m.querySelector('#cAd');","    const cap=m.querySelector('#cApp');if(cap)cap.onclick=e=>{e.preventDefault();m.remove();appCta('chest',true)};\n    const ca=m.querySelector('#cAd');");
R("${tester?'라인 파티 안드로이드 앱을 먼저 해 볼 테스터를 모집해요.<br>':''}· 구글 계정으로 지금 진행 그대로 이어서<br>· 원정 완료, 상자 열림 알림<br>· 전체 화면으로 더 쾌적하게",
  "${tester?'라인 파티 안드로이드 앱을 먼저 해 볼 테스터를 모집해요.<br>':''}· 상자가 <b style=\"color:#7dffa1\">25% 더 빨리</b> 열려요<br>· 상자 열림, 원정 완료 알림<br>· 구글 계정으로 지금 진행 그대로 이어서<br>· 전체 화면으로 더 쾌적하게");
R("📱 ${appMode()==='tester'?'앱 테스터 모집 중':'앱으로 계속하기'}","📱 ${appMode()==='tester'?'앱 테스터 모집 중 · 상자 25% 더 빨리':'앱에서는 상자가 25% 더 빨리 열려요'}");
const i=s.indexOf('</style>');
s=s.slice(0,i)+`
.apphint{display:block;margin:6px auto 0;font-size:13px;color:#7dffa1;text-decoration:none;font-weight:700}
.apphint.on{color:#9fe8b4;opacity:.85;font-weight:600}
`+s.slice(i);
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
