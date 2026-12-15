const fs=require('fs');const D='build/i18n/';
const src=fs.readFileSync('index.html','utf8');
const g=JSON.parse(fs.readFileSync(D+'glossary.json','utf8'));const ch=JSON.parse(fs.readFileSync(D+'chunks.json','utf8'));
const dict=new Map();Object.entries(g).forEach(([k,v])=>dict.set(k,v));
for(let b=0;b<4;b++){const o=JSON.parse(fs.readFileSync(D+'out_'+b+'.json','utf8'));for(const [i,en] of Object.entries(o)){const c=ch[+i];if(c&&c.i===+i)dict.set(c.k,en)}}
if(fs.existsSync(D+'manual.json')){const m=JSON.parse(fs.readFileSync(D+'manual.json','utf8'));Object.entries(m).forEach(([k,v])=>dict.set(k,v))}
const RE=/[^'"`<>{}$\n\\]*[가-힣ㄱ-ㅎ][^'"`<>{}$\n\\]*/g;
const skip=t=>/\/\/|\/\*|\*\//.test(t)||/^\s*\*/.test(t);
const banA=src.indexOf('const NICK_BAN'),banB=src.indexOf('\n',banA);
const missing=new Map();const BAD=/['"`<>{}$\\\n]/;let n=0;
let out=src.replace(RE,(t,off)=>{if(skip(t))return t;if(off>banA&&off<banB)return t;
  let en=dict.get(t);if(en===undefined){const tr=t.trim();const e2=dict.get(tr);if(e2!==undefined)en=t.replace(tr,e2)}
  if(en===undefined){if(!missing.has(t))missing.set(t,src.slice(Math.max(0,off-50),off+t.length+50).replace(/\n/g,'⏎'));return t}
  if(BAD.test(en))throw new Error('bad chars in translation of '+JSON.stringify(t)+': '+JSON.stringify(en));n++;return en});
{const D0="const days=['d','Mon',";if(!out.includes(D0))throw new Error('weekday array not found');out=out.replace(D0,"const days=['Sun','Mon',")}
out=out.replace("const LANG='ko';","const LANG='en';").replace('<html lang="ko">','<html lang="en">');
out=out.replace(/(["'`(=])assets\//g,'$1../assets/');
out=out.replace(/Jua&display=swap/,'Jua&display=swap');
fs.writeFileSync(D+'missing.json',JSON.stringify([...missing.entries()].map(([k,c])=>({k,c})),null,1));
const left=(out.match(/[가-힣]/g)||[]).length;
const sc=[...out.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);sc.forEach(c=>new Function(c));
fs.mkdirSync('en',{recursive:true});fs.writeFileSync('en/index.html',out);
console.log('replaced',n,'missing',missing.size,'hangul chars left',left);
