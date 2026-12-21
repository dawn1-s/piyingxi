'use strict';
window.courtyardLighting=function(scene,camera){
 const T=THREE, V=(...a)=>new T.Vector3(...a),tau=Math.PI*2,halos=[],gateShadows=[],flickers=[];
 const brass=new T.MeshStandardMaterial({color:'#c59457',metalness:.63,roughness:.29});
 const dark=new T.MeshStandardMaterial({color:'#432318',metalness:.28,roughness:.41});
 const red=new T.MeshStandardMaterial({color:'#9e2316',roughness:.76});
 const glass=new T.MeshStandardMaterial({color:'#fff1db',emissive:'#ffbe62',emissiveIntensity:3.7});
 const glowData=new Uint8Array(128*128*4);
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){
  const r=Math.hypot(x-63.5,y-63.5)/64;
  glowData.set([255,255,255,255*Math.max(0,1-r)**2*(.57+.43*Math.exp(-r*7))],(y*128+x)*4);
 }
 const glow=new T.DataTexture(glowData,128,128,T.RGBAFormat);glow.needsUpdate=true;glow.magFilter=T.LinearFilter;
 function halo(source,size,radius,color,opacity){
  const m=new T.SpriteMaterial({map:glow,color,transparent:true,opacity,depthTest:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});
  const sprite=new T.Sprite(m);sprite.name='lamp-bloom';sprite.scale.set(size,size,1);scene.add(sprite);
  halos.push({source,sprite,radius,opacity});return sprite;
 }
 function mesh(g,m,x,y,z,parent,cast=true){
  const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=cast;parent.add(o);return o;
 }
 function fixture(x,y,z,name){
  const group=new T.Group();group.name=name;group.position.set(x,y,z);scene.add(group);
  const post=(a,b,h,v,m,cast=true)=>mesh(new T.CylinderGeometry(a,b,h,32),m,0,v,0,group,cast);
  const rim=(r,w,v,m)=>{const o=mesh(new T.TorusGeometry(r,w,8,40),m,0,v,0,group,false);o.rotation.x=Math.PI/2;return o;};
  return {group,post,rim};
 }
 function shadow(l,far,res=512){
  l.castShadow=true;l.shadow.mapSize.set(res,res);l.shadow.autoUpdate=false;l.shadow.needsUpdate=true;
  Object.assign(l.shadow.camera,{near:.045,far});l.shadow.camera.updateProjectionMatrix();
  l.shadow.bias=-.00032;l.shadow.normalBias=.009;l.shadow.radius=2;
  return l;
 }
 function spot(p,aim,power,range,angle,color){
  const l=new T.SpotLight(color,power,range,angle,.74,2);l.position.copy(p);l.target.position.copy(aim);scene.add(l,l.target);return shadow(l,range);
 }
 function lantern(x,y,z){
  const {group,post,rim}=fixture(x,y,z,'silk-lantern');
  const profile=[],bands=32;
  for(let j=0;j<=bands;j++){
   const t=j/bands;
   profile.push(new T.Vector2(.119+.156*Math.pow(Math.sin(Math.PI*t),.64)+.0024*(j%2),-.247+.494*t));
  }
  const silk=new T.LatheGeometry(profile,64),colors=[],positions=silk.attributes.position;
  for(let i=0;i<positions.count;i++){
   const t=positions.getY(i)/.247,theta=Math.atan2(positions.getX(i),positions.getZ(i));
   const hot=Math.exp(-t*t*3.8)*(.86+.14*Math.cos(theta*16));
   colors.push(.92+.08*hot,.028+hot*.31,.006+hot*.036);
  }
  silk.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const shade=mesh(silk,new T.MeshBasicMaterial({vertexColors:true,map:window.CourtyardDetails.maps.cloth,toneMapped:false}),0,0,0,group,false);
  const thread=new T.MeshBasicMaterial({color:'#a93919'});
  for(let i=0;i<16;i++){
   const a=tau*i/16,curve=new T.CatmullRomCurve3(profile.map(p=>V(Math.sin(a)*(p.x+.002),p.y,Math.cos(a)*(p.x+.002))));
   mesh(new T.TubeGeometry(curve,32,.0026,4,false),thread,0,0,0,group,false);
  }
  for(const sign of [-1,1]){
   post(.134,.134,.05,.264*sign,dark,false);rim(.134,.006,.25*sign,brass);rim(.134,.005,.284*sign,brass);
   rim(.167,.003,.231*sign,thread);
  }
  post(.009,.009,z>0?.135:.56,z>0?.353:.566,dark,false);
  post(.038,.033,.068,-.319,brass,false);
  const fringe=new T.Group();fringe.position.y=-.343;fringe.name='silk-fringe';
  for(let i=0;i<12;i++){
   const a=tau*i/12;
   const tassel=post(.006,.011,.176+.013*Math.sin(i*3),-.43,red,false);
   fringe.add(tassel);tassel.position.y+=.343;
   tassel.position.x=Math.cos(a)*.024;tassel.position.z=Math.sin(a)*.024;
   tassel.rotation.z=Math.cos(a)*.071;tassel.rotation.x=-Math.sin(a)*.071;
  }
  // Retain a fixed suspension point and a separate joint below the lower brass collar.
  const pivot=z>0?.4205:.846;
  window.batchCourtyardStatic(group);window.batchCourtyardStatic(fringe);
  group.userData.dynamic=true;group.add(fringe);
  flickers.push(t=>{
   const u=t-x*.13,wind=.5+.5*Math.sin(1.43*u+.68*Math.sin(.87*u));
   const angle=(z>0?.108:.04)*(.44+.56*wind)*Math.sin(3.53*u-.63);
   group.rotation.set(.034*Math.sin(2.4*u),0,angle);
   group.position.set(0,-pivot,0).applyQuaternion(group.quaternion);
   group.position.x+=x;group.position.y+=y+pivot;group.position.z+=z;
   fringe.rotation.z=.29*Math.sin(3.53*u-1.51)*(.46+.54*wind);
   fringe.rotation.x=.119*Math.sin(4.2*u+.32);
  });
  const point=new T.PointLight('#ff8839',z>0?.58:1.5,z>0?2.15:2.68,2);group.add(point);
  const p=V(x,y,z),aim=z>0?V(x*.68,.8,12.36):V(x,.68,-11.12);
  const pool=spot(p,aim,z>0?6.3:6,4.25,1.21,'#ffae59');
  if(z>0)gateShadows.push(pool);
  halo(shade,1.88,.283,'#ff641c',.73);halo(shade,.78,.284,'#ffa43e',.39);
  flickers.push((t)=>{const f=1+.022*Math.sin(3*t+x)+.012*Math.sin(7*t-z);shade.material.color.setScalar(1.25*f);pool.intensity=(z>0?6.3:6)*f;});
 }
 function desk(x,y,z){
  const {group,post,rim}=fixture(x,y,z,'reading-lamp');
  post(.123,.14,.046,.023,dark);rim(.12,.006,.047,brass);post(.043,.09,.036,.064,brass);post(.017,.021,.586,.374,brass);
  const c=new T.CatmullRomCurve3([V(0,.64,0),V(-.023,.774,0),V(-.181,.81,0),V(-.23,.764,0)]);
  mesh(new T.TubeGeometry(c,18,.016,10,false),brass,0,0,0,group);
  const dome=fixture(x-.23,y+.622,z,'enamel-shade');
  dome.post(.044,.044,.07,.118,brass);
  const profile=[[.038,.103],[.087,.078],[.15,.022],[.2,-.04],[.205,-.057],[.198,-.061],[.192,-.048],[.147,.009],[.08,.063],[.038,.095]];
  const shape=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),48);
  const enamel=new T.MeshStandardMaterial({color:'#345149',roughness:.25,metalness:.25,side:T.DoubleSide});
  mesh(shape,enamel,0,0,0,dome.group);
  dome.rim(.201,.006,-.056,brass);
  const bulb=mesh(new T.SphereGeometry(.052,24,16),glass,0,-.044,0,dome.group,false);
  halo(bulb,.59,.052,'#ffb149',.76);
  const spill=new T.PointLight('#ffb568',.14,1.19,2);spill.position.set(x-.23,y+.559,z);scene.add(spill);
  spot(V(x-.23,y+.548,z),V(x-.34,y,z+.065),1.36,1.91,1.16,'#ffda98');
 }
 function candle(){
  const {group,post,rim}=fixture(10.124,.981,-3.762,'candle-holder');
  post(.095,.114,.026,.013,brass);post(.023,.071,.053,.052,dark);post(.017,.022,.078,.113,brass);
  post(.087,.031,.035,.169,brass);rim(.086,.006,.189,brass);
  const wax=new T.MeshStandardMaterial({color:'#e9b873',roughness:.64,emissive:'#6f300a',emissiveIntensity:.38});
  post(.038,.04,.198,.284,wax,false);rim(.033,.005,.383,wax);
  for(let i=0;i<6;i++){
   const drop=mesh(new T.SphereGeometry(.005,8,8),wax,.037*Math.sin(i*2),.37,.037*Math.cos(i*2),group);
   drop.castShadow=false;drop.scale.y=2+i%4;
  }
  post(.002,.003,.025,.396,dark,false);
  const flame=new T.Group();flame.position.y=.397;group.add(flame);
  const profile=[[0,0],[.012,.005],[.016,.017],[.013,.033],[.006,.05],[0,.073]];
  const g=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),20);
  const a=g.attributes.position,colors=[];
  for(let i=0;i<a.count;i++){
   const h=a.getY(i)/.073;a.setX(i,a.getX(i)+.012*h*h);colors.push(1,.94-.72*h,.68-.67*h);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  mesh(g,new T.MeshBasicMaterial({vertexColors:true,toneMapped:false,side:T.DoubleSide}),0,0,0,flame,false);
  const l=shadow(new T.PointLight('#ffac53',.86,2.24,2),2.24,256);l.shadow.camera.near=.115;l.shadow.camera.updateProjectionMatrix();l.shadow.normalBias=.003;l.position.y=.429;group.add(l);
  const aura=halo(l,.57,.018,'#ff8a23',.83);halo(l,.142,.019,'#ffc350',.95);
  flickers.push(t=>{
   const wave=.094*Math.sin(7*t)+.05*Math.sin(13.7*t)+.036*Math.cos(21*t);
   flame.scale.y=1+wave;flame.rotation.z=.104*Math.sin(4.5*t)+.055*Math.sin(t*14);
   l.intensity=.64+wave*.64; aura.scale.setScalar(.55+wave*.42);
  });
 }
 return {lantern,desk,candle,halo,finish};
 function finish(){
  const doors=scene.children.filter(o=>o.name.startsWith('gate-leaf-'));
  const v=V(),p=V(),view=V();let lastAngle=NaN;
  return function tick(now){
   const t=now*.001;
   for(const animate of flickers)animate(t);
   const angle=doors[0].rotation.y;
   if(angle!==lastAngle){for(const l of gateShadows)l.shadow.needsUpdate=true;lastAngle=angle;}
   camera.getWorldDirection(view);
   for(const h of halos){
    h.source.getWorldPosition(p);v.subVectors(camera.position,p);
    const d=v.length();h.sprite.position.copy(p).addScaledVector(v,(h.radius+.007)/Math.max(.01,-v.dot(view)));
    h.sprite.visible=-v.dot(view)>h.radius+.088;
    // Fade the stage glow with the practical lamp and stop it at the opaque cloth.
    if(h.source.name==='screen-bulb'){
     h.sprite.visible=h.sprite.visible&&camera.position.z< -7.04;
     h.opacity=.155+h.source.material.emissiveIntensity*.147;
    }
    h.sprite.material.opacity=h.opacity*Math.min(1,Math.max(0,(d-h.radius-.085)*2.4));
   }
  };
 }
};
