'use strict';
window.CourtChest=function({progress,openPanel,closePanel,read,source,take,notes,audio}){
 const $=s=>document.getElementById(s),J=window.Jinshan;
 const items={
  letterRead:['灯影留徒','诗稿','师傅临出门递来的诗稿。纸上有六段诗，墨还没干透。'],
  keyFound:['小铜钥匙','随身物件','铜环已经磨亮，钥匙齿上还沾着一点茶末。'],
  head:['头件','影人零件','白素贞的侧脸与凤冠。眉眼以细线勾出，簪花下缀着几串珠子。'],
  body:['身段','影人零件','裙摆的花叶之间透出灯色，腰带上留有连接的孔眼。'],
  arms:['双袖','影人零件','两片袖臂各有肘节。转动竹杆时，手腕先走，袖梢随后才落。'],
  thread:['蜡线','合景用料','细线搓过蜡，不易松散。线头还绕在木轴上。'],
  cloud:['云头片','合景用料','连绵的云纹刻在赭色景片上，卷曲的边缘能透过灯光。'],
  shaft:['细竹杆','合景用料','竹节磨得光滑，拿在手里很轻。'],
  tide:['水纹片','合景用料','青色波峰层层交叠。迎着光，能看见刻出来的浪花。'],
  waveRig:['云水景杆','合景成品','用蜡线把两层景片固定在竹架上，抬杆时能同时带动云和水。'],
  assembled:['白素贞','影人成品','头件、身段与一对袖臂接好了。灯下试杆时，她终于抬起了头。'],
  scenery:['水纹景片','舞台陈设','试光完成，景片已装在影窗后。']
 };
 const order=Object.keys(items),illustrations={};
 function art(key){
  if(illustrations[key])return illustrations[key];
  const svg=body=>'<svg viewBox="0 0 120 108" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
  const paper='<g transform="rotate(9 60 54)" stroke="#64311d" stroke-width="1.6"><path d="M22 13H96V96H22Z" fill="#c09155"/><path d="M26 10H92L96 89L25 94Z" fill="#ffe8ac"/><path d="M31 16H86V84L31 87Z" fill="none" stroke="#ba7141"/><path d="M78 23V68M70 22V77M62 23V56M53 23V67M45 22V53M38 23V49" stroke-dasharray="4 3" stroke-width="3"/><path fill="#bf3a24" stroke="#de7040" d="M35 66H47V79H35Z"/><path d="M37 69H44V76H41V72" stroke="#ffcb8f" fill="none"/></g>';
  const brass='<g transform="rotate(-38 60 54)" fill="#efb557" stroke="#603216" stroke-width="2"><path d="M54 39H65V99H54V92H44V85H50V79H43V73H54Z"/><path d="M59 55V95" stroke="#fff1af"/><path fill-rule="evenodd" d="M59 6a22 22 0 1 1-.01 0M59 14a14 14 0 1 0 .01 0"/><path d="M41 28Q44 9 62 10" stroke="#fff3bb" fill="none" stroke-width="3"/><path d="M50 47H69V54H50Z"/></g>';
  const wax='<g transform="rotate(24 60 54)" stroke="#4a2019" stroke-width="2"><path fill="#9b2d1a" d="M37 24H82V85H37Z"/><path fill="#c78a49" d="M29 15H90V26H29ZM29 81H90V92H29Z"/><ellipse cx="59" cy="15" rx="30" ry="6" fill="#edba74"/><ellipse cx="59" cy="15" rx="7" ry="3" fill="#623219"/><path fill="none" stroke="#ee6e39" d="M37 31L82 39M37 36L82 44M37 41L82 49M37 46L82 54M37 57L82 63M37 62L82 68M37 67L82 73M37 72L82 78M37 56L82 32"/><path fill="none" stroke="#e35c38" stroke-width="3" d="M62 63Q96 37 100 66T109 85"/></g>';
  const bamboo='<g transform="rotate(35 60 54)"><path d="M57 4H65V105H57Z" stroke="#573017" fill="#cd813c"/><path d="M60 5V103" stroke="#ffe6a4" stroke-width="2"/><path d="M56 22H66M56 54H66M56 88H66" stroke="#76341a" stroke-width="4"/><path d="M56 21H66M56 53H66M56 87H66" stroke="#ffc373" stroke-width="1.2"/></g>';
  const cloud='<path d="M8 62Q4 36 29 38Q34 20 48 34Q65 8 80 34Q102 29 97 47Q115 45 111 62Z" fill="#c65b26" stroke="#602116" stroke-width="2"/><path d="M15 54Q17 43 30 47Q31 59 22 51M37 48Q44 60 57 48Q51 25 69 32Q85 45 68 48Q61 47 65 40M77 55Q96 37 104 56M15 59H105" stroke="#ffe4a3" stroke-width="3" fill="none"/>';
  const water='<path d="M5 64Q30 64 23 33Q48 31 46 55Q66 46 58 25Q78 27 82 50Q96 53 101 34Q117 49 112 77H5Z" fill="#167875" stroke="#153c37" stroke-width="2"/><path d="M11 68Q30 65 30 41Q46 48 36 61Q69 54 66 34Q79 40 73 55Q91 64 104 45M18 74Q60 68 65 57Q92 73 108 55" fill="none" stroke="#ffe3a2" stroke-width="3"/>';
  const rig='<path d="M61 46V103M7 58H112" stroke="#c5843c" stroke-width="7"/><g transform="translate(0 -10)">'+cloud+'</g>'+water+'<path d="M51 79L68 85M51 84L67 77" stroke="#d84f29" stroke-width="4"/>';
  const stage='<path d="M8 18H112V85H8Z" fill="#ffe3ac"/><path d="M6 20H114M8 86H112M12 17V97M108 17V97" stroke="#9e4829" stroke-width="7"/><g transform="translate(12 18) scale(.79)">'+water+'</g>';
  const inner={letterRead:paper,keyFound:brass,thread:wax,shaft:bamboo,cloud,tide:water,waveRig:rig,scenery:stage};
  const frag=(k,view)=>J.fragment(k).replace(/viewBox="[^"]+"/,'viewBox="'+view+'"');
  let pic;
  if(key==='assembled')pic=J.screenCutout();
  else if(key==='head')pic=frag('head','-70 -117 116 188');
  else if(key==='body')pic=frag('body','-138 -18 205 272');
  else if(key==='arms')pic=svg([[-12,-13],[35,-10]].map(([x,y],i)=>'<g transform="translate('+x+' '+y+') rotate('+(i?13:-13)+' 60 54)">'+frag(i?'left':'right','-30 -14 60 188').replace('<svg ','<svg x="24" y="15" width="70" height="100" ')+'</g>').join(''));
  else pic=svg(inner[key]);
  return illustrations[key]=pic;
 }
 function open(){
  const p=progress(),owned=order.filter(k=>p[k]),entries=Object.entries(notes).filter(([k])=>p[k]);
  const grid=order.map((k,i)=>'<button class="caseSlot'+(p[k]?' filled':'')+'" data-item="'+k+'" aria-label="'+(p[k]?items[k][0]:'空格 '+(i+1))+'" '+(p[k]?'':'disabled')+'>'+(p[k]?'<span class="caseArt">'+art(k)+'</span><span>'+items[k][0]+'</span>':'<i></i>')+'</button>').join('');
  openPanel('<article class="caseInner"><div class="caseTitle"><div><h2>随身戏箱</h2><small>已收录　'+owned.length+' / '+order.length+'</small></div><button id="close" aria-label="收起戏箱">收起　×</button></div><div class="caseLayout"><div class="slotGrid" role="group" aria-label="物品格">'+grid+'</div><section id="detail56" aria-live="polite"></section></div><div class="caseFoot"><button id="readMail">临行嘱托</button><button id="readVerse">重读诗稿</button><button id="memories56">胡同手记　'+entries.length+'</button><button id="sources">选材依据</button></div></article>');
  $('overlay').className='overlay case56';$('close').onclick=closePanel;
  const buttons=Array.from($('panel').querySelectorAll('[data-item]'));
  function choose(k){
   const [title,kind,story]=items[k];
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.item===k)));
   const inHand=['keyFound','head','body','arms'].includes(k);
   const action=k==='letterRead'?'展开诗稿':inHand?'拿在手中':'放大细看';
   const where=(['tide','thread','shaft','cloud'].includes(k)&&p.waveRig?' · 已合景':['head','body','arms'].includes(k)&&p.assembled?' · 已拼装':k==='keyFound'&&p.drawerUnlocked?' · 已开锁':'');
   $('detail56').innerHTML='<div class="showArt">'+art(k)+'</div><small>'+kind+where+'</small><h3>'+title+'</h3><p>'+story+'</p><button id="take56">'+action+'</button>';
   $('take56').onclick=()=>{
    if(inHand)return take(k);
    if(k==='letterRead')return read(true);
    const zone=$('detail56');zone.classList.toggle('enlarged');$('take56').textContent=zone.classList.contains('enlarged')?'收回':'放大细看'
   };
  }
  for(const b of buttons)if(!b.disabled){
   b.onclick=()=>{audio.hit(3);b.focus({preventScroll:true});choose(b.dataset.item)};
   b.onkeydown=e=>{
    const delta={ArrowLeft:-1,ArrowRight:1,ArrowDown:4,ArrowUp:-4}[e.key];if(!delta)return;
    let n=buttons.indexOf(b);
    for(let j=0;j<buttons.length;j++){
     n=(n+delta+buttons.length)%buttons.length;
     if(!buttons[n].disabled){buttons[n].focus();choose(buttons[n].dataset.item);break}
    }
    e.preventDefault()
   };
  }
  $('readMail').onclick=()=>read(false);$('readVerse').onclick=()=>read(true);
  $('sources').onclick=source;
  $('memories56').onclick=()=>{
   buttons.forEach(b=>b.setAttribute('aria-pressed','false'));
   $('detail56').innerHTML='<h3>胡同手记</h3><div class="caseNotes">'+(entries.length?entries.map(([k,[title,a,b,name]])=>'<details><summary>'+name+'</summary><p>'+a+'</p><p>'+b+'</p></details>').join(''):'<p>在胡同里读过的手记会收在这里。</p>')+'</div>'
  };
  const first=owned.includes('assembled')?'assembled':owned.at(-1);if(first){choose(first);buttons[order.indexOf(first)].focus({preventScroll:true})}
 }
 return {open}
};
