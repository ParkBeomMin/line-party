const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.replace(a,b)};
R("const VERSION='v3.23 베타';","const VERSION='v3.24 베타';");
const i=s.indexOf('function showAttendance(onDone){'),j=s.indexOf('function showEventInfo(',i);
const fn=`function showAttendance(onDone){
  save.att=save.att||{day:0,last:0};const ready=attReady();const cur=(save.att.day|0)%30;const claimedN=(!ready&&cur===0&&save.att.last)?30:cur;const W=WL();const myC=FAC[W.fac].c;
  document.querySelectorAll('.attfs').forEach(x=>x.remove());
  const m=document.createElement('div');m.className='modal attfs attB';
  const pos=i=>{const r=Math.floor(i/10),k=i%10,c=r%2?9-k:k;return {x:6+c*9.8,y:[24,54,84][r]}};
  const pts=ATT2.map((a,i)=>pos(i));const pth=n=>pts.slice(0,n).map((p,i)=>(i?'L':'M')+p.x+' '+p.y).join(' ');
  const nodes=ATT2.map((a,i)=>{const p=pos(i),done=i<claimedN,today=ready&&i===cur;const fc=a.sp?FAC[FAC_KEYS[Math.floor(i/5)%3]].c:'';
    return \`<div class="nd \${a.sp?'sp':''} \${done?'done':''} \${today?'today':''}" style="left:\${p.x}%;top:\${p.y}%;\${a.sp?'--sc:'+fc:''}" \${today?'id="attGo"':''}><div class="ndb">\${attIcon(a)}</div><div class="ndv">\${attLabel(a)}</div><div class="ndd">\${today?'오늘':LANG==='en'?'Day '+(i+1):(i+1)+'일째'}</div>\${done?\`<div class="flag" style="--fc:\${myC}"><i></i></div>\`:''}\${today?'<div class="acget">받기!</div>':''}</div>\`}).join('');
  m.innerHTML=\`<div class="attbg B"></div><button class="back attbk" data-close>← 로비</button><div class="atttop B"><div class="attsub">매일 한 칸씩, 레인을 따라 깃발을 꽂아요</div><div class="atttl">출석 레인</div></div><div class="attcd">\${ready?'<b>오늘 보상을 받을 수 있어요</b>':'다음 보상까지 <b id="attCd"></b>'}</div>
   <div class="trail"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="\${pth(30)}" class="road"/><path d="\${pth(30)}" class="roadc"/>\${claimedN+(ready?1:0)>1?\`<path d="\${pth(claimedN+(ready?1:0))}" class="roadd"/>\`:''}</svg>\${nodes}</div>\`;
  app.appendChild(m);
  let tm=0;const close=()=>{clearInterval(tm);m.remove();onDone&&onDone()};
  m.querySelector('[data-close]').onclick=()=>{sfx('tick');close()};
  const cd=()=>{const e=m.querySelector('#attCd');if(!e)return;const n=new Date(),mid=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1);e.textContent=fmtT((mid-n)/1000)};cd();tm=setInterval(()=>{if(!m.isConnected)return clearInterval(tm);cd()},1000);
  const g=m.querySelector('#attGo');if(g)g.onclick=()=>{const a=ATT2[cur];save.att.last=dayKey();save.att.day=(cur+1)%30;persist();track('attendance',{day:cur+1});clearInterval(tm);m.remove();
    const after=()=>showAttendance(onDone);
    if(a.t==='gold'){save.gold+=a.v;persist();sfx('coin');toast('골드 +'+a.v);after()}
    else if(a.t==='gems'){save.gems+=a.v;persist();sfx('coin');toast('보석 +'+a.v);after()}
    else if(a.t==='dust'){save.dust=(save.dust|0)+a.v;persist();sfx('coin');toast('룬 가루 +'+a.v);after()}
    else if(a.t==='chest'){openChestModal(a.v,after)}
    else{queuePick(a.v,a.c,'출석 '+(cur+1)+'일째');showPick(after)}};
}
`;
s=s.slice(0,i)+fn+s.slice(j);
const css=fs.readFileSync('build/mock_css.txt','utf8');const k=css.indexOf('/* 출석 레인 */');
R("</style>\n</head>",css.slice(k)+`.nd.sp .ndv{margin-top:12px}
.nd .acget{position:absolute;top:100%;margin-top:18px;left:6px;right:6px;font-size:12px}
.nd.today .ndv{visibility:hidden}
.attB .ndd{white-space:nowrap}
.trail .nd{cursor:default}.trail .nd.today{cursor:pointer;z-index:2}
</style>\n</head>`);
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
