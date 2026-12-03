const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.split(a).join(b)};
// replace old blocks
{const a=s.indexOf("const STRIKE={");const b=s.indexOf("\nfunction wlLv(id)",a);if(a<0||b<0)throw new Error("blk1");s=s.slice(0,a)+fs.readFileSync("build/ws26.js","utf8").replace(/\n$/,"")+s.slice(b);}
{const u=s.indexOf("async function useWarlordSkill(target){",s.indexOf("for(const k in WARLORDS)WARLORDS[k].act="));const b=s.indexOf("\n}\n",u)+3;if(u<0)throw new Error("blk2");s=s.slice(0,u)+s.slice(b);}
// state init
rep("reels:null,wsUsed:0,strikeCd:0,targeting:false,","reels:null,targeting:false,");
rep("cfg=c;st=newState(c);BD=null;",`cfg=c;st=newState(c);BD=null;
  if(!c.eWl){const art=(c.eLook||'').startsWith('art:')?c.eLook.slice(4):'';const hit=Object.keys(WARLORDS).find(k=>WARLORDS[k].art===art);
    if(hit)c.eWl=hit;else{const fc={};(c.eDeck||[]).forEach(k=>{const f=V(k).fac;fc[f]=(fc[f]||0)+1});const mf=Object.keys(fc).sort((x,y)=>fc[y]-fc[x])[0]||'bastion';const L=FAC_WL[mf]||FAC_WL.bastion;c.eWl=L[(c.idx||0)%L.length]}}
  if(!c.eWlLv)c.eWlLv=c.mode==='arena'?Math.min(WL_MAX,1+Math.round(leagueIdx(save.trophies)*1.5)):c.mode==='stage'?Math.min(WL_MAX,1+Math.floor((c.idx||0)*.8)):4;
  st.ws={p:{used:0,ch:0,doneR:99},e:{used:0,ch:0,doneR:99}};`);
rep("    if(ui.strikeCd>0)ui.strikeCd--;\n","    if(wsTick('p'))toast('지휘관 일격 +1 (쌓인 '+wsOf('p').ch+'개)');\n");
rep("    await doFx(startTurnEffects(st,'e'));if(st.over)break;\n    refill(eHand,ePile,c.eLvs);","    await doFx(startTurnEffects(st,'e'));if(st.over)break;\n    wsTick('e');await enemyWsk();if(st.over)break;\n    refill(eHand,ePile,c.eLvs);");
rep("ui.wsUsed,ui.strikeCd,st.round,ui.targeting,descTxt","JSON.stringify(st.ws),st.round,ui.targeting,descTxt");
// buttons
rep("const lab=stt==='used'?'✓':stt==='lock'?'🔒':i===3&&stt==='wait'?ui.strikeCd:(stt==='wait'||stt==='queue')?wskTurn(i):'';","const lab=stt==='used'?'✓':stt==='lock'?'🔒':i===3?'×'+wsOf('p').ch:(stt==='wait'||stt==='queue')?wskTurn(i):'';");
rep("${big?`<small>${S.n}</small>`:''}</button>`}).join('')}","${big?`<small>${i===3?'일격 '+strikeDmg()+' 피해':S.n}</small>`:''}</button>`}).join('')}");
rep("stt==='wait'?(i===3?ui.strikeCd+'턴 뒤에 다시 쓸 수 있어요':wskTurn(i)+'턴부터 쓸 수 있어요'):'내 차례에 쓸 수 있어요'}</span>`","stt==='wait'?(i===3?'다음 내 턴에 1개 쌓여요':wskTurn(i)+'턴부터 쓸 수 있어요'):'내 차례에 쓸 수 있어요'}${i===3?'<br>쌓인 일격 '+wsOf('p').ch+'개 · 지금 쓰면 1개당 '+strikeDmg()+' 피해':''}</span>`");
// auto play: strike only when wanted
rep("if(wskState(curIdx())==='ready'&&!ui.casting){const S=curWsk();","if(wskState(curIdx())==='ready'&&!ui.casting&&(curIdx()!==3||wantStrike('p'))){const S=curWsk();");
// enemy pips in cmd panel + click info
rep("return `<div class=\"chp ${c.hp<=c.max*.3?'low':''}\"><span class=\"hrt\">♥</span>${c.hp}<small>/${c.max}</small></div>${cmdBody(art)}${synChips(side)}`;","return `<div class=\"chp ${c.hp<=c.max*.3?'low':''}\"><span class=\"hrt\">♥</span>${c.hp}<small>/${c.max}</small></div>${cmdBody(art)}${side==='e'?ewskHTML():''}${synChips(side)}`;");
rep("  app.querySelectorAll('.chip').forEach(c=>c.onclick=","  app.querySelectorAll('[data-ewsk]').forEach(c=>c.onclick=()=>{const i=+c.dataset.ewsk,S=wskAt(i,'e'),stt=wskState(i,'e');ui.info=`<b style=\"color:#ff9a8a\">적 ${i===3?'':'스킬 '+(i+1)+' · '}${S.n}</b><br>${S.d}<br><span style=\"opacity:.7\">${i===3?'쌓인 일격 '+wsOf('e').ch+'개':stt==='used'?'이미 씀':stt==='lock'?'적 지휘관 레벨이 낮아 잠김':stt==='ready'?'지금 쓸 수 있음':wskTurn(i,'e')+'턴부터'}</span>`;renderBattle()});\n  app.querySelectorAll('.chip').forEach(c=>c.onclick=");
// tutorial texts
rep("다 쓰고 나면 2턴마다 적 지휘관을 직접 때리는 지휘관 일격으로 바뀌어요.","다 쓰고 나면 매 턴 지휘관 일격이 1개씩 쌓여요. 늦게 쓸수록 1개당 피해가 커지니 모아 뒀다 한 번에 쓸 수도 있어요. 적 지휘관도 스킬을 써요!");
rep("덱에서 3장씩 들고","덱에서 4장씩 들고");
// warlord screen strike text
rep("<small>열린 스킬을 다 쓰면</small><br><span class=\"wsd\">적 지휘관에게 직접 2 피해, 2턴마다 반복</span>","<small>열린 스킬을 다 쓰면</small><br><span class=\"wsd\">매 턴 1개씩 쌓임. 1개당 적 지휘관에게 (1 + 턴÷4) 피해, 모아서 한 번에 써도 돼요</span>");
// hand 4
rep("while(hand.length<3&&pile.length)","while(hand.length<4&&pile.length)");
rep(".b2 .bbot2 .pilec{left:320px;bottom:16px}",".b2 .bbot2 .pilec{left:418px;bottom:16px}");
rep(".b2 .tip2{left:auto;right:216px;bottom:10px;width:300px;max-width:none}",".b2 .tip2{left:auto;right:216px;bottom:10px;width:240px;max-width:none}");
rep("const VERSION='v2.4.1 베타';","const VERSION='v2.5 베타';");
rep('</style>',`.b2 .ewsk{display:flex;gap:3px;margin-top:-4px;margin-bottom:4px;z-index:3}
.b2 .ewsk .ep{min-width:20px;height:20px;border-radius:10px;background:#16122a;border:1.5px solid #ff9a8a88;font-size:11px;line-height:17px;text-align:center;padding:0 3px;cursor:pointer}
.b2 .ewsk .ep.used{opacity:.45}.b2 .ewsk .ep.lock{opacity:.3}
.b2 .ewsk .ep.ready{border-color:#ff6b6b;box-shadow:0 0 8px #ff6b6b}
.b2 .ewsk .ep.strk{background:#5a1a10}
</style>`);
if(/ui\.wsUsed|ui\.strikeCd|summonP\(|wlCd\(/.test(s))throw new Error('leftover: '+s.match(/.{60}(ui\.wsUsed|ui\.strikeCd|summonP\(|wlCd\().{40}/)[0]);
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
