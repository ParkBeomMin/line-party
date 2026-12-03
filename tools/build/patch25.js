const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.split(a).join(b)};
rep("const WSK_LV=[1,3,6],WSK_TURN=[1,3,6];",`const WSK_LV=[1,3,6],WSK_TURN=[1,3,6];
const STRIKE={id:'strike',n:'지휘관 일격',d:'적 지휘관에게 직접 2 피해 (2턴마다 반복)',target:'none'};
function wskUnl(id){return WSK_LV.filter(v=>wlLv(id||st.wl)>=v).length}
function strikePhase(){return ui.wsUsed>=wskUnl()}
function curIdx(){return strikePhase()?3:ui.wsUsed}
function wskAt(i){return i===3?STRIKE:wskList(st.wl)[i]}`);
rep("function wskState(i){const id=st.wl,L=wskList(id);","function wskState(i){const id=st.wl,L=wskList(id);if(i===3){if(!strikePhase())return 'queue';return ui.strikeCd>0?'wait':'ready'}");
rep("function curWsk(){return wskList(st.wl)[Math.min(ui.wsUsed,2)]}","function curWsk(){return wskAt(curIdx())}");
s=s.split("wskState(ui.wsUsed)").join("wskState(curIdx())");
// strike branch
rep("  ui.targeting=false;ui.wsUsed++;renderBattle();await cutIn(",`  if(S.id==='strike'){ui.strikeCd=2;ui.targeting=false;renderBattle();
    const cp0=document.getElementById('cmd-p'),ce0=document.getElementById('cmd-e');if(cp0)rigPlay(cp0.querySelector('.cbody img'),'cast',600);skillCall(cp0,S.n);sfx('whoosh');await sleep(350/SPEED);
    if(ce0){strikeFx(ce0);burstFx(ce0,'')}hitCmd(st,'e',2+pw,fx,null);cleanup(st,fx);qp('skill');track('warlord_strike',{id:st.wl});sfx('cmd');
    doFx(fx).then(()=>{ui.casting=false;renderBattle();if(st.over&&ui.resolve)ui.resolve({type:'pass'})});return}
  ui.targeting=false;ui.wsUsed++;renderBattle();await cutIn(`);
// state + cooldown tick
rep("reels:null,wsUsed:0,targeting:false,","reels:null,wsUsed:0,strikeCd:0,targeting:false,");
rep("await doFx(startTurnEffects(st,'p'));if(st.over)break;\n","await doFx(startTurnEffects(st,'p'));if(st.over)break;\n    if(ui.strikeCd>0)ui.strikeCd--;\n");
rep("ui.wsUsed,st.round,ui.targeting,descTxt","ui.wsUsed,ui.strikeCd,st.round,ui.targeting,descTxt");
// buttons
const a=s.indexOf("function wskButtons(){");const b=s.indexOf("\nfunction autoPlay(){");
s=s.slice(0,a)+`function wskButtons(){const ci=curIdx();const idx=strikePhase()?[0,1,2,3]:[0,1,2];return idx.map(i=>{const S=wskAt(i),stt=wskState(i);const big=i===ci&&stt!=='used';
  const lab=stt==='used'?'✓':stt==='lock'?'🔒':i===3&&stt==='wait'?ui.strikeCd:(stt==='wait'||stt==='queue')?wskTurn(i):'';
  return \`<button class="wsk \${stt} \${big?'big':''} \${i===3?'strk':''} \${ui.targeting&&big?'tg':''}" data-wsk="\${i}" \${ui.phase!=='choose'&&stt==='ready'?'data-off="1"':''}><span class="wn">\${i===3?'⚔':i+1}</span>\${lab!==''?\`<b>\${lab}</b>\`:''}\${big?\`<small>\${S.n}</small>\`:''}</button>\`}).join('')}`+s.slice(b);
rep("const i=+b.dataset.wsk,S=wskList(st.wl)[i],stt=wskState(i);","const i=+b.dataset.wsk,S=wskAt(i),stt=wskState(i);");
rep("<b style=\"color:#ffd667\">스킬 ${i+1} · ${S.n}</b>","<b style=\"color:#ffd667\">${i===3?'':'스킬 '+(i+1)+' · '}${S.n}</b>");
rep("stt==='wait'?wskTurn(i)+'턴부터 쓸 수 있어요'","stt==='wait'?(i===3?ui.strikeCd+'턴 뒤에 다시 쓸 수 있어요':wskTurn(i)+'턴부터 쓸 수 있어요')");
// warlord screen
rep("<span class=\"wsd\">${S.d}</span></div>`).join('')}</div>","<span class=\"wsd\">${S.d}</span></div>`).join('')}<div class=\"strk\"><span class=\"wsn\">⚔</span><b>지휘관 일격</b> <small>열린 스킬을 다 쓰면</small><br><span class=\"wsd\">적 지휘관에게 직접 2 피해, 2턴마다 반복</span></div></div>");
rep("스킬은 3개, 한 판에 한 번씩 순서대로 써요.","스킬은 3개, 한 판에 한 번씩 순서대로 써요. 다 쓰고 나면 2턴마다 적 지휘관을 직접 때리는 지휘관 일격으로 바뀌어요.");
rep("const VERSION='v2.4 베타';","const VERSION='v2.4.1 베타';");
rep('</style>',`.wsk.strk.big:before{background-image:url(assets/i_sword.webp?v=9)}
.wsk.strk.ready{background:radial-gradient(circle at 50% 35%,#e0704a,#5a1a10);border-color:#ffb28a}
.wsl .strk{border:1px dashed #ffb28a88}
.wsl .strk .wsn{background:#ffb28a}
</style>`);
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
