const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
rep("function cmdPanelHTML(side){\n  const c=st.cmd[side];\n  if(side==='p')return `<div class=\"pt\">${wlArt(st.wl in WARLORDS?st.wl:'asten')}</div><div class=\"nm\">${(WARLORDS[st.wl]||WARLORDS.asten).n}</div><div class=\"hpbar\"><i style=\"width:${c.hp/c.max*100}%\"></i><b>${c.hp} / ${c.max}</b></div>${synChips('p')}`;\n  return `<div class=\"pt\">${cmdPortrait(cfg.eLook)}</div><div class=\"nm\">${esc(cfg.eName)}</div>${cfg.passiveName?`<div class=\"sub\">${cfg.passiveName}</div>`:''}<div class=\"hpbar\"><i style=\"width:${c.hp/c.max*100}%\"></i><b>${c.hp} / ${c.max}</b></div>${synChips('e')}`;\n}",
"function lookArt(look){if(!look)return 'c_player';if(look.startsWith('art:'))return look.slice(4);return 'c_'+(CMD_ART[look]||'player')}\nfunction cmdBody(art){return `<div class=\"cbody\"><div class=\"cshadow\"></div><img src=\"assets/k_${art}.webp?v=${ASSET_V}\" alt=\"\" draggable=\"false\"></div>`}\nfunction cmdPanelHTML(side){\n  const c=st.cmd[side];\n  const hp=`<div class=\"hpbar\"><i style=\"width:${c.hp/c.max*100}%\"></i><b>${c.hp} / ${c.max}</b></div>`;\n  if(side==='p'){const W=WARLORDS[st.wl]||WARLORDS.asten;return `${cmdBody(W.art)}<div class=\"cplate\"><div class=\"nm\">${W.n}</div>${hp}${synChips('p')}</div>`}\n  return `${cmdBody(lookArt(cfg.eLook))}<div class=\"cplate\"><div class=\"nm\">${esc(cfg.eName)}</div>${cfg.passiveName?`<div class=\"sub\">${cfg.passiveName}</div>`:''}${hp}${synChips('e')}</div>`;\n}");
// body re-render only when HP etc changes: keep body element stable by separating? simple: compare html (already cached by BD.cpH)
// skill cast glow
rep("  const cp=document.getElementById('cmd-p');if(cp)skillCall(cp,W.act.n);","  const cp=document.getElementById('cmd-p');if(cp){skillCall(cp,W.act.n);const b=cp.querySelector('.cbody img');if(b)b.animate([{filter:'brightness(1)',transform:'scale(1)'},{filter:'brightness(2.2) drop-shadow(0 0 16px #ffd667)',transform:'scale(1.12) translateY(-6px)'},{filter:'brightness(1)',transform:'scale(1)'}],{duration:700})}");
// warlord screen full body
rep('<div class="wart">${wlArt(id)}</div>','<div class="wart"><img src="assets/k_${W.art}.webp?v=${ASSET_V}" alt=""></div>');
// preload
rep('"bg_lobby","bg_map",','"bg_lobby","bg_map","k_c_player","k_w_seraphine","k_w_orwan","k_w_maya","k_w_kardum","k_w_nox","k_c_rival1","k_c_rival2","k_c_goblin","k_c_swamp","k_c_beast","k_c_elf","k_c_flame","k_c_ice","k_c_knightc","k_c_storm","k_c_grave","k_c_dragonl","k_c_boss","k_c_boss2","k_c_boss3","k_c_boss4",');
rep("const VERSION='v1.2 베타';","const VERSION='v1.3 베타';");rep('const ASSET_V="12";','const ASSET_V="13";');
rep('</style>',`
/* v1.3 전신 지휘관 */
.battle.field .cmdp{background:none!important;border:0!important;box-shadow:none!important;justify-content:flex-end;padding:0 0 4px!important;gap:0!important;height:100%!important}
.cbody{position:relative;width:132px;height:196px;flex:none;margin-bottom:-14px;z-index:1;pointer-events:none}
.cbody img{position:absolute;left:0;right:0;bottom:6px;width:100%;height:100%;object-fit:contain;object-position:50% 100%;transform-origin:50% 100%;animation:cidle 2.2s ease-in-out infinite;filter:drop-shadow(0 3px 2px #000a)}
.cmdp.e .cbody img{transform:scaleX(-1);animation:cidleE 2.2s ease-in-out infinite}
@keyframes cidle{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.975) translateY(1px)}}
@keyframes cidleE{0%,100%{transform:scaleX(-1) scaleY(1)}50%{transform:scaleX(-1) scaleY(.975) translateY(1px)}}
.cshadow{position:absolute;left:20%;right:20%;bottom:2px;height:14px;border-radius:50%;background:#000a;filter:blur(3px)}
.cplate{position:relative;z-index:2;width:136px;background:linear-gradient(#2b2350f2,#16122af2);border:2px solid #ffd66788;border-radius:12px;padding:5px 4px 4px;display:flex;flex-direction:column;align-items:center;gap:3px;box-shadow:0 4px 12px #000a}
.cmdp.e .cplate{border-color:#ff8a7a99}
.cplate .nm{font-size:13px;text-align:center;line-height:1.1;max-width:128px}
.cplate .sub{font-size:10px;color:#ff8aa8}
.cplate .hpbar{width:122px!important}
.cmdp.shake .cbody img{filter:brightness(2.5) saturate(0) drop-shadow(0 0 6px #fff)}
.wart{width:100px!important;height:140px!important;background:radial-gradient(circle at 50% 70%,color-mix(in srgb,var(--fc) 40%,#1f1838),#1f1838 75%);display:flex;align-items:flex-end;justify-content:center}
.wart img{width:100%;height:100%;object-fit:contain;object-position:50% 100%}
</style>`);
fs.writeFileSync('index.html',s);new Function(s.split('<script>')[1].split('</script>')[0]);console.log('ok');
