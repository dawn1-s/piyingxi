'use strict';
window.CourtyardFabric=(()=>{
 const T=THREE,D=window.CourtyardDetails;
 const weave=new Uint8Array(128*128*4);
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){const i=(y*128+x)*4,v=145+((x%4<2)===(y%4<2)?34:-25);weave[i]=weave[i+1]=weave[i+2]=v;weave[i+3]=255;}
 const bump=new T.DataTexture(weave,128,128);bump.wrapS=bump.wrapT=T.RepeatWrapping;bump.repeat.set(18,18);bump.needsUpdate=true;
 const clothPixels=new Uint8Array(128*128*4);for(let i=0;i<128*128;i++){const v=238+(weave[i*4]-145)*.12;clothPixels[i*4]=clothPixels[i*4+1]=clothPixels[i*4+2]=v;clothPixels[i*4+3]=255;}
 const clothMap=new T.DataTexture(clothPixels,128,128);clothMap.wrapS=clothMap.wrapT=T.RepeatWrapping;clothMap.repeat.set(6,6);clothMap.needsUpdate=true;clothMap.generateMipmaps=true;clothMap.minFilter=T.LinearMipmapLinearFilter;
 function material(color){return new T.MeshStandardMaterial({color,roughness:.97,map:clothMap,bumpMap:bump,bumpScale:.003,side:T.DoubleSide});}
 const linen=material('#c7bba0'),hem=material('#a99b7e'),blue=material('#566c73'),rope=material('#9e8863');
 function cord(parent,points,r=.008,m=rope){const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));const mesh=new T.Mesh(new T.TubeGeometry(path,Math.max(8,points.length*4),r,5,false),m);mesh.castShadow=true;parent.add(mesh);return mesh;}
 // Closed, thin shell: separate front/back surfaces plus connected perimeter.
 function shell(fn,nu=32,nv=24,thickness=.004,m=linen){const pos=[],uv=[],ids=[],stride=nu+1,count=stride*(nv+1);
  for(let side=0;side<2;side++)for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=fn(u,v),a=fn(Math.min(1,u+.001),v),b=fn(Math.max(0,u-.001),v),c=fn(u,Math.min(1,v+.001)),d=fn(u,Math.max(0,v-.001));const normal=new T.Vector3(a[0]-b[0],a[1]-b[1],a[2]-b[2]).cross(new T.Vector3(c[0]-d[0],c[1]-d[1],c[2]-d[2])).normalize().multiplyScalar((side?-.5:.5)*thickness);pos.push(p[0]+normal.x,p[1]+normal.y,p[2]+normal.z);uv.push(u,v);}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*stride+i,b=a+1,c=a+stride,d=c+1;ids.push(a,b,d,a,d,c,a+count,d+count,b+count,a+count,c+count,d+count);}
  const edge=[];for(let i=0;i<=nu;i++)edge.push(i);for(let j=1;j<=nv;j++)edge.push(j*stride+nu);for(let i=nu-1;i>=0;i--)edge.push(nv*stride+i);for(let j=nv-1;j>0;j--)edge.push(j*stride);
  edge.forEach((a,i)=>{const b=edge[(i+1)%edge.length];ids.push(a,a+count,b+count,a,b+count,b);});
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ids);geo.computeVertexNormals();const mesh=new T.Mesh(geo,m);mesh.castShadow=true;mesh.receiveShadow=true;return mesh;
 }
 function seams(group,fn,r=.006){for(const edge of [0,1,2,3]){const pts=[];for(let i=0;i<=32;i++){const t=i/32;pts.push(fn(edge<2?t:edge-2,edge<2?edge:t));}cord(group,pts,r,hem);}}
 function hanging(w,h,m=linen,folded=false,loops=true){const g=new T.Group();g.name='volumetric-hanging-cloth';const fn=(u,v)=>{
   if(folded){const s=(v-.5)*2*h,r=.026,arc=Math.PI*r/2,t=Math.min(1,Math.abs(s)/arc),a=Math.sign(s)*t*Math.PI/2,drop=Math.max(0,Math.abs(s)-arc);return [(u-.5)*w,.5*h+r*Math.cos(a)-drop*(v<.5?.87:1),-r*Math.sin(a)+(Math.sin(u*22)*.025+Math.sin(u*9+v*7)*.012)*Math.min(1,drop/h)];}
   return [(u-.5)*w,.5*h-v*h-.025*Math.sin(u*Math.PI)*Math.sin(v*Math.PI),.035*Math.sin(u*25)*(.3+.7*v)+.012*Math.sin(v*13+u*8)*v];
  };const body=shell(fn,32,32,.007,m);g.add(body);seams(g,fn,.005);
  if(folded){
   const band=material('#768b87');for(const v of [.07,.12,.88,.93])g.add(shell((u,t)=>{const p=fn(u,v+t*.018);p[2]+=v<.5?.005:-.005;return p;},28,2,.002,band));
   for(const end of [0,1])for(let i=0;i<23;i++){const p=fn(i/22,end);cord(g,[p,[p[0]+.002,p[1]-.016,p[2]],[p[0]-.002,p[1]-.032,p[2]+.005]],.0014,hem);}
  }
  const rest=body.geometry.attributes.position.array.slice();g.userData.flutter=time=>{const p=body.geometry.attributes.position,uv=body.geometry.attributes.uv;for(let i=0;i<p.count;i++)p.setZ(i,rest[i*3+2]+Math.sin(time*.0009+rest[i*3]*5)*.006*Math.pow(uv.getY(i),2));p.needsUpdate=true;};
  if(!folded&&loops)for(const u of [.06,.28,.5,.72,.94]){const x=(u-.5)*w;cord(g,[[x,h/2,0],[x,h/2+.055,-.015],[x,h/2+.075,.03],[x,h/2,.025]],.009);}
  return g;
 }
 function folded(w,d,layers=3){const g=new T.Group();g.name='folded-cloth-layers';for(let l=0;l<layers;l++){const fn=(u,v)=>[(u-.5)*w+Math.sin(v*4+l)*.008,l*.012+.006*Math.sin(u*12+v*8+l), (v-.5)*d];const layer=shell(fn,20,20,.004,linen);g.add(layer);seams(g,fn,.004);}return g;}
 function cover(w,d){const g=new T.Group();g.name='lifting-cloth';g.userData.dynamic=true;let blend=0;
  const fn=(u,v,b=blend)=>{const x=(u-.5)*w,y=.025+.015*Math.sin(u*9+v*8),z=(v-.5)*d;const angle=Math.sin(b*Math.PI)*1.35;return [-w/2+(x+w/2)*(1-.82*b)*Math.cos(angle),y+(x+w/2)*Math.sin(angle)+b*.035*(1+Math.sin(u*Math.PI)),z+.015*Math.sin(u*13)*Math.sin(v*Math.PI)];};
  const mesh=shell(fn,28,24,.006,linen);g.add(mesh);const edge=new T.Group();g.add(edge);seams(edge,fn,.006);
  let lastPose=-1,lastEdge=0;
  function pose(value){value=Math.max(0,Math.min(1,value));if(Math.abs(value-lastPose)<.0001)return;lastPose=value;blend=value;const p=mesh.geometry.attributes.position,n=29*25;for(let side=0;side<2;side++)for(let j=0;j<=24;j++)for(let i=0;i<=28;i++){const v=fn(i/28,j/24);p.setXYZ(side*n+j*29+i,v[0],v[1]+(side?-.5:.5)*.006,v[2]);}p.needsUpdate=true;mesh.geometry.computeVertexNormals();mesh.geometry.computeBoundingSphere();edge.visible=value<.01||value>.99;const end=value>.99?1:0;if(edge.visible&&end!==lastEdge){for(const o of [...edge.children]){o.geometry.dispose();edge.remove(o);}seams(edge,fn,.006);lastEdge=end;}}
  return {group:g,pose};
 }
 function tablecloth(w,d){const g=new T.Group();g.name='draped-tablecloth';const fn=(u,v)=>{const x=(u-.5)*(w+.34),z=(v-.5)*(d+.34),ox=Math.max(0,Math.abs(x)-w/2),oz=Math.max(0,Math.abs(z)-d/2);return [Math.sign(x)*Math.min(Math.abs(x),w/2+.025),.012-Math.max(ox,oz)*1.65+.008*Math.sin(u*18)*Math.sin(v*15),Math.sign(z)*Math.min(Math.abs(z),d/2+.025)];};g.add(shell(fn,36,30,.005));seams(g,fn);return g;}
 function coat(){const g=new T.Group();g.name='soft-work-coat';
  const fn=(u,v)=>{const a=u*Math.PI*2,width=.12+.10*Math.min(1,v/.14)+.015*Math.sin(v*Math.PI);return [Math.cos(a)*width,.4-v*.82,Math.sin(a)*(.065+.012*Math.sin(v*12))+.009*Math.sin(v*17+a*3)];};g.add(shell(fn,48,40,.005,blue));
  for(const side of [-1,1]){const sleeve=shell((u,v)=>{const a=u*Math.PI*2;return [side*(.17+.18*v)+Math.cos(a)*(.075-.02*v),.3-v*.55,Math.sin(a)*.065+.015*Math.sin(v*15)];},20,20,.005,blue);g.add(sleeve);cord(g,[[side*.29,-.24,-.045],[side*.35,-.25,.02],[side*.4,-.24,-.04]],.008,hem);}
  cord(g,[[-.11,.38,.04],[-.08,.45,0],[.08,.45,0],[.11,.38,.04]],.023,blue);
  cord(g,[[0,.34,.108],[.008,.1,.105],[0,-.15,.108],[0,-.4,.105]],.005,hem);
  // Raised pocket, stitched edges, overlapping front placket and collar lapels.
  const pocket=(u,v)=>[-.15+u*.125,-.025-v*.15,.10+.009*Math.sin(u*Math.PI)+.005*Math.sin(v*Math.PI)];g.add(shell(pocket,12,12,.004,blue));seams(g,pocket,.002);
  for(const side of [-1,1]){g.add(shell((u,v)=>[side*(.015+u*.075),.36-v*.12+u*.04,.075+Math.sin(u*Math.PI)*.025],10,10,.005,blue));}
  cord(g,[[-.17,-.39,0],[-.1,-.42,.06],[0,-.42,.075],[.12,-.4,.055],[.18,-.39,0]],.004,hem);
  cord(g,[[-.15,.4,0],[0,.51,0],[.15,.4,0]],.009,rope);cord(g,[[0,.51,0],[0,.55,0],[.03,.57,0],[.045,.54,0]],.005,rope);
  for(const y of [.25,.07,-.11,-.29]){const b=new T.Mesh(new T.SphereGeometry(.01,8,6),hem);b.position.set(.025,y,.11);g.add(b);}return g;
 }
 function stage({scene,box,wood,stone,colliders,sightBlockers}){const g=new T.Group();g.name='shadow-screen-fabric';g.userData.dynamic=true;g.position.set(0,1.55,-7);scene.add(g);
  const fn=(u,v)=>{const x=(u-.5)*2.4,y=(v-.5)*1,edge=Math.pow(Math.abs(u-.5)*2,10)+Math.pow(Math.abs(v-.5)*2,10);return [x,y,.006*edge*Math.sin(u*65+v*37)+.002*Math.sin(u*24)*Math.sin(v*14)];};
  const screenMat=material('#eee8db');screenMat.map=clothMap.clone();screenMat.map.repeat.set(8,4);screenMat.vertexColors=true;screenMat.emissive=new T.Color('#e0c8a1');screenMat.emissiveIntensity=.12;
  const glowPixels=new Uint8Array(64*32*4);for(let y=0;y<32;y++)for(let x=0;x<64;x++){const i=(y*64+x)*4,dx=(x-31.5)/31.5,dy=(y-15.5)/15.5,v=255*(.22+.78*Math.exp(-dx*dx*1.7-dy*dy*.9));glowPixels[i]=glowPixels[i+1]=glowPixels[i+2]=v;glowPixels[i+3]=255;}const glowMap=new T.DataTexture(glowPixels,64,32);glowMap.needsUpdate=true;glowMap.magFilter=T.LinearFilter;screenMat.emissiveMap=glowMap;
  const sheet=shell(fn,100,40,.003,screenMat);sheet.name='taut-screen';sheet.castShadow=false;sheet.receiveShadow=false;const p=sheet.geometry.attributes.position,colors=[];for(let i=0;i<p.count;i++){const x=p.getX(i)/1.2,y=p.getY(i)/.5,v=.6+.4*Math.exp(-x*x*1.6-y*y*.8);colors.push(v,v*.97,v*.91);}sheet.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.add(sheet);seams(g,fn,.008);
  colliders.push({x:0,z:-7,w:2.65,d:.14});sightBlockers.push({x:0,z:-7,w:2.65,d:.14});
  for(const side of [-1,1]){
   box(side*1.34,.12,-7.15,.5,.24,1.2,stone,true);box(side*1.34,.33,-7.15,.28,.18,.9,wood);
   cord(g,[[side*1.34,-1.13,-.45],[side*1.34,-.2,-.12]],.045,D.materials.wood);
   for(const y of [1,2.1]){box(side*1.28,y,-7.06,.32,.1,.28,wood);box(side*1.36,y,-7.1,.1,.16,.32,wood);}
  }
  for(const y of [-.5,.5])for(let x=-1.1;x<=1.11;x+=.275){
   const s=Math.sign(y),outer=s>0?.66:.61;
   cord(g,[[x,y,0],[x,s*.51,.11],[x,s*outer,.105],[x,s*(outer+.01),0],[x,s*outer,-.105],[x,s*.51,-.11],[x,y,0]],.006);
  }
  for(const s of [-1,1])for(let y=-.36;y<.5;y+=.24)
   cord(g,[[s*1.2,y,0],[s*1.26,y,.10],[s*1.41,y,.10],[s*1.42,y,0],[s*1.41,y,-.10],[s*1.26,y,-.10],[s*1.2,y,0]],.006);
  const apron=hanging(2.52,.92,blue,false,false);apron.position.set(0,.56,-6.87);apron.name='operator-apron';scene.add(apron);
  for(const x of [-.96,-.48,0,.48,.96])cord(apron,[[x,.46,0],[x,.497,-.025],[x,.497,-.23],[x,.385,-.23],[x,.385,-.026],[x,.46,0]],.006);
  // Compact, overhead side light leaves the operator's central standing position clear.
  box(.95,.05,-8.05,.35,.1,.4,wood,true);const stem=new T.Mesh(new T.CylinderGeometry(.018,.023,2.08,12),D.materials.stone);stem.position.set(.95,1.1,-8.05);scene.add(stem);
  cord(scene,[[.95,2.12,-8.05],[.95,2.18,-7.8],[.62,2.18,-7.68]],.018,D.materials.stone);
  const hood=new T.Mesh(new T.ConeGeometry(.12,.19,24,1,true),new T.MeshStandardMaterial({color:'#695e4d',side:T.DoubleSide,metalness:.5,roughness:.5}));hood.rotation.x=-Math.PI/2-.35;hood.position.set(.62,2.13,-7.67);scene.add(hood);
  const bulbMat=new T.MeshStandardMaterial({color:'#f8ead3',emissive:'#ffcd8a',emissiveIntensity:.3});const bulb=new T.Mesh(new T.SphereGeometry(.035,16,12),bulbMat);bulb.name="screen-bulb";bulb.position.set(.62,2.1,-7.58);scene.add(bulb);
  const light=new T.PointLight('#ffd49a',0,3,2);light.position.set(.62,2.1,-7.55);scene.add(light);let level=0;
  return {sheet,bulb,tick(dt,on,time){level+=(Number(on)-level)*(1-Math.exp(-dt*2));screenMat.emissiveIntensity=.12+level*.65;light.intensity=.3+level*2;bulbMat.emissiveIntensity=.59+level*3.2;const pos=sheet.geometry.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i);const uv=sheet.geometry.attributes.uv;const base=fn(uv.getX(i),uv.getY(i))[2];pos.setZ(i,base+(i>=4141?-.0015:.0015)+Math.sin(time*.0008+x*3)*.003*Math.pow(Math.abs(y)/.5,12));}pos.needsUpdate=true;}};
 }
 // Bake motion in the parent frame so cuffs, buttons and stitches follow the fabric.
 function breeze(root,kind){
  root.userData.dynamic=true;
  window.batchCourtyardStatic(root);
  const parts=[],coat=kind==='coat',table=kind==='table',paper=kind==='paper';
  root.updateMatrixWorld(true);
  const inverse=root.matrixWorld.clone().invert(),p=new T.Vector3();
  root.traverse(o=>{
   if(!o.isMesh)return;
   const g=o.geometry,pos=g.attributes.position,m=inverse.clone().multiply(o.matrixWorld);
   const inv=new T.Matrix3().setFromMatrix4(m.clone().invert());
   const shapes=Array.from({length:3},()=>new T.Float32BufferAttribute(new Float32Array(pos.count*3),3));
   const v=new T.Vector3();
   for(let i=0;i<pos.count;i++){
    p.fromBufferAttribute(pos,i).applyMatrix4(m);
    const {x,y,z}=p;
    function put(k,a,b,c){v.set(a,b,c).applyMatrix3(inv);shapes[k].setXYZ(i,v.x,v.y,v.z)}
    if(paper){
     const bend=Math.max(0,(z+.019)/.14)*Math.max(0,(.032-x)/.106);
     put(0,.004*bend*bend,.034*bend*bend,-.006*bend*bend);
     put(1,0,.007*bend*bend,0);
    }else if(table){
     const a=Math.min(1,Math.max(0,-y/.25))**2;
     put(0,.037*a,.006*a,.022*a*Math.sign(z));
     put(1,.008*a,.003*a,.018*a*Math.sin(12*x+4*z));
     put(2,0,.004*a,.014*a*Math.cos(12*x+4*z));
    }else{
     const a=T.MathUtils.clamp((coat?.33:.28)-y,0,1)/(coat?.75:.56);
     const f=a*a*(coat?.63:1),wave=8*x+4*y;
     put(0,(coat?-.067:.06)*f,.013*f,(coat?.067:-.096)*f);
     put(1,.014*f,.006*f,.031*f*Math.sin(wave));
     put(2,.009*f,.003*f,.031*f*Math.cos(wave));
    }
   }
   g.morphTargetsRelative=true;g.morphAttributes.position=shapes;o.updateMorphTargets();
   g.computeBoundingSphere();g.boundingSphere.radius+=.15;
   parts.push(o.morphTargetInfluences);
  });
  const delay=coat?.34:table?.11:paper?.04:0;
  return t=>{
   const u=t-root.position.x*.13-delay, gust=.5+.5*Math.sin(1.43*u+.68*Math.sin(.87*u));
   const push=paper?Math.pow(gust,4):(.2+.8*gust)*(.58+.38*Math.sin(3.53*u)+.21*Math.sin(5.26*u));
   const w=paper?push:.28+.72*gust;
   for(const a of parts){
    a[0]=push;a[1]=w*Math.sin(6.2*u);a[2]=w*Math.cos(6.2*u);
   }
  };
 }
 return {breeze,hanging,folded,cover,tablecloth,coat,stage,linen,blue};
})();
