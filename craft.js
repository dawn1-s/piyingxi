'use strict';
// Millimetre-scale props on a single, obliquely viewed work surface.
window.CourtCraft=function({id,p,title,storyText,inspect,audio,done}){
 const T=THREE,$=s=>document.getElementById(s),N=p.solution.length;
 const help={
  thread:'从线轴拉出蜡线，穿过空铜眼。也可点选线轴和铜眼。',
  cloud:'拿起印章，在空白印位落印。拖动或依次点选。',
  shaft:'拖转指针，放手定位。按下镜心记位。',
  tide:'敲击乐器或按 1、2、3，在四拍内奏出一小节。',
  waveRig:'拿起散件，放到案心。拖动或依次点选。',
  light:'按住杆柄推至上端，试演一个身段。'
 };
 const names=id==='waveRig'?['蜡线','水纹片','细竹杆','云头片']:p.choices;
 inspect('<article class="desk54"><h2>'+title+'</h2><p class="memory">'+storyText+'</p><canvas id="craft54" aria-label="'+title+'" tabindex="0"></canvas><p>'+help[id]+'　·　P 读诗</p><output id="echo" aria-live="polite"></output><div class="actions"><button id="undoPick">退一手</button><button id="clearPick">复位</button><button id="tryPick">验合</button></div></article>');
 $('overlay').classList.add('craft54');
 const canvas=$('craft54'),scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,2.5,-2.5,.01,50);
 camera.position.set(0,-6.6,14);camera.lookAt(0,0,0);camera.updateMatrixWorld();
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
 renderer.setSize(1440,720,false);renderer.outputColorSpace=T.SRGBColorSpace;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 scene.add(new T.HemisphereLight(0xfff0db,0xb49e8f,1.63));
 const sun=new T.DirectionalLight(0xffecc7,2.05);sun.position.set(-4,3,10);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-5,right:5,top:4,bottom:-4});sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0002;sun.shadow.normalBias=.014;scene.add(sun);
 canvas.dataset.task=id;
 const root=new T.Group();scene.add(root);
 const bronze='#c68039',gold='#f6cb77',jade='#186060',red='#a72f20',dark='#391f18',paper='#efd39a';
 const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,0,1),0),v=new T.Vector3(),mouse=new T.Vector2();
 let mats=new Map(),seq=[],slots=[],selected=-1,down=null,angle=-Math.PI/4,dial,beat=0,tempo=630,badTime=false,anim=0,disposed=false,complete=false;
 let items=[],holes=[],marks=[],tickMarks=[],pulses=[],gauge,handStart=0;
 function tex(draw,w=512,h=512){
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;return m
 }
 const wood=tex((g,w,h)=>{
  g.fillStyle='#713f29';g.fillRect(0,0,w,h);
  for(let i=0;i<620;i++){const y=i/620*h;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(170,y+12*Math.sin(i*.04),300,y-9*Math.sin(i*.07),w,y+3);g.strokeStyle=i%2?'#290d0547':'#efaf6021';g.lineWidth=i%11?1:2;g.stroke()}
 });
 function mesh(geo,c,x,y,z,parent=root){
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({...(typeof c==='string'?{color:c}:{map:c}),roughness:c===bronze||c===gold?.29:.68,metalness:c===bronze||c===gold?.52:.035}));
  const o=new T.Mesh(geo,mats.get(c));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o
 }
 const block=(x,y,z,w,h,d,c,a)=>mesh(new T.BoxGeometry(w,h,d),c,x,y,z,a);
 function disk(x,y,z,r,h,c,a,r2=r){const o=mesh(new T.CylinderGeometry(r,r2,h,56),c,x,y,z,a);o.rotation.x=Math.PI/2;return o}
 const ring=(x,y,z,r,s,c,a)=>mesh(new T.TorusGeometry(r,s,9,60),c,x,y,z,a);
 function group(x,y,z,parent=root){const o=new T.Group();o.position.set(x,y,z);parent.add(o);return o}
 function mark(x,y,z,text,w=.55,c=paper,a=root,seal=false){
  const texture=tex(g=>{
   g.fillStyle=c;g.font='bold 138px KaiTi,serif';g.textAlign='center';g.textBaseline='middle';
   g.fillText(text,100,111);if(seal){g.lineWidth=11;g.strokeRect(12,12,176,176)}
  },200,200);
  const m=new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false});
  const o=new T.Mesh(new T.PlaneGeometry(w,w),m);o.position.set(x,y,z);a.add(o);return o
 }
 function tube(points,r,c,a=root){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),32,r,8,false),c,0,0,0,a)}
 function hit(o,kind,i){o.userData.craft={kind,i};return o}
 function free(obj){
  obj.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material&&!mats.has(o.material.map)&&o.material.isMeshBasicMaterial){o.material.map?.dispose();o.material.dispose()}});
  obj.removeFromParent()
 }
 function border(){
  block(0,0,-.18,9.2,4.78,.28,wood);block(0,0,-.35,9.07,4.65,.1,dark);
  for(const s of [-1,1]){
   block(0,2.32*s,.01,9.22,.17,.16,dark);block(0,2.19*s,0,8.94,.021,.09,gold);
   block(s*4.52,0,.01,.17,4.58,.16,dark);block(s*4.38,0,0,.023,4.38,.09,gold);
   for(const t of [-1,1]){block(s*4.32,t*2.1,.071,.52,.22,.06,bronze);disk(s*4.32,t*2.1,.12,.054,.045,dark)}
  }
 }
 border();
 function target(x,y,i){
  const a=hit(group(x,y,0),'slot',i);holes.push(a);
  if(id==='thread'){
   disk(0,0,.085,.355,.17,bronze,a);ring(0,0,.18,.29,.03,gold,a);disk(0,0,.178,.212,.049,dark,a);ring(0,0,.19,.21,.026,bronze,a)
  }else{
   block(0,0,.14,1.29,1.36,.018,'#d0ac75',a);block(0,0,.153,1.21,1.28,.012,'#f7dfad',a)
  }
 }
 const hue=['#287369','#f4e3bb','#bb2417','#e2a232'];
 function spool(a,i){
  disk(0,0,.42,.45,.61,hue[i],a);
  for(let j=0;j<15;j++)ring(0,0,.15+j*.039,.449,.021,hue[i],a).rotation.x=.042*Math.sin(j);
  for(const z of [.085,.782]){disk(0,0,z,.535,.092,wood,a);ring(0,0,z+.039,.5,.023,bronze,a)}
  disk(0,0,.844,.41,.054,hue[i],a);disk(0,0,.879,.098,.042,dark,a);ring(0,0,.901,.108,.024,gold,a);
  
 }
 function piece(a,i){
  if(i===0){for(let j=0;j<5;j++)ring(0,0,.1+j*.049,.35+j*.012,.03,red,a);tube([[.3,.1,.12],[.6,-.13,.15],[.7,.03,.11]],.032,red,a)}
  if(i===2){block(0,0,.1,1.68,.14,.15,'#d3994f',a);for(let j=-2;j<=2;j++)block(j*.36,0,.1,.038,.16,.17,'#98662b',a)}
  if(i===1||i===3){
   const s=new T.Shape();s.moveTo(-.83,-.27);s.lineTo(-.83,0);
   for(let j=0;j<3;j++){let u=-.83+j*.55;s.bezierCurveTo(u+.33,.04,u+.17,i===1?.55:.72,u+.55,0)}
   s.lineTo(.82,-.27);s.closePath();
   mesh(new T.ExtrudeGeometry(s,{depth:.055,bevelThickness:.016,bevelSize:.012,bevelSegments:2}),i===1?jade:bronze,0,0,.08,a);
   for(let j=-1;j<=1;j++)tube([[j*.55-.21,-.15,.16],[j*.55+.08,.1,.16],[j*.55+.22,-.09,.16]],.018,gold,a)
  }
 }
 let lightFigure;
 if(id==='thread'||id==='cloud'||id==='waveRig'){
  for(let i=0;i<4;i++){
   const x=(i-1.5)*2.01,a=hit(group(x,1.02,0),'item',i);items.push(a);
   if(id==='thread'){spool(a,i);mark(x,.09,.04,names[i],.43)}
   if(id==='cloud'){
    block(0,0,.19,.94,.94,.38,i%2?'#805346':'#365653',a);
    block(0,0,.405,.97,.97,.07,bronze,a);block(0,0,.47,.91,.91,.07,red,a);
    mark(0,0,.512,names[i],.79,paper,a,true)
   }
   if(id==='waveRig'){
    const pickZone=new T.Mesh(new T.BoxGeometry(1.79,1.11,.51),new T.MeshBasicMaterial({visible:false}));pickZone.position.z=.22;a.add(pickZone);
    piece(a,i);mark(x,-.02,.033,names[i][0],.43)}
  }
  if(id==='cloud'){
   block(0,-1.07,.016,7.59,1.79,.095,'#223039');block(0,-1.04,.09,7.41,1.68,.055,paper);
   for(let j=0;j<5;j++)block(-3.51,-1.72+j*.34,.122,.14,.049,.019,dark);
   for(let i=0;i<3;i++)target(-2.15+i*2.15,-1.03,i);
  }else if(id==='thread'){for(let i=0;i<3;i++)target((i-1)*2.46,-1.29,i)}
  else{
   const a=hit(group(0,-1.16,0),'slot',0);holes.push(a);
   block(0,0,.025,6.56,1.64,.07,'#513527',a);
   block(0,0,.067,6.4,1.48,.04,'#976443',a)
  }
 }
 if(id==='shaft'){
  disk(0,0,.09,2.12,.18,bronze);disk(0,0,.213,1.97,.105,'#365952');ring(0,0,.31,1.94,.047,gold);
  for(let i=0;i<48;i++){
   const f=i*Math.PI/24;block(Math.cos(f)*1.79,Math.sin(f)*1.79,.29,i%3?.095:.21,.025,.045,gold).rotation.z=f;
   if(i%12===0)mark(Math.cos(f)*1.42,Math.sin(f)*1.42,.33,names[(4-i/12)%4],.57,gold)
  }
  for(let j=0;j<4;j++)ring(0,0,.308,.5+j*.18,.014,bronze);
  dial=hit(group(0,0,.416),'dial',0);
  block(.24,0,0,2.04,.12,.12,gold,dial);
  const o=mesh(new T.ConeGeometry(.26,.58,4),red,1.29,0,0,dial);o.rotation.z=-Math.PI/2;
  hit(disk(0,0,.61,.39,.24,bronze),'hub',0);hit(disk(0,0,.75,.28,.06,red),'hub',0);mark(0,0,.8,'定',.42);
  for(let j=0;j<3;j++){disk(3.15,.93-j*.93,.04,.365,.096,dark);ring(3.15,.93-j*.93,.1,.34,.026,gold)}
 }
 if(id==='tide'){
  const x0=[-2.85,0,2.85];
  for(let i=0;i<3;i++){
   const a=hit(group(x0[i],.19,0),'item',i);items.push(a);
   if(i===0){
    disk(0,0,.4,1.14,.75,red,a);disk(0,0,.805,1.08,.09,paper,a);ring(0,0,.84,1.05,.048,dark,a);
    for(let j=0;j<22;j++)disk(.965*Math.cos(j*.286),.965*Math.sin(j*.286),.866,.048,.06,bronze,a)
   }else if(i===1){
    disk(0,0,.16,1.12,.28,bronze,a,1.23);
    for(let j=0;j<9;j++)ring(0,0,.307,.51+j*.074,.012,gold,a);
    disk(0,0,.39,.37,.21,gold,a,.49);disk(0,0,.52,.29,.08,bronze,a)
   }else{
    for(let j=0;j<3;j++){
     const o=group((j-1)*.44,0,.16+j*.09,a);o.rotation.z=(1-j)*.23;
     block(0,0,0,.37,1.91,.21,wood,o);for(let k of [-1,1])block(0,.69*k,.105,.384,.12,.04,bronze,o)
    }tube([[-.32,.71,.3],[0,.61,.45],[.32,.69,.47]],.06,red,a)
   }
   mark(x0[i],-1.34,.08,(i+1)+' '+names[i],.62)
  }
  for(let i=0;i<4;i++)tickMarks.push(disk((i-1.5)*.66,1.91,.06,.088,.12,gold));
  gauge=block(0,1.7,.046,.07,.14,.055,paper);gauge.visible=false
 }
 if(id==='light'){
  block(0,.81,.016,6.9,2.31,.09,paper);
  for(const x of [-3.45,3.45])block(x,.8,.135,.13,2.48,.22,dark);
  lightFigure=group(-.63,.83,.143);lightFigure.visible=false;
  const img=new Image(),map=new T.Texture(img);map.colorSpace=T.SRGBColorSpace;
  img.onload=()=>{if(!disposed){map.needsUpdate=true;render()}};
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(window.Jinshan.screenCutout().replace('<svg ','<svg width="620" height="752" '));
  const o=new T.Mesh(new T.PlaneGeometry(1.71,2.08),new T.MeshBasicMaterial({map,transparent:true}));lightFigure.add(o);
  for(let i=0;i<3;i++){
   const x=(i-1)*2.41;
   block(x,-1.29,.02,.13,1.37,.08,dark);block(x,-1.29,.073,.036,1.3,.04,gold);
   const a=hit(group(x,-1.87,.23),'item',i);items.push(a);disk(0,0,0,.24,.23,bronze,a);ring(0,0,.134,.19,.033,gold,a);
   mark(x-.64,-1.18,.115,names[i][0],.48);mark(x-.64,-1.7,.115,names[i][1],.48)
  }
 }
 function render(){if(!disposed)renderer.render(scene,camera)}
 function update(){
  marks.forEach(free);marks=[];
  const overlay=group(0,0,0);marks.push(overlay);
  if(dial)dial.rotation.z=angle;
  items.forEach((o,i)=>{
   o.position.z=i===selected?.19:0;
   if(id==='waveRig')o.visible=!seq.includes(i);
   if(id==='light')o.position.y=seq.includes(i)?-.68:-1.87;
  });
  if(lightFigure)lightFigure.visible=seq.includes(1);
  seq.forEach((i,j)=>{
   if(id==='thread'){
    const x=items[i].position.x,u=holes[slots[j]].position.x;
    tube([[x,1.01,.99],[x+.18,.49,.8],[(x+u)*.5,-.12,.42],[u,-1.29,.22]],.047,hue[i],overlay)
   }
   if(id==='cloud')mark(holes[slots[j]].position.x,-1.03,.18,names[i],1.16,red,overlay,true);
   if(id==='shaft')mark(3.15,.93-j*.93,.14,names[i],.47,gold,overlay);
   if(id==='waveRig'){
    const a=group(0,-1.13+(i===3?.32:i===1?-.21:0),.08+j*.12,overlay);
    a.scale.set(i===0?.75:i===3?1.9:2.99,.89,1);piece(a,i)
   }
   if(id==='light'&&i===0)for(let k=0;k<4;k++){const a=group((k-1.5)*1.63,-.001,.24,overlay);piece(a,1)}
   if(id==='light'&&i===2){tube([[.06,1.05,.21],[.88,1.31,.21],[1.33,.64,.21],[1.92,.83,.21]],.093,'#fffced',overlay)}
  });
  $('echo').textContent=seq.map(i=>names[i]).join('　·　')+(selected>=0?'　〔'+names[selected]+'〕':'');
  $('tryPick').disabled=seq.length!==N;$('undoPick').disabled=!seq.length;
  render()
 }
 function put(i,j=0){
  if(seq.length>=N||i<0||complete)return;
  if(['thread','cloud'].includes(id)&&slots.includes(j))return;
  if(['waveRig','light'].includes(id)&&seq.includes(i))return;
  if(id==='tide'){
   const t=performance.now();
   if(seq.length===0){beat=t;badTime=false}
   else if(Math.abs(t-beat-seq.length*tempo)>260)badTime=true;
   audio.hit(i);items[i].scale.setScalar(.89);pulses[i]=t;request()
  }else audio.hit(id==='thread'?3:2);
  seq.push(i);slots.push(j);selected=-1;update()
 }
 function animate(t){
  anim=0;if(disposed)return;
  let active=false;
  if(gauge&&canvas.isConnected){
   gauge.visible=!!seq.length&&seq.length<N;
   if(gauge.visible){
    const f=(t-beat)/tempo;
    gauge.position.x=(Math.min(3,f)-1.5)*.66;
    tickMarks.forEach((o,j)=>o.scale.setScalar(1+Math.max(0,1-Math.abs(f-j)*3)));
    if(f>seq.length+.43){badTime=true;$('echo').textContent='这一拍过去了。重新起拍。';seq=[];slots=[];gauge.visible=false;$('tryPick').disabled=true}
    active=true
   }
   pulses.forEach((p,i)=>{const v=Math.min(1,(t-p)/230);items[i].scale.setScalar(1-.11*(1-v)**2);if(v<1)active=true})
  }
  render();if(active)request()
 }
 function request(){if(!anim)anim=requestAnimationFrame(animate)}
 function point(e){
  const r=canvas.getBoundingClientRect();mouse.set(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height);
  ray.setFromCamera(mouse,camera);ray.ray.intersectPlane(plane,v);
  for(const h of ray.intersectObject(root,true)){
   let n=h.object;
   while(n&&!n.userData.craft)n=n.parent;
   if(n&&n.visible&&!marks.includes(n.parent))return n.userData.craft
  }
 }
 const direction=()=>((Math.round(-angle/(Math.PI/2))%4)+4)%4;
 function setAngle(){angle=Math.atan2(v.y+.22,v.x);dial.rotation.z=angle;render()}
 canvas.onpointerdown=e=>{
  if(complete)return;
  const h=point(e);canvas.setPointerCapture(e.pointerId);
  if(id==='shaft'){
   if(h?.kind==='hub'){put(direction());return}
   if(Math.hypot(v.x,v.y+.2)<2.4){down='turn';setAngle()}return
  }
  if(h?.kind==='slot'&&selected>=0){put(selected,h.i);return}
  if(h?.kind!=='item')return;
  if(id==='tide'){put(h.i);return}
  if(id==='light'&&seq.includes(h.i))return;
  down=h.i;selected=h.i;handStart=v.y;update()
 };
 canvas.onpointermove=e=>{
  if(down===null)return;
  point(e);
  if(down==='turn'){setAngle();return}
  if(id==='light'){items[down].position.y=Math.max(-1.87,Math.min(-.68,-1.87+v.y-handStart));render();return}
  update();
  const x=items[down].position.x;
  if(id==='thread')tube([[x,1.01,.98],[x,.46,.75],[v.x,v.y,.26]],.043,hue[down],marks[0]);
  else{
   const o=items[down].clone();o.position.set(v.x,v.y,.34);
   o.traverse(n=>{if(n.geometry)n.geometry=n.geometry.clone();if(n.material?.isMeshBasicMaterial){n.material=n.material.clone();if(n.material.map)n.material.map=n.material.map.clone()}});
   marks[0].add(o)
  }
  render()
 };
 canvas.onpointerup=e=>{
  if(down===null)return;
  const i=down;down=null;
  if(i==='turn'){angle=-direction()*Math.PI/2;audio.hit(2);update();return}
  if(id==='light'){if(items[i].position.y>-.92)put(i);else{selected=-1;update()}return}
  point(e);const j=holes.findIndex(o=>Math.abs(o.position.x-v.x)<(id==='waveRig'?3.36:id==='cloud'?.79:.59)&&Math.abs(o.position.y-v.y)<.9);
  if(j>=0)put(i,j);update()
 };
 canvas.onpointercancel=()=>{down=null;selected=-1;update()};
 function reset(){if(gauge)gauge.visible=false;seq=[];slots=[];selected=-1;angle=-Math.PI/4;badTime=false;beat=0;down=null;tickMarks.forEach(o=>o.scale.setScalar(1));update()}
 $('undoPick').onclick=()=>{if(id==='tide')return reset();seq.pop();slots.pop();selected=-1;update()};
 $('clearPick').onclick=reset;
 $('tryPick').onclick=()=>{
  if(complete)return;
  const answer=holes.length===3?[0,1,2].map(j=>seq[slots.indexOf(j)]):seq;
  if(answer.join()!==p.solution.join()||badTime){$('echo').textContent=badTime?'节拍没有合上。':'还没合上。';audio.hit(0);return}
  complete=true;audio.hit(1);done()
 };
 function keyboard(e){
  if(disposed||e.repeat||e.ctrlKey||e.metaKey)return;
  if(!canvas.isConnected)return;
  
  const i=Number(e.key)-1;
  if(id==='tide'&&i>=0&&i<3){e.preventDefault();put(i)}
  if(dial&&['ArrowLeft','ArrowRight'].includes(e.key)){angle+=e.key==='ArrowLeft'?Math.PI/2:-Math.PI/2;angle=-direction()*Math.PI/2;update()}
  if(dial&&e.key===' '){e.preventDefault();put(direction())}
 }
 window.addEventListener('keydown',keyboard);window.pauseRhythm=()=>{if(id==='tide'&&seq.length<N)reset()};
 window.clearCraft=()=>{
  disposed=true;window.pauseRhythm=null;window.removeEventListener('keydown',keyboard);cancelAnimationFrame(anim);
  free(root);for(const [m,o] of mats){m.dispose?.();o.dispose()}sun.shadow.dispose();renderer.dispose();renderer.forceContextLoss();window.clearCraft=null
 };
 update();canvas.focus({preventScroll:true})
};
