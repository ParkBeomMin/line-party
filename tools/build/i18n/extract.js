const fs=require('fs');const s=fs.readFileSync('index.html','utf8');
const RE=/[^'"`<>{}$\n\\]*[가-힣ㄱ-ㅎ][^'"`<>{}$\n\\]*/g;
const skip=t=>/\/\/|\/\*|\*\//.test(t)||/^\s*\*/.test(t);
const map=new Map();let m;
// NICK_BAN list must stay Korean
const banA=s.indexOf('const NICK_BAN'),banB=s.indexOf('\n',banA);
while((m=RE.exec(s))){const t=m[0];if(skip(t))continue;if(m.index>banA&&m.index<banB)continue;
  if(!map.has(t))map.set(t,[]);const c=map.get(t);if(c.length<2){const a=Math.max(0,m.index-70),b=Math.min(s.length,m.index+t.length+70);c.push(s.slice(a,b).replace(/\n/g,'⏎'))}}
const arr=[...map.entries()].map(([k,ctx],i)=>({i,k,ctx}));
fs.writeFileSync('build/i18n/chunks.json',JSON.stringify(arr));
const chars=arr.reduce((n,x)=>n+x.k.length,0);
console.log('unique chunks',arr.length,'chars',chars,'avg',(chars/arr.length).toFixed(1));
const short=arr.filter(x=>x.k.trim().length<=2).map(x=>JSON.stringify(x.k));console.log('short(<=2):',short.length,short.slice(0,80).join(' '));
