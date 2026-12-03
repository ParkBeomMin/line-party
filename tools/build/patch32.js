const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b,all)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=all===false?s.replace(a,b):s.split(a).join(b)};
// ---- core constants
rep("const EVO_LEAGUE=1; // 청동 리그부터 진화 가능","const EVO_LEAGUE=1; // 청동 리그부터 진화 가능\nconst RB_LEAGUE=3,RB_MAX=[3,3,4,5],AW_LV=5,ROM=['','Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'];\nconst AWD={guard:'수호 피해 감소 -1 → -2',crit:'지휘관 피해 2배 → 3배',volley:'추가 피해 1 → 2',plague:'역병 독 +1',blizzard:'얼린 적에게 1 피해 추가',sanctuary:'추가 회복 1 → 2',lifesteal:'흡혈할 때 지휘관도 1 회복',regrow:'재생 2 → 4',burn:'화상 독 1 → 2',warsong:'전쟁의 노래 공격 +1 추가',reforge:'재무장할 때 체력 1 회복',storm:'폭풍이 적 2명을 노림',legion:'해골 소환 5회 → 7회',breath:'놓을 때 피해 2 → 4',double:'두 번째 공격 45% → 70%',pierceshot:'줄의 적 전부를 꿰뚫음',rally:'고무 대상 2명 → 3명',moonlight:'달빛 회복 1 → 2',spring:'봄의 축복 회복 3 → 5',bloodpact:'제물 피해 2배 → 3배',phoenix:'부활 체력 절반 → 전부'};\nfunction isAwake(id,lv,rb){return tierOf(id)===3&&!!EX[baseOf(id)]&&!HEROES[baseOf(id)].token&&((lv|0)>=AW_LV||(rb|0)>=1)}\nfunction rbMax(id){return RB_MAX[tierOf(id)]}");
// stats
rep("function baseStats(id,lv,star){\n  const v=V(id);let a=v.atk?v.atk+Math.floor((lv-1)/2):0,h=v.hp+(lv-1);","function baseStats(id,lv,star,rb){\n  const v=V(id);rb=rb|0;let a=v.atk?v.atk+Math.floor((lv-1)/2)+rb:0,h=v.hp+(lv-1)+2*rb;");
rep("function skillVal(u){return V(u.key).sv+(u.star-1)+Math.floor((u.lv-1)/3)}","function skillVal(u){return V(u.key).sv+(u.star-1)+Math.floor((u.lv-1)/3)+Math.floor((u.rb|0)/2)}");
rep("  const b=baseStats(card.key,card.lv,card.star);const v=V(card.key);\n  return {uid:UID++,key:card.key,lv:card.lv,star:card.star,side,atk:b.a,hp:b.h,max:b.h,bonus:0,frozen:false,poison:0,armor:v.skill==='armor',charges:v.skill==='necro'?(v.ex==='legion'?5:3):0};",
"  const b=baseStats(card.key,card.lv,card.star,card.rb);const v=V(card.key);const aw=isAwake(card.key,card.lv,card.rb);\n  return {uid:UID++,key:card.key,lv:card.lv,star:card.star,rb:card.rb|0,aw,side,atk:b.a,hp:b.h,max:b.h,bonus:0,frozen:false,poison:0,armor:v.skill==='armor',charges:v.skill==='necro'?(v.ex==='legion'?(aw?7:5):3):0};");
rep("if(u){u.star=Math.min(3,u.star+card.star);const b=baseStats(u.key,u.lv,u.star);","if(u){u.star=Math.min(3,u.star+card.star);const b=baseStats(u.key,u.lv,u.star,u.rb);");
rep("function refill(hand,pile,lvs){const added=[];while(hand.length<4&&pile.length){const k=pile.shift();const c={key:k,star:1,lv:lvs[k]||1};","function refill(hand,pile,lvs,rbs){const added=[];while(hand.length<4&&pile.length){const k=pile.shift();const c={key:k,star:1,lv:lvs[k]||1,rb:(rbs&&rbs[k])|0};");
rep("function playerLvs(){const o={};Object.keys(save.owned).forEach(id=>o[id]=save.owned[id].lv);return o}","function playerLvs(){const o={};Object.keys(save.owned).forEach(id=>o[id]=save.owned[id].lv);return o}\nfunction playerRbs(){const o={};Object.keys(save.owned).forEach(id=>o[id]=save.owned[id].rb|0);return o}");
rep("refill(ui.hand,pPile,pLvs)","refill(ui.hand,pPile,pLvs,playerRbs())");
rep("refill(eHand,ePile,c.eLvs);","refill(eHand,ePile,c.eLvs,c.eRbs);");
rep("const H=V(c.key);const b=baseStats(c.key,c.lv,c.star);","const H=V(c.key);const b=baseStats(c.key,c.lv,c.star,c.rb);");
// ---- awakening effects
rep("if(f&&V(f.key).ex==='guard'&&dmg>0){dmg=Math.max(0,dmg-1);","if(f&&V(f.key).ex==='guard'&&dmg>0){dmg=Math.max(0,dmg-(f.aw?2:1));");
rep("hitCmd(st,foe,v.ex==='crit'?atk*2:atk,fx,u)","hitCmd(st,foe,v.ex==='crit'?atk*(u.aw?3:2):atk,fx,u)");
rep("if(side2.length)hitUnit(st,side2[Math.floor(Math.random()*side2.length)],1,fx)","if(side2.length)hitUnit(st,side2[Math.floor(Math.random()*side2.length)],u.aw?2:1,fx)");
rep("const tg=v.ex==='plague'?enemies:[t];tg.forEach(x=>{if(x.hp>0){x.poison=Math.max(x.poison,skillVal(u));","const tg=v.ex==='plague'?enemies:[t];tg.forEach(x=>{if(x.hp>0){x.poison=Math.max(x.poison,skillVal(u)+(u.aw&&v.ex==='plague'?1:0));");
rep("const tg=v.ex==='blizzard'?enemies:[t];tg.forEach(x=>{if(x.hp>0){x.frozen=true;fx.push({to:'u'+x.uid,txt:'빙결',k:'info',fxk:'ice'})}})","const tg=v.ex==='blizzard'?enemies:[t];tg.forEach(x=>{if(x.hp>0){x.frozen=true;fx.push({to:'u'+x.uid,txt:'빙결',k:'info',fxk:'ice'});if(u.aw&&v.ex==='blizzard'&&x!==t)hitUnit(st,x,1,fx)}})");
rep("if(v.ex==='sanctuary')eachUnit(st,side,o=>{if(o.hp<o.max&&o!==best){o.hp+=1;fx.push({to:'u'+o.uid,dmg:1,k:'heal'})}});","if(v.ex==='sanctuary')eachUnit(st,side,o=>{if(o.hp<o.max&&o!==best){const h2=Math.min(u.aw?2:1,o.max-o.hp);o.hp+=h2;fx.push({to:'u'+o.uid,dmg:h2,k:'heal'})}});");
rep("if(v.ex==='lifesteal'&&dealt>0){const h=Math.min(dealt,u.max-u.hp);if(h>0){u.hp+=h;fx.push({to:'u'+u.uid,k:'skill',sk:'lifesteal'});fx.push({to:'u'+u.uid,dmg:h,k:'heal'})}}","if(v.ex==='lifesteal'&&dealt>0){const h=Math.min(dealt,u.max-u.hp);if(h>0){u.hp+=h;fx.push({to:'u'+u.uid,k:'skill',sk:'lifesteal'});fx.push({to:'u'+u.uid,dmg:h,k:'heal'})}if(u.aw&&st.cmd[side].hp<st.cmd[side].max){st.cmd[side].hp+=1;fx.push({to:'cmd-'+side,dmg:1,k:'heal'})}}");
rep("const h=Math.min(2,u.max-u.hp);u.hp+=h;fx.push({to:'u'+u.uid,k:'skill',sk:'regrow'","const h=Math.min(u.aw?4:2,u.max-u.hp);u.hp+=h;fx.push({to:'u'+u.uid,k:'skill',sk:'regrow'");
rep("enemies.forEach(t=>{hitUnit(st,t,atk,fx);if(v.ex==='burn'&&t.hp>0)t.poison=Math.max(t.poison,1)})","enemies.forEach(t=>{hitUnit(st,t,atk,fx);if(v.ex==='burn'&&t.hp>0)t.poison=Math.max(t.poison,u.aw?2:1)})");
rep("if(ov.ex==='warsong'||r===pos[0])a+=skillVal(o)","if(ov.ex==='warsong'||r===pos[0])a+=skillVal(o)+(o.aw&&ov.ex==='warsong'?1:0)");
rep("if(x==='reforge'&&!u.armor){u.armor=true;fx.push({to:'u'+u.uid,k:'skill',sk:'reforge'})}","if(x==='reforge'&&!u.armor){u.armor=true;fx.push({to:'u'+u.uid,k:'skill',sk:'reforge'});if(u.aw&&u.hp<u.max){u.hp+=1;fx.push({to:'u'+u.uid,dmg:1,k:'heal'})}}");
rep("if(x==='storm'){const es=[];eachUnit(st,foe,e=>{if(e.hp>0)es.push(e)});if(es.length){const tg=es[Math.floor(Math.random()*es.length)];fx.push({to:'u'+u.uid,k:'skill',sk:'storm',strike:'u'+tg.uid});hitUnit(st,tg,2,fx)}}","if(x==='storm'){const es=[];eachUnit(st,foe,e=>{if(e.hp>0)es.push(e)});for(let n=0;n<(u.aw?2:1)&&es.length;n++){const tg=es.splice(Math.floor(Math.random()*es.length),1)[0];fx.push({to:'u'+u.uid,k:'skill',sk:'storm',strike:'u'+tg.uid});hitUnit(st,tg,2,fx)}}");
rep("laneUnits(st,foe,l).forEach(t=>hitUnit(st,t,2,fx))}\n  cleanup(st,fx);\n  return {u,fx,merged};","laneUnits(st,foe,l).forEach(t=>hitUnit(st,t,u.aw?4:2,fx))}\n  cleanup(st,fx);\n  return {u,fx,merged};");
rep("let atk=effAtk(st,u);if(k===1)atk=Math.ceil(atk*0.45);","let atk=effAtk(st,u);if(k===1)atk=Math.ceil(atk*(u.aw?0.7:0.45));");
rep("if(v.skill==='lance'||v.ex==='pierceshot'){const t2=order.filter(x=>x!==t&&x.hp>0)[0];if(t2){if(v.ex==='pierceshot')fx.push({to:'u'+u.uid,k:'skill',sk:'pierceshot'});hitUnit(st,t2,atk,fx)}}","if(v.skill==='lance'||v.ex==='pierceshot'){const rest=order.filter(x=>x!==t&&x.hp>0);const ts=(v.ex==='pierceshot'&&u.aw)?rest:rest.slice(0,1);if(ts.length&&v.ex==='pierceshot')fx.push({to:'u'+u.uid,k:'skill',sk:'pierceshot'});ts.forEach(t2=>hitUnit(st,t2,atk,fx))}");
rep("for(let i=0;i<(x==='rally'?2:1)&&al.length;i++)","for(let i=0;i<(x==='rally'?(u.aw?3:2):1)&&al.length;i++)");
rep("hurt.forEach(o=>{o.hp+=1;fx.push({to:'u'+o.uid,dmg:1,k:'heal'})})","hurt.forEach(o=>{const h3=Math.min(u.aw?2:1,o.max-o.hp);o.hp+=h3;fx.push({to:'u'+o.uid,dmg:h3,k:'heal'})})");
rep("const h=Math.min(3,o.max-o.hp);o.hp+=h;fx.push({to:'u'+o.uid,dmg:h,k:'heal'})}})}","const h=Math.min(u.aw?5:3,o.max-o.hp);o.hp+=h;fx.push({to:'u'+o.uid,dmg:h,k:'heal'})}})}");
rep("skillVal(o)*(ov.ex==='bloodpact'?2:1)","skillVal(o)*(ov.ex==='bloodpact'?(o.aw?3:2):1)");
rep("u.reborn=1;u.hp=Math.ceil(u.max/2);","u.reborn=1;u.hp=u.aw?u.max:Math.ceil(u.max/2);");
// ---- visuals: awakened units
rep("  d.className=`unit ${u.side} t${H.tier} cls-${H.cls}`;","  d.className=`unit ${u.side} t${H.tier} cls-${H.cls}${u.aw?' aw':''}`;");
// ---- hero list badge
rep("<span class=\"lvb\">Lv${o.lv}</span>","<span class=\"lvb\">Lv${o.lv}${o.rb?' <b class=rbb>'+ROM[o.rb]+'</b>':''}</span>${isAwake(id,o.lv,o.rb)?'<span class=awb>각성</span>':''}");
// ---- hero detail: stats + reborn + awakening info
rep("const st0=baseStats(id,o.lv,1);","const st0=baseStats(id,o.lv,1,o.rb);");
rep("Lv ${o.lv}/${MAX_LV} &nbsp; 카드 ${o.cards}장</div>","Lv ${o.lv}/${MAX_LV} &nbsp; 카드 ${o.cards}장${o.rb?` &nbsp; <b style=\"color:#ff9ad8\">환생 ${ROM[o.rb]}</b>`:''}</div>");
rep("      ${!inD||(inD<2&&save.deck.length<8)?`<button class=\"btn sm sub\" id=\"dDeck\">","      ${(o.lv>=MAX_LV&&(o.rb|0)<rbMax(id))?`<button class=\"btn sm ${save.bestLeague>=RB_LEAGUE?'grn':'sub'}\" id=\"dRb\" ${save.bestLeague>=RB_LEAGUE&&save.gold>=rbGold(id,o)?'':'disabled'}>환생 ${ROM[(o.rb|0)+1]} · <span class=\"coin\" style=\"width:10px;height:10px\"></span>${rbGold(id,o)}</button>`:''}\n      ${!inD||(inD<2&&save.deck.length<8)?`<button class=\"btn sm sub\" id=\"dDeck\">");
rep("  const dd=m.querySelector('#dDeck');if(dd)dd.onclick=(","  const rbBtn=m.querySelector('#dRb');if(rbBtn)rbBtn.onclick=()=>doReborn(id,m);\n  const dd=m.querySelector('#dDeck');if(dd)dd.onclick=(");
// awakening line inside detail (after desc)
rep("${t===3&&v.exd?`<br><span style=\"color:#ffd667\">전설 스킬 · ${v.exd}</span>`:v.exd?`<br><span style=\"opacity:.55\">전설 등급이 되면 · ${v.exd}</span>`:''}","${t===3&&v.exd?`<br><span style=\"color:#ffd667\">전설 스킬 · ${v.exd}</span>`:v.exd?`<br><span style=\"opacity:.55\">전설 등급이 되면 · ${v.exd}</span>`:''}${EX[b]&&!HEROES[b].token?`<br><span style=\"color:${isAwake(id,o.lv,o.rb)?'#7dffd8':'#ffffff80'}\">각성${isAwake(id,o.lv,o.rb)?' 완료':` (전설 Lv${AW_LV}에 열림)`} · ${AWD[EX[b].id]||''}</span>`:''}<br><span style=\"opacity:.6;font-size:11px\">환생 ${o.rb|0}/${rbMax(id)} · Lv${MAX_LV}에서 환생하면 Lv1로 돌아가고 공격 +1, 체력 +2${save.bestLeague<RB_LEAGUE?' ('+LEAGUES[RB_LEAGUE].n+' 리그부터)':''}</span>");
// reborn functions
rep("function heroDetail(id){",`function rbGold(id,o){return Math.round(400*((o.rb|0)+1)*TIER_GOLD_M[tierOf(id)])}
function doReborn(id,m){const o=save.owned[id];if(!o||o.lv<MAX_LV||(o.rb|0)>=rbMax(id))return;if(save.bestLeague<RB_LEAGUE)return toast(LEAGUES[RB_LEAGUE].n+' 리그부터 환생할 수 있어요');const g=rbGold(id,o);if(save.gold<g)return toast('골드가 부족해요');
  const v=V(id);const m2=modal(\`<div class="ribbon">환생 \${ROM[(o.rb|0)+1]}</div><div class="rw" style="line-height:1.7"><b>\${v.name}</b>의 레벨이 <b>Lv1</b>로 돌아가요.<br>대신 영구적으로 <b style="color:#7dffa1">공격 +1, 체력 +2</b>\${((o.rb|0)+1)%2===0?', <b style="color:#7dffa1">스킬 수치 +1</b>':''}을 받아요.<br><small style="opacity:.7">다시 키우면 예전보다 강해져요 · 골드 \${g}</small></div><div class="btns"><button class="btn grn" id="rbGo">환생하기</button><button class="btn sub" data-close>취소</button></div>\`);
  m2.querySelector('#rbGo').onclick=()=>{save.gold-=g;o.rb=(o.rb|0)+1;o.lv=1;persist();track('reborn',{id,rb:o.rb});sfx('win');m2.remove();if(m)m.remove();toast(v.name+' 환생 '+ROM[o.rb]+'!');heroDetail(id)}}
function heroDetail(id){`);
// ---- online: encode reborn into lvs (lv + 10*rb)
rep("const lvs={};save.deck.forEach(k=>lvs[k]=Math.max(1,Math.min(30,((save.owned[k]||{}).lv|0)||1)));","const lvs={};save.deck.forEach(k=>{const ow=save.owned[k]||{};lvs[k]=Math.max(1,Math.min(MAX_LV,(ow.lv|0)||1))+10*Math.min(5,ow.rb|0)});");
rep("const elv2={};opp.deck.forEach(k=>elv2[k]=Math.max(1,Math.min(30,(opp.lvs[k]|0)||1)));","const elv2={},erb2={};opp.deck.forEach(k=>{const raw=(opp.lvs[k]|0)||1;elv2[k]=Math.max(1,Math.min(MAX_LV,raw%10||1));erb2[k]=Math.min(5,Math.floor(raw/10))});");
rep("eDeck:opp.deck.slice(),eLvs:elv2,","eDeck:opp.deck.slice(),eLvs:elv2,eRbs:erb2,");
rep("const lv=(o.lvs[k]|0)||1;if(lv<1||lv>lvCap)return false;","const raw=(o.lvs[k]|0)||1,lv=raw%10||1,rb=Math.floor(raw/10);if(lv<1||lv>lvCap)return false;if(rb>Math.max(0,li-2)||rb>rbMax(k))return false;");
// rules text
rep("전설 버전은 전용 스킬이 하나 더 있어요.</p>","전설 버전은 전용 스킬이 하나 더 있어요.</p>\n  <p><b>각성</b>: 전설 버전 영웅이 Lv"+5+"이 되면 각성해서 전설 스킬이 한 단계 강해져요. 전투에서 금빛으로 빛나요.</p>\n  <p><b>환생</b>: 황금 리그부터, Lv8 영웅을 환생시키면 Lv1로 돌아가는 대신 공격 +1, 체력 +2를 영구로 받아요 (짝수 환생마다 스킬 수치 +1). 일반·희귀 3번, 영웅 4번, 전설 5번까지.</p>");
rep("const VERSION='v2.9 베타';","const VERSION='v3.0 베타';");
rep('</style>',`.unit.aw .ubody img{filter:drop-shadow(0 0 3px #ffe9a0) drop-shadow(0 0 8px #ffb84d)}
.unit.aw .ubody:after{content:"";position:absolute;left:15%;right:15%;bottom:-2px;height:14px;border-radius:50%;background:radial-gradient(#ffd66788,#0000 70%);animation:awp 1.6s ease-in-out infinite;pointer-events:none}
@keyframes awp{50%{opacity:.35;transform:scale(1.15)}}
.rbb{color:#ff9ad8;font-size:10px}
.awb{position:absolute;top:4px;right:4px;background:linear-gradient(#ffe48a,#ff9d2e);color:#3a1800;font-size:9px;font-weight:900;border-radius:6px;padding:1px 4px;box-shadow:0 0 6px #ffb84d}
</style>`);
new Function(s.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('index.html',s);console.log('ok');
