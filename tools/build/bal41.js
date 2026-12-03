const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const add=(id,g)=>{const a=`  ${id}:{fac:`;const i=s.indexOf(a);if(i<0)throw new Error(id);const j=s.indexOf('rar:',i);const k=s.indexOf(',',j);s=s.slice(0,k+1)+`ga:${g},`+s.slice(k+1)};
add('sniper',.3);add('laila',.3);add('rag',.3);add('elia',.2);add('berk',.2);
s=s.replace("v3.7.1 베타","v3.7.2 베타");
const sc=[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);sc.forEach(c=>new Function(c));
fs.writeFileSync('index.html',s);console.log('ok');
