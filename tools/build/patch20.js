const fs=require('fs');let s=fs.readFileSync('index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('miss: '+a.slice(0,100));s=s.split(a).join(b)};
rep('\nfunction synChips(side){','\n'+fs.readFileSync('build/rig.js','utf8')+'\nfunction synChips(side){');
// attack: play rig concurrently
rep("async function animAttack(e){\n  const el=document.getElementById('u'+e.from);if(!el)return;\n  const v=V(e.key);const body=el.querySelector('.ubody');",
"async function animAttack(e){\n  const el=document.getElementById('u'+e.from);if(!el)return;\n  const v=V(e.key);const body=el.querySelector('.ubody');\n  const mo=motionFor(v);if(mo)rigPlay(unitImg(el),mo,v.cls==='melee'?640:560);");
// heal anim: support pose
rep("async function animHeal(e){sfx('heal');","async function animHeal(e){sfx('heal');{const he=document.getElementById('u'+e.from);if(he)rigPlay(unitImg(he),'support',520)}");
// hit reaction: rig hit on damaged units (not buildings)
rep("      else{const b=el.querySelector('.ubody');const dir=el.classList.contains('p')?-1:1;","      else{if(!el.classList.contains('cls-building'))rigPlay(unitImg(el),'hit',360);const b=el.querySelector('.ubody');const dir=el.classList.contains('p')?-1:1;");
// commander cast pose
rep("  const cp=document.getElementById('cmd-p');if(cp){skillCall(cp,W.act.n);","  const cp=document.getElementById('cmd-p');if(cp){rigPlay(cp.querySelector('.cbody img'),'cast',700);skillCall(cp,W.act.n);");
// settings toggle for rig (performance)
rep("  <div class=\"setrow\"><span style=\"opacity:.7\">처음부터 다시 하기</span>","  <div class=\"setrow\"><span>캐릭터 관절 애니메이션 <small style=\"opacity:.6\">(느린 기기면 끄기)</small></span><button class=\"btn sm ${save.noRig?'sub':'grn'}\" id=\"stRig\">${save.noRig?'꺼짐':'켜짐'}</button></div>\n  <div class=\"setrow\"><span style=\"opacity:.7\">처음부터 다시 하기</span>");
rep("  m.querySelector('#stMute').onclick=","  m.querySelector('#stRig').onclick=()=>{save.noRig=!save.noRig;persist();m.remove();showSettings()};\n  m.querySelector('#stMute').onclick=");
rep("const VERSION='v1.9 베타';","const VERSION='v2.0 베타';");
rep('</style>',`
.rigc{position:absolute;left:50%;bottom:0;transform-origin:50% 100%}
.unit .ubody .rigc{left:0;top:0;bottom:auto}
.unit.e .rigc{transform:scaleX(-1)}
.cbody .rigc{left:0;right:0;bottom:6px;margin:auto;animation:none!important}
.cmdp.e .cbody .rigc{transform:scaleX(-1)}
</style>`);
fs.writeFileSync('index.html',s);new Function(s.split('<script>')[1].split('</script>')[0]);console.log('ok');
