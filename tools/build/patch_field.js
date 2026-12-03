const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.split(a).join(b)};
const fnRange=(name,prefix)=>{const key='\n'+(prefix||'function ')+name+'(';const i=s.indexOf(key);if(i<0)throw new Error('fn miss '+name);const re=/\n(async function |function |const |let |\/\* =====|window\.)/g;re.lastIndex=i+5;const m=re.exec(s);return [i,m.index]};
const removeFn=(n,p)=>{const [i,j]=fnRange(n,p);s=s.slice(0,i)+s.slice(j)};
removeFn('runPhase','async function ');removeFn('appPoint');removeFn('doFx','async function ');removeFn('unitHTML');removeFn('renderBattle');
// insert field.js before synChips
rep('\nfunction synChips(side){','\n'+fs.readFileSync('build/field.js','utf8')+'\nfunction synChips(side){');
// attack events carry key
rep("if(acted||fx.length)yield {t:acted?'atk':'skip',from:u.uid,side,fx};","if(acted||fx.length)yield {t:acted?'atk':'skip',from:u.uid,key:u.key,side,fx};");
rep("if(fx.length)yield {t:'heal',from:u.uid,side,fx};","if(fx.length)yield {t:'heal',from:u.uid,key:u.key,side,fx};");
// battle start resets DOM cache
rep("cfg=c;st=newState(c);","cfg=c;st=newState(c);BD=null;");
rep("ui.reels=null;ui.hand=draw.hand;","ui.reels=null;ui.hand=draw.hand;ui.handShown=false;");
rep("const VERSION='v0.5 베타';","const VERSION='v0.6 베타';");rep('const ASSET_V="5";','const ASSET_V="6";');
// preload battle sprites + bg
rep('FAC_KEYS.forEach(k=>{const i=new Image();i.src="assets/f_"+k+".webp?v="+ASSET_V;__imgs.push(i)})','FAC_KEYS.forEach(k=>{const i=new Image();i.src="assets/f_"+k+".webp?v="+ASSET_V;__imgs.push(i)});Object.keys(HEROES).forEach(b=>versionsOf(b).forEach(id=>{const i=new Image();i.src="assets/b_"+id+".webp?v="+ASSET_V;__imgs.push(i)}));{const i=new Image();i.src="assets/bg_field.webp?v="+ASSET_V;__imgs.push(i)}');
// CSS
rep('.ver{position:absolute;',`.battle.field{background:url(assets/bg_field.webp?v=6) center 30%/cover}
.battle.field:before{content:"";position:absolute;inset:0;background:linear-gradient(#0000 0%,#0000 66%,#0a0814e6 74%,#0a0814 100%);pointer-events:none}
.battle.field .btop{background:linear-gradient(#000a,#0000);z-index:3}
.battle.field .bmid{z-index:2}
.battle.field .bbot{z-index:3}
.battle.field .cmdp{background:#0008;border-radius:16px;padding:8px 4px;height:auto}
.battle.field .grid{grid-template-columns:repeat(2,114px);grid-auto-rows:78px;gap:6px 4px}
.battle.field .lanecol{grid-auto-rows:78px;gap:6px}
.battle.field .lanecol span{color:#fff;opacity:.5;text-shadow:0 1px 2px #000}
.battle.field .cell{background:none;border:0;overflow:visible}
.cell .tile{position:absolute;left:8%;right:8%;bottom:2px;height:34%;border-radius:50%;background:radial-gradient(ellipse at center,#ffffff30,#ffffff10 60%,#0000 72%);border:1.5px dashed #ffffff40}
.grid.e .cell .tile{background:radial-gradient(ellipse at center,#ff6b6b30,#ff6b6b10 60%,#0000 72%);border-color:#ff9a9a40}
.cell.valid .tile{border:2px solid #ffd667;background:radial-gradient(ellipse,#ffd66788,#ffd66722 70%,#0000 75%);animation:glow 1s infinite}
.cell.target .tile{border:2px solid #ff6b6b;background:radial-gradient(ellipse,#ff6b6b88,#0000 75%)}
.battle.field .unit{position:absolute;inset:0;border:0;border-radius:0;overflow:visible;pointer-events:none;box-shadow:none!important}
.battle.field .unit:after{display:none}
.unit .shadow{position:absolute;left:22%;right:22%;bottom:6px;height:12px;border-radius:50%;background:#0007;filter:blur(2px)}
.unit .body{position:absolute;left:50%;bottom:10px;width:112px;height:108px;margin-left:-56px;transform-origin:50% 100%;animation:idle 1.7s ease-in-out infinite}
@keyframes idle{0%,100%{transform:scaleY(1) translateY(0)}50%{transform:scaleY(.965) translateY(1px)}}
.unit .spr{width:100%;height:100%;object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 2px 1px #0008)}
.unit.e .spr{transform:scaleX(-1)}
.unit.t2 .spr{filter:drop-shadow(0 0 5px #c77dffaa) drop-shadow(0 2px 1px #0008)}
.unit.t3 .spr{filter:drop-shadow(0 0 7px #ffc04d) drop-shadow(0 2px 1px #0008)}
.unit.frozen .spr{filter:hue-rotate(170deg) saturate(.5) brightness(1.4) drop-shadow(0 0 6px #9fe0ff)}
.battle.field .unit .stat{position:absolute;left:4px;right:4px;bottom:-6px;display:flex;justify-content:space-between;align-items:center;z-index:3}
.battle.field .unit .a,.battle.field .unit .h{min-width:22px;height:20px;line-height:20px;font-size:12px;border:1.5px solid #000a}
.unit .mid{display:flex;align-items:center;gap:1px;background:#000a;border-radius:8px;padding:0 4px 0 2px;height:16px}
.unit .mid .st{position:static;font-size:9px;color:#ffd667;letter-spacing:-1px}
.fe3{width:13px;height:13px;object-fit:contain}
.battle.field .unit .ic{position:absolute;top:auto!important;bottom:16px;right:2px;display:flex;flex-direction:column;gap:1px;z-index:3}
.battle.field .unit .ic span{font-size:9px;background:#000c;border-radius:6px;padding:0 4px}
.unit .fe{display:none}
.fxl{position:absolute;inset:0;pointer-events:none;z-index:30}
.proj{position:absolute;left:0;top:0;transform-origin:0 0}
.proj.arrow{width:30px;height:4px;margin:-2px 0 0 -15px;background:linear-gradient(90deg,#8a5a2a 0 70%,#e8e8f0 70%);border-radius:2px;box-shadow:0 0 3px #000}
.proj.dart{width:18px;height:4px;margin:-2px 0 0 -9px;background:linear-gradient(90deg,#7a5a2a,#7aff7a);border-radius:2px;box-shadow:0 0 6px #7aff7a}
.proj.fireball{width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:radial-gradient(circle at 60% 50%,#fff6b0,#ffb030 40%,#ff4a1a 75%,#0000 78%);box-shadow:0 0 16px #ff7a2a,-14px 0 12px #ff5a1a88}
.proj.ice{width:20px;height:10px;margin:-5px 0 0 -10px;background:linear-gradient(90deg,#e8faff,#7fd8ff);clip-path:polygon(0 50%,40% 0,100% 50%,40% 100%);filter:drop-shadow(0 0 5px #9fe0ff)}
.proj.spark{width:24px;height:24px;margin:-12px 0 0 -12px;border-radius:50%;background:radial-gradient(circle,#fff,#ffe14a 35%,#7fb4ff 60%,#0000 70%);box-shadow:0 0 18px #ffe14a}
.proj.orb{width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:radial-gradient(circle,#fff,#c77dff 50%,#0000 72%);box-shadow:0 0 12px #c77dff}
.burst{position:absolute;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:radial-gradient(circle,#fff8,#ffd66755 40%,#0000 70%);animation:burst .42s ease-out forwards}
.burst.fireball{background:radial-gradient(circle,#fff6b0,#ff8a2acc 40%,#0000 70%)}
.burst.ice{background:radial-gradient(circle,#ffffff,#9fe0ffcc 40%,#0000 70%)}
.burst.dart{background:radial-gradient(circle,#c9ffc9,#7aff7a88 40%,#0000 70%)}
.burst.spark{background:radial-gradient(circle,#ffffff,#ffe14acc 40%,#0000 70%)}
@keyframes burst{0%{transform:scale(.3);opacity:1}100%{transform:scale(1.4);opacity:0}}
.slash{position:absolute;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;border:5px solid transparent;border-top-color:#fff;border-right-color:#fff8;animation:slash .36s ease-out forwards}
.slash.l{transform:scaleX(-1)}
@keyframes slash{0%{opacity:1;rotate:-60deg;scale:.6}100%{opacity:0;rotate:80deg;scale:1.3}}
.strike{position:absolute;width:14px;height:160px;margin:-150px 0 0 -7px;background:linear-gradient(#0000,#fff,#ffe14a);clip-path:polygon(40% 0,70% 0,55% 40%,80% 40%,30% 100%,45% 55%,20% 55%);filter:drop-shadow(0 0 10px #ffe14a);animation:strike .5s ease-out forwards}
@keyframes strike{0%{opacity:0}15%{opacity:1}100%{opacity:0}}
.sparkle{position:absolute;width:50px;height:50px;margin:-25px 0 0 -25px;background:radial-gradient(circle,#c9ffd9,#7dffa166 40%,#0000 70%);border-radius:50%;animation:burst .7s ease-out forwards}
.dust{position:absolute;left:10%;right:10%;bottom:0;height:20px;border-radius:50%;background:radial-gradient(ellipse,#e8d8b8aa,#0000 70%);animation:burst .55s ease-out forwards;pointer-events:none}
.ver{position:absolute;`);
fs.writeFileSync('index.html',s);
new Function(s.split('<script>')[1].split('</script>')[0]);
console.log('ok', (s.match(/function renderBattle\(/g)||[]).length, (s.match(/function doFx\(/g)||[]).length,(s.match(/function appPoint\(/g)||[]).length);
