'use strict';
window.buildExploration=function({scene,box,cylinder,wood,stone,colliders,station,stations,getProgress,save,finish,camera,inspect,toast}){
 const T=THREE,D=window.CourtyardDetails,$=id=>document.getElementById(id),p=getProgress;
 const root=new T.Group();root.name='searchable-objects';root.userData.dynamic=true;scene.add(root);
 const metal=new T.MeshStandardMaterial({color:'#7d7355',metalness:.55,roughness:.65}),linen=new T.MeshStandardMaterial({color:'#cab998',map:D.maps.cloth,side:T.DoubleSide}),ink=new T.MeshStandardMaterial({color:'#343331'});
 function add(geo,mat,x,y,z,parent=root){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function block(x,y,z,w,h,d,mat=wood,parent=root){return add(new T.BoxGeometry(w,h,d),mat,x,y,z,parent);}
 function part(name,w,h,x,y,z,parent=root,flat=false){const o=add(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:D.maps[name],side:T.DoubleSide,alphaTest:.3,roughness:.9}),x,y,z,parent);if(flat)o.rotation.x=-Math.PI/2;return D.finishLeather(o);}
 // The fragment remains inside one book; no separate parcel or shelf pickup mesh.
 const books=window.CourtyardBooks;let selectedBook=null,spread=-1;const shelfGroups=[];scene.traverse(o=>{if(o.name.startsWith('independent-books-'))shelfGroups.push(o);});
 const head=new T.Group();head.name='book-fragment-state';head.visible=false;root.add(head);
 // Closed cabinet with one independently moving, locked drawer.
 block(10.7,.64,-6.65,1.5,1.2,.05);
 for(const x of [9.98,10.7,11.42])block(x,.64,-6.325,.06,1.2,.6);
 for(const y of [.052,.33,.62,.91,1.20])block(10.7,y,-6.325,1.4,.024,.6);
 const extension={x:10.33,z:-6,w:.7,d:.06};colliders.push(extension);colliders.push({x:10.7,z:-6.35,w:1.5,d:.65});
 for(let row=0;row<4;row++)for(const dx of [-.37,.37]){if(row===2&&dx<0)continue;block(10.7+dx,.18+row*.29,-6,.7,.25,.045);block(10.7+dx,.21+row*.29,-5.969,.17,.06,.012,linen);block(10.7+dx,.13+row*.29,-5.94,.15,.025,.04,metal);}
 block(10.33,.76,-6.62,.65,.24,.01,ink);
 const drawer=new T.Group();drawer.position.set(10.33,.76,-6);root.add(drawer);
 block(0,0,0,.69,.25,.06,wood,drawer);block(0,-.1,-.24,.64,.04,.52,wood,drawer);
 for(const x of [-.31,.31])block(x,0,-.25,.035,.23,.5,wood,drawer);
 const body=part('body',.52,.45,0,-.073,-.26,drawer,true);
 const lock=new T.Group();lock.position.set(0,-.01,.06);drawer.add(lock);block(0,0,0,.13,.13,.04,metal,lock);const shackle=add(new T.TorusGeometry(.047,.008,7,20),metal,0,.075,0,lock);block(0,-.015,.024,.015,.045,.003,ink,lock);
 block(10.7,1.27,-6.35,1.62,.08,.74);
 // A tea tin among the resting owner's everyday things conceals the key.
 const tin=add(new T.CylinderGeometry(.09,.09,.15,28,1,true),metal,-10.35,.781,6.96);
 metal.side=T.DoubleSide;add(new T.CylinderGeometry(.089,.089,.008,28),linen,-10.35,.821,6.96);
 const lid=add(new T.CylinderGeometry(.096,.096,.025,20),metal,-10.35,.869,6.96);
 const key=new T.Group();key.position.set(-10.35,.831,6.96);root.add(key);const bow=add(new T.TorusGeometry(.024,.006,7,16),metal,-.022,0,0,key);bow.rotation.x=Math.PI/2;block(.024,0,0,.065,.012,.012,metal,key);block(.052,0,.01,.012,.012,.03,metal,key);
 // A low tray of cloth and scraps in the workshop hides the sleeves.
 for(const x of [-11.08,-10.32])for(const z of [.8,1.4])block(x,.228,z,.06,.376,.06);
 block(-10.7,.46,1.1,.95,.09,.8);colliders.push({x:-10.7,z:1.1,w:.95,d:.8});
 const coverFabric=window.CourtyardFabric.cover(.59,.68),cloth=coverFabric.group;cloth.position.set(-10.7,.535,1.1);root.add(cloth);let clothBlend=0;block(-10.32,.535,1.05,.04,.04,.45,wood);
 for(let i=0;i<3;i++){const scrap=block(-10.32+i*.008,.52+i*.009,1.32,.18,.006,.22,linen);scrap.rotation.y=.15+i*.15;}
 const spool=add(new T.CylinderGeometry(.045,.045,.09,12),linen,-10.31,.55,.87);add(new T.CylinderGeometry(.055,.055,.012,12),wood,-10.31,.6,.87);
 const armL=part('left',.22,.47,-10.82,.511,1.1,root,true),armR=part('right',.22,.47,-10.57,.513,1.1,root,true);
 for(const [id,name,x,z,y] of [['search_drawer','木柜',10.33,-5.95,.78],['search_tin','茶桌',-10.35,7,.8],['search_bundle','杂物托盘',-10.7,1.1,.55]]){station(id,name,x,z);Object.assign(stations[stations.length-1],{ambient:true,range:1.55,y,lookDot:.86});}
 const button=(act,text,cls='')=>`<button type="button" class="${cls}" data-search="${act}">${text}</button>`;
 const sprite=(name,act,label)=>`<button class="found-piece ${name}" data-search="${act}" aria-label="${label}" title="${label}">${window.Jinshan?window.Jinshan.fragment(name):"<span></span>"}</button>`;
 let current=null,hover=null;
 const volumes=shelfGroups.flatMap(g=>g.children);
 function aim(dir){
  hover=null;
  if(Math.abs(dir.x)<.16)return;
  let nearest=2.05;
  for(const o of volumes){
   const b=books.catalog[o.userData.bookId],pos=camera.position;
   const distance=(o.userData.homeX-Math.sign(o.userData.homeX)*b.depth/2-pos.x)/dir.x;
   if(distance<=0||distance>nearest)continue;
   const y=pos.y+dir.y*distance-o.position.y,z=pos.z+dir.z*distance-o.position.z;
   const w=o.children.find(c=>c.geometry?.type==='BoxGeometry'&&!c.isInstancedMesh).geometry.parameters.width;
   if(y<-.008||y>b.height+.01||Math.abs(z)>w/2+.008)continue;
   nearest=distance;hover=b.id;
  }
  if(hover!==null){const b=books.catalog[hover];return {id:'book_'+hover,name:'取阅《'+b.title+'》 · '+b.author};}
 }
 function release(){selectedBook=null;current=null;spread=-1;hover=null;}
 function show(){const s=p();let html='';
  if(selectedBook===null)return;
   {const b=books.catalog[selectedBook];if(spread<0){html='<div class="book-in-hand" style="--book-color:'+b.color+'"><div class="book-title-slip"><h3>'+b.title+'</h3><p>'+b.author+' 记</p></div><span class="binding-thread"></span><span class="book-corner"></span></div><p class="muted">纸本手记 · 原创叙事道具</p><div class="actions">'+button('open_book','打开书')+button('return_book','放回书架')+'</div>';}
   else{const [heading,body]=books.text(b,spread),hasPiece=selectedBook===books.target&&spread===books.targetSpread&&!s.head;html='<div class="opened-book" data-spread="'+spread+'"><article class="book-leaf"><small>'+b.title+'</small><h3>'+heading+'</h3><p>'+body+'</p><span class="page-number">'+(spread*2+1)+'</span></article><article class="book-leaf"><small>'+b.author+' 记</small><p>页边留着几行铅笔字，纸张的折痕已经压平。</p>'+(hasPiece?sprite('head','take_head','拿起夹在书页间的影件'):'<div class="pencil-lines" aria-hidden="true"></div>')+'<span class="page-number">'+(spread*2+2)+'</span></article></div><div class="actions">'+(spread>0?button('prev_page','上一页'):'')+(spread<4?button('next_page','下一页'):'')+button('close_book','合上书')+button('return_book','放回书架')+'</div>';}}
  inspect(html);$('panel').querySelectorAll('[data-search]').forEach(b=>b.onclick=()=>act(b.dataset.search));
 }
 function act(action){const s=p();
  if(action.startsWith('book_')){const id=Number(action.slice(5));if(!['search_shelf','search_west_shelf'].includes(current)||!Number.isInteger(id)||!books.catalog[id]||(current==='search_shelf'?id>=36:id<36))return;selectedBook=id;spread=-1;show(current);return;}
  if(['open_book','next_page','prev_page','close_book','return_book'].includes(action)){
   if(!['search_shelf','search_west_shelf'].includes(current)||selectedBook===null)return;
   if(action==='open_book')spread=0;
   if(action==='next_page'&&spread>=0)spread=Math.min(4,spread+1);
   if(action==='prev_page'&&spread>=0)spread=Math.max(0,spread-1);
   if(action==='close_book')spread=-1;
   if(action==='return_book'){$('close').onclick();return;}
   if(selectedBook===books.target&&spread===books.targetSpread&&!s.bookLeafFound){s.bookLeafFound=true;save();}
   show(current);return;
  }
  const change=k=>{s[k]=!s[k];save();};
  if(action==='open_tin'){change('tinOpen');return;}
  if(action==='take_key'){if(!s.tinOpen||s.keyFound)return;change('keyFound');toast('小铜钥匙收进了戏箱。');return;}
  if(action==='unlock'){if(!s.keyFound){toast('锁舌纹丝不动。');return;}change('drawerUnlocked');toast('咔哒，铜锁松开了。');return;}
  if(action==='open_drawer'){
   if(!s.drawerUnlocked)return;
   if(!s.drawerOpen&&Math.abs(camera.position.x-10.33)<.59&&camera.position.z< -5.28){toast('请向后退一步，给抽屉留出位置。');return;}
   change('drawerOpen');return;
  }
  if(action==='lift_cloth'){change('clothLifted');return;}
  const collect={take_head:['head',current==='search_shelf'&&selectedBook===books.target&&spread===books.targetSpread&&s.bookLeafFound],take_body:['body',s.drawerUnlocked&&s.drawerOpen],take_arms:['arms',s.clothLifted]};
  if(collect[action]){const [key,allowed]=collect[action];if(!allowed||s[key])return;finish(key,{head:'已收好头件。',body:'已收好身段。',arms:'成对的袖臂已收进戏箱。'}[key]);return;}
 }
 function describe(point){
  const s=p();let pair;
  if(point.id==='search_drawer'){
   point.z=s.drawerOpen?-5.56:-5.95;
   pair=!s.drawerUnlocked?['unlock','查看铜锁']:!s.drawerOpen?['open_drawer','拉开抽屉']:!s.body?['take_body','拿起物件']:['open_drawer','合上抽屉'];
  }
  if(point.id==='search_tin')pair=!s.tinOpen?['open_tin','揭开铁盒']:!s.keyFound?['take_key','拿起物件']:['open_tin','盖好铁盒'];
  if(point.id==='search_bundle')pair=!s.clothLifted?['lift_cloth','掀开盖布']:!s.arms?['take_arms','拿起物件']:['lift_cloth','盖好托盘'];
  if(pair)[point.action,point.name]=pair;
 }
 function handle(id){
  if(id.startsWith('book_')){
   current=Number(id.slice(5))<36?'search_shelf':'search_west_shelf';
   act(id);return true;
  }
  const point=stations.find(o=>o.id===id);
  if(!point||!id.startsWith('search_'))return false;
  describe(point);current=id;
  if(point.action==='take_body'&&drawer.position.z< -5.6||point.action==='take_arms'&&clothBlend<.8||point.action==='take_key'&&lid.rotation.z<1.1)return true;
  act(point.action);return true;
 }
 function sync(dt=1){const s=p(),f=Math.min(1,dt*7);head.visible=false;for(const b of volumes){
   const id=b.userData.bookId,home=b.userData.homeX;
   b.visible=id!==selectedBook;
   const offset=hover===id&&$('overlay').hidden?.065:0;
   b.position.x+=(home-Math.sign(home)*offset-b.position.x)*f;
  }drawer.position.z+=((s.drawerOpen?-5.55:-6)-drawer.position.z)*f;body.visible=s.drawerOpen&&!s.body;lock.visible=!s.drawerUnlocked;extension.d=.06+drawer.position.z+6;extension.z=(drawer.position.z-6)/2;
  lid.rotation.z+=((s.tinOpen?1.96:0)-lid.rotation.z)*f;
  lid.position.x=-10.44+.09*Math.cos(lid.rotation.z);
  lid.position.y=.869+.09*Math.sin(lid.rotation.z);key.visible=s.tinOpen&&!s.keyFound;clothBlend+=((s.clothLifted?1:0)-clothBlend)*Math.min(1,dt*3);coverFabric.pose(clothBlend);armL.visible=armR.visible=s.clothLifted&&!s.arms;}
 sync();return {handle,aim,release,describe,act,sync,get readingBook(){return selectedBook!==null},objects:{head,body,armL,armR,key,drawer,lock,tin,lid,cloth,volume:volumes.find(b=>b.userData.bookId===books.target)}};
};
