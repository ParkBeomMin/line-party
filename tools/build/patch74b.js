// v3.34 후속(patch74 다음에 실행): 측정 중 애니메이션 끄기, 옆/아래 배치는 투명도만 애니메이션, 피할 영역 .lchest/.lrail, 왼쪽 아래 후보
const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(s.split(a).length!==2)throw new Error('miss/dup: '+a.slice(0,90));s=s.replace(a,b)};
R("const put=m=>{d.className='lguide g'+m[0];","d.style.animation='none';const put=m=>{d.className='lguide g'+m[0];");
R("  if(dx||dy){d.style.left=(parseFloat(d.style.left)+dx/sc)+'px';d.style.top=(parseFloat(d.style.top)+dy/sc)+'px'}","  if(dx||dy){d.style.left=(parseFloat(d.style.left)+dx/sc)+'px';d.style.top=(parseFloat(d.style.top)+dy/sc)+'px'};d.style.animation=''");
R("@keyframes lgBobUp{50%{transform:translateY(-4px)}}\n","@keyframes lgBobUp{50%{transform:translateY(-4px)}}\n.lguide.gleft,.lguide.gright,.lguide.gdown{animation:lgFade .35s ease-out both}\n@keyframes lgFade{from{opacity:0}to{opacity:1}}\n");
R("const avoid=['.ltop .cur','.ltop .prof','#bFight','.lstrip']","const avoid=['.ltop .cur','.ltop .prof','#bFight','.lstrip','.lchest','.lrail']");
R("['left','👉',X(r.left)-6,Y(r.top+r.height/2)],","['left','👉',X(r.left)-6,Y(r.top+r.height/2)],['left','👉',X(r.left)-6,Y(r.top+r.height*.8)],");
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
