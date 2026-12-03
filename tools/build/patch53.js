const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.replace(a,b)};
R("const VERSION='v3.16 베타';","const VERSION='v3.16.1 베타';");
R("const APP_CHEST_M=.75; // 앱 보너스: 상자 여는 시간 25% 단축\nfunction chestSec(t){return Math.round(CHESTS[t].sec*(ev('chestfest')?.5:1)*(inNativeApp()?APP_CHEST_M:1))}",
  "function chestSec(t){return Math.round(CHESTS[t].sec*(ev('chestfest')?.5:1))}");
R("${appMode()?`<a href=\"#\" class=\"apphint\" id=\"cApp\">📱 앱에서는 상자가 25% 더 빨리 열려요 ›</a>`:inNativeApp()?`<div class=\"apphint on\">📱 앱 보너스 · 상자 여는 시간 25% 단축 중</div>`:''}",
  "${appMode()?`<a href=\"#\" class=\"apphint\" id=\"cApp\">📱 앱에서는 상자를 더 빨리 열 수 있어요 ›</a>`:''}");
R("· 상자가 <b style=\"color:#7dffa1\">25% 더 빨리</b> 열려요<br>",
  "· 상자를 <b style=\"color:#7dffa1\">더 빨리</b> 열 수 있어요<br>· 승리 골드 2배, 보석 같은 <b style=\"color:#7dffa1\">앱 보너스</b><br>");
R("📱 ${appMode()==='tester'?'앱 테스터 모집 중 · 상자 25% 더 빨리':'앱에서는 상자가 25% 더 빨리 열려요'}",
  "📱 ${appMode()==='tester'?'앱 테스터 모집 중 · 상자 더 빨리 열기':'앱에서는 상자를 더 빨리 열 수 있어요'}");
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
