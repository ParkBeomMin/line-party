// 시즌 길(v3.41) 로직 테스트 + 수치 시뮬레이션. 네트워크·Firestore를 쓰지 않는다 (index.html의 시즌 길 블록만 떼어 vm에서 돌림)
// 실행: node tools/build/pass41-test.js
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync(__dirname+'/../../index.html','utf8');
const cut=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);if(i<0||j<0)throw new Error('block not found: '+a);return src.slice(i,j)};
const PASS=cut('/* ==== 시즌 길','/* ==== /시즌 길 ==== */');
const line=k=>{const i=src.indexOf(k);return src.slice(i,src.indexOf('\n',i))};
const CODE=[line('const DAY=864e5,SEASON_EPOCH'),line('function seasonNo()'),line('function seasonLeft()'),line('function dayKey('),cut('const CHESTS={','// 아레나 승리 상자'),cut('const QUEST_POOL=[','\n];')+'\n];',line('const ATT2='),line('const SEASON_REWARD='),PASS].join('\n');

function env(nowMs){
  const RealDate=Date;let now=nowMs;
  class FakeDate extends RealDate{constructor(...a){if(a.length)super(...a);else super(now)}static now(){return now}}
  const ctx={Date:FakeDate,Math,JSON,Array,Object,String,Number,console,
    save:{gold:0,gems:0,dust:0},cfg:{mode:'arena'},st:{},ga:[],toasts:[],chests:[],
    persist(){},track(e,p){ctx.ga.push([e,p])},toast(t){ctx.toasts.push(t)},sfx(){},addDust(n){ctx.save.dust+=n},
    openChestModal(t,after,opt){ctx.chests.push(t);ctx.opts=(ctx.opts||[]);ctx.opts.push(opt||null);after()},rr:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),inNativeApp(){return ctx.app},app:false,
    showRewardAd(kind,label,cb){ctx.adKinds=(ctx.adKinds||[]);ctx.adKinds.push(kind);cb()},adW:(a,b)=>a};
  vm.createContext(ctx);vm.runInContext(CODE+'\nthis.API={chestCash,PASS_AD_DUST,passState,passLv,passAdd,passBattle,passLeft,passWarn,passCanAd,passClaim,passAd,PASS_REW,SEASON_EPOCH,SEASON_LEN,DAY,seasonNo,CHESTS,QUEST_POOL,ATT2,SEASON_REWARD,dayKey}',ctx);
  ctx.setNow=t=>{now=t};return ctx}

let ok=0;const T=(n,f)=>{f();ok++;console.log('ok  '+n)};
const E=env(0).API;const S0=E.SEASON_EPOCH,SL=E.SEASON_LEN,DAY=E.DAY;
const kstMid=(y,m,d)=>Date.UTC(y,m-1,d)-9*36e5; // KST 자정 (서버 TZ와 무관하게 쓰려고 dayKey는 로컬 기준)


T('보상표: 30칸, 5칸마다 상자, 보석 직접 지급 합계 ≤ 40',()=>{const R=E.PASS_REW;assert.equal(R.length,30);
  const ch=R.map((a,i)=>a.t==='chest'?(i+1)+':'+a.v:null).filter(Boolean);assert.deepEqual(ch,['5:wood','10:silver','15:silver','20:gold','25:gold','30:epic']);
  const gem=R.filter(a=>a.t==='gems').reduce((s,a)=>s+a.v,0);assert.ok(gem<=40,gem)});

T('전투 포인트: 승리 10, 패배 4, 모의전·항복 0',()=>{const c=env(S0+3*DAY),A=c.API;
  c.cfg.mode='arena';assert.equal(A.passBattle(true).n,10);assert.equal(A.passBattle(false).n,4);
  c.cfg.mode='train';assert.equal(A.passBattle(true),null);
  c.cfg.mode='stage';c.st.gaveUp=true;assert.equal(A.passBattle(false),null);c.st.gaveUp=false;
  for(const m of ['stage','daily','brawl','twist','tower','raid','pit']){c.cfg.mode=m;assert.ok(A.passBattle(true).n>0,m)}
  assert.equal(c.save.pass.pts,14+70)});

T('하루 전투 상한 120 (넘는 판은 0, 상한 표시), 퀘스트는 상한 밖',()=>{const c=env(S0+3*DAY),A=c.API;c.cfg.mode='arena';
  let sum=0;for(let k=0;k<15;k++){const r=A.passBattle(true);sum+=r.n}assert.equal(sum,120);
  const r=A.passBattle(true);assert.equal(r.n,0);assert.equal(r.cap,1);
  assert.equal(A.passAdd(15,'quest').n,15);assert.equal(c.save.pass.pts,135)});

T('자정 지나면 하루 상한 다시 열림 (포인트는 유지)',()=>{const t=S0+3*DAY+2*36e5;const c=env(t),A=c.API;c.cfg.mode='arena';
  for(let k=0;k<12;k++)A.passBattle(true);assert.equal(A.passBattle(true).n,0);
  const d0=new Date(t);c.setNow(new Date(d0.getFullYear(),d0.getMonth(),d0.getDate()+1,0,0,1).getTime());
  assert.equal(A.passBattle(true).n,10);assert.equal(c.save.pass.dayPts,10);assert.equal(c.save.pass.pts,130)});

T('시즌 경계: 다음 시즌이 되면 초기화',()=>{const c=env(S0+SL-1000),A=c.API;c.cfg.mode='arena';A.passAdd(400,'quest');
  const sn=c.save.pass.sn;assert.equal(A.passLv(),10);A.passClaim(0,()=>{});
  c.setNow(S0+SL+1000);assert.equal(A.passLv(),0);assert.equal(c.save.pass.sn,sn+1);assert.deepEqual(c.save.pass.got,[])});

T('받기: 연 칸만, 한 번만. 상자는 상자 열기로',()=>{const c=env(S0+DAY),A=c.API;A.passAdd(200,'quest');assert.equal(A.passLv(),5);
  assert.equal(A.passLeft(),5);A.passClaim(5,()=>{});assert.equal(c.save.pass.got.length,0);
  for(let i=0;i<5;i++)A.passClaim(i,()=>{});A.passClaim(0,()=>{});
  assert.equal(c.save.pass.got.length,5);assert.deepEqual(c.chests,['wood']);assert.equal(A.passLeft(),0);
  assert.equal(c.save.gems,2);assert.equal(c.save.gold,100+150);assert.equal(c.save.dust,15)});

T('광고 한 번 더: 앱에서만, 받은 상자 칸만, 칸마다 1번, 종류는 pass',()=>{const c=env(S0+DAY),A=c.API;A.passAdd(400,'quest');
  for(let i=0;i<10;i++)A.passClaim(i,()=>{});
  assert.equal(A.passCanAd(4),false); c.app=true; assert.equal(A.passCanAd(4),true);assert.equal(A.passCanAd(3),false);assert.equal(A.passCanAd(14),false);
  A.passAd(4,()=>{});A.passAd(4,()=>{});assert.deepEqual(c.adKinds,['pass']);assert.equal(A.passCanAd(4),false);assert.deepEqual(c.chests,['wood','silver','wood'])});

T('광고 한 번 더 상자: 보석 0, 골드·룬 가루는 더',()=>{const c=env(S0+DAY),A=c.API;c.app=true;A.passAdd(1200,'quest');
  for(let i=0;i<30;i++)A.passClaim(i,()=>{});c.opts=[];for(const i of [4,9,14,19,24,29])A.passAd(i,()=>{});
  assert.equal(c.opts.length,6);assert.ok(c.opts.every(o=>o&&o.noGems),'passAd must pass noGems');
  for(const t of ['wood','silver','gold','epic'])for(let k=0;k<300;k++){const n=A.chestCash(t,{noGems:1}),b=A.chestCash(t);
    assert.equal(n.gems,0);assert.ok(n.dust>0);assert.ok(n.gold>=Math.round(A.CHESTS[t].gold[0]*1.5));assert.equal(b.dust,0)}});

T('마감 2일 전 + 안 받은 칸 있으면 알림',()=>{const c=env(S0+SL-3*DAY),A=c.API;A.passAdd(80,'quest');assert.equal(A.passWarn(),false);
  c.setNow(S0+SL-2*DAY+1000);assert.equal(A.passWarn(),true);A.passClaim(0,()=>{});A.passClaim(1,()=>{});assert.equal(A.passWarn(),false)});

T('GA: pass_point, pass_claim, pass_ad',()=>{const c=env(S0+DAY),A=c.API;c.app=true;A.passAdd(200,'quest');for(let i=0;i<5;i++)A.passClaim(i,()=>{});A.passAd(4,()=>{});
  const ev=new Set(c.ga.map(x=>x[0]));for(const e of ['pass_point','pass_claim','pass_ad'])assert.ok(ev.has(e),e)});

T('기존 저장 키는 그대로 (pass만 추가)',()=>{const c=env(S0+DAY);c.save={gold:1,gems:2,dust:3,trophies:5};c.API.passState();assert.deepEqual(Object.keys(c.save),['gold','gems','dust','trophies','pass'])});

console.log(`\n${ok}개 통과\n`);

// ---------------- 수치 시뮬레이션 (14일 한 시즌) ----------------
const avg=a=>(a[0]+a[1])/2,CH=E.CHESTS;
const chestGem=t=>avg(CH[t].gems);
const qGemAvg=E.QUEST_POOL.reduce((s,q)=>s+q.gems,0)/E.QUEST_POOL.length;
const R=E.PASS_REW;
function season({battlesDay,winRate,questsDay}){let pts=0;for(let d=0;d<14;d++){const b=Math.min(120,battlesDay*(winRate*10+(1-winRate)*4));pts+=b+questsDay*15}
  const lv=Math.min(30,Math.floor(pts/40));let reach=null,p=0;for(let d=0;d<14;d++){p+=Math.min(120,battlesDay*(winRate*10+(1-winRate)*4))+questsDay*15;if(reach===null&&p>=1200)reach=d+1}
  const direct=R.slice(0,lv).filter(a=>a.t==='gems').reduce((s,a)=>s+a.v,0),cg=R.slice(0,lv).filter(a=>a.t==='chest').reduce((s,a)=>s+chestGem(a.v),0);
  return {pts:Math.round(pts),lv,reach,direct,chestGems:+cg.toFixed(1),total:+(direct+cg).toFixed(1)}}
// 지금 보석 수입 (광고 보석 제외, 14일): 퀘스트 + 출석 + 아레나 승리 상자 + 퀘스트 보너스 은 상자 + 시즌 보상(은빛~황금 가정)
const winChestGem=[['wood',56],['silver',30],['gold',10],['epic',3],['legend',1]].reduce((s,[t,p])=>s+chestGem(t)*p/100,0);
const attGem14=E.ATT2.filter(a=>a.t==='gems').reduce((s,a)=>s+a.v,0)/30*14;
function base({battlesDay,winRate,questsDay,arenaShare,li}){const q=questsDay*qGemAvg*14*(8/7);const wins=Math.min(battlesDay*winRate*arenaShare,6)*14;
  const bonus=questsDay>=3?chestGem('silver')*14:0;return +(q+attGem14+wins*winChestGem+bonus+E.SEASON_REWARD(li).gems).toFixed(1)}
const P1={name:'매일 다 하는 유저 (하루 15판·퀘스트 3개)',battlesDay:15,winRate:.5,questsDay:3,arenaShare:.6,li:3};
const P2={name:'하루 3판 유저 (퀘스트 2개 자연 완료)',battlesDay:3,winRate:.5,questsDay:2,arenaShare:.7,li:2};
const P3={name:'하루 3판 유저 (퀘스트 안 받음)',battlesDay:3,winRate:.5,questsDay:0,arenaShare:.7,li:2};
const P4={name:'퀘스트만 + 하루 6판',battlesDay:6,winRate:.5,questsDay:3,arenaShare:.6,li:2};
for(const p of [P1,P4,P2,P3]){const s=season(p),b=base(p);console.log(`${p.name}\n  시즌 포인트 ${s.pts} → ${s.lv}/30칸${s.reach?' ('+s.reach+'일째 30칸)':''}\n  패스 보석: 직접 ${s.direct} + 상자 기대값 ${s.chestGems} = ${s.total}\n  지금 보석 수입(광고 제외) ≈ ${b} → 늘어나는 비율 ${(s.total/b*100).toFixed(1)}%`)}
const adGold=R.filter(a=>a.t==='chest').reduce((s,a)=>s+avg(CH[a.v].gold)*1.5,0),adDust=R.filter(a=>a.t==='chest').reduce((s,a)=>s+E.PASS_AD_DUST[a.v],0);
console.log(`\n광고 한 번 더 6칸 전부: 보석 +0 (시즌 패스 보석 최대 32.5 유지), 골드 기대 +${Math.round(adGold)}, 룬 가루 +${adDust}`);
console.log(`참고: 광고 보석(하루 3회×5) 받는 앱 유저는 수입이 +210이라 비율이 더 낮아요.`);
