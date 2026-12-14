// v3.37 (사용자 직접 지시 2026-12-14 "전장에서 영웅들 움직임 좀 더 고도화" + "표정같은것도"):
// 1) 타격감: 피해 크기에 맞춘 넉백(밀림·기울기), 큰 넉백에 먼지, 강타 멈춤 조금 길게, 근접 돌진 잔상·발밑 먼지
// 2) 예비동작: 근접 웅크렸다 튀어나가기, 원거리 뒤로 젖혀 활 당기기(반짝), 마법 발밑 시전 원
// 3) 대기 개성: 영웅마다 엇갈린 두리번·무기 고쳐 잡기·숨 고르기, 체력 30% 이하 휘청, 공격력 오르면 들썩
// 4) 표정: 머리 위 감정 말풍선(분노·땀·하트·상승·어지러움·말없음·얼음·중독·느낌표·음표·시무룩), 글자 없는 SVG라 번역 불필요
// 5) 승패 포즈: 이긴 쪽 환호(두 번 뛰기·팔 들기), 진 쪽 주저앉기(고개 숙임·어두워짐)
// 설정 "캐릭터 관절 애니메이션"을 끄면(save.noRig) 1~3, 5의 새 동작은 꺼지고 말풍선만 남는다
const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(s.split(a).length!==2)throw new Error('miss/dup: '+a.slice(0,90));s=s.replace(a,b)};
R("const VERSION='v3.36 베타';","const VERSION='v3.37 베타';");
// 넉백: 피해 비율만큼 더 밀리고 기울었다가 돌아옴
R("if(b)b.animate([{transform:'translateX(0)',filter:'brightness(1)'},{transform:`translateX(${dir*9}px)`,filter:'brightness(3) saturate(0)',offset:.25},{transform:'translateX(0)',filter:'brightness(1)'}],{duration:320/SPEED})",
"if(b){const kb=hitKB(f.dmg,unitOfEl(f.to));b.animate([{transform:'translateX(0)',filter:'brightness(1)'},{transform:`translateX(${dir*kb}px) rotate(${dir*kb*.45}deg) scale(.95,1.03)`,filter:'brightness(3) saturate(0)',offset:.2},{transform:`translateX(${dir*kb*.3}px)`,filter:'brightness(1.15)',offset:.55},{transform:'translateX(0)',filter:'brightness(1)'}],{duration:(300+kb*7)/SPEED,easing:'ease-out'});if(kb>=15&&!save.noRig)puff(el.parentNode)}");
R("await sleep(110);app.classList.remove('hitstop')","await sleep(150);app.classList.remove('hitstop')");
// 승패 포즈: K.O. 연출 뒤, 결과 창 전에
R("if(GEN!==BGEN)return;await sleep(400);if(!st.timeout&&(st.cmd.e.hp<=0||st.cmd.p.hp<=0))await koFx(st.cmd.e.hp<=0?'e':'p');endBattle();",
"if(GEN!==BGEN)return;await sleep(400);if(!st.timeout&&(st.cmd.e.hp<=0||st.cmd.p.hp<=0))await koFx(st.cmd.e.hp<=0?'e':'p');await endPose();if(GEN!==BGEN)return;endBattle();");

const CSS=`
/* v3.37 전투 동작 고도화 */
.emo{position:absolute;left:66%;bottom:calc(16% + 60px);width:31px;height:29px;z-index:7;pointer-events:none;background:#fff;border-radius:50%;border:2px solid #000c;box-shadow:0 2px 4px #0007;display:flex;align-items:center;justify-content:center;transform-origin:20% 100%;animation:emoPop var(--ed,1.1s) ease-out forwards}
.emo:after{content:"";position:absolute;left:-3px;bottom:-5px;width:8px;height:8px;border-radius:50%;background:#fff;border:2px solid #000c}
.emo svg{width:19px;height:19px;display:block}
.unit.e .emo{left:auto;right:66%;transform-origin:80% 100%}
.unit.e .emo:after{left:auto;right:-3px}
@keyframes emoPop{0%{transform:scale(0) translateY(6px);opacity:0}14%{transform:scale(1.18);opacity:1}24%{transform:scale(1)}80%{transform:translateY(-4px);opacity:1}100%{transform:translateY(-9px);opacity:0}}
.unit.weak .ubody{animation:weakSway 1.25s ease-in-out infinite}
@keyframes weakSway{0%,100%{transform:rotate(0) translateY(1px) scaleY(.97)}30%{transform:rotate(-3deg) translateY(0)}70%{transform:rotate(2.5deg) translateY(1px)}}
.unit.ghost{pointer-events:none;filter:brightness(1.7) saturate(.25)}
.unit.ghost .stat,.unit.ghost .ic,.unit.ghost .shadow,.unit.ghost .emo{display:none!important}
.unit.ghost .ubody{animation:none!important}
.castc{position:absolute;left:50%;bottom:calc(16% - 12px);width:92px;height:28px;margin-left:-46px;border-radius:50%;border:2px solid #d9b8ff;box-shadow:0 0 12px #a86bff,inset 0 0 10px #a86bff;pointer-events:none;animation:castc .45s ease-out forwards}
@keyframes castc{0%{transform:scale(.3) rotate(0);opacity:0}40%{transform:scale(1);opacity:1}100%{transform:scale(1.25);opacity:0}}
.glint{position:absolute;left:68%;bottom:calc(16% + 46px);width:28px;height:28px;margin-left:-14px;background:radial-gradient(circle,#fff,#fff8 28%,#0000 65%);pointer-events:none;z-index:6;animation:glint .32s ease-out forwards}
.unit.e .glint{left:32%}
@keyframes glint{0%{transform:scale(.2) rotate(0);opacity:0}45%{transform:scale(1.1) rotate(45deg);opacity:1}100%{transform:scale(.6) rotate(90deg);opacity:0}}
`;
R("\n</style>",CSS+"\n</style>");

const JS="\n"+fs.readFileSync(__dirname+"/motion37.js","utf8"); // 전투 동작·표정 코드 본문

const k=s.lastIndexOf('</script>');s=s.slice(0,k)+JS+'\n'+s.slice(k);
[...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]));
fs.writeFileSync('index.html',s);console.log('ok');
