// 전투 준비 잠금(v3.43.1) 테스트. index.html의 실제 함수를 떼어 vm에서 돌린다 (네트워크 없음)
// 실행: node tools/build/prep-test.js [index.html 경로]   수정 전 코드는 경로로 넘겨 실패를 확인한다
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const file=process.argv[2]||__dirname+'/../../index.html';
const src=fs.readFileSync(file,'utf8');
const cut=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+a.length);if(i<0||j<0)throw new Error('block not found: '+a);return src.slice(i,j)};
const opt=(a,b)=>src.includes(a)?cut(a,b):'';
const from=n=>src.includes('async function '+n)?'async function '+n:'function '+n;
const CODE=[
  'let TWIST=null,HANDMAX=4,BGEN=0;',opt('/* ==== 전투 준비 잠금','/* ==== /전투 준비 잠금 ==== */'),
  cut('function startStage(','\nfunction startDaily('),cut('function startDaily(','\n}\n')+'\n}',
  cut(from('startBrawl('),'const TWISTS='),cut('function startDungeon(','const SPECIAL_MODES='),cut('const SPECIAL_MODES=','\n'),
  cut('function specialAgain(','\n'),cut(from('startArena('),'\n/* ====='),
  'let st=null,cfg=null,ui=null;',cut('async function startBattle(','\n}\n')+'\n}'
].join('\n');
const tick=()=>new Promise(r=>setImmediate(r));
const settle=async()=>{for(let i=0;i<30;i++)await tick()};

function env(mode,o={}){
  const D={ds:1,wk:1,mode,floor:1,raidLv:1,raidHp:500,pitBest:0,run:null,tries:3};
  // loads: preloadBattle을 원하는 때에 끝내거나 실패시킨다
  const ctx={console,Math,JSON,Object,Array,Number,String,Promise,D,ga:[],ends:0,renders:0,loads:[],modals:[],goBtn:null,opp:null,DS:10,ASSET_V:1,MAX_LV:9,SB_MAX:9,WL_MAX:9,LANES:4,MAX_ROUND:30,screen:'dungeon',
    save:{trophies:0,deck:['a_0'],owned:{a_0:{lv:1}},dg:D,stats:{w:0,l:0},bestLeague:0,warlord:'w',autoOn:false},
    setTimeout:(f)=>setImmediate(f),
    STAGES:[{n:'s0',deck:['a'],lv:1,hp:10,cmd:'x',t:0},{n:'s1',deck:['a'],lv:1,hp:10,cmd:'x',t:0}],
    HEROES:{a:{fac:'bastion'}},FAC_KEYS:['bastion','bastion','bastion'],FAC:{bastion:{n:'f',c:'#fff'}},LEAGUES:[{un:['a'],n:'L'}],START_OWNED:['a'],RIVAL_ART:['r'],BOSS_PASSIVES:[{id:'p',n:'p',d:'p'}],
    WARLORDS:{w:{art:'w',n:'w'}},FAC_WL:{bastion:['w']},TW:{id:o.twist||'wall',n:'t',d:'t'},BOSS_SIG:new Proxy({},{get:()=>({n:'',d:''})}),
    preloadBattle:()=>new Promise((res,rej)=>ctx.loads.push({res,rej})),
    findOpponentT:async()=>{if(ctx.oppFail)throw new Error('find');return null},
    track:(e,p)=>ctx.ga.push([e,p]),endBattle:()=>{ctx.ends++},renderBattle:()=>{ctx.renders++;vm.runInContext('st.over=true;st.timeout=true',ctx)},
    newState:()=>({over:false,round:1,cmd:{p:{hp:1},e:{hp:1}}}),
    ensureDungeon:()=>D,ensureDeck(){},ensureDaily(){},persist(){},syncDeck(){},sfx(){},toast(){},banner(){},bgmStart(){},tryLandscape(){},endPose:async()=>{},koFx:async()=>{},sleep:async()=>{},
    makePile:d=>d.slice(),playerLvs:()=>({}),playerRbs:()=>({}),playerSbs:()=>({}),V:()=>({fac:'bastion'}),toVid:b=>b+'_0',baseOf:id=>id.split('_')[0],lvMap:()=>({}),avgLv:()=>1,aiDeck:()=>['a_0'],
    mulberry:()=>()=>.1,dayKey:()=>1,bossLeft:()=>1,leagueIdx:()=>0,wlHp:()=>200,wlHpAt:()=>200,wlLv:()=>1,WL:()=>({art:'w',n:'w'}),raidMax:()=>1300,rnd:()=>0,rr:a=>a,sbOf:()=>0,myNick:()=>'me',esc:x=>x,cmdPortrait:()=>'',chaosDeck:()=>['a_0'],twistToday:()=>ctx.TW,
    showDungeon(){},showTraining(){}};
  const el=()=>({className:'',innerHTML:'',textContent:'',classList:{add(){},remove(){}},onclick:null,kids:{},querySelector(k){return this.kids[k]||(this.kids[k]=el())},remove(){ctx.modals=ctx.modals.filter(m=>m!==this)}});
  ctx.document={createElement:el};ctx.app={appendChild(m){ctx.modals.push(m)},querySelectorAll:k=>k==='.vsm'?ctx.modals.filter(m=>m.className.includes('vsm')):[]};
  ctx.modal=()=>{const m=el();ctx.modals.push(m);ctx.lastModal=m;return m};
  vm.createContext(ctx);vm.runInContext(CODE+'\nthis.G={startDungeon,startArena,startBrawl,startStage,startDaily,startBattle,specialAgain,setCfg:c=>{cfg=c}}',ctx);
  ctx.starts=()=>ctx.ga.filter(x=>x[0]==='battle_start').length;
  ctx.load=async(fail)=>{const l=ctx.loads.splice(0);l.forEach(x=>fail?x.rej(new Error('load')):x.res());await settle()};
  return ctx}

let ok=0,bad=0;const L=[];const T=(n,f)=>L.push([n,f]);

T('거신 두 번 누르기: 횟수 3→2, battle_start 1회, 전투 1개',async()=>{const c=env('raid');c.G.startDungeon();c.G.startDungeon();
  assert.equal(c.D.tries,2,'tries='+c.D.tries);assert.equal(c.starts(),1);await c.load();assert.equal(c.ends,1)});
T('아레나 상대 발견 뒤 두 번 누르기: 전투 1개',async()=>{const c=env('raid');c.G.startArena();await settle();c.G.startArena();await settle();
  assert.equal(c.starts(),1,'battle_start='+c.starts());await c.load();assert.equal(c.ends,1);assert.equal(c.modals.length,0)});
T('아레나 상대 찾는 중 두 번 누르기: 찾기 1번, 전투 1개',async()=>{const c=env('raid');c.G.startArena();c.G.startArena();assert.equal(c.modals.length,1);await settle();
  assert.equal(c.starts(),1);await c.load();assert.equal(c.ends,1)});
T('결투장 두 번: 횟수 3→2, 전투 1개',async()=>{const c=env('pit');c.G.startDungeon();c.G.startDungeon();assert.equal(c.D.tries,2);assert.equal(c.starts(),1);await c.load();assert.equal(c.ends,1)});
T('하늘 계단 두 번: 전투 1개',async()=>{const c=env('tower');c.G.startDungeon();c.G.startDungeon();assert.equal(c.starts(),1);await c.load();assert.equal(c.ends,1)});
T('스테이지 두 번: 전투 1개',async()=>{const c=env('raid');c.G.startStage(0);c.G.startStage(0);assert.equal(c.starts(),1);await c.load();assert.equal(c.ends,1)});
T('일일 보스 도전 두 번: 전투 1개',async()=>{const c=env('raid');c.G.startDaily();const go=c.lastModal.querySelector('#dGo');go.onclick();go.onclick();c.G.startDaily();assert.equal(c.starts(),1);assert.equal(c.modals.length,0);await c.load();assert.equal(c.ends,1)});
for(const tw of ['wall','mirror'])T('규칙전('+tw+') 두 번: 전투 1개',async()=>{const c=env('raid',{twist:tw});c.G.startBrawl();c.G.startBrawl();await settle();c.G.startBrawl();await settle();
  assert.equal(c.starts(),1,'battle_start='+c.starts());await c.load();assert.equal(c.ends,1);assert.equal(c.ga[0][1].mode,'twist')});
T('준비 중 다른 전투를 눌러도 거신 횟수 그대로',async()=>{const c=env('raid');c.G.startStage(0);c.G.startDungeon();c.G.startArena();c.G.startBrawl();await settle();
  assert.equal(c.D.tries,3);assert.equal(c.starts(),1);await c.load();assert.equal(c.ends,1)});
T('끝난 뒤 다시 시작: 거신 3→2→1, 다음 스테이지, 다음 아레나',async()=>{const c=env('raid');
  for(const want of [2,1]){c.G.startDungeon();await c.load();assert.equal(c.D.tries,want)}
  c.G.startStage(0);await c.load();c.G.startStage(1);await c.load();c.G.startArena();await settle();await c.load();c.G.startArena();await settle();await c.load();
  assert.equal(c.starts(),6);assert.equal(c.ends,6);c.G.setCfg({mode:'twist'});c.G.specialAgain();await settle();await c.load();assert.equal(c.ends,7)});
T('그림 불러오기가 실패해도 전투는 열리고 잠금이 풀린다',async()=>{const c=env('raid');c.G.startDungeon();await c.load(true);assert.equal(c.ends,1);c.G.startDungeon();await c.load();assert.equal(c.ends,2);assert.equal(c.D.tries,1)});
T('상대 찾기가 실패하면 창이 닫히고 다시 누를 수 있다',async()=>{const c=env('raid');c.save.stats.w=9;c.oppFail=true;
  for(const f of ['startArena','startBrawl']){await assert.rejects(Promise.resolve(c.G[f]()));assert.equal(c.modals.length,0);assert.equal(c.starts(),0)}
  c.oppFail=false;c.G.startArena();await settle();await c.load();assert.equal(c.ends,1)});

(async()=>{process.on('unhandledRejection',()=>{});for(const [n,f] of L){try{await f();ok++;console.log('ok  '+n)}catch(e){bad++;console.log('NG  '+n+' :: '+String(e.message).split('\n')[0])}}
  console.log(ok+' ok, '+bad+' NG');process.exit(bad?1:0)})();
