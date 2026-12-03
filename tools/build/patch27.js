const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.split(a).join(b)};
rep("\nfunction startArena(){\n  ensureDeck();","\n"+fs.readFileSync('build/fb27.js','utf8')+"async function startArena(){\n  ensureDeck();");
// new tail of startArena
const a=s.indexOf("  const W=WL();const mm=document.createElement('div');mm.className='modal vsm';");const b=s.indexOf("\n}\n",a)+3;
s=s.slice(0,a)+`  const W=WL();const mm=document.createElement('div');mm.className='modal vsm';
  const enSide=(art,name,sub)=>\`<img src="assets/k_\${art}.webp?v=\${ASSET_V}"><b>\${esc(name)}</b><small>\${sub}</small>\`;
  mm.innerHTML=\`<div class="vsbox"><div class="vside me"><img src="assets/k_\${W.art}.webp?v=\${ASSET_V}"><b>\${esc(myNick())}</b><small>\${W.n} Lv\${wlLv()} · \${LEAGUES[li].n} 리그</small></div><div class="vsx">VS</div><div class="vside en searching"><div class="vsq">?</div><b>상대 찾는 중...</b><small>비슷한 트로피의 유저 덱을 찾고 있어요</small></div><div class="vstitle">대전 상대 찾는 중</div></div>\`;app.appendChild(mm);
  syncDeck();
  const opp=await findOpponentT(3500);
  let c;const en=mm.querySelector('.vside.en');en.classList.remove('searching');
  if(opp){const OW=WARLORDS[opp.wl];const oli=leagueIdx(opp.trophies||0);const elv2={};opp.deck.forEach(k=>elv2[k]=Math.max(1,Math.min(30,(opp.lvs[k]|0)||1)));
    const fc2={};opp.deck.forEach(id=>{const f=V(id).fac;fc2[f]=(fc2[f]||0)+1});const mf2=Object.entries(fc2).sort((x,y)=>y[1]-x[1])[0][0];
    en.innerHTML=enSide(OW.art,opp.name,\`<span class="ubadge">유저 덱</span> \${OW.n} Lv\${opp.wlLv} · \${LEAGUES[oli].n} 리그 · 주력 \${FAC[mf2].n}\`);
    c={mode:'arena',online:{uid:opp.uid,name:opp.name},eName:opp.name,eLook:'art:'+OW.art,eWl:opp.wl,eWlLv:Math.min(WL_MAX,opp.wlLv|0||1),eHp:OW.hp+((opp.wlLv|0||1)-1)+oli*2,eDeck:opp.deck.slice(),eLvs:elv2,noise:Math.max(1,10-li*1.2),pHp:wlHp()+li*2};
  }else{
    en.innerHTML=enSide(rArt,nm.replace('AI 도전자 · ',''),'AI 도전자 · 주력 '+FAC[mfv].n);
    c={mode:'arena',eName:nm,eLook:'art:'+rArt,eHp:20+li*2,eDeck:deck,eLvs:elv,noise:Math.max(1,10-li*1.2),pHp:wlHp()+li*2};
  }
  mm.querySelector('.vstitle').textContent='상대 발견!';sfx('whoosh');track('arena_match',{online:opp?1:0});
  setTimeout(()=>{mm.remove();startBattle(c)},1700);
}
`+s.slice(b);
// top bar names
rep("<span class=\"lgb\" style=\"--lc:${LEAGUES[li].c}\">${li+1}</span><b>${W.n}</b><small>Lv${wlLv(st.wl)}</small></div>","<span class=\"lgb\" style=\"--lc:${LEAGUES[li].c}\">${li+1}</span><b>${esc(myNick())}</b><small>${W.n} Lv${wlLv(st.wl)}</small></div>");
rep("`<small>${cfg.mode==='arena'?'AI 도전자':cfg.mode==='daily'?'오늘의 보스':'모험'}</small>`","`<small>${cfg.mode==='arena'?(cfg.online?'유저 덱 · '+((WARLORDS[cfg.eWl]||{}).n||'')+' Lv'+cfg.eWlLv:'AI 도전자'):cfg.mode==='daily'?'오늘의 보스':'모험'}</small>`");
// lobby sync
rep("function showLobby(){","function showLobby(){setTimeout(()=>syncDeck(),1200);");
// settings nickname
rep("  <div class=\"setrow\"><span>소리</span>","  <div class=\"setrow\"><span>닉네임 <small style=\"opacity:.6\">(대전 상대에게 보여요, 10자까지)</small></span><span style=\"display:flex;gap:6px\"><input id=\"stNick\" maxlength=\"10\" value=\"${esc(myNick())}\" style=\"width:120px;font-family:inherit;font-size:13px;padding:4px 8px;border-radius:8px;border:1px solid #ffffff44;background:#0006;color:#fff\"><button class=\"btn sm grn\" id=\"stNickSave\">저장</button></span></div>\n  <div class=\"setrow\"><span>소리</span>");
rep("  m.querySelector('#stRig').onclick=","  m.querySelector('#stNickSave').onclick=()=>{const v=m.querySelector('#stNick').value.trim();if(!nickOk(v))return toast('1~10자, 바른 말로 정해 주세요');save.nick=v;persist();syncDeck();toast('닉네임을 바꿨어요')};\n  m.querySelector('#stRig').onclick=");
// result screen tag for online
rep("const VERSION='v2.5 베타';","const VERSION='v2.6 베타';");
rep('</style>',`.vside.searching .vsq{width:150px;height:150px;border-radius:50%;margin-bottom:60px;display:flex;align-items:center;justify-content:center;font-size:80px;color:#ffd667;background:radial-gradient(circle,#3a2a6a,#120c24);border:3px dashed #ffd66788;animation:vsq 1s linear infinite}
@keyframes vsq{to{transform:rotate(360deg)}}
.ubadge{display:inline-block;background:#23a650;color:#fff;border-radius:6px;padding:0 5px;font-size:11px;margin-right:2px}
</style>`);
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
