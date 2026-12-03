const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,90));s=s.split(a).join(b)};
rep('const LANES=4,COLS=2;','const LANES=4,COLS=3;\nconst laneUnits=(st,side,l)=>{const o=[];for(let r=0;r<COLS;r++){const u=st.board[side][r][l];if(u)o.push(u)}return o};');
// melee blocked by any ally in front
rep("if(v.cls==='melee'&&r===1&&v.skill!=='flying'&&st.board[u.side][0][l])return false;","if(v.cls==='melee'&&v.skill!=='flying'){for(let k=0;k<r;k++)if(st.board[u.side][k][l])return false}");
// guard: unit directly in front
rep("if(pos&&pos[0]===1){const f=st.board[t.side][0][pos[1]];","if(pos&&pos[0]>=1){const f=st.board[t.side][pos[0]-1][pos[1]];");
rep("if(v.skill==='charge'){const t=st.board[foe][0][l]||st.board[foe][1][l];","if(v.skill==='charge'){const t=laneUnits(st,foe,l)[0];");
rep("if(v.ex==='breath'){[st.board[foe][0][l],st.board[foe][1][l]].filter(Boolean).forEach(","if(v.ex==='breath'){laneUnits(st,foe,l).forEach(");
rep("const front=st.board[foe][0][l],back=st.board[foe][1][l];\n      const enemies=[front,back].filter(Boolean);","const enemies=laneUnits(st,foe,l);");
rep("const order=(v.skill==='snipe'?[back,front]:[front,back]).filter(Boolean);","const order=v.skill==='snipe'?enemies.slice().reverse():enemies;");
rep(".flatMap(x=>[st.board[foe][0][x],st.board[foe][1][x]]).filter(Boolean);",".flatMap(x=>laneUnits(st,foe,x));");
rep("if(st.board[side][0][l]||st.board[side][1][l])continue;","if(laneUnits(st,side,l).length)continue;");
rep("eachUnit(sim,side,(u,r)=>{const c=V(u.key).cls;if(c==='melee'&&r===0)s+=.6;if(c!=='melee'&&r===1)s+=.6});","eachUnit(sim,side,(u,r)=>{const c=V(u.key).cls;if(c==='melee'&&r===0)s+=.6;if((c==='ranged'||c==='magic')&&r===2)s+=.5;if(c==='support'&&r===2)s+=.6});");
// placement restrictions
rep("function validCells(st,side,card){\n  const out=[];for(let r=0;r<COLS;r++)for(let l=0;l<LANES;l++){const u=st.board[side][r][l];if(!u||(u.key===card.key&&u.star<3))out.push([r,l])}",
"function colOk(id,r){const c=V(id).cls;if(c==='melee')return r<=1;if(c==='ranged'||c==='magic')return r>=1;return true}\nfunction validCells(st,side,card){\n  const out=[];for(let r=0;r<COLS;r++)for(let l=0;l<LANES;l++){const u=st.board[side][r][l];if(u?(u.key===card.key&&u.star<3):colOk(card.key,r))out.push([r,l])}");
// DOM: player back(2) mid(1) front(0); enemy front(0) mid(1) back(2)
const i=s.indexOf("  for(let l=0;l<LANES;l++){\n    pg+=`<div class=\"cell\" id=\"cell-p-1-");
const j=s.indexOf("    lanes+=`<span>${l+1}</span>`;",i);
if(i<0||j<0)throw new Error('dom miss');
s=s.slice(0,i)+"  const cellH=(side,r,l)=>`<div class=\"cell c${r}\" id=\"cell-${side}-${r}-${l}\" data-side=\"${side}\" data-r=\"${r}\" data-l=\"${l}\" style=\"z-index:${l+1}\"><div class=\"tile\"></div></div>`;\n  for(let l=0;l<LANES;l++){\n    pg+=cellH('p',2,l)+cellH('p',1,l)+cellH('p',0,l);\n    eg+=cellH('e',0,l)+cellH('e',1,l)+cellH('e',2,l);\n"+s.slice(j);
// CSS sizes for 3 columns
rep(".battle.field .grid{grid-template-columns:repeat(2,122px);grid-auto-rows:84px;gap:6px;padding:8px;",".battle.field .grid{grid-template-columns:repeat(3,96px);grid-auto-rows:84px;gap:5px;padding:7px;");
rep(".battle.field .lanecol{width:56px;",".battle.field .lanecol{width:34px;");
rep(".battle.field .cmdp{width:150px;padding:10px 6px;gap:5px}",".battle.field .cmdp{width:132px;padding:10px 4px;gap:5px}");
rep(".battle.field .cmdp .pt{width:96px;height:96px}",".battle.field .cmdp .pt{width:86px;height:86px}");
rep(".battle.field .unit .ubody{width:114px;height:94px;margin-left:-57px;bottom:10px}",".battle.field .unit .ubody{width:100px;height:92px;margin-left:-50px;bottom:10px}");
rep(".battle.field .unit .a,.battle.field .unit .h{min-width:24px;height:22px;line-height:20px;font-size:13px;",".battle.field .unit .a,.battle.field .unit .h{min-width:22px;height:20px;line-height:18px;font-size:12px;");
// hint texts
rep("<br><span style=\"opacity:.7\">빛나는 자리에 놓으세요. 같은 영웅 위면 합체!</span>","<br><span style=\"opacity:.7\">${V(sel.key).cls==='melee'?'근접: 앞쪽 두 열':V(sel.key).cls==='support'?'지원: 어느 열이든':'원거리·마법: 뒤쪽 두 열'} · 같은 영웅 위면 합체!</span>");
rep("<p><b>보드</b>: 양쪽 4라인 x 2줄. 가운데에 가까운 쪽이 앞줄이에요.</p>","<p><b>보드</b>: 양쪽 4줄 x 3열. 가운데에 가까운 열이 앞열이에요. <b>근접</b>은 앞쪽 두 열, <b>원거리·마법</b>은 뒤쪽 두 열, <b>지원</b>은 어느 열이든 놓을 수 있어요.</p>");
rep("<p><b>근접</b>은 앞줄에서 (앞이 비면 뒷줄에서도) 공격. <b>원거리·마법</b>은 어디서든. <b>지원</b>은 공격 대신 효과.</p>","<p><b>근접</b>은 같은 줄 앞에 아군이 있으면 공격하지 못해요. <b>원거리·마법</b>은 아군 너머로 공격해요. <b>지원</b>은 공격 대신 효과를 내요.</p>");
rep("const VERSION='v0.7 베타';","const VERSION='v0.8 베타';");
fs.writeFileSync('index.html',s);
new Function(s.split('<script>')[1].split('</script>')[0]);
console.log('ok',(s.match(/\]\[1\]\[/g)||[]).length);
