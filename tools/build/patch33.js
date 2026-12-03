const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
rep("const RB_LEAGUE=3,","const LV_STAR=[0,1,1,2,2,3,3,3,4];function starOf(lv){return LV_STAR[Math.max(1,Math.min(8,lv|0))]}\nfunction starsHTML(lv,rb){const n=starOf(lv);return `<span class=\"lvst\">${'★'.repeat(n)}<i>${'★'.repeat(4-n)}</i></span>${rb?`<span class=\"rbst\">환생${rb}</span>`:''}`}\nconst RB_LEAGUE=3,");
// skill scaling by stars (2성 +1, 3성 +2, 4성 +3)
rep("function skillVal(u){return V(u.key).sv+(u.star-1)+Math.floor((u.lv-1)/3)+Math.floor((u.rb|0)/2)}","function skillVal(u){return V(u.key).sv+(u.star-1)+(starOf(u.lv)-1)+Math.floor((u.rb|0)/2)}");
// hero list badge: stars instead of Lv + roman
rep("<span class=\"lvb\">Lv${o.lv}${o.rb?' <b class=rbb>'+ROM[o.rb]+'</b>':''}</span>","<span class=\"lvb\">${starsHTML(o.lv,o.rb)}</span>");
// detail line
rep("Lv ${o.lv}/${MAX_LV} &nbsp; 카드 ${o.cards}장${o.rb?` &nbsp; <b style=\"color:#ff9ad8\">환생 ${ROM[o.rb]}</b>`:''}</div>","${starsHTML(o.lv,o.rb)} <small style=\"opacity:.65\">Lv ${o.lv}/${MAX_LV}</small> &nbsp; 카드 ${o.cards}장</div><div style=\"font-size:11px;opacity:.7;margin:-2px 0 4px\">${o.lv>=MAX_LV?'최대 별 ★4 · 환생하면 다시 ★1부터 더 강하게':'다음 별: Lv'+LV_STAR.findIndex((x,i)=>i>o.lv&&x>starOf(o.lv))+'에서 ★'+(starOf(o.lv)+1)+' (스킬 수치 +1'+(tierOf(id)===3&&starOf(o.lv)+1===3&&EX[b]?', 각성':'')+')'}</div>");
rep("각성${isAwake(id,o.lv,o.rb)?' 완료':` (전설 Lv${AW_LV}에 열림)`}","3성 각성${isAwake(id,o.lv,o.rb)?' 완료':` (전설 ★3에 열림)`}");
rep("Lv${MAX_LV}에서 환생하면 Lv1로 돌아가고 공격 +1, 체력 +2","★4(Lv${MAX_LV})에서 환생하면 ★1로 돌아가고 공격 +1, 체력 +2");
// level-up toast with star-up
rep("toast(`${v.name} Lv${o.lv}!`)","toast(starOf(o.lv)>starOf(o.lv-1)?`${v.name} ★${starOf(o.lv)} 달성! 스킬 강화${isAwake(id,o.lv,o.rb)&&!isAwake(id,o.lv-1,o.rb)?' · 각성!':''}`:`${v.name} Lv${o.lv}!`)");
// reborn modal wording
rep("의 레벨이 <b>Lv1</b>로 돌아가요.","의 별이 <b>★1</b>(Lv1)로 돌아가요.");
// rules text
rep("<p><b>각성</b>: 전설 버전 영웅이 Lv5이 되면 각성해서","<p><b>별</b>: 레벨이 오르면 별이 늘어요 (Lv1 ★1, Lv3 ★2, Lv5 ★3, Lv8 ★4). 별이 하나 오를 때마다 스킬 수치가 +1 강해져요.</p>\n  <p><b>3성 각성</b>: 전설 버전 영웅이 ★3이 되면 각성해서");
rep("Lv8 영웅을 환생시키면 Lv1로 돌아가는 대신","★4(Lv8) 영웅을 환생시키면 ★1로 돌아가는 대신");
rep("const VERSION='v3.0 베타';","const VERSION='v3.1 베타';");
rep('</style>',`.lvst{color:#ffd667;letter-spacing:-1px;text-shadow:0 1px 0 #6a3a00}
.lvst i{font-style:normal;color:#ffffff30}
.rbst{margin-left:3px;font-size:9px;color:#fff;background:#c2408f;border-radius:5px;padding:0 3px;vertical-align:1px}
.hcard .lvb{white-space:nowrap}
</style>`);
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
