'use strict';
// Closed curved clay shells: local Z is the drainage direction, Y points up.
window.courtyardTileGeometry=function(radius=.105,length=.54){
 const T=THREE,s=new T.Shape(),n=12,inner=radius-.017;
 for(let i=0;i<=n;i++){const a=i*Math.PI/n,x=Math.cos(a)*radius,y=Math.sin(a)*radius;i?s.lineTo(x,y):s.moveTo(x,y);}
 for(let i=n;i>=0;i--){const a=i*Math.PI/n;s.lineTo(Math.cos(a)*inner,Math.sin(a)*inner);}
 s.closePath();const g=new T.ExtrudeGeometry(s,{depth:length,steps:1,bevelEnabled:false,curveSegments:1});g.translate(0,0,-length/2);return g;
};
// Shared fired-clay surface. Each instance samples a different part of seamless noise.
window.courtyardClay=(()=>{
 const T=THREE;
 function random(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
 const r=random(41899),N=512,field=new Float32Array(N*N);
 for(let n=4;n<=256;n*=2){
  const grid=Float32Array.from({length:n*n},()=>r()-.5),amp=35/Math.pow(n/4,.21);
  const at=(x,y)=>grid[(y%n)*n+x%n];
  for(let i=0;i<N*N;i++){
   const u=i%N*n/N,v=Math.floor(i/N)*n/N,x=Math.floor(u),y=Math.floor(v);
   let a=u-x,b=v-y;a*=a*(3-2*a);b*=b*(3-2*b);
   field[i]+=amp*((at(x,y)*(1-a)+at(x+1,y)*a)*(1-b)+(at(x,y+1)*(1-a)+at(x+1,y+1)*a)*b);
  }
 }
 const data=new Uint8ClampedArray(N*N*4);
 for(let i=0;i<field.length;i++){
  const p=field[i]*.53,grain=(r()-.5)*38,spot=r(),v=189+p+grain+(spot<.023?-53:spot>.985?38:0);
  data.set([v+p*.17,v,v-p*.28,255],4*i);
 }
 // Narrow, broken mineral veins and small pits, dispersed across the fired face.
 for(let k=0;k<17;k++){
  let x=r()*N,y=r()*N,angle=r()*6.28;
  const length=15+r()*70;
  for(let i=0;i<length;i++){
   angle+=(r()-.5)*.52;
   x+=Math.cos(angle);y+=Math.sin(angle);
   const off=4*((Math.floor(y)+N)%N*N+(Math.floor(x)+N)%N);
   const dark=1-Math.sin(i/length*Math.PI)*(.17+r()*.31);
   for(let j=0;j<3;j++)data[off+j]*=dark;
  }
 }
 const map=new T.DataTexture(new Uint8Array(data.buffer),N,N,T.RGBAFormat);
 map.wrapS=map.wrapT=T.RepeatWrapping;map.generateMipmaps=true;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.anisotropy=4;map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true;
 function material(){
  const m=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.0022,roughness:.94,vertexColors:true});
  m.onBeforeCompile=shader=>{
   shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
    vec3 center=instanceMatrix[3].xyz;
    vec2 start=fract(vec2(dot(center,vec3(.721,.547,.419)),dot(center,vec3(.362,.834,.781))));
    vec2 ext=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
    vMapUv=start+uv*ext*1.38;
    vBumpMapUv=vMapUv;`);
  };
  return m;
 }
 function shade(geo){
  const p=geo.attributes.position,c=[];
  for(let i=0;i<p.count;i++){
   const k=Math.abs(p.getZ(i))>.49?1:.57;
   c.push(k,k,k);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3));return geo;
 }
 function pave(scene){
  const rnd=random(298136),sets=[[],[],[],[]],obj=new T.Object3D();
  function brick(x,z,w,d,kind){
   const path=kind===1,edge=kind===2;
   const wave=Math.sin(x*2.34+z*.93)*.0021+Math.cos(z*3.02-x*.81)*.0014;
   const stable=(z>11.44||z< -4.92||Math.abs(x)>5.4||z>5.28&&Math.abs(x)>2.02);
   const factor=stable?.14:path?.62:1;
   const top=.0185+factor*(wave+(rnd()-.5)*.006);
   const gap=(path?.0045:.0055)+rnd()*.002;
   obj.position.set(x,top-.021,z);
   obj.rotation.set(-Math.PI/2+(rnd()-.5)*factor*.012,(rnd()-.5)*factor*.009,(rnd()-.5)*.006,'YXZ');
   obj.scale.set(w-gap,d-gap,.042);obj.updateMatrix();
   const stain=Math.max(0,Math.sin(x*1.4+z*.33)+Math.sin(z*1.63-x*.75)-.55);
   const warm=(rnd()-.5)*.044,wear=rnd();
   const v=(path?.555:edge?.385:kind===3?.37:.465)+(rnd()-.5)*.12-stain*.052+(wear<.027?.08:0);
   const color=new T.Color(v+warm+.047,v+.006,v-warm*.55-.046);
   const k=rnd();
   sets[k<.66?0:k<.85?1:k<.96?2:3].push({matrix:obj.matrix.clone(),color});
  }
  // Three courses of square bricks from the gate, continued to both wing doors.
  for(let i=0;i<41;i++)for(let j=-1;j<=1;j++)brick(j*.48,3.5+(i-20)*.48,.48,.48,1);
  for(const side of [-1,1]){
   for(let i=0;i<13;i++)for(let j=-1;j<=1;j++)brick(side*(.96+i*.48),3.5+j*.48,.48,.48,1);
   for(const [lo,hi]of [[-6.34,2.78],[4.22,13.34]]){
    for(let i=0;i<24;i++)brick(side*.801,lo+(i+.5)*.38,.162,.38,3);
    for(let i=0;i<57;i++)brick(side*6.75,lo+(i+.5)*.16,.42,.16,2);
    for(let i=0;i<57;i++){
     const z=lo+(i+.5)*.16;
     for(let x=.882-(i%2)*.157;x<6.54;x+=.31433){
      const a=Math.max(.882,x),b=Math.min(6.54,x+.31433);
      if(b-a>.04)brick(side*(a+b)/2,z,b-a,.16,0);
     }
    }
   }
  }
  for(let i=0;i<43;i++)brick((i-21)*.324,-6.407,.324,.134,3);
  for(const side of [-1,1])for(let row=0;row<26;row++){
   const z=9.18+row*.16;
   for(let i=0;i<15;i++)brick(side*(7.12+i*.32),z,.32,.16,0);
  }
  const m=material();m.roughness=.66;
  sets.forEach((items,k)=>{
   const a=[.012,.034,.063,.093][k],shape=new T.Shape();
   shape.moveTo(-.49+a,-.49);shape.lineTo(.484,-.49);shape.lineTo(.49,-.476);shape.lineTo(.49,.49-a*.53);shape.lineTo(.49-a*.6,.49);
   if(k===3){shape.lineTo(-.11,.49);shape.lineTo(-.157,.449);shape.lineTo(-.224,.49);}
   shape.lineTo(-.475,.49);shape.lineTo(-.49,.471);shape.lineTo(-.49,-.49+a*.91);shape.closePath();
   const geo=new T.ExtrudeGeometry(shape,{depth:.78,bevelSize:.01,bevelThickness:.11,bevelSegments:1,steps:1});
   geo.translate(0,0,-.39);
   const inst=new T.InstancedMesh(shade(geo),m,items.length);inst.name='courtyard-paving-'+k;
   items.forEach((item,i)=>{inst.setMatrixAt(i,item.matrix);inst.setColorAt(i,item.color);});
   inst.receiveShadow=true;scene.add(inst);
  });
 }
 return {pave,material,shade,random};
})();

window.buildCourtyardMasonry=function(scene){
 const T=THREE,D=window.CourtyardDetails;let seed=1637;
 const rand=window.courtyardClay.random(seed);
 const wallMeshes=[];scene.traverse(o=>{const p=o.geometry?.parameters;if(o.isMesh&&o.material===D.materials.brick&&(p?.height>2||p?.height===.85)&&Math.min(p.width,p.depth)<=.5)wallMeshes.push(o);});
 const mortar=new T.MeshStandardMaterial({color:'#524e47',roughness:1});
 const mat=window.courtyardClay.material();
 const sets=[[],[],[]];
 scene.updateMatrixWorld(true);
 for(const wall of wallMeshes){
  const p=wall.geometry.parameters,alongX=p.width>p.depth,length=alongX?p.width:p.depth,thickness=alongX?p.depth:p.width;
  wall.material=mortar;const rows=Math.round(p.height/.119),rh=p.height/rows;
  for(const side of [-1,1])for(let row=0;row<rows;row++){
   const y=-p.height/2+(row+.5)*rh;
   const course=.345+(rand()-.5)*.005,offset=row%2?-course/2:0;
   const base=y+p.height/2;
   for(let start=-length/2+offset;start<length/2;start+=course){
    const lo=Math.max(-length/2,start),hi=Math.min(length/2,start+course),width=hi-lo-.011;if(width<.045)continue;
    const u=(lo+hi)/2,depth=.024+rand()*.014;
    const rise=.0018*Math.sin(u*1.64+row*.35)+(rand()-.5)*.0015;
    const obj=new T.Object3D();obj.position.set(alongX?u:side*(thickness/2+.003),y+rise,alongX?side*(thickness/2+.003):u);
    obj.rotation.set(0,alongX?0:Math.PI/2,(rand()-.5)*.009);
    obj.scale.set(width-rand()*.004,rh-.009-rand()*.002,depth);obj.updateMatrix();obj.matrix.premultiply(wall.matrixWorld);
    // Broad damp zones and a few replacement bricks, rather than random multicolour noise.
    const strip=.5+.5*Math.sin(4.3*u+Math.sin(u*2.1)+wall.position.z);
    const damp=Math.max(0,1-base/(.48+.38*strip));
    const runoff=Math.pow(strip,6)*(.52+.48*Math.sin(y*.8+u*.2));
    const patch=Math.sin(u*2.01+side)+.74*Math.cos(base*4.1+wall.position.x*.6)+.31*Math.sin(u*9.1-y);
    const repair=patch>1.5;
    const age=(rand()-.5)*.074;
    const value=(p.height<1?.349:.487)+(rand()-.5)*.105-.12*damp-.054*runoff+(repair?.08:0)+.022*patch;
    const color=new T.Color(value*.964+age*.55+damp*.016,value*.979,value-age*.32-damp*.035);
    sets[rand()<.13?1:rand()<.08?2:0].push({matrix:obj.matrix.clone(),color});
   }
  }
 }
 sets.forEach((items,variant)=>{
  const shape=new T.Shape(),chip=variant===1?.045:.012;
  shape.moveTo(-.5+chip,-.5);shape.lineTo(.48,-.5);shape.lineTo(.5,-.46);shape.lineTo(.5,.46);shape.lineTo(.47,.5);if(variant===2){shape.lineTo(.2,.5);shape.lineTo(.13,.45);shape.lineTo(.06,.5);}shape.lineTo(-.48,.5);shape.lineTo(-.5,.46);shape.lineTo(-.5,-.5+chip);shape.closePath();
  const geo=new T.ExtrudeGeometry(shape,{depth:.7,bevelEnabled:true,bevelSize:.012,bevelThickness:.15,bevelSegments:1,steps:1});geo.translate(0,0,-.35);

  const sections=new Map(),shared=window.courtyardClay.shade(geo);
  for(const item of items){
   const m=item.matrix.elements,key=Math.floor(m[12]/7)+','+Math.floor(m[14]/7);
   if(!sections.has(key))sections.set(key,[]);
   sections.get(key).push(item);
  }
  for(const [key,items] of sections){
  const mesh=new T.InstancedMesh(shared,mat,items.length);mesh.name='masonry-bricks-'+variant+'-'+key;
  items.forEach((item,i)=>{mesh.setMatrixAt(i,item.matrix);mesh.setColorAt(i,item.color);});mesh.receiveShadow=true;mesh.castShadow=false;mesh.computeBoundingSphere();mesh.frustumCulled=true;scene.add(mesh);
  }
 });
 return {walls:wallMeshes.length,bricks:sets.reduce((n,a)=>n+a.length,0)};
};
