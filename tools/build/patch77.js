// v3.36: 카드 선택 창(시즌 보상 등) 영웅 그림이 칸을 꽉 채우게. 그림마다 비율이 달라 넓은 그림은 아래가 비어 잘린 것처럼 보이고, 긴 그림은 칸 밖으로 넘쳤다
const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(s.split(a).length!==2)throw new Error('miss/dup: '+a.slice(0,90));s=s.replace(a,b)};
R("const VERSION='v3.35 베타';","const VERSION='v3.36 베타';");
R(".pickc .pkart{width:110px;height:120px;border-radius:10px;overflow:hidden}",".pickc .pkart{width:110px;height:120px;border-radius:10px;overflow:hidden;flex:none}\n.pickc .pkart .pt{width:100%!important;height:100%!important}\n.pickc .pkart .pt img{width:100%;height:100%;object-fit:cover;object-position:50% 18%}");
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
