const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep1=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw new Error('count '+n+': '+a.slice(0,90));s=s.replace(a,b)};
// 엘리아: 두 번째 대상 피해 60%
rep1("ts.forEach(t2=>hitUnit(st,t2,atk,fx))}","ts.forEach(t2=>hitUnit(st,t2,v.skill==='lance'?Math.ceil(atk*.6):atk,fx))}");
rep1("skill:'lance',sv:0,desc:'돌격창: 줄 앞의 적 2명을 함께 공격'","skill:'lance',sv:0,desc:'돌격창: 줄 앞의 적 2명을 함께 공격 (두 번째는 60% 피해)'");
// 실바: 체력 5 -> 4
rep1("sniper:{fac:'wild',name:'실바',cls:'ranged',rar:1,atk:3,hp:5,","sniper:{fac:'wild',name:'실바',cls:'ranged',rar:1,atk:3,hp:4,");
// 레나: 돌진 2 -> 1
rep1("skill:'charge',sv:2,desc:'돌진: 놓을 때 같은 라인 맨 앞 적에게 2 피해'","skill:'charge',sv:1,desc:'돌진: 놓을 때 같은 라인 맨 앞 적에게 1 피해'");
// 건물 전체 체력 +2
let n=0;s=s.replace(/(cls:'building',fixed:true,rar:\d,atk:0,hp:)(\d+)/g,(m,a,h)=>{n++;return a+(+h+2)});if(n!==12)throw new Error('bld '+n);
rep1("v3.7 베타","v3.7.1 베타");
const sc=[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);sc.forEach(c=>new Function(c));
fs.writeFileSync('index.html',s);console.log('ok',n);
