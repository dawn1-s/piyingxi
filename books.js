'use strict';
window.CourtyardBooks=(()=>{
 const T=THREE;
 // Original in-world notebooks, not bibliographic claims about real publications.
 const titles=['院中杂记','灯具检修簿','纸张与颜料','旧曲摘抄','排练手记','四时花木','旧物修补录','衣纹练习','收纳备忘','街巷速写','听戏札记','日用账册'];
 const craft=['描样笔记','敷色手册','装订图录','试影小记','补袖记录','操杆练习','接缀样本','工具清单','灯下校色','关节修整','旧料再用','工坊日记'];
 const authors=['周怀安','陈素云','陆青禾','许知秋','沈文舟','林燕','赵砚生','陈素云','周怀安','陆青禾','许知秋','林燕'];
 const colors=['#586762','#735243','#8a785b','#566173','#77604f','#64704e','#765357','#5a7075','#8a7055','#675d72','#7c6849','#506860'];
 const catalog=Array.from({length:72},(_,id)=>{const n=id%12,row=Math.floor(id/12);return {id,title:(id<36?titles:craft)[n]+[' · 一',' · 二',' · 三',' · 一',' · 二',' · 三'][row],author:authors[n],color:colors[(n+row*3)%12],height:.307+((id*7)%9)*.012,depth:.19+((id*3)%5)*.014,thickness:.045+((id*5)%8)*.008,lean:(id%5-2)*.004,wear:(id%4)/3};});
 const target=17,targetSpread=2;
 const paper=new T.MeshStandardMaterial({color:'#d4c6a5',roughness:1}),thread=new T.MeshStandardMaterial({color:'#c5af85',roughness:1});
 function paintLabel(g,book,spine,width){g.fillStyle=book.color;g.fillRect(0,0,width,512);g.fillStyle='#d6c5a4';g.fillRect(spine?24:220,25,spine?80:120,440);g.strokeStyle='#766145';g.strokeRect(spine?29:226,30,spine?70:108,430);g.fillStyle='#352317';g.textAlign='center';g.font=(spine?'bold 31':'32')+'px KaiTi,serif';[...book.title.replace(' · ','')].forEach((s,i)=>g.fillText(s,spine?64:280,70+i*38));g.font='bold 22px KaiTi,serif';[...book.author+'记'].forEach((s,i)=>g.fillText(s,spine?64:168,330+i*27));g.strokeStyle='#d6c5a455';for(let i=0;i<7;i++){g.beginPath();g.moveTo(10+i*18,450-i*3);g.lineTo(25+i*19,465);g.stroke();}}
 function label(book,spine){
  const c=document.createElement('canvas');c.width=spine?128:384;c.height=512;
  paintLabel(c.getContext('2d'),book,spine,c.width);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,roughness:.95});}
 function make(book){const group=new T.Group();group.name='book-'+book.id;group.userData.bookId=book.id;
  const {thickness:w,height:h,depth:d}=book,coverMat=new T.MeshStandardMaterial({color:book.color,roughness:.96});
  function cube(x,y,z,a,b,c,m){const o=new T.Mesh(new T.BoxGeometry(a,b,c),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;group.add(o);return o;}
  // Separate leaves, irregular fore edges and two independently curved covers.
  const leaves=9+book.id%7,leafMesh=new T.InstancedMesh(new T.BoxGeometry(1,1,1),paper,leaves),matrix=new T.Matrix4();
  for(let i=0;i<leaves;i++){const x=-w/2+.004+(i+.5)*(w-.008)/leaves;matrix.makeScale((w-.009)/leaves*.91,h-.014-(i%3)*.0008,d-.012+(i%4)*.001);matrix.setPosition(x,h/2-.004,0);leafMesh.setMatrixAt(i,matrix);}leafMesh.castShadow=true;leafMesh.receiveShadow=true;group.add(leafMesh);
  for(const side of [-1,1]){const geo=new T.PlaneGeometry(d,h,12,16),p=geo.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)/d+.5,v=p.getY(i)/h+.5;p.setZ(i,.003*Math.sin(u*9+book.id)*v+.006*book.wear*Math.pow(u*v,4));}geo.computeVertexNormals();const m=side===1?label(book,false):coverMat.clone();m.side=T.DoubleSide;const cover=new T.Mesh(geo,m);cover.rotation.y=side*Math.PI/2;cover.position.set(side*w/2,h/2,0);cover.castShadow=true;group.add(cover);}
  cube(0,h/2,d/2,w+.005,h,.007,label(book,true));
  for(const y of [.05,.12,h-.05]){const loop=new T.Mesh(new T.TorusGeometry(.009,.0018,5,12),thread);loop.position.set(w/2+.002,y,-d/2+.025);loop.rotation.y=Math.PI/2;group.add(loop);}
  const corner=new T.Mesh(new T.PlaneGeometry(w*.7,.02),paper);corner.rotation.x=-Math.PI/2;corner.position.set(0,h-.006,-d/2+.018);corner.rotation.z=.15;group.add(corner);
  group.rotation.z=book.lean;return group;
 }
 function layout(side){return {z:side>0?2:-4.8,width:side>0?1.25:1.18,levels:[.472,1.015,1.558]};}
 function shelf(scene,side,y,row){
  const group=new T.Group();group.name='independent-books-'+side+'-'+row;group.userData.dynamic=true;scene.add(group);
  const {width,z}=layout(side),first=(side<0?36:0)+row*12,items=catalog.slice(first,first+12);
  const scale=(width-.018*13)/items.reduce((sum,b)=>sum+b.thickness,0);
  let cursor=z-width/2+.018;
  for(const b of items){
   const book={...b,thickness:b.thickness*scale},o=make(book);
   o.rotation.y=-side*Math.PI/2;o.rotation.z=0;o.rotation.x=book.lean;
   o.position.set(side*(11.37+book.depth/2+.008*(b.id%3)),y+.032+Math.abs(book.lean)*book.thickness/2,cursor+book.thickness/2);
   o.userData.homeX=o.position.x;group.add(o);cursor+=book.thickness+.018;
  }
  return group;
 }
 function text(book,spread){
  if(book.title.startsWith('四时花木'))return [
   ['迎春','窗根那一丛迎春，年年都是它先开。'],
   ['海棠','海棠有一半伸过墙去，隔壁也分了一半春天。'],
   ['荷风','雨珠在荷叶上滚来滚去，怎么也沾不湿它。'],
   ['秋菊','今年的菊花开得晚，倒赶上了重阳后的好天气。'],
   ['腊梅','老枝上只剩三朵，香气却满院子都是。']
  ][spread];
  if(book.id>=36)return [book.title,['那年借了邻居的院子，唱到月亮升起来。','师父说，手上要有分寸，心里要有整场戏。','第一回登台，锣一响我倒不紧张了。','小孩子喜欢看孙猴子，一个劲儿地要再来一遍。','最后一排的小板凳又散架了，明天得修。'][(book.id+spread)%5]];
  const everyday=[
  ['午后收工','今日扫过院里的落叶，茶杯洗净后留在小桌。修好的木凳已经放回墙边。'],
  ['借阅记事','这本册子换过一次封皮，旧页仍按原来的次序留下。借阅后请合好书页。'],
  ['排练片记','动作先求稳，再求连贯。停住的时候，也要留心身段与目光的方向。'],
  ['纸与墨','纸张分开晾放，颜料用完及时收好。余下的小纸条另留作便签。'],
  ['收纳随记','给后台添了两只箱子，旧的舍不得扔，留着装冬衣。']
 ];const entry=everyday[(book.id+spread)%everyday.length];return [entry[0],entry[1]];}
 return {paintLabel,catalog,target,targetSpread,shelf,text,layout};
})();
