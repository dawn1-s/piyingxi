'use strict';
window.CourtAudio=()=>{
 const lines=[...(window.CourtDialogue||[]),...(window.AssistVoice||[]),...Object.values(window.CourtAside||{})],btn=document.getElementById('soundButton');
 let ctx,master,music,noise,muted=false,pending=-1,speaking,beat=0,next=0,leaves=0,walk=0,foot=0,hidden=false;
 try{muted=localStorage.getItem('court-quiet')==='1'}catch{}
// User levels stay independent of momentary dialogue ducking.
 const defaults={master:85,voice:100,stage:96,crowd:79,music:48,foley:70,air:57,drums:68};
 const presets={
  balanced:defaults,
  speech:{...defaults,crowd:68,music:26,foley:46,air:34,drums:48,stage:100},
  theatre:{...defaults,stage:100,crowd:95,music:33,drums:88,air:52,foley:61}
 };
 const configKey='court-mix-62',levels={...defaults},bus={},trim={},rooms={};
 let duck=true,sample=null,previewSink;
 try{
  const cfg=JSON.parse(localStorage.getItem(configKey));
  if(cfg){
   for(const k of Object.keys(levels))if(Number.isFinite(cfg[k]))levels[k]=Math.round(Math.min(100,Math.max(0,cfg[k])));
   duck=cfg.duck!==false
  }
 }catch{}
 function applyLevels(){
  if(!ctx)return;
  for(const k of Object.keys(levels)){
   const param=k==='master'?master.gain:trim[k].gain;
   const value=k==='master'&&muted?0:levels[k]/100;
   param.setTargetAtTime(value,ctx.currentTime,.018)
  }
 }
 function persist(){
  applyLevels();
  try{localStorage.setItem(configKey,JSON.stringify({...levels,duck}));localStorage.setItem('court-quiet',muted?'1':'0');return true}
  catch{return false}
 }
 function setMix(k,value){
  if(k==='duck')duck=!!value;
  else if(k==='reset'){Object.assign(levels,defaults);duck=true}
  else if(k==='preset'&&Object.hasOwn(presets,value)){const total=levels.master;Object.assign(levels,presets[value]);levels.master=total;duck=true}
  else if(Object.hasOwn(levels,k)&&Number.isFinite(value))levels[k]=Math.min(100,Math.max(0,Math.round(value)));
  else return false;
  return persist()
 }
 function buildChannels(){
  for(const k of Object.keys(levels)){
   if(k==='master')continue;
   bus[k]=ctx.createGain();trim[k]=ctx.createGain();trim[k].gain.value=levels[k]/100;
   bus[k].connect(trim[k]);trim[k].connect(master)
  }
 }
 const lastGain={};
 function balance(show,paused){
  let dialogue=false,neighbors=false;
  if(duck)for(const track of activeVoices){
   if(!track.src||(frozen&&!track.preview)||levels[track.channel]===0)continue;
   if(track.channel==='crowd')neighbors=true;else dialogue=true
  }
  const talk=dialogue||neighbors;
  function move(param,k,value){
   if(lastGain[k]===value)return;
   const attack=lastGain[k]===undefined||value<lastGain[k];
   param.setTargetAtTime(value,ctx.currentTime,attack?.045:.35);
   lastGain[k]=value
  }
  move(music.gain,'music',previewSink||sample&&!sample.done?0:talk?.23:show?.34:paused?.38:.88);
  move(bus.drums.gain,'drums',dialogue?.47:neighbors?.68:1);
  move(bus.foley.gain,'foley',dialogue?.55:1);
  move(bus.air.gain,'air',talk?.52:1);
  move(bus.crowd.gain,'crowd',dialogue?.53:1)
 }
 function toggleSound(force){
  muted=typeof force==='boolean'?force:!!(ctx&&ctx.state==='running'&&!muted);
  if(muted){hush();quiet();stopPreview()}else unlock();
  const ok=persist();label();return ok
 }
 function stopPreview(){
  dispose(sample);sample=null;
  if(previewSink){previewSink.disconnect();previewSink=null}
  clearTimeout(stopPreview.timer)
 }
 function preview(k){
  stopPreview();
  if(muted)return false;
  unlock();if(!ctx)return false;
  const channel=k==='master'?'voice':k;
  if(['voice','stage','crowd'].includes(channel)){
   const clip=channel==='voice'?lines[1]:window.Neighbors57?.[channel==='stage'?13:1];
   sample=playLine(clip,0,channel==='crowd'?.78:1.06,true,channel,true);
   return !!sample
  }
  const now=ctx.currentTime;
  previewSink=ctx.createGain();previewSink.connect(bus[channel]);
  stopPreview.timer=setTimeout(stopPreview,2850);
  if(channel==='drums'){hit(0,previewSink);hit(2,previewSink,.32);hit(1,previewSink,.55)}
  if(channel==='music')for(const [i,hz] of [196,293.66,392,329.63,293.66].entries()){
   for(const f of [1,2,3.006])tone(hz*f,.092/f,1.4,now+i*.33,previewSink)
  }
  if(channel==='foley')prop('westDoor',true,previewSink);
  if(channel==='air')for(let i=0;i<8;i++)rustle(now+i*.14,2400+i*240,.067,1.28,-.56+i*.16,.18,previewSink);
  return true
 }
 const mixer={set:setMix,preview,stop:stopPreview,toggle:()=>toggleSound(!muted),
  matches:k=>duck&&Object.hasOwn(presets,k)&&Object.keys(levels).every(id=>id==='master'||levels[id]===presets[k][id]),
  example:k=>({master:'师傅',voice:'师傅',stage:'白素贞',crowd:'前排街坊',music:'弦乐',drums:'鼓、板、锣',foley:'开木门',air:'风过树梢'})[k],
  get state(){return {...levels,duck,muted}}};

 function label(){btn.textContent=muted?'开启声音':ctx?.state==='running'?'声音 开':'点击启声';btn.setAttribute('aria-pressed',!muted+'')}
 function unlock(){
  if(muted||document.hidden)return;
  if(!ctx){
   const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   ctx=new AC();master=ctx.createGain();master.gain.value=levels.master/100;buildChannels();
   const peak=ctx.createDynamicsCompressor();master.connect(peak);peak.connect(ctx.destination);
   music=ctx.createGain();music.gain.value=.46;music.connect(bus.music);
   noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
   const samples=noise.getChannelData(0);
   for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
   ctx.onstatechange=label;
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  if(pending>=0){const id=pending;pending=-1;say(id)}
  label()
 }
// Embedded clips work over file:// too. Keep encoded data until first use.
 const cache=new Map(), crowd=new Set(), activeVoices=new Set();
 let frozen=false;
 async function decode(line){
  if(!cache.has(line)){
   const task=Promise.resolve(line.audio||window.CourtBoot.clip(line)).then(encoded=>{
    const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
    return ctx.decodeAudioData(bytes.buffer)
   }).catch(err=>{
    cache.delete(line);console.warn('语音解码失败',line.text,err);return null
   });
   cache.set(line,task);
  }
  return cache.get(line)
 }
 function dispose(track){
  if(!track||track.done)return;
  track.done=true;activeVoices.delete(track);crowd.delete(track);
  if(track.src){
   const at=ctx.currentTime;
   track.gain.gain.setTargetAtTime(0,at,.007);
   track.src.stop(at+.035);track.src=null
  }
 }
 function startVoice(track){
  if(track.done||(frozen&&!track.preview)||!track.buffer||track.src)return;
  const src=ctx.createBufferSource(),g=ctx.createGain(),lr=ctx.createStereoPanner();
  src.buffer=track.buffer;lr.pan.value=track.pan;
  const at=ctx.currentTime;
  g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(track.vol,at+.012);
  src.connect(g);g.connect(lr);lr.connect(bus[track.channel]);
  if(track.room)lr.connect(track.room);
  src.onended=()=>{if(track.src===src){track.src=null;dispose(track)}};
  track.src=src;track.gain=g;track.start=at;
  const stop=Math.min(track.line.cueOut??src.buffer.duration,src.buffer.duration);
  const remaining=Math.max(0,stop-track.offset);
  track.endAt=at+remaining;
  src.start(at,Math.min(track.offset,stop),remaining);
 }
 function pauseVoices(state){
  frozen=state;
  for(const track of activeVoices){
   if(state&&track.src){
    track.offset=track.clock();const src=track.src;track.src=null;src.stop()
   }else if(!state)startVoice(track)
  }
 }
 function playLine(line,pan,vol,space,channel="voice",preview=false){
  if(!ctx||muted||!line)return;
  if(space&&!rooms[channel]){
   // A few early reflections from the walls of the courtyard.
   const room=rooms[channel]=ctx.createBiquadFilter();room.type='lowpass';room.frequency.value=4100;
   for(const [s,v,p] of [[.027,.074,-.48],[.046,.052,.54],[.079,.026,.04]]){
    const d=ctx.createDelay(.12),g=ctx.createGain(),lr=ctx.createStereoPanner();
    d.delayTime.value=s;g.gain.value=v;lr.pan.value=p;
    room.connect(d);d.connect(g);g.connect(lr);lr.connect(bus[channel])
   }
  }
  const track={line,pan,vol,channel,preview,room:space?rooms[channel]:null,start:0,offset:line.cueIn||0,src:null,done:false};
  track.replyDue=()=>!muted&&!frozen&&ctx.currentTime>=track.endAt+(line.rest??0);
  track.clock=()=>track.done?Infinity:track.offset+(track.src?Math.max(0,ctx.currentTime-track.start):0);
  const requested=performance.now();activeVoices.add(track);
  decode(line).then(buffer=>{
   if(track.done)return;
   if(!buffer||(!track.preview&&!frozen&&performance.now()-requested>(track.channel==="voice"?3400:1100))){track.failed=true;dispose(track);return}
   track.buffer=buffer;startVoice(track)
  });
  return track
 }
 function hush(){if(speaking)speaking.cancelled=true;dispose(speaking);speaking=null;pending=-1}
 function say(id){
  if(muted||!lines[id])return;
  if(!ctx){pending=id;return}
  hush();
  const line=lines[id],elder=line.role==='师傅';
  speaking=playLine(line,elder?-.065:0,elder?1.08:1.02,elder||id===0);
  if(id>=0&&id<6)decode(lines[id+1]);
  return speaking
 }
 function aside(key){
  const line=window.CourtAside?.[key];
  if(!line)return 0;
  say(lines.indexOf(line));return line.duration
 }
 function voice(text){
  const clean=s=>s.replace(/[^\u4e00-\u9fff]/g,'');
  const i=lines.findIndex(d=>clean(text).endsWith(clean(d.text)));if(i>=0){say(i);return lines[i].duration}return 0
 }
 function quiet(){for(const v of crowd)dispose(v)}
 function neighbor(i,pan=0,rate=1,vol=.63){
  const v=playLine(window.Neighbors57?.[i],pan,vol,true,(i>=9&&i<=11)||i>=13?'stage':'crowd');
  if(!v)return;
  crowd.add(v);return v.clock
 }
 // Each scene owns its cue cursor. Rewinding a missed input mustn't repeat a shout.
 function stageVoice(){
  const cues=[[3,13,-.23],[8.7,14,-.36],[22,15,-.15],[34,16,-.26]];
  let mark=-1;
  return t=>{
   for(const [at,id,pan] of cues)if(mark<at&&t>=at&&t-at<.4)neighbor(id,pan,1,1.12);
   mark=Math.max(mark,t)
  }
 }

 function tone(hz,level,duration,t,bus,type='sine',end=hz){
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+duration*.53);
  g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(level,t+.006);
  g.gain.exponentialRampToValueAtTime(.00001,t+duration);
  o.connect(g);g.connect(bus);o.start(t);o.stop(t+duration+.01)
 }
 function rustle(t,hz,v,len,pan=0,attack=.015,out=bus.air){
  const n=ctx.createBufferSource(),e=ctx.createGain(),bp=ctx.createBiquadFilter(),lr=ctx.createStereoPanner();
  n.buffer=noise;bp.type='bandpass';bp.frequency.setValueAtTime(hz,t);bp.frequency.exponentialRampToValueAtTime(hz*.56,t+len);
  bp.Q.value=.89;lr.pan.value=pan;
  e.gain.setValueAtTime(.00001,t);e.gain.linearRampToValueAtTime(v,t+attack);e.gain.exponentialRampToValueAtTime(.00001,t+len);
  n.connect(bp);bp.connect(e);e.connect(lr);lr.connect(out);n.start(t,Math.random()*.35,len)
 }
function prop(name,opening=true,out=bus.foley){
  if(!ctx||muted||!out)return;
  const t=ctx.currentTime;
  function knock(delay,hz,power){
   const at=t+delay;
   tone(hz,power,.14,at,out,'sine',hz*.61);
   tone(hz*2.66,power*.29,.083,at,out,'sine',hz*1.91);
   rustle(at,1470,power*.66,.093,0,.003,out)
  }
  if(['westDoor','eastDoor','gateClosed'].includes(name)){
   const heavy=name==='gateClosed',base=(heavy?108:151)*(1+Math.random()*.043);
   if(opening)knock(0,base*1.34,.12);
   for(let n=0;n<5;n++){
    const h=base*(1.8+.18*sinStep(n));
    tone(h,.033,.16,t+.07+n*.072,out,'triangle',h*(opening?1.06:.91))
   }
   rustle(t+.04,630,.069,.56,.08,.12,out);
   if(!opening){knock(.5,base,.25);knock(.56,base*1.37,.085)}
  }else if(name==='drawerOpen'){
   rustle(t,435,.17,.31,-.14,.04,out);rustle(t+.07,1350,.078,.25,.03,.06,out);
   knock(.27,opening?218:144,.17)
  }else if(['keyFound','drawerUnlocked','tinOpen'].includes(name)){
   const h=name==='tinOpen'?477:961;
   for(const [i,f] of [1,1.58,2.87,3.7].entries())tone(f*h,.055/(i+1),.36,t+.081*(i%2),out);
   knock(.12,316,.09)
  }else if(name==='clothLifted'){
   rustle(t,970,.1,.54,.03,.11,out);rustle(t+.18,1980,.052,.54,-.09,.14,out)
  }else{
   rustle(t,2770,.114,.29,-.12,.033,out);rustle(t+.085,1410,.083,.35,.18,.08,out)
  }
  function sinStep(n){return Math.sin(.8*n+(opening?0:1.76))}
 }

 function hit(i,out=bus.drums,delay=0){
  if(!ctx||muted)return;
  const t=ctx.currentTime+delay;
  if(i===0){tone(138,.26,.49,t,out,'sine',76);tone(209,.12,.28,t,out,'sine',143);rustle(t,800,.11,.1,0,.008,out)}
  if(i===1){[302,461,691,935,1280,1933].forEach((f,j)=>tone(f,.115/(1+j*.44),2.1-j*.16,t,out,'sine',f*(1.018+j*.002)));rustle(t,2700,.084,.15,0,.009,out)}
  if(i===2){tone(721,.15,.11,t,out,'triangle');tone(1210,.067,.09,t+.015,out);rustle(t,1450,.11,.085,0,.006,out)}
  if(i===3)prop('paper')
 }
 // Original plucked-string phrases. Schedule against the audio clock, not frame rate.
 const tune=[0,7,12,null,14,12,7,null,9,7,4,2,0,null,-5,null,2,4,7,9,12,null,9,7,4,null,2,4,0,null,null,null,
  7,9,12,16,14,null,12,9,7,null,4,7,2,null,0,null,4,7,9,12,9,7,4,null,2,0,-3,-5,0,null,null,null];
 function tick(dist,x,z,show,paused){
  if(!ctx||muted||ctx.state!=='running'||hidden)return;
  const t=ctx.currentTime,inside=Math.abs(x)>7&&Math.abs(x)<12&&z<9&&z> -7,wood=z< -6.85&&Math.abs(x)<7||inside;
  balance(show,paused);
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
   walk-=.59;const lr=++foot%2?.17:-.17,effort=.79+.21*Math.random();
   tone((wood?158:105)+Math.random()*13,.138*effort,wood?.24:.13,t,bus.foley,'sine',wood?89:59);
   rustle(t,wood?405:770,.19*effort,.15,lr,.013,bus.foley);rustle(t+.068,1400,.052,.15,lr,.012,bus.foley);
   if(!wood&&Math.random()<(Math.abs(x+3)<4?.8:.31))for(let i=0;i<4;i++)rustle(t+i*.044,3100+i*530,.067,.14,lr,.015,bus.foley)
  }
 }
 function enable(){if(!ctx||ctx.state!=='running')unlock()}
 for(const key of ['pointerdown','keydown'])window.addEventListener(key,e=>{if(e.target!==btn)enable()},true);
 btn.onclick=()=>{toggleSound();btn.blur()};
 document.addEventListener('visibilitychange',()=>{hidden=document.hidden;if(ctx){if(hidden)ctx.suspend();else unlock()}});
 function ambient(kind,pan=0,v=1){
  if(!ctx||muted||ctx.state!=='running')return;
  const t=ctx.currentTime;
  if(kind==='step'){rustle(t,580,.066*v,.16,pan,.012,bus.foley);rustle(t+.043,1940,.024*v,.13,pan,.012,bus.foley)}
  if(kind==='clap'){
   const f=870+Math.random()*880;
   rustle(t,f,.24*v,.125,pan,.001,bus.crowd);rustle(t+.009,f*2.3,.115*v,.098,pan,.002,bus.crowd);
   rustle(t+.036,695,.036*v,.38,pan*.7,.006,bus.crowd)
  }
  if(kind==='water'){rustle(t,310,.35*v,1.85,pan,.4);rustle(t,2800,.071*v,1.55,-pan,.5)}
  if(kind==='storm'){rustle(t,86,.77,2.36,0,.06);tone(71,.25,2.2,t,bus.air,'sine',29)}
 }
 label();return {talking:()=>!!(speaking&&!speaking.done),mixer,prop,pauseVoices,stageVoice,say,aside,voice,hit,tick,hush,lines,quiet,neighbor,ambient};
};
