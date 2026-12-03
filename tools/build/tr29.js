/* ===================== 기기 이전 코드 (8자리, 24시간) ===================== */
const TR_AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function trNorm(c){return (c||'').toUpperCase().replace(/[^A-Z0-9]/g,'')}
function trFmt(c){return c.slice(0,4)+'-'+c.slice(4)}
async function makeTransfer(){const a=await fbAuth();
  for(let k=0;k<3;k++){const r8=crypto.getRandomValues(new Uint8Array(8));const code=[...r8].map(x=>TR_AB[x%32]).join('');
    const w=fsDoc('transfers/'+code,{data:encodeSave(),exp:Date.now()+24*3600*1000,owner:a.uid});w.currentDocument={exists:false};
    const r=await fbFetch(FB_BASE+':commit',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+a.tok},body:JSON.stringify({writes:[w]})},6000);
    if(r.ok){track('transfer_make',{});return code}}
  throw new Error('make')}
function applySaveObj(o){save=o;if(save.v===2){localStorage.setItem(SAVE_KEY,JSON.stringify(save));save=loadSave()}persist();localStorage.removeItem('lineparty_fbsig')}
async function redeemTransfer(code){
  const r=await fbFetch(FB_BASE+'/transfers/'+code,{},5000);if(r.status===404||r.status===403)return toast('코드를 찾을 수 없어요'),false;if(!r.ok)return toast('연결에 실패했어요'),false;
  const j=await r.json();const f=j.fields||{};if((fbDec(f.exp)||0)<Date.now())return toast('기간이 지난 코드예요 (24시간)'),false;
  let o;try{o=decodeSave(fbDec(f.data))}catch(e){return toast('코드 데이터가 올바르지 않아요'),false}
  if(!confirm('이 기기 진행을 받은 진행으로 바꿀까요?\n\n받을 진행: '+saveSummary(o)+'\n지금 기기: '+saveSummary(save)))return false;
  applySaveObj(o);try{const a=await fbAuth();fbFetch(FB_BASE+'/transfers/'+code,{method:'DELETE',headers:{Authorization:'Bearer '+a.tok}})}catch(e){}
  track('transfer_redeem',{});toast('진행을 옮겨 왔어요');return true}
function showBackupCode(){const m=modal(`<div class="ribbon">오프라인 백업 코드</div><div class="rw" style="font-size:12px;opacity:.8">인터넷 없이 보관하는 긴 코드예요. 메모장 같은 곳에 저장해 두세요.</div>
  <textarea id="bkCode" readonly style="width:100%;height:70px;font-size:10px">${encodeSave()}</textarea><div class="btns"><button class="btn sm" id="bkCopy">복사</button></div>
  <textarea id="bkIn" placeholder="긴 백업 코드를 붙여넣으세요" style="width:100%;height:50px;font-size:10px;margin-top:8px"></textarea><div class="btns"><button class="btn sm sub" id="bkLoad">불러오기</button><button class="btn sm sub" data-close>닫기</button></div>`);
  m.querySelector('.box').classList.add('wide');
  m.querySelector('#bkCopy').onclick=async()=>{const t=m.querySelector('#bkCode');t.select();try{await navigator.clipboard.writeText(t.value)}catch(e){document.execCommand('copy')}toast('복사했어요')};
  m.querySelector('#bkLoad').onclick=()=>{try{const o=decodeSave(m.querySelector('#bkIn').value);if(!confirm('지금 진행 상황을 이 코드로 덮어쓸까요?'))return;applySaveObj(o);toast('불러왔어요');document.querySelectorAll('.modal').forEach(x=>x.remove());showLobby()}catch(e){toast('코드가 올바르지 않아요')}}}
