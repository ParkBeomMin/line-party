// v3.9 step 2: MP-style % growth, level preview, damage number sizes
const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b,n=1)=>{const c=s.split(a).length-1;if(c!==n)throw new Error('count '+c+'/'+n+': '+a.slice(0,100));s=s.split(a).join(b)};
// ---- growth: level +12% / transcend +30% / bond atk +6% hp +10% (of the version's base)
R("let a=v.atk?v.atk+Math.floor((lv-1)/2)+rb+Math.floor(sb/2):0,h=v.hp+(lv-1)+2*rb+2*sb;",
  "let a=v.atk?v.atk*(1+GR.lv*(lv-1)+GR.rb*rb+GR.sbA*sb):0,h=v.hp*(1+GR.lv*(lv-1)+GR.rb*rb+GR.sbH*sb);");
R("  a*=DS;h*=DS;\n","  a=Math.round(a*DS);h=Math.round(h*DS);\n");
R("const DS=10;function sAmt(u){return skillVal(u)*DS}","const DS=10,GR={lv:.12,rb:.3,sbA:.06,sbH:.1};function sAmt(u){return Math.round(DS*(V(u.key).sv+(u.star-1)+(u.lv-1)/3+(u.rb|0)/2))}");
R("return (W.hp+(wlLv(id)-1))*DS}","return Math.round(W.hp*DS*(1+.05*(wlLv(id)-1)))}");
// ---- texts
R("별이 하나 채워지고 공격 +10, 체력 +20를 영구로 받아요.","별이 하나 채워지고 공격·체력 +30%(기본 수치 기준)와 스킬 수치 +5를 영구로 받아요.");
R("['레벨','같은 카드를 모으고 골드를 내면 레벨업 (최대 Lv8).']","['레벨','같은 카드를 모으고 골드를 내면 레벨업 (최대 Lv8). 레벨마다 공격·체력이 기본 수치의 12%씩, 스킬 피해·회복도 조금씩 올라요.']");
R("<b style=\"color:#7dffa1\">공격 +10, 체력 +20</b>${((o.rb|0)+1)%2===0?', <b style=\"color:#7dffa1\">스킬 수치 +1</b>':''}을 받아요.","<b style=\"color:#7dffa1\">공격·체력 +30%, 스킬 수치 +5</b>를 받아요.");
R("Lv1로 돌아가고 별 +1, 공격 +10, 체력 +20${","Lv1로 돌아가고 별 +1, 공격·체력 +30%${");
R("인연을 맺을 때마다 체력 +20${R.k%2===0?', 공격 +10':''} (모든 버전)","인연을 맺을 때마다 공격 +6%, 체력 +10% (모든 버전)");
// ---- hero detail: next level + level table
R("<div style=\"font-size:13px;margin:-2px 0 4px\">초월 ${rbStars(id,o.rb)}",
"${lvPreview(id,o)}<div style=\"font-size:13px;margin:-2px 0 4px\">초월 ${rbStars(id,o.rb)}");
R("function heroDetail(id){",`function lvPreview(id,o){const v=V(id),sb=sbOf(baseOf(id)),rb=o.rb|0,atk=!(v.cls==='support'||v.cls==='building');
  const cur=baseStats(id,o.lv,1,rb,sb);let top='';
  if(o.lv<MAX_LV){const nx=baseStats(id,o.lv+1,1,rb,sb);top=\`<div class="lvprev">다음 레벨 <b>Lv\${o.lv+1}</b> · \${atk?\`공격 \${cur.a} → <b class="a">\${nx.a}</b> (+\${nx.a-cur.a}) · \`:''}체력 \${cur.h} → <b class="h">\${nx.h}</b> (+\${nx.h-cur.h})</div>\`}
  else if(rb<rbMax(id)){const n1=baseStats(id,1,1,rb+1,sb),n8=baseStats(id,MAX_LV,1,rb+1,sb);top=\`<div class="lvprev">초월하면 Lv1 \${atk?'공격 '+n1.a+' · ':''}체력 \${n1.h} · 다시 Lv\${MAX_LV}까지 키우면 \${atk?'공격 <b class="a">'+n8.a+'</b> · ':''}체력 <b class="h">\${n8.h}</b></div>\`}
  const tb=Array.from({length:MAX_LV},(_,i)=>{const s2=baseStats(id,i+1,1,rb,sb);return \`<div class="\${i+1===o.lv?'cur':''}\${i+1<o.lv?' past':''}"><small>Lv\${i+1}</small>\${atk?\`<span class="a">\${s2.a}</span>\`:''}<span class="h">\${s2.h}</span></div>\`}).join('');
  return top+\`<div class="lvtbl">\${tb}</div>\`}
function heroDetail(id){`);
// ---- damage numbers scale with size
R("if(f.k==='dmg'&&f.dmg>=5)p.classList.add('big');","if(f.k==='dmg'||f.k==='heal'){const fs2=Math.min(46,16+Math.sqrt(f.dmg)*(f.k==='dmg'?2.6:2));p.style.fontSize=fs2.toFixed(1)+'px';if(f.k==='dmg'&&f.dmg>=60)p.classList.add('big');if(f.k==='dmg'&&f.dmg>=120)p.classList.add('huge');if(String(f.to).startsWith('cmd-')&&f.k==='dmg')p.classList.add('cmdhit')}");
const css=`
.lvprev{font-size:12.5px;background:#0005;border-radius:8px;padding:3px 8px;margin:-2px 0 4px}
.lvprev .a,.lvtbl .a{color:#ffb15a}.lvprev .h,.lvtbl .h{color:#7dffa1}
.lvtbl{display:grid;grid-template-columns:repeat(8,1fr);gap:3px;margin:0 0 6px}
.lvtbl>div{background:#0004;border-radius:6px;padding:2px 0;display:flex;flex-direction:column;align-items:center;font-size:11px;line-height:1.25;font-weight:800}
.lvtbl>div small{font-size:9.5px;opacity:.65;font-weight:700}
.lvtbl>div.past{opacity:.45}.lvtbl>div.cur{background:#ffd66733;outline:1.5px solid #ffd667}
.pop.big{color:#ffdf3a;text-shadow:0 3px 0 #a33,0 0 10px #f00}
.pop.huge{color:#fff3b0;text-shadow:0 3px 0 #b3261e,0 0 14px #ff4b00,0 0 26px #ff9a00;animation:pophuge .9s forwards}
.pop.cmdhit{color:#ff8f6b}
@keyframes pophuge{0%{transform:translate(-50%,0) scale(.4);opacity:0}15%{transform:translate(-50%,-18px) scale(1.45) rotate(-4deg);opacity:1}30%{transform:translate(-50%,-20px) scale(1.1) rotate(2deg)}100%{transform:translate(-50%,-52px) scale(1);opacity:0}}
</style>`;
const ci=s.indexOf('</style>');s=s.slice(0,ci)+css+s.slice(ci+8);
const sc=[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);sc.forEach(c=>new Function(c));
fs.writeFileSync('index.html',s);console.log('ok');
