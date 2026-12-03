const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
// ===== 지휘관 레벨 =====
rep("function WL(){return WARLORDS[save.warlord]||WARLORDS.asten}",
"function WL(){return WARLORDS[save.warlord]||WARLORDS.asten}\nconst WL_MAX=10;\nfunction wlLv(id){save.wlx=save.wlx||{};return (save.wlx[id||save.warlord]||{lv:1}).lv}\nfunction wlXp(id){save.wlx=save.wlx||{};return (save.wlx[id||save.warlord]||{xp:0}).xp||0}\nfunction wlNeed(lv){return 40+lv*30}\nfunction wlHp(id){id=id||save.warlord;const W=WARLORDS[id]||WARLORDS.asten;return W.hp+(wlLv(id)-1)}\nfunction wlPow(id){return Math.floor((wlLv(id)-1)/3)}\nfunction wlCd(id){const W=WARLORDS[id]||WARLORDS.asten;return W.act.cd-(wlLv(id)>=WL_MAX?1:0)}\nfunction addWlXp(n){save.wlx=save.wlx||{};const id=save.warlord;const o=save.wlx[id]||(save.wlx[id]={lv:1,xp:0});let up=0;if(o.lv>=WL_MAX)return 0;o.xp+=n;while(o.lv<WL_MAX&&o.xp>=wlNeed(o.lv)){o.xp-=wlNeed(o.lv);o.lv++;up++}if(o.lv>=WL_MAX)o.xp=0;persist();return up}");
rep("startBattle({mode:'stage',idx:i,pHp:WL().hp,","startBattle({mode:'stage',idx:i,pHp:wlHp(),");
rep("startBattle({mode:'daily',pHp:WL().hp,","startBattle({mode:'daily',pHp:wlHp(),");
rep("pHp:WL().hp+li*2});","pHp:wlHp()+li*2});");
rep("hitUnit(st,target,3,fx)}","hitUnit(st,target,3+wlPow(st.wl),fx)}");
rep("hitUnit(st,target,5,fx)}","hitUnit(st,target,5+wlPow(st.wl),fx)}");
rep("target.atk=Math.max(0,target.atk-2);target.poison=Math.max(target.poison,2);fx.push({to:'u'+target.uid,txt:'공격 -2 · 독 2',k:'info'})","const pw=wlPow(st.wl);target.atk=Math.max(0,target.atk-2-pw);target.poison=Math.max(target.poison,2+pw);fx.push({to:'u'+target.uid,txt:'공격 -'+(2+pw)+' · 독 '+(2+pw),k:'info',fxk:'curse'})");
rep("laneUnits(st,'e',target).forEach(t=>{hitUnit(st,t,1,fx);if(t.hp>0)t.frozen=true})","laneUnits(st,'e',target).forEach(t=>{hitUnit(st,t,1+wlPow(st.wl),fx);if(t.hp>0){t.frozen=true;fx.push({to:'u'+t.uid,txt:'',k:'info',fxk:'ice'})}})");
rep("eachUnit(st,'p',u=>{const h=Math.min(2,u.max-u.hp);if(h>0){u.hp+=h;","eachUnit(st,'p',u=>{const h=Math.min(2+wlPow(st.wl),u.max-u.hp);if(h>0){u.hp+=h;");
rep("eachUnit(st,'p',u=>{u.atk+=1;fx.push({to:'u'+u.uid,txt:'공격 +1',k:'info'})})","eachUnit(st,'p',u=>{const a=1+(wlLv(st.wl)>=7?1:0);u.atk+=a;fx.push({to:'u'+u.uid,txt:'공격 +'+a,k:'info',fxk:'rage'})})");
rep("ui.skillCd=W.act.cd;ui.targeting=false;","ui.skillCd=wlCd(st.wl);ui.targeting=false;");
rep("<div class=\"wl\">체력 ${W.hp}</div>","<div class=\"wl\">Lv ${wlLv(id)}/${WL_MAX} · 체력 ${wlHp(id)}${un&&wlLv(id)<WL_MAX?`<div class=\"bar q\" style=\"height:6px;margin-top:2px\"><i style=\"width:${wlXp(id)/wlNeed(wlLv(id))*100}%\"></i></div><small style=\"opacity:.65\">경험치 ${wlXp(id)}/${wlNeed(wlLv(id))} · 3레벨마다 스킬 강화, 10레벨에 쿨타임 -1</small>`:''}</div>");
rep("  qp('kill',st.kills||0);if(st.fac4)qp('fac4');","  qp('kill',st.kills||0);if(st.fac4)qp('fac4');\n  const wxp=win?(cfg.mode==='daily'?50:30):10;const wup=addWlXp(wxp);");
rep("<div class=\"rrow\">${ico('coin','qi')}<span>골드</span><b class=\"cnt\" data-v=\"${gold}\">0</b></div>","<div class=\"rrow\">${ico('coin','qi')}<span>골드</span><b class=\"cnt\" data-v=\"${gold}\">0</b></div><div class=\"rrow\"><span style=\"font-size:16px\">⚔</span><span>${WL().n} 경험치</span><b class=\"cnt\" data-v=\"${wxp}\">0</b></div>");
rep("  m.querySelector('.box').classList.add('resbox');","  m.querySelector('.box').classList.add('resbox');\n  if(wup)setTimeout(()=>{banner(WL().n+' Lv'+wlLv()+'!');sfx('win')},900);");
rep("if(side==='p'){const W=WARLORDS[st.wl]||WARLORDS.asten;return `${cmdBody(W.art)}<div class=\"cplate\"><div class=\"nm\">${W.n}</div>","if(side==='p'){const W=WARLORDS[st.wl]||WARLORDS.asten;return `${cmdBody(W.art)}<div class=\"cplate\"><div class=\"nm\">${W.n} <small style=\"color:#ffd667\">Lv${wlLv(st.wl)}</small></div>");
// ===== 출석 =====
rep("function showEventInfo(){","const ATT=[{t:'gold',v:100,n:'골드 100'},{t:'gems',v:5,n:'보석 5'},{t:'chest',v:'wood',n:'나무 상자'},{t:'gold',v:200,n:'골드 200'},{t:'gems',v:10,n:'보석 10'},{t:'chest',v:'silver',n:'은 상자'},{t:'chest',v:'gold',n:'황금 상자'}];\nfunction attReady(){save.att=save.att||{day:0,last:0};return save.att.last!==dayKey()}\nfunction showAttendance(onDone){\n  save.att=save.att||{day:0,last:0};const ready=attReady();const cur=save.att.day%7;\n  const m=modal(`<div class=\"ribbon\">7일 출석 보상</div><div style=\"font-size:11px;opacity:.7;margin-top:-4px\">하루 한 번 받을 수 있어요. 7일째는 황금 상자!</div>\n  <div class=\"attgrid\">${ATT.map((a,i)=>{const done=i<cur||(!ready&&i===cur-1)||(!ready&&cur===0&&save.att.last&&i===6);const today=ready&&i===cur;\n    const icon=a.t==='gold'?ico('coin','ai'):a.t==='gems'?ico('gem','ai'):chestSVG(a.v);\n    return `<div class=\"att ${done?'done':''} ${today?'today':''}\"><div class=\"ad\">${i+1}일</div><div class=\"aico\">${icon}</div><div class=\"an\">${a.n}</div>${done?'<div class=\"ack\">✓</div>':''}</div>`}).join('')}</div>\n  <div class=\"btns\">${ready?'<button class=\"btn grn\" id=\"attGo\">오늘 보상 받기</button>':'<button class=\"btn sub\" disabled>내일 다시 와요</button>'}<button class=\"btn sub sm\" data-close>닫기</button></div>`,onDone);\n  m.querySelector('.box').classList.add('wide');\n  const g=m.querySelector('#attGo');if(g)g.onclick=()=>{const a=ATT[cur];save.att.last=dayKey();save.att.day=(cur+1)%7;persist();track('attendance',{day:cur+1});\n    if(a.t==='gold'){save.gold+=a.v;persist();sfx('coin');m.remove();toast(a.n+' 받았어요');onDone&&onDone()}\n    else if(a.t==='gems'){save.gems+=a.v;persist();sfx('coin');m.remove();toast(a.n+' 받았어요');onDone&&onDone()}\n    else{m.remove();openChestModal(a.v,onDone||showLobby)}};\n}\nfunction showEventInfo(){");
rep('      <button class="sbtn" id="bRule">${ico(\'map\')}<span>규칙</span></button>','      <button class="sbtn" id="bAtt">${ico(\'gift\')}<span>출석</span>${attReady()?\'<i class="dot"></i>\':\'\'}</button>\n      <button class="sbtn" id="bRule">${ico(\'map\')}<span>규칙</span></button>');
rep("bind('#bProf',showWarlords);bind('#bQuest',showQuests);","bind('#bProf',showWarlords);bind('#bAtt',()=>showAttendance(showLobby));bind('#bQuest',showQuests);");
// auto open once per day after lobby
rep("function showLobby(){\n  screen='lobby';ensureDaily();tickChests();","function showLobby(){\n  screen='lobby';ensureDaily();tickChests();\n  if(attReady()&&!window.__attShown){window.__attShown=1;setTimeout(()=>{if(screen==='lobby'&&!app.querySelector('.modal'))showAttendance(showLobby)},600)}");
// ===== 로딩 화면 =====
rep("ensureDaily();showLobby();\n</script>","(function boot(){\n  const L=document.createElement('div');L.id='loader';L.innerHTML='<div class=\"llogo\">라인 파티</div><div class=\"lbar3\"><i id=\"lprog\"></i></div><div class=\"ltip\" id=\"ltip\">영웅들을 깨우는 중...</div>';app.appendChild(L);\n  const tips=['같은 영웅 위에 놓으면 ★ 합체!','줄에 적이 없으면 지휘관을 바로 때려요','같은 진영 2기, 4기면 시너지가 켜져요','건물은 공격하지 않지만 줄을 막아줘요','근접은 앞쪽 두 열, 원거리는 뒤쪽 두 열'];document.getElementById('ltip').textContent='TIP · '+tips[Math.floor(Math.random()*tips.length)];\n  const imgs=window.__imgs||[];let done=0,fin=false;const total=imgs.length||1;\n  const finish=()=>{if(fin)return;fin=true;document.getElementById('lprog').style.width='100%';setTimeout(()=>{L.classList.add('out');setTimeout(()=>L.remove(),400)},200);ensureDaily();showLobby();app.appendChild(L)};\n  const tick=()=>{done++;const p=document.getElementById('lprog');if(p)p.style.width=Math.round(done/total*100)+'%';if(done>=total)finish()};\n  imgs.forEach(i=>{if(i.complete)tick();else{i.addEventListener('load',tick,{once:true});i.addEventListener('error',tick,{once:true})}});\n  setTimeout(finish,9000);\n})();\n</script>");
// ===== 튜토리얼 보강 =====
rep("    tutTip('pick',","    if(ui.hand.some(h=>V(h.key).cls==='building'))tutTip('bld','<b>건물 카드</b>건물은 어느 열에든 놓을 수 있어요. 공격은 안 하지만 줄을 막고 매 턴 효과를 내요.');\n    if(ui.skillCd===0&&st.round>=2)tutTip('wlskill','<b>지휘관 스킬</b>오른쪽 아래 둥근 버튼이 빛나면 지휘관 스킬을 쓸 수 있어요. 지휘관마다 스킬이 달라요.');\n    tutTip('pick',");
rep("  bind('#bk',showLobby);\n  app.querySelectorAll('[data-f]')","  if(save.bestLeague>=EVO_LEAGUE)tutTip('evo','<b>진화</b>같은 버전 카드를 모아 상위 등급 카드로 바꿀 수 있어요. 영웅을 눌러 진화 버튼을 확인하세요.');\n  bind('#bk',showLobby);\n  app.querySelectorAll('[data-f]')");
rep("const VERSION='v1.7 베타';","const VERSION='v1.8 베타';");
rep('</style>',`
/* v1.8 */
#loader{position:absolute;inset:0;z-index:999;background:radial-gradient(circle at 50% 40%,#3a2a6a,#0d0b16 75%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;transition:opacity .4s}
#loader.out{opacity:0}
.llogo{font-size:56px;background:linear-gradient(#fff6d0,#ffc547 55%,#e2741b);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 0 #5a2a00) drop-shadow(0 6px 14px #000);animation:bob 2.4s ease-in-out infinite}
.lbar3{width:360px;height:16px;border-radius:8px;background:#0008;border:2px solid #ffd66788;overflow:hidden}
.lbar3 i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd667,#ff9a3a);transition:width .2s}
.ltip{font-size:13px;opacity:.8}
.attgrid{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
.att{position:relative;background:#0006;border:2px solid #ffffff22;border-radius:12px;padding:6px 2px;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px}
.att .ad{font-size:12px;color:#ffe9a8}
.att .aico{height:40px;display:flex;align-items:center;justify-content:center}
.att .aico .ai{width:34px;height:34px;object-fit:contain}
.att .aico .cico{width:46px;height:36px}
.att.today{border-color:#7dffa1;background:#7dffa122;box-shadow:0 0 12px #7dffa1;animation:pulse2 1s infinite}
.att.done{opacity:.5}
.att .ack{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:30px;color:#7dffa1;text-shadow:0 2px 4px #000}
.att:nth-child(7){border-color:#ffd66788}
</style>`);
fs.writeFileSync('index.html',s);new Function(s.split('<script>')[1].split('</script>')[0]);console.log('ok');
