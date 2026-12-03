const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep1=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw new Error('count '+n+': '+a.slice(0,90));s=s.replace(a,b)};
rep1("atk:H.atk?H.atk+Math.ceil(H.atk*.4*d):0,","atk:H.atk?H.atk+Math.ceil(H.atk*(H.ga||.4)*d):0,");
rep1("sword:{fac:'ember',name:'레나',cls:'melee',rar:0,","sword:{fac:'ember',name:'레나',cls:'melee',rar:0,ga:.3,");
rep1("elia:{fac:'bastion',name:'엘리아',cls:'melee',rar:2,atk:4,hp:7,","elia:{fac:'bastion',name:'엘리아',cls:'melee',rar:2,atk:4,hp:6,");
const sc=[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);sc.forEach(c=>new Function(c));
fs.writeFileSync('index.html',s);console.log('ok');
