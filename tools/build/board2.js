const BGEO={y0:96,y1:420,wTop:500,wBot:690,cx:480,ts:[0,.225,.47,.73,1]};
function bgW(t){return BGEO.wTop+(BGEO.wBot-BGEO.wTop)*t}
function bgPt(c,t){return [BGEO.cx+(c/6-.5)*bgW(t),BGEO.y0+(BGEO.y1-BGEO.y0)*t]}
function colOf(side,r){return side==='p'?2-r:3+r}
function buildBattleDOM(){
  let cells='',polys='';
  for(const side of ['p','e'])for(let r=0;r<COLS;r++)for(let l=0;l<LANES;l++){
    const c=colOf(side,r),t0=BGEO.ts[l],t1=BGEO.ts[l+1];
    const A=bgPt(c,t0),B=bgPt(c+1,t0),C=bgPt(c+1,t1),D=bgPt(c,t1);
    const left=Math.min(A[0],D[0]),right=Math.max(B[0],C[0]),top=A[1],bot=D[1];
    const sc=(.8+.3*((t0+t1)/2)).toFixed(3);
    cells+=`<div class="cell" id="cell-${side}-${r}-${l}" data-side="${side}" data-r="${r}" data-l="${l}" style="left:${left.toFixed(1)}px;top:${top.toFixed(1)}px;width:${(right-left).toFixed(1)}px;height:${(bot-top).toFixed(1)}px;z-index:${l+2};--sc:${sc}"></div>`;
    polys+=`<polygon id="pg-${side}-${r}-${l}" class="gp ${side}" data-side="${side}" data-r="${r}" data-l="${l}" points="${[A,B,C,D].map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}"/>`;
  }
  const mid=bgPt(3,0),midB=bgPt(3,1);
  app.innerHTML=`<div class="screen battle field b2">
   <svg class="bsvg" viewBox="0 0 960 540"><g>${polys}</g><line x1="${mid[0]}" y1="${mid[1]}" x2="${midB[0]}" y2="${midB[1]}" class="midl"/></svg>
   ${cells}
   <div class="cmdx p" id="cmd-p"></div>
   <div class="cmdx e" id="cmd-e"></div>
   <div class="btop2" id="bTop"></div>
   <div class="bctrl"><button class="speed" id="bSpeed"></button><button class="speed" id="bAuto"></button><button class="speed" id="bGive">포기</button></div>
   <div class="bbot2" id="bBot"></div>
   <div class="fxl" id="fxl"></div>
  </div>`;
  BD={sig:'',top:app.querySelector('#bTop'),cp:app.querySelector('#cmd-p'),ce:app.querySelector('#cmd-e'),bot:app.querySelector('#bBot'),fxl:app.querySelector('#fxl')};
  app.querySelector('.bsvg').onclick=e=>{const g=e.target.closest('polygon');if(!g)return;const side=g.dataset.side,r=+g.dataset.r,l=+g.dataset.l;
    if(side==='p'){const sel=ui.sel>=0?ui.hand[ui.sel]:null;
      if(ui.phase==='choose'&&sel&&validCells(st,'p',sel).some(x=>x[0]===r&&x[1]===l)){ui.resolve({type:'place',hi:ui.sel,r,l});return}
      const u=st.board.p[r][l];if(u){ui.info=infoText(u);renderBattle()}return}
    const u=st.board.e[r][l];
    if(ui.targeting){const A=(WARLORDS[st.wl]||WARLORDS.asten).act;if(A.target==='lane'){if(!laneUnits(st,'e',l).length)return toast('적이 있는 줄을 고르세요');useWarlordSkill(l);return}if(u){useWarlordSkill(u);return}}
    if(u){ui.info=infoText(u);renderBattle()}};
}
function cmdPanelHTML(side){
  const c=st.cmd[side];
  const art=side==='p'?(WARLORDS[st.wl]||WARLORDS.asten).art:lookArt(cfg.eLook);
  return `<div class="chp ${c.hp<=c.max*.3?'low':''}"><span class="hrt">♥</span>${c.hp}<small>/${c.max}</small></div>${cmdBody(art)}${synChips(side)}`;
}
function topBarHTML(){
  const W=WARLORDS[st.wl]||WARLORDS.asten;const li=leagueIdx(save.trophies);
  const myTurn=ui.log==='내 턴'||ui.phase==='choose';
  return `<div class="tname p"><span class="lgb" style="--lc:${LEAGUES[li].c}">${li+1}</span><b>${W.n}</b><small>Lv${wlLv(st.wl)}</small></div>
  <div class="tturn"><div class="tt">턴 ${st.round}<small>/${MAX_ROUND}</small></div><div class="ts ${myTurn?'me':'en'}">${myTurn?'내 차례':'적 차례'}</div></div>
  <div class="tname e"><b>${esc(cfg.eName.replace('AI 도전자 · ',''))}</b>${cfg.passiveName?`<small style="color:#ff8aa8">${cfg.passiveName}</small>`:`<small>${cfg.mode==='arena'?'AI 도전자':cfg.mode==='daily'?'오늘의 보스':'모험'}</small>`}</div>`;
}
