'use strict';
window.CourtFilm=function({camera,scene,renderer,lane,audio,guests,player,lights}){
 const T=THREE,$=s=>document.getElementById(s),clamp=x=>Math.max(0,Math.min(1,x)),S=(x,a,b)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
 const {sin,cos,PI}=Math;
 let state=null,images=null;
 function preload(){
  if(images)return;
  images=['flood','dawn'].map(name=>{const i=new Image();i.src='assets/'+name+'57.png';return i})
 }
 function start(kind,finish){
  preload();const first=kind==='entry';
  const wrap=document.createElement('section');wrap.id='film57';
  wrap.innerHTML='<canvas></canvas><div class="wash"></div><div class="sub" role="status"></div><button>跳过　››</button>';
  document.body.appendChild(wrap);document.body.classList.add('reel57');
  const canvas=wrap.querySelector('canvas'),stage=$('stage51');
  if(!first)stage.classList.add('in57');
  const view=camera.clone(false);
  state={first,finish,wrap,stage,view,canvas,g:canvas.getContext('2d'),sub:wrap.querySelector('.sub'),wash:wrap.querySelector('.wash'),time:0};
  wrap.querySelector('button').onclick=end;
  if(document.pointerLockElement)document.exitPointerLock?.();
  player.root.visible=false;tick(0,performance.now())
 }
 function end(){
  const f=state;if(!f)return;
  state=null;f.wrap.remove();document.body.classList.remove('reel57');
  f.stage.classList.remove('in57');f.stage.style.transform='';f.stage.style.opacity='';
  if(!f.first)audio.quiet();
  f.finish()
 }
 function frame(f,t){
  const {canvas:c,g}=f,w=Math.round(Math.min(innerWidth*devicePixelRatio,1920)),h=Math.round(w*innerHeight/innerWidth);
  if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  g.clearRect(0,0,w,h);g.fillStyle='#0f1727';g.fillRect(0,0,w,h);
  function plate(i,opacity,k,anchor){
   const p=images[i];if(!p.naturalWidth)return;
   const scale=Math.max(w/p.naturalWidth,h/p.naturalHeight)*k;
   const W=p.naturalWidth*scale,H=p.naturalHeight*scale;
   g.globalAlpha=opacity;g.drawImage(p,(w-W)*anchor,(h-H)*.41,W,H);g.globalAlpha=1
  }
  const ebb=S(t,6.7,8.35),storm=1-ebb;
  if(storm>0)plate(0,1,1.19-.17*S(t,.6,8),.19+.59*S(t,1,7.6));
  if(ebb)plate(1,ebb,1+.114*S(t,7,14.2),.69);
  // Wind-driven rain, ballistics for breaking spray, warm pollen after the storm.
  g.save();g.scale(w/1600,h/900);g.globalCompositeOperation='lighter';
  if(storm>0){
   for(let i=0;i<280;i++){
    const a=i*.4683%1,dy=(i*193+t*(670+a*680))%1040-65,x=(i*73.86-dy*.48+1800)%1800-90;
    g.strokeStyle='rgba(188,217,250,'+storm*(.055+.175*a)+')';g.lineWidth=.6+a;g.beginPath();g.moveTo(x,dy);g.lineTo(x-5-9*a,dy+10+18*a);g.stroke()
   }
   for(let i=0;i<290;i++){
    const life=(t*(.51+.27*sin(i))+.618*i)%1,r=i*14.369%1,v=290+r*520;
    const x=(i%2?1450:720)+170*sin(i*32)-life*(90+180*r),y=705-110*cos(i*.26)-v*life+880*life*life;
    g.fillStyle='rgba(173,214,237,'+(.67*storm*sin(PI*life))+')';
    g.beginPath();g.arc(x,y,.8+2.3*r,0,2*PI);g.fill()
   }
   const flash=.35*Math.exp(-((t-2.44)**2)*42)+.13*Math.exp(-((t-2.77)**2)*75);
   g.fillStyle='rgba(166,196,255,'+flash+')';g.fillRect(0,0,1600,900)
  }
  for(let i=0;i<150;i++){
   const x=(i*431+1920-t*27)%1660,y=860-(i*97+t*(23+12*cos(i)))%900;
   g.fillStyle='rgba(255,193,100,'+ebb*(.27+.26*sin(i+3*t))+')';g.beginPath();g.arc(x,y,1.1+.9*sin(i),0,2*PI);g.fill()
  }
  g.restore()
 }
 function tick(dt,now){
  const f=state;if(!f)return;
  const {view,first,stage,canvas,sub,wash}=f;
  const old=f.time,t=f.time+=dt;
  const at=v=>old<v&&t>=v;
  let subtitle='',world=false;
  view.aspect=innerWidth/innerHeight;
  if(first){
   world=true;canvas.hidden=true;
   wash.style.opacity=Math.max(1-S(t,0,.62),S(t,18.15,18.96));
   const u=S(t,0,5.35),v=S(t,4.17,10.3),seat=S(t,9.2,15.2);
   view.position.set(-1.95+u*.72-2.86*v+3.64*seat,1.39+.62*u+.98*v-.92*seat,8.15-5.66*u-8.44*v);
   view.lookAt(0,1.25-.16*v+.06*seat,13.24-5.47*u-8.21*v-2.01*seat);view.fov=47+v*15+seat*17;
   if(t>10.28){
    const settle=S(t,10.28,18.95);
    view.position.set(2.24-1.93*settle,2.53+.64*settle,4.32-2.7*settle);
    view.lookAt(0,1.18,-3.6);view.fov=73
   }
   wash.style.opacity=Math.max(+wash.style.opacity,1-S(Math.abs(t-10.28),0,.42));
   // Match the walkers' forward motion while keeping the camera independent of footfall.
   const inset=(a,b,id,dx,dz,h)=>{
    if(t<a-.15||t>b+.15)return;
    wash.style.opacity=Math.max(+wash.style.opacity,.94*(1-S(Math.min(Math.abs(t-a),Math.abs(t-b)),0,.15)));
    if(t<a||t>b)return;
    const p=guests.people[id],u=S(t,a,b),x=p.a.position.x,z=p.a.position.z;
    const eye=1.56*p.s+.17*(1-S(Math.abs(z-12.15),0,.85));
    view.position.set(x+dx*(1.08-u*.24),eye+h,z-dz-.18*u);
    view.lookAt(x+.12*dx,eye-.084,z);view.fov=30+3*u
   };
   inset(4.67,7.48,1,-.56,1.27,.012);
   inset(11.17,14.12,2,.43,1.2,.154);
   subtitle=t<1.57?'':t<4.7?'街坊　　快进来，今儿个唱什么戏呀？':t<7.78?'水漫金山！咱们坐前排吧。':t<11.32?'我小时候，也在这院儿里听过戏。':t<14.96?'那条白蛇，真是用一张皮子刻的？':'嘘，灯亮了，等着瞧吧。'
  }else{
   const enter=S(t,0,1.84);
   stage.style.transform='scale('+(1+.63*enter)+')';stage.style.opacity=1-enter;
   canvas.style.opacity=S(t,.36,1.82)*(1-S(t,13.5,15.14));canvas.hidden=t>=15.2;
   if(!canvas.hidden)frame(f,t);
   if(at(.25)||at(2.47)||at(4.3)||at(6.1))audio.ambient('water',sin(t)*.66,t>6?.52:1);
   if(at(2.55))audio.ambient('storm');
   if(at(3.1))audio.neighbor(9,.3,1,1.12);
   if(at(7.32))audio.neighbor(10,-.23,1,1.1);
   if(at(11.48))audio.neighbor(11,-.15,1,1.1);
   subtitle=t<2.98?'':t<5.94?'小青　　姐姐，寺又高了一丈！':t<7.24?'':t<11.36?'白素贞　　小青，收了水吧。莫再伤了百姓。':t<14.91?'官人，断桥上，我等你。':'';
   if(at(15.32)){audio.hit(1);guests.ovation()}
   if(t>13.32){
    // Match the fade to the gauze, then hold a seated-height view of the applause.
    world=true;
    if(t<15.32){
     view.position.set(0,1.55,-4.68);view.lookAt(0,2.22,-7);view.fov=51
    }else if(t<18.6){
     const beat=S(t,15.32,18.6);
     view.position.set(-1.7-.33*beat,1.49,-6.48-.27*beat);
     view.lookAt(-2.87-.27*beat,1.063,-4.49);view.fov=35+beat*2
    }else{
     view.position.set(0,1.55,.52);view.lookAt(0,1.91,-7);view.fov=53;
     if(t>18.94&&t<21.43)subtitle='一方影窗，一院灯火。'
    }
    wash.style.opacity=Math.max(S(t,21.21,22.08),.98*(1-S(Math.min(Math.abs(t-15.32),Math.abs(t-18.6)),0,.26)))
   }
  }
  if(sub.textContent!==subtitle)sub.textContent=subtitle;
  if(world){
   view.updateProjectionMatrix();view.updateMatrixWorld();
   // The stage and sky listen to the gameplay camera; lend it the shot pose for one frame.
   const pos=camera.position.clone(),q=camera.quaternion.clone();
   camera.position.copy(view.position);camera.quaternion.copy(view.quaternion);
   lane.tick(now);lights(now);renderer.render(scene,view);
   camera.position.copy(pos);camera.quaternion.copy(q)
  }
  if(t>=(first?19:22.12))end()
 }
 return {start,end,tick,preload,get active(){return !!state},get time(){return state?.time}}
};
