// 전체화면(v3.44) 로직 테스트. index.html의 전체화면 블록과 화면 크기 함수만 떼어 vm에서 돌린다 (네트워크 없음)
// 실행: node tools/build/fs44-test.js
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const files=['index.html','en/index.html','ja/index.html'];
const UA={android:'Mozilla/5.0 (Linux; Android 14; SM-S911N) Chrome/143.0 Mobile Safari/537.36',iphone:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Version/18.0 Mobile/15E148 Safari/604.1',pc:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0 Safari/537.36'};
function env(file,o={}){
  const src=fs.readFileSync(__dirname+'/../../'+file,'utf8');
  const cut=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);if(i<0||j<0)throw new Error('block not found: '+a);return src.slice(i,j)};
  const code=cut('function fsWeb()','function fit()')+cut('function tryLandscape()','/* ==== /전체화면 ==== */');
  const D={},WL={};const add=m=>(k,f)=>{(m[k]=m[k]||[]).push(f)};const c={req:0,lock:0,fits:0,el:null,now:1e6,ss:o.ss||{}};
  const els={fsGo:{hidden:true},fsBtn:{hidden:true},wrap:{style:{}}};
  const de={};
  const document={documentElement:de,activeElement:null,get fullscreenElement(){return c.el},fullscreenEnabled:!!o.fs,addEventListener:add(D),getElementById:k=>els[k]};
  c.fire=(k,e)=>(D[k]||[]).forEach(f=>f(e||{}));c.win=k=>(WL[k]||[]).forEach(f=>f({}));
  if(o.fs)de.requestFullscreen=()=>{c.req++;if(o.deny&&o.evt){c.fire('fullscreenerror');return}if(o.deny)return {catch:f=>f(new Error('denied'))};c.el=de;c.fire('fullscreenchange');return {catch(){}}};
  const ctx={document,navigator:{userAgent:UA[o.ua||'android'],maxTouchPoints:o.ua==='pc'?0:5},matchMedia:()=>({matches:false}),
    sessionStorage:{getItem:k=>c.ss[k]||null,setItem:(k,v)=>{c.ss[k]=v},removeItem:k=>{delete c.ss[k]}},
    screen:'lobby', // 게임 전역 변수가 브라우저 screen을 가리는 실제 상황 그대로
   addEventListener:add(WL),inNativeApp:()=>!!o.app,fitSoon(){c.fits++},
    innerHeight:o.ih||360,scrollY:0,scrollTo(){},Date:{now:()=>c.now},Math};
  ctx.window={screen:{orientation:{lock(){c.lock++;return {catch(){}}}}}};if(o.vv)ctx.visualViewport=ctx.window.visualViewport={height:o.vv,scale:o.scale||1};
  vm.createContext(ctx);vm.runInContext(code,ctx);
  c.ctx=ctx;c.els=els;c.doc=document;c.touch=(sel,type)=>{c.now+=5000;c.fire('pointerup',{pointerType:type||'touch',target:{closest:q=>sel&&q.split(',').includes(sel)?{}:null}})};
  c.exit=()=>{c.el=null;c.fire('fullscreenchange')};return c}
let ok=0;const T=(n,f)=>{for(const x of files)f(x);ok++;console.log('ok  '+n)};
T('세로 진입: 버튼 보임, 누르면 전체화면 뒤 가로 고정',f=>{const c=env(f,{fs:1});assert.equal(c.els.fsGo.hidden,false);assert.equal(c.els.fsBtn.hidden,true);c.touch('#rotate');assert.equal(c.req,0);c.els.fsGo.onclick();assert.deepEqual([c.req,c.lock],[1,1]);assert.equal(c.els.fsGo.hidden,true)});
T('가로 진입: 첫 터치 한 번만 요청',f=>{const c=env(f,{fs:1});c.touch();c.touch();assert.deepEqual([c.req,c.lock],[1,1])});
T('마우스, 링크, 입력 칸으로는 켜지 않음',f=>{const c=env(f,{fs:1});c.touch(null,'mouse');c.touch('a');c.touch('input');assert.equal(c.req,0);c.touch();assert.equal(c.req,1)});
T('나가면 자동으로 안 켜고 작은 버튼만, 버튼으로 다시 켜짐',f=>{const c=env(f,{fs:1});c.touch();c.exit();assert.equal(c.els.fsBtn.hidden,false);c.touch();c.touch();assert.equal(c.req,1);c.now+=5000;c.els.fsBtn.onclick();assert.equal(c.req,2);assert.equal(c.lock,2);assert.equal(c.els.fsBtn.hidden,true)});
T('나간 뒤 새로고침해도 자동으로 안 켬',f=>{const c=env(f,{fs:1});c.touch();c.exit();const d=env(f,{fs:1,ss:c.ss});d.touch();assert.equal(d.req,0);assert.equal(d.els.fsBtn.hidden,false)});
T('페이지 이동으로 풀린 것은 나가기로 안 침',f=>{const c=env(f,{fs:1});c.touch();c.win('pagehide');c.exit();assert.equal(c.ss.lineparty_fs_off,undefined)});
T('거부하면 두 번까지만 시도하고 버튼도 숨김',f=>{const c=env(f,{fs:1,deny:1});for(let i=0;i<5;i++)c.touch();assert.equal(c.req,2);assert.equal(c.lock,0);assert.equal(c.els.fsBtn.hidden,true)});
T('세로에서 한 번 거부되면 시작 버튼을 숨기고 안내만, 가로로 돌리면 한 번 더 시도',f=>{const c=env(f,{fs:1,deny:1});assert.equal(c.els.fsGo.hidden,false);c.els.fsGo.onclick();assert.deepEqual([c.req,c.lock,c.els.fsGo.hidden,c.els.fsBtn.hidden],[1,0,true,true]);c.touch();assert.deepEqual([c.req,c.els.fsGo.hidden,c.els.fsBtn.hidden],[2,true,true])});
T('거부를 이벤트로만 알리는 브라우저도 같고, 한 번 거부를 두 번 세지 않음',f=>{const c=env(f,{fs:1,deny:1,evt:1});c.els.fsGo.onclick();assert.equal(c.els.fsGo.hidden,true);c.fire('fullscreenerror');assert.equal(c.els.fsBtn.hidden,true)});
T('거부 뒤 성공했다가 나가면 시작 버튼이 돌아옴',f=>{const o={fs:1,deny:1},c=env(f,o);c.els.fsGo.onclick();o.deny=0;c.touch();assert.equal(c.el!==null,true);c.exit();assert.equal(c.els.fsGo.hidden,false)});
T('성공 뒤 나간 사람: 한 번 거부되면 작은 버튼 유지, 두 번 거부되면 숨김',f=>{const o={fs:1},c=env(f,o);c.touch();assert.equal(c.el!==null,true);c.exit();assert.equal(c.els.fsBtn.hidden,false);o.deny=1;c.els.fsBtn.onclick();assert.deepEqual([c.req,c.els.fsBtn.hidden],[2,false]);c.els.fsBtn.onclick();assert.deepEqual([c.req,c.els.fsBtn.hidden],[3,true])});
T('미지원(아이폰): 버튼 없음, 오류 없음, 보이는 높이에 맞춤',f=>{const c=env(f,{ua:'iphone',ih:390,vv:331});c.touch();assert.deepEqual([c.req,c.els.fsGo.hidden,c.els.fsBtn.hidden],[0,true,true]);assert.equal(c.ctx.viewH(),331);assert.equal(c.els.wrap.style.height,'331px');c.doc.activeElement={tagName:'INPUT'};assert.equal(c.ctx.viewH(),390)});
T('앱과 PC: 요청, 버튼, 높이 모두 그대로',f=>{for(const o of [{fs:1,app:1,vv:300},{fs:1,ua:'pc',vv:300}]){const c=env(f,o);c.touch();assert.deepEqual([c.req,c.els.fsGo.hidden,c.els.fsBtn.hidden,c.ctx.viewH()],[0,true,true,360]);assert.equal(c.els.wrap.style.height,undefined)}});
console.log(ok+' passed (ko, en, ja 각각)');
