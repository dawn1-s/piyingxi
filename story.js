'use strict';
// One source for the manuscript and the lines the apprentice can read aloud.
window.CourtStory=function({lane,scene,camera,platform,canTraverse,canStand,progress,openPanel,closePanel,save,toast}){
 const $=id=>document.getElementById(id),T=THREE;
 const verses=[
 ['一院秋声一树黄，半窗灯火待开场。','东厢旧卷寻花木，二卷三开见素娘。'],
 ['西舍残茶藏小月，东厢铜锁守霓裳。','西窗浅盘眠双鹤，揭去轻罗两袖长。'],
 ['西街惠民窗下线，朱先白次末收青。','故居戏本翻三印，月过高塔送舟行。'],
 ['南巷新风镜前转，西风北去又东来。','东街旧照听锣鼓，一鼓双板一锣开。'],
 ['西案竹为云水骨，水先云后线收梢。','身段先铺旧案旁，次安云鬓袖成双。'],
 ['素影入帷方举袖，袖翻三叠起江浪。','锣收莫急熄灯去，留取今宵一寸光。']
 ];
 const thoughts=['小时候听他念这句，我总以为秋天是有声音的。','这院里一静，倒像听得见他在哼戏。','一条胡同，师父足足写了半辈子。','我还记得，散场时街坊们都不肯走。','他那双手，从前我得踮着脚才能看清。','那年头一回看这折戏，我连眨眼都舍不得。'];
 let reading=false,after=null,visited='',steps=[],origin='',enabled=true;
 function paper(poem){
  if(!progress().letterRead&&!poem)return;
  const first=!progress().letterRead;
  if(first){progress().letterRead=true;save()}
  reading=true;
  const text=poem?'<h2>灯影留徒</h2><div class="stanzas">'+verses.map((lines,i)=>'<button data-verse="'+i+'">'+lines.join('<br>')+'</button>').join('')+'</div><div id="asideLine" aria-live="polite">轻点诗句 · 回想</div>':
  '<h2>师傅临行的话</h2><p>老先生病了，我得赶去看他。今晚街坊们要看的《水漫金山寺》，就交给你了。</p><p>你跟了我这么些年，头一回独自掌灯，心里怕是要打鼓。说实话，我头一回上场，手抖得连台下的小孩都瞧出来了。</p><p>给你留了一道考题。该说的，全写在这首诗里了。</p><p>手里拿的是几根竹杆，幕上活的是人。</p><div class="signature">师傅　<b>印</b></div>';
  openPanel('<article class="letterPage"><small>灯影胡同　·　霜降</small>'+text+'<div class="actions"><button id="turnPage" class="primary">'+(poem?'回想嘱托':'展开诗稿')+'</button><button id="foldPage">收起　Esc</button></div></article>');
  $('overlay').className='overlay manuscript';
  $('panel').scrollTop=0;
  if(poem)$('foldPage').focus({preventScroll:true});
  $('turnPage').onclick=()=>paper(!poem);
  $('foldPage').onclick=closePanel;
  $('panel').querySelectorAll('[data-verse]').forEach(b=>b.onclick=()=>{
   const i=Number(b.dataset.verse);window.readMemory?.(i);$('asideLine').textContent='「'+thoughts[i]+'」';
  });
  if(first)after='我  ·  '+window.CourtDialogue[7].text;
 }
 function onClose(){
  if(reading&&after){toast(after);after=null}
  reading=false;
 }
 function target(p){
  if(!p.letterRead)return 'letter';
  if(p.performed)return '';
  if(!p.head)return 'east';
  if((!p.body&&!p.keyFound&&!p.drawerUnlocked)||!p.arms)return 'west';
  if(!p.body)return 'east';
  if(!p.waveRig){
   for(const id of ['thread','cloud','shaft','tide'])if(!p[id])return id;
  }
  return p.assembled&&p.waveRig?'stage':'west';
 }
 const goals={letter:[-1.55,8.24],east:[6.25,3.5],west:[-6.25,3.5],stage:[-5.25,-7.75],
  thread:[-21.88,18.31],cloud:[18.76,-6.89],shaft:[27.91,38],tide:[59.16,23.63]};
 const lines={east:'我  ·  “东厢旧卷寻花木……” 他写字还是那么急。',west:'我  ·  “西窗浅盘眠双鹤……” 这句念起来倒像唱词。',stage:'我  ·  “留取今宵一寸光。” 轮到我掌灯了。'};
 const access={letter:[-1,9.25],thread:[-22,16],cloud:[24.5,-6.5],shaft:[26,38],tide:[59.5,17.5]};
 // Walk the same collision field as the avatar. No fallback segment across an obstacle.
 function clear(x,z,u,v){
  if((z>12.4||v>12.4||Math.abs(x)>11.6||Math.abs(u)>11.6)&&lane.blocked(x,z,u,v))return false;
  const n=Math.max(1,Math.ceil(Math.hypot(u-x,v-z)*16));
  for(let i=1;i<=n;i++){
   const a=x+(u-x)*(i-1)/n,b=z+(v-z)*(i-1)/n,c=x+(u-x)*i/n,d=z+(v-z)*i/n;
   if(!canTraverse(a,b,c,d))return false;
  }
  return true;
 }
 function route(x,z,goal,p){
  const room=Math.abs(x)>7&&Math.abs(x)<12&&z<9&&z> -7?x>0?'east':'west':'';
  if(!goal||room===goal||goal==='stage'&&z< -7&&Math.abs(x)<7)return [];
  let dest=access[goal]||goals[goal];
  if(room&&!p[room+'Door'])dest=[Math.sign(x)*8.5,3.5];
  else if(p.gateClosed&&z<12.4&&Math.abs(x)<12&&['cloud','thread','shaft','tide'].includes(goal))dest=[0,11.25];
  // Solve indoor paths independently of long, open street stretches.
  const outside=(a,b)=>b>12.4||Math.abs(a)>11.6;
  if(!p.gateClosed&&outside(x,z)!==outside(...dest)){
   if(outside(x,z))dest=[0,10.75];
   else if(!clear(x,z,0,11.25))dest=[0,11.25];
  }
  const [u,v]=dest;
  if(clear(x,z,u,v))return [[x,z],dest];
  // Route between the two road axes first, then use local search at gates and furniture.
  const corridor=(a,b)=>b>13.3&&b<18.2?[[a,15.75],[26,15.75]]:
   a>24.2&&a<27.8?[[26,b],[26,15.75]]:
   a>16&&a<24.2&&Math.abs(b+6.5)<3.5?[[22,-6.5],[26,-6.5],[26,15.75]]:
   b>18.2&&Math.abs(a-59.5)<3.2?[[59.5,20],[59.5,15.75],[26,15.75]]:
   [[0,11.25],[0,15.75],[26,15.75]];
  if(Math.hypot(u-x,v-z)>9&&(z>13||v>13||Math.abs(x)>12||Math.abs(u)>12)){
   const path=[[x,z],...corridor(x,z),...corridor(u,v).reverse(),dest],out=[path[0]];
   for(let i=0;i<path.length-1;){
    let j=path.length-1;
    while(j>i&&!clear(...path[i],...path[j]))j--;
    if(j===i)break;
    out.push(path[j]);i=j;
   }
   if(out.at(-1)===dest)return out;
   // Keep a reachable prefix while leaving a furnished room.
   if(out.length>1&&Math.hypot(out.at(-1)[0]-x,out.at(-1)[1]-z)>4)return out;
  }
  const heap=[],cost=new Map();
  function push(a,b,g,parent){
   const key=a*4096+b;
   if((cost.get(key)??Infinity)<=g)return;
   cost.set(key,g);
   const q={a,b,g,parent,key,f:g+1.13*Math.hypot(a-u,b-v)};
   let i=heap.length;
   while(i&&heap[(i-1)>>1].f>q.f){heap[i]=heap[(i-1)>>1];i=(i-1)>>1}
   heap[i]=q;
  }
  function pop(){
   const q=heap[0],t=heap.pop();
   if(heap.length){
    let i=0;
    while(2*i+1<heap.length){
     let j=2*i+1;if(heap[j+1]?.f<heap[j].f)j++;
     if(heap[j].f>=t.f)break;
     heap[i]=heap[j];i=j;
    }
    heap[i]=t;
   }
   return q;
  }
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const a=(Math.round(x*4)+i)/4,b=(Math.round(z*4)+j)/4;
   if(clear(x,z,a,b))push(a,b,Math.hypot(a-x,b-z),null);
  }
  while(heap.length&&cost.size<32000){
   const q=pop(),{a,b,g}=q;
   if(g>cost.get(q.key))continue;
   if(a===u&&b===v){
    let path=[];
    for(let t=q;t;t=t.parent)path.push([t.a,t.b]);
    path.push([x,z]);path.reverse();
    const out=[path[0]];
    for(let i=0;i<path.length-1;){
     let j=Math.min(i+32,path.length-1);
     while(j>i&&!clear(...path[i],...path[j]))j--;
     if(i===j)return [];
     out.push(path[j]);i=j;
    }
    return out;
   }
   for(const dx of [-.25,0,.25])for(const dz of [-.25,0,.25]){
    const c=a+dx,d=b+dz,r=g+(dx&&dz ? .3535534 : .25);
    if((!dx&&!dz)||(cost.get(c*4096+d)??Infinity)<=r)continue;
    if((b>12.4||Math.abs(a)>11.6)&&lane.blocked(a,b,c,d))continue;
    if(!canTraverse(a,b,c,d)||!canStand((a+c)/2,(b+d)/2))continue;
    if(dx&&dz&&(!canStand(a,d)||!canStand(c,b)))continue;
    push(c,d,r,q);
   }
  }
  return [];
 }
 const pixels=new Uint8Array(64*64*4);
 for(let i=0;i<4096;i++){
  const r=((i%64-31.5)**2+((i>>6)-31.5)**2)/1024;
  pixels.set([255,218,134,Math.round(255*Math.min(1,Math.exp(-110*r)+.32*Math.exp(-8*r))*(1-Math.min(1,r)))],i*4);
 }
 const glow=new T.DataTexture(pixels,64,64);glow.magFilter=T.LinearFilter;glow.needsUpdate=true;
 const trail=new T.Group();trail.name='courtyard-golden-route';trail.visible=false;scene.add(trail);
 const motes=Array.from({length:13},(_,i)=>{
  const o=new T.Sprite(new T.SpriteMaterial({map:glow,depthTest:true,depthWrite:false,transparent:true,toneMapped:false,blending:T.AdditiveBlending}));
  o.scale.setScalar(.105+.06*Math.sin(i*8)**2);trail.add(o);return o;
 });
 const arrow=$('turnGuide');

 function tick(now,show,yaw){
  const p=progress(),goal=target(p),{x,z}=camera.position;
  trail.visible=false;arrow.hidden=true;
  if(!show||!goal)return;
  if(p.letterRead&&visited!==goal&&((goal==='east'&&x>7&&x<12||goal==='west'&&x< -7&&x> -12)&&z<9&&z> -7||goal==='stage'&&Math.abs(x)<6&&z< -6.6&&z> -12)){
   visited=goal;
   if($('toast').style.opacity!=1)toast(goal==='west'&&p.head&&p.body&&p.arms?'我  ·  “西案竹为云水骨……” 那年我才刚够得着案沿。':goal==='west'&&p.arms?'我  ·  “西舍残茶藏小月。” 他倒是爱写月亮。':goal==='east'&&p.head?'我  ·  “东厢铜锁守霓裳。” 这两个字，他还描了一遍。':lines[goal]);
  }
  if(!enabled)return;
  if((goal==='east'&&x>7||goal==='west'&&x< -7)&&Math.abs(x)<12&&z<9&&z> -7||goal==='stage'&&z< -7&&Math.abs(x)<7){origin='';return}
  const [gx,gz]=goals[goal],range=Math.hypot(gx-x,gz-z);
  const cutoff=goal==='letter'?1.65:goal==='west'||goal==='east'||goal==='stage'?1.05:3.35;
  if(range<=cutoff||goal==='cloud'&&x<24&&x>16&&Math.abs(z+6.5)<3.5||goal==='tide'&&z>18.4&&Math.abs(x-59.5)<3.5)return;
  const key=[goal,p.eastDoor,p.westDoor,p.gateClosed,p.drawerOpen].join('/');
  if(key!==origin||!steps.length&&now-last>550||steps.length&&now-last>250&&
    (Math.hypot(x-steps[0][0],z-steps[0][1])>5||steps[1]&&Math.hypot(steps[1][0]-x,steps[1][1]-z)<.65)){
   origin=key;last=now;steps=route(x,z,goal,p);
  }
  while(steps.length>2&&Math.hypot(steps[1][0]-x,steps[1][1]-z)<4&&clear(x,z,...steps[2]))steps.splice(1,1);
  if(steps.length<2)return;
  const t=now*.001;
  let a=x,b=z,len=0;
  const pieces=[];
  for(let i=1;i<steps.length&&len<4.6;i++){
   const [u,v]=steps[i],l=Math.hypot(u-a,v-b);
   if(l<.001)continue;
   const dx=(u-a)/l,dz=(v-b)/l,n=Math.min(l,4.6-len);
   if(!clear(a,b,a+dx*n,b+dz*n)){if(now-last>300)origin='';break}
   pieces.push({a,b,dx,dz,start:len,end:len+n});len+=n;a=u;b=v;
  }
  motes.forEach((o,i)=>{
   o.visible=false;
   const phase=i*2.4,dist=2.45+.82*Math.sin(phase+t*.86)+.43*Math.sin(t*1.6-i);
   const d=dist*Math.min(1,len/3.75),seg=pieces.find(s=>s.end>=d);
   if(!seg||d<.65)return;
   const m=d-seg.start,offset=.23*Math.sin(phase+t*.81)+.09*Math.sin(2*t+i);
   const cx=seg.a+m*seg.dx,cz=seg.b+m*seg.dz,xx=cx+offset*seg.dz,zz=cz-offset*seg.dx;
   const fade=Math.min(1,(Math.hypot(xx-gx,zz-gz)-cutoff)/1.25,(range-cutoff)/1.7,(len-1)/1.2);
   if(fade<=0||!clear(cx,cz,xx,zz)||!clear(x,z,xx,zz))return;
   o.position.set(xx,platform.height(xx,zz)+1.16+.18*Math.sin(t*1.25+phase)+.075*Math.cos(t*2.17-i),zz);
   o.material.opacity=fade*(.57+.26*Math.sin(t*2.1+phase));o.visible=trail.visible=true;
  });
 }
 let last=-Infinity;
 function reset(){visited='';origin='';after=null;reading=false;steps=[]}
 function toggle(){enabled=!enabled;toast(enabled?'微光已开启':'微光已收起')}
 return {tick,reset,paper,onClose,toggle,target,route,get reading(){return reading}};
};
