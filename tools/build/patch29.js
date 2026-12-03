const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.split(a).join(b)};
rep("async function startArena(){",fs.readFileSync('build/tr29.js','utf8')+"async function startArena(){");
rep(`  <div class="setrow col"><span>저장 코드 (다른 기기로 옮기거나 백업할 때)</span><textarea id="stCode" readonly>\${encodeSave()}</textarea><button class="btn sm" id="stCopy">코드 복사</button></div>
  <div class="setrow col"><span>코드 불러오기</span><textarea id="stIn" placeholder="저장 코드를 붙여넣으세요"></textarea><button class="btn sm sub" id="stLoad">불러오기</button></div>`,
`  <div class="setrow col"><span>기기 이전 코드 <small style="opacity:.6">(구글 연동 없이 옮길 때 · 24시간 유효)</small></span>
   <div class="trrow"><b id="trCode" class="trcode">----·----</b><button class="btn sm" id="trMake">코드 만들기</button><button class="btn sm sub" id="trCopy" style="display:none">복사</button></div>
   <div class="trrow"><input id="trIn" maxlength="20" placeholder="받은 코드 8자리" class="trin" autocomplete="off"><button class="btn sm sub" id="trLoad">불러오기</button></div>
   <a href="#" id="trOff" class="troff">인터넷 없이 백업하기 (긴 코드)</a></div>`);
const a=s.indexOf("  m.querySelector('#stCopy').onclick=");const b=s.indexOf("\n",s.indexOf("  m.querySelector('#stLoad').onclick=")+5)+1;
if(a<0||b<=a)throw new Error('handlers');
s=s.slice(0,a)+`  m.querySelector('#trMake').onclick=async e=>{const bt=e.currentTarget;bt.disabled=true;bt.textContent='만드는 중...';try{const c=await makeTransfer();m.querySelector('#trCode').textContent=trFmt(c);m.querySelector('#trCopy').style.display='';bt.textContent='새로 만들기';toast('다른 기기 설정에서 이 코드를 입력하세요')}catch(err){toast('인터넷 연결을 확인해 주세요');bt.textContent='코드 만들기'}bt.disabled=false};
  m.querySelector('#trCopy').onclick=async()=>{const c=m.querySelector('#trCode').textContent;try{await navigator.clipboard.writeText(c)}catch(e){}toast('코드를 복사했어요: '+c)};
  m.querySelector('#trLoad').onclick=async()=>{const v=m.querySelector('#trIn').value;const c=trNorm(v);if(c.length===8){if(await redeemTransfer(c)){document.querySelectorAll('.modal').forEach(x=>x.remove());showLobby()}return}try{const o=decodeSave(v);if(!confirm('지금 진행 상황을 이 코드로 덮어쓸까요?'))return;applySaveObj(o);toast('불러왔어요');document.querySelectorAll('.modal').forEach(x=>x.remove());showLobby()}catch(e){toast('코드 8자리를 확인해 주세요')}};
  m.querySelector('#trOff').onclick=e=>{e.preventDefault();showBackupCode()};
`+s.slice(b);
rep("const VERSION='v2.7 베타';","const VERSION='v2.7.1 베타';");
rep('</style>',`.trrow{display:flex;gap:6px;align-items:center;justify-content:center;margin-top:6px}
.trcode{font-size:22px;letter-spacing:3px;color:#ffd667;background:#0006;border-radius:8px;padding:2px 12px;min-width:150px;text-align:center;font-family:monospace}
.trin{width:150px;font-family:monospace;font-size:16px;letter-spacing:2px;text-transform:uppercase;text-align:center;padding:5px 8px;border-radius:8px;border:1px solid #ffffff44;background:#0006;color:#fff}
.troff{display:block;text-align:center;margin-top:6px;font-size:11px;color:#9fd8ff;opacity:.75}
</style>`);
if(s.includes("#stCopy")||s.includes("#stLoad"))throw new Error('leftover');
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
