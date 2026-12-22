'use strict';
// Coordinates in metres, +Z faces the workshop aisle.
window.buildShadowMaster=function({scene,camera,station,stations,colliders,toast,getProgress}){
 const T=THREE,V=(...a)=>new T.Vector3(...a),pi=Math.PI;
 function joint(parent,name,x=0,y=0,z=0){
  const o=new T.Group();o.name=name;o.position.set(x,y,z);parent.add(o);return o;
 }
 const actor=joint(scene,'workshop-master',-9.98,.04,-2.35);
 actor.userData.dynamic=true;actor.rotation.y=.23;
 const mat=(color,opts={})=>new T.MeshStandardMaterial({color,roughness:.83,...opts});
 const fabric=c=>mat(c,{map:window.CourtyardDetails.maps.cloth,bumpMap:window.CourtyardDetails.maps.cloth,bumpScale:.0021});
 const linen=mat('#cdc6b4',{side:T.DoubleSide,bumpMap:window.CourtyardDetails.maps.cloth,bumpScale:.00044,roughness:.93});
 const blush=mat('#bd7355'),crease=mat('#8e4c3b'),ink=mat('#241c1b');
 const sole=mat('#ac9878'),cord=mat('#aa7c49',{roughness:.69});
 function mesh(parent,geo,m,x=0,y=0,z=0){
  const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o;
 }
 function oval(g,m,x,y,z,w,h,d){
  const o=mesh(g,new T.SphereGeometry(1,24,16),m,x,y,z);o.scale.set(w,h,d);return o;
 }
 function line(g,m,r,...pts){
  const curve=new T.CatmullRomCurve3(pts.map(p=>V(...p)));
  return mesh(g,new T.TubeGeometry(curve,Math.max(5,pts.length*3),r,7,false),m);
 }
 function circle(g,m,x,y,z,r,width){
  return mesh(g,new T.TorusGeometry(r,width,7,36),m,x,y,z);
 }
 // The trousers use the earlier, worn cotton atlas.
 const atlas=window.masterOutfit?new T.TextureLoader().load(window.masterOutfit):null;
 if(atlas){atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=4;}
 function textile(tint,gain){
  const m=mat(atlas?'#ffffff':tint,{map:atlas,bumpMap:atlas,bumpScale:.00072,roughness:.94,side:T.DoubleSide});
  if(atlas)m.color.multiplyScalar(gain);
  return m;
 }
 const trousers=textile('#4d4743',1.32);
 const sq=x=>Math.exp(-x*x),mix=(a,b,t)=>a+(b-a)*t;
 function pattern(g,name,m,n,h,fn){
  const positions=[],uv=[],idx=[];
  for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
   const [v,x,y]=fn(i/n,j/h);
   positions.push(v.x,v.y,v.z);uv.push(x/1024,1-y/1536);
   if(i&&j){const k=j*(n+1)+i;idx.push(k-n-2,k-n-1,k,k-n-2,k,k-1);}
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(idx);geo.computeVertexNormals();
  const o=mesh(g,geo,m);o.name=name;return o;
 }
 const seam=fabric('#66707c'),binding=fabric('#303749'),welt=mat('#d0bf9b');
 const lower=[];
 // Directional light falls off in the recesses of the garment and under the hem.
 function clothTone(piece,tones){
  piece.geometry.setAttribute('color',new T.Float32BufferAttribute(tones,3));
  piece.material.vertexColors=true;
  return piece;
 }
 const gabardine=trousers.clone();
 gabardine.color.multiplyScalar(1.27);gabardine.roughness=.89;
 const shoeCotton=mat('#33363b',{bumpMap:window.CourtyardDetails.maps.cloth,bumpScale:.00085,roughness:.91}),weltCloth=fabric('#88807a'),ankleCloth=fabric('#8f8a78');
 const thread=mat('#a29a80'),shank=mat('#41382d'),piping=mat('#342f2a');
 for(const m of [shoeCotton,weltCloth,ankleCloth,shank,piping])m.side=T.DoubleSide;
 // Feathered contact shadows stay in the sole's local space.
 function groundShade(parent,width,depth,z,alpha,soft,y){
  const geo=new T.PlaneGeometry(2*width,2*depth,30,40),p=geo.attributes.position,rgba=[];
  for(let k=0;k<p.count;k++){
   const r=Math.hypot(p.getX(k)/width,p.getY(k)/depth);
   rgba.push(1,1,1,alpha*(1-T.MathUtils.smoothstep(r,soft,1))**1.6);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(rgba,4));
  const o=mesh(parent,geo,new T.MeshBasicMaterial({color:'#090604',vertexColors:true,transparent:true,depthWrite:false}),0,y,z);
  o.rotation.x=-pi/2;o.castShadow=o.receiveShadow=false;o.name='floor-contact';
 }
 groundShade(actor,.395,.35,-.045,.37,.06,.00055);
 // The window casts a broad, soft shadow opposite its light. A small number of
 // overlapping lobes follow the weight shift without a second shadow-map pass.
 const cast=joint(scene,'workshop-floor-penumbra',actor.position.x,.04,actor.position.z);
 cast.userData.dynamic=true;cast.rotation.y=.654;
 groundShade(cast,.34,.61,-.34,.36,.28,.0006);
 groundShade(cast,.435,.73,-.862,.31,.36,.00068);
 groundShade(cast,.326,.412,-1.363,.23,.21,.00072);
 for(const s of [-1,1]){
  const spread=s>0?.124:.135,step=s>0?.082:-.079;
  const leg=joint(actor,'trouser',s*spread,0,step);
  // The supporting shin rises nearly straight from the heel, the other knee
  // remains elastically flexed. A slightly oblique hem settles over the shoe.
  const shape=new T.CatmullRomCurve3([[.095,.071,.071],[.113,.073,.074],[.143,.074,.079],[.191,.07,.077],[.268,.073,.081],[.33,.075,.085],[.397,.076,.083],[.46,.081,.09],[.53,.082,.093],[.607,.09,.103],[.69,.096,.105],[.786,.092,.096]].map(p=>V(...p)));
  const tones=[];
  function panel(u,v,colors=false){
   const a=2*pi*(u-.5),c=Math.cos(a),b=Math.sin(a),{x:h,y:w,z:d}=shape.getPointAt(v);
   const hem=sq((h-.095)/.073),stride=T.MathUtils.smoothstep(h,.145,.742);
   const knee=sq((h-.45)/.134),outer=s*b;
   const y=h+hem*(.011*c-.006*outer+.002*Math.cos(a*3+s))+.004*s*(1-stride);
   const bend=s>0?.024:.054;
   const z=bend*knee-step*stride-.012*sq((h-.298)/.084)+.013*hem;
   const x=s*(.081-spread)*stride+.007*s*knee;
   // A few individual compression folds and directional creases, rather than uniform rings.
   const crease=(center,skew,bias,radius)=>sq((y-center-skew*outer-bias*c)/radius);
   const f1=.010*crease(.147+s*.005,.015,-.014,.017)-.006*crease(.165+s*.005,.014,-.015,.01);
   const f2=.007*crease(.19,-.022,.02,.021)-.004*crease(.211,-.023,.021,.011);
   const f3=(.009*crease(.436+s*.014,-.027,.023,.018)-.007*crease(.455+s*.014,-.03,.025,.011))*(.74-.36*c);
   const f4=(.008*crease(.5+s*.012,.027,.014,.023)-.004*crease(.522+s*.012,.026,.01,.013))*(.8-.33*c);
   const f5=.005*crease(.396,-.031,-.027,.017)*sq((outer-.4)/.76);
   const pinTuck=.0037*Math.cos(7*a+s+6*y)+.0018*Math.cos(13*a-10*y)+.0022*Math.cos(5*a+20*y);
   const fall=(1-.46*knee)*pinTuck;
   const fold=(f1+f2+f3+f4+f5+fall)*T.MathUtils.smoothstep(v,0,.047);
   const volume=1+.045*sq((h-.6)/.13)*c;
   const p=V(x+(.87*w+fold*.75)*b,y,z+(.87*d+fold*.75)*volume*c);
   if(colors){
    const ao=(.94+.07*outer)*(1-.42*T.MathUtils.smoothstep(y,.644,.739))*(1-.22*hem+.15*Math.tanh(fold*119));
    tones.push(ao*.9,ao*.959,ao*1.05);
   }
   const across=2*Math.asin(Math.sin(a))/pi;
   return [p,499+s*(162-44*v)+across*(88+6*v),1515-760*v];
  }
  const clothLeg=clothTone(pattern(leg,'creased-trousers',gabardine,72,124,(u,v)=>panel(u,v,true)),tones);
  const seamPoint=(i,offset=0)=>panel(.5+s*(.25+offset),i)[0].toArray();
  const sideSeam=line(leg,binding,.00165,...Array.from({length:74},(_,i)=>seamPoint(i/74)));
  const topStitch=line(leg,seam,.00062,...Array.from({length:74},(_,i)=>seamPoint(i/74,.011)));
  const roll=line(leg,binding,.00165,...Array.from({length:73},(_,i)=>panel(i/72,.001)[0].toArray()));
  const cuff=line(leg,seam,.00071,...Array.from({length:73},(_,i)=>panel(i/72,.015)[0].toArray()));
  const facing=pattern(leg,'trousers-hem',binding,72,4,(u,v)=>{
   const p=panel(u,.002)[0];
   return [V(p.x*(1-.11*v),p.y+.018*v,p.z*(1-.11*v)),1024*u,1536*v];
  });
  // Transfer pelvis motion to the legs while both shoes remain planted.
  for(const piece of [clothLeg,sideSeam,topStitch,roll,cuff,facing]){
   const geo=piece.geometry,base=geo.attributes.position;
   geo.morphAttributes.position=[-1,1].map(dir=>{
    const attr=base.clone();
    for(let i=0;i<base.count;i++){
     const y=base.getY(i),hip=T.MathUtils.smoothstep(y,.175,.735),k=sq((y-.445)/.114);
     const crease=.0038*sq((y-.426)/.084)*Math.sin(y*85+s*29*base.getX(i));
     attr.setXYZ(i,base.getX(i)+dir*(.031*hip+.007*k),
      y-dir*(.004*hip+s*.003*k),base.getZ(i)+dir*(.018*hip+.012*k+crease));
    }
    return attr;
   });
   piece.updateMorphTargets();lower.push(piece);
  }
  const foot=joint(leg,'cloth-shoe');foot.rotation.y=s>0?.112:-.278;
  groundShade(foot,.113,.218,.048,.58,.28,.0008);
  groundShade(foot,.075,.163,.048,.81,.66,.001);
  // Asymmetric last, softened square toe, waist pinch and upturned toe spring.
  function last(a){
   const c=Math.cos(a),b=Math.sin(a),d=Math.sign(c)*Math.pow(Math.abs(c),.845);
   const W=.0538+.0055*d-.007*sq((d+.39)/.26);
   const x=Math.sign(b)*Math.pow(Math.abs(b),.77)*W-s*(.011*Math.max(0,d)**2+.002*sq((d+.42)/.22));
   const z=.053+.134*d;
   const spring=.008*T.MathUtils.smoothstep(d,.62,1)**2+.0025*sq((d+.39)/.28);
   return {x,z,spring};
  }
  const stack=[[0,.956],[.0015,.989],[.004,.998],[.006,.985],[.008,1],[.017,1.008],[.02,.995],[.021,.98]];
  function solePoint(u,y,r){
   const {x,z,spring}=last(u*2*pi);
   return V(x*r,y+spring,.053+(z-.053)*r);
  }
  pattern(foot,'layered-sole',sole,88,7,(u,v)=>{
   const [y,r]=stack[Math.round(v*7)];return [solePoint(u,y,r),0,0];
  });
  for(const [y,r,m] of [[.0024,.00245,shank],[.0065,.0011,piping],[.011,.0009,thread],[.015,.0009,thread],[.019,.0017,welt]]){
   line(foot,m,r,...Array.from({length:89},(_,j)=>solePoint(j/88,y,1.004).toArray()));
  }
  // Running cotton stitches down the edge of the stacked sole, batched into one mesh.
  const stitches=new T.InstancedMesh(new T.SphereGeometry(1,5,3),welt,96);
  for(let i=0;i<96;i++){
   const o=new T.Object3D();o.position.copy(solePoint((i+.5)/96,.013,1.012));
   o.scale.set(.00078,.0039,.00078);o.rotation.z=.13;o.updateMatrix();stitches.setMatrixAt(i,o.matrix);
  }
  foot.add(stitches);
  // Shaped vamp rises to the instep and descends again at the heel.
  const vampTone=[];
  function vamp(u,v,color=false){
   const a=2*pi*u,c=Math.cos(a),b=Math.sin(a);
   const p=solePoint(u,.021,.974);
   const front=T.MathUtils.smoothstep(c,-.05,1);
   const t=v*v*(1.9-.9*v),rise=.067+.022*front-.011*b*b;
   const flex=.0023*sq((v-.68)/.23)*Math.sin(49*v+1.5*b)*front;
   const q=V(mix(p.x,.038*b,.9*t*t),mix(p.y,rise,1-(1-v)**1.76)+flex,mix(p.z,.002+.063*c,t));
   if(color){
    const tone=(.69+.4*sq((v-.57)/.42)+.38*front+.11*c+.17*flex/.0023);
    vampTone.push(tone*.96,tone,tone*1.06);
   }
   return [q,1024*u,1536*v];
  }
  const boot=clothTone(pattern(foot,'cotton-vamp',shoeCotton,80,34,(u,v)=>vamp(u,v,true)),vampTone);
  const edgePath=(v,m,r)=>line(foot,m,r,...Array.from({length:81},(_,i)=>vamp(i/80,v)[0].toArray()));
  edgePath(1,piping,.0028);edgePath(.945,weltCloth,.0013);edgePath(.078,weltCloth,.0012);
  line(foot,weltCloth,.001,...Array.from({length:19},(_,i)=>vamp(.5,i/18)[0].toArray()));
  const sock=pattern(foot,'rib-knit-sock',ankleCloth,88,19,(u,v)=>{
   const a=2*pi*u,r=1+.022*Math.sin(38*a)+.023*Math.sin(21*v+Math.cos(a));
   return [V(.037*r*Math.sin(a),.051+.104*v,.004+.05*r*Math.cos(a)),1024*u,1536*v];
  });
 }
 const upper=joint(actor,'breath',0,.81,0);
 // A single cotton material, laid out in metres on each tailored panel.
 const denim=window.indigo31?new T.TextureLoader().load(window.indigo31):null;
 if(denim){
  denim.wrapS=denim.wrapT=T.MirroredRepeatWrapping;
  denim.anisotropy=8;denim.colorSpace=T.SRGBColorSpace;
 }
 function cotton(color,gain=1){
  const m=mat(denim?color:'#42536b',{map:denim,bumpMap:denim,bumpScale:.00049,roughness:.89,side:T.DoubleSide,vertexColors:true});
  m.color.multiplyScalar(gain);
  if(denim)m.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    vec3 weave=texture2D(map,vMapUv).rgb;
    float y=dot(weave,vec3(.27,.54,.19));
    vec2 uv=vMapUv*17.;
    vec2 line=abs(fract(uv)-.5);
    vec2 stripe=1.-smoothstep(vec2(.025),vec2(.054)+fwidth(uv),line);
    diffuseColor.rgb*=vec3(.118,.183,.206)*(.58+min(1.3,8.*y))*(1.-.18*stripe.x-.13*stripe.y);
   `);
  };
  return m;
 }
 const indigo=cotton('#fffefa',1.48),facing=cotton('#dae1ed'),padding=cotton('#fffefa',1.4);
 const piping31=mat('#53696c'),button31=mat('#e3d7ba',{roughness:.59}),edge31=mat('#1a202e');
 const fade=(x,a,b)=>T.MathUtils.smoothstep(x,a,b);
 // Ambient occlusion along the seam allowances and the underarm.
 function dye(o,fn){
  const pos=o.geometry.attributes.position,colors=[];
  for(let k=0;k<pos.count;k++){
   const v=fn(pos.getX(k),pos.getY(k),pos.getZ(k),k);
   colors.push(v,v,v);
  }
  o.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  return o;
 }
 const clothUV=(p,u,v)=>[p,1024*u/.353,1536*v/.353];
 const cut=new T.CatmullRomCurve3([[-.106,.226,.157],[-.087,.224,.155],[.024,.213,.145],[.095,.201,.141],[.155,.195,.148],[.223,.187,.14],[.302,.186,.134],[.404,.199,.131],[.461,.201,.124],[.495,.195,.119],[.526,.181,.11],[.548,.152,.096],[.572,.1,.076],[.587,.061,.061]].map(p=>V(...p)));
 const samples=Array.from({length:2401},(_,k)=>cut.getPointAt(k/2400));
 function torsoPoint(a,t){
  const i=t*2400,l=Math.min(2399,Math.floor(i));
  const {x:y,y:w,z:d}=samples[l].clone().lerp(samples[l+1],i-l),c=Math.cos(a),sn=Math.sin(a),b=Math.abs(sn),side=sn*sn;
  const belly=.006*sq((y-.16)/.17),slouch=.031*fade(y,.435,.594)-.006*sq((y-.387)/.123);
  const fold=(centre,width)=>sq((y-centre)/width);
  const pull=.24-.15*b+.023*sn;
  const tension=b*(.011*fold(pull,.024)-.007*fold(pull+.029,.015)+.009*fold(pull+.09+.035*sn,.025)-.006*fold(pull+.116+.035*sn,.018));
  const shoulder=.8*sq((b-.66)/.28)*(.007*fold(.52-.076*b,.021)-.004*fold(.549-.076*b,.012)+.006*fold(.397-.108*b,.025));
  const back=fade(-c,0,.32)*(.013*sq((b-.51)/.31)*fold(.417,.09)-.007*sq(sn/.18)*fold(.367,.174)
   +.011*fold(.398,.147)-.007*fold(.174,.072)+.005*fold(.093+.05*sn,.022)-.0035*fold(.119+.05*sn,.014));
  const ridge=(.0038*Math.cos(11*a+4*y)+.0024*Math.sin(17*a-6*y)+.0013*Math.cos(24*a+.3))*sq((y-.06)/.32);
  const gravity=(.0055*Math.sin(17*a+1.5*Math.sin(y*14))+.004*Math.cos(9*a-.9*sn+3*y))*fold(-.011,.135);
  const drape=.008*fold(.326-.21*b+.037*sn,.03)-.005*fold(.286-.21*b+.037*sn,.018);
  const r=tension+shoulder+back+ridge+gravity+drape*fade(b,.05,.6)+.0018*Math.sin(5*a+19*y)*fold(.31,.23);
  const fit=fade(y,.49,.575);
  return V((w*(.87+.13*fit)+r*.71)*sn+.004*Math.sin(5*y),y-.014*side*t+.006*sn+.006*Math.cos(a*3)*(1-t),slouch+belly+(d*(.83+.17*fit)+r*.71)*c+.012*fold(.527,.115));
 }
 const armMid=.69,armHalf=.18,armArc=.599;
 function armhole(side,a){
  return torsoPoint(side*(pi/2+armArc*Math.sin(a)),armMid+armHalf*Math.cos(a));
 }
 for(const front of [true,false]){
  const panel=pattern(upper,front?'jacket-front':'jacket-back',indigo,88,200,(u,v)=>{
   if(v>=.51&&v<=.87)v=mix(v,armMid-armHalf*Math.cos(pi*(v-.51)/.36),Math.abs(2*u-1)**8);
   const notch=armArc*Math.sqrt(Math.max(0,1-((v-armMid)/armHalf)**2));
   const a=(u-.5)*(pi-2*notch)+(front?0:pi),p=torsoPoint(a,v);
   return clothUV(p,.16*(a-(front?0:pi)),p.y+.045*fade(v,.8,1));
  });
  dye(panel,(x,y,z)=>{
   const underarm=.41*sq((Math.abs(x)-.175)/.042)*sq((y-.27)/.158);
   const lapel=front?.32*sq(x/.018):0;
   const collar=.38*sq((y-.579)/.031);
   return (1-underarm-lapel-collar)*(.98+.08*Math.sin(60*y+17*x))*(.96+.064*Math.sin(29*y+x*12)+.055*Math.sin(54*x-17*y));
  });
 }
 // Running stitches are a single mesh; individual stitches follow the fabric.
 const threadPoints=[];
 function stitches(path,n,offset=0){
  for(let j=0;j<n;j++)for(const f of [.055,.66]){
   const p=path((j+f)/n);threadPoints.push(p.x,p.y,p.z+offset);
  }
 }
 const points=(fn,n=30)=>Array.from({length:n+1},(_,j)=>fn(j/n).toArray());
 const surfacePoint=(a,t,h)=>torsoPoint(a,t).add(V(Math.sin(a)*h,0,Math.cos(a)*h));
 // Curved patch pockets with separately turned top edges and recessed openings.
 for(const [side,mid,span,bottom,height] of [[1,.474,.258,.516,.161],]){
  const pos=(u,v,r=0)=>{
   const a=side*mid+(2*u-1)*span;
   const t=bottom+height*v+.021*Math.pow(Math.abs(u*2-1),8)*(1-v)**8-.005*Math.sin(u*pi)*v*v;
   const rise=.0016+.008*Math.sin(pi*u)*(.18+.82*v)+.0016*Math.sin(15*u+v)*v;
   return surfacePoint(a,t,rise+r);
  };
  const pocket=pattern(upper,'patch-pocket',padding,36,29,(u,v)=>clothUV(pos(u,v),u*span*.37,v*height*.76));
  dye(pocket,(x,y,z,k)=>.89+.095*Math.cos(k%37*.4)-.22*sq((Math.floor(k/37)-26)/1.3));
  const lip=pattern(upper,'turned-pocket',facing,36,4,(u,v)=>clothUV(pos(u,1,-.002*v),u*.152,v*.002));
  dye(lip,()=>.45);
  line(upper,piping31,.0018,...points(u=>pos(u,1)));
  for(const u of [.038,.962])stitches(v=>pos(u,v,.0008),26);
  for(const v of [.039,.883,.96])stitches(u=>pos(u,v,.0008),24);
  // A short red sketch pencil sits between the front of the shirt and the breast pocket.
  if(bottom>.5){
   const point=pos(.66,1,-.005),pencil=joint(upper,'sketch-pencil',...point.toArray());
   pencil.rotation.set(-.038,.49,-.103);
   const lacquer=mat('#8a3e31',{roughness:.64}),wood=mat('#bf9266'),brass=mat('#ad8351',{roughness:.47,metalness:.51});
   mesh(pencil,new T.CylinderGeometry(.0034,.0034,.054,6),lacquer,0,.003,0);
   mesh(pencil,new T.CylinderGeometry(.00346,.00346,.00065,6),brass,0,.025,0);
   mesh(pencil,new T.CylinderGeometry(.00344,.00344,.00035,6),brass,0,.0234,0);
   mesh(pencil,new T.CylinderGeometry(.00324,.0034,.0011,6),wood,0,.0302,0);
   mesh(pencil,new T.CylinderGeometry(.001,.001,.001,10),ink,0,.0304,0);
  }
 }
 for(const s of [-1,1]){
  for(const [start,end] of [[.87,1],[0,.51]])line(upper,piping31,.0012,...points(t=>surfacePoint(s*pi/2,mix(start,end,t),.0005)));
  line(upper,piping31,.0017,...points(t=>surfacePoint(s*pi*t,.004,.0006),60));
  stitches(t=>surfacePoint(s*pi*t,.019,.0014),110);
 }
 const placket=(t,x=0,z=0)=>surfacePoint(0,t,.0027+z).add(V(x,0,0));
 const facingPanel=pattern(upper,'button-band',facing,12,102,(u,v)=>clothUV(placket(v*.903,(u-.5)*.032),u*.032,v*.637));
 dye(facingPanel,(x,y,z,k)=>.91+.11*Math.cos(k%13));
 for(const sign of [-1,1]){
  line(upper,piping31,.0014,...points(t=>placket(t*.9,sign*.015,.0006),60));
  stitches(t=>placket(t*.9,sign*.012,.0015),109);
 }

 for(const t of [.08,.20,.32,.44,.56,.68,.8,.891]){
  const [x,y,z]=placket(t,0,.004);
  oval(upper,button31,x,y,z,.0059,.0059,.0022);
  for(const i of [-1,1])oval(upper,edge31,x+.00145*i,y,z+.002,.00069,.00069,.00053);
 }
 // Neck surface narrows toward the jaw. The stand collar flares around it
 // and falls away from the chin in front, with a visible cotton lining.
 const lateral=window.masterSide?new T.TextureLoader().load(window.masterSide):null;
 if(lateral){lateral.colorSpace=T.SRGBColorSpace;lateral.anisotropy=4;}
 const neckMat=mat(lateral?'#fff2ea':'#be805e',{map:lateral,side:T.DoubleSide,roughness:.84,vertexColors:true});
 if(lateral)neckMat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
   float az=6.2831853*vMapUv.x;
   vec2 lateralUv=vec2(687.-121.*cos(az),1254.-1201.+259.*vMapUv.y);
   vec2 napeUv=vec2(723.+162.*sin(az),1254.-1225.+249.*vMapUv.y+12.*sin(az));
   vec3 neckTint=texture2D(map,lateralUv/1254.).rgb;
   vec3 nape=texture2D(map,napeUv/1254.).rgb*.85;
   diffuseColor.rgb*=mix(neckTint,nape,smoothstep(.36,.85,abs(cos(az))));
  `);
 };
 const neck=pattern(upper,'neck',neckMat,80,46,(u,v)=>{
  const a=pi*2*u,y=.548+.186*v,r=.052+.011*sq(v/.255)+.01*sq((v-1)/.36);
  const tendon=.003*sq((Math.abs(Math.sin(a))-.46-.5*v)/.12);
  // Ease the upper nape under the occiput when the master lowers his head.
  const taper=T.MathUtils.smoothstep(y,.613,.715)*Math.max(0,-Math.cos(a));
  const z=.035+.015*v+(r+tendon+.003)*Math.cos(a)-.006*sq((v-.52)/.27)+.011*taper;
  return [V((r+tendon)*Math.sin(a),y,z),u*1024,(1-v)*1536];
 });
 dye(neck,(x,y,z)=>.64+.36*sq((y-.642)/.04));
 const rim31=(u,v,extra=0)=>{
  const cutout=.009+.184*v*v,a=cutout+u*(2*pi-2*cutout),c=Math.cos(a);
  const y=.555+.036*v+.013*(1-c)*.5-.010*v*sq(Math.min(u,1-u)/.031);
  return V((.093-.017*v+extra)*Math.sin(a),y,.033+.004*v+(.082-.013*v+extra)*c);
 };
 const collar=pattern(upper,'shirt-stand',facing,116,14,(u,v)=>clothUV(rim31(u,v),u*.515,v*.067));
 dye(collar,(x,y,z)=>.74+.27*sq((y-.598)/.022));
 const lining=pattern(upper,'inner-collar',linen,116,14,(u,v)=>{
  const p=rim31(u,v,-.004);p.y+=.005;return clothUV(p,u*.515,v*.067);
 });
 line(upper,piping31,.0017,...points(u=>rim31(u,1),100));
 stitches(u=>rim31(u,.937,.0014),91);
 for(const u of [0,1])line(upper,piping31,.002,...points(t=>rim31(u,t),14));
 for(const side of [-1,1]){
  const leaf=(u,v)=>{
   const top=rim31(side===1?u*.39:1-u*.39,1,.002);
   const a=.42+u*2.18,tip=Math.exp(-u*8);
   const p=V(side*.107*Math.sin(a),.558-.037*tip+.012*u,.036+.105*Math.cos(a)+.003*tip);
   top.lerp(p,v);top.z+=.008*Math.sin(v*pi)*(1-u);
   top.x+=side*.006*Math.sin(v*pi)*Math.sin(a);
   return top;
  };
  const flap=pattern(upper,'folded-point',padding,52,22,(u,v)=>clothUV(leaf(u,v),u*.19,v*.08));
  dye(flap,()=>1.2);
  line(upper,piping31,.00095,...points(u=>leaf(u,1),64));
  stitches(u=>leaf(u,.94),39);
 }
 const threads=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(threadPoints,3)),new T.LineBasicMaterial({color:'#a3a39e',transparent:true,opacity:.22,depthWrite:false}));
 threads.name='hand-stitching';upper.add(threads);
 const throat=mat('#312c28',{side:T.DoubleSide});
 pattern(upper,'collar-return',throat,96,5,(u,v)=>{
  const p=rim31(u,.81,-.002);
  return [p.lerp(V(0,.589,.03),v),1024*u,1536*v];
 });
 const head=joint(upper,'master-head',0,.651,.053);head.scale.set(.981,.947,.97);
// Continuous facial surface. Dimensions in millimetres in this section.
 const mm=(x,y,z)=>V(x*.001,y*.001,z*.001);
 const gauss=x=>Math.exp(-x*x);
 const rgb=c=>new T.Color(c);
 let seed=68921;
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
 function surface(parent,name,material){
  const pos=[],colors=[],idx=[];
  function point(v,c){pos.push(v.x,v.y,v.z);colors.push(c.r,c.g,c.b);}
  function grid(nx,ny,fn){
   const base=pos.length/3;
   for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
    fn(i/nx,j/ny,point);
    const k=base+j*(nx+1)+i;
    if(i&&j)idx.push(k-nx-2,k-nx-1,k,k-nx-2,k,k-1);
   }
  }
  function finish(){
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   geo.setIndex(idx);geo.computeVertexNormals();
   const o=mesh(parent,geo,material);o.name=name;return o;
  }
  return {grid,finish};
 }
 const paint=mat('#ffffff',{vertexColors:true,side:T.DoubleSide,roughness:.69});
 // Project the original fictional portrait onto a sculpted head in local space.
 const complexion=paint.clone();
 const face=surface(head,'portrait',complexion),uvFace=[];
 const portrait=window.masterPortrait?new T.TextureLoader().load(window.masterPortrait):null;
 if(portrait){
  portrait.colorSpace=T.SRGBColorSpace;
  portrait.anisotropy=4;
  complexion.map=portrait;
  complexion.bumpMap=portrait;
  complexion.bumpScale=.00035;
  complexion.roughness=.76;
  complexion.onBeforeCompile=shader=>{
   shader.uniforms.sidePortrait={value:lateral||portrait};
   shader.vertexShader='varying vec3 objectMM;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nobjectMM=position*1000.;');
   shader.fragmentShader='varying vec3 objectMM; uniform sampler2D sidePortrait;\n'+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    vec2 pixel=vMapUv*1254.;
    pixel.y=1254.-pixel.y;
    float side=smoothstep(231.,380.,abs(pixel.x-635.));
    float temple=smoothstep(41.,83.,objectMM.y);
    float lateralX=481.-3.88*(objectMM.z-42.)-temple*70.;
    float lateralY=900.-(objectMM.y-17.)*5.05;
    lateralX=mix(lateralX,450.-1.46*(objectMM.z-59.),temple);
    lateralY=mix(lateralY,554.-3.72*(objectMM.y-80.),temple);
    vec3 cheek=texture2D(sidePortrait,vec2(lateralX,1254.-lateralY)/1254.).rgb;
    vec2 jawUv=vec2(691.-2.35*objectMM.z,1254.-1022.+objectMM.y*1.9)/1254.;
    vec3 underEar=texture2D(sidePortrait,jawUv).rgb;
    cheek=mix(cheek,underEar*.9,smoothstep(-27.,23.,-objectMM.z));
    side=max(side,1.-smoothstep(-5.,39.,objectMM.z));
    vec2 eye=vec2(abs(pixel.x-635.)-166.,pixel.y-556.);
    float aperture=1.-smoothstep(.94,1.31,length(eye/vec2(78.,29.)));
    vec3 albedo=texture2D(map,vMapUv).rgb;
    vec3 lid=texture2D(map,vec2(vMapUv.x,1.-(pixel.y-52.)/1254.)).rgb;
    albedo=mix(albedo,lid*.84,aperture);
    diffuseColor.rgb*=mix(albedo,cheek,side);
   `);
  };
 }
 const skull=[[-34,1,1,65],[-32,23,25,62],[-27,36,42,51],[-19,49,58,40],[-9,59,70,29],[2,66,77,21],[18,72,84,16],[38,76,93,8],[62,81,102,-1],[83,82,104,-5],[105,82,105,-6],[135,81,101,-8],[162,76,92,-10],[184,65,78,-12],[198,50,61,-12],[208,31,37,-12],[212,17,21,-12],[214,1,1,-12]];
 function section(y){
  let i=0;while(i<skull.length-2&&y>skull[i+1][0])i++;
  const a=skull[Math.max(i-1,0)],b=skull[i],c=skull[i+1],d=skull[Math.min(i+2,skull.length-1)];
  const t=(y-b[0])/(c[0]-b[0]);
  return [1,2,3].map(k=>b[k]+.5*t*(c[k]-a[k]+t*(2*a[k]-5*b[k]+4*c[k]-d[k]+t*(3*(b[k]-c[k])+d[k]-a[k]))));
 }
 function features(x,y){
  const u=Math.abs(x),g=(cx,cy,w,h)=>gauss((u-cx)/w)*gauss((y-cy)/h);
  const hollow=g(32,82,20,12),cheek=g(46,60,24,16),brow=g(33,102,26,9);
  const nose=g(0,67,12,29)*12+g(0,47,15,12)*17+g(15,41,8,7)*12;
  const smile=g(19+(42-y)*.48,26,2.2,16),bag=g(32,65+.011*(u-32)**2,18,1.6);
  const lip=g(0,17+.006*u*u,22,1.2);
  const furrow=gauss((y-120-1.4*Math.sin(x*.12))/1.1)+gauss((y-131-1.1*Math.sin(.16*x+1))/1.2);
  let wrinkle=furrow*gauss(u/42)+bag+smile;
  for(let k=-1;k<=1;k++)wrinkle+=g(54,80+(u-45)*(.34*k-.15),10,.85)*.68;
  const dz=nose+4*brow-5*hollow+5*cheek+3*g(30,70,17,4)-3*g(52,28,14,21)+4*g(0,22,25,14)+4*g(0,-14,23,10)-1*g(0,2,22,5)-.49*wrinkle-1.1*lip+2.1*g(0,12,17,3)+1.6*g(7,20,12,2.6);
  return {dz,wrinkle,hollow,cheek,lip,nose};
 }
 function skinZ(x,y){
  const [w,d,z]=section(y);
  return z+d*Math.sqrt(Math.max(0,1-(x/w)**2))+features(x,y).dz;
 }
 face.grid(224,214,(u,v,add)=>{
  const y=-34+248*v,[w,d,z]=section(y),a=(u-.5)*2*pi,c=Math.cos(a),x=w*Math.sin(a);
  const f=features(x,y),front=T.MathUtils.smoothstep(c,.15,.58);
  // Landmarks in the square reference, independently aligned in x and y.
  const landmarks=[[-34,1214],[-12,1100],[17,956],[39,799],[65,650],[81,555],[104,431],[150,155],[176,69],[214,10]];
  let j=1;while(j<landmarks.length-1&&landmarks[j][0]<y)j++;
  const [y0,p0]=landmarks[j-1],[y1,p1]=landmarks[j];
  const py=p0+(p1-p0)*(y-y0)/(y1-y0);
  const px=635+T.MathUtils.clamp(a,-1.48,1.48)*w*5.03;
  uvFace.push(px/1254,1-py/1254);
  const color=portrait?rgb('#fff8f5').multiplyScalar(1.18-.16*f.hollow):rgb('#d39a72');
  const angleOfJaw=5*gauss((y-5)/21)*gauss((c-.18)/.34);
  const occiput=8*gauss((y-35)/38)*Math.max(0,-c)**2;
  add(mm(x,y+angleOfJaw,z+d*c+front*f.dz+occiput+.055*(random()-.5)),color);
 });
 const visage=face.finish();
 visage.geometry.setAttribute('uv',new T.Float32BufferAttribute(uvFace,2));
 // Speech moves the lower lip and the jaw without stretching the brows.
 const baseFace=visage.geometry.attributes.position;
 const jaw=baseFace.clone();
 for(let i=0;i<baseFace.count;i++){
  const x=baseFace.getX(i)*1000,y=baseFace.getY(i)*1000;
  const f=gauss(x/31)*gauss((y-6)/24)*T.MathUtils.smoothstep(baseFace.getZ(i),.04,.09)*(1-T.MathUtils.smoothstep(y,15,19));
  jaw.setY(i,y*.001-f*.0045);
 }
 visage.geometry.morphAttributes.position=[jaw];
 visage.updateMorphTargets();
 // Tapered locks, eyebrows, whiskers and individual flyaways share a draw call.
 const fibers=surface(head,'silver-hair',mat('#ffffff',{vertexColors:true,side:T.DoubleSide,roughness:.79}));
 function strand(fn,width,tint,steps=8){
  const color=rgb(tint).multiplyScalar(.75+.3*random());
  fibers.grid(1,steps,(u,v,add)=>{
   const p=fn(v),w=(u-.5)*width*(1-v*.94);
   add(mm(p[0]+w,p[1],p[2]+w*.38),color.clone().multiplyScalar(.67+.44*Math.sin(v*2.5)));
  });
 }
 // Comb short locks on the curved scalp, using the same surface for roots
 // and tips. Local distances are millimetres, with the crown at the pole.
 const hairCloth=paint.clone();hairCloth.roughness=.87;
 if(lateral)hairCloth.onBeforeCompile=shader=>{
  shader.uniforms.groom={value:lateral};
  shader.vertexShader='varying vec3 hLocal;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhLocal=position*1000.;');
  shader.fragmentShader='varying vec3 hLocal;uniform sampler2D groom;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 st=vec2(815.-2.15*hLocal.z,544.-2.07*hLocal.y);
   vec2 rear=vec2(951.+1.88*hLocal.x-.42*hLocal.y,808.-2.91*hLocal.y-.29*hLocal.x);
   vec2 front=vec2(764.+1.95*(hLocal.y-161.)+1.43*hLocal.z,297.+2.43*hLocal.x);
   vec2 base=mix(rear,front,smoothstep(-28.,38.,hLocal.z));
   vec3 fiber=texture2D(groom,vec2(st.x,1254.-st.y)/1254.).rgb;
   vec3 above=texture2D(groom,vec2(base.x,1254.-base.y)/1254.).rgb;
   vec3 raw=mix(above,fiber,smoothstep(23.,58.,abs(hLocal.x)));
   float l=dot(raw,vec3(.3,.55,.15));
   float rearMask=1.-smoothstep(-58.,-20.,hLocal.z);
   float flow=hLocal.x+.07*hLocal.y+1.7*sin(hLocal.y*.072+hLocal.x*.06);
   float strand=.053*sin(flow*3.25)+.065*cos(flow*1.32)+.04*sin(flow*7.63);
   float value=mix(.47+.59*l/.187,.89+.21*l/.187+strand,rearMask);
   diffuseColor.rgb*=clamp(vec3(value),.58,1.76);
  `);
 };
 const scalp=surface(head,'swept-hair',hairCloth);
 const contour=[[0,159],[.18,160],[.37,159],[.58,153],[.76,145],[.95,130],[1.074,109],[1.16,88],[1.26,74],[1.321,73],[1.445,88],[1.57,96],[1.72,97],[1.82,91],[1.94,68],[2.045,50],[2.19,41],[2.44,33],[2.72,26],[pi,22]];
 function crop(a){
  const d=Math.acos(Math.cos(a));
  let k=0;while(k<contour.length-2&&contour[k+1][0]<d)k++;
  const [x,y]=contour[k],[z,h]=contour[k+1],t=(d-x)/(z-x);
  const slope=(i,j)=>(contour[j][1]-contour[i][1])/(contour[j][0]-contour[i][0]);
  const l=k?slope(k-1,k+1):0,r=k<contour.length-2?slope(k,k+2):0;
  return y+(h-y)*t*t*(3-2*t)+(z-x)*t*(1-t)*((1-t)*l-t*r)
    +1.19*Math.sin(5*a+.6)+.4*Math.cos(16*a)+.32*Math.sin(30*a)+.19*Math.cos(73*a);
 }
 const sizes=Array.from({length:4101},(_,i)=>section(i*.05+9));
 function crown(n,extra=0){
  const a=Math.atan2(n.x,n.z),y=107+107*n.y,co=Math.cos(a),s=Math.sin(a),lo=crop(a);
  const ix=T.MathUtils.clamp((y-9)*20,0,4099.99),i=Math.floor(ix),t=ix-i;
  const [w,d,z]=sizes[i].map((v,k)=>mix(v,sizes[i+1][k],t));
  const temple=fade(Math.abs(n.x),.59,.91);
  const part=.83*sq((n.x+.415+.13*n.z)/.037)*fade(n.z,-.1,.41);
  const curl=.83*Math.sin(n.x*27+4*n.z)+.36*Math.sin(n.x*51+5*n.y-3*n.z);
  const rise=fade(y-lo,-.37,13);
  const h=.47+extra+rise*(1.34+4.93*fade(y,87,205)+n.z*1.03+1.18*temple
    +fade(y,136,185)*(2.15*sq((n.x-.23)/.53)*fade(n.z,-.16,.51)-1.65*part+curl*.54));
  const pole=fade(n.y,.978,1);
  const R=Math.hypot(n.x,n.z);
  const p=V(s*mix(w,93*R,pole),y,z+co*mix(d,104*R,pole)+8*gauss((y-35)/38)*Math.max(0,-co)**2);
  p.addScaledVector(n,h);
  return p;
 }
 const rootTone=(n,edge)=>{
  const temp=fade(Math.abs(n.x),.38,.96)*fade(n.z,-.54,.17);
  const v=.074+.034*n.y+temp*.044+.014*Math.sin(n.x*23+3*n.z);
  const color=new T.Color(v*.96,v,v*1.06);
  const nape=1-fade(n.z,-.62,-.18);
  return color.lerp(new T.Color(.32,.139,.073),(.48+.30*nape)*(1-fade(edge,0,5.5+4*nape)));
 };
 scalp.grid(224,60,(u,v,add)=>{
  const a=(u-.5)*2*pi,lo=crop(a),theta=Math.acos((lo-107)/107)*(1-v);
  const n=V(Math.sin(a)*Math.sin(theta),Math.cos(theta),Math.cos(a)*Math.sin(theta));
  if(v===1)n.set(0,1,0);
  const p=crown(n);add(p.multiplyScalar(.001),rootTone(n,107+107*n.y-lo));
 });
 const cap=scalp.finish();
 // The common pole and shared longitudinal seam have continuous normals.
 const capG=cap.geometry,indices=[];
 for(const name of ['position','color']){
  const src=capG.attributes[name].array,out=new Float32Array((60*224+1)*3);
  for(let j=0;j<60;j++)out.set(src.subarray(j*675,j*675+672),j*672);
  out.set(src.subarray(60*675,60*675+3),60*672);
  capG.setAttribute(name,new T.BufferAttribute(out,3));
 }
 for(let j=0;j<60;j++)for(let i=0;i<224;i++){
  const a=j*224+i,b=j*224+(i+1)%224;
  if(j===59)indices.push(a,b,60*224);
  else indices.push(a,b,b+224,a,b+224,a+224);
 }
 capG.setIndex(indices);
 capG.computeVertexNormals();
 const strands=[],shade=[],norms=[],tri=[];
 const breeze=V(),baseT=V(),cross=V();
 function comb(n,drift){
  const front=fade(n.z,-.62,.7),sides=fade(Math.abs(n.x),.47,.92);
  const part=Math.tanh((n.x+.42+.13*n.z)*10);
  const sweep=(.35*part+.17+.075*Math.sin(9*n.x+6*n.z))*front;
  const flow=.91*n.z*(1-.46*sides)-.14*sides+.071*Math.sin(n.z*9+4*n.y);
  const back=-.98*Math.max(.17,n.y)-.83*sides+.39*(1-front);
  breeze.set(sweep+.09*Math.sin(n.y*4)+drift,flow,back);
  return breeze.addScaledVector(n,-breeze.dot(n)).normalize();
 }
 const hairSeed=seed;
 function hair(n,len,drift,width,lum,fly){
  const segments=len>20?7:5,first=strands.length/3;
  const wav=random()*2*pi;
  for(let i=0;i<=segments;i++){
   const f=i/segments,bow=Math.sin(f*pi);
   const dir=comb(n,drift+.042*Math.sin(wav+4*f));
   cross.crossVectors(n,dir).normalize();
   const side=width*(1-.94*f*f)*(.92+.08*bow);
   const room=107+107*n.y-crop(Math.atan2(n.x,n.z));
   const height=.15+bow*(.35+fly)+.28*f-.36*sq(f/.14);
   if(room < -3.7 && i>0){
    if(i===1)strands.length=norms.length=shade.length=first*3;
    break;
   }
   const p=crown(n,height);
   const g=.61+.39*fade(f,0,.26);
   const tone=lum*g*(1-.18*fade(f,.81,1))*(.67+.33*fade(room,-2,6));
   const fadeTip=(1-fade(n.z,-.61,-.21))*(1-fade(room,-2,6));
   for(const k of [-1,1]){
    baseT.copy(p).addScaledVector(cross,k*side*.5);
    strands.push(baseT.x*.001,baseT.y*.001,baseT.z*.001);
    norms.push(n.x,n.y,n.z);
    shade.push(mix(tone*.939,.204,fadeTip),mix(tone,.089,fadeTip),mix(tone*1.087,.046,fadeTip));
   }
   if(i){const l=first+i*2;tri.push(l-2,l,l-1,l,l+1,l-1);}
   if(i<segments)n.addScaledVector(dir,len/(segments*100)).normalize();
  }
 }
 // Short locks share a direction and root value, with finer individual silver hairs.
 for(let j=0;j<2410;j++){
  const a=(random()*2-1)*pi,lo=crop(a),edge=j<550;
  const initial=edge?lo+(random()-.58)*7:mix(lo,213.99,random());
  const temples=fade(Math.abs(Math.sin(a)),.68,.98);
  const silver=.78*random()+.12*temples+.05*Math.cos(19*a);
  const drift=(random()-.5)*.31;
  for(let k=0;k<4;k++){
   const u=a+.063*(random()-.5),y=T.MathUtils.clamp(initial+3*(random()-.5),14,213.995);
   const theta=Math.acos((y-107)/107);
   const n=V(Math.sin(u)*Math.sin(theta),Math.cos(theta),Math.cos(u)*Math.sin(theta));
   const thick=fade(y,76,157);
   const len=(10+15*thick+13*random())*(edge?.69:1);
   const lum=.036+.32*(silver*.82+random()*.37)**2+.083*random()**4;
   hair(n,len,drift+.06*(random()-.5),(.12+random()*.25)*(edge?.71:1),lum,random()**4*(edge?.46:1.02));
  }
 }
 const groomG=new T.BufferGeometry();
 for(const [name,data]of [['position',strands],['color',shade],['normal',norms]])groomG.setAttribute(name,new T.Float32BufferAttribute(data,3));
 groomG.setIndex(tri);
 const groom=mesh(head,groomG,paint.clone());groom.material.roughness=.87;groom.name='combed-locks';groom.castShadow=false;
 seed=hairSeed;
 const eyes=[],pupils=[];
 const bronze=mat('#d9a467',{metalness:.4,roughness:.24});
 const metal=mat('#96683f',{metalness:.5,roughness:.25});
 const glass=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`varying vec3 p,n;varying vec2 coord;
  void main(){coord=uv;vec4 v=modelViewMatrix*vec4(position,1.);p=v.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*v;}`,
  fragmentShader:`varying vec3 p,n;varying vec2 coord;
  void main(){
   vec3 v=normalize(-p);float f=1.-abs(dot(normalize(n),v));
   float shine=smoothstep(.68,.98,coord.y+.26*coord.x+v.x*.25);
   gl_FragColor=vec4(.51,.61,.63,.015+.087*shine+.09*f*f);
  }`
 });

 for(const s of [-1,1]){
  // Concha, antihelix, outer helix and lobule. Both ears share the profile atlas.
  const earMat=mat(lateral?'#fff4eb':'#c98b6c',{map:lateral,roughness:.78,side:T.DoubleSide});
  pattern(head,'auricle',earMat,84,28,(u,r)=>{
   const a=u*pi*2,ca=Math.cos(a),sa=Math.sin(a);
   const py=679+168*sa*r,px=757+91*ca*r-44*sa*r;
   const rim=6*gauss((r-.83)/.14),bowl=-4*gauss((r-.21)/.34);
   const cartilage=3*gauss((r-.54)/.13)*(1-sa);
   const x=83+rim*.88+bowl*.53+cartilage*.64+2*ca*r-6.5*(sa*r)**4-15*T.MathUtils.smoothstep(r,.86,1);
   return [mm(s*x,61-(py-679)*.195,-12-(px-757)*.204),px*1024/1254,py*1536/1254];
  });
  const eye=joint(head,'eyelids',s*.032,.081,.0887);eyes.push(eye);
  // Fit the moist surface to the orbital rim. Clip the iris at both lids,
  // even when the head is down and the pupil follows the figure.
  const iris=joint(eye,'gaze');pupils.push(iris);
  const sclera=mat('#ffffff',{roughness:.35,side:T.DoubleSide});
  sclera.onBeforeCompile=shader=>{
   shader.uniforms.lookOffset={value:iris.position};
   shader.vertexShader='varying vec2 eyePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\neyePoint=position.xy*1000.;');
   shader.fragmentShader='varying vec2 eyePoint; uniform vec3 lookOffset;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 p=eyePoint-lookOffset.xy*1000.;
    float r=length(p);
    vec3 whitePart=mix(vec3(.48,.37,.29),vec3(.229,.094,.066),smoothstep(7.,13.7,abs(eyePoint.x)));
    vec3 brown=mix(vec3(.088,.04,.017),vec3(.012,.005,.004),smoothstep(3.38,4.57,r));
    vec3 iris=mix(vec3(.005,.003,.003),brown,smoothstep(2.,2.58,r));
    vec3 eye=mix(iris,whitePart,smoothstep(4.57,4.98,r));
    eye*=.96-.37*smoothstep(.41,3.52,eyePoint.y);
    eye+=.78*(1.-smoothstep(.26,.7,length(p-vec2(-1.27,1.34))));
    diffuseColor.rgb*=eye;
   `);
  };
  const eyePoint=(u,v)=>{
   const x=(u*2-1)*13.5,arch=Math.sin(pi*u)**.77;
   const y=.31*s*x/13.5-.42+(v*7.15-3.04)*arch;
   const z=skinZ(s*32+x,81+y)-88.7+.36+2.2*arch*Math.sin(pi*v);
   return mm(x,y,z);
  };
  pattern(eye,'cornea',sclera,44,16,(u,v)=>[eyePoint(u,v),0,0]);
  line(eye,ink,.00052,...points(t=>eyePoint(t,1),21));
  line(eye,blush,.00059,...points(t=>eyePoint(t,0),21));
  // Upper eyelid fold and lower tear margin sit against the orbital socket.
  for(const fold of [-1,1]){
   const pts=[];
   for(let j=0;j<=10;j++){
    const f=(j-5)/5,x=32+f*14,y=81+fold*(1+5*(1-f*f))-.65*f;
    pts.push([s*x*.001,y*.001,(skinZ(x,y)+.21)*.001]);
   }
   line(head,fold>0?crease:blush,fold>0?.00037:.00032,...pts);
  }
  for(let i=0;i<60;i++){
   const start=13+36*random(),h=5*random()-2.5;
   strand(t=>{const x=start+8*t,y=101+h+4*Math.cos((x-30)*.075)+2*t;return [s*x,y,skinZ(x,y)+1.1+t];},1.15,i%4?'#524d46':'#a59c8b',4);
  }
  const rim=circle(head,metal,s*.033,.078,.111,.026,.00116);
  rim.scale.y=.945;rim.rotation.y=s*.142;
  const lens=mesh(head,new T.CircleGeometry(.0257,48),glass,s*.033,.078,.111);
  lens.castShadow=false;lens.scale.y=.945;lens.rotation.y=s*.142;
  oval(head,bronze,s*.060,.081,.107,.0025,.0019,.002);
  line(head,metal,.00117,[s*.059,.081,.107],[s*.075,.081,.073],[s*.085,.095,-.004],[s*.085,.096,-.022],[s*.082,.082,-.037]);
  line(head,bronze,.00077,[s*.061,.082,.106],[s*.064,.082,.1],[s*.066,.082,.094]);
  for(let i=0;i<60;i++){
   const a=random(),x=1+a*22,y=33-a*4+random()*4;
   strand(t=>{const xx=x+t*(4+5*a),yy=y-t*(9+3*Math.sin(i));return [s*xx,yy,skinZ(xx,yy)+1+3*Math.sin(t*2)];},1.25,i%4?'#77736a':'#c1bcad',5);
  }
 }
 line(head,metal,.00133,[-.008,.081,.115],[0,.085,.117],[.008,.081,.115]);
 const mouth=oval(head,mat("#6e3d33"),0,.017,.102,.019,.001,.0015);
 for(let i=0;i<100;i++){
  const x=(random()-.5)*69,y=-3-random()*12+.006*x*x;
  strand(t=>{const yy=y-t*(5+4*gauss(x/19)+3*Math.sin(i)),xx=x*(1-.28*t);return [xx,yy,skinZ(x,y)+1+3*Math.sin(t*3)-6*t*t];},.69,i%3?'#aaa699':'#77736e',6);
 }
 fibers.finish();
 // Grip and control rods move together as a small rehearsal figure raises its sleeve.
 const figure=window.CourtyardDetails.makePuppet();upper.add(figure);figure.name='practice-figure';
 figure.scale.setScalar(.23);figure.position.set(-.033,.3,.424);
 const sleeve=figure.getObjectByName('right-arm'),sticks=[],lashings=[];
 // Reuse a small cheek swatch as skin grain, independent of the face UVs.
 const fingerSkin=portrait?mat('#ffffff',{map:portrait,bumpMap:portrait,bumpScale:.00008,roughness:.78,vertexColors:true,side:T.DoubleSide}):paint;
 const sleeves=[];
 let posture=0;
 function tailorSleeve(s,elbow,local){
  const E=V(...elbow),L=V(...local);
  function pose(angle){
   const arm=L.clone().applyAxisAngle(V(1,0,0),angle);
   const shoulder=V(s*.174,.524,.017),axis=E.clone().sub(shoulder).normalize();
   const A0=E.clone().addScaledVector(axis,-.118),B0=E.clone().addScaledVector(arm,.48);
   const path=new T.CurvePath();
   path.add(new T.QuadraticBezierCurve3(shoulder,V(s*.199,.431,.026),A0));
   path.add(new T.QuadraticBezierCurve3(A0,E,B0));
   path.add(new T.LineCurve3(B0,E.clone().addScaledVector(arm,.934)));
   const rings=[];
   for(let j=0;j<=66;j++){
    const t=j/66,P=path.getPoint(t),N=path.getTangent(t);
    const B=V(1,0,0).cross(N).normalize(),A=N.clone().cross(B);
    rings.push({P,A,B});
   }
   return (u,t)=>{
    const {P,A,B}=rings[Math.round(t*66)],a=u*2*pi;
    const outer=.5+.5*Math.sin(a),inside=1-outer;
    const elbowFold=sq((t-.597)/.136);
    const r=.056-.014*t+.002*sq((t-.255)/.162)+(.009*outer-.005*inside)*elbowFold;
    const k=t+.032*Math.cos(a+s*.7)+.014*Math.cos(2*a+t*8);
    const fold=(p,w)=>sq((k-p)/w);
    const wave=.003*Math.sin(7*a+6*t+s)+.0012*Math.cos(11*a-5*t)
      +(.0056-.004*angle)*(.78+.63*inside)*(fold(.451,.024)-.85*fold(.49,.02)+1.1*fold(.536,.022)-fold(.572,.018)+fold(.613,.022)-.8*fold(.65,.022)+.64*fold(.686,.022))
      +.0027*sq((t-.82)/.16)*Math.sin(t*54-2*Math.sin(a));
    const p=P.clone().addScaledVector(A,s*(r+.75*wave)*Math.cos(a)).addScaledVector(B,(r+.75*wave)*Math.sin(a));
    if(t<.34){
     const start=armhole(s,a),f=t/.34;
     const high=.5+.5*Math.cos(a);
     const control=V(s*(.138+.103*high),start.y-.026*high-.025*(1-high),start.z-.016*Math.sin(a));
     const cap=start.clone().multiplyScalar((1-f)**2).addScaledVector(control,2*f*(1-f)).addScaledVector(p,f*f);
     p.lerp(cap,1-fade(f,.48,1));
    }
    return clothUV(p,.44*u,.582*t);
   };
  }
  const sleeve=pattern(upper,'jointed-sleeve',indigo,144,66,pose(.05));
  dye(sleeve,(x,y,z,i)=>{
   const t=Math.floor(i/145)/66,a=(i%145)*pi/72;
   return (1-.41*sq((Math.abs(x)-.14)/.043)*sq((y-.32)/.128))*(.985-.21*sq(t/.024)-.23*sq((t-.935)/.04)+.036*Math.cos(7*a+13*t));
  });
  line(upper,piping31,.00145,...points(t=>armhole(s,t*2*pi),144));
  const geo=sleeve.geometry;
  geo.morphAttributes.position=[];geo.morphAttributes.normal=[];
  for(const a of [-.28,-.61]){
   const target=geo.clone(),attr=target.attributes.position,fn=pose(a);
   for(let j=0;j<=66;j++)for(let i=0;i<=144;i++){
    const [p]=fn(i/144,j/66);attr.setXYZ(j*145+i,p.x,p.y,p.z);
   }
   target.computeVertexNormals();
   geo.morphAttributes.position.push(attr);geo.morphAttributes.normal.push(target.attributes.normal);
  }
  // Add an independent reach to the flexion shapes. Relative deltas ease
  // down the upper arm and become a rigid translation before the elbow.
  for(const delta of [V(.016,0,0),V(0,.014,0),V(0,0,.04)]){
   const target=new T.BufferGeometry(),attr=geo.attributes.position.clone();
   const weight=Array.from({length:67},(_,k)=>fade(k/66,.013,.53));
   for(let i=0;i<attr.count;i++){
    const w=weight[Math.floor(i/145)];
    attr.setXYZ(i,attr.getX(i)+delta.x*w,attr.getY(i)+delta.y*w,attr.getZ(i)+delta.z*w);
   }
   target.setAttribute('position',attr);target.setIndex(geo.index);target.computeVertexNormals();
   geo.morphAttributes.position.push(attr);geo.morphAttributes.normal.push(target.attributes.normal);
  }
  sleeve.updateMorphTargets();sleeves.push(sleeve);
 }
 const grips=[],forearms=[];
 for(const s of [-1,1]){
  const elbow=[s*.199,.192,.097],wrist=[s*.137,.227,.318];
  const fore=joint(upper,'forearm',...elbow);forearms.push(fore);
  const local=wrist.map((n,i)=>n-elbow[i]);
  tailorSleeve(s,elbow,local);
  const cuff=joint(fore,'turned-cuff');
  const armAxis=V(...local),length=armAxis.length();
  cuff.quaternion.setFromUnitVectors(V(0,1,0),armAxis.normalize());
  function band(name,m,profile){
   return dye(pattern(cuff,name,m,76,profile.length-1,(u,v)=>{
    const [t,radius]=profile[Math.round(v*(profile.length-1))];
    const a=2*pi*u,r=.844*radius+.0016*Math.cos(7*a+t*4)+.0012*Math.cos(4*a+2*t);
    return clothUV(V(r*Math.sin(a),t*length+.002*Math.sin(a*3),r*Math.cos(a)),u*.33,(t-.84)*length+.06*v);
   }),(_,y,z,i)=>.82+.12*Math.cos(i%77*2*pi/11)+.11*Math.cos(y*214));
  }
  // Each layer shares its boundary ring with the next, including the turned-in lip.
  band('sleeve-binding',facing,[[.838,.058],[.858,.059],[.889,.058],[.91,.057],[.924,.0573],[.941,.0564],[.946,.055],[.946,.0532],[.94,.05]]);
  band('rolled-lining',linen,[[.94,.05],[.954,.05],[.973,.049],[.992,.047],[1.003,.046],[1.008,.044],[1.008,.041],[1.005,.039],[.989,.035],[.974,.031]]);
  band('cuff-depth',facing,[[.974,.031],[.952,.028],[.926,.024],[.916,.011]]);
  band('cuff-hem',padding,[[.892,.0583],[.895,.0589],[.898,.0588],[.902,.0576]]);
 const hand=joint(fore,'hand',...local);grips.push(hand);
  // Mirrored wrist coordinates in mm. The stem touches the palm between
  // the curved fingers and thenar pad. The index arches over the grip.
  const xyz=(x,y,z)=>V(s*x*.001,y*.001,z*.001);
  const gripSkin=fingerSkin.clone();
  if(portrait){
   gripSkin.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
     vec3 handGrain=texture2D(map,vMapUv).rgb;
     diffuseColor.rgb*=mix(vec3(.57,.277,.167),handGrain,.45);
    `);
   };
  }
  const skinPatch=(name,n,m,fn)=>{
   const part=surface(hand,name,gripSkin),tex=[];
   part.grid(n,m,(u,v,add)=>{
    const [p,shade,blush=0]=fn(u,v);
    const col=rgb(portrait?'#f5f4fd':'#d99a75').lerp(rgb(portrait?'#ecdddc':'#ab6049'),blush);
    add(p,col.multiplyScalar(shade));
    const wrap=.5+.5*Math.cos(2*pi*u-1.42);
    tex.push(.254+.079*wrap+.006*v,.306+.104*v+.009*wrap);
   });
   const result=part.finish();
   result.geometry.setAttribute('uv',new T.Float32BufferAttribute(tex,2));
  };
  const profile=(keys,t)=>{
   let i=1;while(i<keys.length-1&&keys[i][0]<t)i++;
   const [a,b]=keys[i-1],[c,d]=keys[i];
   return b+(d-b)*(t-a)/(c-a);
  };
  // Palm heel and dorsal tendons flow from the cuff into staggered metacarpals.
  skinPatch('palm',64,44,(u,t)=>{
   const a=u*2*pi,co=Math.cos(a),si=Math.sin(a),z=-25+80*t;
   const half=profile([[0,26],[.26,24],[.48,25],[.71,23],[.84,21],[.93,15],[1,2]],t);
   const spread=profile([[0,28],[.27,30],[.5,38],[.70,40],[.84,36],[1,27]],t);
   const y=1+4*t+spread*Math.sign(si)*Math.abs(si)**.85;
   const tendons=.95*gauss((t-.61)/.23)*Math.cos(.311*y+.03*z);
   const veins=.52*gauss((y-7*Math.sin(t*5)-3)/1.4)*gauss((t-.54)/.18);
   const relief=Math.min(1,Math.max(0,co))*(tendons+veins);
   const x=(9-7*t)+half*Math.sign(co)*Math.abs(co)**.8+relief+6*t*t;
   return [xyz(x,y,z-t*(t*14-1)*gauss((y+28)/16)),.93+.03*relief-.16*gauss((t-.33)/.14),.09];
  });
  // Each phalanx has a flatter dorsal face, skin folds over the hinge,
  // a tapered fleshy pad and a rounded tip. Different curvature per digit.
  function bend(name,path,radius,isThumb=false){
   const curve=new T.CatmullRomCurve3(path.map(p=>V(...p)));
   const axis=isThumb?V(0,0,1):V(0,1,0);
   const point=(u,t)=>{
    const p=curve.getPointAt(t),dir=curve.getTangentAt(t);
    const across=dir.clone().cross(axis).normalize(),up=across.clone().cross(dir).normalize();
    const theta=2*pi*u,si=Math.sin(theta),co=Math.cos(theta);
    const joint1=isThumb?.38:.44,joint2=isThumb?.65:.71;
    const j=gauss((t-joint1)/.066)+gauss((t-joint2)/.057);
    const creaseAt=k=>gauss((t-k-.009*Math.cos(theta*2))/.010)+.67*gauss((t-k-.032)/.007);
    const groove=(creaseAt(joint1)+creaseAt(joint2))*Math.max(.14,isThumb?co:Math.abs(si));
    const tip=Math.sqrt(Math.max(0,1-Math.max(0,(t-.905)/.095)**2))*Math.sqrt(Math.max(0,1-Math.max(0,1-t/.105)**2));
    const r=radius*tip*(profile([[0,1.05],[.15,1.16],[.36,.94],[.7,.85],[.9,.846],[1,.82]],t)+.116*j-.065*groove);
    const scale=v=>Math.sign(v)*Math.abs(v)**.87;
    p.addScaledVector(up,scale(co)*r).addScaledVector(across,scale(si)*r*(isThumb?1:1.042));
    const c=isThumb?1:.82+.18*Math.abs(si);
    return [xyz(p.x,p.y,p.z),c*(1-.28*groove-.12*gauss((t-.1)/.12)),.19+.29*j];
   };
   skinPatch(name,26,84,point);return point;
  }
  const two=s<0;
  bend('finger',[[14,26,18],[22,30,47],[19,32,64],[7,32,73],[-12,29,77],[-30,26,72],[-36,19,57]],9.4);
  bend('finger',[[15,12,15],[25,12,44],[22,13,61],[10,13,70],[-11,10,72],[-26,7,62],[-29,6,44]],9.7);
  bend('finger',[[14,-7,14],[24,-6,40],[23,-7,55],[13,-8,62],[-6,-9,65],[-18,-11,57],[-21,-12,40]],9.06);
  bend('finger',[[15,-19,9],[21,-23,32],[24,-24,46],[16,-25,54],[0,-26,56],[-11,-26,51],[-14,-25,38]],7.95);
  // Opposed thumb, angled down over the index finger. Keep a clear channel
  // for both crossing bamboo shafts on the supporting hand.
  const offset=two?0:4;
  bend('thenar',[[-8,8,0],[-16,16,19],[-21,24,29],[-30,26,36]],17,true);
  const thumb=bend('thumb',[[-17,19,13],[-31,27,30],[-40,28,48],[-41,25,67],[-33,20,79],[-19+offset,14,83],[-6+offset,9,83]],12.4,true);
  // Nail curves around distal pad with lunula, cuticle and pale free edge.
  const plate=surface(hand,'thumbnail',paint);
  plate.grid(20,24,(u,v,add)=>{
   const side=u*2-1;
   const w=7.9*Math.sqrt(1-.57*Math.pow((v-.5)*2,4));
   const t=.786+v*.161-.009*side*side;
   const edge=gauss((v-.954)/.063),base=gauss((v-.12)/.095),rim=gauss((v-.03)/.055);
   const col=rgb('#c28874').lerp(rgb('#ebc6a2'),.71*edge+.24*base).multiplyScalar(1-.21*rim);
   const [cuticle]=thumb(side*w*.0138,t);cuticle.z+=.00072+.0003*(1-side*side);add(cuticle,col);
  });
  plate.finish();
 }
 for(let i=0;i<3;i++){
  const rod=mesh(upper,new T.CylinderGeometry(.0021,.0028,1,12),cord);sticks.push(rod);
  // A cotton binding and a pin at each connection to the leather.
  const binding=joint(upper,'rod-lashing');
  const thread=mat(i===1?'#77402d':'#693225',{roughness:.84});
  mesh(binding,new T.CylinderGeometry(.00254,.00272,.012,12),thread,0,-.0086,0);
  for(let k=0;k<3;k++)mesh(binding,new T.CylinderGeometry(.0028,.0028,.00066,12),cord,0,-.0033-.005*k,0);
  oval(binding,bronze,0,0,0,.0032,.0032,.0032);
  lashings.push(binding);
 }
 // The workshop window is to the sitter's right. Soft warm fill from the bench.
 const light=new T.PointLight('#ffe4c9',2.84,3.15,2);light.position.set(-8.94,2.29,-1.01);scene.add(light);
 const bounce=new T.PointLight('#ffcc98',1.06,2.45,2);bounce.position.set(-10.96,1.96,-2.85);scene.add(bounce);
 colliders.push({x:-9.94,z:-2.21,w:.66,d:.73});
 station('master','和师傅说话',-9.89,-2.03);Object.assign(stations.at(-1),{ambient:true,y:1.41,range:2.08,lookDot:.87});
 let talking=0,lip=null,speech=null,speechLength=0,opening=0;
 function speak(){
  const p=getProgress();talking=speechLength=5.4;lip=speech=null;
  const words=p.performed?'今儿这折戏演完了。把影人归好套，下回还得靠它教孩子们。':p.assembled&&p.scenery?'灯亮了。你到幕后去，今儿这折戏交给你。':p.assembled?'试光时记住，人站稳了才抬袖，袖起了水纹才跟上。':p.head&&p.body&&p.arms?'头、身、袖都有了。把身段铺稳，再看颈和肩上的接点。':'你瞧，抬袖得先稳住身段。手里这根杆动一点儿，幕上就看得清。';
  toast('师傅  ·  '+words);
 }
 // Solve elbow flexion for a fixed bamboo shaft from hand to puppet.
 const up=V(0,1,0),axis=V(1,0,0);
 const anchors=[V(.001,.018,.055),V(.02,.018,.055),V(-.012,.018,.055)];
 const elbows=forearms.map(o=>o.position.clone()),travel=V();
 const pivot=elbows[1],reach=grips[1].position.clone().add(anchors[2]);
 const sleeveTip=V(.18,-.64,.022).multiplyScalar(.23).addScaledVector(sleeve.position,.23).add(figure.position);
 const span=sleeveTip.distanceTo(reach.clone().add(pivot));
 const sample=V();
 const rest=figure.position.clone().sub(pivot),wristPoint=V();
 let elapsed=0,attention=0,visitor=false;
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
 const windowed=(x,a,b,c,d)=>ease((x-a)/(b-a))*(1-ease((x-c)/(d-c)));
 const neutral=V(.18,-.64,.022);
 const targets=['left-arm','body','right-arm'].map(n=>figure.getObjectByName(n));
 function tick(ms,dt){
  elapsed+=Math.min(dt,.05);const t=elapsed;const spoken=speech&&!speech.failed?Math.min(speechLength,speech.clock()):speechLength-Math.max(0,talking-dt);
  talking=Math.max(0,speechLength-spoken);

  const dx=camera.position.x-actor.position.x,dz=camera.position.z-actor.position.z;
  // At the other end of the courtyard the sub-pixel locks only add shimmer.
  groom.visible=dx*dx+dz*dz<(groom.visible?38:31);
  const yaw=Math.atan2(dx,dz)-actor.rotation.y;
  const near=Math.abs(yaw)<1.3&&Math.hypot(dx,dz)<(visitor?2.5:2.3);
  if(near&&!visitor)attention=2.2;
  visitor=near;attention=Math.max(0,attention-dt);
  const smooth=1-Math.exp(-dt*5),phase=t%10.6;
  const inspect=windowed(phase,5.2,6.65,8.15,10.1);
  const address=near?Math.max(ease(attention/.65),windowed(spoken,0,.25,speechLength-.38,speechLength)):0;
  const lean=inspect*(1-address);
  // Transfer weight to the forward foot before leaning in to inspect the puppet.
  const weight=-.45+.88*windowed(phase,4.8,6.32,8.22,10.38)+.095*Math.sin(t*1.2)-.13*address;
  posture+=(weight-posture)*(1-Math.exp(-dt*3.7));
  cast.position.x=actor.position.x+.033*posture;
  cast.rotation.y=.654-.043*posture+.029*lean;
  for(const part of lower){
   part.morphTargetInfluences[0]=Math.max(0,-posture);
   part.morphTargetInfluences[1]=Math.max(0,posture);
  }
  upper.position.set(.031*posture,.81-.004*posture+.0017*Math.sin(t*1.84),.018*posture);
  upper.rotation.x+=((.032+.061*lean-.026*address+.003*Math.sin(t*1.84))-upper.rotation.x)*smooth;
  upper.rotation.z+=((-.026*posture+.009*Math.sin(t*.89)+.013*Math.cos(4*pi*phase/10.6)) - upper.rotation.z)*smooth;
  upper.rotation.y+=((address*yaw*.15-.085*lean+.035*posture)-upper.rotation.y)*smooth;
  const gaze=address*yaw*.68-(1-address)*(.052+.083*lean+.055*Math.cos(phase*4*pi/10.6));
  head.rotation.y+=(gaze-head.rotation.y)*smooth;
  head.rotation.z+=((-.105*lean)-head.rotation.z)*smooth;
  const nod=.062*Math.sin((spoken)*5.1)*Math.min(1,talking)*Math.exp(-.6*Math.abs(spoken));
  head.rotation.x+=((.298-.081*lean)*(1-address)+address*(-.091+nod)-upper.rotation.x*.72-head.rotation.x)*smooth;
  // Rotate about a point below the ear instead of the chin.
  head.position.copy(V(0,.69,.049)).sub(V(0,.039,-.004).applyQuaternion(head.quaternion));
  const blink=1-.96*(windowed(phase,.54,.62,.65,.78)+windowed(phase,4.34,4.42,4.44,4.56)+windowed(phase,7.83,7.91,7.94,8.07));
  eyes.forEach(o=>o.scale.y=blink);
  pupils.forEach((o,i)=>{
   const focus=(1-address)*(.00039*Math.sin(t*1.3)+(1-2*i)*.00095);
   o.position.x+=(address*yaw*.0034+focus-o.position.x)*smooth;
   o.position.y+=(.00032*address-.00071*(1-address)+lean*.00046-o.position.y)*smooth;
  });
  const u=spoken*50,j=Math.floor(u),f=u-j;
  const energy=lip?((lip[j]||0)*(1-f)+(lip[j+1]||0)*f)*.011:Math.abs(Math.sin(t*13))*Math.abs(Math.cos(t*3.6));
  opening+=((talking?Math.min(1,energy):0)-opening)*(1-Math.exp(-dt*38));
  const speakAmount=opening;
  visage.morphTargetInfluences[0]=speakAmount;
  mouth.scale.y=.0006+.002*speakAmount;
  mouth.position.y=.017-.0018*speakAmount;
  const cycle=.5-.5*Math.cos(phase*4*pi/10.6-.35*Math.sin(phase*2*pi/10.6));
  const lift=(.02*cycle+.98*ease(cycle))*(1-.65*inspect);
  // Both forearms pivot on the same horizontal line. Rotate the practice
  // figure about it too, keeping all three control lengths invariant.
  const raise=-.25*inspect-.025*lift-.009*Math.sin(t*1.55);
  forearms[0].rotation.x=raise;
  figure.rotation.x=raise;
  figure.position.copy(rest).applyAxisAngle(axis,raise).add(pivot);
  sleeve.rotation.z=lift*.94;
  const tip=sample.copy(neutral).applyQuaternion(sleeve.quaternion).add(sleeve.position).multiplyScalar(figure.scale.x).add(rest).add(pivot);
  let lo=-.08,hi=.44;
  for(let k=0;k<16;k++){
   const angle=(lo+hi)/2;
   wristPoint.copy(reach).applyAxisAngle(axis,-angle).add(pivot);
   if(wristPoint.distanceTo(tip)>span)lo=angle;else hi=angle;
  }
  forearms[1].rotation.x=raise-(lo+hi)/2;
  // Lead the cloth with the elbow, draw the puppet closer when studying it,
  // and keep the relative positions of all three handles unchanged.
  const lead=.5-.5*Math.cos(phase*4*pi/10.6+.44-.35*Math.sin(phase*2*pi/10.6));
  const reachX=.54*Math.sin(phase*2*pi/10.6-.51)+.21*lead;
  const reachY=.48*lead+.29*inspect-.19+.11*Math.sin(1.84*t);
  const reachZ=.58*lead-.21-.62*inspect+.24*address;
  travel.set(.016*reachX,.014*reachY,.04*reachZ);
  figure.position.add(travel);
  for(let i=0;i<2;i++){
   forearms[i].position.copy(elbows[i]).add(travel);
   const q=T.MathUtils.clamp((.05-forearms[i].rotation.x)/.33,0,2);
   sleeves[i].morphTargetInfluences[0]=1-Math.abs(q-1);
   sleeves[i].morphTargetInfluences[1]=Math.max(0,q-1);
   sleeves[i].morphTargetInfluences[2]=reachX;
   sleeves[i].morphTargetInfluences[3]=reachY;
   sleeves[i].morphTargetInfluences[4]=reachZ;
  }
  upper.updateWorldMatrix(true,true);
  for(let i=0;i<3;i++){
   const end=upper.worldToLocal(targets[i].localToWorld(V(i===1?0:i===0?-.18:.18,i===1?.26:-.64,.022)));
   const grip=grips[i===2?1:0],start=upper.worldToLocal(grip.localToWorld(anchors[i].clone()));
   const dir=end.clone().sub(start),rod=sticks[i];
   start.addScaledVector(dir,-.116/dir.length());
   rod.position.lerpVectors(start,end,.5);rod.scale.y=start.distanceTo(end);rod.quaternion.setFromUnitVectors(up,dir.normalize());
   const binding=lashings[i];
   binding.position.copy(end);binding.quaternion.copy(rod.quaternion);
  }
 }
 tick(0,1);return {tick,speak,actor,talkFor(seconds,envelope=null,track=null){talking=speechLength=seconds;lip=envelope;speech=track;opening=0}};
};
