'use strict';
window.buildDetailedArchitecture=function(a){
 const {scene,box,cylinder,wood,red,stone,paper,brick,colliders,rod,mesh,batch,rand,maps}=a,T=THREE;
 const timber=wood.clone();timber.color.set('#84725f');const iron=new T.MeshStandardMaterial({color:'#514a3f',metalness:.65,roughness:.65});
 const tile=new T.MeshStandardMaterial({color:'#68727a',map:window.BeijingCourtyard.mineral,bumpMap:window.BeijingCourtyard.mineral,bumpScale:.008,roughness:.95});
 const cream=new T.MeshStandardMaterial({color:'#e2d2b3',map:maps.cloth,roughness:1,side:T.DoubleSide});
 // Closed gable ends prevent the exterior matte from appearing inside the rooms.
 function gable(x,z,width,angle=0){const s=new T.Shape();s.moveTo(-width/2,3.4);s.lineTo(0,4.8);s.lineTo(width/2,3.4);s.closePath();const m=brick.clone();m.side=T.DoubleSide;const o=mesh(new T.ShapeGeometry(s),m,x,0,z);o.rotation.y=angle;}
 for(const side of [-1,1]){gable(side*9.5,-7.35,5.8);gable(side*9.5,9.35,5.8);}gable(-7.4,-10,6.8,Math.PI/2);gable(7.4,-10,6.8,Math.PI/2);
 const geoCache=new Map();
 function bevel(x,y,z,w,h,d,m,r=.015){const key=[w,h,d,r].join(',');let geo=geoCache.get(key);if(!geo){const s=new T.Shape();s.moveTo(-w/2+r,-h/2+r);s.lineTo(w/2-r,-h/2+r);s.lineTo(w/2-r,h/2-r);s.lineTo(-w/2+r,h/2-r);s.closePath();geo=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*r),bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:r,bevelThickness:r,curveSegments:1});geo.translate(0,0,-d/2+r);geoCache.set(key,geo);}return mesh(geo,m,x,y,z);}
 // An uninterrupted eave silhouette with round tile mouths and projecting rafters.
 for(const side of [-1,1]){
  box(side*5.35,3.35,1,.13,.23,16.8,timber);box(side*5.38,3.22,1,.15,.06,16.9,red);
  const tileRows=[];for(let z=-7.4;z<9.5;z+=.23)for(let n=0;n<5;n++){const x=5.35+n*.35;tileRows.push({pos:[side*x,3.52+n*.065+(rand()-.5)*.008,z+(rand()-.5)*.008],rot:[0,side*Math.PI/2,0],scale:[1,1,.98+rand()*.04],color:new T.Color().setScalar(.86+rand()*.14)});}
  batch(window.courtyardTileGeometry(.12,.44).rotateX(-.184),tile,tileRows);
  const rafters=[];for(let z=-7.3;z<9.4;z+=.46)rafters.push({pos:[side*6.1,3.39,z],scale:[1.7,.1,.1]});batch(new T.BoxGeometry(1,1,1),timber,rafters);
  // Small corner braces beneath beams, not monumental palace brackets.
  for(const z of [-3.5,2,9]){
   for(const dz of [-.55,.55])rod([side*5.7,2.85,z],[side*5.7,3.25,z+dz],.048,timber);
   cylinder(side*5.7,.26,z,.2,.12,stone);cylinder(side*5.7,.08,z,.24,.16,stone);
  }
  // Upper transom band, recessed panels and thicker window reveals.
  for(const [z,d] of [[-2.2,9.6],[6.7,4.6]]){
   box(side*6.79,.69,z,.13,.85,d-.12,brick);
   
   box(side*6.67,1.12,z,.12,.07,d,wood);box(side*6.67,.28,z,.12,.07,d,wood);
  }
// Hinges sit on the room side of a continuous recessed stop.
 }
 const lacquer=new T.MeshStandardMaterial({map:maps.wood,color:'#ce8754',roughness:.68,emissive:'#29160c'});
 const walnut=new T.MeshStandardMaterial({map:maps.wood,color:'#a15e40',roughness:.48,emissive:'#1b0e07'});
 const brass=new T.MeshStandardMaterial({color:'#bb8d49',metalness:.55,roughness:.29});
 const backing=new T.MeshStandardMaterial({map:maps.cloth,color:'#eac99e',emissive:'#a6672e',emissiveIntensity:.26});
 function joinery(g){
  function put(geo,m,x,y,z){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o;}
  function bar(x,y,z,w,h,d,m=walnut){return put(new T.BoxGeometry(w,h,d),m,x,y,z);}
  function pull(x,y,z,face){
   for(const [r,l,m,offset] of [[.091,.014,iron,.007],[.071,.015,brass,.016],[.052,.018,iron,.024],[.023,.057,brass,.042]]){
    put(new T.CylinderGeometry(r,r,l,8),m,x+face*offset,y,z).rotation.z=Math.PI/2;
   }
   put(new T.TorusGeometry(.072,.009,9,28),brass,x+face*.064,y-.067,z).rotation.y=Math.PI/2;
  }
  // A paper-backed lattice with a narrow fret border on both faces.
  function light(y,z,h,w,cols,rows){
   bar(0,y,z,.023,h,w,backing);
   for(const f of [-1,1]){
    for(let i=0;i<=cols;i++)bar(f*.024,y,z-w/2+w*i/cols,.025,h+.024,.021,walnut);
    for(let j=0;j<=rows;j++)bar(f*.024,y-h/2+h*j/rows,z,.026,.022,w+.022,walnut);
    for(let i=1;i<cols;i++)for(const j of [1,rows-1]){
     const b=bar(f*.038,y-h/2+h*j/rows,z-w/2+w*i/cols,.008,.074,.074,lacquer);
     b.rotation.x=Math.PI/4;
    }
   }
  }
  return {bar,pull,light,put};
 }
// Local +X points towards the viewer. Short tenons alternate along each pair of rails.
 function brocade(g,y,z,h,w,cols,rows,face=1){
  const {bar}=joinery(g),x=.028*face;
  const dz=w/cols,dy=h/rows;
  for(let i=0;i<=cols;i++)bar(x,y,z-w/2+i*dz,.032,h,.023,walnut);
  for(let j=0;j<=rows;j++)bar(x,y-h/2+j*dy,z,.033,.023,w,walnut);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const u=z-w/2+(i+.5)*dz,v=y-h/2+(j+.5)*dy;
   if((i+j)%2===0){
    bar(x,v,u,.025,.017,dz,walnut);
    for(const sign of [-1,1])bar(x,v+sign*dy*.25,u+sign*dz*.23,.025,dy*.5,.016,walnut);
   }else{
    bar(x,v,u,.025,dy,.016,walnut);
    for(const sign of [-1,1])bar(x,v+sign*dy*.23,u-sign*dz*.25,.025,.016,dz*.5,walnut);
   }
  }
 }
 const silk=new T.MeshStandardMaterial({map:maps.cloth,color:'#d5bd94',emissive:'#b9773e',emissiveIntensity:.32});
 const cool=new T.MeshStandardMaterial({map:maps.cloth,color:'#b7ad98',emissive:'#886447',emissiveIntensity:.18});
 window.courtyardWindow=function(x,y,z,angle,warm,tilt){
  const frame=new T.Group();frame.name='courtyard-sash';frame.position.set(x,y,z);frame.rotation.y=angle;scene.add(frame);
  const {bar,put}=joinery(frame);
  bar(-.026,0,0,.052,1.67,1.84,wood);
  for(const u of [-.9,0,.9])bar(.036,0,u,.128,1.72,u===0?.064:.094,walnut);
  for(const v of [-.827,-.194,.827])bar(.043,v,0,.142,.071,1.89,walnut);
  bar(.049,-.91,0,.231,.103,2.026,stone);
  bar(.085,-.848,0,.168,.027,1.96,lacquer);
  bar(.05,.893,0,.188,.064,2,wood);
  for(const s of [-1,1]){
   const u=s*.443;
   for(const top of [true,false]){
    const h=top?.947:.557,v=top?.317:-.51;
    const sash=new T.Group();frame.add(sash);sash.position.set(.044,v+h/2,u);
    if(top&&tilt&&s===1)sash.rotation.z=.285;
    const center=-h/2,q=joinery(sash);
    q.bar(0,center,0,.021,h,.819,warm?silk:cool);
    for(const edge of [-1,1]){
     q.bar(.023,center,edge*.39,.068,h,.039,walnut);
     q.bar(.023,center+edge*(h/2-.019),0,.068,.038,.746,walnut);
     q.bar(.058,center,edge*.37,.009,h-.073,.012,lacquer);
    }
    if(top)brocade(sash,center,0,h-.08,.735,3,4);
    else{
     for(const k of [-1,0,1])q.bar(.027,center,k*.179,.031,h-.078,.022,walnut);
     for(const k of [-1,1])q.bar(.027,center+k*.151,0,.032,.021,.74,walnut);
    }
    for(const k of [-1,1]){
     q.bar(.062,-.032,k*.26,.013,.064,.046,iron);
     q.put(new T.SphereGeometry(.009,8,6),brass,.07,-.027,k*.26);
    }
    if(sash.rotation.z){
     bar(.015,v,u,.019,h,.81,cool);
     colliders.push({x:x+Math.cos(angle)*.16,z:z+Math.cos(angle)*u,w:.32,d:.82});
     for(const k of [-1,1]){
      const a=new T.Vector3(.102,-.164,u+k*.34),b=new T.Vector3(.319,-.102,u+k*.34);
      const stick=put(new T.CylinderGeometry(.012,.014,a.distanceTo(b),9),lacquer,...a.clone().lerp(b,.5).toArray());
      stick.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());
     }
    }
   }
   put(new T.TorusGeometry(.032,.006,7,16),brass,.124,-.243,u).rotation.y=Math.PI/2;
   bar(.108,-.211,u,.04,.028,.037,iron);
  }
 };
 for(const side of [-1,1])for(const z of [-5.6,0,7.5]){
  window.courtyardWindow(side*6.82,1.994,z,side===1?Math.PI:0,side<0||z<0,z===0);
  window.courtyardWindow(side*7.18,1.994,z,side===1?0:Math.PI,true,false);
 }
 for(const side of [-1,1]){
  const frame=new T.Group();frame.position.set(side*7,0,3.5);scene.add(frame);
  const f=joinery(frame);
  for(const edge of [-1,1]){
   f.bar(0,1.7,edge*.852,.324,3.4,.096);
   f.bar(0,1.365,edge*.557,.324,2.55,.086);
   f.bar(side*.138,1.365,edge*.508,.047,2.55,.064);
   f.bar(-side*.176,1.64,edge*.83,.038,3.28,.068,lacquer);
   f.bar(0,.72,edge*.7,.1,1.24,.215,lacquer);
   f.light(1.956,edge*.7,1.262,.208,1,8);
   for(const y of [.192,1.04,1.27])f.bar(0,y,edge*.7,.134,.094,.208);
   colliders.push({x:side*7,z:3.5+edge*.688,w:.36,d:.424});
  }
  f.bar(0,.055,0,.4,.074,1.61,stone);
  f.bar(0,.121,0,.322,.058,1.61);
  f.bar(0,2.668,0,.32,.16,1.61);
  f.bar(0,3.315,0,.32,.17,1.61);
  f.light(2.989,0,.485,1.61,10,3);
  f.bar(-side*.175,2.69,0,.05,.045,1.84,lacquer);
  const door=new T.Group();door.name=side>0?'east-room-door':'west-room-door';door.userData.dynamic=true;
  door.position.set(side*7.22,0,2.99);scene.add(door);
  const {bar,pull,put}=joinery(door);
  door.userData.length=1.02;
  for(const z of [.051,.969])bar(0,1.373,z,.102,2.56,.102);
  for(const [y,h]of [[.185,.184],[1.04,.18],[1.271,.1],[2.58,.146]])bar(0,y,.51,.102,h,.816);
  bar(0,1.914,.51,.023,1.187,.816,backing);
  bar(0,.613,.51,.056,.676,.816,lacquer);
  bar(0,1.176,.51,.056,.1,.816,lacquer);
  for(const face of [-1,1]){
   brocade(door,1.914,.51,1.187,.816,4,5,face);
   for(const inset of [0,.039]){
    for(const sign of [-1,1]){
     bar(face*.036,.613,.51+sign*(.38-inset),.016,.644-2*inset,.015);
     bar(face*.036,.613+sign*(.313-inset),.51,.017,.016,.763-2*inset);
    }
   }
   for(const z of [.27,.51,.75])bar(face*.037,1.176,z,.019,.052,.052,brass).rotation.x=Math.PI/4;
   pull(face*.051,1.06,.823,face);
   for(const y of [.185,1.04,2.58]){
    bar(face*.056,y,.109,.013,.053,.218,iron);
    for(const z of [.07,.182])put(new T.SphereGeometry(.012,8,6),brass,face*.063,y,z);
   }
  }
  for(const y of [.185,1.04,2.58])put(new T.CylinderGeometry(.032,.032,.135,16),iron,0,y,0);
 }

 // The gate closes against the outer rebate. Its raised sill stays behind the swing.
 const oxblood=new T.MeshStandardMaterial({map:maps.wood,color:'#844234',roughness:.72});
 box(0,.079,12.09,3.35,.12,.44,stone);
 box(0,.181,12.145,2.12,.084,.102,walnut);
 box(0,3.084,12.18,3.48,.28,.48,walnut);
 box(0,2.928,12.15,3.08,.078,.096,walnut);
 box(0,3.263,12.085,3.65,.087,.38,lacquer);
 for(const side of [-1,1]){
  bevel(side*1.83,1.63,12.05,.32,3.26,.42,red,.025);
  box(side*1.433,1.477,12.195,.49,2.954,.464,brick,true);
  box(side*1.437,.26,11.924,.504,.52,.119,stone);
  box(side*1.113,1.54,12.19,.154,2.82,.39,walnut);
  box(side*1.112,1.54,11.985,.083,2.82,.023,lacquer);
  box(side*1.418,2.826,11.92,.535,.142,.13,stone);
  const pin=new T.Mesh(new T.CylinderGeometry(.08,.08,.164,8),lacquer);
  pin.rotation.x=Math.PI/2;pin.position.set(side*.48,3.096,11.879);scene.add(pin);
  const core=new T.Mesh(new T.CylinderGeometry(.052,.052,.018,8),walnut);
  core.rotation.x=Math.PI/2;core.position.set(side*.48,3.096,11.793);scene.add(core);
  colliders.push({x:side*1.111,z:12.16,w:.252,d:.44});
  box(side*1.025,1.56,12.142,.111,2.78,.096,walnut);
  const g=new T.Group();scene.add(g);g.name='gate-leaf-'+side;g.userData.dynamic=true;
  g.position.set(side*1.02,0,12.03);g.userData.length=1.02;
  const panel=new T.Group();panel.rotation.y=-side*Math.PI/2;g.add(panel);
  const {bar,pull,put}=joinery(panel);
  bar(0,1.54,.51,.073,2.79,1.02,walnut);
  for(let i=0;i<6;i++)bar(0,1.54,(i+.5)*.17,.088,2.79,.167,oxblood);
  for(const y of [.32,1.08,2.13,2.78]){
   bar(-side*.067,y,.51,.046,.105,1.02,walnut);
   for(let n=0;n<4;n++)put(new T.SphereGeometry(.017,9,6),brass,-side*.091,y,.12+n*.26);
  }
  for(const face of [-1,1]){
   put(new T.CylinderGeometry(.13,.13,.014,12),iron,face*.05,1.48,.819).rotation.z=Math.PI/2;
   put(new T.TorusGeometry(.111,.005,6,24),brass,face*.059,1.48,.819).rotation.y=Math.PI/2;
   pull(face*.058,1.48,.819,face);
  }
  for(const z of [.052,.968])bar(-side*.049,1.54,z,.01,2.78,.075,walnut);
  for(const y of [.28,1.6,2.82])put(new T.CylinderGeometry(.038,.224/6,.21,14),iron,0,y,0);
 }

 // Keep both stair landings open beneath the lintel.
 bevel(0,3.4,-7.02,9.3,.26,.3,wood,.025);
 // The cloth itself stays softly luminous, free of the roof's hard exterior shadows.
 for(const o of scene.children){if(o.isMesh&&o.geometry.type==='BoxGeometry'&&Math.abs(o.position.z+7)<.01&&o.position.y===2.05)o.receiveShadow=false;}
 // Ceiling beams visible from the first-person work areas.
 for(const side of [-1,1])for(const z of [-6,-2,2,6,8]){bevel(side*9.45,3.15,z,4.7,.16,.18,wood);}
 // Table aprons, lower stretchers, brass corners, and papers in actual volume.
 for(const [x,z,w,d]of [[9.5,-3.5,2,1.2],[-9.5,5,2.6,1.3],[-9.5,-3.5,2,1],[10.5,7.85,2,1]]){
  bevel(x,.94,z,w+.04,.08,d+.04,wood,.018);
  for(const dz of [-d/2+.1,d/2-.1])bevel(x,.73,z+dz,w-.17,.18,.07,timber);
  for(const dx of [-w/2+.13,w/2-.13])box(x+dx,.27,z,.07,.06,d-.15,wood);
 }
 // Work cloth under the main tray, slightly offset and folded at the edge.
 const cloth=bevel(9.5,.987,-3.5,.86,.012,.64,cream,.003);cloth.rotation.y=.025;
 // Sample sheets and thin leather silhouettes hung on the wall behind the table.
 for(const [x,part]of [[8.2,'body'],[9.1,'head']]){
  const sheet=new T.Mesh(new T.PlaneGeometry(.65,.88),cream);sheet.position.set(x,2.08,-6.83);scene.add(sheet);
  const print=new T.Mesh(new T.PlaneGeometry(.48,.7),new T.MeshBasicMaterial({map:maps[part],alphaTest:.3,color:'#765a41',side:T.DoubleSide}));print.position.set(x,2.08,-6.82);scene.add(print);cylinder(x,2.54,-6.82,.018,.025,iron);
 }
 // Bound volumes sit between the uprights, with the workshop set beside the practice screen.
 for(const side of [-1,1]){
  const {z,width,levels}=window.CourtyardBooks.layout(side),x=side*11.59;
  box(x,.24,z,.52,.4,width,wood,true);
  box(side*11.84,1.31,z,.04,1.74,width,timber);
  for(const end of [-1,1])bevel(x,1.32,z+end*(width/2+.027),.53,1.76,.054,wood);
  for(const [row,y]of levels.entries()){
   bevel(x,y,z,.53,.064,width,wood);
   window.CourtyardBooks.shelf(scene,side,y,row);
  }
  bevel(x,2.148,z,.56,.08,width+.16,wood);
  const light=new T.PointLight(side>0?'#ffe4bc':'#ffd598',3.3,3.7,2);light.position.set(side*10.5,2.48,z);scene.add(light);
 }
 // Soft contact shading grounds furniture and columns without expensive extra shadow lights.
 const shadowMaterial=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{strength:{value:.3}},vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 vUv; uniform float strength; void main(){float r=length((vUv-.5)*2.);gl_FragColor=vec4(.08,.065,.045,(1.-smoothstep(.15,1.,r))*strength);}',polygonOffset:true,polygonOffsetFactor:-1});
 function contact(x,z,w,d,y=.043){const o=new T.Mesh(new T.PlaneGeometry(w,d),shadowMaterial);o.rotation.x=-Math.PI/2;o.position.set(x,y,z);scene.add(o);}
 for(const [x,z,w,d]of [[9.5,-3.5,2.8,1.9],[-9.5,5,3.2,2],[-9.5,-3.5,2.7,1.8],[10.5,7.85,2.7,1.8],[-4.2,8.6,2,2]])contact(x,z,w,d);
 for(const side of [-1,1])for(const z of [-3.5,2,9])contact(side*5.7,z,.9,.9);
 for(const x of [-3,3])for(const z of [-4.5,-2.8])contact(x,z,3.4,1.1);
 // Dusk sky gradient replaces the flat clear-color background.
 window.buildCourtyardSky(scene);
};
