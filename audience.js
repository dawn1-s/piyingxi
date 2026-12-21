'use strict';
// The local forward axis is -Z. Each point is in metres in a guest's own rig.
window.CourtAudience=function(scene,audio){
 const T=THREE, pi=Math.PI, {sin,cos}=Math;
 const clamp=t=>Math.min(1,Math.max(0,t)),smooth=t=>(t=clamp(t),t*t*(3-2*t));
 const root=new T.Group();root.name='胡同街坊';root.visible=false;scene.add(root);
 const V=(...v)=>new T.Vector3(...v),C=c=>new T.Color(c),mix=(a,b,t)=>a+(b-a)*t;
 const people=[],bones=[],pos=[],col=[],idx=[],weights=[],jointIDs=[],micro=[],weave=[],grids=[];
 let seed=7643;
 const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 let bindCloth=null,detail=false,meta=null,hairMode=false;const reg=[];
 function joint(parent,x=0,y=0,z=0){
  const j=new T.Bone();parent.add(j);j.position.set(x,y,z);j.userData.slot=bones.length;bones.push(j);return j
 }
 // Build coloured surfaces in local joint space. Correct winding before merging.
 function grid(parent,nu,nv,paint,fn,wrap=false,fabric=0,reverse=false){
  const tris=detail?micro:idx;
  const base=pos.length/3,slot=parent.userData.slot;
  const tint=typeof paint==='function'?null:C(paint);
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
   const u=i/nu,v=j/nv,p=fn(u,v),c=tint||paint(u,v,p);
   pos.push(p.x,p.y,p.z);col.push(c.r,c.g,c.b);
   reg.push(...(meta?meta(p,u,v):hairMode?[u,v,0,0]:[0,0,0,0]));weave.push(p.x,p.y,p.z,hairMode?-1:fabric);jointIDs.push(slot,0,0,0);weights.push(1,0,0,0);
   if(bindCloth)bindCloth(p,jointIDs.length-4);
   if(i&&j){
    const n=pos.length/3-1,b=n-nu-1;
    if(reverse)tris.push(b-1,n,b,b-1,n-1,n);else tris.push(b-1,b,n,b-1,n,n-1)
   }
  }
  if(wrap)grids.push([base,nu,nv])
 }
 function ball(parent,c,x,y,z,w,h,d,tilt=0,n=10){
  grid(parent,n,Math.ceil(n*.7),c,(u,v)=>{
   const a=2*pi*u,b=(v-.5)*3.1414,xx=sin(a)*cos(b)*w,yy=sin(b)*h;
   return V(x+xx*cos(tilt)-yy*sin(tilt),y+yy*cos(tilt)+xx*sin(tilt),z+cos(a)*cos(b)*d)
  },true)
 }
 function cord(j,c,r,points,n=6,sides=5){
  const path=new T.CatmullRomCurve3(points.map(p=>p.isVector3?p:V(...p)));
  const frames=path.computeFrenetFrames(n,false),centers=path.getSpacedPoints(n);
  grid(j,sides,n,c,(u,v)=>{
   const k=Math.round(v*n),a=2*pi*u,w=typeof r==='function'?r(v):r;
   return centers[k].clone().addScaledVector(frames.normals[k],w*cos(a)).addScaledVector(frames.binormals[k],w*sin(a))
  },true)
 }
 function section(rings,y){
  let n=0;while(n<rings.length-2&&y>rings[n+1][0])n++;
  const a=rings[Math.max(n-1,0)],b=rings[n],c=rings[n+1],d=rings[Math.min(n+2,rings.length-1)],t=clamp((y-b[0])/(c[0]-b[0]));
  const out=[];
  for(let i=1;i<b.length;i++){
   const k=c[i]-b[i],dy=c[0]-b[0];
   const p=(c[i]-a[i])*dy/(c[0]-a[0]),q=(d[i]-b[i])*dy/(d[0]-b[0]);
   out.push(b[i]+t*(p+t*(3*k-2*p-q+t*(p+q-2*k))))
  }
  return out
 }
 function knit(j,c,rings,fold=.002,n=22,rows=25,fabric=1){
  rings.forEach(r=>{if(r.length===3)r.push(0)});const dye=C(c);
  function point(a,v,raise=0){
   const y=mix(rings[0][0],rings.at(-1)[0],v),[w,d,z=0]=section(rings,y);
   const f=fold*(.37*sin(7*a+3*v)+.49*sin(3*a+v*21)+sin(42*v+2.7*sin(a*2+v*8))*(.63+.4*cos(a*3)))*Math.sqrt(Math.max(0,sin(v*pi)));
   return V((w+f+raise)*sin(a),y,z-(d+f+raise)*cos(a))
  }
  grid(j,n,rows,(u,v)=>dye.clone().multiplyScalar(.95+.05*cos(6*pi*u+v*18)+.035*sin(v*91+sin(5*pi*u))-.17*Math.exp(-v*16)),
   (u,v)=>point(2*pi*u,v),true,fabric,true);
  return point
 }
 // Cloth coordinates are local to an unbent panel. Signed registration codes keep
 // cloth and portraits in the same skinned draw, including stitches and trim.
 function panel(i,zone,fn){
  meta=(p,u,v)=>[...fn(p,u,v),-(1+8*i+zone)]
 }
 const bell=x=>Math.exp(-x*x);
 // One-sided fabric ridges with a broader trough and a soft, broken end.
 function crease(t){return bell(t)-.64*bell((t-1.32)*.82)}
 function tailoredLimb(upper,lower,parent,k,i,color,leg){
  const left=k<0,b=leg?.447:.289,len=leg?.869:.572;
  const knitwear=[0,4,6].includes(i),hood=[1,2,6].includes(i);
  const cloth=leg?2:knitwear?3:hood?1:2;
  const radius=leg?[1.03,1,.94,1.07,1.02,1.11,.96,1.04][i]:[1.03,1.04,.99,.98,1.06,1.09,1.04,1][i];
  const rings=leg?[
   [-.865,.056,.063],[-.855,.069,.069],[-.833,.067,.072],[-.795,.07,.074],[-.71,.065,.069],
   [-.59,.071,.076],[-.493,.07,.077],[-.447,.073,.076],[-.41,.073,.076],[-.32,.076,.081],[-.21,.086,.094],[-.11,.091,.101],[-.03,.092,.104],[.044,.078,.08],[.074,.014,.015]
  ]:[
   [-.571,.035,.036],[-.565,.044,.044],[-.528,.046,.048],[-.516,.056,.057],[-.491,.062,.066],[-.461,.057,.062],
   [-.387,.061,.068],[-.342,.064,.068],[-.287,.067,.071],[-.246,.068,.073],[-.19,.067,.073],
   [-.125,.072,.079],[-.065,.073,.085],[-.01,.074,.088],[.022,.064,.08],[.045,.045,.06],[.058,.023,.03],[.062,.003,.006]
  ];
  const top=rings.at(-1)[0],base=rings[0][0],phase=1.47*i+2.1*k;
  const stitch=C(color).multiplyScalar(1.47),shadow=C(color).multiplyScalar(.51);
  const ripples=[];
  for(const [center,a,span,slant,strength]of [
   [-len+.087,1.7*k,1.94,.027,.007],[-len+.112,-.38*k,1.86,-.021,.006],[-len+.145,-1.9*k,1.6,.036,.005],
   [-b-.088,2.9,1.67,-.046,.006],[-b+.056,1.61*k,1.88,.043,.005],[-b-.037,-1.7*k,1.5,.035,.007],
   [-.073,.51*k,2.2,-.065,.006],[-.11,2.6*k,1.9,.034,.005],[-.16,1.27*k,1.58,-.063,.004]
  ])ripples.push([center+.027*(rng()-.5),a+.6*(rng()-.5),span,slant*(.84+.32*rng()),strength*(.73+.62*rng())]);
  function surface(a,y,raise=0){
   const [w,d]=section(rings,y),x=sin(a),z=-cos(a);
   let f=.0015*sin(6*a+13*y+phase)+.0012*sin(4*a-7*y);
   for(const [h,c,span,slant,amp] of ripples){
    const along=sin(a-c),off=y-h-slant*along-.011*(1-cos(a-c));
    if(Math.abs(off)<.061)f+=amp*crease(off/.012)*smooth(1-(1-cos(a-c))/span)
   }
   const cuff=smooth((y-base-.035)/.044)*smooth((top-y)/.047);
   f=f*cuff+(1-cuff)*.0007*sin(24*a);
   const drape=leg?0:-k*.025*smooth((y+.014)/.079);
   return V(drape+x*(radius*w+f+raise),y,z*(radius*d+f+raise))
  }
  function fold(p){
   const d=p.y+b,a=Math.atan2(p.x,-p.z)+(leg?pi:0);
   const face=.5+.5*cos(a);
   const s=.031*sin(a*k+.23*i),t=.007*cos(2*a+phase);
   return .012*(.12+face*.88)*(crease((d-.036+s+t)/.013)+.9*crease((d+.042-s*.76)/.013)
     +.62*crease((d-.083-s)/.013)+.78*crease((d+.095+t*.7+.027*sin(a))/.016))
    +.004*crease((d+.14+.035*sin(2*a+phase))/.015)
  }
  bindCloth=(p,slot)=>{
   const below=smooth((.083-p.y-b)/.166),above=leg?0:.9*smooth((p.y+.053)/.104);
   jointIDs[slot+1]=(below>0?lower:parent).userData.slot;weights[slot+1]=above+below;weights[slot]=1-above-below
  };
  panel(i,(leg?3:1)+(left?0:1),(p,u,v)=>[u*(cloth===3?2:1.4),v*(leg?2.7:2),fold(p)]);
  const dye=C(color),length=top-base;
  grid(upper,32,leg?78:70,(u,v,p)=>{
   const y=p.y,a=2*pi*u,tone=.96+.038*sin(5*a+3*v+phase)+.021*cos(14*v+phase);
   const seam=.18*bell((y-base-(leg?.019:.043))/.005)+.12*bell((y-base)/.014);
   return dye.clone().multiplyScalar((tone-seam)*(1-.21*smooth((y+.1)/.14)*(.5-.5*k*sin(a))))
  },(u,v)=>surface(2*pi*u,base+length*v),true,cloth,true);
  const edge=(a,y)=>surface(a,y,.0015);
  cord(upper,shadow,.00165,Array.from({length:51},(_,n)=>edge(k*(1.55+.09*sin(n*.098)),mix(base+.022,top-.034,n/50))),50,4);
  for(const h of [base+.008,base+(leg?.019:.042)])cord(upper,stitch,.0011,Array.from({length:35},(_,n)=>edge(n*pi/17,h)),34,4);
  if(!leg){
   const cuffH=base+.041;
   if(hood||knitwear)grid(upper,84,6,(u,v)=>dye.clone().multiplyScalar(.76+.24*cos(84*pi*u)),(u,v)=>surface(u*2*pi,mix(base+.002,cuffH,v),.0018+.0011*cos(84*pi*u)),true,3,true);
   else{
    grid(upper,7,6,stitch,(u,v)=>surface(k*(.95+1.18*u),base+.006+.03*v,.0028),false,2);
    ball(upper,0x44322a,...surface(1.24*k,base+.021,.005).toArray(),.004,.006,.006)
   }
  }
  meta=bindCloth=null
 }
 function finishMesh(){
  const geom=new T.BufferGeometry();
  const attr=(name,array,size)=>geom.setAttribute(name,new T.Float32BufferAttribute(array,size));
  attr('position',pos,3);attr('color',col,3);attr('weave',weave,4);attr('registration',reg,4);reg.length=0;
  const regular=idx.length;geom.setIndex(idx.concat(micro));geom.computeVertexNormals();
  const N=geom.attributes.normal;
  for(const [start,u,v]of grids)for(let k=0;k<=v;k++){
   const i=start+k*(u+1),n=V().fromBufferAttribute(N,i).add(V().fromBufferAttribute(N,i+u)).normalize();
   N.setXYZ(i,n.x,n.y,n.z);N.setXYZ(i+u,n.x,n.y,n.z)
  }
  root.updateMatrixWorld(true);
  for(let i=0;i<pos.length/3;i++){
   const m=bones[jointIDs[4*i]].matrixWorld,p=V().fromBufferAttribute(geom.attributes.position,i).applyMatrix4(m);
   geom.attributes.position.setXYZ(i,p.x,p.y,p.z);
   const n=V().fromBufferAttribute(N,i).transformDirection(m);N.setXYZ(i,n.x,n.y,n.z)
  }
  geom.setAttribute('skinIndex',new T.Uint16BufferAttribute(jointIDs,4));attr('skinWeight',weights,4);
  const expression=people.map(p=>p.face.motion),mood=people.map(p=>p.face.mood);
  const lips=people.map(p=>p.face.landmarks);
  const photo=new T.Texture(),ready={value:0};
  if(window.NeighborPortraits&&typeof Image!=='undefined'){
   const image=new Image();image.onload=()=>{photo.image=image;photo.colorSpace=T.SRGBColorSpace;photo.needsUpdate=true;ready.value=1};
   image.src=window.NeighborPortraits
  }
  const drape=people.map(p=>p.drape),tension=people.map(p=>p.tension);
  const swatch=new T.Texture(),clothReady={value:0};
  if(window.NeighborWeave&&typeof Image!=='undefined'){
   const image=new Image();image.onload=()=>{swatch.image=image;swatch.needsUpdate=true;clothReady.value=1};image.src=window.NeighborWeave
  }
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.83,side:T.DoubleSide});
  mat.onBeforeCompile=sh=>{
   Object.assign(sh.uniforms,{drape:{value:drape},tension:{value:tension},swatch:{value:swatch},clothReady,castPhoto:{value:photo},portraitReady:ready,expression:{value:expression},mood:{value:mood},features:{value:lips}});
   sh.vertexShader=`
   attribute vec4 weave, registration;
   varying vec4 textile, portrait, response;
   varying vec3 behavior;
   uniform vec4 expression[8], mood[8], features[8],drape[8],tension[8];
   `+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    textile=weave; portrait=registration; response=vec4(0.);behavior=vec3(0.);
    if(registration.w<-.5){
     float code=-registration.w-1.;
     int who=int(floor(code/8.));
     float zone=code-8.*float(who);
     vec4 D=drape[who],B=tension[who];
     float h=weave.y;
     vec2 radial=normalize(weave.xz+vec2(.00001));
     if(zone<.5){
      float lift=mix(D.y,D.z,smoothstep(-.08,.08,weave.x));
      float pull=smoothstep(.15,.36,h)*smoothstep(.03,.17,abs(weave.x));
      float gather=1.-smoothstep(.09,.32,h);
      float fold=registration.z*(D.x*gather+lift*pull);
      transformed.xz+=radial*fold;
      transformed.y+=.014*lift*pull+.037*D.x*gather*(1.-smoothstep(-.11,.08,weave.z));
      transformed.z-=.014*D.x*gather*(1.-smoothstep(-.115,-.03,weave.z));
      behavior.x=fold*88.;
     }else if(zone<4.5){
      bool leg=zone>2.5;
      float bend=zone<1.5?B.x:zone<2.5?B.y:zone<3.5?B.z:B.w;
      float dist=h+(leg?.447:.289);
      float inside=.5+.5*radial.y*(leg?1.:-1.);
      float ring=1.-smoothstep(.004,.087,abs(dist));
      float fold=bend*registration.z;
      transformed.xz+=radial*(fold+.017*bend*ring*(1.-.6*inside));
      transformed.y-=bend*dist*ring*inside*.38;
      behavior.x=fold*82.;
     }else if(zone<5.5){
      transformed.x+=.018*D.w*registration.z;
      transformed.z-=.015*abs(D.w)*registration.z;
     }else if(zone<6.5){
      transformed.x+=.006*D.w*registration.z;
      transformed.z+=.002*D.w*registration.z;
     }else{
      transformed.x+=.011*D.w*registration.z;
      transformed.z-=.008*abs(D.w)*registration.z;
     }
    }
    if(registration.w>.5){
     int actor=int(floor((registration.w-1.)/8.));
     vec4 F=features[actor],E=expression[actor],M=mood[actor];
     float layer=registration.w-1.-8.*float(actor);
     float x=weave.x,y=weave.y,u=abs(x),span=F.x;
     float mid=16.+F.y*min(1.,(x/span)*(x/span));
     float lip=clamp(1.-(x/span)*(x/span),0.,1.);
     float mask=smoothstep(35.,71.,-weave.z);
     float jaw=(1.-smoothstep(-6.,35.,y))*(1.-smoothstep(24.,72.,u));
     float local=exp(-pow(abs((y-mid)/13.),2.));
     float opening=E.x*pow(lip,.73);
     float lower=(layer<.5?1.:0.);
     if(layer>1.5)lower=clamp(.5-(y-mid)/.79,0.,1.);
     float edge=local*opening*(2.35-13.4*lower);
     float smile=E.z*exp(-pow(abs((u-span)/14.),2.));
     float cheeks=exp(-pow(abs((u-43.)/24.),2.)-pow(abs((y-54.)/16.),2.));
     float eyebrows=exp(-pow(abs((u-32.)/25.),2.)-pow(abs((y-103.)/10.),2.));
     vec3 shift=vec3(
       x*local*(.075*E.z-.23*E.y+.042*M.x)*(1.-smoothstep(17.,42.,u)),
       edge-5.7*E.x*jaw+smile*local*4.3+3.8*M.y*eyebrows+2.8*E.z*cheeks,
       -3.25*E.y*lip*local+3.9*E.x*jaw-1.75*E.z*cheeks);
     transformed+=shift*mask*F.w;
     response=vec4(E.w,M.z,M.w,F.z);behavior=vec3(layer,E.x,E.z);
    }`);
   sh.fragmentShader=`
   varying vec4 textile, portrait, response;
   varying vec3 behavior;
   uniform sampler2D castPhoto;
   uniform float portraitReady,clothReady;
   uniform sampler2D swatch;
   `+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    if(textile.w>.5||textile.w<-.5){
     bool hair=textile.w<-.5;
     vec2 uv=portrait.xy;
     if(portrait.w==0.&&!hair)uv=vec2(textile.x+textile.z,textile.y)*3.4;
     vec2 tile=hair?vec2(1.,0.):(textile.w>2.5?vec2(0.):vec2(textile.w>1.5?1.:0.,1.));
     vec2 folded=1.-abs(mod(uv,2.)-1.);
     float grain=texture2D(swatch,.5*(tile+.035+.93*folded)).r;
     float fade=clothReady*(1.-smoothstep(.026,.19,length(fwidth(uv))));
     if(hair){
      diffuseColor.rgb*=mix(1.,clamp(.21+4.25*grain,.51,2.74),fade);
     }else{
      float shade=clamp(1.+behavior.x*.47,.55,1.27);
      diffuseColor.rgb*=shade*mix(1.,clamp(.27+1.54*grain,.5,1.62),fade);
     }
    }
    if(portrait.w>.5){
     if(behavior.x>1.5){
      if(behavior.y<.042)discard;
      diffuseColor.rgb*=.29+.7*smoothstep(.13,.73,behavior.y);
     }else if(portrait.z>.001){
      vec2 eye=vec2(abs(textile.x)-response.w,textile.y-81.);
      float iris=1.-smoothstep(4.2,9.,length(eye-vec2(0.,.55)));
      float blink=response.x;
      vec2 sampleUV=portrait.xy+iris*vec2(response.y/1774.,response.z/887.);
      vec3 tint=texture2D(castPhoto,sampleUV).rgb;
      float edge=1.-smoothstep(.78,1.18,length(eye/vec2(17.,6.6)));
      if(blink>.01&&edge>0.){
       float line=eye.y-.055*eye.x+.7+1.9*(1.-pow(abs(eye.x/16.),2.));
       float fold=1.-smoothstep(.36,1.15,abs(line));
       vec3 lid=texture2D(castPhoto,portrait.xy+vec2(0.,.021)).rgb;
       tint=mix(tint,lid*(.94-.72*fold),edge*blink);
      }
      float pores=fract(sin(dot(floor(textile.xy*2.65+textile.zz),vec2(67.153,39.11)))*47181.)-.5;
      float small=1.-smoothstep(.36,1.65,length(fwidth(textile.xy)));
      vec3 tone=tint*vec3(1.055,1.012,.965)*(1.+.093*pores*small);
      diffuseColor.rgb=mix(diffuseColor.rgb,tone,portrait.z*portraitReady);
     }
    }
    if(textile.w<-.5){
     float t=portrait.x*831.+sin(portrait.y*8.+portrait.x*12.)*2.1;
     float alias=1.-smoothstep(1.,4.,fwidth(t));
     diffuseColor.rgb*=1.+alias*.14*sin(t);
    }
   `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    if(portrait.w>.5&&portrait.z>.2){
     vec2 orb=vec2(abs(textile.x)-response.w,textile.y-81.);
     float wet=1.-smoothstep(.6,1.2,length(orb/vec2(13.,5.)));
     roughnessFactor=.59-.21*wet*(1.-response.x)-.076*(1.-smoothstep(1.,15.,abs(textile.x)));
    }else if(textile.w<-.5)roughnessFactor=.54;else if(textile.w>.5)roughnessFactor=textile.w>2.5?.94:.79;
   `).replace('#include <opaque_fragment>',`
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    if(portrait.w>.5&&portrait.z>.1)outgoingLight+=portrait.z*diffuseColor.rgb*vec3(.21,.147,.112)*(.8+rim);
    if(textile.w<-.5)outgoingLight+=vec3(.017,.014,.012)*rim;else if(textile.w>.5)outgoingLight+=diffuseColor.rgb*.13*rim;
    #include <opaque_fragment>`)
  };
  const mesh=new T.SkinnedMesh(geom,mat);root.add(mesh);mesh.name='街坊 · 合批骨骼';
  mesh.bind(new T.Skeleton(bones));mesh.boundingSphere=new T.Sphere(V(0,1,6),12.3);mesh.frustumCulled=true;
  // Omit individual hair strands at wide angles. The fitted scalp stays in all shots.
  const center=V(0,1,-3.6);
  mesh.onBeforeRender=(renderer,scene,camera)=>{
   geom.setDrawRange(0,time>27&&camera.position.distanceToSquared(center)>72?regular:Infinity)
  };
  mesh.receiveShadow=mesh.castShadow=true;
  pos.length=micro.length=idx.length=weights.length=jointIDs.length=col.length=weave.length=grids.length=0;
 }
 const data=[
 // seat x,z, height ratio, top, knitwear, pants, hair, coiffure
 [-3.74,-4.5,.96,0x933f35,0xe0b66b,0x36404b,0x251a1a,1],
 [3.73,-4.5,1.04,0x29536a,0xcad3ce,0x262833,0x161416,0],
 [-2.46,-4.5,.81,0xe2a233,0x82362c,0x305071,0x231720,2],
 [2.45,-4.5,.99,0x48504b,0x342922,0x312c2c,0x94908a,3],
 [-3.65,-2.8,.94,0x543954,0xcf8673,0x262433,0x5b5050,4],
 [3.75,-2.8,1.025,0xb37843,0x413526,0x424950,0x2b2022,0],
 [-2.42,-2.8,1.01,0x354e43,0xe4d7bb,0x2c2f38,0x1d1c20,0],
 [2.42,-2.8,.955,0xede1c9,0x519799,0x393b46,0x281c1a,1]
 ];
 function portrait(parent,i,skin,hair){
  const female=[0,2,4,7].includes(i),old=i===3||i===4,kid=i===2;
  const width=[.953,.939,1.04,1.015,1.05,1.084,.945,.927][i],jaw=[.93,.98,.94,1.04,.92,1.09,1,.88][i];
  const j=joint(parent,0,-.08,0),scale=kid?.00114:.001;j.scale.setScalar(scale);

  const skull=[[-32,1,1,63],[-29,21,23,61],[-22,37,40,50],[-12,49,55,37],[1,61,71,24],[20,70,82,14],[39,74,89,7],[64,79,96,1],[83,80,99,-2],[107,80,101,-4],[135,78,97,-6],[157,74,90,-9],[180,64,77,-11],[198,46,56,-12],[208,26,33,-12],[213,1,1,-12]];
  const dims=y=>{const d=section(skull,y);d[0]*=width*mix(jaw,1,smooth((y+5)/50));return d};
  const exp=(x,y)=>Math.exp(-x*x-y*y);
  const reach=[.81,.96,.69,1.08,.97,1.06,1.03,.85][i];
  function delta(x,y){
   x=Math.abs(x);
   const g=(a,b,c,d)=>exp((x-a)/c,(y-b)/d);
   return reach*(11*g(0,72,11,29)+19*g(0,49,13,13)+10*g(13,43,7,7))
   -5*g(32,81,20,12)+(female?3.4:5.1)*g(33,100,25,10)+5*g(45,61,26,17)
   +(kid?5:1.4)*g(39,35,23,16)+4*g(0,19,25,13)+3.7*g(0,-15,20,9)
   -2.3*g(0,2,19,5)+2.2*g(3,12,16,3.2)+1.9*g(7,21,12,3)
   -(old?2:.45)*g(18+(43-y)*.49,29,2,17)
  }
  function front(x,y,h=0){
   const [w,d,z]=dims(y);return V(x,y,-z-d*Math.sqrt(Math.max(0,1-(x/w)**2))-delta(x,y)-h)
  }
  // Registered feature centres in the eight portrait cells, in full atlas pixels.
  // [centre, eye y, half IPD, nose base, lip seam, lip half-width, chin, hairline, cheek half-width]
  const [cx,ey,ipd,ny,my,mw,chin,hairline,cheek]=[
   [225,192,61,285,331,58,422,42,140],[672,188,61,282,330,52,420,55,137],
   [1109,196,60,282,325,57,413,38,143],[1555,181,62,272,325,62,419,27,145],
   [230,627,63,718,771,53,869,485,146],[667,618,63,705,762,57,862,484,147],
   [1110,626,61,718,770,52,861,496,137],[1556,636,61,731,779,54,868,499,139]
  ][i];
  const ec=[31,31.6,33,32.1,33.5,34,31,31.4][i],span=[26,24,25,28,25,26,23,24][i];
  const corner=[4.7,1,3,2.3,3,.8,1.3,3.6][i];
  const skinTone=C(skin).lerp(C(0xbd7b64),old?.23:.07);
  const uv=(x,y)=>{
   const u=Math.abs(x),bl=smooth((y-24)/41),near=smooth((u-ec)/42);
   const fx=mix(mix(mw/span,ipd/ec,bl),cheek/(76*width),near)*(1-.19*smooth((26-y)/45)*smooth((u-23)/24));
   const fy=y<16?mix(my,chin,(16-y)/48):y<40?mix(my,ny,(y-16)/24):y<81?mix(ny,ey,(y-40)/41):mix(ey,hairline,(y-81)/75);
   return [(cx-x*fx)/1774,1-fy/887]
  };
  // The two facial surfaces meet along the vermilion line. The interior shares its boundary.
  const seam=x=>16+corner*Math.min(1,(x/span)**2)*smooth((45-Math.abs(x))/15);
  const position=(a,y)=>{
   const [w,d,z]=dims(y),x=w*sin(a);
   return V(x,y,-z-d*cos(a)-delta(x,y)*smooth(cos(a)*3))
  };
  function faceMeta(p,side){
   const [u,v]=uv(p.x,p.y),f=smooth((-p.z-18)/42)*(1-.91*smooth((25-p.y)/48)*smooth((Math.abs(p.x)-29)/23))*smooth((p.y+32)/13)*smooth((162-p.y)/18);
   return [u,v,f,1+i*8+side]
  }
  for(const top of [false,true]){
   meta=p=>faceMeta(p,top?1:0);
   grid(j,112,top?62:22,(u,v,p)=>skinTone.clone().multiplyScalar(.67+.3*smooth((p.y+28)/38)),(u,v)=>{
    const l=2*u-1,a=pi*l*(.48+.52*l*l);
    const mid=seam(dims(16)[0]*sin(a));
    const y=top?mix(mid,213,.61*v+.39*v*v):mix(-32,mid,v);
    return position(a,y)
   },true,0,true)
  }
  meta=p=>[0,0,0,1+i*8+2];
  grid(j,38,12,(u,v)=>{
   const x=Math.abs(u*2-1);
   if(v>.76&&x<.76)return C(0xe3d5bd).multiplyScalar(.83-.23*x-.12*Math.cos(22*u*pi)**14);
   return C(v<.29?0x843c3d:0x431f23).multiplyScalar(.83+.11*sin(u*pi))
  },(u,v)=>{
   const x=span*(u*2-1),y=seam(x);
   return front(x,y,1.15+.23*sin(u*pi)).add(V(0,(v-.5)*.79,0))
  },false,0,true);
  meta=null;
  for(const s of [-1,1]){
   ball(j,skinTone,s*81*width,63,5,11,25,14,-s*.22);
   ball(j,0xb57058,s*89*width,65,1,4,15,8,-s*.26);
   cord(j,skinTone,2.8,[[s*84*width,47,1],[s*90*width,62,10],[s*89*width,81,6],[s*82*width,84,-6],[s*78*width,70,-8]],13,5);
   if(i===0||i===7)ball(j,i?0xffecc1:0xb18b4a,s*81*width,40,1,3.5,5,3.5);
   if(i===1||i===3||i===4){
    const frames=i===1?0x372925:0x906842;
    const shape=Array.from({length:25},(_,k)=>{
     const a=2*pi*k/24,q=cos(a);return V(s*(33+24*q),80+sin(a)*(i===4?19:16),-110+8*q)
    });
    cord(j,frames,i===1?1.37:.86,shape,24,6);
    cord(j,frames,1.35,[[57*s,82,-102],[75*s,84,-86],[80*s,81,-18],[80*s,70,6]],12);
    if(s===1)cord(j,frames,1.17,[[-9,84,-118],[0,87,-120],[9,84,-118]])
   }
  }
  hairMode=true;
  // Hair follows the cranial surface. Keep a broad mass at distance and fine
  // overlapping locks near the face. Individual flyaways share each lock's flow.
  const bob=i===7,short=i===3||i===5,swept=i===1||i===6||bob;
  const part=[-.31,.32,.08,-.59,-.46,0,-.48,-.27][i];
  const bulk=[9,13,7,4,8,3,14,11][i],hairlineY=[153,149,154,166,157,148,151,154][i];
  const strandColor=(a,value=1)=>{
   const grey=old?smooth((Math.abs(a)-.45)/.9)*.21:0;
   return C(hair).lerp(C(0xaaa59b),grey).multiplyScalar(value)
  };
  function scalp(a,v,offset=0){
   const f=cos(a),side=Math.abs(sin(a)),brow=smooth((f-.26)/.66);
   const y0=36+40*smooth((f+.47)/.79)+brow*(hairlineY-76)
     +4*sin(a*7+i)+2*sin(13*a+.71*i)+9*bell((a-part)/.22)*brow
     -17*bell((Math.abs(a)-1.21)/.164)+12*bell((Math.abs(a)-1.57)/.193);
   const crown=1-(1-v)**1.52,h=mix(y0,i===5?176:212.99,crown);
   const [w,d,z]=dims(h),puff=bulk*(.77+.24*f+.32*side+.17*sin(4*a+i))*(1-.28*bell((a-part)/.08));
   const k=puff+offset,cap=k*(1-v**2);
   return V((w+cap)*sin(a),h+mix(k,bulk+1,v)*v,-z-(d+cap)*cos(a))
  }
  const sweep=(a,v)=>a+(swept?.75:.44)*v*sin(a-part)*(.7+.3*cos(a))+.062*sin(6*a+i)*sin(pi*v);
  meta=(p,u,v)=>[u*3.76+.071*sin(v*4+u*16),v*1.13,0,0];
  grid(j,88,26,(u,v)=>strandColor((2*u-1)*pi,.72+.19*sin(23*u+v*4)+.21*rng()),(u,v)=>scalp(sweep((u*2-1)*pi,v),v),true,0,true);
  // Broad interleaved sections, then fine tapered silhouettes rooted at the same part.
  for(let n=0;n<(i===5?69:127);n++){
   const a=(n+rng())*2*pi/(i===5?69:127)-pi,front=smooth((cos(a)-.47)/.43);
   const length=.56+.43*rng(),phase=rng()*pi*2;
   const fullness=(short?.49:1)*(1.6+4*rng()+front*(swept?7:2));
   const baseWidth=.048+.103*rng(),bend=(swept?.15:.045)*front*sin(a*4+i);
   const drop=front*(swept?(9+15*bell((a-part)/.6)+6*sin(9*a))*(.56+.64*rng()):kid?5*rng():1+rng()*3);
   const value=.71+.68*rng(),roll=.025+.083*rng();
   const strand=(u,v,elev,off)=>{
    const t=v*length,arc=sin(pi*v),side=(u-.5)*baseWidth*(.039+arc**.55);
    const b=sweep(a,t)+side+bend*arc+.023*sin(phase+v*4.7)+off;
    const o=(fullness+elev)*(.23+.77*arc)+sin(pi*u)*2.8*arc-.9;
    const p=scalp(b,t,o);
    p.y-=drop*(1-v)**4;p.z-=.31*drop*(1-v)**4;
    return p
   };
   meta=(p,u,v)=>[phase+.073*u+roll*v,v*.92,0,0];
   grid(j,3,10,(u,v)=>strandColor(a,value*(.71+.3*sin(pi*u)+.25*v)),(u,v)=>strand(u,v,0,0),false,0,true);
   detail=true;
   for(let n=0;n<3;n++){
    const dis=.089*(rng()-.5),elev=1.1+4.4*rng()**3,w=.003+.009*rng();
    const col=old&&rng()<.37?C(0xb8b4ad).multiplyScalar(.67+.3*rng()):strandColor(a,value*(.88+1.22*rng()));
    grid(j,1,9,col,(u,v)=>strand(.5,v,elev,dis+(u-.5)*w*sin(pi*v)**.55+.024*sin(phase+4*v)*v),false,0,true)
   }
   detail=false
  }
  meta=null;
  if(i!==5){
   // Sparse temple hairs and a narrow part that fades towards the crown.
   for(const k of [-1,1])for(let n=0;n<22;n++){
    const a=k*(1.058+.32*rng()),length=6+18*rng(),shift=.074*rng();
    const shade=strandColor(a,.53+1.27*rng());
    grid(j,1,7,shade,(u,v)=>{
     const b=a+k*shift*v+.008*(u-.5)*(1-v);
     const p=scalp(b,.22*(1-v),1.3+1.7*sin(v*pi));p.y-=length*v**3;return p
    })
   }
  }
  hairMode=false;
  if(i===5){
   const denim=0x363d49;
   grid(j,40,16,(u,v)=>C(denim).multiplyScalar(.91+.08*cos(12*pi*u)),(u,v)=>{
    const a=2*pi*u,b=v*1.567;
    return V(98*cos(b)*sin(a),109+122*sin(b)+24*cos(a)*cos(b),-127*cos(b)*cos(a)+9)
   },true,1);
   grid(j,28,7,0x2b333c,(u,v)=>{
    const a=mix(-1.15,1.15,u);
    return V(91*sin(a)*(1+.088*v),135-10*a*a-12*v,-cos(a)*112-(17+48*cos(a))*v)
   },false,1);
   ball(j,denim,0,231,0,8,5,8);
   for(let k=0;k<6;k++){
    const a=k*pi/3;
    cord(j,0x515865,1.4,Array.from({length:12},(_,n)=>{const b=n*1.566/11;return V(99*cos(b)*sin(a),109+123*sin(b)+24*cos(a)*cos(b),-128*cos(b)*cos(a)+9)}),11)
   }
  }
  hairMode=true;
  if(i===0||i===4||kid){
   for(const k of kid?[-1,1]:[1]){
    const bx=kid?79*k:0,by=kid?131:i?57:114,bz=kid?60:116,w=kid?41:53;
    const coil=(a,t,lift)=>{
     const b=(t-.5)*pi,r=a+t*2.8+.14*sin(5*a+t*7),f=w+lift+2.8*sin(5*a+t*9);
     return V(bx+f*sin(r)*cos(b),by+(.9*w+lift)*sin(b)+2.1*sin(r*3),bz+.88*f*cos(r)*cos(b))
    };
    ball(j,hair,bx,by,bz,w*.98,w*.89,w*.86,0,18);
    for(let n=0;n<44;n++){
     const a=n*pi/22,h=2.7+rng()*3.8;
     meta=(p,u,v)=>[a+u*.095,v,0,0];
     grid(j,3,13,strandColor(a,.59+1.03*rng()),(u,v)=>coil(a+.23*(u-.5),v,h*sin(pi*u)))
    }
    meta=null;hairMode=false;
    if(kid){
     ball(j,0xad3126,70*k,105,43,32,12,25,.38*k,16);
     for(const s of [-1,1])cord(j,0xca4431,2.7,[[k*86,106,33],[k*(85+11*s),99,17],[k*(89+19*s),116,18],[k*86,106,33]],11,5)
    }else if(!i)cord(j,0xb19452,2,[[-82,104,112],[0,122,126],[71,140,129]]);
    hairMode=true
   }
  }
  if(bob){
   for(let n=0;n<76;n++){
    const a=1.13+n*.053,fall=8*rng()+11*sin(3*a)+4*sin(8*a);
    const tint=strandColor(a,.65+.68*rng());
    panel(i,6,(p,u,v)=>[a+u*.13,v*.94,smooth((62-p.y)/122)]);
    grid(j,4,14,tint,(u,v)=>{
     const b=a+.15*(u-.5)*(1-.83*v**5)+.047*sin(5*v+a*4);
     const q=scalp(b,.68*(1-v),4.2*sin(pi*u));
     return q.lerp(V((98-16*v**6+4*sin(pi*u))*sin(b),133-183*v+fall*v**4,-117*cos(b)-8*v**3),smooth(v*2.6))
    })
   }
   meta=null
  }
  hairMode=false;
  return {motion:new T.Vector4(),mood:new T.Vector4(),landmarks:new T.Vector4(span,corner,ec,scale)}
 }
 function build([x,z,s,top,trim,pants,hair,style],i){
  const sign=Math.sign(x),skin=[0xedb794,0xeab490,0xf0bd9e,0xca9372,0xe6ad8c,0xce9273,0xdfa684,0xf1c3a7][i];
  const kid=i===2,female=[0,2,4,7].includes(i),older=i===3||i===4;
  const hoodie=i===1||kid||i===6,scarf=i===0||i===4;
  const a=joint(root),hips=joint(a),chest=joint(hips),head=joint(chest,0,.636,-.039);
  const w=[.957,1.028,.93,1.005,1.036,1.114,1.03,.94][i],hem=i===4?-.084:hoodie?-.051:-.077;
  const face=portrait(head,i,skin,hair);
  const seam=C(top).multiplyScalar(.52),edgeTint=C(top).multiplyScalar(1.28),light=0xd7b67e;
  const stripPoints=(a,b,f,n=16)=>Array.from({length:n+1},(_,k)=>f(mix(a,b,k/n)));
  const trimLine=(c,r,from,to,fn,n=10)=>cord(chest,c,r,stripPoints(from,to,fn,n),n,5);
  const jacquard=i===4||i===0,fleece=i===6,zip=hoodie&&i!==6,utility=i===5||i===3||i===7;
  const fabric=jacquard||fleece?3:hoodie?1:2;
  const start=hem+[0,-.009,.031,-.014,-.018,.012,.015,.007][i];
  const rings=[[start,.17*w,.109],[start+.018,.187*w,.125],[.033,.191*w,.13],[.095,.18*w,.12],[.175,(female?.167:.178)*w,.117],[.264,.179*w,.126],[.328,.187*w,.13],[.383,.191*w,.12],[.422,.197*w,.112],[.456,.171*w,.092],[.481,.125*w,.079],[.502,.078,.075],[.514,.05,.045]];
  const fabricColor=C(top);
  // A loose cut at the waist, darts from the armholes, compression against the lap.
  const slack=[.81,1.09,1.27,.89,.73,.91,1.15,.84][i];
  function form(a,v,raise=0){
   const y=mix(start,.514,v),[rw,rd]=section(rings,y),x=sin(a),f=cos(a);
   let r=.0035*sin(8*a+.63*i+4*v)+.0028*cos(5*a-2*v)+.0016*sin(15*a+5*v+i);
   const asym=.017*sin(3*a+.86*i),near=.5+.5*f,side=Math.abs(x);
   r+=.009*crease((y-.084-.042*x-asym)/.021)*(.4+.6*near)
     +.006*crease((y-.038+.034*x+.022*sin(2*a+i))/.013)
     +.009*crease((y-.173+.093*x+.021*cos(5*a+i))/.015)*smooth(x+.6)
     +.008*crease((y-.305+.092*(1-side)+.012*sin(4*a+i))/.014)*side
     +.006*crease((y-.35+.132*(1-side)+.019*sin(a+i))/.015)*side
     +.004*crease((y-.413+.085*(1-side)+.02*x)/.012);
   if(kid||i===4){
    const spacing=kid?.093:.079,offset=y+.009*sin(4*a+i)+.018*x;
    r+=.009*(1-bell((offset-spacing*Math.round(offset/spacing))/.012))
   }
   r*=slack*smooth((v-.01)/.096)*smooth((1-v)/.14);
   const lifted=.009*sin(a+i)*smooth((.21-v)/.19);
   return V(x*(rw+r+raise),y+lifted,-f*(rd+r+raise))
  }
  function tensionAt(p){
   const x=p.x,y=p.y,a=Math.atan2(x,-p.z),skew=.013*sin(4*a+.73*i);
   return slack*(.016*crease((y-.07-.25*x-skew)/.019)+.012*crease((y-.142+.32*x+skew)/.017)
    +.009*crease((y-.217-.41*x)/.018)+.011*crease((y-.294+.41*(.17-Math.abs(x))-skew)/.016))
  }
  const coatMeta=(p,u,v)=>[u*(fabric===3?4:3),v*1.75,tensionAt(p)];
  panel(i,0,coatMeta);
  grid(chest,66,62,(u,v,p)=>{
   const a=2*pi*u,y=p.y,arm=smooth((Math.abs(p.x)-.124)/.06)*bell((y-.32)/.17);
   const shade=.974-.32*arm-.16*bell((y-.455)/.052)-.09*bell((v-.042)/.016);
   return fabricColor.clone().multiplyScalar(shade+.034*sin(i*3+a*9+v*6))
  },(u,v)=>form(u*2*pi,v),true,fabric,true);
  const patch=(dye,a0,a1,b0,b1,raise,flap=0)=>{
   const pt=(u,v)=>form(mix(a0,a1,u),mix(b0,b1,v)-flap*sin(pi*u)*(1-v),raise+.002*sin(pi*u)*sin(pi*v));
   grid(chest,15,32,dye,pt,false,fabric,true);
   trimLine(seam,.00155,0,1,u=>pt(u,0),16);
   for(const u of [.035,.965])trimLine(edgeTint,.00088,0,1,v=>pt(u,v),10);
   return pt
  };
  for(const k of [-1,1]){
   trimLine(seam,.002,.072,.823,v=>form(k*1.51,v,.0015),38);
   trimLine(edgeTint,.0021,.05,1.49,a=>form(k*a,.785+.036*sin(2.5*a+.4),.002),26);
   trimLine(seam,.0018,.05,1.49,a=>form(k*a,.773+.036*sin(2.5*a+.4),.0018),26);
   if(utility&&(i!==3||k===1)){
    patch(C(top).multiplyScalar(.92),.21*k,.84*k,.488,.685,.005,.018);
    const flap=patch(edgeTint,.188*k,.864*k,.622,.69,.011,.031);
    ball(chest,i===3?0x473727:0xb18f5a,...flap(.5,.28).toArray(),.007,.007,.004)
   }
   if(hoodie){
    const pocket=(u,v)=>form(k*(.035+u*(1.031-v*.49)),.111+.258*v,.006+.006*sin(pi*v)*sin(pi*u));
    grid(chest,19,13,C(top).multiplyScalar(1.03),pocket,false,1);
    trimLine(seam,.0038,0,1,v=>pocket(1,v),24);
    trimLine(edgeTint,.002,0,1,v=>pocket(.94,v),24);
    trimLine(edgeTint,.002,0,1,u=>pocket(u,1),15)
   }else{
    trimLine(seam,.006,.14,.373,v=>form(k*(.43+1.23*v),v,.006),24);
    trimLine(edgeTint,.0032,.14,.373,v=>form(k*(.493+1.23*v),v,.008),24)
   }
  }
  trimLine(seam,.002,-pi,pi,a=>form(a,.064,.0025),80);
  if(!fleece){
   patch(C(top).multiplyScalar(.86),-.116,.109,.03,.922,.0075);
   if(!zip){
    for(let n=0;n<6;n++){
     const v=.135+n*.135;
     ball(chest,0x33231b,...form(.025,v,.019).toArray(),.009,.009,.004);
     ball(chest,0xaf8555,...form(.025,v,.022).toArray(),.0057,.0057,.002)
    }
   }else{
    trimLine(0x473729,.0029,.038,.925,v=>form(0,v,.016),78);
    for(const k of [-1,1])trimLine(0xb4aaa0,.001,.04,.92,v=>form(k*.02,v,.018),78);
    const pt=form(0,.84,.016);
    cord(chest,0xb7a181,.0024,[pt,pt.clone().add(V(.006,-.022,-.005)),pt.clone().add(V(-.006,-.022,-.005)),pt],9)
   }
  }
  meta=null;
  knit(chest,C(skin).multiplyScalar(.69),[[.443,.073,.064],[.513,.054,.054,-.013],[.561,.051,.052,-.019],[.616,.068,.074,-.02]],0,28,14,0);
  const collarColor=hoodie?top:trim;
  const collar=knit(chest,collarColor,[[.449,.098,.099],[.477,.102,.092],[.511,.083,.073,-.012],[.526,.062,.062,-.014]],.002,42,16,3);
  trimLine(C(collarColor).multiplyScalar(1.31),.0024,-pi,pi,a=>collar(a,.94,.001),44);
  if(scarf){
   const wool=C(trim);
   function wrap(u,v){
    const a=2*pi*u,fold=.009*sin(v*11+.9*sin(a+.5*i))+.003*cos(5*a+v*7);
    const h=.415+.112*v+.013*sin(a*2+v*3)-.028*cos(a)+.017*sin(a);
    return V((.117-.025*v+fold)*sin(a),h,-(.134-.032*v+fold)*cos(a)-.016)
   }
   panel(i,5,(p,u,v)=>[4*u,v*.65,0]);
   grid(chest,62,26,(u,v)=>wool.clone().multiplyScalar(.77+.22*v+.079*sin(11*v+3*u)),wrap,true,3,true);
   for(const v of [0,1])trimLine(wool,.004,0,1,u=>wrap(u,v),60);
   for(let t=0;t<2;t++){
    const length=(t?.145:.207)*(i===4?.73:1.04);
    function end(u,v){return V((t?-.085:.012)+u*.081+.017*sin(3.6*v+t)-.029*v,.44-length*v+.01*sin(5*u+t),-.171-.01*t+.007*cos(10*u+2*v)-.008*sin(5*v))}
    panel(i,5,(p,u,v)=>[u*.54,v*1.12,smooth((.413-p.y)/length)]);
    grid(chest,22,23,(u,v)=>wool.clone().multiplyScalar(.93+.11*sin(9*u+v*2)-(v>.8&&v<.86?.22:0)),end,false,3);
    for(let k=0;k<18;k++){
     const p=end((k+.3)/18,1);cord(chest,trim,.00145,[p,p.clone().add(V(.003,-.013,0)),p.clone().add(V(.008*rng(),-.018-.017*rng(),.002))],4,4)
    }
   }
  }else if(hoodie){
   const hood=(u,v)=>{
    const a=(u-.5)*3.91;
    return V((.051+.092*Math.sqrt(v))*sin(a),.257+.224*v+.031*sin(a*1.7)*v+.011*sin(a*3+v*8),.104+(.021+.08*v)*cos(a)+.033*sin(v*pi)-.066*v**5)
   };
   grid(chest,38,23,C(top).multiplyScalar(.76),hood,false,1);
   trimLine(edgeTint,.007,0,1,u=>hood(u,1),38);
   for(const k of [-1,1]){
    const cordColor=i===6?0x98a892:trim;
    panel(i,7,(p,u,v)=>[u,v,smooth((.465-p.y)/.158)]);
    const pit=V(k*.061,.472,-.093),tail=V(k*(k>0?.04:.05),.312+.021*k,-.161);
    ball(chest,0x615449,...pit.toArray(),.007,.008,.004);
    cord(chest,cordColor,.0037,[pit,V(k*.057,.448,-.128),V(k*.049,.396,-.155),tail],17,7);
    ball(chest,0x8e8377,...tail.toArray(),.004,.011,.004)
   }
  }else{
   for(const k of [-1,1]){
    const lapel=(u,v)=>form(k*(.075+.74*u+.29*(1-v)),.786+.138*v+.052*u-.034*sin(pi*u)*(1-v),.013+.017*u*(1-v)+.009*sin(pi*v));
    grid(chest,17,13,edgeTint,lapel,false,2);
    trimLine(seam,.0019,0,1,u=>lapel(u,.025),18)
   }
  }
  meta=null;
  if(i===6||i===7){
   panel(i,0,coatMeta);trimLine(i===6?0x2a2725:0x6c4d34,.014,-1.24,1.28,t=>form(t,.466-.333*t,.027),64);
   trimLine(0x563f2c,.016,1.26,4.89,t=>form(t,.04+.89*(t-1.26)/3.63,.022),32);
   cord(chest,0x563f2c,.016,[form(-1.24,.879,.018),V(-.116,.505,0),form(4.89,.93,.022)],9);
   meta=null;const bag=joint(chest,.192,.034,.004);bag.rotation.y=1.33;knit(bag,0x50372c,[[-.105,.086,.031],[-.094,.132,.044],[.065,.124,.044],[.082,.103,.034],[.085,.015,.008]],.001,20,12);cord(bag,0x91634a,.005,[[-.106,-.013,.021],[0,-.028,.05],[.106,-.013,.021]],12);ball(bag,light,0,-.025,.051,.012,.016,.005)
  }
  ball(hips,pants,0,-.008,0,.184,.086,.108,0,16);
  const arms=[],legs=[];
  for(const k of [-1,1]){
   const thigh=joint(hips,k*.088,0,0),shin=joint(thigh,0,-.447,0),foot=joint(shin,0,-.422,0);
   tailoredLimb(thigh,shin,hips,k,i,pants,true);
   const shoe=older?0x312727:i===7?0xd9d2bf:0x33383a,sole=older?0x211e1e:0xb8ab95;
   knit(foot,sole,[[-.086,.057,.131,-.051],[-.08,.065,.145,-.053],[-.064,.065,.145,-.053],[-.056,.061,.139,-.05]],.0002,24,6);
   knit(foot,shoe,[[-.064,.063,.143,-.052],[-.033,.064,.139,-.051],[-.01,.061,.107,-.026],[.027,.056,.085,-.008],[.051,.055,.071],[.054,.05,.06]],.0007,26,12);
   if(!older)for(let l=0;l<4;l++){
    const y=-.014+l*.012,z=-.133+l*.0135;
    cord(foot,0xe4d7bf,.0026,[[-.032,y,z+.006],[0,y+.007,z-.009],[.031,y+.003,z+.005]],4)
   }
   legs.push({k,thigh,shin,foot});
   const upper=joint(chest,k*.169*w,.412,0),lower=joint(upper,0,-.289,0),hand=joint(lower,0,-.284,0);
   tailoredLimb(upper,lower,chest,k,i,top,false);
   ball(lower,skin,0,-.286,0,.031,.043,.034);
   ball(hand,C(skin).multiplyScalar(.91),0,-.043,0,.024,.059,.042,0,14);
   ball(hand,skin,-k*.015,-.043,-.025,.018,.037,.021);
   const fingers=[];
   for(let l=0;l<4;l++){
    const length=[.074,.081,.075,.061][l],f=joint(hand,0,-.075+l*.001,(l-1.5)*.0185);
    cord(f,skin,t=>.0096-.0021*t,[[0,0,0],[0,-length*.41,0],[-k*.003,-length*.73,0],[-k*.009,-length,0]],5,7);
    ball(f,skin,-k*.009,-length,0,.0078,.009,.0076,0,7);
    ball(f,C(skin).lerp(C(0xfccdc1),.32),-k*.001,-length+.005,0,.0014,.0075,.0051,0,7);
    fingers.push(f)
   }
   cord(hand,skin,t=>.015-.005*t,[[-k*.007,-.026,-.02],[-k*.021,-.053,-.048],[-k*.035,-.083,-.049]],6,8);
   ball(hand,skin,-k*.035,-.083,-.049,.0096,.012,.01);
   arms.push({k,upper,lower,hand,fingers})
  }
  // First fill outer places, approaching each bench from the front.
  const edge=z-.56, aisle=sign*(.49+i%3*.077);
  const path=new T.CatmullRomCurve3([[sign*2.65,15.7],[sign*.68,14.7],[sign*.34,13.6],[sign*.34,11.65],[aisle,7.3],[aisle,1],[aisle,edge+1],[sign*1.16,edge],[x,edge]].map(([u,v])=>new T.Vector3(u,0,v)));
  path.arcLengthDivisions=360;
  return {drape:new T.Vector4(),tension:new T.Vector4(),face,a,hips,chest,head,arms,legs,x,z,s,sign,path,edge,len:path.getLength(),speed:1.68-(i%3)*.036,delay:i*1.47,step:0}
 }
 function create(){
  if(people.length)return;
  data.forEach((r,i)=>people.push(build(r,i)));
  finishMesh()
 }
 let time=-1,cheer=-1;
 const lines=[[1.57,0,-.4,1.14],[4.72,1,.4,1.17],[7.8,2,-.32,1.1],[11.35,3,.45,1.1],[15.2,4,-.35,1.04]];
 const calls=[[0,5,-.6,1.02],[.26,6,.53,1.08],[.85,7,.12,.87],[1.88,5,.42,1.2],[2.28,8,-.55,1.02]];
 // Source-time syllable cues. Rounding, spreading and lip closures follow the recorded lines.
 const env=[[0,0,0,0,3,11,20,26,43,69,79,81,80,73,56,35,17,12,15,23,37,53,61,58,49,41,38,42,53,68,75,77,77,77,76,74,68,59,44,28,14,4,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,7,15,22,33,49,60,64,58,51,49,52,58,61,61,59,56,47,34,18,8,10,23,42,67,80,81,71,49,28,15,14,16,26,42,61,73,75,71,59,43,32,26,26,27,28,30,35,44,51,50,44,38,34,30,29,31,36,42,46,44,33,22,13,16,23,34,39,41,44,48,53,54,46,33,18,8,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,4,9,13,16,19,29,51,74,80,79,75,68,63,60,61,67,74,76,78,76,73,69,67,63,49,31,26,40,67,83,86,82,72,57,36,25,28,45,69,75,74,67,61,46,33,18,8,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,4,8,25,51,70,81,84,83,77,74,74,76,73,69,66,64,60,53,40,25,12,6,12,30,60,81,88,87,81,70,56,33,19,15,17,28,50,65,71,73,73,69,57,46,40,37,33,34,41,45,47,50,53,50,41,35,47,56,55,49,44,35,20,6,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,3,13,32,57,77,88,91,90,89,87,87,87,85,79,66,47,29,20,17,21,35,58,68,71,68,64,59,51,40,29,21,18,21,34,55,73,79,66,40,20,14,21,37,48,46,45,42,40,41,46,53,51,47,44,42,35,23,12,7,5,3,1,0,0,0,2,12,30,46,54,60,62,57,53,48,43,34,20,15,29,56,68,70,64,61,54,40,24,26,45,72,83,80,66,52,41,34,29,34,45,61,74,80,75,67,59,49,43,41,43,47,52,57,63,65,65,63,60,59,59,58,53,47,45,46,46,44,38,29,19,13,13,13,17,33,64,82,84,77,69,59,42,27,36,61,81,86,81,69,57,38,21,15,15,21,35,46,45,37,24,12,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,2,13,35,61,74,75,76,76,70,51,30,22,24,28,43,62,75,81,81,68,42,21,30,56,70,74,73,71,68,59,43,28,21,21,30,49,66,71,71,69,67,67,66,62,52,39,24,11,3,1,0,0,0,0,0,0,1,4,16,41,71,85,89,87,74,50,28,22,21,22,28,42,59,66,65,55,45,36,35,48,71,86,91,92,92,92,91,86,76,69,70,76,82,82,70,46,25,24,42,66,76,76,73,70,71,69,62,46,28,22,30,37,36,35,52,63,67,61,43,22,15,21,41,57,63,58,45,28,17,18,29,50,72,83,83,75,57,39,27,35,50,55,54,52,46,37,28,16,6,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,6,14,20,21,23,32,45,50,52,54,54,51,42,26,10,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,18,45,67,72,67,59,53,50,50,57,73,79,81,78,70,58,45,37,37,43,54,65,69,69,62,51,33,15,4,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,11,31,60,73,75,69,56,43,41,44,52,59,58,49,41,34,25,20,31,53,65,58,40,26,19,16,14,13,19,30,41,41,31,17,11,15,19,20,25,40,58,70,76,77,79,80,80,76,64,45,24,9,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,2,6,9,10,11,16,29,52,71,77,79,79,75,67,60,52,38,22,10,4,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,2,6,12,17,27,47,67,76,79,80,79,75,69,62,58,59,65,66,61,54,50,52,52,47,33,18,7,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,1,3,9,15,15,18,32,59,76,81,81,82,82,76,67,63,66,68,66,62,60,54,46,35,22,11,7,6,4,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,4,16,40,67,77,81,81,74,60,44,40,46,55,57,55,50,44,38,33,28,23,22,23,27,29,24,14,10,16,30,43,47,48,42,30,13,4,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]];
 const shapes=[
  [[.21,.52],[.46,-.7],[.71,-.2],[1.39,-.8],[1.68,-.4],[1.96,.25],[2.45,-.8],[2.61,.28]],
  [[.21,.89],[.375,2],[.49,-.23],[.67,-.69],[.87,0],[1.82,-.24],[1.93,2],[2.18,.95],[2.47,-.83],[2.6,2],[2.71,-.45],[2.79,2]],
  [[.18,.95],[.51,.7],[.74,-.39],[.95,.86],[1.48,-.64],[1.77,-.66],[2.07,.63],[2.37,.84],[2.69,-.8],[2.98,.8],[3.26,-.93]],
  [[.18,-.22],[.37,.8],[.5,2],[.61,-.44],[.82,-.34],[1.54,-.26],[1.74,.86],[1.96,-.92],[2.13,-.12],[2.25,2],[2.38,-.94],[2.68,-.54]],
  [[.26,1],[.87,-.1],[1.09,-.52],[1.34,.15],[1.98,-.11],[2.09,2],[2.34,-.15],[2.68,.94]],
  [[.17,.02],[.35,1]],[[.18,.1],[.31,.86],[.48,.05]],[[.066,2],[.235,.72],[.39,-.84]],[[.2,-.52],[.33,-.37],[.467,-1],[.74,.21]]
 ];
 const speakers=[0,1,3,2,4],cheering=[6,2,5,1,0];
 let playing=[];
 function line(n,i,pan,rate,vol,when,clock){
  const source=audio.neighbor(n,pan,rate,vol);
  playing.push({n,i,when,clock,rate,source})
 }
 function act(p,i,sit,walk,clap,blink){
  let gap=0,purse=0,wide=0,talk=0,stress=0;
  const cheerUp=cheer<0?0:smooth(cheer*3)*(1-smooth((cheer-4.5)/1.4));
  for(const q of playing){
   if(i!==q.i)continue;
   const dt=q.elapsed;
   if(dt<0||dt>env[q.n].length*.02)continue;
   const u=dt*50,at=Math.floor(u),a=env[q.n];
   const energy=mix(a[at]||0,a[at+1]||0,u-at)*.01;
   let close=0;
   for(const [t,k]of shapes[q.n]){
    const w=Math.exp(-(((dt-t)/(k===2?.043:.104))**2));
    if(k===2)close=Math.max(close,w);else if(k>0)purse=Math.max(purse,k*w);else wide=Math.max(wide,-k*w)
   }
   const emph=q.clock==='cheer'?1.21:.87;
   gap=clamp(energy*emph*(1-.91*close)*(1-.29*purse));
   stress=Math.min(1,(a[at-2]||0)*.011);
   talk=smooth(dt/.16)*(1-smooth((dt-(a.length*.02-.83))/.52))
  }
  const smile=clamp(.055+.11*(1+sin(i*12))+.12*talk+cheerUp*(.47+.22*sin(i*4))+.22*gap);
  const nod=sin(time*6.4+i)*.043*talk+.056*stress;
  const glance=(at,end)=>smooth((time-at)/.56)*(1-smooth((time-end)/.64));
  const look=[-.55*glance(2.4,4.3),.42*glance(4.33,6.3),-.46*glance(10.97,12.44),.35*glance(7.77,9.59),-.5*glance(14.63,16.42),.33*glance(12.4,14.6),.26*glance(12.23,14.16),-.32*glance(14.9,15.8)][i];
  const b=smooth(blink)+.13*cheerUp;
  p.face.motion.set(gap,purse*clamp(gap*4),smile,clamp(b));
  p.face.mood.set(wide*clamp(gap*3),.41*stress+.54*cheerUp+.13*sin(1.8*time+i),2.83*look+sin(Math.floor(time*1.34+i)*4)*.92,.94*sin(Math.floor(time*.85+i)));
  p.head.rotation.y+=look+.09*clap*sin(time*3.15+i);
  p.head.rotation.x+=nod+.05*cheerUp+.021*sin(2.24*time+i);
  p.head.rotation.z=.035*sin(1.17*time+i)+.096*look-.027*stress;
  p.chest.rotation.y+=.27*look+.031*cheerUp*sin(i+time*3.2);
  p.chest.rotation.x+=.012*stress+.014*sin(time*2.21+3*i)+.035*cheerUp;
  p.chest.rotation.z=.014*sin(1.43*time+i)+.015*walk*sin(time*5.23);
  return talk
 }
 function pose(p,i){
  const {a,hips,chest,head,arms,legs,x,z,s,sign,path,len,speed,delay}=p;
  const t=time-delay,d=clamp(t*speed/len),tail=t-len/speed,pos=path.getPointAt(d),dir=path.getTangentAt(d);
  const turn=smooth((tail+.15)/.89),sit=smooth((tail-.72)/1.17),back=smooth((tail-.52)/1.28);
  const walk=smooth(t*4)*(1-smooth((tail+.23)/.64)),phase=pi*t*speed/.635;
  const clap=cheer>=0?smooth((cheer-i*.04)*2.7)*(1-smooth((cheer-3.35)/1.95)):0;
  const beat=cos(cheer*(9+i*.36)-i);
  a.position.set(pos.x,0,pos.z+(z-p.edge-.027)*back);
  a.rotation.y=Math.atan2(-dir.x,-dir.z)*(1-turn)+turn*sign*.255;
  a.scale.setScalar(t<0?.00001:s);if(t<0)a.position.y=-5;
  const over=Math.max(0,1-Math.abs(pos.z-12.15)/.66);
  const level=.019+.187*over;
  hips.position.y=(.955-(.031+.026*cos(2*phase))*walk+level/s)*(1-sit)+(.545/s+.086)*sit;
  hips.position.x=.022*walk*sin(phase);
  const lean=[.016,.058,.069,.127,.09,.062,.008,.04][i];
  chest.rotation.x=-.038-.27*sin(sit*pi)-lean*sit+.011*sin(time*2+i)-clap*.052;
  chest.rotation.y=.086*sin(phase)*walk+.038*sin(i*7+time*.87)*sit;
  const turnHead=smooth((tail+.47)/.71);
  head.rotation.y=.056*sin(time*1.33+i*4)+(1-turnHead)*sin(.96*time+i)*.132+turnHead*sign*(Math.atan2(Math.abs(x),z+7)-.255)*.73;
  head.rotation.x=.053+.021*sin(2*time+i)+(.147+lean)*sit+.033*clap*beat;
  const blink=(time+i*.91)%(3.7+.146*i);
  const talking=act(p,i,sit,walk,clap,Math.exp(-(((blink-.15)/.059)**2)));
  let seatDrop=0;
  for(const {k,thigh,shin,foot}of legs){
   // Solve knee bend against stance and swing targets.
   const q=((phase/pi+(k>0?0:1))%2+2)%2,v=clamp(q-1),lift=sin(v*pi)**2;
   const stride=(q<1?.294-.588*q:.588*smooth(v)-.294)*walk;
   const y=.086+level/s+walk*lift*(.114+.099*over);
   const dy=hips.position.y-y,dst=Math.min(.8689,Math.hypot(dy,stride));
   const bend=Math.acos(clamp((dst*dst-.447**2-.422**2)/(2*.447*.422)))*walk;
   const pitch=Math.atan2(stride,dy)+Math.atan2(.422*sin(bend),.447+.422*cos(bend));
   const shift=(i===2?.15*sin(3.57*time+k)+.07:.034*i%.082)+.02*k;
   const flex=Math.min(i===2?.106:.29,Math.asin(clamp((.545/s-.019/s-.422*cos(shift))/.447)));
   seatDrop=flex;
   thigh.rotation.x=mix(pitch,pi/2-flex,sit);
   shin.rotation.x=mix(-bend,-pi/2+flex+shift,sit);
   thigh.rotation.z=k*(.014+.055*sit);foot.rotation.x=-shin.rotation.x-thigh.rotation.x;
   foot.rotation.y=-k*(.073+.087*sit)
  }
  for(const {k,upper,lower,hand,fingers}of arms){
   const wave=Math.abs(sin(clapPhase(cheer,i)*pi))**1.44;
   const swing=-k*cos(phase)*walk;
   const target=V(k*(.234+.011*cos(i)), -.128+.032*Math.abs(swing),-.073-.169*swing);
   const reachKnee=.245+.032*cos(i*4+k);
   const height=.121+(lean+.019-Math.tan(seatDrop))*reachKnee;
   target.lerp(V(k*(.103+.009*sin(i)),height+.003*k,-reachKnee),sit);
   const gesture=(i===0&&k===1||i===3&&k===-1||i===2&&k===1)?talking*(1-sit):0;
   target.lerp(V(k*.263,.23+.051*sin(time*6+i),-.29),gesture*.84);
   target.lerp(V(k*(.025+(.111+.024*sin(i))*wave)+.024*sin(time*2.7+i),.331+.028*sin(i)+.004*k+.033*sin(time*4+i),-.368+.045*wave),clap);
   const reach=target.sub(upper.position),l=Math.min(.572,reach.length());reach.normalize();
   const pole=V(k*(.25+.43*clap),-.85,.6);pole.addScaledVector(reach,-pole.dot(reach)).normalize();
   const u=(l*l+.289**2-.284**2)/(2*l),elbow=reach.clone().multiplyScalar(u).addScaledVector(pole,Math.sqrt(Math.max(0,.289**2-u*u)));
   const down=V(0,-1,0),fore=reach.multiplyScalar(l).sub(elbow).normalize();
   upper.quaternion.setFromUnitVectors(down,elbow.normalize());
   lower.quaternion.copy(upper.quaternion).invert().multiply(new T.Quaternion().setFromUnitVectors(down,fore));
   const aim=V(-k*.06,-1,-.12-.25*swing).lerp(V(-k*.15,.18,-1),gesture).lerp(V(-k*.116,-.075-seatDrop+lean,-1),sit).lerp(V(-k*.019,.84,-.71),clap).normalize();
   const basis=V(1,0,0),up=aim.negate(),depth=basis.clone().cross(up).normalize();
   basis.crossVectors(up,depth);
   hand.quaternion.copy(lower.quaternion).invert().multiply(upper.quaternion.clone().invert()).multiply(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(basis,up,depth)));
   hand.rotateY(k*(1.41*sit*(1-clap)+gesture*.83));
   fingers.forEach((f,n)=>{f.rotation.z=-k*(.14+.071*n+.04*swing)*(1-.68*sit)*(1-.8*clap)+.038*sin(time*4+n+i)*gesture;f.rotation.x=(1.5-n)*(.05+.037*clap*wave+.019*gesture)})
  }
  // Bend angles drive compression on the inside of the joint. Use the same pose for stills and replay.
  const flexOf=j=>clamp((1-Math.abs(j.quaternion.w))*3.2);
  p.tension.set(flexOf(arms[0].lower),flexOf(arms[1].lower),flexOf(legs[0].shin),flexOf(legs[1].shin));
  const swingL=flexOf(arms[0].upper),swingR=flexOf(arms[1].upper);
  p.drape.set(clamp(.71*sit+Math.abs(chest.rotation.x)*1.58),swingL,swingR,
   .82*walk*sin(phase-.73)+.44*clap*sin(cheer*6.4+i)+.65*head.rotation.y+.36*sin(sit*pi));
  if(walk>.6&&Math.floor(phase/pi)>p.step){p.step=Math.floor(phase/pi);audio.ambient('step',sign*.32,.57)}
 }
 function clapPhase(t,i){return t*(2.48+i*.112)+.077*sin(t*4+i)-i*.22}
 function tick(dt){
  if(time<0)return;
  const last=time;time+=dt;
  lines.forEach(([at,n,pan,rate],i)=>{if(last<at&&time>=at)line(n,speakers[i],pan,rate,.5,at,'talk')});
  if(cheer>=0){
   const prev=cheer;cheer+=dt;
   calls.forEach(([at,n,pan,rate],i)=>{if(prev<=at&&cheer>at)line(n,cheering[i],pan,rate,.74,at,'cheer')});
   for(let i=0;i<8;i++){
    const taper=smooth((cheer-i*.04)*2.7)*(1-smooth((cheer-3.35)/1.95));
    if(taper>.76&&Math.floor(clapPhase(prev,i))!==Math.floor(clapPhase(cheer,i)))audio.ambient('clap',i*.21-.73,taper*(.55+Math.random()*.38))
   }
  }
  playing=playing.filter(q=>{q.elapsed=q.source?q.source():((q.clock==='cheer'?cheer:time)-q.when)*q.rate;return q.elapsed<env[q.n].length*.02});people.forEach(pose);root.updateMatrixWorld(true);
 }
 function start(seated=false){
  playing=[];create();time=seated?32:0;cheer=-1;root.visible=true;tick(0)
 }
 function reset(){playing=[];time=cheer=-1;root.visible=false;audio.quiet();people.forEach(p=>p.step=0)}
 function rehearse(i){
  const n=speakers.indexOf(i);
  if(n<0)return;
  const [,id,pan,rate]=lines[n];line(id,i,pan,rate,.58,time,'talk')
 }
 return {start,reset,tick,rehearse,get active(){return time>=0},get arriving(){return time>=0&&time<14.25},get time(){return time},
  ovation(){playing=[];cheer=0},people}
};
