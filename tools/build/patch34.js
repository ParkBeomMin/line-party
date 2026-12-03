const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
rep("function starsHTML(lv,rb){const n=starOf(lv);return `<span class=\"lvst\">${'★'.repeat(n)}<i>${'★'.repeat(4-n)}</i></span>${rb?`<span class=\"rbst\">환생${rb}</span>`:''}`}",
"function rbStars(id,rb){rb=rb|0;const mx=RB_MAX[tierOf(id)];return `<span class=\"lvst\">${'★'.repeat(rb)}<i>${'★'.repeat(Math.max(0,mx-rb))}</i></span>`}");
// skill scaling back to level-based
rep("function skillVal(u){return V(u.key).sv+(u.star-1)+(starOf(u.lv)-1)+Math.floor((u.rb|0)/2)}","function skillVal(u){return V(u.key).sv+(u.star-1)+Math.floor((u.lv-1)/3)+Math.floor((u.rb|0)/2)}");
// list badge
rep("<span class=\"lvb\">${starsHTML(o.lv,o.rb)}</span>","<span class=\"lvb\">Lv${o.lv}</span><span class=\"rbline\">${rbStars(id,o.rb)}</span>");
// detail
const a=s.indexOf("${starsHTML(o.lv,o.rb)} <small style=\"opacity:.65\">Lv ${o.lv}/${MAX_LV}</small> &nbsp; 카드 ${o.cards}장</div>");if(a<0)throw new Error('detail');
const b=s.indexOf("</div>",s.indexOf("<div style=\"font-size:11px;opacity:.7;margin:-2px 0 4px\">",a))+6;
s=s.slice(0,a)+"Lv ${o.lv}/${MAX_LV} &nbsp; 카드 ${o.cards}장</div><div style=\"font-size:12px;margin:-2px 0 4px\">환생 ${rbStars(id,o.rb)} <small style=\"opacity:.7\">${o.rb|0}/${rbMax(id)}${o.lv>=MAX_LV&&(o.rb|0)<rbMax(id)?' · 지금 환생하면 별이 하나 채워져요':''}</small></div>"+s.slice(b);
rep("3성 각성${isAwake(id,o.lv,o.rb)?' 완료':` (전설 ★3에 열림)`}","각성${isAwake(id,o.lv,o.rb)?' 완료':` (전설 Lv${AW_LV}에 열림)`}");
rep("★4(Lv${MAX_LV})에서 환생하면 ★1로 돌아가고 공격 +1, 체력 +2","Lv${MAX_LV}에서 환생하면 Lv1로 돌아가고 별 +1, 공격 +1, 체력 +2");
rep("toast(starOf(o.lv)>starOf(o.lv-1)?`${v.name} ★${starOf(o.lv)} 달성! 스킬 강화${isAwake(id,o.lv,o.rb)&&!isAwake(id,o.lv-1,o.rb)?' · 각성!':''}`:`${v.name} Lv${o.lv}!`)","toast(`${v.name} Lv${o.lv}!${isAwake(id,o.lv,o.rb)&&!isAwake(id,o.lv-1,o.rb)?' 각성!':''}`)");
rep("의 별이 <b>★1</b>(Lv1)로 돌아가요.","의 레벨이 <b>Lv1</b>로 돌아가고 <b style=\"color:#ffd667\">별이 하나 채워져요</b>.");
rep("<p><b>별</b>: 레벨이 오르면 별이 늘어요 (Lv1 ★1, Lv3 ★2, Lv5 ★3, Lv8 ★4). 별이 하나 오를 때마다 스킬 수치가 +1 강해져요.</p>\n  <p><b>3성 각성</b>: 전설 버전 영웅이 ★3이 되면 각성해서","<p><b>각성</b>: 전설 버전 영웅이 Lv5가 되면 각성해서");
rep("★4(Lv8) 영웅을 환생시키면 ★1로 돌아가는 대신","Lv8 영웅을 환생시키면 Lv1로 돌아가는 대신 별이 하나 채워지고");
rep("const VERSION='v3.1 베타';","const VERSION='v3.2 베타';");
rep(".hcard .lvb{white-space:nowrap}",".hcard .lvb{white-space:nowrap}\n.rbline{position:absolute;left:4px;bottom:3px;font-size:11px;line-height:1;text-shadow:0 1px 2px #000}\n.rbline .lvst i{color:#ffffff40}");
if(/starsHTML|starOf\(o\.lv\)/.test(s))throw new Error('leftover');
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
