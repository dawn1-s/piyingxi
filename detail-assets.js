'use strict';
// Local, embedded source images keep file:// play working without CORS or a server.
window.CourtyardDetails=(()=>{
 const T=THREE;
 const sources=window.CourtyardImages||{};
 const maps={},ready=[];
 function atlas(name,rect,repeat=[1,1]){
  const c=document.createElement('canvas');c.width=c.height=512;
  const ctx=c.getContext('2d');ctx.fillStyle=name==='puppet'?'rgba(0,0,0,0)':'#a49580';ctx.fillRect(0,0,512,512);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...repeat);t.anisotropy=8;
  if(typeof Image!=='undefined'&&sources[name]){const im=new Image();ready.push(new Promise(resolve=>{im.onload=()=>{ctx.clearRect(0,0,512,512);ctx.drawImage(im,rect[0]*im.width,rect[1]*im.height,rect[2]*im.width,rect[3]*im.height,0,0,512,512);t.needsUpdate=true;resolve(true);};im.onerror=()=>resolve(false);im.src=sources[name];}));}
  return t;
 }
 maps.brick=atlas('materials',[.003,.003,.494,.494]);maps.wood=atlas('materials',[.503,.003,.494,.494]);maps.stone=atlas('materials',[.003,.503,.494,.494]);maps.cloth=atlas('materials',[.503,.503,.494,.494]);
 maps.body=atlas('puppet',[0,0,.5,.5]);maps.head=atlas('puppet',[.5,0,.5,.5]);maps.left=atlas('puppet',[0,.5,.5,.5]);maps.right=atlas('puppet',[.5,.5,.5,.5]);
 function mat(map,color,more={}){return new T.MeshStandardMaterial({map,color,roughness:.88,...more});}
 if(window.Jinshan)for(const id of ['body','head','left','right','upper','lower','foot','robe'])maps[id]=window.Jinshan.texture(id);
 const materials={wood:mat(maps.wood,'#bcb2a5',{bumpMap:maps.wood,bumpScale:.009,roughness:.47}),red:mat(maps.wood,'#9c5142',{bumpMap:maps.wood,bumpScale:.01,roughness:.43}),stone:mat(maps.stone,'#aaa8a2',{bumpMap:maps.stone,bumpScale:.018}),brick:mat(maps.brick,'#a4a8ac',{bumpMap:maps.brick,bumpScale:.024}),cloth:mat(maps.cloth,'#f1e5c7',{side:T.DoubleSide})};
 // Extrude just the cut edges. Both faces retain the original UVs so the hand
 // collision distance field, perforations and painted surface share one silhouette.
 const shells=new WeakMap();
 function leatherGeometry(texture,w,h,depth){
  if(!texture||!texture.userData.leather)return new T.PlaneGeometry(w,h);
  let list=shells.get(texture);
  if(!list){list=new Map();shells.set(texture,list)}
  const key=[w,h,depth].join('/');
  if(list.has(key))return list.get(key);
  const geo=new T.PlaneGeometry(w,h);list.set(key,geo);
  function build(){
   const W=224,H=Math.round(W*h/w),canvas=document.createElement('canvas');
   canvas.width=W+2;canvas.height=H+2;
   const ctx=canvas.getContext('2d');
   ctx.drawImage(texture.image,1,1,W,H);
   const data=ctx.getImageData(0,0,W+2,H+2).data;
   const p=[],uv=[],index=[],norm=[];
   const z=depth*.5;
   for(const side of [1,-1]){
    const j=p.length/3;
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
     p.push((u-.5)*w,(v-.5)*h,z*side);uv.push(u,v);norm.push(0,0,side)
    }
    if(side>0)index.push(j,j+1,j+2,j,j+2,j+3);else index.push(j,j+2,j+1,j,j+3,j+2);
   }
   const alpha=(x,y)=>data[4*(x+y*(W+2))+3]-90;
   for(let y=0;y<=H;y++)for(let x=0;x<=W;x++){
    const a=alpha(x,y),b=alpha(x+1,y),c=alpha(x+1,y+1),d=alpha(x,y+1);
    if(Math.min(a,b,c,d)>=0||Math.max(a,b,c,d)<0)continue;
    const points=[];
    if((a<0)!==(b<0))points.push([a/(a-b),0]);
    if((b<0)!==(c<0))points.push([1,b/(b-c)]);
    if((c<0)!==(d<0))points.push([d/(d-c),1]);
    if((d<0)!==(a<0))points.push([0,a/(a-d)]);
    for(let i=0;i<points.length;i+=2){
     const A=points[i],B=points[i+1],j=p.length/3;
     const dx=(B[0]-A[0])*w/W,dy=-(B[1]-A[1])*h/H;
     const len=Math.hypot(dx,dy)||1;
     for(const [u,v,r] of [[...A,z],[...B,z],[...B,-z],[...A,-z]]){
      p.push(((x+u-.5)/W-.5)*w,(.5-(y+v-.5)/H)*h,r);
      uv.push(0,0);norm.push(-dy/len,dx/len,0)
     }
     index.push(j,j+1,j+2,j,j+2,j+3)
    }
   }
   geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
   geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(index);
   geo.clearGroups();geo.addGroup(0,12,0);geo.addGroup(12,index.length-12,1);
   geo.computeBoundingSphere();geo.computeBoundingBox();
  }
  if(texture.userData.loaded)build();else texture.userData.listeners.push(build);
  return geo;
 }
 const cut=new T.MeshStandardMaterial({color:'#6b341b',roughness:.84,side:T.DoubleSide});
 function finishLeather(o,depth=.0013){
  const m=o.material,{width,height}=o.geometry.parameters;
  if(!m.map?.userData.leather)return o;
  o.geometry=leatherGeometry(m.map,width,height,depth);
  o.material=[m,cut];return o;
 }


 const variants={w:maps};
 function makePuppet({lit=false,role='w'}={}){
  if(window.Jinshan&&!variants[role]){
   variants[role]={};
   for(const id of ['head','robe','upper','lower','foot'])variants[role][id]=window.Jinshan.texture(id,role);
  }
  const g=new T.Group();g.name='leather-puppet';
  const materialCache={};
  function piece(name,w,h,x,y,z,parent=g){let m=materialCache[name];if(!m){const p={map:(variants[role]||maps)[name],color:lit?'#e5ad72':'#fff2dc',side:T.DoubleSide,alphaTest:.28,transparent:false};m=lit?new T.MeshBasicMaterial(p):new T.MeshStandardMaterial({...p,roughness:.84,metalness:0});materialCache[name]=m;}const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.name=name;o.position.set(x,y,z);parent.add(o);return o;}
  if(window.Jinshan){
   const unit=.00385;
   function joint(name,x,y,z,parent=g){const o=new T.Group();o.position.set(x*unit,y*unit,z);o.name=name;parent.add(o);return o}
   function panel(key,w,h,x,y,parent){const mesh=piece(key,w*unit,h*unit,x*unit,y*unit,0,parent);return lit?mesh:finishLeather(mesh,.0037)}
   panel('robe',205,250,-32.5,-111,joint('body',0,248,0));
   if(role==='g')panel('head',246,230,-62,55,joint('neck',0,248,.005));else panel('head',116,188,-10,22,joint('neck',0,248,.005));
   for(const side of [-1,1]){
    const arm=joint(side<0?'left-arm':'right-arm',side*13,228,side*.011);
    panel('upper',50,96,0,-30,arm);
    const elbow=joint(side<0?'left-elbow':'right-elbow',0,-62,.004,arm);
    panel('lower',90,126,-18,-47,elbow);
    arm.rotation.z=side*.48;elbow.rotation.z=side<0?.24:.56;
    const foot=joint(side<0?'left-foot':'right-foot',side*(role==='g'?24:12),35,-.008+side*.002);
    panel('foot',54,42,15,-19,foot);
   }
   return g;
  }
  // Coordinates calibrated against the actual generated atlas, not assumed image bounds.
  piece('body',.9,1.12,0,.55,0);
  piece('head',.48,.48,.025,1.22,.006);
  const left=new T.Group();left.name='left-arm';left.position.set(-.075,.97,.012);g.add(left);piece('left',.48,.76,-.075,-.335,0,left);
  const right=new T.Group();right.name='right-arm';right.position.set(.095,.97,.02);g.add(right);piece('right',.48,.76,.072,-.335,0,right);
  return g;
 }
 // Narrow rods follow the moving hand with a true endpoint, instead of rotating through the cloth.
 function addRods(g){const material=new T.MeshStandardMaterial({color:'#60452d',roughness:.8});const rods=[];for(const name of ['body','left-arm','right-arm']){const r=new T.Mesh(new T.CylinderGeometry(.004,.005,1,6),material);r.name='rod-'+name;g.add(r);rods.push(r);}return ()=>{g.updateMatrixWorld(true);const ends=[new T.Vector3(0,window.Jinshan ? .95 : .7,.035),new T.Vector3(-.19,-.65,.035),new T.Vector3(.19,-.65,.035)];['body','left-arm','right-arm'].forEach((name,i)=>{let end=ends[i];if(i){const elbow=g.getObjectByName(name.replace('arm','elbow'));end=g.worldToLocal(elbow?elbow.localToWorld(new T.Vector3(0,-.305,0)):g.getObjectByName(name).localToWorld(end));}end.z=-.008;const start=new T.Vector3(end.x*.6,-.75,-1.35),delta=end.clone().sub(start),o=rods[i];o.position.copy(start.add(end).multiplyScalar(.5));o.scale.y=delta.length();o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());});};}
 return {maps,materials,finishLeather,makePuppet,addRods,ready:()=>Promise.all(ready)};
})();
