const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
// helpers
rep("function validCells(st,side,card){","function makePile(deck){const p=deck.slice();for(let i=p.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[p[i],p[j]]=[p[j],p[i]]}return p}\nfunction refill(hand,pile,lvs){const added=[];while(hand.length<3&&pile.length){const k=pile.shift();const c={key:k,star:1,lv:lvs[k]||1};hand.push(c);added.push(c)}return added}\nfunction validCells(st,side,card){");
// player loop
rep("  const pDeck=save.deck.slice(),pLvs=playerLvs();","  const pDeck=save.deck.slice(),pLvs=playerLvs();const pPile=makePile(pDeck);const eHand=[],ePile=makePile(c.eDeck);ui.hand=[];ui.pile=pPile;");
rep("    await spinReels(drawHand(pDeck,pLvs));","    {const added=refill(ui.hand,pPile,pLvs);added.forEach(a=>a.fresh=1);ui.sel=ui.hand.length===1?0:-1;BD&&(BD.sig='');renderBattle();if(added.length)sfx('tick');await sleep(added.length?350:0);ui.hand.forEach(h=>delete h.fresh)}");
rep("같은 카드가 2~3장 나오면 ★로 합쳐져서 더 강해요.","덱에서 3장씩 들고, 1장을 내면 1장을 새로 뽑아요. 같은 영웅 위에 놓으면 ★로 합체해서 더 강해져요.");
rep("    if(act.type==='place'){const card=ui.hand[act.hi];ui.hand=[];ui.sel=-1;","    if(act.type==='place'){const card=ui.hand.splice(act.hi,1)[0];pPile.push(card.key);ui.sel=-1;");
rep("    else{ui.hand=[];renderBattle()}","    else{ui.sel=-1;renderBattle()}");
rep("    const eh=drawHand(c.eDeck,c.eLvs);\n    const pick=aiChoose(st,'e',eh.hand,c.noise);\n    if(pick){const card=eh.hand[pick.hi];","    refill(eHand,ePile,c.eLvs);\n    const pick=aiChoose(st,'e',eHand,c.noise);\n    if(pick){const card=eHand.splice(pick.hi,1)[0];ePile.push(card.key);");
// hand rendering: fresh card slide-in, pile counter
rep("<div class=\"card t${H.tier} ${i===ui.sel?'sel':''} ${c.star>1&&!ui.handShown?'merged':''}\" data-hi=\"${i}\">","<div class=\"card t${H.tier} ${i===ui.sel?'sel':''} ${c.fresh?'deal':''}\" data-hi=\"${i}\">");
rep("BD.bot.innerHTML=`<div class=\"desc\">${descTxt}</div><div class=\"hand\">${handArea}</div>","BD.bot.innerHTML=`<div class=\"desc\">${descTxt}</div><div class=\"hand\">${handArea}</div><div class=\"pilec\" title=\"남은 덱\"><div class=\"pileb\"></div><div class=\"pileb\"></div><div class=\"pileb\"><b>${(ui.pile||[]).length}</b></div><small>덱</small></div>");
rep("const sig=JSON.stringify([ui.reels,ui.hand,ui.sel,","const sig=JSON.stringify([(ui.pile||[]).length,ui.reels,ui.hand,ui.sel,");
// rules text
rep("<p><b>내 턴</b>: 슬롯 3칸이 돌아 덱에서 카드를 뽑아요. <b>같은 카드 2장이면 ★2, 3장이면 ★3</b>. 카드 1장을 칸에 놓으면 내 유닛 전원이 공격해요.</p>","<p><b>내 턴</b>: 덱 8장을 섞어 손에 3장을 들어요. 카드 1장을 칸에 놓으면 내 유닛 전원이 공격하고, 덱에서 1장을 새로 뽑아요. 낸 카드는 덱 맨 아래로 돌아가요.</p>");
// simulator uses piles
rep("  for(let g=0;g<n;g++){try{\n    const s=newState({eHp:S.hp});","  for(let g=0;g<n;g++){try{\n    const s=newState({eHp:S.hp});const pH=[],pP=makePile(save.deck),eH=[],eP=makePile(eD);");
rep("      let h=drawHand(save.deck,plv),p=aiChoose(s,'p',h.hand,2);if(p)place(s,'p',h.hand[p.hi],p.r,p.l);","      refill(pH,pP,plv);let p=aiChoose(s,'p',pH,2);if(p){const cc=pH.splice(p.hi,1)[0];pP.push(cc.key);place(s,'p',cc,p.r,p.l)}");
rep("      h=drawHand(eD,elv);p=aiChoose(s,'e',h.hand,eNoise??2);if(p)place(s,'e',h.hand[p.hi],p.r,p.l);","      refill(eH,eP,elv);p=aiChoose(s,'e',eH,eNoise??2);if(p){const cc=eH.splice(p.hi,1)[0];eP.push(cc.key);place(s,'e',cc,p.r,p.l)}");
rep("const VERSION='v1.3 베타';","const VERSION='v1.4 베타';");
rep('</style>',`
/* v1.4 손패 */
.card.deal{animation:deal .45s ease-out both}
@keyframes deal{0%{transform:translate(140px,10px) rotate(12deg) scale(.6);opacity:0}70%{transform:translate(-4px,-6px) rotate(-2deg) scale(1.04);opacity:1}100%{transform:none}}
.pilec{position:relative;width:62px;height:82px;flex:none;margin-left:4px;align-self:center}
.pileb{position:absolute;width:56px;height:74px;border-radius:9px;background:repeating-linear-gradient(45deg,#3b3168,#3b3168 6px,#2b2350 6px,#2b2350 12px);border:2px solid #ffd667;box-shadow:0 2px 6px #000a}
.pileb:nth-child(1){left:6px;top:0}.pileb:nth-child(2){left:3px;top:3px}.pileb:nth-child(3){left:0;top:6px;display:flex;align-items:center;justify-content:center}
.pileb b{font-size:22px;color:#ffe9a8;text-shadow:0 2px 0 #000}
.pilec small{position:absolute;left:0;right:0;bottom:-14px;text-align:center;font-size:10px;opacity:.75}
</style>`);
fs.writeFileSync('index.html',s);new Function(s.split('<script>')[1].split('</script>')[0]);console.log('ok',s.includes('spinReels(drawHand')?'still':'replaced');
