const fs=require('fs');const D='build/i18n/ja/';
const OGB="<!--og-->\n<meta name=\"description\" content=\"4レーンのボードにヒーローを置いて、敵の指揮官を倒す戦略カードバトル！\">\n<meta property=\"og:type\" content=\"website\">\n<meta property=\"og:title\" content=\"ヒーローレーン\">\n<meta property=\"og:description\" content=\"4レーンのボードにヒーローを置いて、敵の指揮官を倒す戦略カードバトル！\">\n<meta property=\"og:image\" content=\"https://parkbeommin.github.io/line-party/assets/og-ja.jpg\">\n<meta property=\"og:image:width\" content=\"1200\">\n<meta property=\"og:image:height\" content=\"630\">\n<meta property=\"og:url\" content=\"https://parkbeommin.github.io/line-party/ja/\">\n<meta property=\"og:locale\" content=\"ja_JP\">\n<meta name=\"twitter:card\" content=\"summary_large_image\">\n<!--/og-->";
const src0=fs.readFileSync('index.html','utf8');
// 링크 미리보기(og) 묶음은 번역 사전 대신 언어별로 통째 바꿔요
const src=src0.replace(/<!--og-->[\s\S]*?<!--\/og-->/,()=>OGB);if(src===src0)throw new Error('og block not found');
const ch=JSON.parse(fs.readFileSync(D+'chunks_ja.json','utf8'));
const dict=new Map();
const g=JSON.parse(fs.readFileSync(D+'glossary_ja.json','utf8'));Object.entries(g).forEach(([k,v])=>dict.set(k,v));
for(let b=0;b<4;b++){const f=D+'jout_'+b+'.json';if(!fs.existsSync(f))continue;const o=JSON.parse(fs.readFileSync(f,'utf8'));for(const [i,ja] of Object.entries(o)){const c=ch[+i];if(c&&c.i===+i)dict.set(c.k,ja)}}
if(fs.existsSync(D+'manual_ja.json')){const m=JSON.parse(fs.readFileSync(D+'manual_ja.json','utf8'));Object.entries(m).forEach(([k,v])=>dict.set(k,v))}
const RE=/[^'"`<>{}$\n\\]*[가-힣ㄱ-ㅎ][^'"`<>{}$\n\\]*/g;const skip=t=>/\/\/|\/\*|\*\//.test(t)||/^\s*\*/.test(t);
const banA=src.indexOf('const NICK_BAN'),banB=src.indexOf('\n',banA);
const missing=new Map();const BAD=/['"`<>{}$\\\n]/;let n=0;
let out=src.replace(RE,(t,off)=>{if(skip(t))return t;if(off>banA&&off<banB)return t;
  let ja=dict.get(t);if(ja===undefined){const tr=t.trim();const e2=dict.get(tr);if(e2!==undefined)ja=t.replace(tr,e2)}
  if(ja===undefined){if(!missing.has(t))missing.set(t,src.slice(Math.max(0,off-50),off+t.length+50).replace(/\n/g,'⏎'));return t}
  if(BAD.test(ja))throw new Error('bad chars in '+JSON.stringify(t)+': '+JSON.stringify(ja));n++;return ja});
out=out.replace("const LANG='ko';","const LANG='ja';").replace('<html lang="ko">','<html lang="ja">');
out=out.replace(/(["'`(=])assets\//g,'$1../assets/');
out=out.replace("@import url('https://fonts.googleapis.com/css2?family=Jua&display=swap')","@import url('https://fonts.googleapis.com/css2?family=Jua&family=M+PLUS+Rounded+1c:wght@500;800&display=swap')");
out=out.replace(`font-family:'Jua',-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif`,`font-family:'Jua','M PLUS Rounded 1c',"Hiragino Maru Gothic ProN","Hiragino Sans",-apple-system,"Noto Sans JP",sans-serif`);
fs.writeFileSync(D+'missing_ja.json',JSON.stringify([...missing.entries()].map(([k,c])=>({k,c})),null,1));
const left=(out.match(/[가-힣]/g)||[]).length;
const sc=[...out.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);sc.forEach(c=>new Function(c));
fs.mkdirSync('ja',{recursive:true});fs.writeFileSync('ja/index.html',out);
console.log('replaced',n,'missing',missing.size,'hangul chars left',left);
