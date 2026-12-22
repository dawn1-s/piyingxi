'use strict';
const $=id=>document.getElementById(id), dialog=document.querySelector('dialog');
$('guide').onclick=()=>dialog.showModal();
$('close').onclick=()=>dialog.close();
$('full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{$('full').title='请按 F11 全屏'}
};
document.addEventListener('fullscreenchange',()=>{
 const label=document.fullscreenElement?'退出全屏':'全屏';
 $('full').title=label;$('full').setAttribute('aria-label',label);
});
const canvas=document.querySelector('canvas'),g=canvas.getContext('2d');
const W=1672,H=941,tau=Math.PI*2;
canvas.width=W;canvas.height=H;
let seed=32167;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const {sin,cos,pow,PI}=Math;
const petals=Array.from({length:64},(_,i)=>({u:rand(),y:rand()*920,s:2+rand()**3*11,f:rand()*tau,k:i%5===0?2:1}));
const ripples=Array.from({length:350},()=>({x:905+rand()*740,y:575+rand()*179,l:2+rand()*34,f:rand()*tau,k:6+Math.floor(rand()*13)}));
const fog=Array.from({length:49},(_,i)=>({x:rand(),y:rand(),f:rand()*tau,s:55+rand()*131}));
const tuft=document.createElement('canvas');tuft.width=416;tuft.height=144;
const m=tuft.getContext('2d');
for(let i=0;i<100;i++){
 const x=208+(rand()-.5)*276,y=73+(rand()-.5)*38,r=13+rand()*39;
 const c=m.createRadialGradient(x,y,0,x,y,r);c.addColorStop(0,'#e3edf52e');c.addColorStop(1,'#c0d5ed00');m.fillStyle=c;m.fillRect(x-r,y-r,r*2,r*2)
}
function glow(x,y,r,amount){
 const c=g.createRadialGradient(x,y,0,x,y,r);
 c.addColorStop(0,'rgba(255,208,117,'+amount+')');c.addColorStop(1,'rgba(249,135,60,0)');
 g.fillStyle=c;g.fillRect(x-r,y-r,r*2,r*2);
}
function river(t){
 g.save();g.globalCompositeOperation='lighter';
 glow(1205,230,152,.085+.057*sin(t*2));
 for(let k=0;k<7;k++)glow(1322,317-k*21,28,.12+.09*sin(t*5+k*.4));
 for(const x of [940,1066,1100,1147,1250,1271]){
  glow(x,x<1100?575:610,45,.08+.06*sin(7*t+x));
 }
 for(const p of ripples){
  const phase=p.f+t*p.k, y=p.y+sin(phase)*1.6;
  const x=p.x+7*sin(phase*.5+p.f)*cos(phase*.5);
  const gold=Math.abs(x-1146)<45||Math.abs(x-1063)<29||Math.abs(x-1260)<31;
  g.globalAlpha=(gold?.5:.16)*pow(.5+.5*cos(phase),3)*(1-(p.y-575)/190);
  g.fillStyle=gold?'#ffce77':'#75c2d9';
  g.beginPath();g.ellipse(x,y,p.l*(.31+.21*sin(phase)),.46+.4*cos(phase),.035,0,tau);g.fill()
 }
 g.restore();
}
function mist(t){
 for(let i=0;i<fog.length;i++){
  const p=fog[i],u=(p.x+1-t/tau)%1;
  const x=i<27?600+u*566:622+u*525;
  const y=(i<27?364+p.y*82-57*u:590+u*155+p.y*98)+10*sin(t*3+p.f);
  g.globalAlpha=.31*sin(PI*u)**2;g.drawImage(tuft,x-p.s,y-p.s*.36,p.s*2,p.s*.72)
 }
 g.globalAlpha=1;
}
function birds(t){
 for(let i=0;i<9;i++){
  const u=(t/tau+i*.017+1.07)%1;
  if(u>.73)continue;
  const x=1500-u*1260,y=179+u*155+28*sin(7*u)+i%3*17+6*sin(i*7+t*3),s=4+i%4;
  const wing=sin(t*(19+i%4)+i*1.9)*.65-.25;
  g.globalAlpha=.85*Math.min(1,u*17,(.73-u)*12);
  g.fillStyle='#28333a';g.beginPath();g.moveTo(x-s,y+s*wing);
  g.quadraticCurveTo(x-s*.36,y-2,x,y);g.quadraticCurveTo(x+s*.4,y-3,x+s,y+s*wing);
  g.quadraticCurveTo(x+s*.35,y-1,x,y+2);g.closePath();g.fill();
 }
 g.globalAlpha=1;
}
// Sweep a twisting silk strip along a travelling wave. Projection narrows at each turn.
function silk(t,x0,y0,len,drop,width,phase,color){
 const upper=new Path2D(),lower=[];
 for(let i=0;i<=100;i++){
  const u=i*.01,theta=10*u-5*t+phase;
  const x=x0-u*len, y=y0+drop*u+u*(32*sin(theta)+13*sin(17*u-t*9))+44*sin(PI*u);
  const w=width*pow(1-u,.4)*(.62+.35*sin(4*t+u*12+phase));
  const a=.38*sin(theta)*u,dx=w*sin(a),dy=w*cos(a);
  upper.lineTo(x-dx,y-dy);lower.push([x+dx,y+dy]);
 }
 const body=new Path2D(upper);
 for(let i=lower.length-1;i>=0;i--)body.lineTo(...lower[i]);
 body.closePath();
 const shine=g.createLinearGradient(x0,0,x0-len,0);
 for(let j=0;j<=12;j++){shine.addColorStop(j/12,color+Math.round(125+60*cos(j*.8-5*t+phase)).toString(16).padStart(2,'0'))}
 g.fillStyle=shine;g.fill(body);
 g.strokeStyle='#fff5d6bb';g.lineWidth=1;g.stroke(upper);
 g.globalAlpha=1;
}
function breeze(t){
 silk(t,475,173,448,-4,7,1,'#f6fbff');
 silk(t,468,189,511,103,4,3,'#fff0d9');
 silk(t,507,400,524,223,10,2.9,'#abdbcb');
 for(let i=0;i<17;i++){
  const strand=i*.69, l=239+102*sin(strand*11);
  g.strokeStyle=i%6?'#13192294':'#eebf8194';g.lineWidth=.6+i%3*.26;
  g.beginPath();
  for(let k=0;k<=48;k++){
   const u=k/48;
   const x=466+17*cos(strand)-u*l;
   const y=312+15*sin(strand)+40*sin(5*u)+u*(30*sin(8*u-5*t+strand*.12)+21*cos(strand)+15*sin(13*u-t*7));
   g.lineTo(x,y);
  }
  g.stroke()
 }
 for(const p of petals){
  const u=(p.u+t/tau*p.k)%1,f=p.f+t*5;
  const x=1760-u*1870+24*sin(f),y=p.y-125+u*283+51*cos(t*3+p.f)+15*cos(13*t+p.f);
  g.save();g.translate(x,y);g.rotate(f+.4*sin(t*7));g.scale(p.s,p.s*(.23+.77*Math.abs(sin(7*t+p.f))));
  g.globalAlpha=.82*Math.min(1,u*20,(1-u)*20);
  g.fillStyle=p.s>6?'#fff2d7':'#ffe6a8';g.beginPath();g.moveTo(-1,0);g.bezierCurveTo(-.28,-.46,.67,-.85,1,-.12);g.bezierCurveTo(.75,.42,-.32,.61,-1,0);g.fill();g.restore()
 }
}
function draw(seconds){
 const t=tau*((seconds%24)/24);
 g.clearRect(0,0,W,H);river(t);mist(t);birds(t);breeze(t)
}
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,time=0,last=0,raf;
function frame(now){
 if(last&&now-last<30){raf=requestAnimationFrame(frame);return}
 if(last)time+=(now-last)*.001;
 last=now;draw(time);raf=requestAnimationFrame(frame);
}
function sync(){
 if(paused)document.body.classList.add('still');
 cancelAnimationFrame(raf);last=0;
 const label=paused?'播放动画':'暂停动画';
 $('motion').setAttribute('aria-label',label);$('motion').title=label;
 $('motion').querySelector('path').setAttribute('d',paused?'M6 4L19 12 6 20Z':'M8 5v14M16 5v14');
 if(!paused&&!document.hidden)raf=requestAnimationFrame(frame)
}
$('motion').onclick=()=>{paused=!paused;sync()};
document.addEventListener('visibilitychange',sync);
draw(0);sync();

const people=[
 ['皮影师傅','master','portrait.html'],
 ['学徒','student','apprentice.html']
];
let person=0,turn;
function flip(direction,animate=true){
 person=(person+direction+people.length)%people.length;
 const [name,image,url]=people[person];
 $('person').textContent=name;$('count').textContent='0'+(person+1)+' / 02';
 $('record').href=url;$('record').setAttribute('aria-label','查看'+name+'三维模型');
 const page=document.querySelector('.page');
 turn?.cancel();
 const old=page.querySelector('img').cloneNode();
 old.removeAttribute('id');
 $('headshot').src='start/'+image+'.png';$('headshot').className=image;
 if(animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const copy=page.cloneNode(false);copy.append(old);
  copy.style.position='absolute';copy.style.left='0';copy.style.top='0';
  $('record').append(copy);
  turn=copy.animate([{transform:'rotateY(0deg)'},{transform:'rotateY('+(-direction*115)+'deg)',opacity:0}],{duration:425,easing:'ease-in-out'});
  turn.onfinish=turn.oncancel=()=>copy.remove();
 }
}
if(location.hash==='#student')flip(1,false);
$('prev').onclick=()=>flip(-1);$('next').onclick=()=>flip(1);
const labels={60:'掌灯心声 · 网页版'};
let selected=60,noticeTimer;
try{const n=Number(sessionStorage.getItem('courtyard-launch-version-60'));if(labels[n])selected=n}catch{}
function choose(n,notify){
 selected=n;
 const version='v0.'+n;
 $('enter').href='game.html?v=64b';
 $('enter').title='启动 '+version+' · '+labels[n];
 $('versions').title='选择版本 · '+version;
 for(const row of $('choices').children)row.setAttribute('aria-pressed',String(row.value===String(n)));
 if(!notify)return;
 try{sessionStorage.setItem('courtyard-launch-version-60',n)}catch{}
 toggleList(false);$('versions').focus();
 $('notice').textContent='已选择 '+version+' · '+labels[n];
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('notice').textContent='',2300);
}
function toggleList(open){
 $('notice').textContent='';$('menu').hidden=!open;
 $('versions').setAttribute('aria-expanded',String(open));
 if(open){
  const current=$('choices').querySelector('[aria-pressed=true]');
  current.focus({preventScroll:true});current.scrollIntoView({block:'center'});
 }
}
for(let i=60;i>0;i--){
 if(!labels[i])continue;
 const row=document.createElement('button');row.value=i;
 const version=document.createElement('span');version.textContent='v0.'+i;
 row.append(version,labels[i]);row.onclick=()=>choose(i,true);
 $('choices').append(row);
}
choose(selected,false);
$('versions').onclick=()=>toggleList($('menu').hidden);
$('dismiss').onclick=()=>{toggleList(false);$('versions').focus()};
document.addEventListener('click',e=>{if(!$('menu').hidden&&!e.target.closest('#menu,#versions'))toggleList(false)});
document.addEventListener('keydown',e=>{
 if(dialog.open)return;
 if(!$('menu').hidden){
  if(e.key==='Escape')$('dismiss').click();
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();(e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling)?.focus();
  }
 }else if(e.target.closest('.archive')&&['ArrowRight','ArrowLeft'].includes(e.key))flip(e.key==='ArrowRight'?1:-1);
});
