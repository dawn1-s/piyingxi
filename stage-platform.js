'use strict';
window.CourtyardPlatform={
 rise:.6,top:.68,
 height(x,z){if(Math.abs(x)<1.03&&Math.abs(z-12.1)<.24)return Math.abs(z-12.145)<.072?.223:.139;if(Math.abs(Math.abs(x)-7)<.2&&Math.abs(z-3.5)<.52)return .15;if(Math.abs(x)<=6.85&&z<=-6.45&&z>=-13.05)return .68;if(Math.abs(x)>=4.35&&Math.abs(x)<=6.25&&z< -5.01&&z> -6.45)return Math.min(3,Math.floor((-z-5.01)/.48)+1)*.17;return 0;},
 build({scene,box,wood,brick,stone,stations}){
  const T=THREE,selected=[];scene.updateMatrixWorld(true);
  for(const o of [...scene.children]){
   const p=o.geometry?.parameters;if(p?.width===13.7&&p?.height===.08&&p?.depth===5.6){o.removeFromParent();continue;}
   if(o.name.startsWith('exterior-')||o.isInstancedMesh||o.name==='evening-sky')continue;
   const b=new T.Box3().setFromObject(o);
   const fits=!b.isEmpty()&&b.min.x>=-7.8&&b.max.x<=7.8&&b.min.z>=-14&&b.max.z<=-6.3&&b.max.y<6;
   const light=o.isPointLight&&Math.abs(o.position.x)<7.8&&o.position.z< -6.5&&o.position.z> -14;
   if(fits||light)selected.push(o);
  }
  // Roof tile batches have per-building bounds; keep them with their lifted building.
  for(const o of scene.children){if(!o.isInstancedMesh)continue;const b=new T.Box3().setFromObject(o);if(!b.isEmpty()&&b.min.x>=-7.8&&b.max.x<=7.8&&b.min.z>=-14&&b.max.z<=-6.5&&b.min.y>3)selected.push(o);}
  for(const o of selected)o.position.y+=o.userData.stageAssembly?this.top:this.rise;
  for(const s of stations)if(s.z< -6.5&&Math.abs(s.x)<7.4&&s.y!==undefined)s.y+=s.id==='perform'?this.top:this.rise;
  box(0,.3,-9.75,13.7,.6,6.6,brick);
  box(0,.64,-9.75,13.7,.08,6.6,wood);
  for(const [x,w]of [[0,8.7],[-6.55,.6],[6.55,.6]]){box(x,.56,-6.41,w,.15,.08,stone);box(x,.11,-6.41,w,.18,.08,stone);}
  for(const side of [-1,1])box(side*7,.31,-10,.3,.62,5.6,brick);

  for(const side of [-1,1])for(let step=1;step<=3;step++){
   const h=step*.17,z=-5.01-(step-.5)*.48;
   box(side*5.3,h/2,z,1.9,h,.48,stone);

  }
  // Three front plinth panels make the change in height legible from the courtyard.
  for(const x of [-3,0,3]){box(x,.34,-6.432,2.45,.26,.036,stone);box(x,.34,-6.403,2.25,.15,.022,brick);}
  return {lifted:selected.length};
 }
};
