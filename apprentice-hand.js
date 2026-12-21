'use strict';
// Hands are defined once in wrist space. Finger dimensions and control points
// are in mm. The two mirrored hands share the same flexion and the nails are
// sampled on their distal segments, including in the two closed shapes.
window.makeApprenticeHand=function(parent,s,grain){
 const T=THREE,pi=Math.PI,V=(...v)=>new T.Vector3(...v),g=x=>Math.exp(-x*x);
 const hand=new T.Group();parent.add(hand);hand.name=s>0?'apprentice-right':'apprentice-left';
 const pigment=new T.MeshStandardMaterial({color:'#fff9f3',side:T.DoubleSide,roughness:.56,vertexColors:true});
 if(grain){
  pigment.map=grain;pigment.bumpMap=grain;pigment.bumpScale=.00039;
  pigment.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 restSkin;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrestSkin=position*1000.;');
   shader.fragmentShader=`varying vec3 restSkin;
    float hashSkin(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
    float fieldSkin(vec3 p){
     vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     vec3 d=vec3(1.,0.,0.);
     return mix(mix(mix(hashSkin(i),hashSkin(i+d),f.x),mix(hashSkin(i+d.yxz),hashSkin(i+d.xxy),f.x),f.y),
      mix(mix(hashSkin(i+d.yzx),hashSkin(i+d.xyx),f.x),mix(hashSkin(i+d.yxx),hashSkin(i+1.),f.x),f.y),f.z)-.5;
    }
   `+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    vec3 tint=texture2D(map,vMapUv).rgb;
    float fine=fieldSkin(restSkin*1.93);
    float coarse=fieldSkin(restSkin*.19);
    float detail=1.-smoothstep(.45,1.7,length(fwidth(restSkin)));
    diffuseColor.rgb*=1.+.13*fine*detail+vec3(.064,.105,.133)*coarse;
    diffuseColor.rgb+=vec3(.009,.002,.001)*smoothstep(70.,145.,-restSkin.z);
    diffuseColor.rgb*=clamp(vec3(.87)+.24*tint/vec3(.62,.29,.155),.83,1.17);
   `);
   shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor+=.13*fine*detail+.1*coarse;');
  };
 }
 // Keep the fine flexion lines in the rest coordinates of the palm. At this
 // scale a narrow groove baked into the vertex colours breaks up into dots.
 const palmar=pigment.clone();
 palmar.customProgramCacheKey=()=> 'apprentice-palm-v1-'+s;
 palmar.onBeforeCompile=shader=>{
  pigment.onBeforeCompile(shader);
  shader.vertexShader='varying vec3 handPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   handPoint=position*1000.;
  `);
  shader.fragmentShader='varying vec3 handPoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float u=handPoint.x * ${s.toFixed(1)}, v=-handPoint.z;
   float sideMask=1.-smoothstep(-9.,-2.,handPoint.y);
   float arc=u+5.0+.010*(v-36.)*(v-36.)-.063*(v-30.);
   float middle=v-48.+.32*u-.004*u*u;
   float topLine=v-62.-.0025*u*u+.085*u;
   float aa=clamp(fwidth(u)+fwidth(v),.3,5.);
   float a=exp(-abs(arc)/(.42+.18*aa))*smoothstep(7.,23.,v)*(1.-smoothstep(48.,65.,v));
   float b=exp(-abs(middle)/(.37+.19*aa))*smoothstep(-32.,-19.,u)*(1.-smoothstep(18.,36.,u));
   float c=exp(-abs(topLine)/(.36+.16*aa))*smoothstep(-19.,-6.,u)*(1.-smoothstep(23.,39.,u));
   float ripple=exp(-abs(middle-2.7-.05*u)/(.27+.1*aa))*(1.-smoothstep(0.,18.,abs(u-9.)));
   float ridge=exp(-abs(v-10.+.007*u*u)/(.55+.1*aa))*(1.-smoothstep(4.,24.,abs(u)));
   float pad=sideMask*(1.-smoothstep(45.,81.,v))*(1.-smoothstep(18.,38.,abs(u)));
   diffuseColor.rgb*=mix(vec3(1.),vec3(1.11,1.095,1.07),pad)*(1.-sideMask*(.20*a+.22*b+.17*c+.11*ripple+.09*ridge));
  `);
 };
 const polish=new T.MeshStandardMaterial({color:'#fff9ef',side:T.DoubleSide,roughness:.39,vertexColors:true});
 const xyz=(x,y,z)=>V(x*s,y,z),parts=[];
 function grid(name,n,h,shape,material=pigment,flex=false){
  const base=[],uv=[],index=[],colors=[],poses=[[],[],[]];
  const skin=new T.Color(grain?'#d49774':'#dca88e'),flush=new T.Color('#bc6858');
  for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
   const u=i/n,v=j/h,k=j*(n+1)+i;
   const [p,shade,red,custom]=shape(u,v,0);
   const c=(custom||skin.clone().lerp(flush,red)).multiplyScalar(shade);
   colors.push(c.r,c.g,c.b);base.push(p.x*.001,p.y*.001,p.z*.001);
   uv.push(.26+.085*(.5+.5*Math.cos(2*pi*u+.34*v)),.33+.116*v);
   if(i&&j)index.push(k-n-2,k-n-1,k,k-n-2,k,k-1);
   if(flex)for(let t=0;t<3;t++){const q=shape(u,v,t+1)[0];poses[t].push(q.x*.001,q.y*.001,q.z*.001);}
  }
  const geom=new T.BufferGeometry();geom.setIndex(index);
  geom.setAttribute('position',new T.Float32BufferAttribute(base,3));
  geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));geom.computeVertexNormals();
  if(flex){
   geom.morphAttributes.position=[];geom.morphAttributes.normal=[];
   for(const pose of poses){
    const target=new T.BufferGeometry();target.setIndex(index);
    target.setAttribute('position',new T.Float32BufferAttribute(pose,3));target.computeVertexNormals();
    geom.morphAttributes.position.push(target.attributes.position);geom.morphAttributes.normal.push(target.attributes.normal);
   }
  }
  const o=new T.Mesh(geom,material);hand.add(o);o.name='apprentice-'+name;o.receiveShadow=true;if(flex)parts.push(o);
  return o;
 }
 const palmCurve=new T.CatmullRomCurve3([[-39,23,19],[-14,26,19],[4,28,19],[24,34,20],[52,40,17],[69,40,14],[79,36,11],[87,24,7],[90,6,1]].map(p=>V(...p)));
 const palmStations=Array.from({length:61},(_,j)=>palmCurve.getPointAt(j/60));
 const palm=grid('palm',52,60,(u,v)=>{
  const a=2*pi*u,c=Math.cos(a),b=Math.sin(a),{x:z,y:w,z:d}=palmStations[Math.round(v*60)];
  const x=w*Math.sign(b)*Math.abs(b)**.89+.9-3*g((z-27)/18)-7.1*g((z-36)/22)*Math.max(-b,0)**3;
  const tendons=(.82*Math.cos(.334*x+.017*z)+.38*Math.sin(.67*x+.13*z))*g((z-49)/25);
  const base=78-.005*x*x-.135*x;
  const knuckle=g((z-base)/9)*g((Math.abs((x+1)%19)-9)/6);
  const pad=g((z-base+6)/10)*(.55+.45*Math.cos(.326*(x+8)));
  const valley=g((z-base-1)/9)*(.5+.5*Math.cos(.326*(x+17.6))); 
  const veins=g((x-6-4*Math.sin(z*.087))/1.1)*g((z-35)/20)+g((x+.32*z-4)/1.28)*g((z-30)/19);
  const crease=g((x+5+.01*(z-36)**2)/3)*g((z-34)/24)+g((z+.32*x-48-.004*x*x)/2.5);
  const ridge=8.7*g((x+24)/17)*g((z-37)/25)+3.1*g((x-25)/12)*g((z-33)/23);
  const y=Math.sign(c)*Math.abs(c)**.72*d+.035*z+Math.max(c,0)*(tendons+2.6*knuckle+.51*veins)
    +Math.max(-c,0)*(1.7*valley-2.8*pad+.57*crease-ridge+1.6*g(x/17)*g((z-37)/29));
  return [xyz(x,y,-z+g((z-87)/11)*(.006*x*x+.11*x+2*valley)+5*g((x-23)/7)*g((z-79)/10)),.99-.14*valley-.05*veins-.16*g((z+11)/8)+.055*tendons*Math.max(c,0),.48*knuckle+.22*Math.max(0,-c)+.17*pad];
 },palmar);
 // Interpolate tangent frames along the flexor side of each finger.
 function digit(id,profiles,r,thumb=false){
  const curves=profiles.map(path=>new T.CatmullRomCurve3(path.map(([x,y,z])=>V(x,y,-z))));
  const frames=curves.map(curve=>{
   const out=[];
   for(let i=0;i<=64;i++){
    const v=i/64,dir=curve.getTangentAt(v),pt=curve.getPointAt(v);
    const right=thumb?dir.clone().cross(V(-.88,.44,-.12)).normalize():V(1,0,0).addScaledVector(dir,-dir.x).normalize();
    const normal=right.clone().cross(dir).normalize();
    out.push({pt,right,normal});
   }
   return out;
  });
  function vertex(u,t,pose,lift=0){
   const a=2*pi*u,b=Math.sin(a),c=Math.cos(a),j0=thumb?.51:.41,j1=thumb?.73:.703;
   const {pt,right,normal}=frames[pose][Math.round(t*64)];
   const hinge=g((t-j0)/.062)+.78*g((t-j1)/.054);
   const cut=k=>g((t-k+.014*c)/.013)+.62*g((t-k-.041+.013*c)/.012);
   const crease=(cut(j0)+cut(j1))*Math.abs(c)**2;
   const tip=Math.sqrt(Math.max(0,1-Math.max(0,(t-.88)/.12)**2));
   const rr=r*(1.08-.305*t+.087*hinge-.046*crease+.075*g((t-.86)/.086)+.10*g((t-.21)/.135))*tip;
   const root=T.MathUtils.smoothstep(t,0,.2);
   const scale=thumb?(.30+.7*root+.16*g((t-.29)/.181)):(.49+.51*root);
   const p=pt.clone().addScaledVector(right,rr*b*scale).addScaledVector(normal,rr*c*(c>0?.91:1.06)*scale+lift);
   const pad=Math.max(0,-c)*g((t-.22)/.4);
   return [xyz(p.x,p.y,p.z),.987+.016*c-.145*crease-(thumb?.01:.05)*g(t/.14)-.025*g((t-1)/.05)+.07*pad,.47*hinge+.36*t+.12*pad];
  }
  const digitMesh=grid(id,24,64,vertex,pigment,true);
  // Match the normals of the buried proximal rings to the surrounding
  // palm. Both hands are mirrored; winding follows the sign of s.
  const geo=digitMesh.geometry;
  const surface=palm.geometry.attributes;
  const src=surface.position,unit=V(),pt=V(),target=V();
  for(let j=0;j<(thumb?32:24);j++){
   for(let i=0;i<=24;i++){
    const k=j*25+i;
    pt.fromBufferAttribute(geo.attributes.position,k);
    let nearest=Infinity,at=0;
    for(let n=53*24;n<src.count;n++){
     const d=(pt.x-src.getX(n))**2+(pt.y-src.getY(n))**2+(pt.z-src.getZ(n))**2;
     if(d<nearest){nearest=d;at=n;}
    }
    target.fromBufferAttribute(surface.normal,at);
    const weight=(1-T.MathUtils.smoothstep(j,thumb?16:12,thumb?32:24))*(1-T.MathUtils.smoothstep(nearest,0,.000083));
    for(const arr of [geo.attributes.normal,...geo.morphAttributes.normal]){
     unit.fromBufferAttribute(arr,k);
     if(unit.dot(target)<-.25)continue;
     unit.lerp(target,weight*.94).normalize();arr.setXYZ(k,unit.x,unit.y,unit.z);
    }
   }
  }
  grid('nail',14,12,(u,v,p)=>{
   const b=(u-.5)*2,angle=b*.123*Math.sqrt(1-.66*(v*2-1)**4);
   const t=(48+12*v)/64;
   const [q]=vertex(angle,t,p,.24+.27*(1-b*b));
   const c=new T.Color('#d89881').lerp(new T.Color('#ffe5c5'),.6*g((v-.95)/.069)+.25*g((v-.12)/.083));
   return [q,1-.14*g(v/.055)-.08*b*b,0,c];
  },polish,true);
 }
 for(let i=0;i<4;i++){
  const x=[-28,-8.3,11.2,30.4][i],z=[77,80,77,65][i],len=[74,80,74,55][i],r=[9.35,9.75,8.96,6.98][i];
  const a=i===3?.203:(i-1.42)*.066;
  const paths=[0,1,2,3].map(mode=>{
   const spread=[1.18,.47,.24,.38][mode],c=i===3?.214:i*.055;
   const angles=mode===3?(i===0?[.38,.96,1.84,2.15]:[.25+c*1.7,.68+c*3.6,1.27+c*4.7,1.89+c*4.8]):mode===2?[.46,1.46,2.41,3.06]:mode===1?[.33+c,.84+c,1.21+c,1.49+c]:[.019+c,.139+c,.22+c,.27+c];
   const path=[[x*.8,0,z-21],[x,2,z]];let y=2,d=z;
   for(let j=0;j<4;j++){
    const size=[.34,.28,.22,.16][j]*len;
    y-=size*Math.sin(angles[j]);d+=size*Math.cos(angles[j]);
    path.push([x+spread*a*(d-z),y,d]);
   }
   if(mode===3&&i===0){
    path.splice(2,4,[-29,-5,99],[-30,-17,115],[-31,-31,120],[-32,-43,117]);
   }
   return path;
  });
  digit('finger',paths,r);
 }
 digit('thumb',[
  [[-19,-7,22],[-30,-10,36],[-46,-13,57],[-54,-16,73],[-60,-19,86],[-60,-21,92]],
  [[-19,-7,22],[-30,-10,36],[-45,-18,54],[-48,-25,70],[-49,-30,82],[-46,-32,89]],
  [[-19,-7,22],[-30,-10,36],[-40,-17,57],[-44,-29,79],[-38,-37,99],[-28,-37,108]],
  [[-19,-7,22],[-30,-10,36],[-41,-18,55],[-45,-35,75],[-41,-50,91],[-34,-58,100]]
 ],10.65,true);
 // Bend the hidden end of the wrist onto the forearm axis, retaining the
 // rotation of the palm. This closes the skin under the lining when turned.
 const attr=palm.geometry.attributes.position,rest=attr.clone(),point=V(),offset=V();
 const rel=new T.Quaternion(),aim=new T.Quaternion();
 attr.setUsage(T.DynamicDrawUsage);
 // Blend the closed shape separately on each ray, including its nail.
 const supports={head:[.12,.10,.15,.57,.68],body:[.16,.125,.12,.165,.8],arms:[.105,.14,.15,.61,.44],reach:[.02,.24,.4,.57,.54]};
 function pose(curl,grip,wrist,kind,amount,follow=0){
  for(const part of parts)part.geometry=part.userData.rest;
  const pinch=kind==='keyFound'?amount:0,profile=supports[kind];
  for(let i=0;i<parts.length;i++){
   const index=i>>1,relaxed=curl*[.67,.86,1.03,1.46,.82][index]+follow*[.021,.038,.056,.082,.012][index];
   const bend=profile?T.MathUtils.lerp(relaxed,profile[index],amount):relaxed;
   const w=parts[i].morphTargetInfluences;
   w[0]=bend*(1-pinch)*(1-grip);w[1]=grip;w[2]=pinch;
  }
  const axis=offset.set(0,0,1).applyQuaternion(wrist.quaternion).applyQuaternion(rel.copy(hand.quaternion).invert());
  rel.setFromUnitVectors(point.set(0,0,1),axis);
  for(let j=0;j<=20;j++){
   const d=-palmStations[j].x;
   const w=T.MathUtils.smoothstep(d,-8,23);
   aim.identity().slerp(rel,w);
   for(let i=0;i<=52;i++){
    const k=j*53+i;
    point.fromBufferAttribute(rest,k).applyQuaternion(aim);
    attr.setXYZ(k,point.x,point.y,point.z);
   }
  }
  // Thenar pad and first web space shorten together in opposition.
  const thumb=parts[8].morphTargetInfluences;
  const opposition=thumb[0]*.38+thumb[1]*.94+thumb[2];
  for(let j=21;j<=60;j++)for(let i=26;i<=52;i++){
   const k=j*53+i,x=rest.getX(k)*s,z=-rest.getZ(k);
   const bulge=g((x+.031)/.014)*g((z-.043)/.022)*opposition;
   const web=g((x+.04)/.011)*g((z-.054)/.015)*T.MathUtils.smoothstep(j,21,29);
   attr.setXYZ(k,rest.getX(k)+s*(.0032*bulge-.003*web*(1-opposition)),
    rest.getY(k)-.0048*bulge-.003*web,rest.getZ(k)-.0025*web);
  }
  attr.needsUpdate=true;palm.geometry.computeVertexNormals();
 }
 // The contact target stores the corrected shape separately. The first
 // three targets remain the unconstrained animation used at the next tick.
 const fingers=[];
 for(let i=0;i<5;i++){
  const pair=parts.slice(i*2,i*2+2);
  for(const part of pair){
   const geo=part.geometry;
   part.userData.rest=geo;
   part.userData.flex=new T.BufferGeometry();
   part.userData.flex.setIndex(geo.index);
   for(const name of ['uv','color'])part.userData.flex.setAttribute(name,geo.attributes[name]);
   for(const name of ['position','normal']){
    const buffer=geo.attributes[name].clone().setUsage(T.DynamicDrawUsage);
    part.userData.flex.setAttribute(name,buffer);
   }
   part.updateMorphTargets();part.frustumCulled=false;
  }
  const rings=Array.from({length:65},()=>({center:V(),offset:V(),weight:0,r:0}));
  fingers.push({pair,rings});
 }
 const grad=V(),delta=V(),centre=V(),probe=V(),scratch=V(),out=V();
 function unposed(part,k,v){
  const geom=part.geometry,w=part.morphTargetInfluences;
  v.fromBufferAttribute(geom.attributes.position,k).multiplyScalar(1-w[0]-w[1]-w[2]);
  for(let j=0;j<3;j++)if(w[j])v.addScaledVector(scratch.fromBufferAttribute(geom.morphAttributes.position[j],k),w[j]);
  return v;
 }
 function solve(shapes,kind){
  const report=hand.userData.contacts=[];
  for(let i=0;i<5;i++){
   const {pair,rings}=fingers[i],skin=pair[0];
   const sheet=kind!=='rod'&&kind!=='keyFound';
   const target=kind==='arms'?(i<2?0:1):0;
   const support=sheet?(i<3||kind==='arms'&&i===3):kind==='keyFound'?i===0||i===4:true;
   const first=i===4?13:10;
   for(let j=first;j<=64;j++){
    const ring=rings[j],k=j*25;
    const c=ring.center;
    c.copy(unposed(skin,k,probe)).add(unposed(skin,k+12,probe)).multiplyScalar(.5);
    ring.r=Math.max(c.distanceTo(probe),c.distanceTo(unposed(skin,k+6,probe)));
    ring.offset.set(0,0,0);
    ring.weight=T.MathUtils.smoothstep(j,first,first+15);
   }
   // A smooth displacement over neighbouring sections preserves the nail
   // bed and avoids a sharp kink at the contact point.
   function move(j,amount){
    const extent=amount<0?28:17;
    for(let k=Math.max(first,j-extent);k<=Math.min(64,j+extent);k++){
     const influence=.5+.5*Math.cos(pi*(k-j)/extent);
     rings[k].offset.addScaledVector(grad,amount*influence*rings[k].weight);
    }
   }
   let min=1,best=0,hit;
   for(let pass=0;pass<12;pass++){
    min=1;
    for(let j=first;j<=64;j++){
     const ring=rings[j];
     centre.copy(ring.center).add(ring.offset);
     for(let h=0;h<shapes.length;h++){
      const d=shapes[h](centre)-ring.r;
      if(d<min){min=d;best=j;hit=shapes[h];}
     }
    }
    if(min<-.00006){
     const ring=rings[best];
     hit(centre.copy(ring.center).add(ring.offset),grad);
     move(best,Math.min(.008,.00014-min));
    }else if(pass===0&&support){
     let gap=1;
     for(let j=37;j<64;j++){
      const ring=rings[j];
      for(let h=0;h<shapes.length;h++){
       if(kind==='arms'&&h!==target)continue;
       const d=shapes[h](ring.center)-ring.r;
       if(d<gap){gap=d;best=j;hit=shapes[h];}
      }
     }
     if(gap>.016||gap<.00012)break;
     hit(rings[best].center,grad);
     move(best,-Math.min(gap,.013));
    }else break;
   }
   // The ring envelope is conservative near the tips. Finish on actual
   // skin samples so the pad, rather than a bounding sphere, meets the object.
   for(let pass=0;pass<5;pass++){
    min=1;
    let pointIndex=0;
    for(let j=first;j<=64;j++){
     const ring=rings[j];
     centre.copy(ring.center).add(ring.offset);
     for(const shape of shapes){
      if(shape(centre)-ring.r>Math.min(min+.001,.007))continue;
      for(let k=j*25;k<j*25+24;k++){
       const d=shape(unposed(skin,k,probe).add(ring.offset));
       if(d<min){min=d;best=j;hit=shape;pointIndex=k;}
      }
     }
    }
    if(min===1||Math.abs(min-.00016)<.0001||pass===4)break;
    if(min>0&&(!support||min>.005||best<first+10))break;
    hit(unposed(skin,pointIndex,probe).add(rings[best].offset),grad);
    move(best,.00016-min);
   }
   report.push(min===1?null:min);
   for(const part of pair){
    const nail=part!==skin,geo=part.geometry;
    const result=part.userData.flex.attributes.position,normal=part.userData.flex.attributes.normal;
    const w=part.morphTargetInfluences;
    for(let k=0;k<result.count;k++){
     const j=nail?48+Math.floor(k/15):Math.floor(k/25);
     unposed(part,k,out).add(rings[j].offset);
     result.setXYZ(k,out.x,out.y,out.z);
     delta.fromBufferAttribute(geo.attributes.normal,k).multiplyScalar(1-w[0]-w[1]-w[2]);
     for(let t=0;t<3;t++)if(w[t])delta.addScaledVector(scratch.fromBufferAttribute(geo.morphAttributes.normal[t],k),w[t]);
     normal.setXYZ(k,delta.x,delta.y,delta.z);
    }
    result.needsUpdate=normal.needsUpdate=true;
    part.geometry=part.userData.flex;
   }
  }
 }

 return {hand,pose,solve};
};
