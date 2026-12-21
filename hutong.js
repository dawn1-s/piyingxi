'use strict';
// Lamp Lane. All facade dimensions are in metres. Local +Z points into the lane.
window.buildHutong=function({scene,camera,station,stations,sun,props}){
 const T=THREE,V=(...a)=>new T.Vector3(...a),pi=Math.PI,up=V(0,1,0),X=26,Z=15.75;
 const world=new T.Group();world.name='灯影胡同';world.userData.dynamic=true;scene.add(world);
 let seed=481;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const items=[],zones=[],blocks=[],homes=[],panels={},batches=new Map(),chunkMap=new Map();
 const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,10),ball=new T.SphereGeometry(1,8,6);
 const wheel=new T.TorusGeometry(1,.064,6,36),ring=new T.TorusGeometry(1,.023,5,32);
 const metal='#323534',roof='#505559',rim='#787873',timber='#624638',white='#dbd7c7';
 const base=new T.MeshStandardMaterial({roughness:.84}),lamp=new T.MeshBasicMaterial(),leaf=new T.MeshLambertMaterial({side:T.DoubleSide});
 const ground=new T.MeshStandardMaterial({roughness:.93,emissive:'#272625'});
 function texture(w,h,paint){
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  paint(canvas.getContext('2d'),w,h);
  const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping;return t;
 }
 function grain(g,w,h,n){
  for(let i=0;i<n;i++){g.fillStyle=rand()<.54?'#ffffff16':'#20160723';g.fillRect(rand()*w,rand()*h,rand()*2+.5,rand()*2+.6)}
 }


 // Keep decorative surface noise independent of the placement seed.
 let detailSeed=779;
 const noise=()=>((detailSeed=Math.imul(detailSeed,1664525)+1013904223>>>0)/4294967296);
 const linens=[];
 function waveLaundry(time){
  for(const {mesh,rest,phase,h} of linens){
   if(mesh.position.distanceToSquared(camera.position)>36*36)continue;
   const geom=mesh.geometry,attr=geom.attributes.position,uv=geom.attributes.uv;
   const t=time*1.93+phase,gust=.71+.29*Math.sin(time*.83+phase*.2);
   for(let j=0;j<attr.count;j++){
    const u=uv.getX(j)-.5,v=1-uv.getY(j);
    if(v===0)continue;
    const angle=gust*(.27*Math.sin(t-1.13*v+.63*u)+.103*Math.sin(t*1.71+3*u-2*v)+.07);
    const sway=h*v*Math.sin(angle),flutter=v*v*.024*Math.sin(t*3.1+u*8-3*v);
    attr.setXYZ(j,rest[3*j]+.036*v*Math.sin(t*.83-v),rest[3*j+1]+h*v*(1-Math.cos(angle))+.31*flutter,rest[3*j+2]+sway+flutter);
   }
   attr.needsUpdate=true;geom.computeVertexNormals();
  }
 }
 const clothMap=texture(256,256,(g,w,h)=>{
  g.fillStyle='#eeeae3';g.fillRect(0,0,w,h);
  for(let i=0;i<256;i+=3){g.fillStyle='#483f3817';g.fillRect(i,0,1,h);g.fillRect(0,i,w,1)}
 });
 clothMap.repeat.set(2,3);
 // A common metric brick bond keeps the courses aligned across irregular bays.
 function finish(mode){
  const t=texture(1024,512,(g,w,h)=>{
   g.fillStyle=mode===2?'#b6b0a0':'#85827c';g.fillRect(0,0,w,h);
   if(mode!==2)for(let j=0;j<16;j++)for(let i=-1;i<10;i++){
    let x=(i+j%2*.5)*102.4,y=j*32,v=147+Math.floor(rand()*29),warm=mode===1&&rand()<.79;
    g.fillStyle=warm?'rgb('+v+','+(v-37)+','+(v-53)+')':'rgb('+v+','+(v+1)+','+(v+2)+')';
    g.fillRect(x+1,y+1,100.4,30);
    g.fillStyle='#fffbee4a';g.fillRect(x+2,y+1,98,1.1);
    g.fillStyle='#24211e54';g.fillRect(x+1,y+30,100,1.5);
    for(let k=0;k<12;k++){g.fillStyle=k%2?'#19191b0d':'#fffcea0c';g.fillRect(x+rand()*73,y+rand()*25,3+rand()*25,rand()*6)}
   }
   for(let j=0;j<360;j++){
    let x=rand()*w,y=rand()*h;
    g.fillStyle=j%3?'#423b3203':'#fff5e805';
    for(let i=0;i<17;i++){g.beginPath();g.arc(x+rand()*56,y+rand()*38,rand()*21,0,pi*2);g.fill()}
   }

   // Broken mortar, short hairline cracks and lime deposits.
   for(let i=0;i<390;i++){
    const row=Math.floor(noise()*16);
    let x=noise()*w,y=row*32+(noise()-.5)*3;
    if(mode===2)y=noise()*h;
    g.fillStyle=i%3?'#312b2340':'#ebe3cb59';
    for(let k=0;k<13;k++)g.fillRect(x+noise()*15,y+noise()*4,noise()*3,noise()*2.9);
   }
   for(let j=0;j<6;j++){
    let x=noise()*w,y=noise()*h;g.beginPath();g.moveTo(x,y);
    for(let k=0;k<11;k++){x+=noise()*10-4;y+=noise()*5;g.lineTo(x,y)}
    g.strokeStyle='#342d2647';g.lineWidth=1.1;g.stroke();
   }
   grain(g,w,h,89000);
  });
  const m=new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.018,roughness:.95});
  m.onBeforeCompile=sh=>{

   sh.fragmentShader='varying vec3 wallPos;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    vec2 q=vec2(wallPos.x+wallPos.z,wallPos.y);
    float stain=texture2D(map,q*vec2(.048,.074)).g;
    float wear=smoothstep(.0,.47,stain);
    float damp=1.-smoothstep(.08,.58+.29*wear+.15*sin(q.x*2.),q.y);
    float drip=texture2D(map,q*vec2(.38,.019)).r;
    diffuseColor.rgb*=mix(.79,1.13,wear)*mix(.9,1.09,smoothstep(.11,.55,drip));
    diffuseColor.rgb*=mix(vec3(1.),vec3(.61,.64,.54),damp);
    `);
   sh.vertexShader='varying vec3 wallPos;\n'+sh.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
    vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
    wallPos=p;vec3 n=abs(mat3(instanceMatrix)*normal);
    vMapUv=vec2(n.x>n.z?p.z:p.x,n.y>0.?p.z:p.y)/vec2(2.86,1.43);
    vBumpMapUv=vMapUv;`);
  };return m;
 }
 const brick=finish(0),patch=finish(1),lime=finish(2);
 const plane=new T.PlaneGeometry(1,1);
 const shade=new T.MeshBasicMaterial({map:texture(128,128,(g,w,h)=>{
  for(let i=0;i<64;i++){g.fillStyle='rgba(21,20,19,'+.025+')';g.beginPath();g.arc(64,64,64-i,0,pi*2);g.fill()}
 }),transparent:true,opacity:.52,depthWrite:false});
 function contact(x,z,w,d,y=.024){
  place(plane,shade,pt(x,y,z),w,d,1,'#ffffff',quaternion.setFromEuler(new T.Euler(-pi/2,0,0)).premultiply(rot));
 }
 ground.map=texture(1024,1024,(g,w,h)=>{
  g.fillStyle='#706d68';g.fillRect(0,0,w,h);
  for(let i=0;i<110;i++){
   const x=rand()*w,y=rand()*h;g.fillStyle=i%2?'#d8c8af0a':'#1913160a';g.fillRect(x,y,rand()*140,rand()*170);
  }
  for(let i=0;i<8;i++){
   let x=rand()*w,y=rand()*h;g.strokeStyle='#1b16145a';g.lineWidth=rand()*1.6;g.beginPath();g.moveTo(x,y);
   for(let j=0;j<26;j++){x+=rand()*17-6;y+=rand()*16-5;g.lineTo(x,y)}g.stroke();
  }grain(g,w,h,174000);
 });
 ground.bumpMap=ground.map;ground.bumpScale=.009;
 const wood=new T.MeshStandardMaterial({map:window.CourtyardDetails.maps.wood,roughness:.79});
 const scratch=new T.Object3D(),quaternion=new T.Quaternion(),pivot=V();
 let yaw=0,rot=new T.Quaternion(),origin=V(),c=1,s=0;
 function at(x,z,a=0){origin.set(x,0,z);yaw=a;c=Math.cos(a);s=Math.sin(a);rot.setFromAxisAngle(up,a)}
 function pt(x,y,z){return V(origin.x+c*x+s*z,y,origin.z-s*x+c*z)}
 function rect(x,z,w,d){const p=pt(x,0,z);return {x:p.x,z:p.z,w:Math.abs(w*c)+Math.abs(d*s),d:Math.abs(w*s)+Math.abs(d*c)}}
 function solid(x,z,w,d){blocks.push(rect(x,z,w+.44,d+.44))}
 function inside(r,x,z){return Math.abs(x-r.x)<=r.w/2&&Math.abs(z-r.z)<=r.d/2}
 let flower=null;
 const flowers=[];
 function place(geo,m,p,w,h,d,col,q){
  const ix=Math.floor(p.x/18),iz=Math.floor(p.z/18),chunk=ix+','+iz;
  const id=(flower?flower.uuid:chunk)+geo.uuid+m.uuid+(m===crownMat?treeID:0);
  if(!batches.has(id))batches.set(id,{geo,m,chunk,ix,iz,flower,rows:[]});
  scratch.position.copy(p);if(flower)scratch.position.sub(flower.position);scratch.scale.set(w,h,d);scratch.quaternion.copy(q||rot);scratch.updateMatrix();
  batches.get(id).rows.push([scratch.matrix.clone(),new T.Color(col)]);
 }
 function box(x,y,z,w,h,d,col,m=base,rx=0,rz=0){
  const q=rx||rz?quaternion.setFromEuler(new T.Euler(rx,0,rz)).premultiply(rot):rot;
  place(cube,m,pt(x,y,z),w,h,d,col,q);
 }
 function rod(a,b,r,col,m=base){
  const p=pt(...a),v=pt(...b).sub(p),len=v.length();
  place(tube,m,p.addScaledVector(v,.5),r,len,r,col,quaternion.setFromUnitVectors(up,v.normalize()));
 }
 function oval(x,y,z,w,h,d,col,m=base){place(ball,m,pt(x,y,z),w,h,d,col)}
 function hoop(x,y,z,r,col,thin=false){place(thin?ring:wheel,base,pt(x,y,z),r,r,r,col)}
 function label(x,y,z,w,h,text,bg='#234f6d',ink='#f8f1d6',angle=0){
  const t=texture(512,Math.max(64,Math.round(512*h/w)),(g,a,b)=>{
   g.fillStyle=bg;g.fillRect(0,0,a,b);g.strokeStyle=ink;g.lineWidth=3;g.strokeRect(7,7,a-14,b-14);
   g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(Math.min(b*.65,445/text.length))+'px Microsoft YaHei, sans-serif';
   g.fillStyle=ink;g.fillText(text,a/2,b*.53,a-30);
  });
  const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,side:T.FrontSide}));
  o.position.copy(pt(x,y,z));o.rotation.y=yaw+angle;world.add(o);items.push(o);
 }
 function wall(x,z,w,h,col='#c6c4c1',d=.32){

  const surface=col==='#e5dcc8'?lime:col==='#d9bdae'?patch:brick;
  box(x,h/2,z,w,h,d,col,surface);
  if(h>2.6&&w>2.4){
   box(x,h-.135,z,w,.085,d+.047,'#797974');
   box(x,h-.046,z,w,.092,d+.093,'#636460');
  }
  box(x,.405,z,w,.3,d+.019,'#999997',brick);
  box(x,.16,z,w,.32,d+.062,'#505353');box(x,h,z,w,.115,d+.16,rim);
  box(x,h+.09,z,w,.085,d+.25,roof);
  for(let j=0;j<w/.21;j++)rod([x-w/2+.07+j*.21,h+.143,z-d*.5-.09],[x-w/2+.07+j*.21,h+.112,z+d*.5+.09],.048,roof);
 }
 function tiles(x,y,z,w,depth){
  const r=depth*.5,a=.33,len=r/Math.cos(a);
  for(const k of [-1,1])for(let j=0;j<10;j++){
   const width=depth*(1-(j+.5)/10);
   box(x+k*(w/2-.108),y+r*.034*(j+.5),z,.145,r*.035,width,'#62615d');
  }
  for(const sign of [-1,1]){
   box(x,y+r*.17,z+sign*r/2,w,.14,len,roof,base,a*sign);
   for(let i=.086;i<w;i+=.198)rod([x-w/2+i,y+.106,z+sign*r],[x-w/2+i,y+.106+r*.34,z],.056,i%.41<.21?'#606265':'#535658');
   box(x,y-.086,z+sign*(r-.04),w,.136,.12,timber);
  }
  box(x,y+r*.34+.18,z,w+.15,.17,.24,'#656567');
  for(const k of [-1,1])box(x+k*w/2,y+r*.34+.235,z,.16,.23,.264,roof);
 }

 const mineral=texture(512,256,(g,w,h)=>{
  g.fillStyle='#e9daca';g.fillRect(0,0,w,h);
  for(let j=0;j<200;j++){
   g.fillStyle=j%3?'#66391013':'#fff7df26';g.fillRect(noise()*w,noise()*h,noise()*199,noise()*4);
  }
  for(let i=0;i<23000;i++){g.fillStyle=i%3?'#431e0834':'#fff2e465';g.fillRect(noise()*w,noise()*h,noise()*2,noise()*2)}
 });
 const earthen=new T.MeshStandardMaterial({map:mineral,bumpMap:mineral,bumpScale:.009,roughness:.86});
 const blade=new T.PlaneGeometry(1,1,6,10);
 {
  const pos=blade.attributes.position,colors=[];
  for(let j=0;j<pos.count;j++){
   const u=pos.getX(j)*2,v=pos.getY(j)+.5;
   pos.setXYZ(j,u*Math.pow(Math.sin(pi*v),.75),2*v-1,.41*Math.sin(v*pi)+Math.abs(u)*.19);
   const tint=Math.abs(u)<.06?1.33:.78+.29*v;colors.push(tint,tint,tint);
  }
  blade.setAttribute('color',new T.Float32BufferAttribute(colors,3));blade.computeVertexNormals();
 }
 const greens=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.76});
 const vessel=new T.LatheGeometry([[0,0],[.62,0],[.65,.038],[.65,.092],[.69,.108],[.905,.756],[.94,.775],[.94,.799],[.902,.808],[.929,.837],[1,.848],[1.02,.965],[.99,1],[.866,1],[.844,.955],[.77,.69],[0,.69]].map(p=>new T.Vector2(...p)),32);
 const dirt=new T.CylinderGeometry(.84,.762,.128,32);
 function planter(x,y,z,r,h,col,sample=noise){
  place(vessel,earthen,pt(x,y,z),r,h,r,col);
  place(dirt,earthen,pt(x,y+.822*h,z),r,h,r,'#4a3524');
  for(let i=0;i<19;i++){
   const a=sample()*6.28,d=sample()*r*.74;
   oval(x+Math.cos(a)*d,y+.887*h,z+Math.sin(a)*d,.012,.008,.01,i%3?'#453729':'#8c7052');
  }
 }
 function bloom(x,y,z,r,col){
  for(let j=0;j<11;j++){
   const a=j*2.4,d=j<7?.62:.31;
   place(ball,base,pt(x+r*d*Math.cos(a),y+(j<7?.004:.012),z+r*d*Math.sin(a)),r*.52,r*.23,r*.256,col,quaternion.setFromEuler(new T.Euler(0,-a,.32,'YXZ')).premultiply(rot));
  }
  oval(x,y+.016,z,.011,.009,.011,'#bd7619');
 }
 function sprout(x,y,z,a,size,tint){
  const q=quaternion.setFromEuler(new T.Euler(.98,a,.1,'YXZ')).premultiply(rot);
  const p=pt(x,y,z).add(V(0,size,0).applyQuaternion(q));
  place(blade,greens,p,size*.39,size,size*.48,tint,q);
 }
 function pot(x,z,h){
  contact(x,z,h*1.45,h*1.31);const r=h*.32;planter(x,.02,z,r,.49*h-.02,'#b86947');
  for(let j=0;j<12;j++){
   const a=rand()*6.28,t=r*rand()*1.25,u=x+t*Math.cos(a),v=z+t*Math.sin(a),y=h*(.59+.54*rand());
   rod([x,h*.44,z],[u,y,v],.008,'#596131');for(let k=0;k<4;k++){
    const f=.26+k*.181;
    sprout(x+(u-x)*f,h*.44+(y-h*.44)*f,z+(v-z)*f,a+k*2.4,h*.087,k%2?'#656831':'#758042');
   }
   bloom(u,y,v,.053,j%3?'#d99528':'#f4cf61');
  }solid(x,z,2*r,2*r);
 }
 function bike(x,z){
  contact(x,z,2.34,.91);
  const paint=rand()<.45?'#395852':'#7a3c32';
  for(const k of [-1,1]){
   const u=x+k*.522;hoop(u,.353,z,.318,metal);hoop(u,.353,z,.289,'#beb6a9',true);
   for(let i=0;i<12;i++)rod([u,.353,z],[u+.296*Math.cos(i*pi/6),.353+.296*Math.sin(i*pi/6),z],.0028,rim);
   rod([u,.353,z],[u-.14,.915,z],.018,metal);
  }
  const a=[x-.522,.353,z],b=[x-.19,.866,z],e=[x-.045,.35,z],f=[x+.392,.865,z];
  for(const [p,q]of [[a,b],[a,e],[b,e],[b,f],[e,f]])rod(p,q,.019,paint);
  hoop(x-.045,.35,z+.026,.086,metal);rod(e,[x+.06,.2,z+.09],.013,rim);box(x+.07,.2,z+.105,.12,.032,.058,metal);
  rod(b,[x-.204,.97,z],.016,rim);oval(x-.19,.975,z,.118,.04,.082,'#282421');
  rod(f,[x+.377,1.11,z],.017,rim);rod([x+.377,1.11,z-.24],[x+.377,1.11,z+.24],.019,metal);

  // Chain, wire basket, luggage rack and grips.
  for(const k of [-1,1]){
   rod([x-.522,.353+k*.043,z+.026],[x-.045,.35+k*.085,z+.026],.005,metal);
   rod([x-.522,.353,z+k*.06],[x-.638,.72,z+k*.07],.009,metal);
   rod([x-.81,.72,z+k*.07],[x-.32,.72,z+k*.07],.012,metal);
   rod([x+.377,1.11,z+k*.125],[x+.377,1.11,z+k*.25],.026,'#262421');
  }
  for(let j=0;j<5;j++)rod([x-.804+j*.097,.72,z-.07],[x-.804+j*.097,.72,z+.07],.008,metal);
  for(let j=0;j<=5;j++){
   const y=.74+j*.046,w=.116+j*.008;
   for(const k of [-1,1]){
    rod([x+.592-w,y,z+k*w],[x+.592+w,y,z+k*w],.004,metal);
    rod([x+.592+k*w,y,z-w],[x+.592+k*w,y,z+w],.004,metal);
   }
  }
  for(let j=-4;j<=4;j++)for(const k of [-1,1]){
   rod([x+.592+j*.029,.74,z+k*.116],[x+.592+j*.039,.97,z+k*.156],.004,metal);
   rod([x+.592+k*.116,.74,z+j*.029],[x+.592+k*.156,.97,z+j*.039],.004,metal);
  }
  rod([x+.382,.82,z],[x+.574,.741,z],.016,metal);
  rod(e,[x-.09,.018,z+.145],.009,metal);solid(x,z,1.68,.38);
 }


 // Periodic bark field. A warped cellular distance breaks the ridges into
 // overlapping plates. Height and albedo are independent so lichen stays flat.
 let barkSeed=737;
 const grainRand=()=>((barkSeed=Math.imul(barkSeed,1664525)+1013904223>>>0)/4294967296);
 const table=Float32Array.from({length:65536},grainRand);
 const hash=(i,j)=>table[(i&255)+((j&255)<<8)];
 function valueNoise(x,y,n,m){
  x*=n;y*=m;
  let i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j;
  u*=u*(3-2*u);v*=v*(3-2*v);
  const a=(i%n+n)%n,b=(a+1)%n,c=(j%m+m)%m,d=(c+1)%m;
  return (hash(a,c)*(1-u)+hash(b,c)*u)*(1-v)+(hash(a,d)*(1-u)+hash(b,d)*u)*v;
 }
 const size=1024,pixels=new Uint8Array(size*size*4),heights=new Uint8Array(pixels.length);
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  const u=i/size,v=j/size,k=(j*size+i)*4;
  const broad=valueNoise(u,v,8,5),grain=valueNoise(u,v,117,32),fine=grainRand();
  const a=u+.053*broad+.011*valueNoise(u,v,34,18)+.0022*grain+.0009*fine;
  const b=v+.063*valueNoise(u,v,7,6)+.013*valueNoise(u,v,41,22);
  const x=a*41,y=b*12;
  let r=9,r2=9,tone=0;
  for(let m=-1;m<=1;m++)for(let n=-1;n<=1;n++){
   const p=Math.floor(x)+m,q=Math.floor(y)+n;
   const h=hash((p+41)%41,(q+12)%12),l=hash((p+41)%41+39,(q+12)%12);
   const dist=(p+.16+.68*h-x)**2+(q+.09+.82*l-y)**2;
   if(dist<r){r2=r;r=dist;tone=h}else if(dist<r2)r2=dist;
  }
  const groove=Math.min(1,(Math.sqrt(r2)-Math.sqrt(r))*6.6);
  const split=valueNoise(a,b,68,18),chips=valueNoise(a,b,195,85);
  const ridge=groove*(.52+.26*split+.22*tone);
  const lich=Math.max(0,Math.min(1,(valueNoise(u,v,18,16)+.36*chips+.13*fine-1.03)*6));
  
  const fibre=valueNoise(a+.002*chips,b,239,49),scab=valueNoise(a,b,94,27);
  const splitLine=Math.max(0,1-Math.abs(scab-.39)*12)*Math.max(0,1.6-2*grain);
  const c=43+ridge*(36+24*scab)+17*broad+24*grain+22*chips+26*(fine-.5)-21*(split<.14)-27*splitLine+28*(fibre-.38);
  pixels[k]=c+30*lich;pixels[k+1]=c*.88+42*lich;pixels[k+2]=c*.76+33*lich;pixels[k+3]=255;
  const h=33+112*ridge+29*grain+21*chips+15*fine+29*fibre-23*splitLine;
  heights[k]=heights[k+1]=heights[k+2]=h;heights[k+3]=255;
 }
 function barkMap(data){
  const map=new T.DataTexture(data,size,size,T.RGBAFormat);
  map.generateMipmaps=true;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;
  map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;map.needsUpdate=true;return map;
 }
 const fissures=barkMap(pixels);fissures.colorSpace=T.SRGBColorSpace;
 const rind=new T.MeshStandardMaterial({map:fissures,bumpMap:barkMap(heights),bumpScale:.018,roughness:.96});

 if(window.courtTreeBark){
  const m=window.courtTreeBark;m.map=fissures;m.bumpMap=rind.bumpMap;m.bumpScale=.014;m.emissiveMap=fissures;m.needsUpdate=true;
 }
 // Surface nets around the landmark tree. Sample only cells near the trunk and
 // principal limbs. A smooth union gives continuous wood across the crotches.
 function forkMesh(paths,x,z,gingko=false){
  const baked=window.courtyardTreeSurfaces?.[gingko?1:0];
  let positions=[],faces=[];
  if(baked){
   positions=Float32Array.from(baked[0],v=>v*.0001);faces=Uint16Array.from(baked[1]);
  }else{
  const step=.023, field=new Map(),index=new Map();
  const key=(i,j,k)=>i+1024*j+1048576*k;
  const offsets=[0,1,1024,1025,1048576,1048577,1049600,1049601];
  
  for(const path of paths){
   const samples=new Map();
   for(let n=1;n<path.length;n++){
    const [a,ra]=path[n-1],[b,rb]=path[n];
    const ax=a.x-x,ay=a.y,az=a.z-z,dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,L=dx*dx+dy*dy+dz*dz;
    const r=Math.max(ra,rb)+.09;
    const lo=[ax,ay,az].map((v,i)=>Math.floor((v+Math.min(0,[dx,dy,dz][i])-r)/step));
    const hi=[ax,ay,az].map((v,i)=>Math.ceil((v+Math.max(0,[dx,dy,dz][i])+r)/step));
    for(let k=lo[2];k<=hi[2];k++)for(let j=lo[1];j<=hi[1];j++)for(let i=lo[0];i<=hi[0];i++){
     const u=i*step-ax,v=j*step-ay,w=k*step-az,t=Math.min(1,Math.max(0,(u*dx+v*dy+w*dz)/L));
     const d=Math.sqrt((u-t*dx)**2+(v-t*dy)**2+(w-t*dz)**2)-ra-t*(rb-ra);
     if(d>.079)continue;
     const id=key(i,j,k);if(d<(samples.get(id)??9))samples.set(id,d);
    }
   }
   for(const [id,d]of samples){
    const prev=field.get(id)??9,h=Math.max(.072-Math.abs(d-prev),0);
    field.set(id,Math.min(prev,d)-h*h/.288);
   }
  }
  const xyz=id=>{const k=Math.round(id/1048576),j=Math.round((id-k*1048576)/1024);return [id-k*1048576-j*1024,j,k]};
  for(const [id,d] of field){
   if(d<-.049||d>.078)continue;
   const [i,j,k]=xyz(id),u=i*step,v=j*step,w=k*step;
   const theta=Math.atan2(w,u);
   const flare=.029*Math.exp(-Math.abs(v-(gingko?.3:0))*7)*(.56+.44*Math.cos(theta*6));
   field.set(id,d-flare-.004*Math.sin(19*u+7*v)*Math.cos(26*w-4*v)-.0023*Math.cos(42*u+43*w-v*5));
  }
  for(const [id,d] of field){
   if(Math.abs(d)>.09)continue;
   const values=offsets.map(o=>field.get(id+o)??1);
   if(values.every(v=>v>=0)||values.every(v=>v<0))continue;
   const [i,j,k]=xyz(id),q=[0,0,0];let count=0;
   for(let m=0;m<8;m++)for(let c=0;c<3;c++){
    const b=1<<c;if(m&b)continue;
    const a=values[m],e=values[m+b];if((a<0)===(e<0))continue;
    for(let l=0;l<3;l++)q[l]+=(m>>l)&1;
    q[c]+=a/(a-e);count++;
   }
   index.set(id,positions.length/3);
   positions.push(x+step*(i+q[0]/count),step*(j+q[1]/count),z+step*(k+q[2]/count));
  }
  const axis=[1,1024,1048576];
  for(const [id,a] of index)for(let i=0;i<3;i++){
   const inside=field.get(id)<0;
   if(inside===(field.get(id+axis[i])<0))continue;
   const u=axis[(i+1)%3],v=axis[(i+2)%3],b=index.get(id-u),c=index.get(id-u-v),d=index.get(id-v);
   if(b===undefined||c===undefined||d===undefined)continue;
   if(inside)faces.push(a,b,c,a,c,d);else faces.push(a,d,c,a,c,b);
  }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(positions.length/3*2),2));
  geo.setIndex(baked?new T.BufferAttribute(faces,1):faces);geo.computeVertexNormals();
  const bark=rind.clone();bark.color.set('#dfd6c8');
  // Project from two axes, without a cylindrical UV seam at the forks.
  bark.onBeforeCompile=sh=>{
   sh.vertexShader='varying vec3 woodP;varying vec3 woodN;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   woodP=position;woodN=normal;`);
   sh.fragmentShader='varying vec3 woodP;varying vec3 woodN;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    vec3 p=woodP;
    p.y+=.043*sin(6.*p.x+2.*p.z);
    vec2 a=vec2(p.x+.041*sin(p.y*4.+p.z*3.),p.y)/vec2(1.56,1.91);
    vec2 b=vec2(p.z+.065*cos(p.y*3.+p.x*3.),p.y)/vec2(1.48,2.08);
    float k=smoothstep(.23,.89,abs(woodN.x));
    diffuseColor.rgb*=mix(texture2D(map,a).rgb,texture2D(map,b).rgb,k);
    diffuseColor.rgb*=.86+.14*smoothstep(0.,.51,p.y);
   `).replace('#include <normal_fragment_maps>',`
    float relief=mix(texture2D(bumpMap,a).r,texture2D(bumpMap,b).r,k);
    normal=perturbNormalArb(-vViewPosition,normal,vec2(dFdx(relief),dFdy(relief))*.0035,faceDirection);
   `);
  };
  const o=new T.Mesh(geo,bark);o.name=gingko?'courtyard-ginkgo-forks':'old-locust-continuous-forks';o.castShadow=o.receiveShadow=true;world.add(o);
 }
 if(window.courtForks?.length){forkMesh(window.courtForks,-4.2,8.6,true);window.courtForks.length=0;}
 const crowns=[],wind={value:0};
 function autumnBlade(detail){
  const vertices=[],colors=[],tri=[];
  const n=detail?8:5;const tex=[];
  for(let i=0;i<=n;i++){
   const v=i/n,x=2*v-1,b=Math.pow(Math.sin(pi*v),.76)*(.84+.28*v);
   for(let j=-1;j<=1;j++){
    tex.push(v,(j+1)*.5);vertices.push(x,j*b*(1+.08*j*Math.sin(4*v)),.24*x*x+.36*Math.abs(j)*b+.27*Math.sin(5*v)*j*b-.22*v);
    const k=(j===0?1.08:.71)+.14*v;
    colors.push(k,k*(.82+.17*v),k*.84);
   }
   const a=i*3;
   if(i)for(let j=0;j<2;j++)tri.push(a+j-3,a+j,a+j+1,a+j-3,a+j+1,a+j-2);
  }
  if(detail){
   function vein(a,b,c,d,r){
    const i=vertices.length/3;
    const lift=(x,y)=>.081+.25*x*x+Math.abs(y)*.27+.13*Math.sin(2.5*(x+1))*y;
    for(const [x,y] of [[a,b-r],[a,b+r],[c,d-r*.45],[c,d+r*.45]]){
     vertices.push(x,y,lift(x,y));colors.push(.51,.41,.32);
    }tri.push(i,i+2,i+1,i+1,i+2,i+3);
   }
   vein(-1.41,0,.92,0,.028);
   for(const j of [-1,1])for(let k=0;k<4;k++)vein(-.76+.358*k,0,-.48+.355*k,j*(k===3?.58:.76),.016);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  if(!detail)geo.setAttribute('uv',new T.Float32BufferAttribute(tex,2));
  geo.setIndex(tri);geo.computeVertexNormals();return geo;
 }
 const crownShape=autumnBlade(false),dryShape=autumnBlade(true);

 const veins=texture(512,256,(g,w,h)=>{
  g.fillStyle='#fffbed';g.fillRect(0,0,w,h);
  for(let i=0;i<12000;i++){
   g.fillStyle=i%3?'#9b582011':'#fffaee22';g.fillRect(noise()*w,noise()*h,noise()*4,noise()*5);
  }
  for(let j=0;j<36;j++){
   g.fillStyle='#904e1718';g.fillRect(0,j,w,1);g.fillRect(0,h-j,w,1);
  }
  for(let i=0;i<11;i++)for(const sign of [-1,1]){
   const x=i*41+sign*5;
   g.beginPath();g.moveTo(x,128);g.quadraticCurveTo(x+42,128+sign*25,x+98,128+sign*131);
   g.lineWidth=2.5;g.strokeStyle='#9367246a';g.stroke();
   for(let j=1;j<5;j++){
    const a=x+j*17,b=128+sign*(j*10+j*j*3);
    g.beginPath();g.moveTo(a,b);g.lineTo(a+39,b+sign*12);g.lineWidth=1;g.strokeStyle='#93672445';g.stroke();
   }
  }
  g.beginPath();g.moveTo(0,124);g.lineTo(508,128);g.lineTo(0,132);g.fillStyle='#9863228c';g.fill();
  for(let i=0;i<175;i++){
   const x=noise()*w,y=noise()*h;
   g.fillStyle=i%4?'#91400d35':'#77320777';g.beginPath();g.arc(x,y,.5+noise()**4*5,0,pi*2);g.fill();
  }
 });
 const crownMat=new T.MeshLambertMaterial({map:veins,side:T.DoubleSide,vertexColors:true});
 const distant=new T.BufferGeometry();
 distant.copy(crownShape);
 distant.setIndex([0,7,6,0,8,7,6,7,15,7,8,15]);

 const middle=crownShape.clone();
 middle.setIndex([0,4,3,0,5,4,3,4,10,3,10,9,4,5,11,4,11,10,9,10,15,10,11,15]);
 const leafGroups=[],treeParts=[];
 let treeID=0;
 const dryMat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
 // Sway in world units after the instance transform. The same deformation casts the shadows.
 const canopyDepth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});
 canopyDepth.onBeforeCompile=crownMat.onBeforeCompile=sh=>{
  sh.uniforms.breeze=wind;
  sh.vertexShader='uniform float breeze;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vec3 anchor=instanceMatrix[3].xyz;
   float t=breeze*1.93-anchor.x*.25+anchor.z*.12;
   float gust=.71+.29*sin(breeze*.83-anchor.x*.1);
   float flick=sin(4.7*t+dot(anchor,vec3(4.,7.,1.)));
   transformed.z-=.24*(1.-position.x)*.5;transformed.z+=.47*flick*(position.x+1.)*gust;
   vec3 drift=gust*vec3(.061*sin(t)+.024*sin(t*1.76),.016*flick+.022*sin(t*1.7),.048*cos(t*.78));
   mat3 basis=mat3(instanceMatrix);
   transformed+=.5*(position.x+1.)*vec3(dot(drift,basis[0])/dot(basis[0],basis[0]),dot(drift,basis[1])/dot(basis[1],basis[1]),dot(drift,basis[2])/dot(basis[2],basis[2]));
  `);
 };

 // Branches share a tapered sweep mesh per tree. Children start on the
 // parent's centreline, at different distances from the crotch.
 function tree(x,z,scale){
  treeID++;contact(x,z,2.4,1.8);solid(x,z,.49*scale,.49*scale);
  let state=(Math.round(x*21817)^Math.round(z*7949))>>>0;
  const rng=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
  const signed=()=>2*rng()-1,old=Math.abs(x-29.12)<.01;
  const vertices=[],uv=[],indices=[],tones=[],woody=[],forks=[];
  function sweep(curve,r0,r1,steps,sides,trunk=false){

   if(old&&(trunk||r0>=.078)){
    const path=[];
    for(let j=0;j<=steps;j++){
     const f=j/steps;
     const r=trunk?scale*(.222-.145*f+.026*Math.exp(-12*f)+.014*Math.sin(f*5.7)**2):r0+(r1-r0)*f;
     path.push([curve.getPoint(f),r]);
    }
    forks.push(path);return;
   }
   let last=V(0,0,1);

   const base=vertices.length/3,first=indices.length;
   const repeat=Math.max(.14,curve.getLength()/1.88);
   const u0=grainRand(),v0=grainRand();

   for(let j=0;j<=steps;j++){
    const f=j/steps,at=curve.getPoint(f),axis=curve.getTangent(f);
    const u=last.addScaledVector(axis,-last.dot(axis)).normalize();
    const v=V().crossVectors(axis,u);
    last=u.clone();

    const foot=trunk?Math.exp(-13*f):0;
    const collar=trunk?0:.21*Math.exp(-((f-.122)**2)*85)-.47*Math.exp(-f*32);
    let r=(r0+(r1-r0)*f)*(1+collar);
    if(trunk)r=scale*(.221-.144*f+.037*foot+.018*Math.sin(f*5.7)**2)*(1-.79*Math.pow(f,34));

    for(let k=0;k<=sides;k++){
     
     const a=2*pi*k/sides;
     const ridges=.04*Math.sin(a*5+f*6)+.024*Math.sin(a*11-f*5)+.015*Math.cos(a*17+f*13);
     const buttress=foot*(.27+.24*Math.sin(6*a)+.13*Math.sin(3*a));
     const rad=r*(1+ridges+buttress+(trunk?.014*Math.sin(33*a+f*19):0));

     const p=at.clone().addScaledVector(u,rad*Math.cos(a)).addScaledVector(v,rad*Math.sin(a));
     vertices.push(p.x,p.y,p.z);uv.push(u0+k/sides,v0+f*repeat);
     
     const c=(r0<.013?.41:trunk?.78:.71)*(1-.41*foot-.54*Math.max(0,collar)+.09*Math.cos(5*a+f*4));
     tones.push(c,c*.96,c*.91);
     const i=base+j*(sides+1)+k;
     if(j&&k)indices.push(i-sides-2,i-sides-1,i,i-sides-2,i,i-1);
    }
   }
   if(r0>.012)for(let i=first;i<indices.length;i++)woody.push(indices[i]);
  }
  const autumn=old?.67:.63+rng()*.37;
  const gold=['#f5c649','#df9f24','#f4cd56','#d68b18','#edb532','#efbd39'];
  const green=['#a49b32','#a99427','#aaa537','#7e862e'];
  const streetTree=Math.abs(z-Z)<2.52;
  const shoot=(branch,angle)=>{
   const a=branch.getPoint(.22+.78*rng());
   const d=V(Math.cos(angle),signed()*.73+.11,Math.sin(angle)).normalize();
   const l=(.56+.57*rng())*scale;
   const b=a.clone().addScaledVector(d,l*.54);b.y+=.12;
   const tip=a.clone().addScaledVector(d,l);tip.y-=.14;
   const curve=new T.QuadraticBezierCurve3(a,b,tip);
   sweep(curve,.009,.0022,4,3);
   const mature=rng()<autumn,offset=rng()*pi;
   for(let k=0;k<13;k++){
    const t=.12+k*.072,p=curve.getPoint(t);
    const tangent=curve.getTangent(t);
    const yaw=angle+(k%2?1:-1)*(.85+.52*rng());
    const orient=V(Math.cos(yaw),-.4+.41*signed(),Math.sin(yaw)).normalize();
    orient.lerp(tangent,k===12?.86:.17).normalize();
    const q=new T.Quaternion().setFromUnitVectors(V(1,0,0),orient);
    q.multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),offset+signed()*.56));
    const len=(.093+.066*rng())*(old?.97:1),w=len*(.4+.24*rng());
    const choices=mature||rng()<.33?gold:green;
    const tint=new T.Color(choices[Math.floor(rng()*choices.length)]).multiplyScalar(Math.min(1.19,.65+.09*(p.y-3)+rng()*.19));
    if(k===9&&((Math.abs(p.z-Z)<1.94&&p.x>-47&&p.x<98)||(Math.abs(p.x-X)<1.43&&p.z>-38&&p.z<69)))crowns.push(p.clone());
    p.addScaledVector(orient,len);
    place(crownShape,crownMat,p,len,w,.032,tint,q);
   }
  };
  function grow(a,heading,length,lift,r,depth){
   const along=V(Math.cos(heading),0,Math.sin(heading)),side=V(-along.z,0,along.x);
   const bend=signed()*.35*length;
   const end=a.clone().addScaledVector(along,length);end.y+=lift;
   const p1=a.clone().lerp(end,.27).addScaledVector(side,bend);
   const p2=a.clone().lerp(end,.69).addScaledVector(side,bend*.57+signed()*.16);
   p1.y+=length*(.19+.12*signed());p2.y+=length*(.11+.15*signed());

   const root=a.clone().lerp(p1,-.027);
   const curve=new T.CatmullRomCurve3([root,p1,p2,end]);

   sweep(curve,r,r*(depth===0?.19:.48),depth===0?5:depth===3?16:9,depth===0?4:depth===1?6:depth===2?10:17);
   if(!depth){
    const n=4+Math.floor(rng()*4);
    for(let j=0;j<n;j++)shoot(curve,heading+(j-2)*1.34+signed()*.46);
    return;
   }
   const count=depth===3?3:2+(rng()<.68?1:0);
   for(let j=0;j<count;j++){
    const f=j===0?1:j===1?.51+.23*rng():.26+.22*rng();
    const ang=heading+(j===0?signed()*.62:(j===1?1:-1)*(.68+.83*rng()));
    const rise=depth===3?.64+rng()*1.22:depth===2?.16+rng()*1.25:-.47+rng()*1.02;
    grow(curve.getPoint(f),ang,(.67+rng()*.88)*scale,rise*scale,r*(j===0?.59:.45),depth-1);
   }
  }

  // Continuous fluted trunk from root flare through the upper forks.
  const trunk=new T.CatmullRomCurve3([[0,-.044,0],[-.018,.23,.02],[-.064,.84,.045],[-.13,1.46,-.022],[-.097,1.91,.015],[.012,2.31,.09],[-.018,2.75,.213],[-.26,3.28,.29]].map(([dx,dy,dz])=>V(x+dx*scale,dy*scale,z+dz*scale)));
  sweep(trunk,.21*scale,.078*scale,71,72,true);
  const bias=streetTree?1.56:Math.abs(z-Z)<6?(z<Z?1.57:-1.57):(x<X?0:pi);
  for(let i=0;i<5;i++){
   const angle=bias+[-.74,.76,-1.82,1.84,0][i]+signed()*.41;
   grow(trunk.getPoint([.61,.71,.81,.907,1][i]),angle,(i===4?.62:1.42+rng()*.52)*scale,(1.46+rng()*.62)*scale,(.113-i*.008)*scale,3);
  }
  if(forks.length)forkMesh(forks,x,z);
  const geom=new T.BufferGeometry();
  geom.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geom.setAttribute('color',new T.Float32BufferAttribute(tones,3));
  geom.setIndex(indices);geom.computeVertexNormals();geom.computeBoundingSphere();

  const simple=new T.BufferGeometry();
  for(const key of Object.keys(geom.attributes))simple.setAttribute(key,geom.attributes[key]);
  simple.setIndex(woody);simple.boundingSphere=geom.boundingSphere;
  const branches=new T.Mesh(geom,branchBark);
  treeParts.push({branches,geom,simple,x,z});branches.castShadow=branches.receiveShadow=true;world.add(branches);
 }
 const branchBark=rind.clone();branchBark.vertexColors=true;
 const foliage=new T.CircleGeometry(1,5),palette=['#ba9033','#ce7620','#e4aa38','#f5c953','#a1782f','#978533'];
 function utility(x,z){
  box(x,1.65,z+.065,.46,.51,.048,'#aaa99c');
  for(const u of [-.11,.11]){
   box(x+u,1.79,z+.098,.132,.102,.017,'#647575');
   box(x+u,1.81,z+.108,.092,.046,.012,'#c4c1a6');
   box(x+u,1.552,z+.096,.12,.06,.016,'#efe0bf');
   for(let j=0;j<4;j++)box(x+u,1.42+j*.02,z+.096,.135,.008,.014,metal);
   rod([x+u,.04,z],[x+u,1.39,z],.021,rim);
  }
  box(x,1.69,z,.51,.64,.16,'#89908b');box(x,1.79,z+.084,.38,.145,.023,metal);
  for(let j=0;j<3;j++)rod([x+j*.062,2,z],[x+j*.062,2.67,z],.014,metal);
  box(x,.7,z,.038,1.4,.04,'#676963');
 }
 function pole(x,z,next){
  rod([x,0,z],[x,6.8,z],.11,'#93908b');solid(x,z,.24,.24);
  box(x,6.38,z,.094,.095,1.32,metal);
  for(const off of [-.51,0,.51]){
   rod([x,6.38,z+off],[x,6.57,z+off],.049,white);
   const p=t=>[x+t*next,6.57-.49*Math.sin(pi*t),z+off];
   for(let i=0;i<12;i++)rod(p(i/12),p((i+1)/12),.012,'#292927');
  }
  rod([x,4.3,z],[x,4.62,z+1.21],.036,metal);oval(x,4.58,z+1.21,.155,.076,.28,'#ffe8b1',lamp);
 }


 function windowBay(x,z,w,lit,style=0){
  const trim=['#44655e','#c4b9a3','#67372b','#4f5552'][style%4];
  box(x,1.592,z,w+.188,1.27,.117,'#494640');
  box(x,1.59,z+.073,w,1.13,.054,lit?'#f5bc75':'#37474e',lit?lamp:base);
  const count=style%2?3:4;
  for(let j=0;j<36;j++){
   const u=x-w/2+w*(j+.5)/36;
   if(!lit&&Math.abs(j-17)<6)continue;
   box(u,1.424,z+.104+.01*Math.sin(j*1.3),w/36+.002,.786,.018,lit?(j%3?'#bb8655':'#926a47'):(j%3?'#93928b':'#787775'));
  }
  for(let j=0;j<=count;j++)box(x-w/2+w*j/count,1.59,z+.144,.045,1.14,.054,trim);
  for(const y of [1.03,1.84,2.15])box(x,y,z+.144,w+.057,.052,.056,trim);
  if(style%2===0)for(let j=0;j<11;j++){
   const u=x+w*(j/10-.5);rod([u,.99,z+.238],[u,2.17,z+.238],.009,metal);
   if(j===0||j===10)for(const y of [1.07,1.87])rod([u,y,z],[u,y,z+.24],.015,metal);
  }
  if(style%2===0)for(const y of [1.07,1.87])box(x,y,z+.235,w,.022,.024,metal);
  box(x,.943,z+.11,w+.27,.092,.36,rim);
  box(x,2.25,z+.113,w+.27,.063,.36,roof,base,.14);
 }
 function laundry(x,z){
  for(const k of [-1,1]){
   rod([x+1.36*k,2.39,z-.53],[x+1.36*k,2.39,z],.024,metal);
   rod([x+1.36*k,2.14,z-.53],[x+1.36*k,2.39,z],.016,metal);
  }

  const line=u=>2.39-.128*(1-(u/1.36)**2);
  for(let j=0;j<20;j++){
   const u=-1.36+j*.136;
   rod([x+u,line(u),z],[x+u+.136,line(u+.136),z],.007,'#826e56');
  }
  for(let i=0;i<4;i++){
   const h=[.57,.89,.74,.52][i],col=['#b9a893','#344d67','#d3cbbb','#6a716d'][i];
   const dx=(i-1.5)*.633;
   
   const cloth=new T.PlaneGeometry(1,1,32,22),pos=cloth.attributes.position;
   // Hung by the waistband or hem. Split the trouser legs and cut out the sleeves.
   if(i===1||i===3){
    const triangles=[];
    for(let row=0;row<22;row++)for(let col=0;col<32;col++){
     const dist=Math.abs(col-15.5);
     if(i===1&&(dist<1&&row>=7||dist>12.5))continue;
     if(i===3&&((row<13&&dist>11)||(row>19&&dist<4)||(row>18&&dist>13)))continue;
     const a=row*33+col;
     triangles.push(a,a+33,a+1,a+33,a+34,a+1);
    }
    cloth.setIndex(triangles);
   }
   const color=[];
   for(let j=0;j<pos.count;j++){
    const u=pos.getX(j),v=.5-pos.getY(j),fold=Math.sin(18*u+i+v*.92)+.23*Math.sin(37*u-v*2);
    const pitch=(i===1?.57:.492)*(1+.06*v),bend=.022*fold*Math.min(1,v*5)+.026*Math.sin(v*5);
    pos.setXYZ(j,dx+u*pitch*(i===1?1-.19*v:1)+.037*v*v,line(dx+u*pitch)-v*h+.013*fold*v,bend);
    const edge=v>.95||Math.abs(u)>.47,stripe=i===2&&v>.83&&v<.92;
    
    const stitch=i===1&&(v<.06||v>.93||Math.abs(u)<.06||Math.abs(u)>.32)||i===3&&(Math.abs(u)>.45||v<.05);
    const tint=stitch?1.38:stripe?.34:edge?.65:.93-.12*fold;
    color.push(tint,tint,tint);
   }
   cloth.setAttribute('color',new T.Float32BufferAttribute(color,3));cloth.computeVertexNormals();
   const o=new T.Mesh(cloth,new T.MeshStandardMaterial({map:clothMap,color:col,side:T.DoubleSide,vertexColors:true,roughness:1}));
   cloth.computeBoundingSphere();cloth.boundingSphere.radius+=.34;
   linens.push({mesh:o,rest:pos.array.slice(),phase:i*.47+x*.39,h});
   o.position.copy(pt(x,0,z));o.rotation.y=yaw;o.castShadow=o.receiveShadow=true;world.add(o);items.push(o);
   for(const k of [-1,1])box(x+dx+k*.172,line(dx+k*.172),z+.009,.018,.075,.027,'#baa06d');
  }
 }
 function boxes(x,z){
  for(const [u,y,w,h]of [[0,.22,.68,.4],[-.093,.559,.43,.28],[.583,.17,.39,.31]]){
   box(x+u,y,z,w,h,.413,'#aa7a49');box(x+u,y,z+.209,w*.125,h,.006,'#cfab72');
   box(x+u,y+h*.5,z,w*.125,.004,.412,'#c9a368');box(x+u+w*.236,y+.019,z+.211,.116,.092,.008,white);
  }solid(x+.19,z,1.13,.432);
 }
 // Reuse the bound broom in local coordinates. Pack the fibres once for all facades.
 const broomGeo=new T.BufferGeometry(),broomData={position:[],normal:[],color:[]};
 props.streetBroom.updateMatrixWorld(true);
 props.streetBroom.traverse(o=>{
  if(!o.isMesh)return;
  const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
  g.applyMatrix4(o.matrixWorld);
  for(const key of ['position','normal'])broomData[key].push(...g.attributes[key].array);
  const tint=o.material.map?new T.Color('#8c623d'):o.material.color;
  for(let i=0;i<g.attributes.position.count;i++)broomData.color.push(tint.r,tint.g,tint.b);
  g.dispose();
 });
 for(const key in broomData){broomGeo.setAttribute(key,new T.Float32BufferAttribute(broomData[key],3));delete broomData[key]}
 props.streetBroom.clear();
 const broomMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.88});
 const brooms=[];
 function streetSeat(x,z,back=0,windowSeat=false){
  // Keep the handle in front of the window ledge and bars.
  const clearance=back+.023;

  box(x,.36,z,.46,.052,.366,'#805537',wood);
  for(const k of [-1,1])for(const j of [-1,1])box(x+.169*k,.187,z+.136*j,.042,.334,.042,timber);
  for(const k of [-1,1]){
   box(x,.143,z+k*.136,.334,.035,.026,timber,wood);
   box(x+k*.169,.204,z,.026,.035,.268,timber,wood);
  }
  const foot=windowSeat ? .619 : z;
  const location=pt(x+.505,.021,foot);
  const o=new T.Mesh(broomGeo,broomMat);o.name='lane-bound-broom';
  o.position.copy(location);o.rotation.y=yaw+pi;o.scale.set(.93,.96,(foot-clearance)/.362);
  o.receiveShadow=true;world.add(o);brooms.push(o);
  contact(x+.505,foot,.61,.24);solid(x,z,.46,.366);solid(x+.505,foot,.45,.149);
 }

 const lacquer=new T.MeshStandardMaterial({roughness:.26,metalness:.18});
 // A soft horizon and roof line reflected in glossy finishes.
 lacquer.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 dir= inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   float skyBand=smoothstep(.35,.56,dir.y+.06*sin(dir.x*13.));
   outgoingLight+=mix(vec3(.045,.038,.031),vec3(.58,.63,.68),skyBand)*(.081+.38*edge);
   outgoingLight+=vec3(.24,.17,.1)*exp(-55.*abs(dir.y-.41))*.36;
   #include <opaque_fragment>`);
 };
 const rubber=new T.MeshStandardMaterial({roughness:.87,bumpMap:mineral,bumpScale:.005});
 const alloy=new T.MeshStandardMaterial({roughness:.36,metalness:.43});
 const tire=new T.TorusGeometry(.176,.049,12,44);
 const trimRing=new T.TorusGeometry(.136,.008,6,36);
 const fender=new T.TorusGeometry(.238,.014,8,38,pi*.91);
 // Rings along the frame follow the seat, wheel arch and front fairing.
 function shell(sections){
  const vs=[],idx=[],N=20;
  const spline=new T.CatmullRomCurve3(sections.map(([x,y,h])=>V(x,y,h)));
  const width=new T.CatmullRomCurve3(sections.map(([x,y,h,d])=>V(x,y,d)));
  sections=Array.from({length:33},(_,i)=>{
   const p=spline.getPoint(i/32);
   return [p.x,p.y,Math.max(.001,p.z),Math.max(.001,width.getPoint(i/32).z)];
  });
  sections.forEach(([x,y,h,d],j)=>{
   for(let i=0;i<N;i++){
    const a=i*2*pi/N,k=j*N+i,l=j*N+(i+1)%N;
    vs.push(x,y+h*Math.sin(a),d*Math.cos(a)*(1-.06*Math.sin(a)));
    if(j)idx.push(k-N,k,l,l,l-N,k-N);
   }
  });
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vs,3));geo.setIndex(idx);geo.computeVertexNormals();return geo;
 }
 const fairing=shell([[-.833,.548,.001,.001],[-.786,.548,.088,.169],[-.648,.555,.134,.236],[-.46,.527,.186,.248],[-.26,.484,.21,.225],[-.127,.466,.197,.19],[-.067,.414,.11,.15],[-.041,.404,.001,.001]]);
 const seat=shell([[-.797,.721,.001,.001],[-.77,.723,.074,.168],[-.651,.734,.092,.222],[-.46,.715,.085,.233],[-.24,.686,.079,.208],[-.112,.691,.074,.163],[-.08,.681,.002,.002]]);
 const nose=shell([[.29,.456,.002,.002],[.335,.554,.166,.124],[.406,.673,.272,.191],[.48,.699,.258,.208],[.544,.715,.196,.165],[.588,.741,.001,.001]]);
 function scooter(x,z){
  contact(x,z,2.44,1.11);const paint=rand()>.45?'#426779':'#9f3c31';
  for(const k of [-1,1]){
   const u=x+k*.598;
   place(tire,rubber,pt(u,.246,z),1,1,1,'#252525');
   place(fender,lacquer,pt(u,.246,z),1,1,5,k>0?paint:'#373638');
   for(const j of [-1,1]){
    place(trimRing,alloy,pt(u,.246,z+j*.032),1,1,1,'#bbb6ac');
    rod([u,.246,z+j*.065],[u-.105,k>0?.786:.443,z+j*.065],.024,'#726f67',alloy);
    for(let n=0;n<8;n++){
     const a=n*pi/4;rod([u,.246,z+j*.017],[u+.134*Math.cos(a),.246+.134*Math.sin(a),z+j*.032],.01,rim,alloy);
    }
   }
   rod([u,.246,z-.048],[u,.246,z+.048],k>0?.054:.109,'#454341');
   rod([u,.246,z-.092],[u,.246,z+.092],.022,'#c2b7a6',alloy);
   for(let n=0;n<32;n++){
    const a=n*pi/16;
    box(u+.224*Math.cos(a),.246+.224*Math.sin(a),z,.003,.013,.049,'#312f2e',rubber,0,a);
   }
  }
  place(fairing,lacquer,pt(x,0,z),1,1,1,paint);
  place(seat,rubber,pt(x,0,z),1,1,1,'#312b28');
  place(nose,lacquer,pt(x,0,z),1,1,1,paint);
  box(x+.096,.316,z,.523,.094,.33,'#323130',rubber);
  for(let i=0;i<11;i++)box(x+.014+i*.028,.368,z,.014,.009,.277,'#514e4c');
  rod([x-.162,.333,z],[x-.289,.019,z+.246],.016,metal);
  rod([x+.441,.806,z],[x+.343,1.141,z],.036,metal);
  rod([x+.343,1.141,z-.32],[x+.343,1.141,z+.32],.021,metal);
  oval(x+.4,1.124,z,.131,.113,.182,paint,lacquer);
  oval(x+.506,1.124,z,.041,.083,.121,'#aaa69c',alloy);
  oval(x+.521,1.124,z,.036,.073,.108,'#ece4ca',lacquer);
  oval(x-.812,.583,z,.043,.049,.124,'#ba2014',lacquer);
  box(x-.828,.48,z,.022,.114,.202,'#dad5b5',base,0,.23);
  for(const j of [-1,1]){
   rod([x+.343,1.141,z+j*.211],[x+.343,1.141,z+j*.342],.026,'#252220',rubber);
   rod([x+.345,1.14,z+j*.208],[x+.398,1.114,z+j*.322],.008,rim,alloy);
   rod([x+.344,1.14,z+j*.212],[x+.374,1.312,z+j*.313],.009,rim,alloy);
   oval(x+.374,1.323,z+j*.313,.026,.056,.081,metal,lacquer);
   oval(x+.358,1.323,z+j*.313,.016,.047,.071,'#95a8ab',lacquer);
   oval(x+.507,.855,z+j*.136,.027,.029,.042,'#ee9b33',lacquer);

   const stripe=[[-.73,.554,.214],[-.63,.535,.248],[-.44,.509,.258],[-.287,.482,.24],[-.184,.495,.221]];
   const seam=[[-.743,.719,.205],[-.653,.715,.233],[-.477,.694,.24],[-.25,.676,.218],[-.137,.676,.196]];
   for(const row of [stripe,seam])for(let i=1;i<row.length;i++){
    const p=([a,b,c])=>[x+a,b,z+j*c];
    rod(p(row[i-1]),p(row[i]),row===stripe?.007:.003,row===stripe?'#bfaaa0':'#836e59',alloy);
   }
   oval(x-.453,.56,z+j*.249,.053,.015,.006,'#aba295',alloy);
   for(let n=0;n<4;n++)box(x-.217+n*.022,.419,z+j*(.226-n*.006),.009,.047,.013,'#312c2b',base,0,-.33);
   rod([x+.383,1.058,z+j*.139],[x+.485,.825,z+j*.175],.007,metal);
   rod([x+.485,.825,z+j*.175],[x+.508,.565,z+j*.102],.008,metal);
   rod([x-.66,.64,z+j*.176],[x-.838,.736,z+j*.153],.015,rim,alloy);
  }
  rod([x-.838,.736,z-.153],[x-.838,.736,z+.153],.015,rim,alloy);
  solid(x,z,1.78,.633);
 }

 function stop(id,title,x,y,z,content){
  const p=pt(x,y,z);station(id,title,p.x,p.z);
  Object.assign(stations.at(-1),{y,range:1.69,lookDot:.854,ambient:true});panels[id]=content;
 }
 // Same lettering and binding proportions as the working shelves. One atlas per room.
 function library(old){
  const catalog=window.CourtyardBooks.catalog;
  const offset=old?36:0;
  const atlas=texture(768,3072,g=>{
   for(let i=0;i<36;i++){
    g.save();g.translate((i%6)*128,Math.floor(i/6)*512);
    window.CourtyardBooks.paintLabel(g,catalog[offset+i],true,128);
    g.restore();
   }
  });
  const panels=[];
  for(let row=0;row<3;row++){
   let cursor=2.104;
   for(let j=0;j<12;j++){
    const n=row*12+j,b=catalog[offset+n],h=b.height*.898,w=.047+b.thickness*.296;
    const x=cursor+w/2,y=.717+row*.41,d=b.depth*.92,front=-6.312-(j%3)*.006;
    cursor+=w+.012;
    const tint=b.color;
    box(x,y+h/2,front-d/2,w-.006,h-.01,d-.009,'#d3c4a2');
    for(const k of [-1,1])box(x+k*(w-.003)/2,y+h/2,front-d/2,.003,h,d,tint);
    box(x,y+h/2,front,w,h,.007,tint);
    for(const k of [.22,.49,.73])box(x+w*(k-.5),y+h-.004,front-d/2,.001,.001,d-.012,'#a28b6b');
    const u=(j%6)/6,v=1-(Math.floor(n/6)+1)/6;
    for(const [a,b] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
     panels.push([x+(a-.5)*w,y+b*h,front+.004,u+(.01+.98*a)/6,v+(.01+.98*b)/6]);
    }
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(panels.flatMap(p=>p.slice(0,3)),3));
  g.setAttribute('uv',new T.Float32BufferAttribute(panels.flatMap(p=>p.slice(3)),2));g.computeVertexNormals();
  const o=new T.Mesh(g,new T.MeshStandardMaterial({map:atlas,roughness:.95}));
  o.position.copy(origin);o.rotation.y=yaw;o.name='lane-book-spines';world.add(o);items.push(o);
 }
 function room(kind){
  zones.push({...rect(0,-3.8,5.89,6.08),kind});
  zones.push({...rect(0,-.68,1.29,2.82),kind});
  box(0,-.047,-3.55,6.82,.12,7.4,'#82664a',wood);
  for(let i=0;i<24;i++)box(0,.016,-.28-i*.29,6.4,.006,.009,'#302721');
  box(0,1.48,-7.2,6.78,2.96,.26,'#b2a289');
  for(const k of [-1,1]){
   box(k*3.31,1.48,-3.62,.25,2.96,7.1,'#b5a88f');
   box(k*2.1,1.37,-.21,2.35,2.74,.19,'#bdad8a');
   box(k*.94,1.14,-.97,.09,2.24,1.59,'#834130',wood);
   box(k*.85,1.06,-1.61,.12,.08,.068,'#bda379');
  }
  for(const k of [-1,1]){
   solid(k*.94,-.97,.09,1.59);
   for(let i=0;i<6;i++)box(k*.879,1.17,-.33-i*.249,.042,2.1,.235,'#ac684b',wood);
   for(const y of [.25,1.86])box(k*.837,y,-.97,.044,.09,1.59,'#573b2b');
  }
  box(0,2.68,-.2,2,.58,.24,timber);box(0,2.997,-3.62,6.7,.13,7.23,timber);
  for(let i=0;i<6;i++)box(0,2.82,-.7-i*1.2,6.62,.207,.18,'#4b3528');
  for(const u of [-1,1]){
   rod([u*1.59,2.92,-3.6],[u*1.59,2.54,-3.6],.017,metal);
   oval(u*1.59,2.49,-3.6,.146,.105,.146,'#ffe0a0',lamp);
  }
  const desk=(x,z,w,h,d)=>{
   box(x,h-.045,z,w,.09,d,'#976443',wood);solid(x,z,w,d);
   for(const k of [-1,1])for(const v of [-1,1])box(x+k*(w*.5-.07),h*.47,z+v*(d*.5-.06),.085,h*.94,.085,timber);
  };
  const glow=new T.PointLight('#ffda9a',12,6.7,2);glow.position.copy(pt(0,2.41,-3.98));world.add(glow);
  const old=kind==='故居';
  for(const k of [-1,1]){
   box(k*3.168,.337,-3.65,.047,.646,6.76,'#604132',wood);
   box(k*3.15,.676,-3.65,.082,.064,6.76,timber);
   for(let j=0;j<6;j++)box(k*3.16,1.77,-.65-j*1.22,.067,2.1,.075,timber);
   box(k*2.38,2.57,-6.969,.102,.24,.075,'#935037');
  }
  
  const sheet=texture(512,384,(g,w,h)=>{
   g.fillStyle='#e7ce95';g.fillRect(0,0,w,h);g.strokeStyle='#935630';g.lineWidth=3;g.strokeRect(9,10,w-18,h-20);
   g.fillStyle='#563d27';g.textAlign='center';g.font='26px KaiTi,serif';
   const lines=old?['灯影旧抄','少年登台','台下故人','那年深秋','掌声犹在','开场前记']:['秋日小记','旧相片','院中长凳','街坊看戏','散场以后','收好影件'];
   lines.forEach((t,i)=>Array.from(t).forEach((l,j)=>g.fillText(l,444-i*74,66+j*40)));
   g.fillStyle='#a0402d';g.fillRect(33,287,47,51);g.fillStyle='#ffe7c0';g.fillText('影',56,322);
  });
  const page=new T.Mesh(new T.PlaneGeometry(.73,.461),new T.MeshBasicMaterial({map:sheet}));
  page.position.copy(pt(.39,.885,-5.235));page.rotation.set(-pi/2,yaw,0,'YXZ');world.add(page);
  desk(0,-5.39,2.14,.84,.94);
  for(let i=0;i<4;i++){
   box(-.64,.852+i*.035,-5.4,.52,.032,.37,i%2?'#b99d6f':'#45565e');
   box(-.64,.852+i*.035,-5.208,.49,.024,.012,'#dcc89b');
  }
  for(const v of [-1,1])box(.39+v*.186,.862,-5.235,.369,.036,.48,'#e1c693');
  
  const fabric=window.CourtyardDetails.maps;
  if(old){
   for(const k of [-1,1]){
    box(k*1.99,.347,-5.73,1.44,.685,.81,'#803b29',wood);
    box(k*1.99,.691,-5.73,1.52,.092,.873,'#55291b',wood);
    for(const d of [-.49,.49])box(k*1.99+d,.35,-5.317,.042,.67,.02,'#b28a55');
    box(k*1.99,.51,-5.291,.165,.182,.044,'#bf945a');solid(k*1.99,-5.73,1.53,.91);
   }
   for(const [map,x,y,w,h]of [[fabric.head,0,2.22,.65,.65],[fabric.body,0,1.53,.74,.87],[fabric.left,-.53,1.59,.26,.84],[fabric.right,.53,1.59,.26,.84]]){
    const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,side:T.DoubleSide}));
    o.position.copy(pt(x,y,-6.979));o.rotation.y=yaw;world.add(o);
   }
   box(0,1.79,-7.031,1.64,1.82,.036,'#c8a974');
   // Stone seals stand on the rear edge of the desk, behind the folio.
   for(let j=0;j<4;j++){
    const u=.068+j*.18;
    box(u,.894,-5.681,.138,.102,.138,j%2?'#824530':'#325859');
    box(u,.95,-5.681,.144,.018,.144,'#b8874b');
    oval(u,.986,-5.681,.046,.047,.046,j%2?'#a45b35':'#467775');
   }
   box(-.149,.87,-5.65,.185,.054,.185,'#3d251f');box(-.149,.90,-5.65,.166,.014,.166,'#ad3123');
   stop('laneScript','翻看旧戏本',.39,.9,-5.14,['老艺人的手记','那年第一次一个人挑大梁。台下有人咳了一声，我才知道街坊们都来了。','散了戏，师父没夸我，只让我把明天的戏单也写了。','旧戏本']);
  }else{
   box(-2.56,.37,-3.75,1.02,.69,2.78,'#656653');box(-2.98,.85,-3.75,.24,.87,2.78,'#808063');
   for(const z of [-4.66,-3.75,-2.84])box(-2.44,.738,z,.79,.139,.86,'#8e8568');solid(-2.56,-3.75,1.05,2.8);
   desk(2.62,-3.63,.84,.65,2.61);box(2.75,1.19,-3.63,.21,1.01,1.71,'#191a1b');
   box(2.628,1.19,-3.63,.044,.926,1.59,'#343e45');
   for(let i=0;i<3;i++){
    const x=(i-1)*1.12;box(x,1.86,-7.02,.97,.74,.081,timber);box(x,1.86,-6.968,.89,.66,.02,'#c8b79b');
    if(i===1&&window.CourtyardPhoto){
     const t=new T.TextureLoader().load(window.CourtyardPhoto);t.colorSpace=T.SRGBColorSpace;
     const o=new T.Mesh(new T.PlaneGeometry(.81,.545),new T.MeshBasicMaterial({map:t,color:'#dfc9a0'}));
     o.position.copy(pt(x,1.86,-6.947));o.rotation.y=yaw;world.add(o);
    }else{
     const map=fabric[i===0?'head':'body'];
     const o=new T.Mesh(new T.PlaneGeometry(.508,.552),new T.MeshBasicMaterial({map,transparent:true,color:'#c5b090'}));
     o.position.copy(pt(x,1.86,-6.947));o.rotation.y=yaw;world.add(o);
    }
   }
   box(-.097,.904,-5.213,.191,.122,.26,'#343128');
   for(let i=0;i<6;i++)box(-.161+i*.025,.966,-5.254,.012,.004,.088,'#888889');
   oval(-.05,.967,-5.144,.026,.009,.025,'#ca4926');
   // A neighbour's small percussion set beside the recording.
   rod([.07,.84,-5.69],[.07,1.026,-5.69],.133,'#912d21');
   rod([.07,1.026,-5.69],[.07,1.046,-5.69],.137,'#dfbf8e');
   for(let j=0;j<14;j++)oval(.07+.132*Math.cos(j*.449),1.009,-5.69+.132*Math.sin(j*.449),.009,.009,.009,'#d6a450');
   rod([.43,.84,-5.69],[.43,.872,-5.69],.147,'#b17b37');oval(.43,.873,-5.69,.067,.042,.067,'#d7a34a');
   for(let j=0;j<3;j++)box(.64+j*.074,.87,-5.69,.062,.052,.261,'#622b1a');
   box(.714,.909,-5.754,.216,.02,.032,'#8f2315');
   stop('laneVoice','查看相册与录音记录',.34,.91,-5.13,['老街坊的相册','相册里，孩子们挤在院墙边，白布另一面站着几位操影人。相片背面写着「开场前，街坊们各带一把小板凳」。','录音整理稿写道「那天风大，孩子们挤在前排，散场都不愿走。」','街坊回忆']);
  }
  desk(-2.46,-1.31,.96,.71,.67);
  const tea=props.tea(old);tea.name='lane-tea';
  tea.position.copy(pt(-2.46,.71,-1.33));tea.rotation.y=yaw-.14;
  world.add(tea);items.push(tea);
  desk(1.58,-4.18,.49,.44,.49);desk(-1.51,-4.24,.49,.44,.49);
  box(2.59,1.08,-6.81,1.11,2.16,.51,old?'#543826':'#81573b',wood);solid(2.59,-6.66,1.13,.82);
  for(const k of [-1,1])box(2.59+.536*k,1.373,-6.426,.037,1.394,.279,timber,wood);
  box(2.59,2.072,-6.412,1.147,.059,.322,timber,wood);
  // Preserve the street layout's existing random sequence.
  for(let n=0;n<36;n++)rand();
  library(old);
  for(let i=0;i<3;i++)box(2.59,.697+i*.41,-6.45,1.12,.04,.36,timber);
 }
 function shop(kind,w){
  const grocery=kind==='小卖部';
  box(0,1.45,-2.41,w,2.9,.3,'#776453');box(0,.37,-.1,w,.74,.27,'#657273');
  for(let j=-2;j<=2;j++){
   const x=j*(w-.22)/5;box(x,1.538,-.069,.074,1.679,.15,'#365555');
   if(grocery){
    for(let k=0;k<3;k++){
     const y=.85+.46*k;box(x,y,-.84,1.18,.054,.4,timber);
     for(let i=-3;i<=3;i++){
      const u=x+i*.15,top=y+.22+rand()*.099,col=['#d78a29','#c65834','#477957','#e5cda3'][(i+k+4)%4];
      rod([u,y+.027,-.77],[u,top,-.77],.058,col);
      rod([u,top,-.77],[u,top+.054,-.77],.029,white);
      rod([u,y+.105,-.77],[u,y+.171,-.77],.059,i%2?'#f4d597':'#a64224');
     }
    }
   }else{
    box(x,1.5,-2.2,1.19,1.6,.1,'#4c423a');box(x,1.5,-2.13,1.055,1.45,.055,'#b3b5b1');
    rod([x,.06,-1.31],[x,.66,-1.31],.071,metal);box(x,.67,-1.31,.63,.16,.57,'#503b31');box(x,1.02,-1.57,.63,.61,.121,'#43372f');
   }
  }
  for(let i=-2;i<=2;i++)for(const k of [-1,1])box(i*(w-.22)/5+k*.59,1.45,-.85,.029,1.68,.39,timber);
  box(0,2.52,0,w,.47,.23,timber);label(0,2.52,.124,w*.89,.43,grocery?'惠 民　小 卖 部':'新 风　理 发 店',grocery?'#834031':'#305c5d');
  box(0,2.85,.32,w+.13,.093,.99,grocery?'#80372c':'#38716b',base,.136);
  box(0,2.19,-.59,w*.89,.044,.092,'#fff2c4',lamp);
  box(0,.04,-1.23,w,.08,2.53,'#897769');
  for(const side of [-1,1])box(side*w/2,1.37,-1.26,.18,2.74,2.5,brickColor());
  const glass=new T.Mesh(new T.PlaneGeometry(w,1.55),new T.MeshBasicMaterial({color:'#97afb6',transparent:true,opacity:.14,side:T.DoubleSide}));
  glass.position.copy(pt(0,1.51,.016));glass.rotation.y=yaw;world.add(glass);
  // Shallow window ledge with a thread box or a brass pivot mirror.
  box(0,1.008,.165,.94,.06,.294,'#634534',wood);
  solid(0,.165,.94,.294);
  if(grocery){
   box(0,1.07,.17,.79,.065,.22,'#724631',wood);
   for(let j=0;j<4;j++){
    const x=(j-1.5)*.18;
    rod([x,1.102,.17],[x,1.29,.17],.057,['#457468','#f1dec2','#b93b26','#e2a849'][j]);
    for(const y of [1.102,1.29])rod([x,y,.17],[x,y+.013,.17],.073,'#ad824e');
   }
  }else{
   box(0,1.06,.16,.36,.045,.17,'#715136');
   rod([0,1.08,.16],[0,1.33,.16],.026,'#b98c56');
   rod([0,1.36,.12],[0,1.36,.18],.212,'#b69258');
   rod([0,1.36,.18],[0,1.36,.19],.187,'#9cb7b6');
   rod([0,1.36,.199],[.11,1.47,.199],.012,'#964533');
  }
  const p=pt(0,1.25,.2);
  station(grocery?'thread':'shaft',grocery?'线匣':'镜盘',p.x,p.z);
  Object.assign(stations.at(-1),{y:p.y,range:1.58,lookDot:.89,ambient:true});
  if(!grocery)for(let j=0;j<11;j++)rod([w*.42,1.54+j*.08,.18],[w*.42,1.62+j*.08,.18],.086,['#ce4237',white,'#2a6194',white][j%4]);
 }
 const brickColor=()=>['#c1bdb7','#d1cec3','#b9bdbd','#969b9f','#c7c7c6'][Math.floor(rand()*5)];

 function garden(x,z){
  contact(x,z,2.65,1.25);
  for(const k of [-1,1])for(const v of [-1,1])box(x+k*.71,.26,z+v*.169,.046,.47,.046,'#465049');
  for(const y of [.155,.493])box(x,y,z,1.71,.037,.41,'#846846',wood);
  for(let j=0;j<5;j++){
   const u=x-.68+j*.339,y=.512,h=.133+rand()*.121;
   const clay=['#9c5234','#635339','#ae7756','#614942','#965236'][j];
   planter(u,y,z,.146,h,clay);
   for(let i=0;i<14;i++){
    const a=rand()*pi*2,v=.06+rand()*.12,top=y+h+.108+rand()*(j%2?.35:.17);
    const b=[u+v*Math.cos(a),top,z+v*Math.sin(a)];
    rod([u,y+h*.847,z],b,.004,'#606431');
    place(blade,greens,pt(...b),.037,.102,.074,['#676e3c','#838043','#596433'][i%3],quaternion.setFromEuler(new T.Euler(.79,a,.31,'YXZ')).premultiply(rot));
    if(j%2&&i%2)bloom(b[0],top+.063,b[2],.055,j===1?'#e1a037':'#ad5541');
   }
  }solid(x,z,1.72,.49);
 }
 function condenser(x,z){
  box(x,2.032,z,.862,.558,.344,'#c6bda9');
  for(let i=0;i<6;i++)hoop(x-.121,2.03,z+.181,.042+i*.037,'#676a69',true);
  rod([x-.121,2.03,z+.17],[x-.121,2.03,z+.179],.227,'#343733');
  for(let i=0;i<13;i++){
   const a=i*pi/13;rod([x-.121-.222*Math.cos(a),2.03-.222*Math.sin(a),z+.185],[x-.121+.222*Math.cos(a),2.03+.222*Math.sin(a),z+.185],.005,rim);
  }
  for(let j=0;j<8;j++)box(x+.292,1.819+j*.03,z+.175,.174,.012,.012,rim);
  box(x+.294,2.198,z+.176,.156,.05,.012,'#435a6c');
  for(const u of [x-.31,x+.31]){
   box(u,1.729,z,.038,.049,.43,metal);rod([u,1.521,z-.177],[u,1.729,z+.144],.017,metal);
  }
  rod([x+.412,1.92,z],[x+.54,1.74,z],.029,white);
  rod([x+.54,1.74,z],[x+.54,.097,z],.027,white);
 }
 function creeper(x,z,h,width){
  for(let j=0;j<13;j++){
   let u=x+(rand()-.5)*width,a=[u,h+.18,z-.31];
   const len=3+Math.floor(rand()*9);
   for(let i=0;i<len;i++){
    u+=rand()*.2-.1;const b=[u,h+.21-i*.13,z+.17+.05*Math.cos(i*.62)];
    rod(a,b,.012,'#473824');a=b;
    for(let k=0;k<4;k++){
     place(foliage,leaf,pt(u+rand()*.21-.105,b[1]+rand()*.16-.08,b[2]+rand()*.074),.064,.088,.01,['#8a3621','#993f23','#6e652d','#ac5628','#784027'][Math.floor(rand()*5)],quaternion.setFromEuler(new T.Euler(rand()-.5,rand()-.5,rand()*2)).premultiply(rot));
    }
   }
  }
 }
 function frontage(a,b,side,vertical,type='民居'){
  const u=(a+b)/2,w=b-a,i=homes.length;
  const road=vertical?X-side*2.1:Z-side*2.75;
  at(vertical?road:u,vertical?u:road,vertical?side*pi/2:side<0?pi:0);
  const story=type==='故居'||type==='街坊',store=type==='小卖部'||type==='理发店';
  // Low garden walls, projecting gatehouses, infilled workshops, street windows and repaired tenements.
  const style=[2,4,1,0,3,4,0,2,1,3,1,0,2,4,1,0,2,0,3,0,4,1,3,1,2,0,4,3,1,4,0,2,0,4,3][i];
  const h=story||store?2.82:[2.3,2.67,3.13,2.93,2.51][style]+rand()*.17;
  const col=style===4?'#e5dcc8':style===2&&i%2?'#d9bdae':brickColor();
  const gate=story||store?0:i===3?-1.38:i===4?2.39:(i%2?1:-1)*(w/2-2.15-rand()*2.12);
  const number=vertical?31+i:3+i;
  const address=(vertical?'槐荫巷':'灯影胡同')+' '+number+' 号';
  homes.push({type,number,address,point:pt(gate,0,.9)});
  const gap=store?6.8:story?1.84:[1.48,1.79,1.19,1.56,1.31][style];
  const recess=story||store?0:[.22,.56,.07,.31,.11][style];
  for(const k of [-1,1]){
   const span=w/2-k*gate-gap/2;
   wall(gate+k*(span+gap)/2,-.16,span,h,col);
   if(!store&&recess>.16)box(gate+k*(gap/2+.085),1.17,-recess/2,.17,2.34,recess,'#aba8a4',brick);
  }
  const depth=story?7.68:store?4.9:4+rand()*1.56;
  const rise=story?3.11:store?3.28:[2.73,3.56,3.37,3.12,2.77][style]+rand()*.24;
  const setback=store?2.53:[2.39,1.24,.21,.23,1.76][style];
  // Reserve the cross street's facade. Its doors, unlike the masonry, are recessed.
  // Split the parcel, not the painted front: the east-west wing owns the corner.
  const lo=vertical?18.5:28.1,hi=vertical?13:23.9;
  const end=a===lo?1:b===hi?-1:0;
  const cut=end?(vertical?7.68:1.04):0;
  const center=end*cut*.5*(vertical?-side:side);
  const back=story?0:Math.max(setback,recess+.25);
  if(!story)box(center,rise/2,-depth/2-back,w-cut-.014,rise,depth,'#aaa9a6',brick);
  tiles(center,rise+.055,story?-3.75:-(depth/2+back),w-cut-.04,depth+.69);
  if(story){
   room(type);
   for(const k of [-1,1])box(k*(w/4+1.62),1.53,-3.68,w/2-3.2,3.06,6.88,col,brick);
  }else if(store)shop(type,gap);
  else{
   const paint=['#973e2c','#792e21','#426051','#542b22','#51616b'][style];
   const modern=style===2||style===4;
   box(gate,1.206,-.149-recess,gap,2.412,.173,paint,modern?base:wood);
   for(let j=0;j<10;j++)box(gate+gap*((j+.5)/10-.5),1.24,-.044-recess,gap/10-.007,2.19,.055,paint,modern?base:wood);
   for(const k of [-1,1]){
    const x=gate+k*gap*.25;
    for(const y of [.25,1.53,2.15])box(x,y,.001-recess,gap*.46,.057,.056,paint);
    if(modern){
     box(x,1.865,.021-recess,gap*.37,.375,.032,'#344146');
     for(let j=-1;j<=1;j++)box(x+j*.114,1.865,.046-recess,.018,.38,.022,metal);
     box(gate+k*.07,1.08,.046-recess,.028,.23,.046,'#887458');
    }else{
     hoop(gate+k*.111,1.152,.074-recess,.07,'#b39555');oval(gate+k*.111,1.226,.049-recess,.044,.045,.052,'#89734e');
     for(const y of [.29,2.11])for(let j=-1;j<=1;j++)oval(x+j*.191,y,.041-recess,.021,.022,.016,'#9a7953');
    }
   }
   if(i%4===2||i===3)label(gate-.35,1.44,.041-recess,.31,.31,'福','#a22b1a','#f2c875');
   box(gate,.076,.139-recess/2,gap+.52,.152,.51+recess,rim);solid(gate,.136,gap+.55,.51);
   box(gate,(2.27+h)/2,-.171,gap,h-2.27,.206,'#aeafaa',brick);
  }
  if(!store){
   for(const k of [-1,1]){
    const x=gate+k*(gap/2+.09);
    box(x,1.255,.025,.188,2.51,.22,style===1?'#bfbbbb':timber,style===1?brick:wood);
    box(gate+k*(gap/2+.198),.243,.134,.263,.486,.362,rim);
    if(!story&&style<2){
     box(gate+k*.359,2.45,.23,.074,.089,.235,'#643528');
     rod([x,.42,.181],[x,2.54,.181],.088,'#722c1e');
     box(x,.21,.21,.32,.42,.45,'#878582');
     if(style===1){
      rod([x-.124,.592,.255],[x+.124,.592,.255],.186,rim);
      box(x,2.53,.162,.48,.113,.68,timber);
      box(x,2.67,.196,.61,.153,.79,'#4f3727');
     }
    }
   }
   box(gate,2.406,.05,gap+.55,.194,.36,timber);
   if(story||style===0||style===1){
    const y=style===1&&!story?2.84:2.64;
    box(gate,(2.45+y)/2,.02,gap+.52,y-2.45,.29,'#704734',wood);
    tiles(gate,y,.037,gap+1.12,style===1?1.94:1.47);
    for(let j=-6;j<=6;j++)box(gate+j*.179,y-.072,.41,.084,.085,.61,'#543426',base,.18);
   }else{
    box(gate,2.56,.18,gap+.61,.092,.77,style===4?'#3d5956':roof,base,.13);
    for(const k of [-1,1])rod([gate+k*gap*.48,2.21,.061],[gate+k*gap*.48,2.51,.484],.017,metal);
   }
   label(gate+gap/2+.49,1.89,.044,.356,.161,''+number);
  }
  if(!store){
   const dir=gate>0?-1:1,span=w/2+Math.abs(gate)-gap/2;
   const along=d=>gate+dir*(gap/2+d),free=along(2.17),far=along(span-1.74);
   if(!story){
    if(style>=2){
     windowBay(free,.016,style===3?2.29:1.68,i%3===1,style);
     if(span>6.5)windowBay(far,.016,1.72,i%4===2,style);
    }
    if(style===0||style===4)creeper(free,0,h,2.36);
    if(style===1||style===3)utility(gate-dir*(gap/2+1.04),.084);
    if(style===1||style===2&&span>7.52)condenser(along(span-3.65),.19);
    if(style===0&&i!==3)laundry(far,.54);
    if(i%3===0)box(Math.max(center-(w-cut)/2+.55,Math.min(center+(w-cut)/2-.55,free)),rise+.91,-back-2.15,.36,1.54,.44,'#79695c',brick);
    if(i%3!==1){
     const x=along(span-.39);
     rod([x,.178,.079],[x,h+.04,.079],.056,'#625f59');
     rod([x,.178,.079],[x,.099,.225],.056,'#625f59');
     for(const y of [.38,1.68,2.19])box(x,y,.074,.159,.032,.145,metal);
    }
   }
   if(story){garden(-2.56,.416);windowBay(2.77,.02,1.74,true,0)}
   else if(i===3){pot(.16,.425,.59)}
   else if(i===4){garden(free,.42)}
   else if(i===13){streetSeat(free,.42,.254,true)}
   else{
    if(i%5===0)streetSeat(free,.39,style>=2 ? (style===3 ? .164 : .254) : 0,style>=2);
    if(i%5===1)boxes(i===26?far:free,.46);
    if(i%5===2)bike(free,.49);
    if(i%5===3)garden(free,.42);
    if(i%5===4)scooter(free,.54);
    if(i%4===0&&span>6.87)pot(i===24?far+.86:far,.41,.67);
   }
  }
 }

 // Four continuous walking corridors meet at one level. The main gate
 // stays on the north side of the street and opens toward a neighbour.
 at(0,0);

 // The central crown drains towards the kerbs. Ease out the relief at thresholds,
 // grates and junctions so adjacent meshes share their boundary vertices.
 const clamp01=x=>Math.max(0,Math.min(1,x));
 const smooth=x=>{x=clamp01(x);return x*x*(3-2*x)};
 function roadY(x,z){
  const across=z>=13&&z<=18.5,along=across?x:z,d=Math.abs(across?z-Z:x-X);
  const edge=(across?2.39:1.79)-d;
  if(edge<0||along<(across?-49:-39.5)||along>(across?101:71))return .019;
  const grate=across?Math.hypot(x+46-Math.round((x+46)/22.26)*22.26,z-Z-.58):3;
  const join=across?1:smooth((Math.abs(z-Z)-2.75)*1.8);
  const dip=.016*Math.pow(Math.abs(Math.sin(.84*x+.53*z)*Math.cos(z*2.46-x*.73)),8);
  return .019+join*smooth(edge*1.8)*smooth((grate-.34)*3)*(
   .011*(1-d*.54)+.005*Math.sin(x*3.24-z*1.73)+.0035*Math.cos(x*5.3+z*5.74)+.002*Math.sin(x*11+z*7)-dip);
 }
 function streetFloor(x,z){
  if(x>=-49&&x<=101&&z>=13&&z<=18.5){
   if(Math.abs(z-Z)>2.38&&Math.abs(x-X)>2.5)return .045;
   return roadY(x,z);
  }
  if(Math.abs(x-X)<=2.1&&z>=-39.5&&z<=71)return Math.abs(x-X)>1.80?.045:roadY(x,z);
 }
 function pavement(id){
  const t=texture(1024,1024,(g,w,h)=>{
   g.drawImage(ground.map.image,0,0);
   for(let i=0;i<1600;i++){
    const x=noise()*w,y=noise()*h;
    g.fillStyle=i%3?'#30291d09':'#d7c3a609';g.beginPath();g.arc(x,y,noise()*37,0,pi*2);g.fill();
   }
   function trace(x,y,angle,n,size){
    const pts=[[x,y]];let turn=angle;
    for(let k=0;k<n;k++){
     turn=.74*turn+.26*angle+(noise()-.5)*1.36;
     const step=3+noise()*9;
     x+=Math.cos(turn)*step;y+=Math.sin(turn)*step;
     if(x<10||y<10||x>w-10||y>h-10)break;
     pts.push([x,y]);
     if(size>1.5&&noise()<.088)trace(x,y,turn+(noise()<.5?-1:1),Math.floor(6+noise()*18),size*.46);
    }
    for(const [width,col]of [[size*3,'#382b2138'],[size,'#272421d6'],[size*.42,'#c5b2988c']]){
     g.beginPath();g.strokeStyle=col;g.lineWidth=width;
     for(const [u,v]of pts)g.lineTo(u+(width<size?size*.8:0),v);
     g.stroke();
    }
   }

   // Worn patches follow cracks, with lapped edges and loose aggregate.
   if([0,1,5,6].includes(id)){
    const cx=[421,548,0,0,0,323,682][id],cy=[692,265,0,0,0,543,371][id];
    const orientation=[-.47,.32,0,0,0,1.07,-.93][id],cs=Math.cos(orientation),sn=Math.sin(orientation);
    const phase=noise()*pi*2,rx=id===1?197:119+noise()*74,ry=55+noise()*50;
    const rim=[];
    for(let j=0;j<212;j++){
     const a=j*pi/106;
     const rad=1+.145*Math.sin(3*a+phase)+.082*Math.cos(5*a+phase*2)+.074*Math.sin(11*a)+.05*Math.cos(19*a)+.09*(noise()-.5);
     const u=rx*rad*Math.cos(a),v=ry*rad*Math.sin(a)+13*Math.sin(u*.022);
     rim.push([cx+cs*u-sn*v,cy+sn*u+cs*v]);
    }
    g.beginPath();for(const p of rim)g.lineTo(...p);g.closePath();
    g.fillStyle=id===0?'#c1b39c35':'#231f2051';g.fill();
    g.lineWidth=9;g.strokeStyle='#322b2326';g.stroke();
    g.lineWidth=2.8;g.strokeStyle='#29231d81';g.stroke();
    for(let j=0;j<rim.length;j++){
     const [x,y]=rim[j];
     for(let k=0;k<11;k++){
      const r=noise()*noise()*24;
      g.fillStyle=k%3?'#211d1942':'#e5c6a54a';g.fillRect(x+(noise()-.5)*r,y+(noise()-.5)*r,1+noise()*4,1+noise()*3);
     }
     if(j===0||j===96||j===157)trace(x,y,Math.atan2(y-cy,x-cx),9+noise()*22,1.3+noise()*1.25);
    }
   }
   for(let i=0;i<3;i++)trace(50+noise()*880,40+noise()*890,noise()*pi*2,28+noise()*55,1.08+noise()*1.64);
   for(let i=0;i<65000;i++){
    g.fillStyle=i%3?'#30262245':'#e0cfb952';g.fillRect(noise()*w,noise()*h,.4+noise()*2,.5+noise()*2.1);
   }
   for(let j=0;j<2;j++)for(let i=0;i<7200;i++){
    const u=noise()*w,v=(j?h-1:0)+(j?-1:1)*noise()**2*143;
    g.fillStyle=i%4?'#38291a39':'#c59d674c';g.fillRect(u,v,noise()*4,noise()*3);
   }
  });
  return new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.019,roughness:.94,color:'#d5d1c7'});
 }
 const paving=Array.from({length:7},(_,i)=>pavement(i));
 function slab(u,v,len,width,across,index){
  const geom=new T.PlaneGeometry(len,width,48,40),p=geom.attributes.position;
  for(let j=0;j<p.count;j++){
   const x=across?u+p.getX(j):v+p.getY(j),z=across?v-p.getY(j):u+p.getX(j);
   p.setXYZ(j,x,roadY(x,z),z);
  }
  const tex=geom.attributes.uv;
  for(let i=0;i<tex.count;i++){
   if(Math.floor(u/10)%2===0)tex.setX(i,1-tex.getX(i));
   if(Math.floor(u/15)%2!==0)tex.setY(i,1-tex.getY(i));
  }
  geom.computeVertexNormals();
  const panel=new T.Mesh(geom,paving[index]);panel.receiveShadow=true;world.add(panel);
 }
 for(let i=0;i<30;i++)slab(-46.5+i*5,Z,5,5.5,true,[0,3,2,5,4,3,6,2,4,3,1,2,4,0,3,5,3,4,6,2,0,3,4,2,1,3,2,4,3,5][i]);
 for(let k=0;k<2;k++)for(let i=0;i<10;i++)slab((k?18.5:-39.5)+2.625+i*5.25,X,5.25,4.2,false,(3*i+k)%7);
 for(const a of [-1,1]){
  for(let j=0;j<150;j++){
   const x=-48.5+j;
   if(Math.abs(x-X)<2.5)continue;
   box(x,.023,Z+a*2.56,.991,.044,.354,j%5?'#878581':'#94938d');
   if(j%12===3)for(let b=0;b<11;b++)box(x-.31+b*.059,.046,Z+a*2.55,.031,.005,.24,metal);
  }
  for(let j=0;j<110;j++){
   const z=-39+j;if(z>=13&&z<=18)continue;
   box(X+a*1.95,.023,z,.302,.044,.995,rim);
  }
 }
 // Courtyard and opposite doorway now share the lane's flared clay, grit and folded leaves.
 at(0,0);
 for(const [index,{x,z,s}] of props.pots.entries()){
  const random=window.courtyardClay.random(462+index),y=z>13?streetFloor(x,z):.019;
  const r=.26*s,h=.407*s;
  planter(x,y,z,r,h,['#b86843','#92603d','#aa6043','#87523c'][index],random);
  contact(x,z,r*3.1,r*2.82,y+.004);
  flower=new T.Group();flower.name='windblown-chrysanthemum';
  flower.position.set(x,y+.855*h,z);world.add(flower);flowers.push(flower);
  for(let j=0;j<8;j++){
   const a=j*2.4+index,v=(.075+.151*random())*s;
   const start=V(x,y+.855*h,z),elbow=V(x+v*.67*Math.sin(a),y+s*(.52+random()*.087),z+v*.67*Math.cos(a));
   const end=V(x+v*Math.sin(a),y+s*(.68+.34*random()),z+v*Math.cos(a));
   rod(start.toArray(),elbow.toArray(),.005*s,'#606035');
   rod(elbow.toArray(),end.toArray(),.004*s,'#716e34');
   for(let k=0;k<5;k++){
    const p=k<2?start.clone().lerp(elbow,.33+k*.41):elbow.clone().lerp(end,(k-2)*.315);
    sprout(p.x,p.y,p.z,a+k*2.41,.081*s,['#515929','#73773d','#64682e'][k%3]);
   }
   bloom(end.x,end.y,end.z,.063*s,j%3?'#e2a52f':'#f5c859');
  }
  flower=null;
 }
 flower=null;
 const run=(points,side,vertical,special={})=>{
  for(let i=0;i<points.length-1;i++)frontage(points[i],points[i+1],side,vertical,special[i]);
 };
 run([-49,-36,-24,-12],1,false);
 run([12,23.9],1,false);
 run([28.1,40,52,64,78,89,101],1,false);
 run([-49,-36,-27,-16.76],-1,false,{2:'小卖部'});
 run([28.1,40,53,66,79,90,101],-1,false,{2:'街坊'});
 run([-39.5,-26,-13,0,13],1,true,{2:'故居'});
 run([-39.5,-27,-14,0,13],-1,true);
 run([18.5,31,44,58,71],1,true);
 run([18.5,31,45,58,71],-1,true,{1:'理发店'});
 at(0,0);
 wall(22.57,18.71,2.66,2.96);
 solid(1.24,18.11,4.1,1.41);solid(-2.15,18,.96,.5);
 label(1.953,1.89,13.169,.485,.198,'1');
 label(3.6,1.92,18.45,.46,.18,'2','#234f6d',white,pi);
 at(0,0);windowBay(-7.64,13.116,1.78,false);utility(5.05,13.21);pot(2.16,13.564,.75);pot(2.67,13.51,.51);
 streetSeat(-3.28,13.46,13.125);scooter(8.78,13.65);
 
 at(0,18.49,pi);
 laundry(-8.36,.571);garden(-5.56,.47);pot(-10.43,.53,.85);
 windowBay(-12.77,.017,2.02,true,0);condenser(-14.72,.2);bike(-12.62,.58);
 creeper(-16.59,0,3.08,3.06);
 at(0,13.12);condenser(6.53,.2);windowBay(10.39,.017,1.66,false,1);
 at(0,0);
 for(const [x,z,size] of [[8.21,10.24,1.17],[16.83,21.7,1.23],[38,10.74,1.26],[49,20.1,1.09],[-18,10.91,1.15],[21.87,6.73,1.16],[30.5,-17,1.25],[21.4,35.1,1.19],[29.92,48,1.26],[82,11.16,1.15],[66,21.66,1.15]])tree(x,z,size);

 at(0,0);
 // Roof ends and brick returns close each corner where two facades meet.
 for(const k of [-1,1])for(const v of [-1,1]){
  const x=X+k*3.192,z=Z+v*3.84;
  
   const h=k>0?(v>0?2.49:3.26):(v<0?2.38:2.94);
   box(x,h/2,z,2.13,h,2.10,k*v>0?'#a4a6a3':'#c1bdb5',brick);
   if(k*v<0)tiles(x,h+.016,z,2.39,2.35);
   else{
    box(x,h,z,2.345,.11,2.33,'#75746f');box(x,h+.096,z,2.44,.094,2.42,roof);
    for(let n=-5;n<=5;n++)rod([x+n*.21,h+.16,z-1.21],[x+n*.21,h+.16,z+1.21],.051,roof);
   }

 }
 at(0,0);

 at(23.86,11.89,pi/2);creeper(0,0,2.46,1.64);
 
 at(0,0);
 const oldTree=[29.12,13.72];
 tree(...oldTree,1.08);tree(-12.91,13.86,.77);tree(69.54,17.75,.73);
 const posts=[-44,-23,3.21,18.94,41,67,88,100];for(let i=0;i<posts.length-1;i++)pole(posts[i],13.55,posts[i+1]-posts[i]);rod([100,0,13.55],[100,6.6,13.55],.11,rim);solid(100,13.55,.25,.25);
 at(27.59,-37,pi*-.5);for(let i=0;i<5;i++)pole(i*21,0,21);rod([105,0,0],[105,6.64,0],.11,rim);solid(105,0,.22,.22);
 at(0,0);
 for(const [x,z]of [[-6.36,13.573],[22.05,17.78]])bike(x,z);
 // Street corner furniture and enamel signs.
 rod([23.22,0,17.65],[23.22,3.37,17.65],.049,metal);solid(23.22,17.65,.159,.159);
 for(const a of [0,pi]){
  label(23.22,3.04,17.65+.062*Math.cos(a),1.49,.36,a?'东　灯影胡同　西':'西　灯影胡同　东','#245271',white,a);
  label(23.22+.063*Math.cos(a),2.6,17.65,1.32,.34,a?'北　槐荫巷　南':'南　槐荫巷　北','#39644e',white,a+pi/2);
 }
 for(const x of [30.75,32.1])for(const z of [13.53,13.87])box(x,.207,z,.081,.414,.081,metal);
 for(let j=0;j<5;j++)box(31.425,.438,13.49+.102*j,1.72,.065,.089,'#9e643b',wood);
 solid(31.425,13.69,1.79,.57);
 for(const x of [19.49,21.89])box(x,1.101,13.38,.064,2.21,.12,'#37554a');
 box(20.69,1.53,13.39,2.56,1.26,.14,'#28473e');
 label(20.69,1.942,13.464,2.21,.24,'胡 同 公 告 栏','#28473e');
 for(let j=0;j<3;j++){
  label(19.884+j*.81,1.385,13.473,.714,.595,['停水通知','周末义诊','今晚看戏'][j],j===2?'#9b402d':'#e6d6b7',j===2?'#f9db91':'#474239');
 }
 solid(20.69,13.39,2.55,.14);
 for(let i=0;i<20;i++){
  if(i%3!==0)continue;const x=-46+i*7.42;
  place(tube,base,pt(x,.019,Z+.58),.303,.006,.303,'#393b3a');
  for(let j=-3;j<=3;j++)box(x+.057*j,.023,Z+.58,.014,.003,.42,'#585857');
 }

 // Keep the thicker windrows near drains, with a few isolated leaves in the wheel tracks.
 const skitters=[],dried=['#94512c','#b26625','#dd992d','#d9a844','#866331','#c27e29','#8d4823','#ae902d'];
 function settle(x,z){return (streetFloor(x,z)??.019)+.003}
 for(let i=0;i<5900;i++){
  const across=rand()>.35;
  const x=across?rand()*148-48:X+(rand()>.5?1:-1)*(1.73-rand()**2*1.69);
  const z=across?Z+(rand()>.5?1:-1)*(2.31-2.27*rand()**3):rand()*108-38;
  const a=rand()*6.28,r=.036+rand()*.052;
  const col=dried[Math.floor(rand()*dried.length)];
  if(i%7===0&&Math.abs(across?z-Z:x-X)<(across?2:1.52)){
   skitters.push({x,z,r,a,across,col,phase:noise()*12});continue;
  }
  place(dryShape,dryMat,pt(x,settle(x,z),z),r,r*.49,r*.34,col,quaternion.setFromEuler(new T.Euler(-pi/2,0,a)));
 }
 for(let i=0;i<90;i++){
  const x=noise()*147-47,z=Z+(noise()>.5?1:-1)*(2.15-noise()*.15);
  for(let j=0;j<14;j++){
   const u=x+noise()*.72,v=z+noise()*.21,r=.042+.04*noise();
   place(dryShape,dryMat,pt(u,settle(u,v)+j*.00071,v),r,r*.55,r*.42,dried[j%8],quaternion.setFromEuler(new T.Euler(-pi/2,0,noise()*6.28)));
  }
 }
 function leafBatch(n){
  const o=new T.InstancedMesh(dryShape,dryMat,Math.max(1,n));
  o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.frustumCulled=false;
  o.receiveShadow=true;o.castShadow=true;world.add(o);return o;
 }
 const loose=leafBatch(skitters.length);
 skitters.forEach((p,i)=>loose.setColorAt(i,new T.Color(p.col)));
 const drops=Array.from({length:36},(_,i)=>({start:-100,wait:i*.38}));
 const rain=leafBatch(drops.length);
 drops.forEach((_,i)=>rain.setColorAt(i,new T.Color(palette[i%6])));
 let startTime;
 function flutter(t){
  if(startTime===undefined)startTime=t;
  t-=startTime;
  const breeze=.71+.29*Math.sin(wind.value*.83);
  let n=0;
  for(const p of skitters){
   const {x,z,r,a,across,phase}=p;
   const elapsed=(t+phase)%12;
   const beat=clamp01((elapsed-1)/2.25),roll=clamp01((elapsed-7)/1.8);
   const progress=smooth(beat)-smooth(roll);
   const amp=Math.max(Math.sin(beat*pi),Math.sin(roll*pi));
   const lift=amp*Math.abs(Math.sin(t*7+phase))*breeze;
   const step=progress*(.32+.45*Math.sin(phase)**2),side=.132*amp*Math.sin(phase+t*2);
   const u=x+(across?step:side),v=z+(across?side:step);
   scratch.position.set(u,settle(u,v)+lift*.102,v);
   scratch.scale.set(r,r*.48,r*.32);scratch.rotation.set(-pi/2+lift*1.43,0,a+progress*3.2);
   scratch.updateMatrix();loose.setMatrixAt(n++,scratch.matrix);
  }
  loose.count=n;loose.instanceMatrix.needsUpdate=true;
  n=0;
  for(const p of drops){
   if(t>=p.wait&&crowns.length){
    const source=crowns[Math.floor(noise()*crowns.length)];
    p.x=source.x;p.z=source.z;p.y=source.y;p.phase=noise()*6.28;p.start=t;
    p.duration=source.y/(1.06+noise()*.57);p.wait=t+p.duration+9+noise()*14;
    p.along=Math.abs(p.z-Z)<2.02;
   }
   if(p.start<0)continue;
   const age=Math.min(t-p.start,p.duration),f=clamp01(age/p.duration),q=age*3.4+p.phase;
   const drift=f*(.89+.27*Math.sin(q)+.13*Math.sin(q*1.93)),side=.24*Math.sin(q*.87)*f;
   const x=p.x+(p.along?drift:side),z=p.z+(p.along?side:drift),air=1-smooth((f-.91)/.09);
   const y=settle(x,z);
   scratch.position.set(x,y+(p.y-y)*(1-f)+air*.076*Math.sin(q*1.76)*f,z);
   const r=.079*smooth((p.wait-t)*.56);
   scratch.scale.set(r,r*.52,r*.45);scratch.rotation.set(-pi/2+air*Math.sin(q)*1.28,air*Math.cos(q*.7),p.phase+Math.min(age,p.duration)*3.1);
   scratch.updateMatrix();rain.setMatrixAt(n++,scratch.matrix);
  }
  rain.count=n;rain.instanceMatrix.needsUpdate=true;
 }
 // Enclosed sight lines at the four limits. Side roads continue visually.
 for(const [x,z,a,w,k]of [[-49,Z,pi/2,5.5,0],[101,Z,-pi/2,5.5,1],[X,-39.5,0,4.2,2],[X,71,pi,4.2,3]]){
  at(x,z,a);
  box(0,-.055,-4,29,.14,8,rim,ground);wall(0,-7.3,29,2.93);tiles(0,3.2,-9.1,30,4.54);
  if(k===2){wall(0,.02,w,2.7);continue}
  for(let j=-1;j<=1;j++){
   const u=j*w/3;box(u,.43,.07,w/3-.06,.83,.16,k===0?'#436356':'#b6aa91');
   for(let l=0;l<4;l++)box(u-.49+l*.33,.484,.167,.152,.62,.03,k===0?'#e8cf95':'#a34a2e',base,0,-.35);
   for(const dx of [-.49,.49])box(u+dx,.059,.08,.114,.114,.47,metal);
  }
  label(0,.68,.21,1.41,.29,k===0?'道路施工':'前方封闭','#723928');
  for(const v of [-1,1])wall(v*5,-.28,5.7,2.87);
 }
 at(0,0);
 leaf.onBeforeCompile=sh=>{
  sh.uniforms.clockWind=wind;
  sh.vertexShader='uniform float clockWind;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   if(instanceMatrix[3].y>2.)transformed.y+=.32*sin(clockWind*2.+instanceMatrix[3].x*1.7+position.x);`);
 };
 for(const {geo,m,chunk,ix,iz,flower,rows}of batches.values()){
  let group=chunkMap.get(chunk);
  if(!group){group=new T.Group();group.userData.centre=V(ix*18+9,0,iz*18+9);chunkMap.set(chunk,group);world.add(group)}
  const o=new T.InstancedMesh(geo,m,rows.length);
  rows.forEach(([matrix,color],i)=>{o.setMatrixAt(i,matrix);o.setColorAt(i,color)});
  if(m===crownMat){o.customDepthMaterial=canopyDepth;leafGroups.push(o)}
  o.castShadow=m!==shade&&m!==dryMat&&m!==ground&&m!==lamp;o.receiveShadow=true;
  if(o.computeBoundingSphere){o.computeBoundingSphere();o.frustumCulled=true;}(flower||group).add(o);
 }
 batches.clear();
 const sky=scene.getObjectByName('evening-sky');scene.add(sun.target);
 const lightFill=new T.HemisphereLight('#d5e4ff','#e9b68b',0);scene.add(lightFill);
 const inZone=(x,z)=>zones.find(q=>inside(q,x,z));
 function blocked(x,z,u,v){
  const dx=u-x,dz=v-z;
  for(const r of blocks){
   const w=r.w*.5+.012,h=r.d*.5+.012;
   if(Math.min(x,u)>r.x+w||Math.max(x,u)<r.x-w||Math.min(z,v)>r.z+h||Math.max(z,v)<r.z-h)continue;
   if(!dx||!dz)return true;
   const a=(r.x-w-x)/dx,b=(r.x+w-x)/dx,c=(r.z-h-z)/dz,e=(r.z+h-z)/dz;
   if(Math.max(0,Math.min(a,b),Math.min(c,e))<=Math.min(1,Math.max(a,b),Math.max(c,e)))return true;
  }
  return false;
 }
 function stand(x,z){
  const along=x>=-48.56&&x<=100.56&&z>=13.34&&z<=18.16;
  const cross=x>=24.27&&x<=27.73&&z>=-39.14&&z<=70.55;
  const entry=Math.abs(x)<.86&&z>=12.38&&z<=13.37;
  return !!(along||cross||entry||inZone(x,z))&&!blocks.some(q=>inside(q,x,z));
 }
 let lastShadow=-Infinity,shadowX,shadowZ;
 function tick(t){
  const {x,z}=camera.position;
  for(const o of brooms){
   const d=o.position.distanceToSquared(camera.position);
   o.visible=d<88*88;o.castShadow=d<12*12;
  }
  wind.value=t*.001;
  for(const [i,pot] of flowers.entries()){
   const u=wind.value-pot.position.x*.13;
   const gust=.5+.5*Math.sin(1.43*u+.68*Math.sin(.87*u));
   pot.rotation.z=-(.042+.12*gust)*(.4+.66*Math.sin(3.53*u)+.28*Math.sin(6.7*u+i));
   pot.rotation.x=.053*Math.cos(4.7*u+i)*(.46+.54*gust);
  }
  // Keep the full leaf silhouettes overhead, simplify distant crowns.

  for(const o of leafGroups){
   const d=o.boundingSphere.center.distanceTo(camera.position);
   o.geometry=d<10?crownShape:d<29?middle:distant;
   o.castShadow=d<22;
  }
  for(const tree of treeParts){
   const d=(tree.x-x)**2+(tree.z-z)**2;
   tree.branches.geometry=d<30**2?tree.geom:tree.simple;
   tree.branches.castShadow=d<38**2;
  }
  const street=T.MathUtils.smoothstep(Math.max(z-11,Math.abs(x)-12),0,3);
  lightFill.intensity=.79*street;
  sun.intensity=1.65+1.32*street;
  sun.shadow.normalBias=.013*street;
  waveLaundry(wind.value);flutter(wind.value);

  if(sky)sky.position.copy(camera.position);
  const sx=Math.round(x/3)*3,sz=Math.round(z/3)*3;
  // Full rate in the lane, 30 Hz indoors plus immediate shadow-camera shifts.
  if(sun.shadow){
   sun.shadow.autoUpdate=street>.5;
   if(sx!==shadowX||sz!==shadowZ||t-lastShadow>=1000/30){
    sun.shadow.needsUpdate=true;
    shadowX=sx;shadowZ=sz;lastShadow=t;
   }
  }
  sun.target.position.set(sx,0,sz);sun.position.set(sx-12,14,sz-52);
  for(const g of chunkMap.values()){
   const p=g.userData.centre;g.visible=Math.hypot(x-p.x,z-p.z)<242;
  }
  for(const o of items)o.visible=o.position.distanceTo(camera.position)<156;
 }
 function area(x,z){
  const k=inZone(x,z)?.kind;
  return k==='故居'?'老艺人故居':k==='街坊'?'老街坊家':Math.abs(x-X)<2.5?(Math.abs(z-Z)<3?'老槐树路口':z<Z?'槐荫巷 · 北段':'槐荫巷 · 南段'):x<X?'灯影胡同 · 西段':'灯影胡同 · 东段';
 }
 function map(){
  const {x,z}=camera.position;
  const px=30+(x+49)*3.5,pz=19+(z+39.5)*2.55;
  return `<svg viewBox="0 0 585 326" style="display:block;width:100%;max-height:43vh;background:#dbc497" role="img" aria-label="灯影胡同街区示意图">
   <path d="M30 160H555M292 19V300" fill="none" stroke="#86613f" stroke-width="22"/>
   <path d="M30 160H555M292 19V300" fill="none" stroke="#f8e9be" stroke-width="17"/>
   <g fill="#624021" font-family="serif" font-size="14">
    <text x="22" y="29">北 ↑</text><text x="310" y="50">槐荫巷</text><text x="34" y="142">灯影胡同</text>
    <text x="191" y="111" text-anchor="middle">戏班小院</text>
    <text x="269" y="92" text-anchor="end">老艺人故居</text>
    <text x="410" y="191" text-anchor="middle">老街坊家</text>
    <text x="76" y="191">小卖部</text><text x="315" y="223">理发店</text>
    <text x="317" y="139">老槐树</text>
   </g>
   <path stroke="#724424" stroke-width="2" d="M202 119V150M268 100H283M410 169V177M124 169V177M302 217H311"/>
   <circle cx="304" cy="152" r="7" fill="#657143"/>
   <g transform="translate(${px},${pz}) rotate(${-camera.rotation.y*180/pi})"><circle r="7" fill="#a63721" stroke="#fff3cf" stroke-width="2"/><path d="M0 -17L-5 -9H5Z" fill="#a63721"/></g>
   </svg><p class="muted">红点是你所在的位置，三角指向面朝的方向。街区为虚构场景。沿胡同步行，普通住户不开放参观。</p>`;
 }
 return {blocked,stand,tick,area,map,homes,panels,streetFloor};
};










