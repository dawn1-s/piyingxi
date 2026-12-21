'use strict';
window.CourtyardDomestic=function({scene,wood,metal,colliders}){
 const T=THREE;let seed=162;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const mat=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.85,...extra});

 const speckle=document.createElement('canvas');speckle.width=512;speckle.height=256;
 const ctx=speckle.getContext('2d'),rng=window.courtyardClay.random(1542);
 ctx.fillStyle='#e4e1d5';ctx.fillRect(0,0,512,256);
 for(let j=0;j<17000;j++){
  ctx.fillStyle=j%5?'#59422a20':'#ffffff58';ctx.fillRect(rng()*512,rng()*256,1+rng()*3,.4+rng()*1.4);
 }
 for(let j=0;j<90;j++){
  ctx.fillStyle='#8e6d4529';ctx.fillRect(rng()*512,220+rng()*36,1+rng()*9,rng()*15);
 }
 const zinc=new T.CanvasTexture(speckle);zinc.colorSpace=T.SRGBColorSpace;
 const pail=mat('#c2c8c7',{map:zinc,bumpMap:zinc,bumpScale:.006,roughness:.48,metalness:.22});
 const iron=mat('#687472',{map:zinc,roughness:.51,metalness:.16});
 const straw=mat('#9d8358'),binding=mat('#6a5237'),rim=mat('#a2a49e',{metalness:.65,roughness:.4});
 function mesh(g,m,parent,pos=[0,0,0]){const o=new T.Mesh(g,m);o.position.set(...pos);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function tube(parent,points,r,m){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),12,r,5,false),m,parent);}
 function group(name,x,y,z){const g=new T.Group();g.name=name;g.position.set(x,y,z);scene.add(g);return g;}
 function bucket(x,z){const g=group('detailed-water-bucket',x,.035,z);
  const points=[[.15,0],[.17,.018],[.225,.35],[.228,.37],[.211,.375],[.207,.35],[.158,.036],[0,.036]].map(p=>new T.Vector2(...p));
  const geo=new T.LatheGeometry(points,48);const pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){const xx=pos.getX(i),yy=pos.getY(i),zz=pos.getZ(i),a=Math.atan2(zz,xx);const dent=1-.022*Math.exp(-Math.pow((a-.7)*5,2))*Math.sin(yy/.375*Math.PI);pos.setXYZ(i,xx*dent,yy,zz*dent);}geo.computeVertexNormals();mesh(geo,pail,g);
  for(const y of [.035,.11,.29,.37]){const radius=.17+y*.15;const ring=mesh(new T.TorusGeometry(radius,.009,8,48),rim,g,[0,y,0]);ring.rotation.x=Math.PI/2;}
  const handle=[];for(let i=0;i<=20;i++){const a=i*Math.PI/20;handle.push([Math.cos(a)*.214,.32+Math.sin(a)*.25,0]);}tube(g,handle,.008,rim);

  const grip=mesh(new T.CylinderGeometry(.018,.018,.151,20),wood,g,[0,.564,0]);grip.rotation.z=Math.PI/2;
  for(const k of [-1,1]){
   mesh(new T.BoxGeometry(.009,.085,.065),iron,g,[k*.217,.315,0]);
   const pin=mesh(new T.CylinderGeometry(.012,.012,.03,16),rim,g,[k*.222,.321,0]);pin.rotation.z=Math.PI/2;
   const hoop=mesh(new T.TorusGeometry(.018,.004,6,18),rim,g,[k*.223,.332,0]);hoop.rotation.y=Math.PI/2;
   const end=mesh(new T.TorusGeometry(.017,.0035,6,18),iron,g,[k*.073,.562,0]);end.rotation.y=Math.PI/2;
  }
  const water=mesh(new T.CircleGeometry(.181,48),mat('#709295',{metalness:.08,roughness:.17,transparent:true,opacity:.82,emissive:'#1e292c'}),g,[0,.16,0]);water.name='pail-water';water.castShadow=false;water.rotation.x=-Math.PI/2;
  for(let j=0;j<3;j++){
   const pts=[];for(let i=0;i<=12;i++){const a=.3+i*.11+j*1.56;pts.push([.173*Math.cos(a),.161,.173*Math.sin(a)])}
   tube(g,pts,.0016,rim);
  }
  colliders.push({x,z,w:.48,d:.48});return g;
 }

 function broom(x,z){
  const g=group('bound-straw-broom',x,.023,z);
  const fibres=[straw,mat('#b78d50'),mat('#96703c'),mat('#c8a065'),mat('#775431')];
  tube(g,[[0,.29,0],[-.061,.85,.143],[-.134,1.54,.362]],.021,wood);
  for(let i=0;i<208;i++){
   const u=rng()-.5,d=(rng()-.5)*.104;
   const o=tube(g,[[u*.438+.015*Math.sin(i),rng()*.028,d],[u*.38,.122,d+.022],[u*.151-.014,.35,d*.77+.024],[u*.086-.033,.51+rng()*.046,d*.55+.054]],.0022+rng()*.0024,fibres[i%5]);o.castShadow=false;
  }
  for(let j=0;j<3;j++)for(let n=0;n<3;n++){
   const y=.276+j*.088+n*.008;
   const o=mesh(new T.TorusGeometry(.049,.0045,6,24),j===1?iron:binding,g,[-.009-.01*j,y,.022+.011*j]);
   o.rotation.x=Math.PI/2;o.scale.set(2.26-j*.43,1.05-j*.057,1);
  }
  for(let i=0;i<6;i++)tube(g,[[-.121,1.398+i*.012,.324+i*.003],[-.124,1.405+i*.012,.329+i*.003]],.023,binding);
  colliders.push({x,z,w:.6,d:.32});return g;
 }
 function dustpan(x,z){
  colliders.push({x,z,w:.42,d:.45});const g=group('folded-metal-dustpan',x,.021,z);
  mesh(new T.BoxGeometry(.393,.009,.414),iron,g,[0,.008,0]);
  mesh(new T.BoxGeometry(.402,.006,.034),rim,g,[0,.007,-.213]);
  for(const k of [-1,1]){
   const side=new T.Shape();side.moveTo(-.199,.013);side.lineTo(.202,.013);side.lineTo(.202,.127);side.quadraticCurveTo(-.128,.103,-.199,.013);
   const cheek=mesh(new T.ExtrudeGeometry(side,{depth:.006,bevelEnabled:false}),iron,g,[k*.193,.001,0]);cheek.rotation.y=-Math.PI/2;
   tube(g,[[k*.194,.015,-.203],[k*.194,.074,-.084],[k*.194,.128,.2]],.0055,rim);
   tube(g,[[k*.163,.075,.192],[k*.076,.137,.189],[0,.255,.224]],.008,iron);
   mesh(new T.SphereGeometry(.009,8,6),rim,g,[k*.16,.077,.19]);
  }
  mesh(new T.BoxGeometry(.395,.12,.012),iron,g,[0,.068,.201]);
  tube(g,[[0,.083,.192],[0,.45,.268],[0,.68,.348]],.018,wood);
  tube(g,[[0,.53,.295],[0,.61,.32],[0,.68,.348]],.024,binding);return g;
 }
 function photograph(x,y,z){const g=group('framed-rehearsal-illustration',x,y,z);const c=document.createElement('canvas');c.width=512;c.height=384;const ctx=c.getContext('2d');
  ctx.fillStyle='#9b8b70';ctx.fillRect(0,0,512,384);ctx.fillStyle='#3e382f';ctx.fillRect(24,25,464,280);ctx.fillStyle='#c0b494';ctx.fillRect(63,47,386,193);ctx.strokeStyle='#5b5141';ctx.lineWidth=4;
  for(let i=0;i<3;i++){const x=150+i*105;ctx.fillStyle='#625440';ctx.beginPath();ctx.arc(x,105-i*8,15,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(x-12,120);ctx.lineTo(x-24,196);ctx.lineTo(x+25,196);ctx.lineTo(x+10,120);ctx.fill();ctx.beginPath();ctx.moveTo(x-10,135);ctx.lineTo(x-35,156);ctx.lineTo(x-49,131);ctx.moveTo(x+10,132);ctx.lineTo(x+37,148);ctx.lineTo(x+49,120);ctx.stroke();}
  for(let i=0;i<11;i++){ctx.fillStyle=i%2?'#71634e':'#554a3b';ctx.beginPath();ctx.arc(45+i*43,283+(i%3)*5,17,0,Math.PI*2);ctx.fill();}
  ctx.fillStyle='#473d32';ctx.font='23px KaiTi,serif';ctx.fillText('排练留影 · 场景插画',126,345);
  for(let i=0;i<1200;i++){ctx.fillStyle=i%2?'#ffffff0a':'#0000000a';ctx.fillRect(rand()*512,rand()*384,1,1);}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
  if(typeof Image!=='undefined'&&window.CourtyardPhoto){const im=new Image();im.onload=()=>{ctx.fillStyle='#c8b799';ctx.fillRect(0,0,512,384);ctx.filter='sepia(.6) saturate(.55) brightness(1.22)';ctx.drawImage(im,20,20,472,310);ctx.filter='none';ctx.fillStyle='#514331';ctx.font='21px KaiTi,serif';ctx.fillText('小院留影 · 原创场景',132,360);t.needsUpdate=true;};im.src=window.CourtyardPhoto;}
  mesh(new T.BoxGeometry(.79,.62,.035),wood,g);
  mesh(new T.PlaneGeometry(.70,.53),mat('#fff2d6',{map:t}),g,[0,0,.023]);
  for(const x of [-.38,.38])mesh(new T.BoxGeometry(.028,.62,.045),wood,g,[x,0,.025]);for(const y of [-.295,.295])mesh(new T.BoxGeometry(.79,.028,.045),wood,g,[0,y,.025]);
  tube(g,[[-.25,.31,-.01],[0,.46,-.014],[.25,.31,-.01]],.003,binding);const nail=mesh(new T.CylinderGeometry(.008,.008,.10,8),metal,g,[0,.46,-.035]);nail.rotation.x=Math.PI/2;g.rotation.y=Math.PI;return g;
 }
 return {bucket,broom,dustpan,photograph};
};

// A courtyard ginkgo. All branch and leaf placement is deterministic across saves.
window.buildAutumnTree=function(scene){
 const T=THREE, V=(...p)=>new T.Vector3(...p),rng=window.courtyardClay.random(110421),tau=Math.PI*2;
 const random=(lo,hi)=>lo+(hi-lo)*rng(),pick=a=>a[Math.floor(rng()*a.length)];
 const origin=V(-4.2,0,8.6),clock={value:0};
 // Fissures wander along the grain, with a separate seed for seasonal colour.
 const grain=window.courtyardClay.random(117),pixels=new Uint8ClampedArray(256*512*4);
 for(let y=0;y<512;y++)for(let x=0;x<256;x++){
  const t=y*tau/512,u=x+3.1*Math.sin(t*2+x*.05)+1.25*Math.sin(t*7+x*.12)+grain()*.92;
  const crack=Math.pow(.5+.5*Math.sin(u*.54+Math.sin(u*.22+t)),7);
  const v=157-77*crack+19*Math.cos(u*.16)+12*Math.sin(u*2.96+t*4)+(grain()-.5)*53;
  pixels.set([v,v*.86,v*.71,255],(y*256+x)*4);
 }
 const ridges=new T.DataTexture(new Uint8Array(pixels.buffer),256,512,T.RGBAFormat);
 ridges.wrapS=ridges.wrapT=T.RepeatWrapping;ridges.magFilter=T.LinearFilter;ridges.minFilter=T.LinearMipmapLinearFilter;ridges.generateMipmaps=true;ridges.colorSpace=T.SRGBColorSpace;ridges.needsUpdate=true;
 const bark=new T.MeshStandardMaterial({map:ridges,bumpMap:ridges,bumpScale:.008,roughness:.99,emissive:'#594431',emissiveMap:ridges});
 window.courtTreeBark=bark;window.courtForks=[];
 const twigs=new T.MeshLambertMaterial({color:'#62422a'});
 const twigParts=[],leaves=[],temp=new T.Object3D();
 function twig(a,b,rad){
  const v=b.clone().sub(a);
  temp.position.lerpVectors(a,b,.5);temp.scale.set(rad,v.length()+.003,rad);
  temp.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());temp.updateMatrix();twigParts.push(temp.matrix.clone());
 }
 function limb(points,r0,r1){
  const curve=new T.CatmullRomCurve3(points),n=r0>.13?42:r0>.04?24:6,m=r0>.13?46:r0>.04?18:6;
  const geo=new T.TubeGeometry(curve,n,1,m,false),p=geo.attributes.position,uv=geo.attributes.uv;
  for(let i=0;i<=n;i++){
   const t=i/n,axis=curve.getPointAt(t),radius=(r1+(r0-r1)*Math.pow(1-t,1.16))*(r0>.13?1:1+.32*Math.exp(-Math.pow((t-.103)*10,2)));
   for(let j=0;j<=m;j++){
    const k=i*(m+1)+j,a=j*tau/m;
    const ridge=.53*Math.cos(13*a+t*7)+.29*Math.sin(a*19-t*4)+.18*Math.cos(a*8+t*11);
    const point=V().fromBufferAttribute(p,k).sub(axis).multiplyScalar(radius*(1+.087*ridge+.055*Math.sin(5*a+3*t))).add(axis);
    p.setXYZ(k,...point.toArray());uv.setXY(k,j/m,t*(r0>.13?3.6:1.12));

   }
  }
  geo.computeVertexNormals();

  if(r0>.13||r0>.049&&r0<.079){
   const path=[];
   for(let j=0;j<=n;j++){
    const f=j/n;path.push([curve.getPointAt(f),Math.max(r0>.07?.011:.021,r1+(r0-r1)*Math.pow(1-f,1.16))]);
   }
   window.courtForks.push(path);geo.dispose();return curve;
  }
  const piece=new T.Mesh(geo,bark);piece.castShadow=piece.receiveShadow=true;scene.add(piece);
  return curve;
 }
 const trunk=limb([[0,.28,0],[-.065,.64,.01],[-.12,1.55,.06],[.075,2.46,.025],[.14,3.15,-.08],[.03,4.1,-.12],[.18,5.1,.1],[.31,6.1,.03],[.2,7.04,.18]].map(a=>origin.clone().add(V(...a))),.246,.018);
 for(let i=0;i<9;i++){
  const a=i*2.4,root=(r,y)=>origin.clone().add(V(Math.cos(a)*r,y,Math.sin(a)*r));
  limb([root(.11,.68),root(.214,.407),root(.365,.318),root(random(.45,.59),.291)],.078,.009);
 }
 function limit(p){
  p.x=Math.max(-5.04-Math.max(0,p.y-4.23)*.66,p.x);
  p.z=Math.min(11.35,p.z);return p;
 }
 const palette=['#efac19','#ffcb21','#f5b421','#facd35','#ffdf58','#f6bf22','#d8920d'];
 function sprig(a,b){
  twig(a,b,.006);
  const angle=rng()*tau;
  for(let j=0;j<5;j++){
   const stem=a.clone().lerp(b,.17+j*.205);
   for(let k=0;k<5;k++){
    const theta=angle+j*2.4+k*tau/5+random(-.32,.32);
    const tilt=random(-.75,.95),size=random(.078,.135);
    temp.position.copy(stem);
    temp.rotation.set(tilt,theta,random(-.78,.78),'YXZ');
    temp.scale.set(size*random(.82,1.15),size,size);temp.updateMatrix();
    const radius=Math.hypot(stem.x-origin.x,stem.z-origin.z);
    const bright=random(.69,1.09)*Math.min(1,.37+.28*radius+.12*(stem.y-3));
    leaves.push([temp.matrix.clone(),new T.Color(pick(palette)).multiplyScalar(bright)]);
   }
  }
 }
 for(let i=0;i<24;i++){
  const t=.284+i*.0296,start=trunk.getPointAt(t),angle=i*2.4+.37;
  const span=(1.96-Math.max(0,t-.53)*3)*random(.77,1.15);
  const step=(a,r,h)=>V(Math.cos(a)*r,h,Math.sin(a)*r);
  const reach=step(angle,span,random(.54,1.17));
  if(reach.x<0&&start.y<4)reach.x*=.26;
  const at=(v,h)=>limit(start.clone().addScaledVector(reach,v).add(V(.09*Math.sin(v*4),h,.071*Math.sin(v*5))));
  const arm=limb([start,at(.24,.15),at(.61,-.065),at(1,0)],.071-.041*t,.009);
  for(let j=0;j<7;j++){
   const a=angle+(j%2?1:-1)*random(.48,1.31),base=arm.getPointAt(.32+j*.11);
   const tip=limit(base.clone().add(step(a,random(.32,.79),random(.16,.88))));
   const mid=limit(base.clone().lerp(tip,.52).add(step(a+.75,.12,-.057)));
   limb([base,mid,tip],.021,.004);
   for(let k=0;k<6;k++){
    const u=k*.19,from=u<.5?base.clone().lerp(mid,u*2):mid.clone().lerp(tip,u*2-1);
    const to=limit(from.clone().add(step(a+2.4*k,random(.23,.46),random(-.16,.41))));
    sprig(from,to);
   }
  }
 }
 const fine=new T.InstancedMesh(new T.CylinderGeometry(.45,1,1,5,1,true),twigs,twigParts.length);
 twigParts.forEach((matrix,i)=>fine.setMatrixAt(i,matrix));fine.name='ginkgo-twigs';scene.add(fine);
 // Fan blade with radial ridges, a cleft, a wavy rim and a narrow petiole.
 function fan(n){
  const xyz=[],uv=[],idx=[],colors=[];
  for(let j=0;j<=n;j++){
   const f=j/n,u=2*f-1,a=u*1.03,edge=.752+.022*Math.sin(j*4.1)-.159*Math.exp(-u*u*110);
   for(const t of [0,1]){
    const r=t?edge:.013;
    xyz.push(Math.sin(a)*r,.02+t*(.115*u*u+.036*Math.sin(j*2.5)),.303+Math.cos(a)*r);
    uv.push(f,t);colors.push(t?1:.64,t?1:.57,t?.96:.45);
   }
   if(j<n){const b=2*j;idx.push(b,b+1,b+3,b,b+3,b+2);}
  }
  const k=xyz.length/3;
  xyz.push(-.009,0,0,.009,0,0,.014,.02,.319,-.014,.02,.319);idx.push(k,k+2,k+1,k,k+3,k+2);
  uv.push(0,0,1,0,1,1,0,1);for(let i=0;i<4;i++)colors.push(.68,.51,.4);
  const g=new T.BufferGeometry();
  for(const [name,values,size] of [['position',xyz,3],['uv',uv,2],['color',colors,3]])g.setAttribute(name,new T.Float32BufferAttribute(values,size));
  g.setIndex(idx);g.computeVertexNormals();return g;
 }
 function gold(wind,light){
  const m=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
  m.customProgramCacheKey=()=> 'november'+wind+light;
  m.onBeforeCompile=sh=>{
   sh.uniforms.treeTime=clock;
   sh.vertexShader='varying vec2 bladeUv;\n'+sh.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n bladeUv=uv;');
   sh.fragmentShader='varying vec2 bladeUv;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float rib=abs(fract(bladeUv.x*23.)-.5);
   diffuseColor.rgb*=1.-.18*(1.-smoothstep(.012,.072+fwidth(bladeUv.x)*2.,rib))*(1.-smoothstep(.006,.034,fwidth(bladeUv.x)));
   diffuseColor.rgb*=1.-.14*smoothstep(.91,1.,bladeUv.y);`);
   if(wind)sh.vertexShader='uniform float treeTime;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vec3 base=instanceMatrix[3].xyz;
    float flutter=sin(dot(base,vec3(5.6,2.8,7.7))+treeTime*4.2);
    transformed.y+=position.z*(.19*flutter+.13*sin(base.x*2.+treeTime*2.));
    transformed.x+=position.z*.067*sin(base.z*3.+treeTime*3.);`);
   sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    totalEmissiveRadiance+=diffuseColor.rgb*float(${light});`);
  };
  return m;
 }
 const crown=new T.InstancedMesh(fan(10),gold(true,.33),leaves.length);
 crown.name='golden-ginkgo';crown.castShadow=true;crown.receiveShadow=true;scene.add(crown);
 leaves.forEach(([m,c],i)=>{crown.setMatrixAt(i,m);crown.setColorAt(i,c);});
 const detail=fan(26),fallen=new T.InstancedMesh(detail,gold(false,.21),125);
 fallen.name='curled-veined-leaves';fallen.receiveShadow=true;scene.add(fallen);
 const clear=(x,z)=>x> -5.19&&x<-.52&&z>5.35&&z<11.55&&(Math.abs(x+4.2)>.85||Math.abs(z-8.6)>.85)&&!(x> -3.59&&x< -2.19&&z>7.27&&z<9.39);
 function landing(){
  for(;;){
   const a=rng()*tau,r=random(.9,3.35),x=-4.01+r*Math.cos(a),z=8.6+r*Math.sin(a);
   if(clear(x,z))return V(x,.022,z);
  }
 }
 for(let i=0;i<fallen.count;i++){
  const site=landing();
  temp.position.copy(site);temp.rotation.set(random(-.042,.013),rng()*tau,random(-.066,.066),'YXZ');
  temp.scale.setScalar(random(.081,.134));temp.updateMatrix();
  fallen.setMatrixAt(i,temp.matrix);fallen.setColorAt(i,new T.Color(pick(palette)).multiplyScalar(random(.52,.97)));
 }
 const drift=new T.InstancedMesh(detail,gold(false,.43),11);
 drift.name='fluttering-leaves';drift.frustumCulled=false;scene.add(drift);
 const paths=Array.from({length:drift.count},(_,i)=>{
  let start,end;
  do{
   start=V().setFromMatrixPosition(pick(leaves)[0]);
   end=V(start.x+random(.51,1.26),.023,start.z+random(-.75,.58));
  }while(!clear(end.x,end.z)||start.x< -5||start.x> -1.6||start.y<3.1);
  drift.setColorAt(i,new T.Color(pick(palette)));
  return {start,end,duration:random(10,17),offset:rng(),size:random(.093,.143)};
 });
 return function tick(ms){
  const t=ms*.001;clock.value=t;
  paths.forEach(({start,end,duration,offset,size},i)=>{
   const age=(t/duration+offset)%1,p=Math.min(1,age*2.12),s=Math.sin(Math.PI*p);
   temp.position.lerpVectors(start,end,p);
   temp.position.x+=s*.26*Math.sin(15*p+i);temp.position.z+=s*.23*Math.cos(11*p+i);
   temp.position.y+=s*.087*Math.cos(p*17);
   temp.rotation.set(s*1.4*Math.sin(i+p*19),p*8+i,s*1.12*Math.sin(i+p*14),'YXZ');
   temp.scale.setScalar(size*Math.min(1,age*42,Math.max(0,(.81-age)*8)));temp.updateMatrix();drift.setMatrixAt(i,temp.matrix);
  });
  drift.instanceMatrix.needsUpdate=true;
 };
};
