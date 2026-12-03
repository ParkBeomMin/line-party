const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.replace(a,b)};
R("const s=Math.min(iw/W,ih/540);app.style.transform=`scale(${s})`;app.dataset.s=s}",
"const s=Math.min(iw/W,ih/540);const bs=px>0?Math.min(160,(innerWidth/s-W)/2):0;app.style.width=(W+2*Math.max(0,bs))+'px';app.style.setProperty('--sab',Math.max(0,bs)+'px');app.classList.toggle('bleed',bs>0);app.style.transform=`scale(${s})`;app.dataset.s=s}");
R("</style>\n</head>","#app.bleed{border-radius:0}\n#app.bleed>.screen{border-left:var(--sab) solid transparent;border-right:var(--sab) solid transparent;background-origin:border-box!important}\n#app.bleed>.screen::before{left:calc(-1*var(--sab))!important;right:calc(-1*var(--sab))!important}\n</style>\n</head>");
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
