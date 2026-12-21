'use strict';
// A yaw-relative body anchored to the floor. Looking up and down changes
// only the view direction. Hands, cloth and carried objects stay in 3D.
window.buildApprentice=function({scene,camera,platform,master,backPuppet,streetFloor}){
 const T=THREE,V=(...v)=>new T.Vector3(...v),pi=Math.PI,mix=T.MathUtils.lerp,clip=T.MathUtils.clamp,smooth=T.MathUtils.smoothstep;
 const root=new T.Group();root.name='apprentice';root.userData.dynamic=true;scene.add(root);root.visible=false;
 const cotton=master?.actor.getObjectByName('jacket-front').material.map;
 const grain=master?.actor.getObjectByName('portrait').material.map;
 function cloth(hex,gain=1){
  const m=new T.MeshStandardMaterial({color:hex,map:cotton,bumpMap:cotton,bumpScale:.00046,side:T.DoubleSide,roughness:.88});
  if(!cotton){
    m.color.set(({'#b6af82':'#484739','#9c966d':'#403f32','#968e67':'#444236','#76747b':'#1c1d20','#504e50':'#222124','#56555b':'#141416'})[hex]||'#242328');
    m.onBeforeCompile=shader=>{
     shader.vertexShader='varying vec2 loom;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nloom=uv;');
     shader.fragmentShader='varying vec2 loom;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     vec2 p=loom*vec2(225.,243.);
     float fleck=fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.545);
     diffuseColor.rgb*=.922+.14*fleck+.042*cos(loom.x*140.+sin(loom.y*18.));`);
    };
  }
  if(cotton){
   m.color.multiplyScalar(gain*1.32);
   m.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
     vec3 raw=texture2D(map,vMapUv).rgb;
     float y=dot(raw,vec3(.26,.62,.12));
     diffuseColor.rgb*=mix(vec3(y),raw,.38)*.88+vec3(.029);
    `);
   };
  }
  return m;
 }
 const body=window.makeApprenticeBody({root,cloth});
 const blue=cloth('#b6af82',2.73),binding=cloth('#968e67',2.57);
 const mat=(color,roughness=.83)=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide});
 
 function mesh(parent,name,g,m){
  const o=new T.Mesh(g,m);o.name=name;o.receiveShadow=true;parent.add(o);return o;
 }
 function surface(parent,name,m,n,h,fn,dynamic=false){
  const uv=[],pos=[],index=[];
  for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
   const u=i/n,v=j/h,p=fn(u,v),k=j*(n+1)+i;
   uv.push(u,v);pos.push(p.x,p.y,p.z);
   if(i&&j)index.push(k-n-2,k-n-1,k,k-n-2,k,k-1);
  }
  const geo=new T.BufferGeometry();geo.setIndex(index);geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
  const o=mesh(parent,name,geo,m);
  if(dynamic){geo.attributes.position.setUsage(T.DynamicDrawUsage);o.frustumCulled=false;}
  return o;
 }
 const up=V(0,1,0),right=V(1,0,0),front=V(0,0,-1);
 function makeArm(s){
  const {hand,pose,solve}=window.makeApprenticeHand(root,s,grain);
  const wrist=new T.Group();root.add(wrist);wrist.name='rolled-wrist';
  const sleeve=surface(root,'apprentice-sleeve',blue,40,44,(u,v)=>V(u,v,0),true);
  const clothPos=sleeve.geometry.attributes.position;
  sleeve.geometry.clearGroups();
  sleeve.geometry.addGroup(0,26*240,0);
  sleeve.geometry.addGroup(26*240,4*240,1);
  sleeve.geometry.addGroup(30*240,14*240,2);
  const skin=hand.getObjectByName('apprentice-finger').material;
  const tones=[];
  for(let j=0;j<=44;j++)for(let i=0;i<=40;i++){
   const tint=new T.Color(master?'#d49774':'#dca88e').multiplyScalar(.94+.038*Math.sin(i*.47+j*.19));
   tones.push(tint.r,tint.g,tint.b);
   if(j>=30)sleeve.geometry.attributes.uv.setXY(j*41+i,.26+.085*i/40,.33+.116*(44-j)/14);
  }
  sleeve.geometry.setAttribute('color',new T.Float32BufferAttribute(tones,3));
  sleeve.material=[blue,binding,skin];
  const strips=Array.from({length:45},(_,j)=>{
   const t=j/44;
   return Array.from({length:41},(_,i)=>{
    const a=2*pi*i/40,b=Math.sin(a),c=Math.cos(a);
    const p=t+.039*c+.025*Math.sin(2*a+t*5+s);
    const wrinkles=.0042*Math.sin(64*p+.42*s)*Math.exp(-(((p-.52)/.112)**2))
      +.0027*Math.sin(61*p+2*c)*Math.exp(-(((t-.837)/.154)**2))+.0022*Math.cos(6*a+5*t)+.0014*Math.cos(11*a-4*t);
    const radius=.062-.024*t+.004*Math.sin(t*pi)+wrinkles+.0047*Math.cos(p*83+2*s*b)*Math.exp(-(((t-.5)/.14)**2));
    if(j<=30){
     const roll=[.054,.056,.052,.051,.05,.036];
     const r=(j>=25?roll[j-25]+.27*wrinkles:radius);
     const cap=Math.sqrt(1-Math.pow(Math.max(0,1-j/6),2));return [r*b*cap,.94*r*c*cap];
    }
    const f=(j-30)/14;
    const r=.032-.008*f+.003*Math.sin(1.47*pi*f)+.0011*Math.cos(3*a+f)+.0016*Math.cos(a*2)*f;
    return [r*b,r*(.91-.1*f)*c];
   });
  });
  const cuff=hand.getObjectByName('apprentice-palm').geometry.attributes.position;
  const seam=V();
  const elbow=V(),aX=V(),aY=V(),N=V(),origin=V(),end=V(),P=V(),axis=V();
  function place(pos,rx,ry,rz,curl,grip){
   hand.position.copy(pos);hand.rotation.set(rx,ry,rz,'YXZ');
   if(grip&&s<0){
    // Keep the grip fixed as the knuckle line turns across the moving shaft.
    const socket=V(0,-.025,-.086);
    const fixed=socket.clone().applyQuaternion(hand.quaternion).add(pos);
    const tip=rodPoint(2).localToWorld(shaftEnds[2].clone());
    tip.z=backPuppet.position.z-.008*backPuppet.scale.z;
    const ray=root.worldToLocal(tip).sub(fixed).normalize().applyQuaternion(hand.quaternion.clone().invert());
    const cross=V(.82,-.115,-.56).normalize();
    hand.quaternion.multiply(new T.Quaternion().setFromUnitVectors(cross,ray));
    pos.copy(fixed).sub(socket.applyQuaternion(hand.quaternion));
    hand.position.copy(pos);
   }
   const shift=state.sway;
   origin.set(s*.158+shift,1.408+state.rise-.18*s*shift,.113+.136*state.neck-.56*state.lean+.019*s*state.arm+.093*s*state.twist);
   const d=origin.distanceTo(pos),raise=smooth(pos.y,.87,1.34);
   elbow.lerpVectors(origin,pos,.535);
   elbow.y-=.015+.169*raise;elbow.x+=s*(.016+.065*raise);elbow.z+=.052-.047*raise-.035*smooth(d,.55,.8)
    +.048*s*(state.arm-state.lag)*(1-raise);
   axis.subVectors(pos,elbow).normalize();
   wrist.position.copy(pos);wrist.quaternion.setFromUnitVectors(front,axis);
   pose(curl,grip,wrist,grip||s<0?'':offerWeight>0?gesture:'reach',s>0&&!grip?Math.max(offerWeight,reachWeight):0,grip?0:s*(state.lag-state.arm));
   end.copy(pos).addScaledVector(axis,-.035);
   // Quadratic around the elbow, straight into the folded wrist.
   const control1=elbow.clone().lerp(origin,.24),control2=elbow.clone().lerp(end,.31);
   for(let j=0;j<=44;j++){
    const v=j/44;
    if(v<.39){P.lerpVectors(origin,control1,v/.39);N.subVectors(elbow,origin);}
    else if(v>.71){P.lerpVectors(control2,end,(v-.71)/.29);N.copy(axis);}
    else{
     const u=(v-.39)/.32;
     P.copy(control1).multiplyScalar((1-u)**2).addScaledVector(elbow,2*u*(1-u)).addScaledVector(control2,u*u);
     N.subVectors(elbow,control1).multiplyScalar(1-u).addScaledVector(axis,u*control2.distanceTo(elbow));
    }
    N.normalize();aY.crossVectors(right,N).normalize();aX.crossVectors(N,aY).normalize();
    const ring=strips[j];
    for(let i=0;i<=40;i++){
     const [x,y]=ring[i];
     const point=seam.copy(P).addScaledVector(aX,x).addScaledVector(aY,y);
     if(j>38){
      // Match the palm's first ring to the end of the exposed forearm.
      const centre=V().fromBufferAttribute(cuff,53).add(V().fromBufferAttribute(cuff,79)).multiplyScalar(.5);
      const axisX=V().fromBufferAttribute(cuff,66).sub(centre).normalize().applyQuaternion(hand.quaternion);
      const axisY=V().fromBufferAttribute(cuff,53).sub(centre).normalize().applyQuaternion(hand.quaternion);
      const phase=Math.atan2(aY.dot(axisX),aY.dot(axisY))+s*i*2*pi/40;
      const index=((phase/(2*pi)%1)+1)%1*52,lo=Math.floor(index);
      const q=V().fromBufferAttribute(cuff,lo+53).lerp(V().fromBufferAttribute(cuff,lo+54),index-lo);
      point.lerp(q.applyQuaternion(hand.quaternion).add(pos),smooth(j,38,44));
     }
     clothPos.setXYZ(j*41+i,point.x,point.y,point.z);
    }
   }
   clothPos.needsUpdate=true;sleeve.geometry.computeVertexNormals();
  }
  return {hand,place,s,solve};
 }
 let offerWeight=0,reachWeight=0;
 const arms=[makeArm(-1),makeArm(1)];
 const palm=arms[1].hand,objects={};
 for(const [kind,w,h,x,z]of [['head',.077,.124,-.006,-.126],['body',.158,.196,-.013,-.168],['arms',.076,.156,-.031,-.15],['pair',.076,.156,.015,-.15]]){
  const map=window.CourtyardDetails.maps[kind==='arms'?'left':kind==='pair'?'right':kind];
  const m=new T.MeshStandardMaterial({map,color:'#fff4dd',alphaTest:.34,side:T.DoubleSide,roughness:.71});
  const o=mesh(palm,'in-hand-'+kind,new T.PlaneGeometry(w,h),m);
  // Tip the far edge up and keep the lower edge against the fingertips.
  // Flipping the horizontal axis compensates for the open palm's roll.
  o.position.set(x,-.016-.092*h,z+.009);o.rotation.set(-pi/2-.184,kind==='pair'?.052:-.029,0);
  window.CourtyardDetails.finishLeather?.(o);o.scale.x=-1;o.visible=false;objects[kind]=o;
 }
 const brass=new T.MeshStandardMaterial({color:'#aa763c',metalness:.46,roughness:.41});
 const key=new T.Group();key.name='in-hand-key';key.position.set(-.04,-.059,-.117);key.rotation.set(-.91,.62,.08);key.scale.setScalar(.81);
 mesh(key,'bow',new T.TorusGeometry(.019,.0046,9,30),brass).rotation.x=pi/2;
 for(const [w,d,x,z]of [[.009,.062,0,-.047],[.023,.009,.008,-.076],[.015,.007,.005,-.063]]){
  mesh(key,'bit',new T.BoxGeometry(w,.007,d),brass).position.set(x,0,z);
 }
 palm.add(key);objects.keyFound=key;key.visible=false;
 const rods=['body','left-arm','right-arm'].map(name=>backPuppet.getObjectByName('rod-'+name));
 const jointed=!!backPuppet.getObjectByName('right-elbow');
 const rodPoint=i=>i===0?backPuppet:backPuppet.getObjectByName((i===1?'left-':'right-')+(jointed?'elbow':'arm'));
 const shaftEnds=jointed?[V(0,.95,.035),V(0,-.305,.035),V(0,-.305,.035)]:[V(0,.7,.035),V(-.19,-.65,.035),V(.19,-.65,.035)];
 // Constant shaft lengths in puppet space. The grip may slide a little as
 // the puppet enters, but the exposed bamboo never extends or contracts.
 const lengths=[1.34,1.11,1.17],buffer=V(),delta=V(),anchor=V();
 // Object distances in wrist space. Circles, shafts and the alpha silhouettes
 // use the same local coordinates as the rendered objects, in metres.
 const distanceMaps=new WeakMap();
 function silhouette(o){
  const texture=(Array.isArray(o.material)?o.material[0]:o.material).map,img=texture.image;
  let data=distanceMaps.get(texture);
  if(data&&data.version===texture.version)return data;
  const {width:w,height:h}=o.geometry.parameters;
  const W=196,H=Math.round(W*h/w),step=w/W;
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
  const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,W,H);
  const pixels=ctx.getImageData(0,0,W,H)?.data;
  const field=new Float32Array(W*H);
  for(let i=0;i<field.length;i++)field[i]=pixels&&pixels[i*4+3]<87?1000:0;
  for(const d of [1,-1])for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const x=d===1?i:W-i-1,y=d===1?j:H-j-1,k=x+y*W;
   let f=field[k];
   if(i)f=Math.min(f,field[k-d]+1);
   if(j){
    f=Math.min(f,field[k-d*W]+1);
    if(i)f=Math.min(f,field[k-d*(W+1)]+1.414);
    if(i<W-1)f=Math.min(f,field[k-d*(W-1)]+1.414);
   }
   field[k]=f;
  }
  data={version:texture.version,field,W,H,step};distanceMaps.set(texture,data);return data;
 }
 const inv=new T.Matrix4(),p=V(),q=V();
 function leather(o){
  o.updateMatrix();const trans=o.matrix.clone().invert();
  const {field,W,H,step}=silhouette(o);
  return (v,n)=>{
   p.copy(v).applyMatrix4(trans);
   const x=Math.round(p.x/step+W*.5-.5),y=Math.round(-p.y/step+H*.5-.5);
   const a=clip(x,0,W-1),b=clip(y,0,H-1);
   const edge=(field[b*W+a]+Math.hypot(a-x,b-y))*step;
   if(n)n.set(0,0,1).applyQuaternion(o.quaternion);
   return edge<step*.6?p.z-.00065:Math.hypot(edge,Math.max(0,p.z))-.00045;
  };
 }
 function bronze(o){
  o.updateMatrix();const trans=o.matrix.clone().invert();
  const bits=o.children.slice(1);
  return (v,n)=>{
   p.copy(v).applyMatrix4(trans);
   const r=Math.hypot(p.x,p.z)||1e-9;
   let result=Math.hypot(r-.019,p.y)-.0046;
   if(n)n.set(p.x*(1-.019/r),p.y,p.z*(1-.019/r));
   for(const bit of bits){
    const {width,height,depth}=bit.geometry.parameters;
    q.subVectors(p,bit.position);
    const x=Math.abs(q.x)-width*.5,y=Math.abs(q.y)-height*.5,z=Math.abs(q.z)-depth*.5;
    const dist=Math.hypot(Math.max(x,0),Math.max(y,0),Math.max(z,0))+Math.min(0,Math.max(x,y,z));
    if(dist<result){
     result=dist;
     if(n)n.set(Math.sign(q.x)*Math.max(x,0),Math.sign(q.y)*Math.max(y,0),Math.sign(q.z)*Math.max(z,0));
    }
   }
   if(n)n.normalize().applyQuaternion(o.quaternion);
   return result*o.scale.x;
  };
 }
 function shaft(rod,hand){
  const transform=inv.copy(hand.matrixWorld).invert().multiply(rod.matrixWorld);
  const a=V(0,-.5,0).applyMatrix4(transform),axis=V(0,.5,0).applyMatrix4(transform).sub(a);
  const len=axis.lengthSq();
  return (v,n)=>{
   p.subVectors(v,a);
   const f=clip(p.dot(axis)/len,0,1);
   p.addScaledVector(axis,-f);
   if(n)n.copy(p).normalize();
   return p.length()-(.005-.001*f)*.27;
  };
 }
 function touchRods(){
  backPuppet.updateMatrixWorld(true);
  for(const arm of arms)arm.solve(rods.map(r=>shaft(r,arm.hand)),'rod');
 }
 function connect(){
  root.updateMatrixWorld(true);backPuppet.updateMatrixWorld(true);
  rods.forEach((rod,i)=>{
   // Screen left is local right to the operator standing behind the cloth.
   const arm=arms[i===2?0:1],target=rodPoint(i);
   const end=backPuppet.worldToLocal(target.localToWorld(buffer.copy(shaftEnds[i])));end.z=-.008;
   const handle=arm.hand.localToWorld(anchor.set(i===1?.016:i===0?-.01:0,-.025,-.086));
   backPuppet.worldToLocal(handle);
   delta.subVectors(end,handle).normalize();
   rod.position.copy(end).addScaledVector(delta,-lengths[i]*.5);
   rod.scale.y=lengths[i];
   rod.quaternion.setFromUnitVectors(up,delta);
  });
 }
 const old=camera.position.clone(),look=V(),pos=V();
 const view={bob:0,sway:0,wide:0};
 const state={arm:0,lag:0,phase:0,time:0,move:0,forward:0,strafe:0,dt:0,ground};
 let gesture='',age=10,showHands=0,inspect=false,atRest=false;
 let holding=false,turn=0,turnGoal=0,closeUp=0;
 function gestureStart(kind){
  gesture=kind;age=0;inspect=false;holding=false;turnGoal=0;
  for(const prop of Object.values(objects))prop.visible=false;
 }
 function takeOut(kind){
  if(!Object.hasOwn(objects,kind))return;
  gestureStart(kind);holding=true;age=.2;
 }
 function putAway(){
  if(!holding)return false;
  holding=false;age=Math.max(1.64,age);turnGoal=0;return true;
 }
 function toggle(){if(putAway())return;inspect=!inspect;if(inspect)gestureStartHands();}
 function gestureStartHands(){gesture='';age=10;for(const prop of Object.values(objects))prop.visible=false;}
 function clear(){gestureStartHands();inspect=holding=false;closeUp=turn=turnGoal=showHands=0;state.move=state.strafe=state.forward=0;}
 function floor(x,z){
  const laneY=streetFloor?.(x,z);if(laneY!==undefined)return laneY;
  const base=platform.height(x,z);
  return base|| (Math.abs(x)>7.08&&Math.abs(x)<12&&z>-6.87&&z<8.87?.04:.022);
 }
 function ground(x,z){
  const a=root.rotation.y;
  return floor(root.position.x+x*Math.cos(a)+z*Math.sin(a),root.position.z+z*Math.cos(a)-x*Math.sin(a))-root.position.y;
 }
 function tick(dt,live,playing,paused){
  const dx=camera.position.x-old.x,dz=camera.position.z-old.z;old.copy(camera.position);
  root.visible=live;
  if(!live)return;
  const yaw=camera.rotation.y,pitch=camera.rotation.x,sn=Math.sin(yaw),cs=Math.cos(yaw);
  root.position.set(old.x,floor(old.x,old.z),old.z);root.rotation.y=yaw;
  const dist=Math.hypot(dx,dz),travel=dist<.25&&!paused?dist:0;
  if(dist>=.25){state.move=state.forward=state.strafe=state.arm=state.lag=0;}
  const speed=dt>0?Math.min(1,travel/dt/1.62):0;
  if(travel>.00001){
   const ease=state.move<.02?1:1-Math.exp(-dt*16);
   state.forward=mix(state.forward,-(dx*sn+dz*cs)/travel,ease);
   state.strafe=mix(state.strafe,(dx*cs-dz*sn)/travel,ease);
   state.phase=(state.phase+travel*2*pi/(1.40*(1-.28*Math.abs(state.strafe))))%(2*pi);
  }
  state.move+=(speed-state.move)*(1-Math.exp(-dt*14));state.time+=dt;state.dt=dt;
  state.travel=travel;state.reset=dist>=.25;state.floor=floor;
  body.advance(state);
  const t=state.time;
  age=holding?Math.min(.8,age+dt):age+dt;
  showHands+=((inspect&&!playing?1:0)-showHands)*(1-Math.exp(-dt*9));
  turn+=(turnGoal-turn)*(1-Math.exp(-dt*10));
  closeUp+=((holding?1:0)-closeUp)*(1-Math.exp(-dt*9));
  const pickup=Object.hasOwn(objects,gesture);
  const reach=holding?0:smooth(age,0,.22)*(1-smooth(age,.25,.54));
  const offer=pickup?smooth(age,.2,.6)*(1-smooth(age,1.64,2.02)):0;
  offerWeight=smooth(offer,.08,.45);reachWeight=reach;
  const {move,phase,forward,strafe}=state;
  const weight=playing?0:move*(1-Math.max(showHands,offer,reach));
  view.wide=playing?0:10*smooth(-pitch,.65,1.45)*(1-Math.max(showHands,offer));
  view.sway=playing?0:state.sway*.31;
  view.bob=playing?0:.007*weight*(state.lift*2-1);
  const inspectPitch=clip(pitch,-1.34,.63);
  // The normal forward view contains no part of the player. Skip all mesh
  // updates here, including dynamic normals, until they enter the frustum.
  root.visible=playing||pitch<-.39||showHands>.0001||reach>0||offer>0;
  if(!root.visible){atRest=false;return;}
  if(atRest&&paused){if(playing)connect();return;}
  atRest=paused;
  state.neck=master&&!playing?smooth(-pitch,.59,1.32):0;
  body.pose(state);
  for(const [kind,o]of Object.entries(objects))o.visible=!playing&&offer>.43&&(kind===gesture||kind==='pair'&&gesture==='arms');
  for(const arm of arms){
   const s=arm.s,breath=.005*Math.sin(t*1.65+s*.21);
   // The shoulder leads the wrist. The return stroke passes outside the hip.
   const swing=-s*(.68*state.arm+.32*state.lag),trail=s*(state.arm-state.lag);
   const outside=.013*move+.017*Math.max(0,-swing);
   pos.set(s*(.211+outside+.004*Math.cos(t*1.86))+.76*state.sway+s*.035*move*Math.abs(strafe)-.017*strafe*move,
    .864+breath+state.rise+.049*swing*swing+.021*Math.max(0,swing)-.016*trail+.012*state.lift,
    .038-.23*state.lean-.203*swing+.01*s-.009*move+.174*s*state.twist-.038*s*state.sway);
   let rx=-1.38+.31*swing-.13*trail,ry=.08*s-.62*state.twist,rz=-s*(1.32-.19*swing+.084*trail);
   let curl=.34+.021*s+.023*Math.sin(t*2)-.078*s*state.lag+.048*state.lift,grip=0;
   const aim=(goal,a,b,c,q,w)=>{
    pos.lerp(goal,w);rx=mix(rx,a,w);ry=mix(ry,b,w);rz=mix(rz,c,w);curl=mix(curl,q,w);
   };
   if(!playing){
    if(s===1&&reach>0){
     const tilt=clip(pitch-.08,-1.18,-.28);
     look.set(.086,1.65+.565*Math.sin(tilt),-.565*Math.cos(tilt));
     aim(look,tilt+.18,.36,-.43,.21,reach);
    }
    const hold=showHands+(s===1?offer*(1-showHands):0);
    if(hold>.0005){
     const display=offer>.05;
     const tilt=clip(inspectPitch-(display?.24:.29)-.062*closeUp,-1.46,-.17);
     const distance=.42-.118*closeUp;
     look.set(s*(display?.106-.052*closeUp:.146),1.65+distance*Math.sin(tilt)+breath,-distance*Math.cos(tilt));
     if(!display){
      look.y+=s*.014+.01*Math.sin(1.43*t+s);look.z-=s*.019;
     }
     const roll=2.7+.18*Math.sin(1.17*t+s)+s*.1;
     const keyPinch=gesture==='keyFound',small=gesture==='head',paired=gesture==='arms';
     const angle=keyPinch?.59:small?1.055:paired?.98:.913;
     const rotation=keyPinch?2.34:small?3.24:paired?3.32:3.02;
     aim(look,tilt+(display?angle:1.04),s*(display?(paired?.15:.23):.31)+turn*.12,-s*(display?rotation+turn:roll),display?.155:.24+.061*Math.sin(1.94*t+s)+.05*s,hold);
    }
   }else{
    const shift=-backPuppet.position.x;
    const lift=backPuppet.getObjectByName('right-arm').rotation.z/.8;
    pos.set(s*.129+shift*.73,1.135+(s<0?.077*lift:.006)+breath,-.319-(s<0?.016*lift:0));
    rx=.145;ry=s*.207;rz=-s*pi/2;curl=0;grip=1;
   }
   arm.place(pos,rx,ry,rz,curl,grip);
  }
  if(playing){connect();touchRods();}
  else if(objects[gesture]?.visible){
   const shapes=gesture==='keyFound'?[bronze(key)]:gesture==='arms'?[leather(objects.arms),leather(objects.pair)]:[leather(objects[gesture])];
   arms[1].solve(shapes,gesture);
  }
 }
 return {view,tick,root,gestureStart,toggle,clear,takeOut,putAway,
  get holding(){return holding;},
  turnBy(step){if(holding)turnGoal=clip(turnGoal+step,-.62,.59);}
 };
};
