const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.replace(a,b)};
R("const VERSION='v3.24 베타';","const VERSION='v3.25 베타';");
let c=fs.readFileSync('build/mockC_js.txt','utf8').replace('function showArenaC(){','function showArena(){if(BGM.on&&BGM.mode!==\'lobby\')bgmStart(\'lobby\');');
c=c.replace("bind('#arBrawl',startBrawl);bindChests();","bind('#arBrawl',startBrawl);bindChests();clearInterval(arenaTimer);\n  arenaTimer=setInterval(()=>{if(screen!=='arena'){clearInterval(arenaTimer);return}tickChests();const cc=document.getElementById('chests');if(cc&&!document.querySelector('.modal')){cc.innerHTML=chestSlotsHTML();bindChests()}},1000);");
const i=s.indexOf('function showArena(){'),j=s.indexOf('function bossLeft(){',i);if(i<0||j<0)throw new Error('arena cut');
s=s.slice(0,i)+c+s.slice(j);
const mcss=fs.readFileSync('build/mock_css.txt','utf8');const tiles=mcss.split('\n').filter(l=>l.startsWith('.aBtile')).join('\n');
R("</style>\n</head>",tiles+'\n'+fs.readFileSync('build/mockC_css.txt','utf8')+`.aCdeck{left:8px!important;top:auto!important;bottom:52px;grid-template-columns:repeat(8,38px)!important;gap:4px!important;z-index:2}
.aCd{width:38px!important;height:38px!important;border-radius:7px!important}
.aCme .aCwl{bottom:96px;height:270px}
.aCrival .aCwl{bottom:60px;height:270px}
.aCq{z-index:3;right:auto!important;left:50%;bottom:auto!important;top:42%;transform:translate(-30%,-50%);font-size:96px!important;color:#ffd0d0!important}
</style>\n</head>`);
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
