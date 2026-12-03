// v3.9 step 1: every amount (hp, atk, damage, heal) x10. Counts/durations unchanged.
const DS=10;
const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b,n=1)=>{const c=s.split(a).length-1;if(c!==n)throw new Error('count '+c+'/'+n+': '+a.slice(0,100));s=s.split(a).join(b)};
// ---- core helpers
R("function skillVal(u){","const DS=10;function sAmt(u){return skillVal(u)*DS}\nfunction skillVal(u){");
R("  if(star>=2){const P=mergeProf(id);","  a*=DS;h*=DS;\n  if(star>=2){const P=mergeProf(id);");
R("desc:H.sv&&d?H.desc.replace(String(H.sv),String(sv)):H.desc}","desc:H.sv&&d?(H.desc.includes(String(H.sv*DS))?H.desc.replace(String(H.sv*DS),String(sv*DS)):H.desc.replace(String(H.sv),String(sv))):H.desc}");
// generic: all skillVal-based damage
R("hitUnit(st,t,skillVal(u),fx)","hitUnit(st,t,sAmt(u),fx)",4);
R("hitCmd(st,foe,skillVal(u),fx,u)","hitCmd(st,foe,sAmt(u),fx,u)",2);
R("hitCmd(st,foe,skillVal(u),fx,null)","hitCmd(st,foe,sAmt(u),fx,null)");
R("hitUnit(st,nx,skillVal(u),fx)","hitUnit(st,nx,sAmt(u),fx)");
R("hitUnit(st,u,skillVal(t),fx)","hitUnit(st,u,sAmt(t),fx)");
R("Math.min(skillVal(u),","Math.min(sAmt(u),",6);
// effAtk
R("a+=skillVal(o)+(o.aw&&ov.ex==='warsong'?1:0)","a+=sAmt(o)+(o.aw&&ov.ex==='warsong'?DS:0)");
R("facLv(st,u.side,'ember')>=1)a+=1;","facLv(st,u.side,'ember')>=1)a+=DS;");
R("VU(o).skill==='altar')a+=skillVal(o)","VU(o).skill==='altar')a+=sAmt(o)");
// hitCmd
R("facLv(st,src.side,'ember')>=2)dmg+=2;","facLv(st,src.side,'ember')>=2)dmg+=2*DS;");
R("V(src.key).fac==='ember')dmg+=1;","V(src.key).fac==='ember')dmg+=DS;");
R("side==='e')dmg=Math.max(0,dmg-1);","side==='e')dmg=Math.max(0,dmg-DS);");
// hitUnit
R("if(v.skill==='block')dmg=Math.max(0,dmg-skillVal(t));","if(v.skill==='block')dmg=Math.max(0,dmg-sAmt(t));");
R("if(v.skill==='root')dmg=Math.max(0,dmg-skillVal(t));","if(v.skill==='root')dmg=Math.max(0,dmg-sAmt(t));");
R("dmg=Math.max(0,dmg-(f.aw?2:1));","dmg=Math.max(0,dmg-(f.aw?2:1)*DS);");
R("if(ag){dmg=Math.max(0,dmg-ag);","if(ag){dmg=Math.max(0,dmg-ag*DS);");
R("facLv(st,t.side,'bastion')>=2)dmg=Math.max(0,dmg-1);","facLv(st,t.side,'bastion')>=2)dmg=Math.max(0,dmg-DS);");
R("o.hp-=1;fx.push({to:'u'+o.uid,dmg:1,k:'dmg'})}});st._cl=0","o.hp-=DS;fx.push({to:'u'+o.uid,dmg:DS,k:'dmg'})}});st._cl=0");
R("t.atk+=1;fx.push({to:'u'+t.uid,txt:'분노 +1'","t.atk+=DS;fx.push({to:'u'+t.uid,txt:'분노 +'+DS");
// cleanup
R("st.cmd.p.hp<st.cmd.p.max){st.cmd.p.hp+=1;fx.push({to:'cmd-p',dmg:1,k:'heal'})}","st.cmd.p.hp<st.cmd.p.max){const nh=Math.min(DS,st.cmd.p.max-st.cmd.p.hp);st.cmd.p.hp+=nh;fx.push({to:'cmd-p',dmg:nh,k:'heal'})}");
R("hitCmd(st,foeOf(d.u.side),skillVal(o)*","hitCmd(st,foeOf(d.u.side),sAmt(o)*");
R("x.atk+=1;fx.push({to:'u'+x.uid,txt:'함성 +1'","x.atk+=DS;fx.push({to:'u'+x.uid,txt:'함성 +'+DS");
R("hitUnit(st,t,V(d.u.key).sv+(d.u.star-1),fx)","hitUnit(st,t,(V(d.u.key).sv+(d.u.star-1))*DS,fx)");
// place
R("if(t)hitUnit(st,t,skillVal(u),fx);else hitCmd","if(t)hitUnit(st,t,sAmt(u),fx);else hitCmd",0);
R("u.max+=3;u.hp+=3;fx.push({to:'u'+u.uid,txt:'들숲의 축복 +3'","u.max+=3*DS;u.hp+=3*DS;fx.push({to:'u'+u.uid,txt:'들숲의 축복 +'+3*DS");
R("if(st.wl==='asten'&&v.fac==='bastion'){u.max+=1;u.hp+=1}if(st.wl==='orwan'&&v.fac==='wild'){u.max+=2;u.hp+=2}","if(st.wl==='asten'&&v.fac==='bastion'){u.max+=DS;u.hp+=DS}if(st.wl==='orwan'&&v.fac==='wild'){u.max+=2*DS;u.hp+=2*DS}");
R("Math.min(u.aw?5:3,o.max-o.hp)","Math.min((u.aw?5:3)*DS,o.max-o.hp)");
R("hitUnit(st,t,u.aw?4:2,fx)","hitUnit(st,t,(u.aw?4:2)*DS,fx)");
R("const wv=Math.min(2,skillVal(u));","const wv=Math.min(2,skillVal(u))*DS;");
// attackPhase
R("const hv=skillVal(u);","const hv=sAmt(u);");
R("else if(st.cmd[side].hp<st.cmd[side].max){st.cmd[side].hp=Math.min(st.cmd[side].max,st.cmd[side].hp+1);fx.push({to:'cmd-'+side,dmg:1,k:'heal'})}","else if(st.cmd[side].hp<st.cmd[side].max){const ch2=Math.min(DS,st.cmd[side].max-st.cmd[side].hp);st.cmd[side].hp+=ch2;fx.push({to:'cmd-'+side,dmg:ch2,k:'heal'})}");
R("Math.min(u.aw?2:1,o.max-o.hp)","Math.min((u.aw?2:1)*DS,o.max-o.hp)",3);
R("if(v.skill==='reckless')atk+=u.star;","if(v.skill==='reckless')atk+=u.star*DS;");
R("dmgY+=skillVal(u);","dmgY+=sAmt(u);");
R("u.atk+=skillVal(u);const h=Math.min(sAmt(u),u.max-u.hp);fx.push({to:'u'+u.uid,txt:'피의 사냥 +'+skillVal(u)","u.atk+=sAmt(u);const h=Math.min(sAmt(u),u.max-u.hp);fx.push({to:'u'+u.uid,txt:'피의 사냥 +'+sAmt(u)");
R("hitCmd(st,foe,Math.min(2,skillVal(u)),fx,u)","hitCmd(st,foe,Math.min(2,skillVal(u))*DS,fx,u)");
R("t.hp<=skillVal(u)&&tierOf(t.key)<3","t.hp<=sAmt(u)&&tierOf(t.key)<3");
R("t.mark=Math.max(t.mark||0,skillVal(u))","t.mark=Math.max(t.mark||0,sAmt(u))");
R("t.atk>1){t.atk=1;t.bonus=0;","t.atk>DS){t.atk=DS;t.bonus=0;");
R("const s2=Math.min(t.atk,u.aw?2:1);","const s2=Math.min(t.atk,(u.aw?2:1)*DS);");
R("hitUnit(st,n,skillVal(u),fx)","hitUnit(st,n,sAmt(u),fx)");
R("t.atk=Math.max(0,t.atk-skillVal(u));fx.push({to:'u'+t.uid,txt:'저주 -'+skillVal(u)","t.atk=Math.max(0,t.atk-sAmt(u));fx.push({to:'u'+t.uid,txt:'저주 -'+sAmt(u)");
R("if(u.aw&&st.cmd[side].hp<st.cmd[side].max){st.cmd[side].hp+=1;fx.push({to:'cmd-'+side,dmg:1,k:'heal'})}","if(u.aw&&st.cmd[side].hp<st.cmd[side].max){const lh=Math.min(DS,st.cmd[side].max-st.cmd[side].hp);st.cmd[side].hp+=lh;fx.push({to:'cmd-'+side,dmg:lh,k:'heal'})}");
R("if(u.aw&&v.ex==='blizzard'&&x!==t)hitUnit(st,x,1,fx)","if(u.aw&&v.ex==='blizzard'&&x!==t)hitUnit(st,x,DS,fx)");
R("if(f)hitUnit(st,f,v.skill==='gale'?atk:skillVal(u),fx)","if(f)hitUnit(st,f,v.skill==='gale'?atk:sAmt(u),fx)");
R("hitUnit(st,side2[Math.floor(Math.random()*side2.length)],u.aw?2:1,fx)","hitUnit(st,side2[Math.floor(Math.random()*side2.length)],(u.aw?2:1)*DS,fx)");
R("if(e.hp>0)hitUnit(st,e,skillVal(u),fx)","if(e.hp>0)hitUnit(st,e,sAmt(u),fx)");
R("hitUnit(st,u,1,fx)}if(u.toxin>0){u.toxin--;u.atk=Math.max(0,u.atk-1);","hitUnit(st,u,DS,fx)}if(u.toxin>0){u.toxin--;u.atk=Math.max(0,u.atk-DS);");
R("txt:'독소 -1'","txt:'독소 -'+DS");
R("if(v.skill==='reckless'){u.hp-=1;fx.push({to:'u'+u.uid,dmg:1,k:'dmg'})}","if(v.skill==='reckless'){u.hp-=DS;fx.push({to:'u'+u.uid,dmg:DS,k:'dmg'})}");
R("u.atk+=1;fx.push({to:'u'+u.uid,txt:'과열 +1'","u.atk+=DS;fx.push({to:'u'+u.uid,txt:'과열 +'+DS");
// startTurnEffects
R("if(u.poison>0){u.poison--;u.hp-=1;fx.push({to:'u'+u.uid,dmg:1,k:'dmg'})}","if(u.poison>0){u.poison--;u.hp-=DS;fx.push({to:'u'+u.uid,dmg:DS,k:'dmg'})}");
R("Math.min(u.aw?4:2,u.max-u.hp)","Math.min((u.aw?4:2)*DS,u.max-u.hp)");
R("if(u.aw&&u.hp<u.max){u.hp+=1;fx.push({to:'u'+u.uid,dmg:1,k:'heal'})}","if(u.aw&&u.hp<u.max){const rh=Math.min(DS,u.max-u.hp);u.hp+=rh;fx.push({to:'u'+u.uid,dmg:rh,k:'heal'})}");
R("if(st.cmd[side].hp<st.cmd[side].max){st.cmd[side].hp+=1;fx.push({to:'cmd-'+side,dmg:1,k:'heal'})}}","if(st.cmd[side].hp<st.cmd[side].max){const th=Math.min(DS,st.cmd[side].max-st.cmd[side].hp);st.cmd[side].hp+=th;fx.push({to:'cmd-'+side,dmg:th,k:'heal'})}}");
R("if(sk==='root'&&u.hp<u.max){u.hp+=1;fx.push({to:'u'+u.uid,dmg:1,k:'heal'})}","if(sk==='root'&&u.hp<u.max){const oh=Math.min(DS,u.max-u.hp);u.hp+=oh;fx.push({to:'u'+u.uid,dmg:oh,k:'heal'})}");
R("o.max+=skillVal(u);o.hp+=skillVal(u);fx.push({to:'u'+o.uid,txt:'체력 +'+skillVal(u)","o.max+=sAmt(u);o.hp+=sAmt(u);fx.push({to:'u'+o.uid,txt:'체력 +'+sAmt(u)");
R("if(u.aw&&o.hp<o.max)o.hp+=1","if(u.aw&&o.hp<o.max)o.hp=Math.min(o.max,o.hp+DS)");
R("o.atk+=skillVal(u);fx.push({to:'u'+o.uid,txt:'고무 +'+skillVal(u)","o.atk+=sAmt(u);fx.push({to:'u'+o.uid,txt:'고무 +'+sAmt(u)");
R("hitUnit(st,tg,2,fx)","hitUnit(st,tg,2*DS,fx)");
R("const o=al[Math.floor(Math.random()*al.length)];o.hp+=1;fx.push({to:'u'+o.uid,dmg:1,k:'heal'})","const o=al[Math.floor(Math.random()*al.length)];const mh=Math.min(DS,o.max-o.hp);o.hp+=mh;fx.push({to:'u'+o.uid,dmg:mh,k:'heal'})");
R("if(facLv(st,side,'bastion')>=1&&st.cmd[side].hp<st.cmd[side].max){st.cmd[side].hp+=1;fx.push({to:'cmd-'+side,dmg:1,k:'heal'})}","if(facLv(st,side,'bastion')>=1&&st.cmd[side].hp<st.cmd[side].max){const bh=Math.min(DS,st.cmd[side].max-st.cmd[side].hp);st.cmd[side].hp+=bh;fx.push({to:'cmd-'+side,dmg:bh,k:'heal'})}");
R("if(u.hp>0&&u.hp<u.max&&V(u.key).fac==='wild'){u.hp+=1;fx.push({to:'u'+u.uid,dmg:1,k:'heal'})}","if(u.hp>0&&u.hp<u.max&&V(u.key).fac==='wild'){const wh=Math.min(DS,u.max-u.hp);u.hp+=wh;fx.push({to:'u'+u.uid,dmg:wh,k:'heal'})}");
R("st.cmd.e.hp=Math.min(st.cmd.e.max,st.cmd.e.hp+2);fx.push({to:'cmd-e',dmg:2,","st.cmd.e.hp=Math.min(st.cmd.e.max,st.cmd.e.hp+2*DS);fx.push({to:'cmd-e',dmg:2*DS,");
R("eachUnit(st,'e',u=>{u.bonus+=1;","eachUnit(st,'e',u=>{u.bonus+=DS;");
R("u.grw=(u.grw|0)+1;u.max+=1;u.hp+=1;","u.grw=(u.grw|0)+1;u.max+=DS;u.hp+=DS;");
R("if(t&&canAffect(t)&&t.atk>1){t.atk-=1;fx.push({to:'u'+t.uid,txt:'저주 -1'","if(t&&canAffect(t)&&t.atk>DS){t.atk-=DS;fx.push({to:'u'+t.uid,txt:'저주 -'+DS");
// mergeEffect
R("const h=Math.min(2,o.max-o.hp);o.hp+=h;","const h=Math.min(2*DS,o.max-o.hp);o.hp+=h;");
R("hitUnit(st,t,1,fx)","hitUnit(st,t,DS,fx)",2);
R("if(k==='inspire')laneUnits(st,side,l).forEach(o=>{if(o!==u&&o.atk>0)o.atk+=1});","if(k==='inspire')laneUnits(st,side,l).forEach(o=>{if(o!==u&&o.atk>0)o.atk+=DS});");
R("front.atk=Math.max(0,front.atk-2)","front.atk=Math.max(0,front.atk-2*DS)");
R("if(k==='rage2')u.atk+=2;","if(k==='rage2')u.atk+=2*DS;");
R("const b=u.aw?10:5;nu.max+=b;nu.hp+=b","const b=(u.aw?10:5)*DS;nu.max+=b;nu.hp+=b");
// warlord skills
s=s.replace(/hitUnit\(st,(\w+),(\d)\+pw,fx\)/g,(m,a,n)=>`hitUnit(st,${a},(${n}+pw)*DS,fx)`);
R("hitCmd(st,F,3+pw,fx,null)","hitCmd(st,F,(3+pw)*DS,fx,null)");
R("target.atk=Math.max(0,target.atk-2-pw);","target.atk=Math.max(0,target.atk-(2+pw)*DS);");
R("txt:'공격 -'+(2+pw)+' · 독 '+(2+pw)","txt:'공격 -'+(2+pw)*DS+' · 독 '+(2+pw)");
R("const h=Math.min(2+pw,u.max-u.hp)","const h=Math.min((2+pw)*DS,u.max-u.hp)");
R("const a=1+(wsLv(M)>=7?1:0);","const a=(1+(wsLv(M)>=7?1:0))*DS;");
R("cmdHeal(6+2*pw);allies().forEach(u=>{u.max+=2;u.hp+=2;fx.push({to:'u'+u.uid,dmg:2,","cmdHeal((6+2*pw)*DS);allies().forEach(u=>{u.max+=2*DS;u.hp+=2*DS;fx.push({to:'u'+u.uid,dmg:2*DS,");
R("allies().forEach(u=>{u.atk+=2;u.max+=2;u.hp+=2;","allies().forEach(u=>{u.atk+=2*DS;u.max+=2*DS;u.hp+=2*DS;");
R("function strikeDmg(){return 1+Math.floor(st.round/4)}","function strikeDmg(){return (1+Math.floor(st.round/4))*DS}");
R("st.cmd[M].hp<=st.cmd[M].max-4||","st.cmd[M].hp<=st.cmd[M].max-4*DS||");
// AI evaluation constants
R("function unitVal(st,u){return effAtk(st,u)*2+u.hp*.8+(u.armor?2:0)+(u.charges?2:0)-u.poison}","function unitVal(st,u){return effAtk(st,u)*2+u.hp*.8+(u.armor?2*DS:0)+(u.charges?2*DS:0)-u.poison*DS}");
R("    t+=1.2;\n","    t+=1.2*DS;\n");
R("if(c==='melee'&&r===0)s+=.6;if((c==='ranged'||c==='magic')&&r===2)s+=.5;if(c==='support'&&r===2)s+=.6;if(c==='building'&&r===0)s+=.4","if(c==='melee'&&r===0)s+=.6*DS;if((c==='ranged'||c==='magic')&&r===2)s+=.5*DS;if(c==='support'&&r===2)s+=.6*DS;if(c==='building'&&r===0)s+=.4*DS");
// commander / boss hp sources
R("return W.hp+(wlLv(id)-1)}","return (W.hp+(wlLv(id)-1))*DS}");
R("wlHp()+li*2","wlHp()+li*2*DS",7);
R("eHp:S.hp","eHp:S.hp*DS",2);
R("eHp:30+lv*2","eHp:(30+lv*2)*DS");
R("eHp:OW.hp+((opp.wlLv|0||1)-1)+leagueIdx(opp.trophies||0)*2","eHp:(OW.hp+((opp.wlLv|0||1)-1)+leagueIdx(opp.trophies||0)*2)*DS");
R("eHp:OW.hp+((opp.wlLv|0||1)-1)+oli*2","eHp:(OW.hp+((opp.wlLv|0||1)-1)+oli*2)*DS");
R("eHp:20+li*2","eHp:(20+li*2)*DS",2);
R("eHp:Math.round(14+f*1.6)","eHp:Math.round((14+f*1.6)*DS)");
R("eHp:16+w*3","eHp:(16+w*3)*DS");
R("function raidMax(lv){return 90+lv*40}","function raidMax(lv){return (90+lv*40)*DS}");
R("gold=dmg*4;dust=Math.floor(dmg/5);","gold=Math.round(dmg/DS*4);dust=Math.floor(dmg/DS/5);");
R("st.cmd.p.hp+3);","st.cmd.p.hp+3*DS);");
R("cmd:{p:{hp:c.pHp||22,","cmd:{p:{hp:c.pHp||22*DS,");
R("const td=new Date().toDateString();if(save.dg.day!==td)","if(!save.dg.ds){if(save.dg.raidHp)save.dg.raidHp*=DS;if(save.dg.run&&save.dg.run.hp)save.dg.run.hp*=DS;save.dg.ds=1;persist()}const td=new Date().toDateString();if(save.dg.day!==td)");
R("save.dg={wk,mode:","save.dg={ds:1,wk,mode:");
// power: stats already x10
R("return Math.round(b.a*10+b.h*5+(v.sv||0)*8+v.tier*20+(v.cls==='support'?25:v.cls==='building'?15:0)+(isAwake(id,o.lv,o.rb)?20:0))","return Math.round(b.a*10+b.h*5+DS*((v.sv||0)*8+v.tier*20+(v.cls==='support'?25:v.cls==='building'?15:0)+(isAwake(id,o.lv,o.rb)?20:0)))");
// ---- texts: amounts x10 (counts/turns untouched)
s=s.replace(/(\d+) (피해|회복)/g,(m,n,w)=>(+n*DS)+' '+w)
 .replace(/(공격|체력|피해) ([+-])(\d+)/g,(m,a,sg,n)=>a+' '+sg+(+n*DS))
 .replace(/피해가 (\d+) 줄/g,(m,n)=>'피해가 '+(+n*DS)+' 줄');
R("해골(1/2) 소환","해골(10/20) 소환");
R("공격력을 1로 만든다","공격력을 10으로 만든다");
R("(1 아래로는 안 내려감)","(10 아래로는 안 내려감)");
R("(합체하면 -2)","(합체하면 -20)");
R("(기본 26)","(기본 260)");
const AW2={guard:'수호 피해 감소 -10 → -20',volley:'추가 피해 10 → 20',sanctuary:'추가 회복 10 → 20',regrow:'재생 20 → 40',breath:'놓을 때 피해 20 → 40',moonlight:'달빛 회복 10 → 20',spring:'봄의 축복 회복 30 → 50',fortress:'감시탑 체력 +50 → +100',lightbless:'회복 10 → 20',stealatk:'강탈 10 → 20',curselink:'저주 피해 10 → 20'};
for(const k in AW2){const re=new RegExp("(const AWD=\\{[^\\n]*?\\b"+k+":')[^']*'");if(!re.test(s))throw new Error('AWD '+k);s=s.replace(re,"$1"+AW2[k]+"'")}
R("v3.8.1 베타","v3.9 베타");
const sc=[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);sc.forEach(c=>new Function(c));
fs.writeFileSync('index.html',s);console.log('ok');
