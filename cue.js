'use strict';
// Score on film time; the approach slows before each cue, retries only rewind the gesture.
window.CourtCues=function({stage,audio,draw,replay,finish,pose}){
 const call=audio.stageVoice?.();
 const list=[
  [1.23,'F','挑灯入幕'],[6.56,'Space','翻腕扬袖',.68],[13.34,'D','接枪'],[14.38,'A','撤步'],
  [15.65,'D','回挑'],[17.79,'A','换杆'],[18.60,'D','架枪'],[19.32,'A','拦锋'],[20.56,'D','送锋'],
  [24.07,'Space','起浪',1.04],[27.32,'Space','推潮',.86],[30.70,'Space','漫山',1.16],
  [34.48,'A','撤景'],[39.38,'F','谢幕']
 ];
 const $=s=>document.getElementById(s);
 const hud=document.createElement('aside');hud.id='cue54';
 hud.innerHTML='<span id="line54"></span><button id="pad54" aria-label="操杆"><i></i><b></b></button><span id="judgement54"></span>';
 stage.appendChild(hud);hud.hidden=true;
 const pad=$('pad54'),label=$('line54'),result=$('judgement54'),key=pad.querySelector('b');
 let n=0,t=0,held='',visible=false,retry=0,attempts=0,combo=0,best=0,perfect=0,miss=0,lastPulse=-1,lastAccent=-1,feedback=0;
 const enabled=()=>!replay&&$('overlay').hidden&&!document.hidden&&n<list.length&&!retry;
 function stamp(s,fail=false){
  result.textContent=s;result.className=fail?'lost':'';
  feedback=.53;hud.hidden=false
 }
 function fail(){
  if(!enabled()||!visible)return;
  held='';combo=0;miss++;attempts++;retry=.46;visible=false;
  stamp('偏拍　·　再来一次',true);pad.hidden=true;label.textContent='';audio.hit(0)
 }
 function accept(error){
  const great=error<.064;
  if(great)perfect++;
  combo++;best=Math.max(combo,best);
  stamp((great?'精准':'接住')+'　× '+combo);
  audio.hit(great?2:0);
  pose(n);held='';visible=false;n++;attempts=0;
  pad.hidden=true;label.textContent=''
 }
 function input(k,down){
  if(!enabled()||!visible)return;
  const [at,want,,duration=0]=list[n],gap=at-t,tol=.14+Math.min(3,attempts)*.025;
  if(down){
   if(held)return;
   if(k!==want)return fail();
   if(duration){
    if(gap<duration*.54)return fail();
    held=k;audio.hit(3);
   }else if(Math.abs(gap)<=tol)accept(Math.abs(gap));else fail()
  }else if(held===k){
   if(Math.abs(gap)<=tol)accept(Math.abs(gap));else fail()
  }
 }
 function keyEvent(e){
  if(!['KeyF','Space','KeyA','KeyD','ArrowLeft','ArrowRight'].includes(e.code)||!$('overlay').hidden)return;
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
  const k=({KeyF:'F',KeyA:'A',KeyD:'D',ArrowLeft:'A',ArrowRight:'D',Space:'Space'})[e.code];
  input(k,e.type==='keydown')
 }
 function suspend(){if(held){t=list[n][0]-list[n][3]-.14;held=''}}
 function dispose(){
  audio.quiet?.();
  for(const e of ['keydown','keyup'])window.removeEventListener(e,keyEvent,true);
  window.removeEventListener('blur',suspend);document.removeEventListener('visibilitychange',suspend);
  hud.remove();window.stopCues=null;window.suspendCues=null
 }
 for(const e of ['keydown','keyup'])window.addEventListener(e,keyEvent,true);
 window.addEventListener('blur',suspend);document.addEventListener('visibilitychange',suspend);
 window.stopCues=dispose;window.suspendCues=suspend;
 pad.onpointerdown=e=>{e.preventDefault();pad.setPointerCapture(e.pointerId);input(list[n]?.[1],true)};
 pad.onpointerup=()=>{if(held)input(held,false)};pad.onpointercancel=suspend;
 function sound(){
  call?.(t);
  const pulse=Math.floor(t*8);
  if(window.Jinshan.accents.some(at=>lastAccent<at&&t>=at))audio.hit(1);
  lastAccent=t;
  if(pulse===lastPulse)return;
  lastPulse=pulse;
  if([104,112,119,123,132,138,145,152,160,168,173,189,191,209,215,218,237,242,244,251].includes(pulse))audio.hit(0);
  if([14,22,30,37,66,73,88,95,105,109,113,120,124,135,141,147,154,162,170,185,188,190,212,214,240,243,301,312].includes(pulse))audio.hit(2)
 }
 function tick(dt){
  if(document.hidden)return t;
  if(feedback>0){feedback-=dt;if(feedback<=0)result.textContent=''}
  if(retry>0){
   retry-=dt;
   if(retry<=0){retry=0;const c=list[n];t=c[0]-(c[3]||0)-.56;lastPulse=Math.floor(t*8);lastAccent=t;draw(t)}
   return t
  }
  if(!replay&&n<list.length){
   const [at,want,name,duration=0]=list[n],gap=at-t,tol=.14+Math.min(3,attempts)*.025;
   const begin=duration+.51;
   visible=gap<=begin;
   if(visible){
    hud.hidden=false;pad.hidden=false;
    const target=Math.abs(gap)<=tol,ready=duration&&!held;
    key.textContent=want==='Space'?'空格':want;
    label.textContent=name+'　'+(ready?'按住':duration?'松开':want==='A'?'向左':want==='D'?'向右':'点按');
    pad.className=(target?'inTime ':'')+(held?'hold ':'')+(ready?'ready':'');
    pad.style.setProperty('--size',String(1+1.12*gap/begin));
    pad.style.setProperty('--charge',(Math.max(0,Math.min(1,1-gap/(duration||begin)))*360)+'deg');
    pad.setAttribute('aria-label',label.textContent+' '+key.textContent);
    if(gap< -tol||ready&&gap<duration*.53){fail();return t}
   }else{label.textContent='';pad.hidden=true;hud.hidden=feedback<=0}
   const slowed=visible?(gap<.23?.42:duration&&held?.95:.69):1;
   t+=dt*slowed/(visible?1+Math.min(attempts,3)*.23:1)
  }else{
   t+=dt;hud.hidden=feedback<=0;
   if(replay&&n<list.length&&t>=list[n][0])pose(n++)
  }
  draw(Math.min(42,t));sound();
  if(t>=42){dispose();finish(replay?'':'十四式　·　精准 '+perfect+'　·　最长连贯 '+best+'　·　重试 '+miss);return -1}
  return t
 }
 return tick
};
