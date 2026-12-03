const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.replace(a,b)};
R("    if(c.st==='ready'){save.chests[i]=null;persist();","    if(c.st==='ready'){save.chests[i]=null;(save.guide=save.guide||{}).chest=1;persist();");
R("if(!canLevel(id)||save.gold<lvGold(id))return;save.gold-=lvGold(id);","if(!canLevel(id)||save.gold<lvGold(id))return;(save.guide=save.guide||{}).up=1;save.gold-=lvGold(id);");
R("function showChallenge(){","function showChallenge(){(save.guide=save.guide||{}).adv=1;");
R("  if(G.k)el.addEventListener('click',()=>{save.guide[G.k]=1;persist()},{once:true,capture:true})}","}");
// keep guide position after per-second chest re-render (guide is absolute, fine) but remove when leaving lobby
R("    tickChests();const c=document.getElementById('chests');if(c){c.innerHTML=chestSlotsHTML();bindChests()}\n    const ia=","    tickChests();const c=document.getElementById('chests');if(c){c.innerHTML=chestSlotsHTML();bindChests()}\n    if(document.querySelector('.modal'))document.querySelectorAll('.lguide').forEach(e=>e.remove());else if(!document.querySelector('.lguide')&&guideStep())showGuide();\n    const ia=");
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
