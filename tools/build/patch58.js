const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.replace(a,b)};
R("const VERSION='v3.17 베타';","const VERSION='v3.18 베타';");
R("function myNick(){",`/* ===================== 베타 테스터 보상 (플레이 비공개 테스트 앱) ===================== */
const APP_BETA=true; // 정식 출시 버전에서 false 로 바꾸면 새로 시작하는 사람은 테스터가 아님 (이미 시작한 테스터는 계속 진행)
function betaN(){return save.beta?save.beta.days.length:0}
function betaTick(){if(!inNativeApp())return null;if(!save.beta){if(!APP_BETA)return null;save.beta={days:[],got:{}}}const B=save.beta;B.got=B.got||{};const d=dayKey();if(!B.days.includes(d)){B.days.push(d);if(B.days.length>40)B.days=B.days.slice(-40)}const n=B.days.length,out=[];
  if(!B.got[1]){B.got[1]=1;save.gems+=300;out.push(1)}
  if(n>=7&&!B.got[7]){B.got[7]=1;queuePick(2,1,'베타 테스터 7일 보상');out.push(7)}
  if(n>=14&&!B.got[14]){B.got[14]=1;B.title=1;queuePick(3,1,'베타 테스터 14일 보상');out.push(14)}
  persist();return out}
function betaChip(){if(!save.beta)return '';return save.beta.title?'<span class="btchip t">초기 테스터</span>':'<span class="btchip">β 테스터 '+Math.min(14,betaN())+'/14일</span>'}
function betaModal(got){if(screen!=='lobby')return;if(document.querySelector('.modal'))return void setTimeout(()=>betaModal(got),800);
  const n=Math.min(14,betaN());const rows=[[1,'첫 실행','보석 300 + 황금 상자'],[7,'7일째','영웅 카드 선택권'],[14,'14일째','전설 카드 선택권 + 초기 테스터 칭호']];
  const m=modal(\`<div class="ribbon">베타 테스터 보상</div><div class="rw">라인 파티 앱 테스트에 참여해 주셔서 고마워요!<br><small style="opacity:.75">앱을 켠 날짜가 쌓이면 보상을 받아요 · 지금 \${n}/14일</small></div>
   <div class="btlist">\${rows.map(([d,a,b])=>\`<div class="\${save.beta.got[d]?'on':''} \${got.includes(d)?'now':''}"><b>\${a}</b><span>\${b}</span><i>\${save.beta.got[d]?'✓':d+'일'}</i></div>\`).join('')}</div>
   <div class="btns"><button class="btn" id="btOk">\${got.includes(1)?'황금 상자 열기':'받기'}</button></div>\`);
  sfx('fanfare');m.querySelector('#btOk').onclick=()=>{m.remove();if(got.includes(1))openChestModal('gold',showLobby);else showLobby()}}
function myNick(){`);
R("  screen='lobby';ensureDaily();tickChests();checkSeason();","  screen='lobby';ensureDaily();tickChests();checkSeason();{const bt=betaTick();if(bt&&bt.length)setTimeout(()=>betaModal(bt),500)}");
R("<div class=\"pname\">${WL().n} <small style=\"opacity:.7\">지휘관 변경 ›</small></div>","<div class=\"pname\">${WL().n} ${betaChip()||'<small style=\"opacity:.7\">지휘관 변경 ›</small>'}</div>");
R("trophies:Math.max(0,Math.min(20000,save.trophies|0)),v:VERSION};","trophies:Math.max(0,Math.min(20000,save.trophies|0)),v:VERSION+(save.beta&&save.beta.title?' ·β':'')};");
R("en.innerHTML=enSide(OW.art,opp.name,`<span class=\"ubadge\">유저 덱</span>","en.innerHTML=enSide(OW.art,opp.name,`${String(opp.v||'').includes('·β')?'<span class=\"btchip t\">초기 테스터</span> ':''}<span class=\"ubadge\">유저 덱</span>");
const i=s.indexOf('</style>');
s=s.slice(0,i)+`
.btchip{display:inline-block;font-size:11px;line-height:1.3;padding:1px 7px;border-radius:8px;background:#3a8cff33;color:#9fd0ff;border:1px solid #6fb2ff88;vertical-align:middle;white-space:nowrap}
.btchip.t{background:linear-gradient(90deg,#ffb84d55,#ff7ad955);color:#ffe7a8;border-color:#ffd66799}
.btlist{display:flex;flex-direction:column;gap:6px;margin:4px 0;text-align:left}
.btlist>div{display:flex;align-items:center;gap:10px;padding:7px 12px;border-radius:10px;background:#ffffff0d;border:1px solid #ffffff18}
.btlist>div b{width:58px;color:#ffd667;font-weight:400}.btlist>div span{flex:1}.btlist>div i{font-style:normal;opacity:.6;font-size:12px}
.btlist>div.on{background:#2fbf5a22;border-color:#2fbf5a66}.btlist>div.on i{color:#7dffa1;opacity:1}
.btlist>div.now{box-shadow:0 0 0 2px #ffd667aa inset}
`+s.slice(i);
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
