'use strict';
window.CourtAudio=()=>{
 const lines=[...(window.CourtDialogue||[]),...(window.AssistVoice||[])],buffers=new Map(),btn=document.getElementById('soundButton');
 let ctx,master,music,noise,muted=false,pending=-1,speaking,voiceUntil=0,beat=0,next=0,leaves=0,walk=0,foot=0,hidden=false;
 try{muted=localStorage.getItem('court-quiet')==='1'}catch{}
 function label(){btn.textContent=muted?'开启声音':ctx?.state==='running'?'声音 开':'点击启声';btn.setAttribute('aria-pressed',!muted+'')}
 function unlock(){
  if(muted||document.hidden)return;
  if(!ctx){
   const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   ctx=new AC();master=ctx.createGain();master.gain.value=.83;
   const peak=ctx.createDynamicsCompressor();master.connect(peak);peak.connect(ctx.destination);
   music=ctx.createGain();music.gain.value=.46;music.connect(master);
   noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
   const samples=noise.getChannelData(0);
   for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
   ctx.onstatechange=label;
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  if(pending>=0){const id=pending;pending=-1;say(id)}
  label()
 }
 function hush(){if(speaking){speaking.stop();speaking=null}pending=-1;voiceUntil=0}
 function say(id){
  if(muted||!lines[id])return;
  if(!ctx){pending=id;return}
  hush();
  if(!buffers.has(id)){
   const str=atob(lines[id].audio),a=Uint8Array.from(str,c=>c.charCodeAt(0)),v=new DataView(a.buffer);
   let p=12;
   while(p+8<a.length&&str.slice(p,p+4)!=='data')p+=8+v.getUint32(p+4,true)+(v.getUint32(p+4,true)%2);
   if(p+8>=a.length)return;
   const b=ctx.createBuffer(1,v.getUint32(p+4,true)/2,v.getUint32(24,true)),out=b.getChannelData(0);
   for(let i=0;i<out.length;i++)out[i]=v.getInt16(p+8+2*i,true)/32768;
   buffers.set(id,b);
  }
  const elder=[1,3,5,6].includes(id),o=ctx.createBufferSource(),g=ctx.createGain();
  o.buffer=buffers.get(id);o.playbackRate.value=elder?.915:1.055;
  g.gain.value=1.12;o.connect(g);g.connect(master);o.start();
  speaking=o;voiceUntil=ctx.currentTime+o.buffer.duration/o.playbackRate.value;
 }
 function voice(text){
  const clean=s=>s.replace(/[^\u4e00-\u9fff]/g,'');
  const i=lines.findIndex(d=>clean(text).endsWith(clean(d.text)));if(i>=0)say(i)
 }
 function tone(hz,level,duration,t,bus,type='sine',end=hz){
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+duration*.53);
  g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(level,t+.006);
  g.gain.exponentialRampToValueAtTime(.00001,t+duration);
  o.connect(g);g.connect(bus);o.start(t);o.stop(t+duration+.01)
 }
 function rustle(t,hz,v,len,pan=0,attack=.015){
  const n=ctx.createBufferSource(),e=ctx.createGain(),bp=ctx.createBiquadFilter(),lr=ctx.createStereoPanner();
  n.buffer=noise;bp.type='bandpass';bp.frequency.setValueAtTime(hz,t);bp.frequency.exponentialRampToValueAtTime(hz*.56,t+len);
  bp.Q.value=.89;lr.pan.value=pan;
  e.gain.setValueAtTime(.00001,t);e.gain.linearRampToValueAtTime(v,t+attack);e.gain.exponentialRampToValueAtTime(.00001,t+len);
  n.connect(bp);bp.connect(e);e.connect(lr);lr.connect(master);n.start(t,Math.random()*.35,len)
 }
 function hit(i){
  if(!ctx||muted)return;
  const t=ctx.currentTime;
  if(i===0){tone(138,.26,.49,t,master,'sine',76);tone(209,.12,.28,t,master,'sine',143);rustle(t,800,.11,.1)}
  if(i===1){[302,461,691,935,1280,1933].forEach((f,j)=>tone(f,.115/(1+j*.44),2.1-j*.16,t,master,'sine',f*(1.018+j*.002)));rustle(t,2700,.084,.15)}
  if(i===2){tone(721,.15,.11,t,master,'triangle');tone(1210,.067,.09,t+.015,master);rustle(t,1450,.11,.085)}
  if(i===3)rustle(t,2550,.072,.48,.08,.06)
 }
 // Original plucked-string phrases. Schedule against the audio clock, not frame rate.
 const tune=[0,7,12,null,14,12,7,null,9,7,4,2,0,null,-5,null,2,4,7,9,12,null,9,7,4,null,2,4,0,null,null,null,
  7,9,12,16,14,null,12,9,7,null,4,7,2,null,0,null,4,7,9,12,9,7,4,null,2,0,-3,-5,0,null,null,null];
 function tick(dist,x,z,show,paused){
  if(!ctx||muted||ctx.state!=='running'||hidden)return;
  const t=ctx.currentTime,inside=Math.abs(x)>7&&Math.abs(x)<12&&z<9&&z> -7,wood=z< -6.85&&Math.abs(x)<7||inside;
  music.gain.setTargetAtTime(paused?.14:t<voiceUntil?.12:show?.18:.53,t,.15);
  if(next<t-.15)next=t+.02;
  while(next<t+.24){
   const note=tune[beat%tune.length];
   if(note!==null){
    const freq=196*Math.pow(2,note/12);
    [1,2,3.006,4.01].forEach((v,j)=>tone(freq*v,.115/(1+j*2),[2.45,1.31,.79,.32][j],next,music,'sine',freq*v*.998));
    tone(freq,.019,1.9,next+.19,music)
   }
   if(beat%8===0)tone([98,73.42,82.41,98][(beat/8)%4],.108,4.4,next,music,'triangle');
   next+=beat++%2?.397:.463
  }
  if(paused||show){walk=0;return}
  if(t>leaves){
   leaves=t+2.5+Math.random()*3;
   const side=Math.random()*1.4-.7;
   for(let i=0;i<6;i++)rustle(t+i*.17,2600+Math.random()*2500,(inside?.008:.032)*(.55+Math.random()),1.35,side+i*.05,.26);
   rustle(t,540,.038,1.58,-side,.45)
  }
  if(dist>0&&dist<.25)walk+=dist;
  if(walk>.59){
   walk-=.59;const lr=++foot%2?.17:-.17;
   tone((wood?158:105)+Math.random()*13,.135,wood?.24:.13,t,master,'sine',wood?89:59);
   rustle(t,wood?405:770,.19,.15,lr);rustle(t+.068,1400,.052,.15,lr);
   if(!wood&&Math.random()<(Math.abs(x+3)<4?.8:.31))for(let i=0;i<4;i++)rustle(t+i*.044,3100+i*530,.067,.14,lr)
  }
 }
 function enable(){if(!ctx||ctx.state!=='running')unlock()}
 for(const key of ['pointerdown','keydown'])window.addEventListener(key,e=>{if(e.target!==btn)enable()},true);
 btn.onclick=()=>{muted=ctx&&ctx.state==='running'&&!muted?true:false;if(muted)hush();else unlock();
  if(ctx)master.gain.setTargetAtTime(muted?0:.83,ctx.currentTime,.018);
  try{localStorage.setItem('court-quiet',muted?'1':'0')}catch{}label();btn.blur()};
 document.addEventListener('visibilitychange',()=>{hidden=document.hidden;if(ctx){if(hidden)ctx.suspend();else unlock()}});
 const parts=new Map(),crowd=new Set();
 function quiet(){for(const src of crowd)src.stop();crowd.clear()}
 function neighbor(i,pan=0,rate=1,vol=.63){
  if(!ctx||muted||ctx.state!=='running')return;
  if(!parts.has(i)){
   const line=window.Neighbors57[i],data=atob(line.audio),v=new DataView(Uint8Array.from(data,c=>c.charCodeAt(0)).buffer);
   const off=data.indexOf('data',12),b=ctx.createBuffer(1,v.getUint32(off+4,true)/2,v.getUint32(24,true)),out=b.getChannelData(0);
   for(let j=0;j<out.length;j++)out[j]=v.getInt16(off+8+j*2,true)/32768;
   parts.set(i,b)
  }
  const src=ctx.createBufferSource(),g=ctx.createGain(),lr=ctx.createStereoPanner();
  src.buffer=parts.get(i);src.playbackRate.value=rate;g.gain.value=vol;lr.pan.value=pan;
  src.connect(g);g.connect(lr);lr.connect(master);crowd.add(src);const onset=ctx.currentTime;src.onended=()=>crowd.delete(src);src.start(onset);
  return ()=>crowd.has(src)?Math.max(0,(ctx.currentTime-onset)*rate):Infinity;
 }
 function ambient(kind,pan=0,v=1){
  if(!ctx||muted||ctx.state!=='running')return;
  const t=ctx.currentTime;
  if(kind==='step'){rustle(t,580,.066*v,.16,pan);rustle(t+.043,1940,.024*v,.13,pan)}
  if(kind==='clap'){
   const f=870+Math.random()*880;
   rustle(t,f,.24*v,.125,pan,.001);rustle(t+.009,f*2.3,.115*v,.098,pan,.002);
   rustle(t+.036,695,.036*v,.38,pan*.7,.006)
  }
  if(kind==='water'){rustle(t,310,.35*v,1.85,pan,.4);rustle(t,2800,.071*v,1.55,-pan,.5)}
  if(kind==='storm'){rustle(t,86,.77,2.36,0,.06);tone(71,.25,2.2,t,master,'sine',29)}
 }
 label();return {say,voice,hit,tick,hush,lines,quiet,neighbor,ambient};
};
