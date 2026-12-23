'use strict';
(() => {
const $ = id => document.getElementById(id);
if (!window.THREE) {CourtBoot.fail("三维引擎未载入，请重新载入。"); $('panel').innerHTML='<h2>三维库未加载</h2><p>请完整解压项目，保留 vendor 文件夹后重新打开。</p>'; return; }
const SAVE_KEY='shadow-courtyard-v1';
const fresh=()=>({chorus:false,recite:false,blade:false,palette:false,bowl:false,stepAct:false,tear:false,tune:false,mirror:false,thread:false,shaft:false,cloud:false,tide:false,waveRig:false,letterRead:false,eastDoor:false,westDoor:false,laneScript:false,laneVoice:false,gateClosed:false,head:false,body:false,arms:false,scenery:false,assembled:false,performed:false,shelfMoved:false,tinOpen:false,keyFound:false,drawerUnlocked:false,drawerOpen:false,clothLifted:false,bookLeafFound:false});
let progress=fresh(), saveAvailable=true;
try { const raw=JSON.parse(localStorage.getItem(SAVE_KEY)||'null'); if(raw && raw.version===1) for(const key of Object.keys(progress)) progress[key]=raw[key]===true; } catch { saveAvailable=false; }
if(!progress.waveRig&&progress.performed&&progress.assembled&&progress.scenery){
 // Preserve a completed v0.49 performance and its replay.
 progress.thread=progress.cloud=progress.shaft=progress.tide=progress.waveRig=true;
}
if(!progress.waveRig)progress.scenery=false;
if(!progress.head||!progress.body||!progress.arms) progress.assembled=false;
if(!progress.assembled||!progress.scenery) progress.performed=false;
let scene, renderer, camera;
try {
 scene=new THREE.Scene(); scene.background=new THREE.Color('#7b8c9e'); scene.fog=new THREE.Fog('#9d9994',102,248);
 renderer=new THREE.WebGLRenderer({canvas:$('world'),antialias:!CourtBoot.slim}); renderer.setPixelRatio(Math.min(devicePixelRatio,CourtBoot.slim?.8:1.5,Math.sqrt((CourtBoot.slim?960000:3000000)/(innerWidth*innerHeight)))); renderer.setSize(innerWidth,innerHeight); renderer.shadowMap.enabled=!CourtBoot.slim; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.12;
 camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.08,260); camera.position.set(0,1.65,11.5); camera.rotation.order='YXZ';
} catch { CourtBoot.fail('无法创建 WebGL 画面。请启用浏览器图形加速，或尝试低负载模式。');$('panel').innerHTML='<h2>无法启动三维场景</h2><p>请在支持 WebGL 的桌面浏览器中打开，并启用硬件加速。</p>'; return; }
const sightBlockers=[], colliders=[], stations=[], keys=new Set(); let paceForward=0,paceSide=0;let yaw=0,pitch=0,drag=false,lastX=0,lastY=0,active=null,started=false,performanceTime=-1;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mat=(c,extra={})=>new THREE.MeshStandardMaterial({color:c,roughness:.88,...extra});
function texture(kind) {
 const c=document.createElement('canvas'); c.width=c.height=256;const g=c.getContext('2d');
 g.fillStyle=kind==='wood'?'#594030':kind==='roof'?'#484b48':'#8c8b80';g.fillRect(0,0,256,256);
 if(kind==='wood'){for(let n=0;n<80;n++){g.strokeStyle=`rgba(25,15,8,${.03+n%5*.018})`;g.beginPath();g.moveTo(n*3.7,0);g.bezierCurveTo(n*3.7+8,80,n*3.7-7,150,n*3.7,256);g.stroke();}}
 else {const h=kind==='roof'?256:32,w=kind==='roof'?24:64;for(let y=0;y<256;y+=h)for(let x=-w;x<256;x+=w){const xx=x+(y/h%2)*w/2;g.strokeStyle='#4d504943';g.lineWidth=2;g.strokeRect(xx,y,w,h);g.fillStyle=`rgba(255,247,220,${((x+w+y)%11)/90})`;g.fillRect(xx+2,y+2,w-4,h-4);}}
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(kind==='wood'?1:6,kind==='wood'?1:6);return tex;
}
const wood=window.CourtyardDetails.materials.wood,brick=window.CourtyardDetails.materials.brick,roofmat=mat('#6b706f',{map:window.CourtyardDetails.maps.stone}),red=window.CourtyardDetails.materials.red,stone=window.CourtyardDetails.materials.stone,gold=mat('#a58248',{metalness:.3}),paper=mat('#f1dfba',{map:window.CourtyardDetails.maps.cloth,side:THREE.DoubleSide,emissive:'#dbac64',emissiveMap:window.CourtyardDetails.maps.cloth,emissiveIntensity:.42});
function box(x,y,z,w,h,d,m,solid=false){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);if(m===brick){const uv=o.geometry.attributes.uv,n=o.geometry.attributes.normal;for(let i=0;i<uv.count;i++){const horizontal=Math.abs(n.getX(i))>.5?d:w;uv.setXY(i,uv.getX(i)*horizontal/1.7,uv.getY(i)*(Math.abs(n.getY(i))>.5?d:h)/1.25);}}o.castShadow=true;o.receiveShadow=true;scene.add(o);if(solid){colliders.push({x,z,w,d});if(h>2)sightBlockers.push({x,z,w,d});}return o;}
function cylinder(x,y,z,r,h,m){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,12),m);o.position.set(x,y,z);o.castShadow=true;scene.add(o);return o;}
function wallX(x,z,w){box(x,1.7,z,w,3.4,.25,brick,true);box(x,3.4,z,w+.15,.16,.4,stone);}
function wallZ(x,z,d){box(x,1.7,z,.25,3.4,d,brick,true);box(x,3.4,z,.4,.16,d+.15,stone);}
function roof(x,z,w,d){const shape=new THREE.Shape();shape.moveTo(-d/2,0);shape.lineTo(0,d===2?.65:1.25);shape.lineTo(d/2,0);shape.lineTo(d/2,-.12);shape.lineTo(0,d===2?.48:1.08);shape.lineTo(-d/2,-.12);const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:w,bevelEnabled:false}),roofmat);mesh.rotation.y=Math.PI/2;mesh.position.set(x-w/2,3.55,z);mesh.castShadow=true;scene.add(mesh);box(x,d===2?4.18:4.78,z,w+.2,.12,.16,stone);}
function roofWing(x){const before=scene.children.length;roof(0,0,16.8,5.8);const g=new THREE.Group();scene.children.slice(before).forEach(o=>g.add(o));g.rotation.y=Math.PI/2;g.position.set(x,0,1);scene.add(g);}
function sign(text,x,y,z,angle=0,width=2.4){const c=document.createElement('canvas');c.width=768;c.height=192;const g=c.getContext('2d');g.fillStyle='#39291d';g.fillRect(0,0,768,192);g.strokeStyle='#a57a45';g.lineWidth=6;g.strokeRect(12,12,744,168);g.font='64px KaiTi, serif';g.fillStyle='#f4dca7';g.textAlign='center';g.textBaseline='middle';g.fillText(text,384,98);const mesh=new THREE.Mesh(new THREE.PlaneGeometry(width,width/4),new THREE.MeshBasicMaterial({map:(()=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})(),side:THREE.DoubleSide}));mesh.position.set(x,y,z);mesh.rotation.y=angle;scene.add(mesh);}
const lights=window.courtyardLighting(scene,camera);
function table(x,z,w=2,d=1){box(x,.87,z,w,.15,d,wood,true);for(const dx of [-w/2+.12,w/2-.12])for(const dz of [-d/2+.12,d/2-.12])box(x+dx,z< -7?.47:.43,z+dz,.1,z< -7?.78:.86,.1,wood);}
function station(id,name,x,z){const marker=new THREE.Mesh(new THREE.SphereGeometry(.035,12,8),new THREE.MeshStandardMaterial({color:'#ffd594',emissive:'#e29842',emissiveIntensity:.6}));marker.userData.dynamic=true;marker.visible=false;marker.position.set(x,1.14,z);scene.add(marker);stations.push({id,name,x,z,marker});}
function ornament(x,z){box(x,.2,z,1.3,.4,1.3,stone,true);box(x,.42,z,1.15,.05,1.15,mat('#524735'));for(let i=0;i<7;i++){const a=i*2.4;cylinder(x+Math.cos(a)*.35,.9+i*.08,z+Math.sin(a)*.35,.035,1+i*.1,wood);for(let j=0;j<3;j++){const leaf=new THREE.Mesh(new THREE.SphereGeometry(.23,7,5),mat(i%2?'#60654a':'#78805a'));leaf.scale.set(1,.25,2);leaf.position.set(x+Math.cos(a)*.5,1+j*.25+i*.07,z+Math.sin(a)*.5);leaf.rotation.z=a;scene.add(leaf);}}}
scene.add(new THREE.HemisphereLight('#bfcede','#696156',1.55));const sun=new THREE.DirectionalLight('#ffd0a0',1.65);sun.position.set(-12,14,-52);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:90});sun.shadow.bias=-.0004;scene.add(sun);
box(0,-.15,0,25,.3,27,mat('#514c42',{map:window.BeijingCourtyard.mineral}));wallX(0,-13,24);wallZ(-12,0,26);wallZ(12,0,26);wallX(-6.8,13,10.4);wallX(6.8,13,10.4);
// Side wings, with one working door per room.
for(const side of [-1,1]){wallX(side*9.5,-7,5);wallX(side*9.5,9,5);for(const [z,d]of [[-2.2,9.6],[6.7,4.6]])wallZ(side*7,z,d);roofWing(side*9.5);box(side*9.5,.02,1,4.75,.04,15.75,wood);for(const z of [-3.5,2,9]){cylinder(side*5.7,1.65,z,.12,3.3,red);box(side*6.2,3.25,z,1.6,.17,.2,wood);}box(side*6.1,3.4,1,1.7,.14,16.5,roofmat);}
// Backstage has accessible doorways on both sides; screen faces the courtyard.
wallX(0,-12.8,14);for(const side of [-1,1]){wallZ(side*7,-12,1.6);wallZ(side*7,-8,2);cylinder(side*6.7,1.65,-7,.15,3.3,red);}roof(0,-10,15,6.8);box(0,.04,-10,13.7,.08,5.6,wood);const stagePartsStart=scene.children.length;const fabricStage=window.CourtyardFabric.stage({scene,box,wood,stone,colliders,sightBlockers});for(const x of [-1.34,1.34])box(x,1.33,-7,.12,1.82,.16,wood,true);box(0,2.14,-7,2.8,.1,.18,wood);box(0,1,-7,2.8,.08,.18,wood,true);scene.children.slice(stagePartsStart).forEach(o=>o.userData.stageAssembly=true);sign('光 影 留 声',0,2.83,-6.99,0,2.6);
for(const x of [-3,3])for(const z of [-4.5,-2.8]){box(x,.47,z,2.8,.15,.48,wood,true);for(const dx of [-1.1,1.1])box(x+dx,.23,z,.13,.46,.35,wood);}
for(const x of [-1.9,1.9]){box(x,1.7,12.7,.3,3.4,.4,red,true);lights.lantern(x,2.66,11.49);box(x,3.09,11.715,.075,.072,.56,wood);}roof(0,12.6,4.8,2);
table(9.5,-3.5,2,1.2);
table(10.5,7.85,2,1);
table(-9.5,-3.5,2,1);const practiceCloth=window.CourtyardFabric.hanging(1.7,1.15,window.CourtyardFabric.linen);practiceCloth.position.set(-9.5,1.65,-3.6);scene.add(practiceCloth);box(-9.5,2.3,-3.6,1.9,.08,.08,wood);for(const x of [-10.4,-8.6])box(x,1.45,-3.6,.08,1.9,.08,wood);
table(-9.5,5,2.6,1.3);station('assemble','工案',-9,4.5);
table(-4.7,-11,2.5,.8);station('scenery','景片试光',-4.5,-10.5);for(let i=0;i<5;i++)box(-5.5+i*.4,1.546,-11,.08,1.2,.8,wood);
table(2.5,-9,1.2,.55);station('perform','幕后台 · 操演位',0,-7.15);Object.assign(stations[stations.length-1],{y:1.32,range:1.6,lookDot:.75});station('master','和师傅说话',-1.55,8.24);Object.assign(stations.at(-1),{y:1.41,range:2.42,lookDot:.62});station('watch','幕前重看',0,-4.9);
const art=window.buildCourtyardArt({scene,box,cylinder,wood,brick,red,stone,paper,gold,colliders});
const living=window.buildLivingCourtyard({scene,box,cylinder,wood,red,stone,paper,colliders,stations,station});
const doors=window.buildDoors({scene,camera,stations,station,toast,progress:()=>progress,save});
const exploration=window.buildExploration({camera,inspect,scene,box,cylinder,wood,stone,colliders,station,stations,getProgress:()=>progress,save,finish,framePanel,toast});
// Add collision footprints for architectural posts and stored domestic objects.
for(const side of [-1,1]){for(const z of [-3.5,2,9])colliders.push({x:side*5.7,z,w:.34,d:.34});colliders.push({x:side*6.7,z:-7,w:.36,d:.36});}
colliders.push({x:-6.3,z:-11.4,w:.55,d:1.4});
for(const side of [-1,1]){for(const edge of [4.38,6.22])colliders.push({x:side*edge,z:-7.06,w:.12,d:.16});}
for(const c of [{x:3.3,z:12.62,w:1.15,d:.4},{x:-11.56,z:7.5,w:.4,d:.6},{x:-11.25,z:6.5,w:.85,d:.17},{x:4.45,z:7.6,w:.7,d:.7},{x:4.8,z:8.15,w:.45,d:.4},{x:4.6,z:5.7,w:.7,d:.55}])colliders.push(c);
window.BeijingCourtyard.build({scene,box,cylinder,brick,wood,stone,colliders,sightBlockers});
const platform=window.CourtyardPlatform;platform.build({scene,box,wood,brick,stone,stations});
lights.lantern(0,3.1,-11.5);
lights.desk(-8.75,.981,4.7);
lights.desk(2.95,1.546,-9.1);
lights.candle();
lights.halo(fabricStage.bulb,.43,.038,'#ffc264',.61);
lights.halo(living.laneGlow,1.17,.208,'#ffa43a',.61);
// Rig the mentor before mounting the actor and contact shadow near the gate.
const studio=new THREE.Group(),offstage=[];
const master=window.buildShadowMaster({scene:studio,camera,station:(id,name,x,z)=>offstage.push({id,name,x,z}),stations:offstage,colliders:[],toast,getProgress:()=>progress});
const updateLighting=lights.finish();
const masonry=window.buildCourtyardMasonry(scene);
window.batchCourtyardStatic(scene);
const lane=window.buildHutong({scene,camera,station,stations,sun,props:living.props});
const outside=(x,z)=>z>12.4||Math.abs(x)>11.6||z< -12.5;
// Shared detailed articulated leather image parts across desk, rack and stage.
const puppet=window.CourtyardDetails.makePuppet({lit:true});scene.add(puppet);puppet.position.set(0,1.09+platform.top,-6.975);puppet.scale.setScalar(.27);
const sleeve=puppet.getObjectByName('right-arm');
const waves=new THREE.Group();scene.add(waves);waves.position.set(0,1.1+platform.top,-6.98);waves.scale.setScalar(.27);for(let i=-8;i<=8;i++){const shape=new THREE.Shape();shape.moveTo(i*.4,0);shape.quadraticCurveTo(i*.4+.2,.25,i*.4+.4,0);shape.lineTo(i*.4+.4,-.12);shape.lineTo(i*.4,-.12);shape.closePath();const m=new THREE.Mesh(new THREE.ShapeGeometry(shape),new THREE.MeshBasicMaterial({color:'#49706b',side:THREE.DoubleSide,transparent:true,opacity:.65}));waves.add(m);}
let targetX=0,targetSleeve=0,showTick=null;
const backPuppet=window.CourtyardDetails.makePuppet();backPuppet.scale.copy(puppet.scale);scene.add(backPuppet);const updateRods=window.CourtyardDetails.addRods(backPuppet);const backWaves=waves.clone();scene.add(backWaves);
const player=window.buildApprentice({scene,camera,platform,master,backPuppet,streetFloor:lane.streetFloor});
const story=window.CourtStory({lane,scene,camera,platform,canStand,canTraverse,progress:()=>progress,save,openPanel,closePanel,toast});
function updateHUD(){
 $('objective').hidden=true;living.mail.visible=false;
 $('poemButton').hidden=!progress.letterRead;
 $('poemButton').onclick=()=>{if(!conversation&&performanceTime<0&&started&&$('overlay').hidden)story.paper(true)};
 puppet.visible=progress.performed;waves.visible=progress.performed;
}
function save(){help.progressChange();try{localStorage.setItem(SAVE_KEY,JSON.stringify({version:1,...progress}));}catch{saveAvailable=false;}updateHUD();}
const reactions={'小铜钥匙收进了戏箱。':'keyFound','锁舌纹丝不动。':'locked','咔哒，铜锁松开了。':'drawerUnlocked','台上还没准备好。':'early'};
let nextThought=0;
function walkThought(now,x,z,dx,dz){
 if(!progress.letterRead||progress.performed||now<nextThought||
    conversation||film.active||help.open||player.holding||performanceTime>=0||
    document.hidden||!$('overlay').hidden||$('toast').style.opacity==='1'||audio.talking()||
    Math.hypot(dx,dz)>.2)return;
 // From the courtyard east to the junction, then north along the lane.
 let key;
 if(z>13&&z<18.5&&x>2&&x<14&&dx>.001)key='tear';
 else if(z>13&&z<18.5&&x>=17&&x<27&&dx>.001)key='tune';
 else if(x>23.9&&x<28.1&&z<10&&z>-.5&&dz<-.001)key='mirror';
 if(progress.cloud)key=null;
 // Spoken recollections are tied to the direction of travel, never to a puzzle solution.
 if(z>13&&z<18.5){
  if(x< -2&&x> -12&&dx<-.001)key='chorus';
  else if(x> -20&&x< -11&&dx>.001&&progress.chorus)key='recite';
  else if(x>31&&x<44&&dx>.001)key='bowl';
  else if(x>39&&x<55&&dx<-.001)key='palette';
 }else if(x>23.9&&x<28.1){
  if(z>22&&z<30&&dz>.001)key='stepAct';
  else if(z>24&&z<37&&dz<-.001&&progress.shaft)key='blade';
 }
 if(!key||progress[key]||!window.CourtAside?.[key])return;
 const line=window.CourtAside[key];
 progress[key]=true;save();
 nextThought=now+(line.duration+1.6)*1000;
 toast('我  ·  '+line.text);
}
const lastAside=new Map();
function toast(text,key=reactions[text]){
 const line=window.CourtAside?.[key],now=performance.now();
 const freshLine=line&&now-(lastAside.get(key)??-Infinity)>16000;
 const duration=freshLine?audio.aside(key):audio.voice(text)||0;
 if(freshLine){lastAside.set(key,now);text+='　 我 · '+line.text}
 $('toast').className=text.startsWith('师傅  ·')?'speech':performanceTime>=0||active?.id.startsWith('book_')?'cue':'';$('toast').textContent=text;$('toast').style.opacity=1;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').style.opacity=0,Math.max(duration*1000+320,text.length>24?6500:3500));}
function inspect(html){
 openPanel('<button class="close" id="close">放回 ×</button>'+html);
 $('overlay').className='overlay inspect';
 $('close').onclick=closePanel;
}
function openPanel(html){help.close();$('toast').style.opacity=0;$('turnGuide').hidden=true;$('overlay').className='overlay';if(document.pointerLockElement)document.exitPointerLock();keys.clear();paceForward=paceSide=0;drag=false;$('panel').innerHTML=html;$('overlay').hidden=false;const focus=$('panel').querySelector('button,input');if(focus)focus.focus();}
let underPage=null;
function closePanel(){
 audio.mixer.stop();
 audio.pauseVoices(false);help.close();
 if(!underPage&&window.clearCraft){window.clearCraft();audio.hush()}
 story.onClose();
 if(underPage){
  const {nodes,style,scroll,focus}=underPage;underPage=null;
  $('panel').replaceChildren(...nodes);$('overlay').className=style;$('panel').scrollTop=scroll;
  focus?.focus({preventScroll:true});return;
 }exploration.release();active=null;keys.clear();paceForward=paceSide=0;$('overlay').hidden=true;$('world').focus();}
function framePanel(title,body){openPanel(`<button class="close" id="close">收起 ×</button><small>光影留声 · 戏班手记</small><h2>${title}</h2>${body}`);$('close').onclick=closePanel;}
function finish(key,message){
 progress[key]=true;save();closePanel();
 if(['head','body','arms'].includes(key))player.gestureStart(key);
 toast(message,key);if(key==='head')$('toast').className='cue';
}
function hint(text){$('hint').textContent=text;}
const audio=window.CourtAudio();
 function mixMenu(fromPause=false){
  if(film.active||(!fromPause&&!$('overlay').hidden))return;
  audio.pauseVoices(true);
  window.CourtMix({audio,openPanel,back:fromPause?pause:closePanel,fromPause})
 }
 $('mixButton').onclick=()=>mixMenu();
const guests=window.CourtAudience(scene,audio);
const film=window.CourtFilm({camera,scene,renderer,lane,audio,guests,player,lights:updateLighting});
function roll(kind,done){
 help.clear();player.clear();keys.clear();active=null;drag=false;paceForward=paceSide=0;
 audio.hush();story.tick(performance.now(),false,yaw);film.start(kind,()=>{keys.clear();drag=false;done()})
}
const mentor=master.actor;
mentor.position.set(-1.55,.024,8.24);mentor.rotation.y=.44;
const shadeMaster=studio.getObjectByName('workshop-floor-penumbra');
shadeMaster.position.z=mentor.position.z;
scene.add(mentor,shadeMaster);
const warm=new THREE.PointLight('#ffdfb1',1.26,2.88,2);warm.position.set(-.55,2.23,9.14);scene.add(warm);
const stools={x:-1.55,z:8.24,w:.64,d:.71};
let conversation=0,recalling=false,turn=null;
const help=window.CourtAssist({progress:()=>progress,scene,camera,stations,exploration,audio,active:()=>active,
 canAsk:()=>started&&!conversation&&performanceTime<0});

function syncMaster(){
 const live=recalling||!progress.letterRead;
 mentor.visible=shadeMaster.visible=warm.visible=live;
 const i=colliders.indexOf(stools);
 if(live&&i<0)colliders.push(stools);
 if(!live&&i>=0)colliders.splice(i,1)
}
function greet(){
 help.clear();
 $('opening54').hidden=true;
 if(progress.letterRead&&!recalling)return;
 conversation++;
 if(conversation>6){
  conversation=0;turn=null;master.talkFor(0);audio.hush();audio.hit(3);
  $('talk54').hidden=true;
  recalling=false;story.paper(true);
  syncMaster();return
 }
 playTurn();
}
function playTurn(){
 const line=window.CourtDialogue[conversation],elder=line.role==='师傅';
 turn=audio.say(conversation);

 master.talkFor(elder?line.duration:0,elder?line.lip:null,elder?turn:null);
 keys.clear();paceForward=paceSide=0;
 $('toast').style.opacity=0;$('talk54').hidden=false;
 $('talk54').innerHTML='<b>'+(elder?'师傅':'我')+'</b><span>'+line.text+'</span>';
 $('interact').textContent=dialogueAction();
}
function dialogueAction(){return (conversation===6?'F · 接过诗稿':'F · 下一句')+'　 R · 重听'}
function introduction(){
 nextThought=0;lastAside.clear();
 turn=null;master.talkFor(0);
 if(progress.scenery&&!guests.active)guests.start(true);
 help.clear();
 started=true;closePanel();conversation=0;recalling=false;$('talk54').hidden=true;
 yaw=progress.letterRead?0:.445;pitch=-.097;
 camera.rotation.set(pitch,yaw,0);syncMaster();
 toast('我  ·  '+window.CourtDialogue[progress.letterRead?8:0].text);
 if(!progress.letterRead){
  $('opening54').hidden=false;
  $('opening54').textContent='院中寻师　·　走近师傅，按 F 说话';
 }else $('opening54').hidden=true;
}

window.readMemory=i=>audio.say(9+i);window.readTest=()=>audio.say(24);
function streetPlan(){framePanel('灯影胡同',lane.map()+'<div class="actions"><button id="insidePlan">查看戏班小院</button></div>');$('insidePlan').onclick=insidePlan;if(!started)$('close').onclick=introduction;}
function showMap(){if(!progress.letterRead||conversation||!$('overlay').hidden)return;if(!window.showStep&&outside(camera.position.x,camera.position.z)){streetPlan();return}insidePlan()}
function insidePlan(){if(window.showStep){toast('请先完成这段操演，再查看院图。');return;}framePanel('一院灯影',`<div class="courtyard-plan" role="img" aria-label="北侧幕后台，西侧工坊，东侧影样间，南侧门厅，中间院心"><span class="north">北 · 幕后台</span><span class="west">工<br>坊</span><span class="center">院 心<br><small>观众席 · 石径</small></span><span class="east">影<br>样<br>间</span><span class="south">门厅 · 南入口</span></div><p class="muted">南门外是灯影胡同。</p><div class="actions"><button id="streetPlan">查看胡同街区</button></div>`);$('streetPlan').onclick=streetPlan;if(!started)$('close').onclick=introduction;}
function travel(id){if((conversation||!progress.letterRead)&&id!=='entry'){closePanel();return}paceForward=paceSide=0;player.clear();const positions={entry:[0,11.5,0],screen:[0,-4.5,0],screenback:[1.8,-8.5,Math.PI-.8],cloth:[-9.1,6.4,Math.PI/2],courtgate:[0,1,Math.PI],courtgateleft:[-3,3,Math.PI+.27],courtgateright:[3,3,Math.PI-.27],shelf:[9.8,2,-Math.PI/2],manuals:[-9.7,-4.8,Math.PI/2],drawer:[10.33,-4.5,0],bundle:[-9.4,1.1,Math.PI/2],head:[9,-1.3,0],body:[9,6.6,0],arms:[-9,-1.3,0],assemble:[-9,6.6,0],scenery:[-4.5,-8.8,0],perform:[0,-7.6,Math.PI],watch:[0,-4.5,0],rest:[-9.1,7.1,Math.PI/2],gate:[0,10,Math.PI],cleaning:[-3.15,10.75,Math.PI],pegs:[3.1,10.9,Math.PI],leaves:[-2.7,6.7,Math.PI+.5],backstore:[3.9,-9.8,0],rodstore:[-5,-9.8,.5],storagecase:[10.5,6.35,Math.PI],backcloth:[5.4,-10.5,-.35],stairs:[5.3,-3.9,0],eastdoor:[4.8,3.5,-Math.PI/2],westdoor:[-4.8,3.5,Math.PI/2],seat:[-8.15,6.6,Math.PI],teatable:[-9.35,7.05,Math.PI/2]};const p=positions[id];camera.position.set(p[0],1.65+platform.height(p[0],p[1]),p[1]);yaw=p[2];pitch=-.12;camera.rotation.set(pitch,yaw,0);active=targetStation();$('interact').hidden=!active;if(active)$('interact').textContent='F · '+active.name;started=true;closePanel();}
const keepsakes={keyFound:'小铜钥匙',head:'头件',body:'身段',arms:'袖臂'};
const chest=window.CourtChest({progress:()=>progress,openPanel,closePanel,notes:lane.panels,audio,
 read(poem){preservePanel();story.paper(poem)},
 source(){preservePanel();showSources()},
 take(key){
  closePanel();player.takeOut(key);$('toast').style.opacity=0;
  $('interact').textContent=keepsakes[key]+'　·　滚轮或 Q / E 转腕　·　F 放回'
 }
});
function preservePanel(){
 if(!$('overlay').hidden&&!underPage)underPage={nodes:[...$('panel').childNodes],scroll:$('panel').scrollTop,style:$('overlay').className,focus:document.activeElement}
}
function showBag(){
 if(!progress.letterRead||conversation||!$('overlay').hidden)return;
 if(window.showStep){toast('请先完成这段操演，再整理戏箱。');return}
 audio.hit(3);chest.open()
}
function showSources(){framePanel('北京皮影 · 选材手记',`<p>本次体验参考北京西派路家皮影的传承资料。国家图书馆记录介绍了路宝刚及其细腻、干净到位的操演特点；中国工美馆、中国非遗馆介绍了北京皮影剧团与路家影戏的联系。</p><p>《水漫金山寺》有可查的北京皮影演出实例。游戏依据北京市文旅局记述的出场人物和迎战场面进行改编。人物比例、镂空图案、动作与台词为游戏创作。幕色、水袖及操杆参考现场照片，动作节奏参考北京皮影剧团《龟与鹤》片段。</p><p class="muted">本项目影窗为 2.4 × 1 米，下沿距原型院地约 1.73 米；高台台面高 0.68 米，影人按约 35 厘米的可见轮廓校准。影窗和灯位是本项目教学设计值，非路氏统一规格；现用影人是原创示意，未复刻路氏实物。</p><p>院落建筑另参考北京传统民居的灰砖灰瓦、宅门和砖石构件。当前布局为原创传习场景，保留中轴入口与教学影窗，非路氏故居、真实传习所或标准四合院的测绘复原。京西皮影园资料仅用作北京地区当代展示场所参照，不混同路氏传承实物。</p><div class="sources"><p><a target="_blank" rel="noopener" href="https://www.gmfyg.org.cn/learning/detail/560">中国非遗馆 · 北京皮影剧团《龟与鹤》视频与水袖示范照片</a></p><p><a target="_blank" rel="noopener" href="https://www.gmfyg.org.cn/event/detail/565">中国非遗馆 · 人物戏与幕后操杆照片</a></p><p><a target="_blank" rel="noopener" href="https://www.ihchina.cn/project_details/16582">中国非遗网 · 北京皮影传习所</a></p><p><a target="_blank" rel="noopener" href="https://ghzrzyw.beijing.gov.cn/zhengwuxinxi/zxzt/mcbhdjt/yjnr/202105/t20210501_2380481.html">北京市规划自然资源委 · 老城院落风貌</a></p><p><a target="_blank" rel="noopener" href="https://r1.visitbeijing.com.cn/vbj-s/pdf/BaseManual/BaseManual_30.pdf">北京旅游网 · 京西皮影文化体验基地实景手册</a></p><p><a target="_blank" rel="noopener" href="https://ich.nlc.cn/detail/1894">国家图书馆 · 路宝刚传承记录</a></p><p><a target="_blank" rel="noopener" href="https://www.gmfyg.org.cn/event/detail/560">中国工美馆、中国非遗馆 · 北京皮影戏社教活动</a></p><p><a target="_blank" rel="noopener" href="https://epaper.tianjinwe.com/tjrb/html/2026-05/27/content_143100_3473785.htm">天津日报 · 北京皮影的各自生长（西派影人尺寸参考）</a></p><p><a target="_blank" rel="noopener" href="https://www.ihchina.cn/art/detail/id/13405.html">中国非物质文化遗产网 · 北京皮影戏</a></p><p><a target="_blank" rel="noopener" href="https://whlyj.beijing.gov.cn/zwgk/xwzx/gzdt/202309/t20230926_3266888.html">北京市文旅局 · 2023 年《水漫金山寺》演出活动记录</a></p></div>`);}
function recall(){
  if(!progress.letterRead||performanceTime>=0)return;
  travel('entry');recalling=true;conversation=0;syncMaster();
  camera.position.set(-.78,1.65,9.92);yaw=.435;pitch=-.13;camera.rotation.set(pitch,yaw,0);
  greet();
 }
 function pause(){audio.mixer.stop();audio.pauseVoices(true);help.close();window.suspendCues?.();$('interact').onpointercancel?.();framePanel('灯还亮着',`<p>进度${saveAvailable?'已保存在这台设备的当前浏览器中':'无法保存，关闭页面后可能丢失'}。</p><div class="actions"><button id="resume" class="primary">继续探索</button>${progress.letterRead&&performanceTime<0&&!conversation?'<button id="recall54">重温师徒对话</button>':''}<button id="mixPause">声音设置</button><button id="reset">重新整理这折戏</button><button id="sourcePause">选材依据</button></div>`);$('mixPause').onclick=()=>mixMenu(true);if($('recall54'))$('recall54').onclick=recall;$('resume').onclick=()=>{started=true;closePanel();};$('sourcePause').onclick=showSources;$('reset').onclick=()=>{framePanel('重新开始',`<p>将清空本原型的收集与演出进度。</p><div class="actions"><button id="confirmReset">清空并重新入院</button><button id="cancelReset">保留进度</button></div>`);$('cancelReset').onclick=pause;$('confirmReset').onclick=()=>{curtainDown();window.showStep=null;showTick=null;performanceTime=-1;guests.reset();progress=fresh();story.reset();doors.reset();save();travel('entry');audio.hush();introduction();};};}
// The poem owns all clues. Props expose only their controls and observable state.
const errands={
 thread:['惠民 · 线匣','小时候嫌戏长，我就趴在这扇窗前数汽水瓶。如今瓶子还在，老板已经换了两副眼镜。','蜡线'],
 cloud:['故居 · 戏本','扉页上的字很眼熟。师父第一次独自上台，也把自己的名字写得这么小。','云头片'],
 shaft:['新风 · 镜盘','理发师把门口的凳子都搬走了。每年开戏，他总把最矮的那把留给孩子。','细竹杆'],
 tide:['街坊 · 老相册','相片一角露着半截辫子。那年我踮着脚看戏，直到散场，才知道有人一直举着我。','水纹片']
};
const riddles={
 thread:{choices:['青','白','朱','黄'],solution:[2,1,0]},
 cloud:{choices:['月','云','塔','舟'],solution:[0,2,3]},
 shaft:{choices:['东','南','西','北'],solution:[2,3,0]},
 tide:{choices:['鼓','锣','板'],solution:[0,2,2,1]},
 waveRig:{choices:['thread','tide','shaft','cloud'],solution:[2,1,3,0]}
};
function percussion(i){audio.hit(i)}
function laneGame(id){
 const rig=id==='waveRig',p=riddles[id];
 if(rig&&!p.choices.every(k=>progress[k])){toast('我  ·  旧案上连一道刀痕都还在。');return}
 const [title,storyText,item]=rig?['工坊 · 合景','','云水景杆']:errands[id];
 if(progress[id]){framePanel(title,'<p>'+storyText+'</p><p>已收存　·　'+item+'</p>');return}
 if(!rig)audio.say(26+['thread','cloud','shaft','tide'].indexOf(id));
 window.CourtCraft({id,p,title,storyText,inspect,audio,done:()=>finish(id,rig?'我  ·  水在走，云也在走。':item+'　·　已收存')});
}
function interact(id){
 if(id==='master'){greet();return}
 if(help.open)help.close();
 if(id==='thread'||id==='shaft'){laneGame(id);return}
 if(id==='laneScript'||id==='laneVoice'){
  progress[id]=true;save();laneGame(id==='laneScript'?'cloud':'tide');return;
 }
 if(id==='assemble'&&!progress.waveRig&&(!progress.head||!progress.body||!progress.arms||progress.assembled||progress.thread&&progress.cloud&&progress.shaft&&progress.tide)){laneGame('waveRig');return}
 if(id==='scenery'&&!progress.waveRig){toast('台面上空荡荡的。');return}
 if(lane.panels[id]){
  const [title,a,b]=lane.panels[id];
  progress[id]=true;save();framePanel(title,'<p>'+a+'</p><p>'+b+'</p><p class="muted">戏中虚构手记 · 已收入戏箱</p>');return;
 }

 const flags=['eastDoor','westDoor','gateClosed','tinOpen','drawerUnlocked','drawerOpen','clothLifted','keyFound'];
 const before=flags.map(k=>progress[k]);
 const drawerLabel=id.startsWith('folio_')?active?.name:null;
 if(id==='gateDoor'&&guests.arriving){toast('街坊们还在进院。');return}
 if(living.archive(id,camera,toast)||doors.handle(id)||exploration.handle(id)){
  if(id.startsWith('folio_')){
   if(drawerLabel!==active?.name){audio.prop('drawerOpen',drawerLabel==='拉开档案抽屉');player.gestureStart('reach')}
  }else if(id.startsWith('book_'))audio.prop('paper');
  else {
   const changed=flags.find((k,i)=>before[i]!==progress[k]);
   if(changed)audio.prop(changed,changed==='gateClosed'?!progress[changed]:progress[changed]);
   else if(active?.action?.startsWith('take_'))audio.prop('paper')
  }
  for(let i=0;i<flags.length;i++)if(before[i]!==progress[flags[i]])player.gestureStart(flags[i]);
  return;
 }
 if(living.notes[id]){inspect('<article class="memo"><h2>'+living.notes[id][0]+'</h2><p>'+living.notes[id][1]+'</p></article>');return;}
 
 if(id==='watch'){if(!progress.performed){toast('等这折戏演完，就能在台下重看了。');return;}startPerformance(true);return;}
 if(id==='perform'){if(!progress.waveRig||!progress.assembled||!progress.scenery){toast('台上还没准备好。');return;}startPerformance(false);return;}
 const key=id==='assemble'?'assembled':id;
 if(progress[key]){toast(id==='assemble'?'完整影人已经送到后台。':'水纹景片已经就位。');return;}
 if(id==='scenery'){
 const tryLight=()=>window.CourtCraft({id:'light',title:'后台 · 景片试光',storyText:'',p:{choices:['水起','入幕','抬袖'],solution:[1,2,0]},inspect,audio,done:()=>finish('scenery','景片就位。')});
 if(guests.active){tryLight();return}
 if(progress.gateClosed){doors.handle('gateDoor');if(!progress.gateClosed)audio.prop('gateClosed')}
 guests.start();roll('entry',tryLight);
 }else if(id==='assemble'){
 if(!progress.head||!progress.body||!progress.arms){toast('我  ·  还凑不成一副。');return;}
 window.Jinshan.bench({inspect,finish,tap:percussion});
 }
}
function curtainDown(){window.stopCues?.();window.suspendCues=null;
 $('stage51').hidden=true;$('stage51').innerHTML='';
 $('interact').hidden=true;$('interact').style.bottom='20%';
 $('interact').onpointerdown=$('interact').onpointerup=$('interact').onpointercancel=$('interact').onlostpointercapture=null;
}
function startPerformance(replay){
 film.preload();
 if(!guests.active)guests.start(true);
 help.clear();
 player.clear();
 
 camera.position.set(0,1.65+(replay?0:platform.top),replay?-5:-7.6);yaw=replay?0:Math.PI;pitch=replay?.18:-.563;puppet.visible=true;waves.visible=false;puppet.position.x=-.35;targetX=-.35;sleeve.rotation.z=0;targetSleeve=0;
 if(!replay)audio.aside('ready');
 framePanel(replay?'幕前重看':'一折初演',(!replay?'<p>我 · '+window.CourtAside.ready.text+'</p>':'')+`<p>${replay?'自动重看，无需按键。':'看光圈收拢，亮金时按 F、A 或 D。出现「按住」就按下空格，光圈合拢时松开。也可直接点按或按住下方圆钮。偏拍只重试这一式。'}</p><p class="muted">《水漫金山寺》　·　互动改编，操演 42 秒，关键动作局部慢放，另有约 22 秒可跳过的尾声。影人造型与身段为教学创作，配合成锣鼓，无真人唱腔。</p><div class="actions"><button id="startShow" class="primary">开始${replay?'重看':'操演'}</button></div>`);
 $('startShow').onclick=()=>{
  closePanel();active=null;performanceTime=0;
  const button=$('interact');button.hidden=true;button.style.bottom='3%';
  const stage=$('stage51'),draw=window.Jinshan.run(stage);stage.hidden=false;draw(0);
  audio.hush();audio.quiet();percussion(1);
  function pose(n){
   if(n===0)targetX=0;if(n===1)targetSleeve=.88;
   if(n===9)waves.visible=true;if(n===12){targetSleeve=0;targetX=.4}
  }
  function finishShow(score){
   progress.performed=true;save();showTick=null;window.showStep=null;
   roll('ending',()=>{
   if(!replay)audio.say(25);
   window.showStep=null;showTick=null;performanceTime=-1;button.hidden=true;button.style.bottom='20%';curtainDown();
   button.onpointerdown=button.onpointerup=button.onpointercancel=button.onlostpointercapture=null;
   framePanel('灯下，影已归',(!replay?'<p>「'+window.CourtDialogue[25].text+'」</p>':'')+(score?'<p>'+score+'</p>':'')+'<p>最后一声锣落下，前排的长凳上，有个孩子踮着脚问我，水怎么就能漫过山呢？</p><p>我把他领到幕布后头。好多年前，师父也是这样，往旁边挪了半步，给我腾了个位置。</p><div class="actions"><button id="backCourt" class="primary">回到院中</button><button id="endSources">查看资料出处</button></div>');
   $('backCourt').onclick=closePanel;$('endSources').onclick=showSources;
   });
  }
  window.showStep=()=>{};
  const conduct=window.CourtCues({stage,audio,draw,replay,finish:finishShow,pose});
  showTick=dt=>{const t=conduct(dt);if(!film.active)performanceTime=t};
 };
}
function canStand(x,z){
 if(guests.active&&guests.people.some(p=>p.a.scale.x>.1&&(x-p.a.position.x)**2+(z-p.a.position.z)**2<.385**2))return false;
 if(outside(x,z))return lane.stand(x,z);const r=.23;return !doors.solid(x,z)&&!colliders.some(c=>x>c.x-c.w/2-r&&x<c.x+c.w/2+r&&z>c.z-c.d/2-r&&z<c.z+c.d/2+r);}
function canTraverse(x,z,xx,zz){return canStand(xx,zz)&&Math.abs(platform.height(xx,zz)-platform.height(x,z))<.181;}
function move(dx,dz){const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.08));for(let i=0;i<steps;i++){const x=clamp(camera.position.x+dx/steps,-49,101);if(canTraverse(camera.position.x,camera.position.z,x,camera.position.z))camera.position.x=x;const z=clamp(camera.position.z+dz/steps,-39.5,71);if(canTraverse(camera.position.x,camera.position.z,camera.position.x,z))camera.position.z=z;}}
function areaName(){const {x,z}=camera.position;if(outside(x,z))return lane.area(x,z);return z<-7?'幕后台':x>7?'影样间':x<-7?'工坊':z>9?'门厅':Math.abs(x)>5.5?'回廊':'院心';}
const direction=new THREE.Vector3();
function clearSight(x,z){if(doors.blocks(x,z))return false;
 const start=camera.position;
 for(const block of sightBlockers){
  let low=0,high=1;
  for(const [origin,delta,min,max] of [[start.x,x-start.x,block.x-block.w/2,block.x+block.w/2],[start.z,z-start.z,block.z-block.d/2,block.z+block.d/2]]){
   if(Math.abs(delta)<.00001){if(origin<min||origin>max){low=2;break;}}
   else{const a=(min-origin)/delta,b=(max-origin)/delta;low=Math.max(low,Math.min(a,b));high=Math.min(high,Math.max(a,b));}
  }
  if(low<=high&&low<.99&&high>.01)return false;
 }
 return true;
}
function targetStation(){camera.getWorldDirection(direction);if(recalling||!progress.letterRead){const m=stations.find(s=>s.id==="master"),dx=m.x-camera.position.x,dz=m.z-camera.position.z,d=Math.hypot(dx,dz);return conversation||d<m.range&&(direction.x*dx+direction.z*dz)>.57*d?m:null}const book=exploration.aim(direction);if(book)return book;let best=null,score=-Infinity;for(const s of stations){if(s.id==='master'&&progress.letterRead)continue;if(s.id.startsWith('search_'))exploration.describe(s);const dx=s.x-camera.position.x,dz=s.z-camera.position.z,dy=s.y===undefined?0:s.y-camera.position.y,dist=Math.hypot(dx,dz),aimDist=Math.hypot(dx,dy,dz);if(dist>(s.range||1.8)||!clearSight(s.x,s.z))continue;const dot=(dx*direction.x+dy*direction.y+dz*direction.z)/(aimDist||1);if(dot<(s.lookDot||.72))continue;const rank=dot-dist*.15;if(rank>score){best=s;score=rank;}}return best;}
async function lockView(){
 if(document.pointerLockElement){document.exitPointerLock();return;}
 if(!$('overlay').hidden)return;
 try{await $('world').requestPointerLock();toast('视角已锁定，移动鼠标环顾；Esc 释放。');}
 catch{toast('当前环境无法锁定视角，可继续按住鼠标拖动环顾。');}
}
$('lookButton').onclick=lockView;
$('interact').onclick=()=>{if(player.putAway())return;if(window.showStep)window.showStep();else if(active)interact(active.id);};$('mapButton').onclick=showMap;$('bagButton').onclick=showBag;$('pauseButton').onclick=pause;
$('world').addEventListener('wheel',e=>{
 if(!$('overlay').hidden||!player.holding)return;
 e.preventDefault();player.turnBy(Math.sign(e.deltaY)*.15);
},{passive:false});
$('world').addEventListener('pointerdown',e=>{if(!$('overlay').hidden)return;drag=true;lastX=e.clientX;lastY=e.clientY;$('world').setPointerCapture(e.pointerId);});$('world').addEventListener('pointermove',e=>{if(conversation)return;if(document.pointerLockElement===$('world')){yaw-=e.movementX*.0025;pitch=clamp(pitch-e.movementY*.0025,-1.45,1.1);return;}if(!drag)return;yaw-=(e.clientX-lastX)*.004;pitch=clamp(pitch-(e.clientY-lastY)*.003,-1.45,1.1);lastX=e.clientX;lastY=e.clientY;});$('world').addEventListener('pointerup',()=>drag=false);$('world').addEventListener('pointercancel',()=>drag=false);
window.addEventListener('keydown',e=>{
 if(film.active){if(e.key==='Escape'&&!e.repeat)film.end();e.preventDefault();return}
 if(conversation&&$('overlay').hidden&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.code==='KeyR'){
  e.preventDefault();if(!e.repeat)playTurn();return
 }
 if(!$('overlay').hidden&&$('mix62')){
  if(e.key==='Escape'){e.preventDefault();if(!e.repeat)$('mixBack').click()}
  return
 }
 if(e.key.toLowerCase()==='j'&&!e.repeat&&performanceTime<0){e.preventDefault();help.ask();return}
 if(e.key==='Escape'&&help.open){help.close();return}
 if(e.key==='Tab'&&!$('overlay').hidden){
  if($('overlay').classList.contains('case56')){e.preventDefault();if(!e.repeat)closePanel()}
  return
 }
if(['Tab','ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key)&&!['INPUT','TEXTAREA'].includes(e.target.tagName))e.preventDefault();if(e.key==='Escape'){if($('overlay').hidden&&player.putAway())return;if($('overlay').hidden)pause();else if(started)closePanel();return;}if(e.key.toLowerCase()==='p'&&!conversation&&started&&!e.repeat&&performanceTime<0){
 if(story.reading){closePanel();return}
 if(progress.letterRead){
  window.pauseRhythm?.();if(underPage)return;preservePanel();
  story.paper(true);return;
 }
}
if(!$('overlay').hidden)return;
if(!e.repeat&&e.key.toLowerCase()==='g'&&performanceTime<0){story.toggle();return}
keys.add(e.key.toLowerCase());if(e.repeat)return;if(e.key.toLowerCase()==='h'&&performanceTime<0)player.toggle();if(e.key.toLowerCase()==='l'&&performanceTime<0)lockView();if(e.key.toLowerCase()==='m')showMap();if(e.key==='Tab')showBag();if(e.key.toLowerCase()==='f'){if(window.showStep)window.showStep();else $('interact').click();}});window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>{$('interact').onpointercancel?.();keys.clear();paceForward=paceSide=0;drag=false;});document.addEventListener('visibilitychange',()=>{keys.clear();paceForward=paceSide=0;drag=false;});
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
let waitingFirstFrame=true;
let prevX=0,prevZ=11.5,previous=performance.now();function animate(now){const elapsed=Math.max(0,(now-previous)/1000),dt=Math.min(elapsed,.04);previous=now;requestAnimationFrame(animate);
 const filmDt=document.hidden?0:Math.min(elapsed,.12);
 if(film.active){
  doors.tick(filmDt);guests.tick(filmDt);living.tick(now,filmDt);fabricStage.tick(filmDt,true,now);
  audio.tick(0,0,0,true,false);film.tick(filmDt,now);return
 }
 const lightPuzzle=!$('overlay').hidden&&$('craft54')?.dataset.task==='light';
 if(guests.active&&($('overlay').hidden||lightPuzzle)){
  guests.tick(filmDt);
  if(lightPuzzle)doors.tick(filmDt)
 }
 if($('overlay').hidden&&started){
 advanceDialogue(filmDt);
 doors.tick(dt);if(performanceTime<0){if(!conversation)yaw+=((keys.has('arrowleft')?1:0)-(keys.has('arrowright')?1:0))*dt*1.5;if(!conversation)pitch=clamp(pitch+((keys.has('arrowup')?1:0)-(keys.has('arrowdown')?1:0))*dt,-1.45,1.1);let forward=(keys.has('w')?1:0)-(keys.has('s')?1:0),side=(keys.has('d')?1:0)-(keys.has('a')?1:0);const norm=Math.hypot(forward,side)||1;
 const easing=1-Math.exp(-dt*(forward||side?11:19));
 paceForward+=((forward<0?1.16:1.62)*forward/norm-paceForward)*easing;
 paceSide+=(.86*side/norm-paceSide)*easing;
 if(Math.hypot(paceForward,paceSide)<.006)paceForward=paceSide=0;
 const stairWalk=Math.abs(camera.position.x)>4.21&&Math.abs(camera.position.x)<6.38&&camera.position.z< -4.5&&camera.position.z> -7;
 const stepDt=conversation?0:dt*(stairWalk?.56:1);
 move((-Math.sin(yaw)*paceForward+Math.cos(yaw)*paceSide)*stepDt,(-Math.cos(yaw)*paceForward-Math.sin(yaw)*paceSide)*stepDt);
 if(player.holding){
  player.turnBy(((keys.has('e')?1:0)-(keys.has('q')?1:0))*dt*1.55);
  pitch=Math.min(pitch,.35+Math.max(0,pitch-.35)*Math.exp(-dt*6));
  active=null;$('objective').hidden=true;$('interact').hidden=false;$('interact').style.bottom='8%';
 }else{
  active=targetStation();const reading=active?.id.startsWith('book_');$('objective').hidden=true;$('interact').style.bottom=(reading||active?.id==='master')?'6%':'20%';$('interact').hidden=!active;if(!progress.letterRead)$('opening54').hidden=!!active||!!conversation;if(active)$('interact').textContent=conversation?dialogueAction():'F · '+active.name;
 }
 }else{showTick?.(dt);if(film.active)return;puppet.position.x+=(targetX-puppet.position.x)*(1-Math.exp(-dt*4));sleeve.rotation.z+=(targetSleeve-sleeve.rotation.z)*(1-Math.exp(-dt*5));waves.position.x=Math.sin(performanceTime)*.035;}}camera.position.y+=(1.65+platform.height(camera.position.x,camera.position.z)-camera.position.y)*(1-Math.exp(-dt*14));camera.rotation.set(pitch,yaw,0);for(const s of stations){s.marker.rotation.y=now*.0007;s.marker.position.y=1.14+Math.sin(now*.002+s.x)*.025;const key=s.id==='assemble'?'assembled':s.id;s.marker.visible=false;}backPuppet.position.copy(puppet.position);backPuppet.position.z=-7.025;backPuppet.visible=puppet.visible;backPuppet.getObjectByName('right-arm').rotation.z=sleeve.rotation.z;updateRods();backWaves.position.copy(waves.position);backWaves.position.z=-7.03;backWaves.visible=waves.visible;living.tick(now,dt);fabricStage.tick(dt,performanceTime>=0||progress.performed,now);exploration.sync(dt);updateLighting(now);
 $('crosshair').hidden=player.holding||performanceTime>=0;
 const paused=!$('overlay').hidden;help.tick(now);
 const p=camera.position;
 if(started)walkThought(now,p.x,p.z,p.x-prevX,p.z-prevZ);
 audio.tick(Math.hypot(p.x-prevX,p.z-prevZ),p.x,p.z,performanceTime>=0,paused);prevX=p.x;prevZ=p.z;
 if(mentor.visible){
  master.tick(now,paused?0:dt);
  if(conversation){
   const a=Math.atan2(p.x-mentor.position.x,p.z-mentor.position.z);
   yaw+=Math.atan2(Math.sin(a-yaw),Math.cos(a-yaw))*(1-Math.exp(-5*dt));
   pitch+=(-.137-pitch)*(1-Math.exp(-6*dt));
  }
 }
 player.tick(paused?0:dt,started,performanceTime>=0&&camera.position.z< -7,paused);
 // Keep the collision origin and interaction rays independent of head motion.
 const view=player.view, fov=58+view.wide;
 if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix();}
 const {x,y,z}=camera.position;
 camera.position.set(x+view.sway*Math.cos(yaw),y+view.bob,z-view.sway*Math.sin(yaw));
 story.tick(now,!conversation&&started&&!paused&&performanceTime<0&&!player.holding,yaw);if(performanceTime<0){lane.tick(now);renderer.render(scene,camera);if(waitingFirstFrame&&!renderer.getContext().isContextLost()){waitingFirstFrame=false;CourtBoot.render()}}
 camera.position.set(x,y,z);}
function advanceDialogue(dt){
 if(conversation>0&&conversation<6&&turn?.done&&turn.buffer&&!turn.failed&&!turn.cancelled&&!document.hidden&&audio.mixer.state.master&&audio.mixer.state.voice){
  // Use the playback clock so a slow frame does not add another full pause.
  if(turn.replyDue())greet()
 }
}
updateHUD();introduction();requestAnimationFrame(animate);
// Optional local review views use the same navigation and renderer as normal play.
if(typeof location!=='undefined'){const view=new URLSearchParams(location.search).get('view');if(['entry','head','rest','gate','perform','assemble','shelf','manuals','drawer','bundle','courtgate','courtgateleft','courtgateright','screen','screenback','cloth','cleaning','pegs','leaves','backstore','rodstore','seat','teatable','storagecase','backcloth','stairs','eastdoor','westdoor'].includes(view)){travel(view);pitch=['backstore','rodstore','seat','teatable','assemble','storagecase','backcloth','stairs'].includes(view)?-.55:view==='cleaning'?-.5:view==='pegs'?-.05:view==='leaves'?-.65:view==='perform'?-.45:view==='screen'?-.08:view==='bundle'?-.65:view==='shelf'||view==='manuals'?-.21:view==='drawer'?-.5:view==='head'?-.3:view==='rest'?-.18:-.04;}}
})();
