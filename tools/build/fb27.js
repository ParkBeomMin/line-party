/* ===================== 온라인 대전 (장르 공통 방식: 실제 유저 덱 + AI 조종) ===================== */
const FB={k:'AIzaSyB_hRwh6kvM4GCoVCgSS9wWc03FmnPYLNg',p:'line-party-9a4ca'};
const FB_BASE=`https://firestore.googleapis.com/v1/projects/${FB.p}/databases/(default)/documents`;
const fbEnc=v=>typeof v==='string'?{stringValue:v}:Number.isInteger(v)?{integerValue:String(v)}:Array.isArray(v)?{arrayValue:{values:v.map(fbEnc)}}:(v&&typeof v==='object')?{mapValue:{fields:Object.fromEntries(Object.entries(v).map(([k,x])=>[k,fbEnc(x)]))}}:{nullValue:null};
const fbDec=f=>!f?null:'stringValue' in f?f.stringValue:'integerValue' in f?+f.integerValue:'doubleValue' in f?f.doubleValue:'arrayValue' in f?(f.arrayValue.values||[]).map(fbDec):'mapValue' in f?Object.fromEntries(Object.entries(f.mapValue.fields||{}).map(([k,x])=>[k,fbDec(x)])):null;
function fbFetch(url,opt,ms){const c=new AbortController();const t=setTimeout(()=>c.abort(),ms||4000);return fetch(url,{...(opt||{}),signal:c.signal}).finally(()=>clearTimeout(t))}
function fbStore(){try{return JSON.parse(localStorage.getItem('lineparty_fb')||'{}')}catch(e){return {}}}
async function fbAuth(){let a=fbStore();if(a.tok&&a.exp>Date.now()+60000)return a;
  if(a.rt){const r=await fbFetch('https://securetoken.googleapis.com/v1/token?key='+FB.k,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(a.rt)});
    if(r.ok){const j=await r.json();a={uid:j.user_id,tok:j.id_token,rt:j.refresh_token,exp:Date.now()+(+j.expires_in)*1000};localStorage.setItem('lineparty_fb',JSON.stringify(a));return a}}
  const r=await fbFetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+FB.k,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({returnSecureToken:true})});
  if(!r.ok)throw new Error('auth');const j=await r.json();a={uid:j.localId,tok:j.idToken,rt:j.refreshToken,exp:Date.now()+(+j.expiresIn)*1000};localStorage.setItem('lineparty_fb',JSON.stringify(a));return a}
const NICK_BAN=['시발','씨발','병신','좆','개새','fuck','shit','섹스','sex','admin','운영자'];
function nickOk(n){n=(n||'').trim();if(n.length<1||n.length>10)return false;const l=n.toLowerCase();return !NICK_BAN.some(b=>l.includes(b))}
function myNick(){if(!save.nick||!nickOk(save.nick)){save.nick='모험가'+(1000+rnd(9000));persist()}return save.nick}
function validKey(k){try{const v=V(k);return !!(v&&v.name)}catch(e){return false}}
let fbSyncing=false;
async function syncDeck(force){if(fbSyncing)return;fbSyncing=true;try{
  if(!save.deck||save.deck.length!==8)return;
  const lvs={};save.deck.forEach(k=>lvs[k]=Math.max(1,Math.min(30,((save.owned[k]||{}).lv|0)||1)));
  const d={name:myNick(),wl:WARLORDS[save.warlord]?save.warlord:'asten',wlLv:Math.max(1,Math.min(WL_MAX,wlLv())),deck:save.deck.slice(),lvs,trophies:Math.max(0,Math.min(20000,save.trophies|0)),v:VERSION};
  const sig=JSON.stringify(d);if(!force&&localStorage.getItem('lineparty_fbsig')===sig)return;
  const a=await fbAuth();
  const r=await fbFetch(FB_BASE+':commit',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+a.tok},body:JSON.stringify({writes:[{update:{name:`projects/${FB.p}/databases/(default)/documents/decks/${a.uid}`,fields:Object.fromEntries(Object.entries(d).map(([k,v])=>[k,fbEnc(v)]))},updateTransforms:[{fieldPath:'t',setToServerValue:'REQUEST_TIME'}]}]})});
  if(r.ok)localStorage.setItem('lineparty_fbsig',sig);
}catch(e){}finally{fbSyncing=false}}
async function fbQueryRange(lo,hi){
  const r=await fbFetch(FB_BASE+':runQuery',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({structuredQuery:{from:[{collectionId:'decks'}],where:{compositeFilter:{op:'AND',filters:[{fieldFilter:{field:{fieldPath:'trophies'},op:'GREATER_THAN_OR_EQUAL',value:{integerValue:String(lo)}}},{fieldFilter:{field:{fieldPath:'trophies'},op:'LESS_THAN_OR_EQUAL',value:{integerValue:String(hi)}}}]}},limit:30}})},3000);
  if(!r.ok)return [];const j=await r.json();
  return j.filter(x=>x.document).map(x=>{const f=x.document.fields||{};const o={};for(const k in f)o[k]=fbDec(f[k]);o.uid=x.document.name.split('/').pop();return o})}
async function findOpponent(){const me=fbStore().uid;const T=save.trophies|0;
  const ok=o=>o.uid!==me&&typeof o.name==='string'&&nickOk(o.name)&&WARLORDS[o.wl]&&Array.isArray(o.deck)&&o.deck.length===8&&o.deck.every(validKey)&&o.wlLv>=1;
  for(const R of [150,400,1500,20000]){const list=(await fbQueryRange(Math.max(0,T-R),T+R)).filter(ok);if(list.length){const o=list[rnd(list.length)];o.lvs=o.lvs||{};return o}}
  return null}
async function findOpponentT(ms){return Promise.race([findOpponent().catch(()=>null),new Promise(r=>setTimeout(()=>r(null),ms||3500))])}
