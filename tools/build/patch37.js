const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,110));s=s.split(a).join(b)};
rep("async function startArena(){",fs.readFileSync('build/sys37.js','utf8')+"async function startArena(){");
// stats with soulbind
rep("function baseStats(id,lv,star,rb){\n  const v=V(id);rb=rb|0;let a=v.atk?v.atk+Math.floor((lv-1)/2)+rb:0,h=v.hp+(lv-1)+2*rb;","function baseStats(id,lv,star,rb,sb){\n  const v=V(id);rb=rb|0;sb=sb|0;let a=v.atk?v.atk+Math.floor((lv-1)/2)+rb+Math.floor(sb/2):0,h=v.hp+(lv-1)+2*rb+2*sb;");
rep("const b=baseStats(card.key,card.lv,card.star,card.rb);const v=V(card.key);","const b=baseStats(card.key,card.lv,card.star,card.rb,card.sb);const v=V(card.key);");
rep("rb:card.rb|0,aw,side,","rb:card.rb|0,sb:card.sb|0,aw,side,");
rep("const b=baseStats(u.key,u.lv,u.star,u.rb);","const b=baseStats(u.key,u.lv,u.star,u.rb,u.sb);");
rep("function refill(hand,pile,lvs,rbs){","function refill(hand,pile,lvs,rbs,sbs){");
rep("rb:(rbs&&rbs[k])|0};","rb:(rbs&&rbs[k])|0,sb:(sbs&&sbs[k])|0};");
rep("refill(ui.hand,pPile,pLvs,playerRbs())","refill(ui.hand,pPile,pLvs,playerRbs(),playerSbs())");
rep("refill(eHand,ePile,c.eLvs,c.eRbs);","refill(eHand,ePile,c.eLvs,c.eRbs,c.eSbs);");
rep("const b=baseStats(c.key,c.lv,c.star,c.rb);","const b=baseStats(c.key,c.lv,c.star,c.rb,c.sb);");
rep("const st0=baseStats(id,o.lv,1,o.rb);","const st0=baseStats(id,o.lv,1,o.rb,sbOf(b));");
rep("  const rbBtn=m.querySelector('#dRb');if(rbBtn)rbBtn.onclick=()=>doReborn(id,m);","  const rbBtn=m.querySelector('#dRb');if(rbBtn)rbBtn.onclick=()=>doReborn(id,m);\n  const sbBtn=m.querySelector('#dSb');if(sbBtn)sbBtn.onclick=()=>doSoulbind(id);");
// detail: soulbind box after the description block (before buttons)
rep("<div class=\"dbtns\">","${sbHTML(id)}<div class=\"dbtns\">");
// online encode/decode/plausible
rep("+10*Math.min(5,ow.rb|0)});","+10*Math.min(5,ow.rb|0)+100*Math.min(SB_MAX,sbOf(baseOf(k)))});");
rep("const elv2={},erb2={};opp.deck.forEach(k=>{const raw=(opp.lvs[k]|0)||1;elv2[k]=Math.max(1,Math.min(MAX_LV,raw%10||1));erb2[k]=Math.min(5,Math.floor(raw/10))});","const elv2={},erb2={},esb2={};opp.deck.forEach(k=>{const raw=(opp.lvs[k]|0)||1;elv2[k]=Math.max(1,Math.min(MAX_LV,raw%10||1));erb2[k]=Math.min(5,Math.floor(raw/10)%10);esb2[k]=Math.min(SB_MAX,Math.floor(raw/100))});");
rep("eRbs:erb2,","eRbs:erb2,eSbs:esb2,");
rep("const raw=(o.lvs[k]|0)||1,lv=raw%10||1,rb=Math.floor(raw/10);","const raw=(o.lvs[k]|0)||1,lv=raw%10||1,rb=Math.floor(raw/10)%10,sbv=Math.floor(raw/100);if(sbv>(li>=SB_LEAGUE?SB_MAX:0))return false;");
// state max hp overrides
rep("cmd:{p:{hp:c.pHp||22,max:c.pHp||22},e:{hp:c.eHp,max:c.eHp}}","cmd:{p:{hp:c.pHp||22,max:c.pHpMax||c.pHp||22},e:{hp:c.eHp,max:c.eHpMax||c.eHp}}");
// endBattle
rep("let gold=0,gems=0,chest=null,chestFail=false,dT=0,unlocks=[],leagueUp=null,direct=null;","let gold=0,gems=0,chest=null,chestFail=false,dT=0,unlocks=[],leagueUp=null,direct=null,dustG=0,extraS='';");
rep("const wxp=win?(cfg.mode==='daily'?50:30):10;","const wxp=cfg.mode==='train'?0:win?(cfg.mode==='daily'?50:30):10;");
rep("    save.trophies=Math.max(0,save.trophies+dT);\n","    save.trophies=Math.max(0,save.trophies+dT);\n    if(save.season)save.season.best=Math.max(save.season.best|0,leagueIdx(save.trophies));\n");
rep("  }else{\n    if(win){if(bossLeft()>0){save.daily.wins++;direct='boss'}gold=30*gm}else gold=10*gm;\n  }","  }else if(SPECIAL_MODES.includes(cfg.mode)){const SR=specialEnd(win);gold=SR.gold;gems=SR.gems;dustG=SR.dust;extraS=SR.txt;\n  }else{\n    if(win){if(bossLeft()>0){save.daily.wins++;direct='boss'}gold=30*gm}else gold=10*gm;\n  }");
rep("  save.gold+=gold;save.gems+=gems;persist();\n  sfx(win?'win':'lose');","  save.gold+=gold;save.gems+=gems;addDust(dustG);persist();\n  sfx(win?'win':'lose');");
rep("  if(leagueUp)extra+=`<div style=\"font-size:15px;font-weight:900;color:${leagueUp.c}\">${leagueUp.n} 리그 승급!</div>`;","  if(leagueUp)extra+=`<div style=\"font-size:15px;font-weight:900;color:${leagueUp.c}\">${leagueUp.n} 리그 승급!</div>`;\n  extra+=extraS;");
rep("${gems?`<div class=\"rrow\">${ico('gem','qi')}<span>보석</span><b class=\"cnt\" data-v=\"${gems}\">0</b></div>`:''}</div>","${gems?`<div class=\"rrow\">${ico('gem','qi')}<span>보석</span><b class=\"cnt\" data-v=\"${gems}\">0</b></div>`:''}${dustG?`<div class=\"rrow\"><span class=\"dusti\" style=\"font-size:20px\">✦</span><span>영혼 가루</span><b class=\"cnt\" data-v=\"${dustG}\">0</b></div>`:''}</div>");
rep("const r=m.querySelector('#rRetry');if(r)r.onclick=go(()=>cfg.mode==='stage'?startStage(cfg.idx):startDaily());","const r=m.querySelector('#rRetry');if(r)r.onclick=go(()=>cfg.mode==='stage'?startStage(cfg.idx):SPECIAL_MODES.includes(cfg.mode)?specialAgain():startDaily());");
rep("${cfg.mode!=='arena'?'<button class=\"btn sub\" id=\"rRetry\">다시 하기</button>':''}","${cfg.mode!=='arena'?`<button class=\"btn sub\" id=\"rRetry\">${cfg.mode==='pit'&&save.dg&&save.dg.run?'다음 상대':cfg.mode==='tower'||cfg.mode==='raid'?'던전으로':'다시 하기'}</button>`:''}");
// battle top label
rep(":cfg.mode==='daily'?'오늘의 보스':'모험'}",":cfg.mode==='daily'?'오늘의 보스':({brawl:'난투',train:'연습',tower:'어둠의 탑',raid:'거신 레이드',pit:'핏빛 구덩이'})[cfg.mode]||'모험'}");
// lobby: nav, season button, remove boss side button
rep("      <button class=\"nav3\" id=\"bAdv\">${ico('map')}<span>모험 ${Math.min(save.cleared+1,STAGES.length)}/${STAGES.length}</span></button>","      <button class=\"nav3\" id=\"bAdv\">${ico('map')}<span>도전</span>${bossLeft()>0||brawlState().w<BRAWL_MAX?'<i class=\"dot\"></i>':''}</button>");
rep("bind('#bFight',startArena);bind('#bAdv',showStages);","bind('#bFight',startArena);bind('#bAdv',showChallenge);bind('#bSeason',showSeason);");
rep("      <button class=\"sbtn\" id=\"bBoss\">${ico('boss')}<span>오늘의 보스</span>${bossLeft()>0?'<i class=\"dot\"></i>':''}</button>\n","");
rep("      <button class=\"sbtn\" id=\"bAtt\">${ico('gift')}<span>출석</span>${attReady()?'<i class=\"dot\"></i>':''}</button>","      <button class=\"sbtn\" id=\"bAtt\">${ico('gift')}<span>출석</span>${attReady()?'<i class=\"dot\"></i>':''}</button>\n      <button class=\"sbtn\" id=\"bSeason\">${ico('trophy')}<span>시즌 ${seasonNo()}</span><small>${fmtDH(seasonLeft())}</small></button>");
rep("  screen='lobby';ensureDaily();tickChests();","  screen='lobby';ensureDaily();tickChests();checkSeason();");
// warlord switching keeps squads
rep("sfx('merge');save.warlord=b.dataset.pick;persist();","sfx('merge');setWarlord(b.dataset.pick);");
rep("save.wl[k]=true;save.warlord=k;persist();","save.wl[k]=true;setWarlord(k);");
// hero screen squad tabs
rep("  <div class=\"hs2filter\">","  <div class=\"sqrow\"><span>부대</span>${Object.keys(WARLORDS).filter(k=>wlUnlocked(k)).map(k=>{const K=WARLORDS[k];const busy=expOf(k);return `<button class=\"sqtab ${k===save.warlord?'on':''} ${busy?'busy':''}\" data-sq=\"${k}\" style=\"--fc:${FAC[K.fac].c}\"><img src=\"assets/k_${K.art}.webp?v=${ASSET_V}\">${K.n}${busy?' · 원정':''}</button>`}).join('')}<small>지휘관마다 부대가 따로 저장돼요</small></div>\n  <div class=\"hs2filter\">");
rep("  bind('#fOwn',()=>{heroOwned=!heroOwned;showHeroes()});\n  app.querySelectorAll('[data-auto]')","  bind('#fOwn',()=>{heroOwned=!heroOwned;showHeroes()});\n  app.querySelectorAll('[data-sq]').forEach(b=>b.onclick=()=>{const k=b.dataset.sq;if(k===save.warlord)return;if(expOf(k))return toast('원정 중인 지휘관이에요');sfx('merge');setWarlord(k);toast(WARLORDS[k].n+' 부대로 바꿨어요');showHeroes()});\n  app.querySelectorAll('[data-auto]')");
// resource bar with dust
rep("function resBar(){return `<div class=\"cur\"><span class=\"cpill\">${ico('coin','ci2')}<b>${save.gold}</b></span><span class=\"cpill\">${ico('gem','ci2')}<b>${save.gems}</b></span></div>`}","function resBar(){return `<div class=\"cur\"><span class=\"cpill\"><span class=\"dusti\">✦</span><b>${save.dust|0}</b></span><span class=\"cpill\">${ico('coin','ci2')}<b>${save.gold}</b></span><span class=\"cpill\">${ico('gem','ci2')}<b>${save.gems}</b></span></div>`}");
// shop dust pack
rep("    {id:'coins',t:null,n:'골드 꾸러미',d:'골드 500',cost:30,cur:'gem'},","    {id:'coins',t:null,n:'골드 꾸러미',d:'골드 500',cost:30,cur:'gem'},\n    {id:'dust',t:null,n:'영혼 가루 꾸러미',d:'영혼 가루 40 (영혼 결속용)',cost:25,cur:'gem'},");
rep("${it.t?chestSVG(it.t):`<div style=\"height:76px;display:flex;align-items:center\">${ico(it.cur==='ad'?'gem':'coin','shico')}</div>`}","${it.t?chestSVG(it.t):it.id==='dust'?'<div style=\"height:76px;display:flex;align-items:center;font-size:54px\" class=\"dusti\">✦</div>':`<div style=\"height:76px;display:flex;align-items:center\">${ico(it.cur==='ad'?'gem':'coin','shico')}</div>`}");
rep("    if(it.id==='coins'){save.gold+=500;persist();sfx('coin');toast('골드 500');showShop();return}","    if(it.id==='coins'){save.gold+=500;persist();sfx('coin');toast('골드 500');showShop();return}\n    if(it.id==='dust'){addDust(40);persist();sfx('coin');toast('영혼 가루 40');showShop();return}");
// guide
rep("['환생','황금 리그부터, Lv8 영웅을 환생시키면 Lv1로 돌아가는 대신 별이 하나 채워지고 공격 +1, 체력 +2를 영구로 받아요.']]}","['환생','황금 리그부터, Lv8 영웅을 환생시키면 Lv1로 돌아가는 대신 별이 하나 채워지고 공격 +1, 체력 +2를 영구로 받아요.'],['영혼 결속','은빛 리그부터. 다른 영웅 2명을 정해진 레벨까지 키우고 영혼 가루를 쓰면, 그 영웅의 모든 버전이 영구로 강해져요 (최대 4번).']]}");
rep("['매일','일일 퀘스트, 일일 특가, 요일 이벤트, 오늘의 보스, 출석, 보급 창고.']]}","['시즌','14일마다 시즌이 바뀌어요. 시즌 최고 리그에 따라 보상을 받고, 700을 넘는 트로피는 절반이 줄어요. 전체 랭킹도 볼 수 있어요.'],['부대','지휘관마다 덱이 따로 저장돼요. 부대 화면 위에서 바꿔요.'],['난투·연습','난투는 져도 트로피를 잃지 않는 대전 (하루 보상 5번). 연습은 내 부대끼리 붙여 보는 모드예요.'],['시련의 던전','매주 바뀌어요. 어둠의 탑(층 오르기), 거신 레이드(피해 누적), 핏빛 구덩이(체력이 이어지는 연전).'],['매일','일일 퀘스트, 일일 특가, 요일 이벤트, 오늘의 보스, 출석, 보급 창고.']]}");
rep("const VERSION='v3.4 베타';","const VERSION='v3.5 베타';");
rep('</style>',`/* v3.5 */
.dusti{color:#c9a7ff;text-shadow:0 0 6px #a37bff}
.chgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:6px}
.chcard{position:relative;height:150px;border-radius:16px;border:2.5px solid var(--cc);background:radial-gradient(circle at 50% 30%,#3a3270,#15122c);color:#fff;font-family:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;box-shadow:0 4px 0 #0008,0 0 14px color-mix(in srgb,var(--cc) 30%,transparent)}
.chcard .chico{width:54px;height:54px}.chcard b{font-size:19px;color:var(--cc)}.chcard small{font-size:13px;opacity:.85;padding:0 8px;text-align:center}
.chcard .dot{position:absolute;top:8px;right:8px}
.dgwrap{max-width:640px;margin:0 auto}
.dgtabs{display:flex;gap:6px;align-items:center;margin:4px 0 8px}.dgtabs span{background:#0006;border-radius:12px;padding:4px 12px;font-size:13px;opacity:.5}.dgtabs span.on{background:#c77dff;color:#fff;opacity:1;font-weight:900}.dgtabs small{margin-left:auto;font-size:12.5px;opacity:.7}
.dgcard{background:linear-gradient(#2b2350,#16122a);border:2px solid #c77dff88;border-radius:16px;padding:12px 16px;text-align:center}
.dgcard h3{margin:0;color:#e0b8ff;font-size:22px}.dgcard p{margin:4px 0 8px;font-size:14px;opacity:.85}
.dgbig{font-size:40px;font-weight:900;color:#ffd667;text-shadow:0 3px 0 #5a2a00}
.dgboss{display:flex;flex-direction:column;align-items:center;gap:4px}.dgboss img{height:130px;filter:drop-shadow(0 0 12px #ff4b4b)}
.sn2{display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:left}
.snrw,.snrk{background:#0005;border-radius:12px;padding:8px 10px;max-height:230px;overflow:auto}
.snrw b,.snrk b{color:#ffd667;font-size:14px}
.snrw>div{display:flex;flex-direction:column;padding:3px 6px;border-radius:8px;font-size:13px}.snrw>div.on{background:#ffd66733;outline:1.5px solid #ffd667}
.snrw small{font-size:11.5px;opacity:.8}
.rklist>div{display:flex;align-items:center;gap:6px;font-size:13px;padding:2px 4px;border-radius:6px}.rklist>div.me{background:#23a65055}
.rklist .rk{width:22px;text-align:center;font-weight:900;color:#ffd667}.rklist small{opacity:.6;font-size:11.5px}.rklist>div>span:last-child{margin-left:auto}
.trlist{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:6px 0}
.trsq{width:110px;height:120px;border-radius:12px;border:2px solid #ffd66766;background:radial-gradient(circle at 50% 25%,#3a3270,#15122c);color:#fff;font-family:inherit;position:relative;overflow:hidden;cursor:pointer}
.trsq img{position:absolute;left:50%;top:-4px;height:120%;transform:translateX(-50%)}.trsq b{position:absolute;left:0;right:0;bottom:18px;font-size:14px;text-shadow:0 1px 2px #000}.trsq small{position:absolute;left:0;right:0;bottom:3px;font-size:11.5px;opacity:.8}
.sqrow{display:flex;align-items:center;gap:5px;padding:4px 14px 0;flex-wrap:wrap}.sqrow>span{font-size:13px;font-weight:900;color:#ffd667}.sqrow small{font-size:11.5px;opacity:.6;margin-left:4px}
.sqtab{display:inline-flex;align-items:center;gap:4px;height:28px;padding:0 9px 0 2px;border-radius:14px;border:1.5px solid #ffffff30;background:#0006;color:#fff;font-family:inherit;font-size:12.5px;font-weight:800;cursor:pointer;overflow:hidden}
.sqtab img{width:24px;height:24px;object-fit:cover;object-position:top;border-radius:50%;background:#2b2350}
.sqtab.on{border-color:var(--fc);background:color-mix(in srgb,var(--fc) 35%,#000);box-shadow:0 0 8px var(--fc)}.sqtab.busy{opacity:.5}
.sbbox{background:#0005;border:1.5px solid #a37bff66;border-radius:10px;padding:6px 10px;margin:4px 0;font-size:13px}
.sbbox>b{color:#c9a7ff}.sbg i{font-style:normal;color:#ffffff33;font-size:14px}.sbg i.on{color:#c9a7ff;text-shadow:0 0 6px #a37bff}
.sbreq{display:flex;align-items:center;gap:8px;margin-top:4px}.sbreq>div{display:flex;align-items:center;gap:4px;opacity:.55}.sbreq>div.ok{opacity:1}
.sbp{width:30px;height:30px;border-radius:7px;overflow:hidden}.sbp .pt{width:100%;height:100%}.sbreq button{margin-left:auto}
</style>`);
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
