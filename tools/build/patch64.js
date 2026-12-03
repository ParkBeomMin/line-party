const fs=require('fs');let s=fs.readFileSync('index.html','utf8');const B='build/';
const R=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.replace(a,b)};
const cut=(startMark,endMark,repl)=>{const i=s.indexOf(startMark),j=s.indexOf(endMark,i+1);if(i<0||j<0)throw new Error('cut miss '+startMark);s=s.slice(0,i)+repl+s.slice(j)};
R("const VERSION='v3.22.2 베타';","const VERSION='v3.23 베타';");
cut('function showAttendance(onDone){','function showEventInfo(',fs.readFileSync(B+'patch64_js.txt','utf8'));
cut('function showHeroes(){','function lvPreview(',fs.readFileSync(B+'patch64_party.txt','utf8'));
cut('function heroDetail(id){','function evolveFx(',fs.readFileSync(B+'patch64_hd.txt','utf8'));
// chest handlers -> chestBack
const bi=s.indexOf('function bindChests(){'),bj=s.indexOf('function bossLeft(){',bi);let bc=s.slice(bi,bj);
bc=bc.split("toast('시간 단축!');if(screen==='lobby')showLobby()").join("toast('시간 단축!');if(screen==='lobby'||screen==='arena')chestBack()").split("openChestModal(c.t,showLobby)").join("openChestModal(c.t,chestBack)").split("persist();showLobby();return}").join("persist();chestBack();return}").split("toast('시간 단축!');showLobby()})").join("toast('시간 단축!');chestBack()})");
if(/showLobby/.test(bc))throw new Error('bindChests still has showLobby: '+bc.match(/.{40}showLobby.{20}/)[0]);
s=s.slice(0,bi)+bc+s.slice(bj);
R('function bossLeft(){',fs.readFileSync(B+'patch64_arena.txt','utf8')+'function bossLeft(){');
R("bind('#bFight',startArena);","bind('#bFight',()=>{const n=(save.stats.w|0)+(save.stats.l|0);if(n<3)startArena();else showArena()});");
R("</style>\n</head>",fs.readFileSync(B+'patch64_css.txt','utf8')+"</style>\n</head>");
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
