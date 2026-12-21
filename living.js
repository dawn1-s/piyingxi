'use strict';
window.buildLivingCourtyard=function({scene,box,cylinder,wood,red,stone,paper,colliders,stations,station}){
 const T=THREE,D=window.CourtyardDetails,maps=D.maps;
 const mat=(c,extra={})=>new T.MeshStandardMaterial({color:c,roughness:.88,...extra});
 const linen=mat('#b6aa89',{map:maps.cloth,side:T.DoubleSide}),blue=mat('#4a626a',{map:maps.cloth,side:T.DoubleSide}),cream=mat('#e0dbc7',{roughness:.22}),metal=mat('#676862',{metalness:.54,roughness:.33}),leather=mat('#865538'),terra=mat('#80513a'),dark=mat('#332a23');
 const placements=[];
 function supported(name,height,fn){const before=scene.children.length;fn();const objects=scene.children.slice(before);scene.updateMatrixWorld(true);const bounds=new T.Box3();objects.forEach(o=>{if(o.isObject3D)bounds.union(new T.Box3().setFromObject(o));});const shift=height-bounds.min.y;objects.forEach(o=>o.position.y+=shift);placements.push({name,bottom:bounds.min.y+shift,support:height});}
 const motions=[];
 function moving(o,kind){motions.push(window.CourtyardFabric.breeze(o,kind))}
 const dynamic=[];const domestic=window.CourtyardDomestic({scene,wood,metal,colliders});const rustle=window.buildAutumnTree(scene);
 function mesh(geo,m,x,y,z){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;}
 function tube(a,b,r,m){const v=new T.Vector3(...b).sub(new T.Vector3(...a)),o=mesh(new T.CylinderGeometry(r,r,v.length(),8),m,...new T.Vector3(...a).add(new T.Vector3(...b)).multiplyScalar(.5).toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;}
 function ring(x,y,z,r,m,axis='y'){const o=mesh(new T.TorusGeometry(r,.012,7,24),m,x,y,z);if(axis==='y')o.rotation.x=Math.PI/2;return o;}
 function lathe(x,y,z,points,m){return mesh(new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),24),m,x,y,z);}
 function solid(x,z,w,d){colliders.push({x,z,w,d});}
 function groupAt(x,z,angle,fn){const start=scene.children.length;fn();const g=new T.Group();scene.children.slice(start).forEach(o=>g.add(o));g.position.set(x,0,z);g.rotation.y=angle;scene.add(g);return g;}
 function textMap(title,lines){const c=document.createElement('canvas');c.width=512;c.height=512;const ctx=c.getContext('2d');ctx.fillStyle='#d6c6a5';ctx.fillRect(0,0,512,512);ctx.fillStyle='#514738';ctx.font='36px KaiTi,serif';ctx.fillText(title,34,60);ctx.strokeStyle='#98876b';for(let i=0;i<lines.length;i++){ctx.font='23px KaiTi,serif';ctx.fillText(lines[i],34,112+i*43);ctx.beginPath();ctx.moveTo(30,125+i*43);ctx.lineTo(475,125+i*43);ctx.stroke();}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;}
 function page(x,y,z,title,lines,w=.38,h=.48,rotation=0){const o=mesh(new T.PlaneGeometry(w,h),mat('#fff6df',{map:textMap(title,lines),side:T.DoubleSide}),x,y,z);o.rotation.set(-Math.PI/2,0,rotation);return o;}
 function book(x,y,z,open=false,title='影样册'){box(x+(open?.04:0),y+.008,z,open?.64:.34,.016,.44,leather);box(x+(open?.04:0),y+.032,z,open?.61:.31,.032,.41,linen);if(open){page(x-.11,y+.057,z,title,['戏班来客簿','周六下午','孩童十二人'],.29,.4,-.03);page(x+.19,y+.06,z,'整理手记',['看过之后放回纸套','灯下比较轮廓','晚间再试一遍'],.29,.4,.03);}else page(x,y+.053,z,title,['戏班日常记录'],.29,.39);}

 const enamel=mat('#eae2c7',{roughness:.31,metalness:.04}),cobalt=mat('#244560',{roughness:.27}),jade=mat('#658578',{roughness:.42,metalness:.19});
 function band(x,y,z,r,t,m){const o=mesh(new T.TorusGeometry(r,t,7,44),m,x,y,z);o.rotation.x=Math.PI/2;return o}
 function crook(points,r,m){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),24,r,8,false),m,0,0,0)}
 function cup(x,y,z,lid=false){
  lathe(x,y,z,[[0,0],[.054,0],[.062,.006],[.065,.019],[.07,.129],[.074,.135],[.069,.138],[.065,.131],[.059,.014],[0,.014]],enamel);
  for(const h of [.021,.127,.136])band(x,y+h,z,h>.1?.07:.064,h===.136?.0037:.0016,cobalt);
  crook([[x+.067,y+.113,z],[x+.111,y+.11,z],[x+.123,y+.08,z],[x+.102,y+.038,z],[x+.064,y+.032,z]],.008,enamel);
  if(lid){
   lathe(x,y,z,[[0,.14],[.077,.138],[.077,.144],[.063,.149],[.033,.154],[0,.154]],enamel);
   band(x,y+.143,z,.076,.002,cobalt);
   lathe(x,y,z,[[.01,.153],[.011,.162],[.018,.167],[.016,.173],[0,.173]],cobalt);
  }else cylinder(x,y+.1,z,.063,.003,mat('#633c23'));
 }
 const flask=mat('#637568',{metalness:.23,roughness:.54});
 function thermos(x,y,z){
  lathe(x,y,z,[[0,0],[.106,0],[.12,.009],[.129,.034],[.128,.31],[.122,.349],[.094,.393],[.068,.413],[.058,.427],[.058,.452]],flask);
  for(const [r,h] of [[.118,.009],[.128,.041],[.128,.302],[.122,.348],[.06,.426]])band(x,y+h,z,r,.004,metal);
  lathe(x,y,z,[[.065,.422],[.074,.428],[.074,.438],[.07,.44],[.067,.482],[.061,.488],[0,.488]],cream);
  crook([[x+.112,y+.106,z],[x+.17,y+.119,z],[x+.193,y+.163,z],[x+.193,y+.307,z],[x+.171,y+.351,z],[x+.105,y+.357,z]],.016,dark);
  for(const h of [.11,.357])tube([x+.105,y+h,z],[x+.14,y+h,z],.023,metal);
 }
 function chair(x,z,angle=0){groupAt(x,z,angle,()=>{box(0,.46,0,.57,.07,.55,wood);for(const dx of [-.23,.23])for(const dz of [-.21,.21]){tube([dx,.03,dz],[dx,.46,dz],.027,wood);}for(const dx of [-.24,.24])tube([dx,.43,-.23],[dx,1.04,-.23],.027,wood);box(0,.97,-.23,.51,.1,.055,wood);for(const dx of [-.15,0,.15])box(dx,.76,-.23,.028,.36,.03,wood);box(0,.22,0,.5,.035,.035,wood);});solid(x,z,.66,.66);}
 function stool(x,z){cylinder(x,.43,z,.23,.07,wood);for(let i=0;i<3;i++){const a=i*Math.PI*2/3;tube([x+Math.cos(a)*.2,z< -7?.081:.041,z+Math.sin(a)*.2],[x+Math.cos(a)*.15,.42,z+Math.sin(a)*.15],.025,wood);}solid(x,z,.46,.46);}
 function sideTable(x,z,w=.75,d=.58){box(x,.67,z,w,.07,d,wood,true);for(const dx of [-w/2+.075,w/2-.075])for(const dz of [-d/2+.07,d/2-.07])box(x+dx,.33,z+dz,.05,.66,.05,wood);}
 function cloth(x,y,z,w,h,m,angle=0,wind=false){const o=window.CourtyardFabric.hanging(w,h,m===blue?window.CourtyardFabric.blue:window.CourtyardFabric.linen,!wind);o.position.set(x,y,z);o.rotation.y=angle;scene.add(o);if(wind){o.userData.dynamic=true;dynamic.push({o,base:angle});}return o;}
 function coat(x,y,z,angle=0){const o=window.CourtyardFabric.coat();o.position.set(x,y,z);o.rotation.y=angle;scene.add(o);return o;}
 function caseBox(x,y,z,w=.8,d=.48,open=false){if(y<.1){y=z< -7?.081:.041;solid(x,z,w,d);}const m=wood;box(x,y+.13,z,w,.26,d,m);for(const dx of [-w*.33,w*.33])box(x+dx,y+.13,z+d/2+.008,.025,.22,.013,metal);box(x,y+.11,z+d/2+.025,.06,.08,.025,metal);if(open){box(x,y+.268,z,w-.05,.009,d-.05,linen);const g=new T.Group();g.position.set(x,y+.26,z-d/2);g.rotation.x=-.95;const lid=new T.Mesh(new T.BoxGeometry(w,.035,d),m);lid.position.z=d/2;g.add(lid);scene.add(g);}else box(x,y+.28,z,w+.015,.04,d+.015,m);}
 function roll(x,y,z){const r=mesh(new T.CylinderGeometry(.043,.043,.5,14),linen,x,y,z);r.rotation.z=Math.PI/2;ring(x,y,z,.045,leather,'z').rotation.y=Math.PI/2;}
 // Register the footprints here. The lane planter builder supplies the visible meshes.
 const pots=[];
 function pot(x,z,s=1){pots.push({x,z,s});solid(x,z,.52*s,.52*s);}
 // East: paperwork, working chair, sample drawers and an opened storage case.
 chair(10.6,-2,.25);supported('东桌登记册',.981,()=>book(8.78,.99,-3.3,true,'影样登记'));supported('东桌茶杯',.981,()=>cup(10.28,.99,-3.04,true));
 page(9.05,.982,-3.88,'待核对',['纸套检查后收好','用具归位再熄灯'],.28,.32,.07);
 groupAt(10.5,7.85,Math.PI,()=>caseBox(0,.981,0,1.45,.65,true));
 for(let i=0;i<4;i++){const o=box(10.15+i*.18,1.261,7.85,.16,.014,.43,linen);o.rotation.y=(i-1)*.04;}
 supported('柜顶目录',1.311,()=>book(10.16,1.32,-6.35,false,'影样目录'));supported('柜顶盒',1.311,()=>caseBox(10.96,1.32,-6.35,.55,.3));supported('柜顶布卷',1.311,()=>roll(10.61,1.37,-6.55));
 // West workshop: tools arranged around an uncluttered assembly area.
 stool(-10.9,-2.3);page(-10.33,.982,5.18,'秋场名册',['十七户','另添小凳','霜降夜场'],.3,.4,-.06);
 for(let i=0;i<3;i++){tube([-8.8,.990,4.85+i*.12],[-8.45,.990,4.85+i*.12],.009,metal);box(-8.4,.998,4.85+i*.12,.1,.035,.035,wood);}
 ring(-10.35,.994,4.6,.09,metal);tube([-10.28,.998,4.66],[-10.1,.998,4.82],.018,wood);
 // Dye samples and repair tools hang from the workshop wall.
 box(-11.79,1.58,2.25,.11,1.28,2.95,wood);
 for(const y of [1.1,2.08])box(-11.7,y,2.25,.08,.06,3.04,leather);
 for(let i=0;i<6;i++){
  const z=1.02+i*.21,top=1.87-.06*(i%3);
  tube([-11.74,top,z],[-11.55,top,z],.018,metal);
  ring(-11.62,top-.029,z,.045,metal,'z').rotation.y=Math.PI/2;
  tube([-11.62,top-.075,z],[-11.62,top-.28,z],.031,leather);
  tube([-11.62,top-.28,z],[-11.62,top-.43,z],.012,metal);
 }
 for(let i=0;i<4;i++){
  const z=2.48+i*.33;
  tube([-11.73,1.92,z],[-11.54,1.92,z],.015,metal);
  const swatch=window.CourtyardFabric.hanging(.29,.48+i*.052,[linen,blue,leather,terra][i],true);
  swatch.rotation.y=Math.PI/2;swatch.position.set(-11.61,1.89-(.48+i*.052)/2,z);scene.add(swatch);
 }
 sideTable(-11.36,3.02,.77,1.48);
 page(-11.3,.707,3.56,'补袖单',['颜色未干','用布遮好'],.31,.29,-Math.PI/2);
 for(let i=0;i<5;i++)supported('工坊布卷'+i,.706,()=>roll(-11.36,.77,2.55+i*.20));
 const lamp=new T.PointLight('#ffcf8d',5,4,2);lamp.position.set(-10.2,2.42,2.3);scene.add(lamp);
 // A register, sorted envelopes and outlines for identification in the east wing.
 for(let i=0;i<3;i++){
  const z=3.17+i*.66;
  const card=mesh(new T.BoxGeometry(.024,.79,.53),linen,11.84,1.66,z);
  const print=mesh(new T.PlaneGeometry(.48,.63),mat('#955d41',{map:maps[['head','body','left'][i]],alphaTest:.3,side:T.DoubleSide}),11.82,1.66,z);
  print.rotation.y=-Math.PI/2;
  box(11.83,2.08,z,.09,.045,.6,wood);
  tube([11.83,2.08,z],[11.86,2.18,z],.009,metal);
 }
 const drawers=[];
 const slips=[
  ['秋场名册','十七户人家，孩子们另算。'],
  ['借凳回执','借长凳两条，小凳五只。'],
  ['旧戏单','白蛇传，霜降夜场。'],
  ['工钱账','补戏台木板两块，木工半日。'],
  ['旧照背题','雨停了，来看戏的人倒多了。'],
  ['演后记','邻居送来一碗热面。']
 ];
 for(const z of [3.42,4.54]){
  for(const dz of [-.517,.517])box(11.47,.52,z+dz,.72,.96,.026,wood);
  for(const y of [.085,.404,.704,.98])box(11.47,y,z,.72,.032,1.01,wood);
  box(11.805,.52,z,.05,.96,1.01,wood);
  solid(11.47,z,.72,1.06);
  for(const y of [.26,.56,.84]){
   const idx=drawers.length,id='folio_'+idx,[title,detail]=slips[idx];
   const drawer=groupAt(11.083,z,0,()=>{
    box(0,y,0,.055,.245,.986,leather);
    box(-.033,y+.035,0,.012,.074,.21,linen);
    ring(-.062,y-.035,0,.037,metal,'z').rotation.y=Math.PI/2;
    box(.343,y-.104,0,.63,.026,.976,wood);
    for(const dz of [-.48,.48])box(.343,y, dz,.63,.18,.016,wood);
    box(.65,y,0,.015,.18,.95,wood);
    for(let n=0;n<4;n++)box(.32,y-.085+n*.013,.18,.42,.012,.43,n%2?linen:blue);
    page(.246,y-.086,-.22,title,[detail.slice(0,11),detail.slice(11,22),detail.slice(22)],.39,.36,Math.PI/2);
   });
   drawer.userData.dynamic=true;
   station(id,'拉开档案抽屉',11.02,z);
   const point=stations.at(-1),hit={x:11.06,z,w:.1,d:1};colliders.push(hit);
   Object.assign(point,{y,lookDot:.885,range:1.85,ambient:true});
   drawers.push({drawer,point,hit,open:false,title,detail});
  }
  for(let i=0;i<5;i++){const file=box(11.44,1.016+i*.032,z,.46,.031,.64,i%2?linen:blue);file.rotation.y=.02*i;}
 }
 function archive(id,camera,toast){
  if(!id.startsWith('folio_'))return false;
  const d=drawers[Number(id.slice(6))];
  if(!d.open&&camera.position.x>10.25){toast('往后退一步，给抽屉留点位置。');return true;}
  const opening=!d.open;
  for(const item of drawers){item.open=false;item.point.name='拉开档案抽屉';}
  d.open=opening;
  if(opening){toast(d.title+' · '+d.detail);d.point.name='合上 · '+d.title;}
  return true;
 }
 function slideDrawers(dt){
  for(const d of drawers){
   const target=d.open?10.57:11.083;
   d.drawer.position.x+=(target-d.drawer.position.x)*Math.min(1,dt*9);
   d.point.x=d.drawer.position.x-.063;
   d.hit.w=11.18-d.drawer.position.x;d.hit.x=11.11-d.hit.w/2;
  }
 }
 const skylight=new T.PointLight('#ffeacd',5.8,5,2);skylight.position.set(10.02,2.55,3.9);scene.add(skylight);
 const deskLight=new T.PointLight('#ffe1af',1.4,2.48,2);deskLight.position.set(9.5,2.2,-3.4);scene.add(deskLight);
 for(let i=0;i<5;i++)box(9.61,1.004+i*.022,-3.44,.55,.021,.4,i%2?linen:blue);
 const letter=mesh(new T.PlaneGeometry(.32,.42),mat('#fff2ce',{map:textMap('秋日晚戏',['白蛇传','水漫金山寺','酉时开场'])}),-2.62,2.02,12.79);letter.rotation.y=Math.PI;
 box(-2.62,2.24,12.81,.36,.06,.12,wood);
 // A warm rest corner at the south end of the workshop.
 sideTable(-10.6,7.15,1.15,.76);supported('茶桌暖水瓶',.706,()=>thermos(-10.96,.71,7.28));supported('茶桌杯',.706,()=>cup(-10.23,.71,7.28));supported('茶桌书',.706,()=>book(-10.65,.71,7.02,false,'闲时翻阅'));chair(-8.15,7.8,-.75);
 supported('椅座折衣',.496,()=>{const folded=window.CourtyardFabric.folded(.40,.35,4);folded.position.set(-8.15,0,7.8);folded.rotation.y=-.75;scene.add(folded);});
 tube([-11.87,1.76,7.5],[-11.43,1.76,7.5],.018,metal);tube([-11.43,1.76,7.27],[-11.43,1.76,7.73],.012,wood);cloth(-11.43,1.475,7.5,.42,.57,linen,Math.PI/2);
 // Hanging fabric defines a corner without closing the passage.
 tube([-11.65,2.3,6.5],[-10.85,2.3,6.5],.025,wood);for(const x of [-11.65,-10.85]){tube([x,.04,6.5],[x,2.3,6.5],.022,wood);tube([x,.06,6.28],[x,.06,6.72],.028,wood);}cloth(-11.25,1.67,6.5,.78,1.15,linen,0,true);
 const warm=new T.PointLight('#ffcf92',6,4,2);warm.position.set(-10.5,2.2,7.1);scene.add(warm);
 // Entry: peg board, hanging coat and the cleaning tools somebody has put away.
 box(3.2,1.85,12.82,1.2,.12,.08,wood);for(const x of [2.8,3.12,3.6]){tube([x,1.85,12.83],[x,1.85,12.51],.016,metal);tube([x,1.85,12.51],[x,1.89,12.51],.016,metal);}
 moving(coat(3.15,1.29,12.52,Math.PI),'coat');tube([3.75,1.83,12.81],[3.75,1.83,12.50],.012,metal);tube([3.59,1.83,12.50],[3.91,1.83,12.50],.012,wood);moving(cloth(3.75,1.51,12.50,.3,.64,linen),'towel');domestic.photograph(4.8,2.05,12.81);
 const broom=domestic.broom(-2.65,12.45);
 // Keep a local-space copy before the courtyard is batched, without its collider.
 const streetBroom=broom.clone();streetBroom.position.setScalar(0);
domestic.dustpan(-3.25,12.35);const bucket=domestic.bucket(-3.95,12.3);
 // Courtyard: lived-in edges, not obstacles across the middle route.
 sideTable(-3,8.9);const tableDrape=window.CourtyardFabric.tablecloth(.75,.58);
 const checked=document.createElement('canvas');checked.width=checked.height=256;
 const weave=checked.getContext('2d');weave.fillStyle='#dbcfb3';weave.fillRect(0,0,256,256);
 for(let j=0;j<256;j+=32){
  weave.fillStyle='#475f6866';weave.fillRect(j,0,8,256);weave.fillRect(0,j,256,8);
  weave.fillStyle='#88523b77';weave.fillRect(j+13,0,1,256);weave.fillRect(0,j+13,256,1);
 }
 const tartan=new T.CanvasTexture(checked);tartan.colorSpace=T.SRGBColorSpace;tartan.anisotropy=4;
 const twill=tableDrape.children[0].material.clone();twill.map=tartan;twill.color.set('#fff9f0');tableDrape.children[0].material=twill;
tableDrape.position.set(-3,.708,8.9);scene.add(tableDrape);moving(tableDrape,'table');supported('院桌盖杯',.725,()=>cup(-3,.735,8.9,true));chair(-2.8,7.85,.3);pot(4.7,10.7,.9);pot(3.8,11,.65);


 const mail=new T.Group();mail.name='master-letter';mail.userData.dynamic=true;
 mail.position.set(-2.806,.734,8.915);mail.rotation.y=-.06;scene.add(mail);
 const envelope=new T.Mesh(new T.BoxGeometry(.316,.006,.19),mat('#e6c38c'));envelope.castShadow=true;mail.add(envelope);
 const ink=document.createElement('canvas');ink.width=512;ink.height=310;
 const pen=ink.getContext('2d');pen.fillStyle='#f5ddae';pen.fillRect(0,0,512,310);pen.strokeStyle='#ac7643';pen.lineWidth=4;pen.strokeRect(15,15,482,280);
 pen.fillStyle='#3f2c1b';pen.font='65px KaiTi,serif';pen.fillText('徒 儿 亲 启',74,166);pen.fillStyle='#9b3327';pen.fillRect(370,205,56,56);pen.fillStyle='#f9dbac';pen.font='38px KaiTi';pen.fillText('印',379,246);
 const address=new T.CanvasTexture(ink);address.colorSpace=T.SRGBColorSpace;
 const face=new T.Mesh(new T.PlaneGeometry(.315,.189),mat('#fff6e5',{map:address}));face.rotation.set(-Math.PI/2,0,-Math.PI);face.position.y=.0033;mail.add(face);
 // A short stack of programmes, resting beside the tea.
 const teaPaper=mat('#c7aa78',{map:maps.cloth});
 for(let i=0;i<3;i++){
  const o=mesh(new T.BoxGeometry(.16,.004,.258),teaPaper,-3.195,.729+i*.004,9.012+i*.003);o.rotation.y=-.047+i*.047;
 }
 const sheet=new T.Group();sheet.name='loose-programme';sheet.position.set(-3.195,.7403,9.018);scene.add(sheet);
 const print=new T.Mesh(new T.PlaneGeometry(.147,.241,12,18),mat('#efdbb1',{side:T.DoubleSide,map:textMap('戏单',['灯影胡同','院中小戏','今晚开场'])}));
 sheet.add(print);print.rotation.set(-Math.PI/2,0,Math.PI);print.castShadow=print.receiveShadow=true;
 moving(sheet,'paper');
 // Rolled enamel wash basin, worn blue trim and a shallow pool.
 const bx=4.45,bz=7.6;
 lathe(bx,.02,bz,[[0,0],[.206,0],[.221,.012],[.24,.032],[.301,.139],[.312,.15],[.332,.154],[.332,.165],[.314,.165],[.298,.152],[.225,.034],[.204,.021],[0,.021]],enamel);
 band(bx,.181,bz,.331,.007,cobalt);band(bx,.172,bz,.311,.003,cobalt);
 band(bx,.043,bz,.197,.0028,cobalt);
 const basin=mesh(new T.CircleGeometry(.26,64),mat('#83adb4',{transparent:true,opacity:.52,roughness:.16}),bx,.097,bz);
 basin.rotation.x=-Math.PI/2;basin.castShadow=false;
 for(const [water,r,delay] of [[basin,.26,0],[bucket.getObjectByName('pail-water'),.181,1.8]]){
  const time={value:0};water.userData.dynamic=true;water.material.depthWrite=false;
  water.material.onBeforeCompile=sh=>{
   sh.uniforms.waterTime=time;
   sh.fragmentShader='uniform float waterTime;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',[
    'vec2 q=vWater;float tick=waterTime;',
    'float a=sin(39.*q.x+11.*q.y-2.9*tick+sin(13.*q.y+tick));',
    'float b=cos(31.*q.y-19.*q.x+2.13*tick);',
    'float age=mod(tick,5.6);float d=length(q-vec2(.034,-.026))-.16*age;',
    'float rings=cos(135.*d)*exp(-200.*d*d-1.32*age)*smoothstep(0.,.24,age);',
    'float sheen=pow(max(0.,.52*a+.48*b),6.);',
    'outgoingLight+=vec3(.62,.79,.85)*(.36*sheen+.053*a+.04*b+.61*rings);',
    'diffuseColor.a=clamp(diffuseColor.a+.22*sheen+.16*rings,.35,.94);',
    '#include <opaque_fragment>'
   ].join('\n'));
   sh.vertexShader='varying vec2 vWater;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWater=position.xy;');
   sh.fragmentShader='varying vec2 vWater;\n'+sh.fragmentShader;
  };
  motions.push(t=>time.value=t+delay);
 }

 for(let i=0;i<7;i++){
  const u=bx+.09*Math.cos(i*.8976),v=bz+.09*Math.sin(i*.8976);
  for(let j=0;j<5;j++){
   const a=j*1.2566;const petal=mesh(new T.SphereGeometry(.008,8,5),cobalt,u+.012*Math.cos(a),.042,v+.012*Math.sin(a));petal.scale.y=.16;
  }
 }

 const canX=4.8,canZ=8.15; lathe(canX,.02,canZ,[[0,0],[.132,0],[.148,.016],[.151,.294],[.145,.318],[.084,.343],[.082,.35],[.073,.35],[.074,.319],[.139,.282],[.135,.024],[0,.024]],jade);
 for(const h of [.041,.079,.289,.326,.368])band(canX,h,canZ,h>.35?.079:.149,.005,h>.35?metal:jade);
 crook([[4.668,.105,8.15],[4.57,.129,8.15],[4.545,.261,8.15],[4.59,.318,8.15],[4.664,.31,8.15]],.013,jade);
 crook([[4.8,.303,8.008],[4.8,.487,8.034],[4.8,.521,8.15],[4.8,.489,8.262],[4.8,.303,8.294]],.012,jade);
 tube([4.8,.52,8.087],[4.8,.52,8.213],.018,wood);
 const axis=new T.Vector3(.77,.638,0).normalize(),tip=new T.Vector3(5.184,.339,8.15);
 function spout(r1,r2,h,d,m){
  const p=tip.clone().addScaledVector(axis,d);
  const o=mesh(new T.CylinderGeometry(r2,r1,h,28),m,...p.toArray());
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis);return o;
 }
 spout(.041,.018,.342,-.164,jade);spout(.02,.064,.056,.028,jade);spout(.064,.063,.009,.06,metal);
 for(let j=0;j<24;j++){
  const a=j*2.4,r=.011*Math.sqrt(j),p=tip.clone().addScaledVector(axis,.065);
  mesh(new T.SphereGeometry(.003,5,4),dark,p.x-r*.638*Math.cos(a),p.y+r*.77*Math.cos(a),p.z+r*Math.sin(a));
 }
 const foldedLinen=window.CourtyardFabric.folded(.65,.52,5);foldedLinen.position.set(4.6,0,5.7);supported('院内折布',.019,()=>scene.add(foldedLinen));

 // Spare bench sits against the side wall, leaving the rear passage open.
 box(5.03,.46,1.4,.45,.12,2.2,wood,true);for(const z of [.55,2.25])box(5.03,.23,z,.32,.46,.11,wood);
 // Backstage: real storage, a waiting stool, cue book, cloth roll and rod rack.
 stool(2.5,-11.7);caseBox(4.5,.07,-10.15,1,.6,true);supported('后台卷布一',.921,()=>roll(4.8,.95,-11.75));supported('后台卷布二',.921,()=>roll(4.8,.95,-12.02));supported('候场册',.946,()=>book(2.55,.96,-9,false,'候场便笺'));
 box(-6.3,.6,-11.4,.55,.08,1.4,wood);for(const z of [-11.95,-10.85])box(-6.3,.32,z,.42,.48,.08,wood);for(let i=0;i<7;i++)tube([-6.35,.65,-11.9+i*.16],[-6.28,2.25+i*.04,-11.9+i*.16],.012,wood);
 const spare=D.makePuppet();spare.position.set(4.48,.355,-10.15);spare.rotation.x=-Math.PI/2;spare.scale.setScalar(.34);scene.add(spare);
 cloth(6.3,1.275,-12.5,.7,1.65,blue);tube([5.85,2.1,-12.5],[6.7,2.1,-12.5],.02,wood);for(const x of [5.85,6.7])tube([x,2.1,-12.65],[x,2.1,-12.5],.016,metal);
 // Read-only environmental stories are distinct from collection objectives.
 const notes={note_work:['染色小记','上回的青色干了偏灰。师父说，这颜色像极了雨后的屋瓦。'],note_case:['旧箱','木箱里有一股淡淡的樟木味。'],note_window:['旧影窗','幕边的补丁是我进班头一年缝的。针脚歪得像一行小雁。'],note_tea:['歇脚','我还记得第一次来学戏，光在这儿坐着就紧张得出汗。'],note_register:['来客簿','今天来听戏的孩子里，最小的才四岁。'],note_prepare:['戏单','今夜，灯影胡同秋日晚戏。《白蛇传》选折《水漫金山寺》。']};
 for(const [id,x,z]of [['note_work',-11.36,3.02],['note_case',10.5,7.55],['note_window',-9.5,-3.35],['note_tea',-8.15,7.8],['note_register',8.9,-3.4],['note_prepare',4.5,-10.15]]){station(id,notes[id][0],x,z);Object.assign(stations.at(-1),{ambient:true,y:({note_work:.8,note_register:1.03,note_tea:.7,note_case:1.25})[id]||1.48});}
// East-west lane. The opposite courtyard's gate is offset from our axis.
 const cap=mat('#6e7172',{map:maps.stone}),ash=mat('#43474a',{map:maps.stone});
 const vermilion=mat('#b65339',{map:maps.wood}),lintel=mat('#8e513b',{map:maps.wood});
 const bronze=mat('#c19a65',{metalness:.35}),brick=D.materials.brick;
 function roofCap(x,y,z,w,d,pitch){
  const tiles=new T.InstancedMesh(window.courtyardTileGeometry(.094,d),cap,Math.floor(w/.19));
  const dummy=new T.Object3D();
  for(let i=0;i<tiles.count;i++){
   dummy.rotation.x=pitch;dummy.position.set(x+(i-(tiles.count-1)/2)*.19,y,z);
   dummy.updateMatrix();tiles.setMatrixAt(i,dummy.matrix);
  }
  tiles.receiveShadow=tiles.castShadow=true;scene.add(tiles);
  box(x,y-.063,z,w,.122,d,ash).rotation.x=pitch;
 }
 const cx=1.24;
 for(const side of [-1,1]){
  const x=cx+side*11;
  box(x,1.49,18.71,18,.2+2.78,.36,brick);
  box(x,.218,18.49,18,.42,.17,ash);
  box(x,2.94,18.63,18,.14,.61,cap);
  roofCap(x,3.105,18.6,18,.86,-.09);
  for(let n=0;n<5;n++)box(cx+side*(2.4+n*3.82),1.53,18.46,.31,2.96,.18,brick);
  // Long eaves of the rooms visible behind the enclosure.
  roofCap(x,3.84,21.4,18.25,4.8,-.32);
  box(x,4.64,23.66,18.4,.2,.24,cap);
  box(x,2.1,21.7,18,3.3,3.8,brick);
 }
 box(cx,1.57,18.99,4.06,3.14,.22,brick);
 box(cx,.092,18.13,3.48,.16,1.53,stone);
 box(cx,.239,18.36,3.13,.135,1.01,cap);
 box(cx,.398,18.27,2.52,.186,.18,wood);
 for(const side of [-1,1]){
  const x=cx+side*1.628;
  box(x,1.65,18.43,.76,3.3,.77,brick);
  box(x,.29,18,.83,.57,.22,ash);
  box(cx+side*1.182,1.67,18.22,.155,2.73,.27,lintel);
  box(cx+side*.552,1.637,18.35,1.103,2.44,.098,wood);
  for(let i=0;i<7;i++)box(cx+side*(.079+i*.1576),1.637,18.293,.155,2.44,.028,vermilion);
  for(const h of [.58,2.71])for(let i=0;i<4;i++)mesh(new T.SphereGeometry(.018,10,8),bronze,cx+side*(.13+i*.277),h,18.274);
  const pullX=cx+side*.207;
  mesh(new T.CylinderGeometry(.116,.116,.032,8),metal,pullX,1.55,18.264).rotation.x=Math.PI/2;
  ring(pullX,1.476,18.218,.089,bronze,'z');
  box(pullX,1.55,18.24,.045,.044,.073,bronze);
  box(cx+side*1.55,.274,17.97,.43,.53,.46,stone);
  mesh(new T.CylinderGeometry(.21,.21,.24,24),cap,cx+side*1.55,.635,17.96).rotation.z=Math.PI/2;
 }
 box(cx,3.028,18.29,3.99,.362,.56,lintel);
 for(const off of [-.87,-.54,.54,.87])mesh(new T.CylinderGeometry(.064,.07,.208,8),lintel,cx+off,3.025,17.976).rotation.x=Math.PI/2;
 for(let i=-10;i<=10;i++)box(cx+i*.202,3.277,18.27,.097,.135,1.54,wood);
 box(cx,3.366,18.42,4.57,.136,1.966,ash);
 roofCap(cx,3.626,17.94,4.72,1.33,-.32);
 roofCap(cx,3.626,19.16,4.72,1.33,.32);
 box(cx,3.9,18.55,4.94,.216,.272,cap);
 const glow=mat('#ffda8d',{emissive:'#ffb354',emissiveIntensity:.86});
 const lx=cx-1.62;
 const laneGlow=box(lx,2.66,17.828,.253,.378,.255,glow);
 for(const y of [2.44,2.87])box(lx,y,17.828,.336,.068,.33,wood);
 for(const dx of [-.13,.13])box(lx+dx,2.66,17.695,.023,.395,.023,wood);
 tube([lx,3.24,17.83],[lx,2.88,17.83],.019,wood);
 const light=new T.PointLight('#ffb668',6,4.6,2);light.position.set(lx,2.54,17.48);scene.add(light);
 pot(-1.83,18.02,1.18);pot(-2.45,18.03,.78);
 const props={pots,streetBroom,tea(lid){
  const set=groupAt(0,0,0,()=>{thermos(-.207,0,0);cup(.162,0,.037,lid)});
  scene.remove(set);return set;
 }};
 return {mail,props,laneGlow,notes,placements,archive,tick(t,dt){rustle(t);slideDrawers(dt);for(const motion of motions)motion(t*.001);for(const {o} of dynamic)o.userData.flutter(t);}};
};




