const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
const cut=(name)=>{const i=s.indexOf('\nfunction '+name+'(');if(i<0)throw new Error('fn '+name);const j=s.indexOf('\n}\n',i)+3;s=s.slice(0,i+1)+s.slice(j)};
cut('showWarlords');cut('showHeroes');
const ui=fs.readFileSync('build/ui35.js','utf8');
rep("\nfunction heroDetail(id){","\n"+ui+"function heroDetail(id){");
rep("let heroFilter='all',heroTier='all',heroOwned=false,heroCls='all';","let heroFilter='all',heroTier='all',heroOwned=true,heroCls='all';");
// font bump: inline small sizes (scaled stage makes them tiny on phones)
const before=s.length;
s=s.replace(/font-size:9px/g,'font-size:10.5px').replace(/font-size:10px/g,'font-size:11.5px').replace(/font-size:11px/g,'font-size:12.5px').replace(/font-size:12px/g,'font-size:13px');
rep("const VERSION='v3.2.1 베타';","const VERSION='v3.3 베타';");
rep('</style>',`/* v3.3 부대 화면 (장르 레퍼런스 부대 구성 참고) */
.hs2 .hs2top{display:flex;align-items:center;gap:10px;padding:6px 14px 4px;background:linear-gradient(#2a2250cc,#1a1530cc);border-bottom:2px solid #ffd66733}
.hs2wl{flex:none;width:96px;height:112px;border-radius:12px;border:2.5px solid var(--fc);background:radial-gradient(circle at 50% 30%,#3a3270,#15122c);position:relative;overflow:hidden;cursor:pointer;padding:0;color:#fff;font-family:inherit}
.hs2wl img{position:absolute;left:50%;bottom:16px;height:110%;transform:translateX(-50%);object-fit:contain}
.hs2wl b{position:absolute;left:0;right:0;bottom:14px;font-size:14px;text-shadow:0 2px 2px #000}
.hs2wl small{position:absolute;left:0;right:0;bottom:2px;font-size:11px;opacity:.85;text-shadow:0 1px 2px #000}
.hs2deck{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;flex:1}
.hs2slot{position:relative;height:100px;border-radius:10px;overflow:hidden;border:2.5px solid var(--tc,#555);background:#0006;cursor:pointer}
.hs2slot .pt{width:100%;height:100%}
.hs2slot span{position:absolute;left:3px;top:3px;min-width:20px;height:20px;border-radius:10px;background:#000c;color:#ffd667;font-size:13px;font-weight:900;text-align:center;line-height:20px}
.hs2slot.empty{display:flex;align-items:center;justify-content:center;font-size:30px;color:#ffffff40;border-style:dashed;border-color:#ffffff30;cursor:default}
.hs2side{flex:none;display:flex;flex-direction:column;gap:6px;align-items:center}
.hs2syn{display:flex;flex-direction:column;gap:2px;font-size:14px;font-weight:800}
.hs2filter{display:flex;align-items:center;gap:5px;padding:6px 14px;flex-wrap:wrap}
.fchip{min-width:34px;height:28px;padding:0 9px;border-radius:14px;border:1.5px solid #ffffff30;background:#0006;color:#fff;font-family:inherit;font-size:13px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:2px}
.fchip.on{background:#ffd667;color:#2b1a00!important;border-color:#ffd667}
.fchip.wide{margin-left:auto}
.fsep{width:1px;height:20px;background:#ffffff25;margin:0 3px}
.hs2grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:9px;padding:6px 14px 20px;overflow:auto;flex:1}
.hc2{position:relative;height:150px;border-radius:12px;overflow:hidden;border:3px solid var(--tc,#666);background:#15122c;cursor:pointer;box-shadow:0 3px 8px #0008}
.hc2.t0{--tc:#9aa3b5}.hc2.t1{--tc:#4aa8ff}.hc2.t2{--tc:#c066ff}.hc2.t3{--tc:#ffb84d;box-shadow:0 0 10px #ffb84d66,0 3px 8px #0008}
.hc2art{position:absolute;inset:0 0 34px}
.hc2art .pt{width:100%;height:100%}
.hc2:after{content:"";position:absolute;left:0;right:0;bottom:34px;height:40px;background:linear-gradient(#0000,#15122cee);pointer-events:none}
.hc2nm{position:absolute;left:0;right:0;bottom:30px;z-index:2;text-align:center;font-size:13px;font-weight:900;text-shadow:0 1px 2px #000;padding:0 3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hc2sub{position:absolute;left:0;right:0;bottom:10px;text-align:center;font-size:12px;opacity:.7}
.hc2rb{position:absolute;left:0;right:0;bottom:17px;z-index:2;text-align:center;font-size:12px;line-height:1}
.hc2bar{position:absolute;left:5px;right:5px;bottom:3px;height:13px;border-radius:7px;background:#000a;overflow:hidden}
.hc2bar i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(#6ab0ff,#2d6fd6)}
.hc2bar.ok i{background:linear-gradient(#7dffa1,#23a650)}
.hc2bar b{position:relative;display:block;text-align:center;font-size:10.5px;line-height:13px}
.hc2lv{position:absolute;left:4px;top:4px;z-index:2;min-width:24px;height:24px;border-radius:12px;background:radial-gradient(#3a3270,#120c24);border:2px solid var(--tc);color:#fff;font-weight:900;font-size:13px;text-align:center;line-height:20px}
.hc2fac{position:absolute;right:4px;top:4px;z-index:2;width:22px;height:22px}
.hc2aw{position:absolute;right:4px;top:30px;z-index:2;background:linear-gradient(#ffe48a,#ff9d2e);color:#3a1800;font-size:10.5px;font-weight:900;border-radius:6px;padding:1px 4px}
.hc2dk{position:absolute;left:4px;top:32px;z-index:2;background:#23a650;color:#fff;font-size:10.5px;font-weight:900;border-radius:6px;padding:1px 4px}
.hc2up{position:absolute;left:50%;top:6px;transform:translateX(-50%);z-index:2;background:#ff5a5a;color:#fff;font-size:11px;font-weight:900;border-radius:8px;padding:1px 6px;animation:upb 1s ease-in-out infinite}
@keyframes upb{50%{transform:translateX(-50%) scale(1.12)}}
.hc2.indeck{outline:2px solid #7dffa1;outline-offset:-6px}
.hc2.lock .hc2nm{bottom:24px;opacity:.6}
.hs2none{grid-column:1/-1;text-align:center;opacity:.6;padding:30px;font-size:14px}
.hs2{display:flex;flex-direction:column}
/* v3.3 지휘관 화면 (장르 레퍼런스 지휘관 화면 참고: 큰 캐릭터 + 스킬 패널 + 하단 목록) */
.wl2{display:flex;flex-direction:column}
.wl2main{flex:1;display:flex;gap:16px;padding:6px 18px 0;min-height:0}
.wl2art{flex:none;width:300px;position:relative;display:flex;align-items:flex-end;justify-content:center}
.wl2art img{position:relative;height:330px;max-width:300px;object-fit:contain;filter:drop-shadow(0 6px 10px #000a);animation:cidle 2.6s ease-in-out infinite}
.wl2art.lock img{filter:brightness(.25) saturate(0)}
.wl2glow{position:absolute;left:10%;right:10%;bottom:0;height:60%;border-radius:50%;background:radial-gradient(var(--fc),#0000 65%);opacity:.35}
.wl2info{flex:1;display:flex;flex-direction:column;gap:6px;min-width:0;overflow:auto;padding-right:4px}
.wl2name{font-size:30px;font-weight:900;color:#ffd667;text-shadow:0 2px 0 #5a2a00,0 0 10px #000}
.wl2fac{font-size:15px;color:var(--fc);margin-left:6px;vertical-align:4px}
.wl2stat{font-size:15px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wl2stat .hrt{color:#ff4b5b}.wl2lv{background:#0007;border-radius:10px;padding:1px 8px;font-weight:900}
.wl2xp{width:140px;height:8px}
.wl2pas{font-size:14px;background:#0005;border-radius:10px;padding:6px 10px}
.wl2pas b{color:#9fd8ff;margin-right:4px}
.wl2sk{display:flex;flex-direction:column;gap:5px}
.wsk2{display:flex;gap:9px;align-items:center;background:linear-gradient(90deg,#2b2350e6,#16122ae6);border:1.5px solid #ffd66740;border-radius:12px;padding:6px 10px}
.wsk2.off{opacity:.45}
.wsk2 .wsi{flex:none;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#7a68d8,#2b2360);border:2px solid #ffd667;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:16px;color:#fff}
.wsk2.strk .wsi{background:radial-gradient(circle at 50% 35%,#e0704a,#5a1a10);border-color:#ffb28a}
.wsk2 b{font-size:15px;color:#ffd667}.wsk2 small{font-size:12px;opacity:.7}
.wsk2 p{margin:1px 0 0;font-size:13px;opacity:.9}
.wl2btn{display:flex;justify-content:flex-end;padding:2px 0 4px}
.wl2btn .btn{font-size:16px;padding:8px 22px}
.wcur{background:#23a650;border-radius:12px;padding:7px 18px;font-weight:900;font-size:15px}
.wlk{background:#0007;border-radius:12px;padding:7px 14px;font-size:14px}
.wl2list{flex:none;display:flex;gap:8px;justify-content:center;padding:6px 10px 8px;background:linear-gradient(#0000,#0009)}
.wl2th{position:relative;width:96px;height:78px;border-radius:12px;border:2.5px solid #ffffff30;background:radial-gradient(circle at 50% 20%,#3a3270,#120c24);overflow:hidden;cursor:pointer;padding:0;color:#fff;font-family:inherit}
.wl2th img{position:absolute;left:50%;top:-6px;height:150%;transform:translateX(-50%);object-fit:contain;object-position:top}
.wl2th span{position:absolute;left:0;right:0;bottom:2px;font-size:12px;font-weight:900;text-shadow:0 1px 2px #000;background:linear-gradient(#0000,#000c)}
.wl2th em,.wl2th i{position:absolute;right:3px;top:3px;font-style:normal;font-size:10.5px;font-weight:900;background:#000b;border-radius:6px;padding:0 4px}
.wl2th i{background:#23a650}
.wl2th.on{border-color:var(--fc);box-shadow:0 0 12px var(--fc);transform:translateY(-3px)}
.wl2th.lock img{filter:brightness(.25) saturate(0)}
</style>`);
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok',s.length-before);
