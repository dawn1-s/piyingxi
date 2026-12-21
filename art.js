'use strict';
// Original, modular environment assets. No external network or model dependency.
window.buildCourtyardArt=function({scene,box,cylinder,wood,brick,red,stone,paper,gold,colliders}){
 const T=THREE, mesh=(geo,mat,x,y,z)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;};
 const material=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.88,...extra});
 let seed=812;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 function surface(kind){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=kind==='wood'?'#b6a28a':'#b6b4ae';g.fillRect(0,0,256,256);for(let i=0;i<15000;i++){const a=rand()*.12;g.fillStyle=rand()>.5?`rgba(0,0,0,${a})`:`rgba(255,255,255,${a})`;g.fillRect(rand()*256,rand()*256,kind==='wood'?1:2,kind==='wood'?10:2);}if(kind==='wood'){for(let i=0;i<90;i++){g.strokeStyle=`rgba(40,24,13,${rand()*.18})`;g.beginPath();g.moveTo(i*3,0);g.bezierCurveTo(i*3+12,80,i*3-8,150,i*3,256);g.stroke();}}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;return t;}
 const stoneTexture=window.CourtyardDetails.maps.stone,woodTexture=window.CourtyardDetails.maps.wood;

 const dark=material('#382c29'),trim=wood,bark=material('#756751',{map:woodTexture,bumpMap:woodTexture,bumpScale:.08}),soil=material('#48443b'),tile=material('#636d75',{map:window.BeijingCourtyard.mineral,bumpMap:window.BeijingCourtyard.mineral,bumpScale:.008}),brass=material('#9d804c',{metalness:.4,roughness:.48});
 function rod(a,b,r,m){const start=new T.Vector3(...a),end=new T.Vector3(...b),v=end.clone().sub(start);const o=mesh(new T.CylinderGeometry(r*.75,r,v.length(),7),m,...start.clone().add(end).multiplyScalar(.5).toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;}
 function batch(geo,mat,items){const o=new T.InstancedMesh(geo,mat,items.length),d=new T.Object3D();items.forEach((p,i)=>{d.position.set(...p.pos);d.rotation.set(...(p.rot||[0,0,0]));d.scale.set(...(p.scale||[1,1,1]));d.updateMatrix();o.setMatrixAt(i,d.matrix);if(p.color)o.setColorAt(i,new T.Color(p.color));});o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;}
 window.courtyardClay.pave(scene);
 // Rounded tile rows follow each gable slope; instancing bounds draw calls.
 function tiledRoof(x,z,w,d){
  const rise=d===2?1.3:2.5,peak=d===2?4.24:4.84,tiles=[],slope=Math.atan(rise/d),step=.225;
  for(let dx=-w/2+.11;dx<w/2;dx+=step)for(const side of [-1,1])for(let dz=.18;dz<d/2;dz+=.43){
   const tone=.82+rand()*.15;
   tiles.push({pos:[x+dx+(rand()-.5)*.009,peak-dz*rise/d+(rand()-.5)*.009,z+side*dz],rot:[side*slope,(rand()-.5)*.012,(rand()-.5)*.014],scale:[.98+rand()*.04,.58,.97+rand()*.06],color:new T.Color().setRGB(tone*.97,tone,tone)});
  }
  batch(window.courtyardTileGeometry(.117,.57),tile,tiles);
  const ridge=[];for(let xx=-w/2;xx<w/2;xx+=.39)ridge.push({pos:[x+xx+.18,peak+.1,z],rot:[0,Math.PI/2,0],color:new T.Color().setScalar(.88+rand()*.12)});
  batch(window.courtyardTileGeometry(.18,.43),tile,ridge);
  for(const side of [-1,1]){box(x,3.49,z+side*d/2,w,.18,.16,trim);for(let dx=-w/2;dx<w/2;dx+=.46)box(x+dx,3.38,z+side*(d/2-.12),.12,.14,.48,wood);}
 }

 function wingTiles(x){const before=scene.children.length;tiledRoof(0,0,16.8,5.8);const g=new T.Group();scene.children.slice(before).forEach(o=>g.add(o));g.rotation.y=Math.PI/2;g.position.set(x,0,1);scene.add(g);}
 wingTiles(-9.5);wingTiles(9.5);tiledRoof(0,-10,15,6.8);tiledRoof(0,12.6,4.8,2);
 // Corridor beams, bases and inset lattice screens over the existing solid walls.
 for(const side of [-1,1]){
  for(const [z,d] of [[-2.2,9.6],[6.7,4.6]])box(side*6.85,.18,z,.36,.36,d,stone);
  for(const z of [-3.5,2,9]){box(side*5.7,.15,z,.42,.3,.42,stone);box(side*5.7,3.1,z,.5,.15,.45,trim);}


 }
 // Portable teaching shadow window is assembled in fabric.js.
 // Raised planting bed for the ginkgo.
 const tx=-4.2,tz=8.6;box(tx,.13,tz,1.45,.26,1.45,stone,true);box(tx,.28,tz,1.25,.04,1.25,soil);

 // Stone bench, enamel cup, and a few restrained objects at the perimeter.
 box(4.3,.48,9,1.7,.15,.5,stone,true);for(const x of [3.7,4.9])box(x,.24,9,.22,.48,.38,stone);
 const enamel=material('#d3d2bd',{roughness:.35});cylinder(4.5,.65,9,.09,.2,enamel);const rim=mesh(new T.TorusGeometry(.09,.008,6,20),dark,4.5,.75,9);rim.rotation.x=Math.PI/2;const handle=mesh(new T.TorusGeometry(.055,.012,6,12),enamel,4.61,.66,9);handle.rotation.y=Math.PI/2;

 function sheet(x,y,z,w=.35,d=.42){const o=box(x,y,z,w,.008,d,material('#c9b796'));o.rotation.y=(rand()-.5)*.3;return o;}
 function tray(x,z){const before=scene.children.length;box(x,1.018,z,.72,.035,.54,trim);box(x,1.042,z,.66,.012,.48,material('#bcb19b'));for(const dz of [-.26,.26])box(x,1.055,z+dz,.74,.05,.025,wood);for(const dx of [-.35,.35])box(x+dx,1.055,z,.025,.05,.54,wood);scene.children.slice(before).forEach(o=>o.position.y+=x>0?-.0065:-.0195);}

 for(const [x,z] of [[-9.5,5]]){tray(x,z);box(x+.65,.99,z+.3,.035,.018,.35,brass).rotation.y=.14;cylinder(x-.15,1.081,z-.47,.065,.2,trim);for(let i=0;i<3;i++)rod([x-.17+i*.025,1.12,z-.47],[x-.2+i*.045,1.36,z-.48],.009,wood);}
 // Thin articulated teaching figure: perforated skirt and shaped profile, not a 3D doll.
 function figure(x,y,z,scale,flat=false,role){const g=window.CourtyardDetails.makePuppet({role});scene.add(g);g.position.set(x,y,z);g.scale.setScalar(scale);if(flat)g.rotation.x=-Math.PI/2;return g;}

 
 // Spare figures and scenery panels are kept alongside the operator, not on the route.
 for(let i=0;i<3;i++){figure(-5.2+i*.52,1.35,-12.55,.65,false,["q","w","g"][i]);rod([-5.2+i*.52,2,-12.55],[-5.2+i*.52,2.5,-12.55],.009,trim);}
 box(-4.7,2.5,-12.5,2,.08,.12,wood);sheet(2.14,.949,-9,.3,.3);
 for(let i=0;i<4;i++){const panel=box(-5.4+i*.43,1.371,-11,.035,.85,.65,paper);panel.rotation.z=.08;}
 box(4.8,.5,-11.9,1.8,.84,.8,wood,true);for(const dx of [-.65,.65])box(4.8+dx,.44,-11.48,.07,.75,.025,brass);
 // Background silhouette beyond the boundary creates depth without expanding the map.
 // Exterior is now represented only by image planes in living.js.
 window.buildDetailedArchitecture({scene,box,cylinder,wood,red,stone,paper,brick,colliders,rod,mesh,batch,rand,materials:window.CourtyardDetails.materials,maps:window.CourtyardDetails.maps});
 return {figure};
};


