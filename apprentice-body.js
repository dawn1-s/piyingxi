'use strict';
// First-person body, in floor coordinates. Camera optics and input remain with the caller.
window.makeApprenticeBody=function({root,cloth}){
 const T=THREE,pi=Math.PI,V=(...v)=>new T.Vector3(...v),clamp=T.MathUtils.clamp;
 const sq=x=>Math.exp(-x*x),smooth=T.MathUtils.smoothstep;
 function group(g,name){const o=new T.Group();o.name=name;g.add(o);return o;}
 function mesh(g,name,geo,m){const o=new T.Mesh(geo,m);o.name=name;g.add(o);o.receiveShadow=true;return o;}
 function line(g,m,r,pts){
  return mesh(g,'stitch',new T.TubeGeometry(new T.CatmullRomCurve3(pts),pts.length*2,r,6,false),m);
 }
 const plain=c=>new T.MeshStandardMaterial({color:c,roughness:.86,side:T.DoubleSide});
 const shirt=cloth('#b6af82',2.73),edge=cloth('#9c966d',2.32),blue=plain('#172242'),tape=plain('#e1d9b9');
 const pants=cloth('#76747b',1.67),pump=cloth('#504e50',1.58),sock=cloth('#b3ab98',1.56);
 const sole=plain('#e0dfcd'),twine=plain('#ede6d6'),tread=plain('#383436'),trim=plain('#262629');
 function shell(g,name,m,n,h,fn){
  const xyz=[],uv=[],indices=[];
  for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
   const u=i/n,v=j/h,p=fn(u,v),k=j*(n+1)+i;
   xyz.push(p.x,p.y,p.z);uv.push(u,v);
   if(i&&j)indices.push(k-n-2,k-n-1,k,k-n-2,k,k-1);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();
  return mesh(g,name,geo,m);
 }
 const upper=group(root,'apprentice-jacket');
 function front(a,v){
  const c=Math.cos(a),s=Math.sin(a),chest=sq((v-.67)/.23);
  const shoulder=smooth(v,.852,.984);
  const width=.19-.008*Math.sin(v*pi)+.012*chest-.126*shoulder;
  const depth=.150-.025*v+.005*chest-.043*shoulder;
  const pleats=.0026*Math.sin(13*a+1.8*v)+.002*Math.cos(22*a-2*v)
    +.004*sq((v-.27)/.33)*Math.cos(8*a+2*v)+.002*sq((v-.11)/.12)*Math.sin(52*v+3*a);
  const y=.857+.611*v-.006*s*s+.004*Math.sin(4*a)*sq(v/.12);
  return V((width+pleats)*s,y,.099+.006*v-(depth+pleats)*c);
 }
 const accent=plain('#d8d3c5'),tee=cloth('#56555b',1.72),metal=plain('#c2c1b7');
 metal.metalness=.58;metal.roughness=.31;
 const samples=(fn,n=28)=>Array.from({length:n+1},(_,i)=>fn(i/n));
 const under=(a,v)=>V((.148+.025*Math.sin(pi*v)-.076*smooth(v,.84,1))*Math.sin(a),.936+.508*v-.027*Math.cos(a)*v**6,
    .097-(.11+.009*Math.sin(v*pi)-.037*smooth(v,.84,1)+.002*Math.sin(a*8+v*6))*Math.cos(a));
 shell(upper,'collar-stand',edge,76,12,(u,v)=>{
  const a=.68+(pi-.68)*2*u;
  return V((.087-.012*v)*Math.sin(a),1.393+.079*v-.016*Math.cos(a),.105-(.095-.018*v)*Math.cos(a));
 });
 shell(upper,'tee-back-neck',tee,60,6,(u,v)=>under(2*pi*u,1).lerp(V(0,1.423,.1),v));
 shell(upper,'black-tee',tee,88,55,(u,v)=>under(2*pi*u,v));
 line(upper,tee,.004,samples(u=>under(2*pi*u,.992),84));
 const opening=v=>.365-.129*Math.sin(v*2.32)+.54*smooth(v,.785,1);
 for(const s of [-1,1]){
  const panel=(u,v,d=0)=>{
   const a=s*(opening(v)*(1-u)+pi*u),p=front(a,v);
   p.z-=d+.009*sq(u/.066);p.y+=.005*Math.cos(5*a)*sq(v/.085);return p;
  };
  const outer=shell(upper,'twill-front',shirt,80,88,(u,v)=>panel(u,v));
  if(window.apprenticeFace){
   const tex=window.apprenticeTwill??=new T.TextureLoader().load(window.apprenticeFace);
   tex.colorSpace=T.SRGBColorSpace;
   const m=outer.material=shirt.clone();m.map=tex;
   m.color.setRGB(1.12,1.10,1.07);
   const uv=outer.geometry.attributes.uv;
   for(let k=0;k<uv.count;k++){
    const u=uv.getX(k),v=uv.getY(k),front=u<.49;
    const pos=outer.geometry.attributes.position;
    const x=969+pos.getX(k)*(front?-242:270);
    const y=front?479-158*v:481-171*v;
    uv.setXY(k,x/1080,1-y/848);
   }
  }
  shell(upper,'facing',edge,7,72,(u,v)=>panel(.055*u,v,.002));
  for(const u of [.005,.05])line(upper,edge,.00085,samples(v=>panel(u,v,.003)));
  for(const v of [.009,.046])line(upper,edge,.00095,samples(u=>panel(u,v,.001),80));
  line(upper,edge,.001,samples(u=>panel(.52+.48*u,.791+.014*Math.cos(pi*u),-.001)));
  const pocket=(u,v,d=0)=>panel(.072+.231*u,.503+.204*v+.017*Math.abs(2*u-1),.002+d+.004*Math.sin(pi*u));
  shell(upper,'patch-pocket',shirt,32,18,(u,v)=>pocket(u,v));
  shell(upper,'flap',edge,32,12,(u,v)=>pocket(u,.782+.29*v,.005));
  for(const u of [.02,.98])line(upper,edge,.00073,samples(v=>pocket(u,v,.002)));
  for(const v of [.032,.799])line(upper,edge,.00085,samples(u=>pocket(u,v,v>.7?.006:.002)));
  const button=(p,a)=>{
   const o=mesh(upper,'snap',new T.CylinderGeometry(.006,.006,.0025,18),trim);o.rotation.set(pi/2,0,a);o.position.copy(p);
   const rim=mesh(upper,'brushed-rim',new T.TorusGeometry(.005,.0008,5,18),plain('#565144'));
   rim.rotation.y=-a;rim.position.copy(p);rim.position.z-=.0016;
  };
  button(pocket(.49,.91,.009),s*.65);
  if(s>0)for(let i=0;i<5;i++)button(panel(.025,.036+i*.168,.005),s*.3);
  const collar=(u,v)=>{
   const x=.055+.1*u-.08*u*v;
   const y=1.361+.105*v+.022*(1-u)*(1-v)+.012*Math.sin(pi*u)*(1-v);
   const z=-.044+.087*v+.048*u*u+.035*u*v-.008*Math.sin(pi*v);
   return V(s*x,y,z);
  };
  shell(upper,'point-collar',shirt,36,20,collar);
  line(upper,edge,.0011,samples(u=>collar(u,.037)));
  line(upper,edge,.0012,samples(v=>collar(.987,v)));
  line(upper,metal,.0011,samples(t=>V(s*.071*t,1.308+.144*t,-.028+.071*t*t)));
 }
 line(upper,metal,.0026,[V(0,1.308,-.028),V(0,1.292,-.028),V(0,1.279,-.028)]);
 shell(upper,'seat',pants,80,24,(u,v)=>{
  const a=2*pi*u;
  return V(.155*Math.sin(a)*(.83+.17*v),.764+.246*v+.062*Math.sin(a)**2*(1-v),.098-(.066+.046*v)*Math.cos(a));
 });
 shell(upper,'waistband',pants,80,8,(u,v)=>V(.157*Math.sin(2*pi*u),.97+.043*v,.097-.116*Math.cos(2*pi*u)));


 // Faded contact patch under the sole. Fade out at the edge of a tread.
 const patch=new T.PlaneGeometry(.215,.405,18,24),rgba=[];
 for(let i=0;i<patch.attributes.uv.count;i++){
  const u=patch.attributes.uv.getX(i)*2-1,v=patch.attributes.uv.getY(i)*2-1;
  rgba.push(1,1,1,1-smooth(u*u+v*v,.06,.97));
 }
 patch.setAttribute('color',new T.Float32BufferAttribute(rgba,4));
 const legs=[];
 for(const s of [-1,1]){
  const foot=group(root,'apprentice-shoe');
  const last=(u,v,y)=>{
   const a=u*2*pi,c=Math.cos(a),b=Math.sin(a),k=Math.sign(c)*Math.abs(c)**.82;
   const w=.054+.005*k-.006*sq((k+.37)/.29);
   return V(v*(Math.sign(b)*w*Math.abs(b)**.79-s*.009*Math.max(0,k)**2),y+.008*smooth(k,.61,1)**2+.0022*sq((k+.392)/.25),-.059-.139*k*v);
  };
  shell(foot,'stitched-sole',sole,64,5,(u,v)=>last(u,1-.022*Math.cos(2*pi*v),.001+.021*v));
  for(const [m,y,r]of [[tread,.0027,.0026],[twine,.017,.0016],[trim,.022,.0019]]){
   line(foot,m,r,Array.from({length:65},(_,i)=>last(i/64,1.004,y)));
  }
  const stitch=new T.InstancedMesh(new T.SphereGeometry(1,5,4),twine,84),o=new T.Object3D();
  for(let i=0;i<84;i++){
   o.position.copy(last((i+.5)/84,1.024,.0125));o.scale.set(.00085,.0039,.00085);
   o.rotation.z=.19;o.updateMatrix();stitch.setMatrixAt(i,o.matrix);
  }
  foot.add(stitch);
  function vamp(u,v){
   const a=2*pi*u,b=Math.sin(a),c=Math.cos(a),p=last(u,.97,.022);
   const t=v*v*(1.94-.94*v),top=.071+.024*Math.max(c,0)-.011*b*b;
   p.y+=(top-p.y)*(1-(1-v)**1.77)+.0023*sq((v-.67)/.19)*Math.sin(43*v+2*b)*Math.max(c,0);
   p.z+=(-.003-.064*c-p.z)*t;
   p.x+=(.039*b-p.x)*.91*t*t;
   return p;
  }
  shell(foot,'cloth-upper',pump,64,26,vamp);
  shell(foot,'toe-cap',trim,32,5,(u,v)=>{const p=vamp((u-.5)*.43,.12+.18*v);p.z-=.001;p.y+=.0012;return p;});
  for(let j=0;j<4;j++)for(const side of [-1,1]){
   const path=Array.from({length:19},(_,i)=>{
    const q=i/18,p=vamp((q-.5)*.155*side,.415+(j+q)*.102);
    p.y+=.0037+.002*Math.sin(Math.PI*q)*(side+1);p.z-=.0026;return p;
   });
   line(foot,twine,.0022,path);
   const eyelet=mesh(foot,'eyelet',new T.TorusGeometry(.004,.0011,6,16),metal);
   eyelet.position.copy(path[0]);eyelet.rotation.x=Math.PI*.53;
  }
  for(const side of [-1,1])line(foot,tape,.0013,Array.from({length:24},(_,i)=>{
   const p=vamp(side*.093,.38+.49*i/23);p.y+=.0015;return p;
  }));
  for(const [m,v,r]of [[trim,1,.0027],[tape,.945,.0009],[trim,.078,.0014]]){
   line(foot,m,r,Array.from({length:65},(_,i)=>vamp(i/64,v)));
  }
  shell(foot,'cotton-sock',sock,56,10,(u,v)=>{
   const a=2*pi*u,r=1+.026*Math.cos(25*a)+.018*Math.cos(14*v+Math.sin(a));
   return V(.036*r*Math.sin(a),.054+.103*v,-.005-.051*r*Math.cos(a));
  });
  const n=52,h=78,leg=shell(root,'apprentice-trousers',pants,n,h,(u,v)=>V(u,v,0));
  // Precompute the tailored sections once. Flexion changes the arc through the knee.
  const strips=[];
  for(let j=0;j<=h;j++){
   const v=j/h,ring=[];
   for(let i=0;i<=n;i++){
    const a=2*pi*(i/n-.5),b=Math.sin(a),c=Math.cos(a),k=sq((v-.47)/.108);
    const pleat=1.8*b*s+.5*c+1.2*v;
    const f=.0025*Math.sin(7*a+v*3)+.0016*Math.cos(12*a-3*v)
     +(.011*Math.cos(73*v+pleat*1.68)+.004*Math.sin(114*v-pleat))*sq((v-.063)/.076)
     +.004*Math.sin(44*v+pleat*2)*k+.0035*sq((b-.27*s)/.12);
    const w=.061+.010*sq(v/.15)+.019*smooth(v,.43,.83);
    const d=w+.006+.014*v+.004*k;
    const tuck=1-.96*smooth(v,.907,1);ring.push([(w+f)*b*tuck,(.009*c-.007*s*b)*sq(v/.09),-(d+f)*c*tuck]);
   }
   strips.push({v,ring});
  }
  // Fill both tube ends, visible through the foreshortened leg on a long stride.
  const idx=Array.from(leg.geometry.index.array);
  for(let i=1;i<n-1;i++){
   const m=h*(n+1);
   idx.push(0,i,i+1,m,m+i+1,m+i);
  }
  leg.geometry.setIndex(idx);
  leg.frustumCulled=false;
  const attr=leg.geometry.attributes.position;attr.setUsage(T.DynamicDrawUsage);
  const shadow=mesh(root,'shoe-contact',patch,new T.MeshBasicMaterial({color:'#0e0a06',vertexColors:true,transparent:true,depthWrite:false}));
  shadow.rotation.order='YXZ';shadow.rotation.x=-pi/2;
  legs.push({s,leg,foot,attr,strips,shadow,groundY:0});
 }
 // Contact state lives in world space, including the shoe heading. Only
 // the free foot is retargeted, and its target freezes before heel strike.
 const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
 let swing=null,lastYaw,lead=1,rest=0,load=0,level,twist=0,settled=false,first=true;
 function advance(st){
  const {dt,forward,strafe,move,travel,reset,floor}=st;
  const {x:X,y:Y,z:Z}=root.position,A=root.rotation.y,C=Math.cos(A),S=Math.sin(A);
  const turn=angle(A-(lastYaw??A));lastYaw=A;
  const pressing=travel>.00008||Math.abs(turn)>.0006;
  const stairs=Math.abs(X)>4.24&&Math.abs(X)<6.36&&Z< -4.13&&Z> -7.28;
  const lateral=Math.abs(strafe),speed=travel/Math.max(dt,.001);
  const stride=THREE.MathUtils.lerp(stairs?.48:.60,.189,Math.min(1,lateral*1.5));
  const target=(s,ahead,sideAhead=ahead)=>{
   const opening=.099+.048*lateral*move;
   const x=s*opening+strafe*sideAhead,z=(stairs?.038:.079)-.023*s-forward*ahead;
   const p=V(X+C*x+S*z,0,Z-S*x+C*z);
   const yaw=A-s*.103;
   const surface=(d)=>floor(p.x+d*Math.sin(yaw),p.z+d*Math.cos(yaw));
   if(stairs&&p.z< -4.76&&p.z> -6.72){
    // Centre the whole sole on a tread, including when facing downhill.
    const centre=p.z-.059*Math.cos(yaw);
    const i=clamp(Math.floor((-centre-5.01)/.48),-1,3);
    const mid=-5.25-.48*i+.059*Math.cos(yaw);
    const room=.162-.121*Math.abs(Math.cos(yaw));
    p.z=clamp(p.z,mid-room,mid+room);
    if(!ahead&&!travel&&Math.abs(Math.cos(A))>.84&&Math.abs(Z+6.45)<.19&&s*Math.cos(A)>0)p.z=-6.61;
   }
   p.y=Math.max(surface(-.192),surface(.071),surface(0),surface(-.093));
   return {p,yaw};
  };
  if(reset||!legs[0].p){
   swing=null;load=twist=0;level=Y;rest=0;settled=true;first=true;
   for(const l of legs)Object.assign(l,target(l.s,0),{lift:0,roll:0});
  }
  if(rest>.22)first=true;
  if(pressing){rest=0;settled=false;}else rest+=dt;
  const err=l=>{
   const b=target(l.s,0);
   return l.p.distanceTo(b.p)+.19*Math.abs(angle(l.yaw-b.yaw));
  };
  if(!swing&&!settled&&dt>0){
   const running=travel>.00008;
   const preferred=running&&lateral>.54?Math.sign(strafe):turn?-Math.sign(turn):lead;
   const a=legs[0],b=legs[1];
   let leg=err(a)+(preferred===-1?.095:0)>err(b)+(preferred===1?.095:0)?a:b;
   if(running&&!first&&(stairs||err(a)<.58&&err(b)<.58))leg=lead===1?b:a;
   if(running&&lateral>.54&&first){
    const gap=(b.p.x-a.p.x)*C-(b.p.z-a.p.z)*S;
    leg=legs[(gap>.32?strafe<0:strafe>0)?1:0];
   }
   if(running||err(leg)>(pressing?.073:.037)||(!pressing&&rest>.12&&Math.max(err(a),err(b))>.04)){
    if(!pressing)leg=err(a)>err(b)?a:b;
    const duration=running?clamp((first?.5:1)*stride/Math.max(speed,stairs?.8:1.1),.119,.54):.235;
    first=false;
    swing={leg,start:leg.p.clone(),yaw:leg.yaw,t:0,duration};
    lead=-leg.s;
   }else if(rest>.12)settled=true;
  }
  let lift=0,balance=0;
  if(swing&&dt>0){
   const k=swing,l=k.leg;
   const rate=Math.max(1/k.duration,speed/stride,(!stairs&&k.leg.p.distanceTo(root.position)>.39?6:0),Math.abs(turn)/dt/.79);
   const u=k.t=Math.min(1,k.t+dt*Math.min(8,rate));
   const side=lateral>.54;
   const reach=side?(l.s*strafe>0?.18:-.18):.48;
   if(!k.end||u<(stairs?.10:.68)||(!stairs&&!pressing&&u<.7)){
    const remaining=(1-u)*speed/rate;
    const bias=travel>.00008?stride:0;
    k.end=target(l.s,remaining+bias*.48,remaining+bias*reach);
   }
   const dest=k.end,dy=dest.p.y-k.start.y;
   if(lateral>.2&&travel&&!stairs){
    const support=legs[l.s>0?0:1].p;
    const width=l.s*((dest.p.x-support.x)*C-(dest.p.z-support.z)*S);
    const offset=l.s*(clamp(width,.157,.69)-width);
    dest.p.x+=C*offset;dest.p.z-=S*offset;
   }
   const h=stairs?smooth(u,.25,.75):smooth(u,.045,.96);
   l.p.lerpVectors(k.start,dest.p,h);
   l.yaw=k.yaw+angle(dest.yaw-k.yaw)*h;
   const arch=Math.sin(pi*u)**1.45;
   lift=l.lift=arch*clamp(k.start.distanceTo(dest.p)*2.6+.25,.4,1);
   const yMix=dy>.05?smooth(u,0,.51):dy<-.05?smooth(u,.49,1):h;
   l.p.y=k.start.y+dy*yMix+lift*(stairs?.087:.065);
   l.roll=lift*(-.205*Math.cos(pi*u)*forward+.042);
   if(stairs&&u<1){
    for(const d of [-.19,-.06,.07]){
     const y=floor(l.p.x+d*Math.sin(l.yaw),l.p.z+d*Math.cos(l.yaw));
     l.p.y=Math.max(l.p.y,y+Math.max(0,d*Math.sin(l.roll)));
    }
   }
   balance=-l.s*arch;
   if(u>=1){l.p.copy(dest.p);l.roll=l.lift=0;swing=null;}
  }
  const blend=1-Math.exp(-dt*14);
  load+=(balance-load)*blend;
  twist+=(clamp(turn/Math.max(dt,.001),-3,3)*.077-twist)*blend;
  const mean=(legs[0].p.y+legs[1].p.y)*.5;
  level+=(clamp(mean-.03*lift,Y-.15,Y+.15)-level)*(1-Math.exp(-dt*11));
  st.lean=.043*move*(1+.65*lift);
  st.sway=load*(.035+.026*lateral*move+.017*Number(stairs));
  st.twist=twist;st.lift=lift;st.rise=clamp(level-Y,-.18,.18);
  st.elevation=level;st.stairs=stairs;
  for(const l of legs){
   const dx=l.p.x-X,dz=l.p.z-Z;
   l.x=C*dx-S*dz;l.z=S*dx+C*dz;
  }
  const opposition=move<.01?0:clamp((legs[0].z-legs[1].z-.046)/.63,-1,1);
  st.arm+=(opposition-st.arm)*(1-Math.exp(-dt*15));
  st.lag+=(st.arm-st.lag)*(1-Math.exp(-dt*10));
 }
 function pose({neck=0,dt,phase,move,forward,strafe,time,sway,rise,twist,arm,lift:up}){
  const gait=move;
  upper.position.set(sway,rise+.002*Math.sin(time*1.78)+.006*up,.033*gait*(1+.65*up)-.082*neck);
  upper.rotation.set(.158*neck+.0025*Math.sin(time*1.78)-.043*gait*(1+.65*up),+.105*arm-.56*twist,-.014*sway);
  for(const item of legs){
   const {s,foot,strips,leg,attr,shadow,x,z,lift}=item;
   const y=item.p.y-root.position.y,yaw=angle(item.yaw-root.rotation.y);
   foot.position.set(x,y,z);foot.rotation.set(item.roll,yaw,0,'YXZ');
   foot.userData.planted=swing?.leg!==item;
   shadow.position.set(x-.059*Math.sin(yaw),y+.004,z-.059*Math.cos(yaw));shadow.rotation.y=yaw;
   shadow.material.opacity=foot.userData.planted?.47:0;
   const bend=.021+.084*lift+.154*Math.max(0,y-rise);
   const hipX=.083*s+sway,hipZ=.101-.022*s*arm;
   const kneeX=(x+hipX)*.5-.001*s+.021*s*Math.abs(strafe)*gait,kneeZ=(z+hipZ)*.5-bend;

   for(let j=0;j<strips.length;j++){
    const {ring,v}=strips[j],k=1-Math.abs(2*v-1),arc=k*(2-k);
    const cx=x+(hipX-x)*v+arc*(kneeX-(hipX+x)*.5);
    const cz=z+(hipZ-z)*v+arc*(kneeZ-(hipZ+z)*.5);
    const cy=.065+y+(.903+rise-y)*v-.014*arc*lift;
    for(let i=0;i<ring.length;i++){
     const [dx,dy,dz]=ring[i];
     attr.setXYZ(j*ring.length+i,cx+dx,cy+dy,cz+dz);
    }
   }
   attr.needsUpdate=true;leg.geometry.computeVertexNormals();
  }
 }
 return {advance,pose};
};
