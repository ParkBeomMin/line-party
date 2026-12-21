// 크리스마스 선물(v3.42) 로직 테스트 + 보석 계산. 네트워크를 쓰지 않는다 (index.html의 크리스마스 블록만 떼어 vm에서 돌림)
// 실행: TZ=Asia/Seoul node tools/build/xmas42-test.js
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync(__dirname+'/../../index.html','utf8');
const cut=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);if(i<0||j<0)throw new Error('block not found: '+a);return src.slice(i,j)};
const line=k=>{const i=src.indexOf(k);if(i<0)throw new Error('line not found: '+k);return src.slice(i,src.indexOf('\n',i))};
const XM=cut('/* ==== 크리스마스 선물','/* ==== /크리스마스 선물 ==== */');
const CODE=[line('function dayKey('),cut('const CHESTS={','// 아레나 승리 상자'),cut('const EVENTS=[','\n];')+'\n];',
  line('function todayEvent()'),line('function ev(id)'),line('function chestSec('),line('function expMins('),line('const AD_LIMIT='),XM].join('\n');

function env(y,m,d,h=10,mi=0){
  const RealDate=Date;let now=new RealDate(y,m-1,d,h,mi).getTime();
  class FakeDate extends RealDate{constructor(...a){if(a.length)super(...a);else super(now)}static now(){return now}}
  const ctx={Date:FakeDate,Math,JSON,Array,Object,String,Number,console,
    save:{gold:0,gems:0,dust:0,trophies:7,att:{day:3,last:1}},ga:[],toasts:[],chests:[],ads:[],app:false,
    persist(){},track(e,p){ctx.ga.push([e,p])},toast(t){ctx.toasts.push(t)},sfx(){},addDust(n){ctx.save.dust=(ctx.save.dust|0)+n},
    openChestModal(t,after){ctx.chests.push(t);after()},inNativeApp(){return ctx.app},
    showRewardAd(kind,label,cb){ctx.ads.push(kind);cb()},adW:(a,b)=>a};
  vm.createContext(ctx);
  vm.runInContext(CODE+'\nthis.API={XMAS,XMAS_REW,xmasOn,xmasRush,xmasState,xmasReady,xmasCanAd,xmasClaim,xmasAd,xmasSnow,todayEvent,ev,chestSec,expMins,CHESTS,AD_LIMIT,dayKey}',ctx);
  ctx.set=(y,m,d,h=10,mi=0)=>{now=new RealDate(y,m-1,d,h,mi).getTime()};return ctx}

let ok=0;const T=(n,f)=>{f();ok++;console.log('ok  '+n)};
const nop=()=>{};

T('기획 수치: 7칸 골드300/가루40/은/보석5/골드500/황금/영웅',()=>{const A=env(2026,12,22).API;
  assert.deepEqual(A.XMAS,{start:20261222,end:20261231,rush:[1224,1225]});
  assert.deepEqual(A.XMAS_REW.map(a=>a.t+':'+a.v),['gold:300','dust:40','chest:silver','gems:5','gold:500','chest:gold','chest:epic'])});

T('기간 시작 전(12/21 23:59): 화면·버프 모두 숨김, 저장 안 만듦',()=>{const c=env(2026,12,21,23,59),A=c.API;
  assert.equal(A.xmasOn(),false);assert.equal(A.xmasReady(),false);assert.equal(A.xmasSnow(),'');assert.equal(A.xmasCanAd(),false);
  A.xmasClaim(nop);assert.equal(c.save.gold,0);assert.equal(c.save.xmas,undefined);assert.equal(c.ga.length,0);
  assert.notEqual((A.todayEvent()||{}).id,'santa')});

T('첫날(12/22 00:00): 1칸 받기, 같은 날 두 번째는 안 됨',()=>{const c=env(2026,12,22,0,0),A=c.API;
  assert.equal(A.xmasOn(),true);assert.ok(A.xmasSnow().includes('xsnow'));assert.equal(A.xmasReady(),true);
  A.xmasClaim(nop);assert.equal(c.save.gold,300);assert.deepEqual(c.save.xmas,{y:2026,n:1,last:20261222,ad:0});
  assert.equal(A.xmasReady(),false);A.xmasClaim(nop);assert.equal(c.save.gold,300);assert.equal(c.save.xmas.n,1);
  assert.deepEqual(c.ga,[['xmas_claim',{slot:1,t:'gold'}]])});

T('하루 두 번 접속(아침·밤): 칸은 1개만',()=>{const c=env(2026,12,23,8),A=c.API;A.xmasClaim(nop);c.set(2026,12,23,22,30);
  assert.equal(A.xmasReady(),false);A.xmasClaim(nop);assert.equal(c.save.xmas.n,1)});

T('자정 넘김(23:59 → 00:00): 다음 칸 열림',()=>{const c=env(2026,12,22,23,59),A=c.API;A.xmasClaim(nop);assert.equal(A.xmasReady(),false);
  c.set(2026,12,23,0,0);assert.equal(A.xmasReady(),true);A.xmasClaim(nop);assert.equal(c.save.dust,40);assert.equal(c.save.xmas.n,2);assert.equal(c.save.xmas.last,20261223)});

T('7칸 순서대로 지급, 8일째부터는 없음 (하루 이틀 빠져도 7칸)',()=>{const c=env(2026,12,22),A=c.API;
  const days=[22,23,25,26,28,29,30,31];for(const d of days){c.set(2026,12,d);A.xmasClaim(nop)}
  assert.equal(c.save.xmas.n,7);assert.equal(c.save.gold,800);assert.equal(c.save.dust,40);assert.equal(c.save.gems,5);
  assert.deepEqual(c.chests,['silver','gold','epic']);assert.equal(c.ga.filter(g=>g[0]==='xmas_claim').length,7)});

T('기간 끝(12/31 23:59 됨, 1/1 00:00 숨김) + 다음 해 표로 바꾸면 새로 시작',()=>{const c=env(2026,12,31,23,59),A=c.API;assert.equal(A.xmasOn(),true);A.xmasClaim(nop);
  c.set(2027,1,1,0,0);assert.equal(A.xmasOn(),false);assert.equal(A.xmasReady(),false);assert.equal(A.xmasSnow(),'');
  A.XMAS.start=20271222;A.XMAS.end=20271231;c.set(2027,12,22);assert.equal(A.xmasReady(),true);A.xmasState();assert.deepEqual(c.save.xmas,{y:2027,n:0,last:0,ad:0})});

T('12/24·25 산타 러시: 골드 러시+상자 축제 둘 다, 12/23·26은 요일 이벤트',()=>{const c=env(2026,12,24),A=c.API;
  for(const d of [24,25]){c.set(2026,12,d);assert.equal(A.todayEvent().id,'santa');assert.equal(A.ev('goldrush'),true);assert.equal(A.ev('chestfest'),true);
    assert.equal(A.ev('trophy'),false);assert.equal(A.chestSec('gold',{sec:10800}),5400);assert.equal(A.expMins({min:60}),30)}
  c.set(2026,12,23);assert.equal(A.todayEvent().id,'cards');assert.equal(A.ev('goldrush'),false); // 12/23 수요일
  c.set(2026,12,26);assert.equal(A.todayEvent().id,'chestfest');assert.equal(A.ev('goldrush'),false); // 12/26 토요일
  c.set(2027,12,24);assert.notEqual(A.todayEvent().id,'santa')}); // 기간 밖 12/24는 버프 없음

T('광고 2배: 앱에서만, 골드·가루만, 하루 1번, 웹은 숨김',()=>{const c=env(2026,12,22),A=c.API;
  A.xmasClaim(nop);assert.equal(A.xmasCanAd(),false); c.app=true;assert.equal(A.xmasCanAd(),true);
  A.xmasAd(nop);A.xmasAd(nop);assert.equal(c.save.gold,600);assert.deepEqual(c.ads,['xmas']);assert.equal(c.save.xmas.ad,20261222);
  assert.deepEqual(c.ga.filter(g=>g[0]==='xmas_ad'),[['xmas_ad',{slot:1,t:'gold'}]]);
  c.set(2026,12,23);assert.equal(A.xmasCanAd(),false); // 오늘 선물 받기 전엔 없음
  A.xmasClaim(nop);assert.equal(A.xmasCanAd(),true);A.xmasAd(nop);assert.equal(c.save.dust,80);
  c.set(2026,12,24);A.xmasClaim(nop);assert.equal(A.xmasCanAd(),false); // 은 상자
  c.set(2026,12,25);A.xmasClaim(nop);assert.equal(A.xmasCanAd(),false);assert.equal(c.save.gems,5); // 보석
  c.set(2026,12,26);A.xmasClaim(nop);assert.equal(A.xmasCanAd(),true);c.app=false;assert.equal(A.xmasCanAd(),false)});

T('광고 횟수는 AD_LIMIT의 다른 종류와 따로(xmas:1)',()=>{const A=env(2026,12,22).API;assert.equal(A.AD_LIMIT.xmas,1);
  assert.deepEqual([A.AD_LIMIT.chest,A.AD_LIMIT.trophy,A.AD_LIMIT.gems,A.AD_LIMIT.gold,A.AD_LIMIT.pass],[6,3,3,5,6])});

T('기존 저장 키는 그대로 (xmas만 추가)',()=>{const c=env(2026,12,22),A=c.API;const before=JSON.stringify(c.save.att);
  A.xmasClaim(nop);assert.deepEqual(Object.keys(c.save),['gold','gems','dust','trophies','att','xmas']);assert.equal(JSON.stringify(c.save.att),before)});

console.log(`\n${ok}개 통과\n`);

// ---------------- 보석 계산 ----------------
const A=env(2026,12,22).API,CH=A.CHESTS,avg=t=>(CH[t].gems[0]+CH[t].gems[1])/2,mx=t=>CH[t].gems[1];
const direct=A.XMAS_REW.filter(a=>a.t==='gems').reduce((s,a)=>s+a.v,0);
const chests=A.XMAS_REW.filter(a=>a.t==='chest').map(a=>a.v);
const exp=chests.reduce((s,t)=>s+avg(t),0),max=chests.reduce((s,t)=>s+mx(t),0);
console.log(`보석: 직접 ${direct} + 상자 기대 ${exp} (${chests.map(t=>t+' '+avg(t)).join(', ')}) = ${direct+exp} / 상한 20`);
console.log(`최악(상자 보석 최대): ${direct+max} / 20 · 광고 2배는 골드·가루만이라 보석 추가 0`);
assert.ok(direct+exp<=20);assert.ok(direct+max<=20);
