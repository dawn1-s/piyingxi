'use strict';
window.buildDoors=function({scene,camera,stations,station,toast,progress,save}){
 const leaves=[],groups=new Map();
 for(const side of [-1,1])for(const gate of [false,true]){
  const id=gate?'gateDoor':side>0?'eastDoor':'westDoor';
  const mesh=scene.getObjectByName(gate?'gate-leaf-'+side:side>0?'east-room-door':'west-room-door');
  if(!groups.has(id))groups.set(id,{open:gate?!progress().gateClosed:progress()[id],parts:[]});
  const group=groups.get(id);
  station(id,'开门',mesh.position.x,mesh.position.z);
  const point=stations.at(-1);
  Object.assign(point,{range:2.52,y:1.38,lookDot:.65,ambient:true});
  const door={mesh,side,gate,point,t:group.open?1:0,length:mesh.userData.length};
  leaves.push(door);group.parts.push(door);
 }
 function segment(d,t){
  const angle=t*t*(3-2*t)*Math.PI/2,s=Math.sin(angle),c=Math.cos(angle);
  const {x,z}=d.mesh.position;
  return {x,z,u:d.gate?-d.side*c:d.side*s,v:d.gate?-s:c};
 }
 function hits(d,t,x,z){
  const b=segment(d,t),dx=x-b.x,dz=z-b.z;
  const r=Math.max(0,Math.min(d.length,dx*b.u+dz*b.v));
  return (dx-r*b.u)**2+(dz-r*b.v)**2<.295**2;
 }
 function apply(d){
  const b=segment(d,d.t);
  d.mesh.rotation.y=d.side*d.t*d.t*(3-2*d.t)*Math.PI/2*(d.gate?-1:1);
  d.point.x=b.x+b.u*d.length*.65;d.point.z=b.z+b.v*d.length*.65;
  d.point.name=groups.get(d.point.id).open?'关门':'开门';
 }
 function handle(id){
  const group=groups.get(id);if(!group)return false;
  if(id==='gateDoor'&&group.open&&camera.position.z>11.72){toast('先退回院里，再合上大门。');return true;}
  const {x,z}=camera.position;
  for(const d of group.parts)for(let i=1;i<=24;i++){
   const t=d.t+(Number(!group.open)-d.t)*i/24;
   if(hits(d,t,x,z)){toast('门扇转不开，请退开一步。');return true;}
  }
  group.open=!group.open;
  if(id==='gateDoor')progress().gateClosed=!group.open;else progress()[id]=group.open;
  save();group.parts.forEach(apply);return true;
 }
 function tick(dt){
  for(const d of leaves){
   const goal=Number(groups.get(d.point.id).open),delta=goal-d.t;
   if(!delta)continue;
   if(d.gate&&!goal&&camera.position.z>11.72){groups.get(d.point.id).open=true;progress().gateClosed=false;save();groups.get(d.point.id).parts.forEach(apply);continue;}
   const next=d.t+Math.sign(delta)*Math.min(Math.abs(delta),dt*1.65);
   if(!hits(d,next,camera.position.x,camera.position.z)){d.t=next;apply(d);}
  }
 }
 function reset(){
  for(const [id,g]of groups){
   g.open=id==='gateDoor'?!progress().gateClosed:progress()[id];
   for(const d of g.parts){d.t=Number(g.open);apply(d);}
  }
 }
 function blocks(x,z){
  const p=camera.position;
  return leaves.some(d=>{
   const {x:a,z:b,u,v}=segment(d,d.t),dx=x-p.x,dz=z-p.z,det=dx*v-dz*u;
   if(Math.abs(det)<1e-6)return false;
   const t=((a-p.x)*v-(b-p.z)*u)/det,k=((a-p.x)*dz-(b-p.z)*dx)/det;
   return t>0&&t<.99&&k>=0&&k<=d.length;
  });
 }
 reset();
 return {tick,handle,reset,blocks,solid:(x,z)=>leaves.some(d=>hits(d,d.t,x,z))};
};
