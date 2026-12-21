'use strict';
window.CourtAssist=function({progress,scene,camera,stations,exploration,audio,active,canAsk}){
 const $=s=>document.getElementById(s),T=THREE;
 const triggers=['master','head','keyFound','arms','body','thread','cloud','shaft','tide','waveRig','assembled','scenery','perform','watch','book','locked'];
 const points={master:'master',keyFound:'search_tin',arms:'search_bundle',body:'search_drawer',thread:'thread',cloud:'laneScript',shaft:'shaft',tide:'laneVoice',waveRig:'assemble',assembled:'assemble',scenery:'scenery',perform:'perform',watch:'watch'};
 const entry=$('help56'),card=$('assist56'),lines=window.AssistVoice||[];
 let focus='',shown='',expires=0,changes=[],voice=false;
 const glow=new T.Group();glow.name='requested-hint';glow.visible=false;scene.add(glow);
 // Shared depth-tested falloff. Never render the guide on top of walls or a closed drawer.
 const pixels=new Uint8Array(64*64*4);
 for(let n=0;n<4096;n++){
  const d=((n%64-31.5)**2+((n>>6)-31.5)**2)/1024;
  pixels.set([255,185,63,Math.round(255*(.34*Math.exp(-3.7*d)+.65*Math.exp(-35*d)))],4*n)
 }
 const map=new T.DataTexture(pixels,64,64);map.magFilter=T.LinearFilter;map.needsUpdate=true;
 const halo=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,depthTest:true,toneMapped:false,blending:T.AdditiveBlending}));glow.add(halo);
 function goal(){
  const p=progress(),id=active()?.id;
  if(!p.letterRead)return 'master';
  if(!$('overlay').hidden){
   const task=$('craft54')?.dataset?.task;
   if(task)return task==='light'?'scenery':task;
   if($('desk51'))return 'assembled';
   if(exploration.readingBook&&!p.head)return 'book';
  }
  if(id==='search_drawer'&&!p.body)return p.keyFound||p.drawerUnlocked?'body':'locked';
  if(id==='search_tin'&&!p.keyFound&&!p.drawerUnlocked)return 'keyFound';
  if(id==='search_bundle'&&!p.arms)return 'arms';
  if(id?.startsWith('book_')&&!p.head)return 'head';
  for(const k of ['thread','cloud','shaft','tide'])if(id===points[k]&&!p[k]&&!p.waveRig)return k;
  if(id==='assemble'&&p.head&&p.arms&&p.body&&!p.assembled&&(p.waveRig||!(p.thread&&p.cloud&&p.shaft&&p.tide)))return 'assembled';
  if(id==='scenery'&&p.waveRig&&!p.scenery)return 'scenery';
  if(!p.head)return 'head';
  if(!p.body&&!p.keyFound&&!p.drawerUnlocked)return 'keyFound';
  if(!p.arms)return 'arms';
  if(!p.body)return 'body';
  if(!p.waveRig){
   for(const k of ['thread','cloud','shaft','tide'])if(!p[k])return k;
   return 'waveRig'
  }
  return !p.assembled?'assembled':!p.scenery?'scenery':p.performed?'watch':'perform'
 }
 function restore(){
  for(const [mesh,original,copy] of changes){if(mesh.material===copy)mesh.material=original;copy.dispose()}
  changes=[];glow.visible=false
 }
 function tint(obj){
  obj?.traverse(m=>{
   const original=m.material;
   if(!m.isMesh||!original?.emissive||m.isInstancedMesh)return;
   const copy=original.clone();copy.emissive.setHex(0xffb331);copy.emissiveIntensity=.2;m.material=copy;changes.push([m,original,copy])
  })
 }
 function light(k){
  restore();const p=progress(),o=exploration.objects;
  let place=stations.find(s=>s.id===points[k]),width=.69;
  if(k==='head'){
   const b=o.volume;if(!b)return;
   const info=window.CourtyardBooks.catalog[window.CourtyardBooks.target];
   tint(b);place={x:b.position.x-info.depth/2-.025,y:b.position.y+info.height*.56,z:b.position.z};width=.27
  }
  if(k==='keyFound'){tint(o.tin);tint(o.lid);tint(o.key);place={x:-10.29,y:.87,z:6.96};width=.39}
  if(k==='arms'){tint(p.clothLifted?o.armL:o.cloth);if(p.clothLifted)tint(o.armR);place={x:-10.7,y:.58,z:1.1};width=.78}
  if(k==='body'){if(p.drawerOpen)tint(o.body);else tint(o.drawer);place={x:10.33,y:.78,z:o.drawer.position.z+.09};width=.57}
  if(place){
   const y=place.y??(k==='waveRig'||k==='assembled'?1:k==='watch'?1.4:1.78);
   glow.position.set(place.x,y,place.z);halo.scale.setScalar(width);glow.visible=true
  }
 }
 function close(){card.hidden=true;card.className='';entry.setAttribute('aria-expanded','false');shown=''}
 function clear(){close();restore();focus='';if(voice)audio.hush();voice=false}
 function say(k,answer){
  const puzzle=!$('overlay').hidden&&($('craft54')||$('desk51'));
  const index=triggers.indexOf(k);
  const line=puzzle&&!answer&&index>=5&&index<=11?lines[triggers.length*2+index-5]:lines[index*2+Number(answer)];
  if(!line)return;
  voice=true;audio.voice(line.text);
  card.innerHTML='<small>我　·　'+(answer?'想到了':'想一想')+'</small><button class="exit56" id="exitHelp56" aria-label="关闭帮助">×</button><p>'+line.text+'</p><div class="row56"><button id="more56">'+(answer?'再听一遍':'说出答案')+'</button><button id="end56">'+(focus?'结束高亮':'知道了')+'</button></div>';
  $('exitHelp56').onclick=()=>{close();if(voice)audio.hush();voice=false};
  $('end56').onclick=clear;$('more56').onclick=()=>{if(focus)expires=performance.now()+60000;say(k,true)};
  card.className=(!$('overlay').hidden&&($('craft54')||$('desk51')||exploration.readingBook))?'compactHint':'';
  card.hidden=false;entry.setAttribute('aria-expanded','true')
 }
 function ask(){
  if(!canAsk())return;
  if(document.pointerLockElement)document.exitPointerLock?.();
  if(!card.hidden){close();if(voice)audio.hush();voice=false;return}
  const k=goal();
  const target=k==='locked'?'keyFound':k==='book'?'head':k;
  const insideTask=!$('overlay').hidden&&($('craft54')||$('desk51'));
  if(insideTask){restore();focus=""}
  if(!insideTask){focus=target;light(focus);expires=performance.now()+60000}
  else window.pauseRhythm?.();
  shown=k;say(k,false);entry.blur()
 }
 function progressChange(){
  if(!focus&&!shown)return;
  const p=progress();
  if(focus&&(p[focus]||focus==='master'&&p.letterRead||focus==='perform'&&p.performed)||shown&&p[shown])clear();
  else if(focus)light(focus)
 }
 function tick(now){
  if(!focus)return;
  if(now>=expires){restore();focus='';if(!card.hidden)close();return}
  if(!$('overlay').hidden)return;
  const pulse=.5+.5*Math.sin(now*.0045);
  for(const [m,base,copy] of changes)copy.emissiveIntensity=(focus==="body"?.065:.105)+.235*pulse;
  if(focus==='body')glow.position.z=exploration.objects.drawer.position.z+.09;
  if(focus==='head'&&exploration.objects.volume){
   const b=exploration.objects.volume;
   glow.position.x=b.position.x-window.CourtyardBooks.catalog[window.CourtyardBooks.target].depth*.5-.025;
   glow.position.y=b.position.y+.05
  }
  const distance=glow.position.distanceTo(camera.position);
  halo.material.opacity=(.23+.38*pulse)*Math.max(0,Math.min(1,(10-distance)*.42));
 }
 function leavePanel(){if(!card.hidden){close();if(voice)audio.hush();voice=false}}
 entry.onclick=ask;
 return {tick,ask,clear,close:leavePanel,progressChange,goal,get open(){return !card.hidden}}
};
