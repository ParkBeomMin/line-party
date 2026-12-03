const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.replace(a,b)};
R("    if(r.ok){track('transfer_make',{});return code}}","    if(r.ok){track('transfer_make',{});try{const L=JSON.parse(localStorage.getItem('lineparty_trcodes')||'[]');L.push(code);localStorage.setItem('lineparty_trcodes',JSON.stringify(L.slice(-20)))}catch(e){}return code}}");
R("    try{const r=await fbFetch(FB_BASE+'/defense/'+a.uid+'/log?pageSize=300',H,6000);if(r.ok){const j=await r.json();for(const d of (j.documents||[])){try{await fbFetch('https://firestore.googleapis.com/v1/'+d.name,{method:'DELETE',...H},4000)}catch(e){}}}}catch(e){}",
  "    try{for(let pg=0;pg<10;pg++){const r=await fbFetch(FB_BASE+'/defense/'+a.uid+'/log?pageSize=300',H,6000);if(!r.ok){ok=false;break}const j=await r.json();const D=j.documents||[];if(!D.length)break;for(const d of D){try{const x=await fbFetch('https://firestore.googleapis.com/v1/'+d.name,{method:'DELETE',...H},4000);if(!x.ok)ok=false}catch(e){ok=false}}}}catch(e){ok=false}\n    try{const L=JSON.parse(localStorage.getItem('lineparty_trcodes')||'[]');for(const c of L){try{await fbFetch(FB_BASE+'/transfers/'+c,{method:'DELETE',...H},4000)}catch(e){}}}catch(e){}");
R("const VERSION='v3.17 베타';","const VERSION='v3.17 베타';");
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
