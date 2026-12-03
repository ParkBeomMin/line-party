const fs=require('fs');const D='build/i18n/';
const src=fs.readFileSync('index.html','utf8');
// english dict (same as build-en)
const g=JSON.parse(fs.readFileSync(D+'glossary.json','utf8'));const ch=JSON.parse(fs.readFileSync(D+'chunks.json','utf8'));
const dict=new Map();Object.entries(g).forEach(([k,v])=>dict.set(k,v));
for(let b=0;b<4;b++){const o=JSON.parse(fs.readFileSync(D+'out_'+b+'.json','utf8'));for(const [i,en] of Object.entries(o)){const c=ch[+i];if(c&&c.i===+i)dict.set(c.k,en)}}
const m=JSON.parse(fs.readFileSync(D+'manual.json','utf8'));Object.entries(m).forEach(([k,v])=>dict.set(k,v));
const RE=/[^'"`<>{}$\n\\]*[가-힣ㄱ-ㅎ][^'"`<>{}$\n\\]*/g;const skip=t=>/\/\/|\/\*|\*\//.test(t)||/^\s*\*/.test(t);
const banA=src.indexOf('const NICK_BAN'),banB=src.indexOf('\n',banA);
const map=new Map();let mm;
while((mm=RE.exec(src))){const t=mm[0];if(skip(t))continue;if(mm.index>banA&&mm.index<banB)continue;
  if(!map.has(t)){const a=Math.max(0,mm.index-70),b=Math.min(src.length,mm.index+t.length+70);map.set(t,src.slice(a,mm.index).replace(/\n/g,'⏎')+'⟦'+t+'⟧'+src.slice(mm.index+t.length,b).replace(/\n/g,'⏎'))}}
let en0=0;const arr=[...map.entries()].map(([k,c],i)=>{let en=dict.get(k);if(en===undefined){const tr=k.trim();const e2=dict.get(tr);if(e2!==undefined)en=k.replace(tr,e2)}if(en===undefined)en0++;return {i,k,en:en??null,c}});
fs.writeFileSync(D+'ja/chunks_ja.json',JSON.stringify(arr));
const N=4,per=Math.ceil(arr.length/N);for(let b=0;b<N;b++)fs.writeFileSync(D+'ja/jbatch_'+b+'.json',JSON.stringify(arr.slice(b*per,(b+1)*per),null,0));
console.log('chunks',arr.length,'no-en',en0,'per batch',per);
