const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.replace(a,b)};
R("  m.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{sfx('tick');m.remove();onClose&&onClose()});\n  return m;\n}",
  "  m.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{sfx('tick');m.remove();onClose&&onClose()});\n  const fitBox=()=>{const bx=m.querySelector('.box');if(bx&&!bx.classList.contains('scrolly')&&bx.scrollHeight>bx.clientHeight+4)bx.classList.add('scrolly')};requestAnimationFrame(fitBox);setTimeout(fitBox,300);\n  return m;\n}");
const i=s.indexOf('</style>');
s=s.slice(0,i)+`
.modal .box.scrolly .dbtns{position:sticky;bottom:-18px;z-index:3;margin:0 -8px -18px;padding:8px 8px 14px;background:linear-gradient(#1d173600,#1d1736 30%);}
`+s.slice(i);
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
