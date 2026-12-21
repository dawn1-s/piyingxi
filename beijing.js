'use strict';
// Original architectural interpretation; source notes are in 北京实景参考-v0.14.md.
window.BeijingCourtyard=(()=>{
 const T=THREE, pixels=new Uint8Array(128*128*4);let seed=490;
 for(let i=0;i<128*128;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const x=i%128,y=Math.floor(i/128),v=176+(seed%37)+Math.sin(x*.13)*Math.sin(y*.16)*12;pixels[i*4]=pixels[i*4+1]=pixels[i*4+2]=v;pixels[i*4+3]=255;}
 const mineral=new T.DataTexture(pixels,128,128);mineral.colorSpace=T.SRGBColorSpace;mineral.wrapS=mineral.wrapT=T.RepeatWrapping;mineral.needsUpdate=true;mineral.generateMipmaps=true;mineral.minFilter=T.LinearMipmapLinearFilter;
 function build({scene,box,cylinder,brick,wood,stone,colliders,sightBlockers}){
  const frame=new T.MeshStandardMaterial({color:'#492e29',roughness:.87}),grey=new T.MeshStandardMaterial({color:'#737b7e',map:mineral,roughness:.98}),pane=new T.MeshStandardMaterial({color:'#a4aaa5',roughness:.7}),trim=new T.MeshStandardMaterial({color:'#56605d',roughness:.9});
  function wall(x,w){box(x,1.65,-7.2,w,3.3,.24,brick,true);box(x,.24,-7.03,w,.48,.14,stone);}
  // Enclosed northern rooms, central shadow window, and two side access doors.
  for(const side of [-1,1]){
   wall(side*2.95,2.7);wall(side*6.63,.74);
   window.courtyardWindow(side*2.95,1.99,-7.038,-Math.PI/2,false,false);
   for(const edge of [4.38,6.22])box(side*edge,1.6,-7.06,.12,3.2,.16,frame);
   box(side*5.3,3.13,-7.04,1.96,.18,.2,frame);
  }
  box(0,2.81,-7.17,3.2,.98,.25,brick);box(0,3.33,-7.1,14.2,.13,.38,grey);
  // Brick gate piers and modest stone door bases; keep the playable opening.
  for(const side of [-1,1]){
   box(side*1.98,1.57,12.64,.53,3.14,.85,brick,true);
   box(side*1.98,.16,12.05,.65,.32,.7,stone,true);
   const drum=new T.Mesh(new T.CylinderGeometry(.21,.21,.22,24),stone);drum.rotation.z=Math.PI/2;drum.position.set(side*1.98,.46,12.08);drum.castShadow=true;scene.add(drum);
   box(side*1.98,.7,12.07,.39,.09,.39,stone);
  }
  box(0,3.31,12.62,4.45,.2,.92,grey);box(0,3.48,12.62,4.65,.12,1.04,grey);
  for(const x of [-.52,.52]){const pin=new T.Mesh(new T.CylinderGeometry(.07,.07,.2,8),frame);pin.rotation.x=Math.PI/2;pin.position.set(x,3.1,12.08);scene.add(pin);}
  // A restrained brick relief on the south enclosing wall, outside walking routes.
  const cx=7.2,z=12.81;box(cx,1.65,z,2.5,2.15,.07,grey);
  for(const x of [cx-1.17,cx+1.17])box(x,1.65,z-.06,.085,2.08,.09,stone);
  for(const y of [.64,2.65])box(cx,y,z-.06,2.42,.085,.09,stone);
  const diamond=box(cx,1.67,z-.085,.65,.65,.055,stone);diamond.rotation.z=Math.PI/4;
  box(cx,2.83,z-.02,2.75,.13,.22,grey);
  // Functional shadow-troupe storage labels, original text rather than copied insignia.
  function label(text,x,y,z,w){const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#b7a88b';ctx.fillRect(0,0,512,128);ctx.fillStyle='#3d352c';ctx.font='48px KaiTi,serif';ctx.textAlign='center';ctx.fillText(text,256,83);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const p=new T.Mesh(new T.PlaneGeometry(w,w/4),new T.MeshStandardMaterial({map:t,roughness:1}));p.position.set(x,y,z);scene.add(p);}
  label('影箱 · 轻取轻放',4.8,.65,-11.485,.75);label('景片 · 试光后归架',-4.7,.76,-10.58,.8);
  return {facade:true};
 }
 return {mineral,build};
})();
