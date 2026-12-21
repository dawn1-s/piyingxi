'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 try{
 const T=THREE,canvas=$('model'),R=new T.WebGLRenderer({canvas,antialias:true});
 R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const world=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.018,50),V=(...v)=>new T.Vector3(...v);
 const center=V(-9.98,.04,-2.35),watcher={position:V(-9.36,1.65,.65)};
 const actors=[window.buildShadowMaster,window.buildPreviousMaster].map(build=>{
  const scene=new T.Scene(),stations=[];
  const obj=build({scene,camera:watcher,station:()=>stations.push({}),stations,colliders:[],toast(){},getProgress:()=>({})});
  world.add(obj.actor);
  obj.actor.traverse(o=>{if(o.isMesh&&o.material.transparent)o.castShadow=false;});
  return obj;
 });
 world.add(new T.HemisphereLight('#fff4e7','#b3a39a',1.52));
 function lamp(x,y,z,color,power,cast=false){
  const l=new T.DirectionalLight(color,power);l.position.copy(center).add(V(x,y,z));
  l.target.position.copy(center).add(V(0,.93,0));world.add(l,l.target);
  if(cast){
   l.castShadow=true;l.shadow.mapSize.set(1536,1536);l.shadow.bias=-.00012;l.shadow.normalBias=.0016;l.shadow.radius=2;
   Object.assign(l.shadow.camera,{left:-1.35,right:1.35,top:1.31,bottom:-1.31,near:.5,far:10});l.shadow.camera.updateProjectionMatrix();
  }
 }
 lamp(2.4,4.4,3.8,'#fff0da',2.04,true);lamp(-3,2,-3.6,'#ffcf96',2.04);lamp(-3,2.6,2,'#b0c8ff',.92);
 const bg=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 w; void main(){float r=smoothstep(-4.,4.,w.y);vec3 c=mix(vec3(.15,.143,.138),vec3(.093,.097,.102),r);c+=.12*exp(-.07*pow(abs(w.y-1.),2.));gl_FragColor=vec4(c,1.);}'});
 const room=new T.Mesh(new T.SphereGeometry(13,50,32),bg);room.position.copy(center);world.add(room);
 const floor=new T.Mesh(new T.CircleGeometry(11,96),new T.ShadowMaterial({color:0x080706,opacity:.26}));floor.position.copy(center);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;world.add(floor);
 let version=0,playing=true,spin=false,frame='full',t=.05,last=0,angle=.62,pitch=.055,distance=3.62;
 const target=V(0,.84,.055),aim=target.clone();
 let desiredAngle=angle,desiredPitch=pitch,desiredD=distance;
 const shots={full:[0,.84,.055,3.62,.055],head:[0,1.526,.1,.83,.02],hands:[0,1.211,.365,1.18,.13],coat:[0,1.095,.115,1.83,.02],shoes:[0,.175,.04,1.28,.27]};
 const mark=(id,k,v)=>$(id).querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset[k]===String(v)));
 function focus(which){frame=which;const [x,y,z,d,p]=shots[frame];aim.set(x,y,z);desiredD=d;desiredPitch=p;mark('shots','view',which);}
 function select(n){version=n;actors.forEach(({actor},i)=>actor.visible=i===n);mark('versions','version',n);}
 function pause(){playing=!playing;$('play').textContent=playing?'暂停动作':'继续动作';if(playing)mark('poses','pose','');}
 function step(dt){t+=dt;actors.forEach(o=>o.tick(t*1000,dt));}
 function pose(which){
  const second={rest:.19,lift:2.86,inspect:7.23}[which];
  if(second===undefined)return;
  if(playing)pause();
  let remain=(second-t%10.6+10.6)%10.6;
  while(remain>.05){step(.05);remain-=.05;}
  step(remain);mark('poses','pose',which);
 }
 function auto(v){spin=v;$('spin').classList.toggle('on',spin);if(spin)mark('angles','angle','');}
 function orient(deg){auto(false);const d=deg*Math.PI/180-angle;desiredAngle=angle+Math.atan2(Math.sin(d),Math.cos(d));mark('angles','angle',deg);}
 $('angles').onclick=e=>{if(e.target.dataset.angle!==undefined)orient(+e.target.dataset.angle);};
 $('spin').onclick=()=>auto(!spin);$('play').onclick=pause;
 $('shots').onclick=e=>{if(e.target.dataset.view)focus(e.target.dataset.view);};
 $('poses').onclick=e=>pose(e.target.dataset.pose);
 $('versions').onclick=e=>{if(e.target.dataset.version!==undefined)select(+e.target.dataset.version);};
 document.onkeydown=e=>{if(e.repeat)return;if(e.code==='Space'){e.preventDefault();pause();}if(e.code==='KeyV')select(1-version);};
 let drag=null;
 canvas.onpointerdown=e=>{auto(false);canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY];};
 canvas.onpointermove=e=>{
  if(!drag)return;
  desiredAngle-=(e.clientX-drag[0])*.009;
  desiredPitch=T.MathUtils.clamp(desiredPitch+(e.clientY-drag[1])*.006,-.39,1.09);
  drag=[e.clientX,e.clientY];mark('angles','angle','');
 };
 canvas.onlostpointercapture=()=>drag=null;
 canvas.onwheel=e=>{e.preventDefault();desiredD=T.MathUtils.clamp(desiredD*Math.exp(e.deltaY*.0011),.49,5.8);};
 canvas.ondblclick=()=>focus('full');
 function resize(){R.setPixelRatio(Math.min(2,devicePixelRatio));R.setSize(innerWidth,innerHeight,false);canvas.style.width='100%';canvas.style.height='100%';camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}
 window.onresize=resize;resize();
 const mode=new URLSearchParams(location.search).get('mode')||'';
 if(mode.startsWith('studio')){
  const [,which,deg,n]=mode.split('_');
  if(shots[which])focus(which);orient(+deg||0);version=Number(n)===1?1:0;
  angle=desiredAngle;pitch=desiredPitch;distance=desiredD;target.copy(aim);
 }
 select(version);
 for(let i=0;i<32;i++)step(.04);
 pose(new URLSearchParams(location.search).get('pose'));
 function render(now){
  const dt=Math.min(.04,Math.max(0,(now-last)/1000));last=now;
  if(playing)step(dt);
  if(spin)desiredAngle+=dt*.41;
  const f=1-Math.exp(-dt*11);
  angle+=(desiredAngle-angle)*f;pitch+=(desiredPitch-pitch)*f;distance+=(desiredD-distance)*f;target.lerp(aim,f);
  const d=distance*Math.max(1,.76/camera.aspect);
  const b=angle+.23;
  const pivot=target.clone().applyAxisAngle(V(0,1,0),.23).add(center);
  camera.position.copy(pivot).add(V(d*Math.sin(b)*Math.cos(pitch),d*Math.sin(pitch),d*Math.cos(b)*Math.cos(pitch)));
  camera.position.y=Math.max(.069,camera.position.y);
  camera.lookAt(pivot);R.render(world,camera);requestAnimationFrame(render);
 }
 requestAnimationFrame(render);
 }catch(e){$('fail').style.display='block';console.error(e);}
})();
