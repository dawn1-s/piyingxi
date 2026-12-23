'use strict';
window.startCourtyard=function(){

// jinshan.js
'use strict';
// Coordinates are in the leather plane. Every perforation is an actual even-odd cut.
window.Jinshan=(()=>{
 const ink='#321916',wine='#9c211b',gold='#d88821',sea='#12655d',ivory='#fff3cf',black='#211719';
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const group=(tf,art,style='')=>`<g transform="${tf}" ${style}>${art}</g>`;
 const path=(d,fill='none',s=ink,w=1.35,extra='')=>`<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}" fill-rule="evenodd" ${extra}/>`;
 const line=(d,s=ink,w=1)=>path(d,'none',s,w);
 const dot=(x,y,r,c=gold,s=ink,w=.75)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
 const pin=(x,y)=>dot(x,y,4.6,'#79301b')+dot(x,y,3.3,'#e49a39')+dot(x,y,1.5,'#331b16')+dot(x-1,y-2,.65,ivory,'none');
 const wrap=inner=>`<g stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
 const svg=(view,inner)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}">${wrap(inner)}</svg>`;
 const round=n=>+n.toFixed(2),at=(x,y,angle,r)=>[round(x+Math.sin(angle)*r),round(y-Math.cos(angle)*r)].join(' ');
 function lotus(x,y,r,n=8,tip=.9){
  return repeat(n,i=>{
   const a=2*Math.PI*i/n,f=(o,t)=>at(x,y,a+o*Math.PI/n,r*t);
   return 'M'+f(0,.24)+'Q'+f(-1.18,.64)+' '+f(0,tip)+'Q'+f(1.18,.64)+' '+f(0,.24)+'Z';
  });
 }
 const drops=(x,y,n,dx,dy,a=1.45,b=2.3)=>repeat(n,i=>`M${x+i*dx-a} ${y+i*dy}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0Z`);
 const bloom=(x,y,r,c,d=gold)=>group(`translate(${x} ${y}) scale(${r/10})`,repeat(8,i=>path('M0 0Q-6-8 0-10Q6-8 0 0Z',c,ink,.6,`transform="rotate(${45*i})"`))+dot(0,0,3.2,d));
 const swirl=(x,y,s,c)=>group(`translate(${x} ${y}) scale(${s})`,path('M-13 7C-16-2-6 1-8-8Q-3-6-4-1C2-14 16-5 9 2C6 6 0 1 5-2C1 3 12-1 6-4Q0-6-2 4Q4 8 14 4Q10 10-13 7Z',c,ink,.75));
 function parts(k){
  const G=k==='g',Q=k==='q',a=G?'#98271a':Q?'#137b66':'#f5e9bf',b=G?'#214045':Q?'#0e4853':'#245968',c=G?'#d27b28':Q?'#9eba65':'#ab3b28';
  const pearl=(x,y,n,dx=0,dy=4)=>repeat(n,i=>dot(x+dx*i,y+i*dy,1.78,i%3===0?gold:ivory,ink,.6));
  const jewel=(x,y,r)=>bloom(x,y,r,G?gold:ivory)+dot(x,y,r*.38,wine)+dot(x,y,r*.17,gold);
  const locks=path('M-12-11Q-16-29-33-40C-54-60-35-81-16-78C-29-95-9-108 1-91L4-80Q20-79 29-65C18-66 13-53 4-54L-3-32Z',black)+
   repeat(6,i=>line(`M${-26+i*2}-71Q${-49+i*2}-55 ${-16+i}-34`,'#b97732',.65));
  const cheek=G?path('M-9 7L-10-40L2-65Q22-74 27-62Q29-55 26-50Q27-46 33-41Q35-39 28-39L27-36L29-34L27-32L28-31L26-29Q27-23 22-22Q16-22 8-27Q6-12 11 7Z','#c54b27',ink,1.5):
   path('M-10 6L-11-42L1-64C10-72 24-69 26-61Q27-56 25-51Q25-47 30-42Q31-40 26-40L25-37Q26-36 25-34L24-31C26-27 22-24 19-24Q13-24 7-29Q5-11 10 6Z'+
   'M4-55Q15-62 23-60L23-57Q14-58 4-54Z','#f6c381',ink,1.09)+
   line('M22-41Q24-39 26-40','#bd592e',.62);
  const eyes=G?
   path('M1-57L16-55L29-61L26-52L10-47L2-39L-8-46ZM7-36Q16-49 29-44L25-37L17-32Z',black)+dot(19,-43,5.7,ivory)+dot(20,-43,3,ink)+line('M4-31Q12-37 18-35M1-52L-5-66M6-57L3-69',ivory,1.7):
   path('M2-58Q12-62 25-55Q12-58 1-55ZM3-53Q11-48 24-48Q13-42 3-53Z',black,black,.65)+line('M8-49L22-47',ivory,1.2)+dot(18,-47,1.55,black)+path('M20-34Q22-34 24-35Q26-36 26-34Q25-31.6 23-32Z','#af1e21','#8d1d1e',.43)+line('M21-34L25-34','#782219',.39)+line('M-2-41Q1-47-4-48Q-9-50-6-42','#983618',1)+dot(11,-55,.9,wine);
  const crown=G?
   path('M-39-58Q-51-70-48-90L-30-84Q-35-103-20-112L-9-103Q-3-118 6-119L17-96Q27-106 34-103Q39-84 28-72L12-64Z'+lotus(1,-86,13)+sprig(-19,-97,8,-.26)+sprig(3,-107,6,.22)+sprig(25,-91,7,-.15)+sprig(-36,-76,6,.25),b,ink,.78)+
   line('M-41-69Q-57-93-31-81Q-26-68-24-93Q-23-106-17-104M-11-95Q-6-108 4-114Q16-105 15-96T29-98M17-80Q31-75 33-95',gold,1.22)+
   path('M-15-83Q-10-99-2-95L4-100L7-94Q13-96 18-87L10-79L2-76L-5-80Z'+lotus(2,-87,8,6),gold,ink,.74)+
   dot(2,-87,2,wine)+
   repeat(5,i=>bloom(-28+i*14,-83-18*Math.sin(i*.76),7.4,wine))+path('M-41-64L4-77L32-69L20-60L-22-57Z'+drops(-27,-65,9,6,-.38),gold,ink,.85)+
   path('M-27-60Q-64-63-81-29Q-41-26-24-38Z'+sprig(-46,-43,8,.48)+sprig(-61,-39,6,.44),wine,ink,.8)+line('M-32-53Q-61-50-74-32M-67-32Q-38-33-29-41',gold,1.15):
   // Pierced phoenix comb. The feathers and eye are cut through the same outline.
   path((Q?
    'M-43-61Q-59-71-58-94Q-47-86-41-85Q-46-96-40-105Q-22-104-15-87Q-8-105 5-101L5-91Q22-97 26-83L20-70L26-62Q-12-76-43-61Z':
    'M-41-59Q-63-69-61-90Q-55-84-45-85Q-55-92-54-104Q-38-99-32-95Q-34-105-28-111Q-18-105-14-94Q-4-114 11-107L5-99Q13-101 18-96Q23-88 13-84Q22-85 29-76L17-64Z')+'M-47-77Q-40-74-32-76Q-42-68-47-77ZM-18-83Q-13-88-8-88Q-10-83-18-83Z',b,ink,.76)+
   path((Q?
    'M-44-65Q-53-73-55-89L-36-79Q-40-89-38-101Q-21-93-24-82Q-8-94-1-98L-3-85Q5-89 19-88L15-73Z':
    'M-41-64Q-57-72-58-85Q-40-75-25-81Q-40-85-50-100Q-33-96-22-86L-27-107Q-17-98-18-86Q-11-99 5-105Q-3-90-11-87Q1-96 12-95Q20-91 10-86L0-84Q19-83 24-75L16-71Z')+
    'M-47-77Q-40-74-32-76Q-42-68-47-77ZM-18-83Q-13-88-8-88Q-10-83-18-83Z',gold,ink,.68)+
   line(Q?'M-34-95Q-25-88-31-83M-49-82L-41-76M-23-80L-6-93':'M-42-94Q-36-88-29-87M-23-100L-21-89M-5-98L-13-89M-54-80Q-48-71-39-70',wine,1.2)+
   path('M-27-73C-12-75-13-91 3-92Q13-93 14-86L22-82L13-83C0-91 1-74-12-70Z'+
    'M-15-75Q-6-88 0-88Q-7-79-15-75Z',Q?'#7ead57':'#faf0bd',ink,.88)+
   dot(9,-88,2,wine)+dot(9.4,-88.5,.55,ivory,'none')+
   path('M-43-68Q-12-90 25-69L27-61Q-12-75-38-56Z'+drops(-30,-68,4,5,-1.36,1.34,2.2)+drops(-8,-72,6,5,.87,1.35,2.14),wine,ink,.83)+
   line('M-40-62Q-8-78 24-64',gold,1)+
   repeat(5,i=>{const x=-33+i*11.8,y=-72-7*Math.sin(.79*i);return jewel(x,y,i===2?6.4:4.65)})+
   pearl(-31,-61,11,4.7,-.26)+line('M-33-58Q-17-69 19-63',ivory,.76)+
   group('translate(-9 -46)',line('M0 0L-1 19M-2 12L-4 20M2 12L2 20',gold,.85)+pearl(0,3,3)+
    path('M-1 12Q8 20-1 24Q-9 20-1 12ZM-1 16Q2 20-1 21Q-4 20-1 16Z',sea,ink,.6)+dot(-1,24.6,1.45,wine),'data-b="tassel"')+
   bloom(-18,-55,8,c)+jewel(-9,-46,5.6);


  const beard=path('M-3-35Q13-45 35-30L39-25L25-27Q62 5 45 48Q44 27 31 18L36 38L24 23L24 43Q-6 9-3-35Z',black)+repeat(7,i=>line(`M${2+i*3}-25Q${3+i*6} 3 ${19+i*4} ${24-i*2}`,'#ac5b31',.64));
  const plumes=repeat(2,i=>group(`rotate(${i*9} -15 -91)`,path('M-12-91C-56-138-122-138-176-74Q-157-107-133-116C-66-145-25-114-12-91Z',b,ink,1)+repeat(11,j=>line(`M${-39-j*10} ${-112-10*Math.sin(j*.32)}l-4 -7`,j%2?wine:gold,2))));
  const braid=path(Q?'M-31-58Q-31-24-57-2T-47 51Q-49 16-31 1T-21-58Z':'M-30-58Q-28-31-48-3T-43 68Q-48 27-28 8T-19-58Z',black)+line('M-25-46C-19-8-64-5-46 46','#bd7436',.85)+
   repeat(Q?2:4,i=>pearl(-36+i*4,-61,8+i,.05,4)+dot(-36+i*4,-29+i*4,2.4,wine));

  const head=locks+cheek+eyes+crown+(G?group('translate(-12 -91)',group('translate(12 91)',plumes),'data-b="plume"')+group('translate(9 -30)',group('translate(-9 30)',beard),'data-b="beard"'):group('translate(-29 -57)',group('translate(29 57)',braid),'data-b="braid"'));
  // Narrow negative cuts flank the pleats and leave solid bridges between rosettes.
  const back=path('M-17 76Q-42 115-84 90Q-107 77-131 115L-118 109L-110 119Q-101 96-83 107Q-32 136-13 89Z'+drops(-97,96,7,10,2),b,ink,1)+line('M-124 109Q-104 82-79 99T-20 91',gold,1.1);
  const skirtBase='M-23 74C-36 126-39 177-77 207L-77 217Q-7 237 52 218L27 119Q22 96 17 74Z';
  // Continuous tendrils with bridges of leather between the paired leaves.
  function sprig(x,y,r,tilt){
   const p=(a,b)=>round(x+r*(a+b*tilt))+' '+round(y+r*b);
   return 'M'+p(0,.65)+'C'+p(-.9,.38)+' '+p(-1,-.48)+' '+p(-.94,-.92)+'Q'+p(-.19,-.44)+' '+p(0,.65)+'Z'+
    'M'+p(.18,.91)+'Q'+p(.38,-.1)+' '+p(.91,-.24)+'Q'+p(.97,.63)+' '+p(.18,.91)+'Z'+
    'M'+p(.14,-.04)+'Q'+p(-.28,-.48)+' '+p(.15,-1.05)+'Q'+p(.7,-.54)+' '+p(.14,-.04)+'Z';
  }
  let skirt=path(skirtBase+
   sprig(-18,102,6,-.1)+lotus(-22,124,9,7)+sprig(-26,145,8,-.15)+lotus(-32,168,10,7)+sprig(-41,192,9,-.42)+
   sprig(13,100,6,.15)+lotus(18,122,8,6)+sprig(21,144,7,.22)+lotus(25,166,9,6)+sprig(30,190,9,.18)+
   repeat(4,i=>sprig(-2,105+i*26,6+i*.4,0)+drops(-2,118+i*26,1,0,0,2,3))+
   'M-25 154Q-25 177-33 186Q-25 182-25 154ZM37 168L45 199Q38 188 37 168Z',a,ink,.71);
  skirt+=path('M-10 84C-12 125-13 180-29 208L-21 210Q-10 176-10 84ZM4 87L17 210L12 210Z',b,ink,.65)+
   line('M-19 84Q-25 102-30 117Q-34 133-31 137M-13 120Q-11 135-20 147C-26 156-17 163-22 175M13 118C9 132 24 129 28 142M12 146Q22 154 16 165T26 199',c,1.1)+
   repeat(2,i=>dot(-22-10*i,124+i*44,2.2,c)+dot(18+7*i,122+i*44,2.2,gold))+
   repeat(3,i=>group('translate(-2 '+(118+26*i)+')',path('M-4 0Q-3-7 0-5Q4-7 4 0Q2 6 0 5Q-4 6-4 0ZM-2 0Q0-6 2 0Q0 6-2 0Z',c,ink,.54)))+
   path('M-72 204Q-9 221 49 206L53 220Q-13 239-79 217Z'+repeat(13,i=>sprig(-69+i*9.55,212.5+8.5*Math.sin(i*.25),4.1,i%2?.22:-.16)),b,ink,.68)+
   line('M-71 206Q-5 223 49 207M-77 216Q-9 236 52 218',gold,1.25);



  const scaleRows=(n,m,x,y,step)=>repeat(n,i=>repeat(m,j=>group(`translate(${x+(j+.5*(i%2))*step} ${y+i*step*.76})`,path('M-5 0H5V5L0 9L-5 5ZM-3 2H3L0 6Z',i%2?b:wine,ink,.65))));
  if(G)skirt=path('M-28 69L26 71L55 130L37 148L43 207L1 212L-3 158L-19 213L-57 204L-44 155L-63 145Z'+lotus(-29,129,17)+lotus(19,126,15),b)+
    scaleRows(5,5,-24,86,10)+
    path('M-27 85L-7 87L-23 162L-67 153Z'+sprig(-37,137,12,-.4)+drops(-56,147,5,6,1,1.8,2.2),wine,ink,.85)+
    path('M10 85L28 85L59 149L22 159Z'+sprig(34,134,11,.3)+drops(27,151,5,6,-1.15,1.6,2.1),wine,ink,.85)+
    group('translate(-38 109) rotate(20)',swirl(3,2,.8,gold))+swirl(26,107,.81,gold)+
    repeat(2,i=>group(`translate(${i?18:-30} 174) rotate(${i?-6:11})`,path('M-15-16H15L18 36H-16Z'+lotus(0,5,13),a)+swirl(0,23,.95,gold)));
  const vest=path('M-19-9Q-5-1 11-10L32 13Q38 25 26 37L19 81L-23 83L-31 46Q-48 12-19-9Z'+lotus(-4,44,17,Q?6:10)+
    'M-24 32L-17 62L-24 52ZM18 30L13 54L22 39ZM-8 63L5 62L0 69Z',a,ink,1.06)+
    path('M-27 0L-16-11L28 14L24 24Z'+drops(-16,-3,8,5,2.9,1.25,2.05),b,ink,.86)+
    path('M-16 4Q-37 16-28 32L-18 27L-5 30L0 20L17 24L25 34L32 23Q23 17 4 16Z'+lotus(-11,17,8,6),c,ink,.8)+
    bloom(-4,44,6,c)+pin(-12,20)+pin(13,20)+pin(0,0);
  const belt=path('M-25 68L23 67L26 81L-26 84Z'+drops(-19,76,8,5,.0,1.5,3.5),c)+bloom(0,75,9,gold,b);
  const brocade=G?group('translate(0 44)',path('M-23-9L0-16L22-9L17 11L0 21L-18 12Z'+lotus(0,1,13),b,gold,1.4)+bloom(0,1,4,gold)):
    line('M-65 204Q-45 180-43 161M-7 92Q-16 206-9 208L6 209M6 90L21 206',c,.84);
  const body=group('translate(-18 80)',group('translate(18 -80)',back),'data-b="sash"')+
    group(Q?'translate(0 12) scale(.82 .94)':'scale(1)',skirt+(G?'':brocade),'data-b="panels"')+vest+(G?brocade:'')+belt;
  const mainSleeve=path('M-15 1Q-2-19 16 0L20 61Q1 76-18 65Z'+lotus(0,30,15,8)+drops(-11,53,6,4,0),a,ink,1.1)+
    (G?scaleRows(3,3,-11,15,9):bloom(0,30,5,c))+
    path('M-18 5Q1-17 18 6L21 21Q10 12 3 18L-4 12L-20 19Z'+drops(-12,8,6,5,-.2),b)+
    line('M-16 47L19 45M-16 58L19 56',c,2.5)+pin(0,0);
  const hand=G?path('M-7 69V88Q9 96 11 84V69Z','#d76e37')+line('M-6 80H10M-6 84H10'):
   path('M-6 65L-5 78L-9 95Q-7 98-5 94L0 86L-1 102Q0 106 2 101L5 86L6 96Q9 100 10 93L10 84L13 88Q16 88 15 84L7 74L6 65Z','#f4b778',ink,1.05)+line('M-2 83Q0 78 7 81',wine,.8);
  const upper=Q?group('scale(.8 1)',mainSleeve):mainSleeve;
  const cuff=path('M-14 0Q-3-14 13-2L24 64Q7 78-24 71L-17 45Z'+(G?lotus(0,25,14,8):
    sprig(-8,21,5.4,-.13)+sprig(7,20,5,.14)+
    'M-2 22Q-7 15 0 8Q4 17-2 22ZM-2 30Q-5 36-14 32Q-9 29-2 30ZM1 30Q8 28 14 31Q8 37 1 30ZM0 33Q-5 40 0 43Q5 40 0 33ZM-6 36Q-13 35-15 42Q-8 42-6 36ZM6 36Q12 35 15 40Q10 42 6 36Z')+drops(-13,47,7,4.3,-.4),a,ink,1.15)+
    path('M-21 53L21 48L25 66Q4 76-25 71Z'+repeat(5,i=>sprig(-17+i*8.3,63-i*1.04,3.87,.17)),b,ink,.7)+
    bloom(0,26,4.2,c)+line('M-11 7Q-22 21-11 40M11 8Q22 26 12 39',c,1.45)+line('M-19 51L19 46M-24 69Q6 72 24 64',gold,1.7)+pin(0,0);
  const lower=hand+(Q?group('scale(.79 1)',cuff):cuff);
  const foot=path('M-9-1L10 0L11 20Q27 26 32 13Q42 35 16 34L-10 34Z'+drops(-5,27,6,5,.15,1.45,2.1),G?black:c)+line('M-10 33Q26 37 33 27',ink,3.1)+line('M-8 15L9 14',gold,2.5);
  return {body,head,upper,lower,foot};
 }

 const w=parts('w');
 const tiles={body:['-135 -14 205 270',w.body+`<g transform="translate(-12 213)">${w.foot}</g><g transform="translate(12 213)">${w.foot}</g>`],head:['-68 -116 116 188',w.head],left:['-61 -16 90 184',w.upper+`<g transform="translate(0 62)">${w.lower}</g>`],right:['-61 -16 90 184',w.upper+`<g transform="translate(0 62)">${w.lower}</g>`],upper:['-25 -18 50 96',w.upper],lower:['-63 -16 90 126',w.lower],foot:['-12 -2 54 42',w.foot],robe:['-135 -14 205 250',w.body]};
 function texture(name,key='w'){
  let [v,art]=tiles[name];
  if(key!=='w'){
   const p=parts(key);
   art=p[name==='robe'?'body':name];
   if(key==='g'&&name==='head')v='-185 -170 246 230';
  }
  const c=document.createElement('canvas');c.width=512;c.height=768;
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.userData={leather:true,loaded:false,listeners:[]};
  if(typeof Image!=='undefined'){
   const im=new Image();im.onload=()=>{c.getContext('2d').drawImage(im,0,0,512,768);t.needsUpdate=true;t.userData.loaded=true;for(const fn of t.userData.listeners.splice(0))fn()};
   im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(v,art).replace('<svg ','<svg width="512" height="768" preserveAspectRatio="none" '));
  }
  return t;
 }

 const clamp=x=>Math.max(0,Math.min(1,x));
 const rad=Math.PI/180, sin=Math.sin, cos=Math.cos;
 function local(x,y,angle,dx,dy){return [x+dx*cos(angle*rad)-dy*sin(angle*rad),y+dy*cos(angle*rad)+dx*sin(angle*rad)]}
 function actor(k){
  const p=parts(k);
  const staff=group('translate(0 83)',`<g data-b="spear">${path('M-3-142H3V141H-3Z','#854420')}${repeat(3,i=>line('M-4 '+(112+i*6)+'H4',gold,3))}${group('translate(0 120)',path('M0 4Q-25-1-14-49Q-12-29-7-25L-6-42Q2-22 4-34Q13-24 14-56Q25-16 9-5L11-24L5 1Z',wine)+line('M-7-8Q-16-17-14-35M-3-4L-5-26M4-7L10-31',gold,1.2),'data-b="stream"')}${path('M0 174L-11 136L0 141L11 136ZM0 145L-3 142L0 167L3 142Z','#85918c')}${line('M0 145V168',ink,1)}</g>`);
  function arm(s){return `<g data-b="${s}">${p.upper}<g data-b="${s}e">${p.lower}${k==='g'&&s==='r'?staff:''}</g></g>`}
  const rods=['C','L','R'].map(id=>`<path data-b="rod${id}" fill="none" stroke="#361f18" opacity=".19" stroke-width="1.65"/>`).join('');
  function silk(s){return k!=='g'?`<g opacity="${s==='l'?.8:.95}"><path data-b="${s}silk" fill="#fff8e2" stroke="#77552e" stroke-width=".95"/><path data-b="${s}shade" fill="#9d7751" opacity=".25"/><path data-b="${s}gleam" fill="#fff" opacity=".78"/><path data-b="${s}hem" stroke="#9f683a" stroke-width="1" fill="none"/><path data-b="${s}fold" fill="none" stroke="#856b50" stroke-width=".75" opacity=".46"/></g>`:''}
  return `<g id="a${k}">${rods}${silk('l')}<g data-b="spin">${wrap(`<g data-b="lf">${p.foot}</g><g data-b="rf">${p.foot}</g>${arm('l')}${p.body}<g data-b="h">${p.head}</g>${arm('r')}` )}</g>${silk('r')}</g>`;
 }
 // Monotone cubic interpolation keeps each pose within its keyed travel.
 function track(keys){
  const slopes=keys.map((p,i)=>p.map((v,j)=>{
   if(!j||i===0||i===keys.length-1)return 0;
   const l=keys[i-1],r=keys[i+1],a=(v-l[j])/(p[0]-l[0]),b=(r[j]-v)/(r[0]-p[0]);
   return a*b>0?2*a*b/(a+b):0;
  }));
  return t=>{
   let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;
   const p=keys[i],q=keys[i+1],d=q[0]-p[0],f=clamp((t-p[0])/d);
   return p.map((v,j)=>v+(q[j]-v)*f*f*(3-2*f)+d*f*(1-f)*((1-f)*slopes[i][j]-f*slopes[i+1][j]));
  };
 }
 // time, x, lift, lean from ankle, chin, upper arm, forearm (absolute), far arm, far forearm, spear
 const white=track([
 [0,-175,0,0,0,-18,-76,19,-20],[1,-175,0,0,0,-18,-76,19,-20],
 [1.48,-80,0,5,-9,-41,-66,31,10],[3.25,252,0,4,-6,-35,-79,33,0],
 [4.36,436,0,6,-11,-34,-77,28,-12],[4.72,459,-3,2,3,-21,-82,13,-40],
 [5.18,451,0,-1,-6,-24,-102,11,-53],[5.73,451,0,1,1,-23,-97,10,-54],
 [6,450,-3,-3,6,-8,-81,25,-19],[6.33,455,1,5,-12,-56,-136,46,15],
 [6.64,457,0,3,-10,-72,-124,50,28],[7.62,457,0,3,-9,-69,-122,47,23],
 [8.3,451,0,-2,6,-49,-97,32,-7],[9.1,453,0,0,-1,-32,-89,22,-23],
 [10.25,464,0,2,-8,-33,-92,20,-44],[11.35,475,0,-2,-12,-42,-114,34,-13],
 [12.4,525,0,2,-4,-35,-83,39,24],[13,514,-4,-5,9,-16,-72,50,24],
 [13.31,570,6,9,-10,-83,-120,71,57],[13.56,573,5,6,-8,-78,-107,68,42],
 [14.04,544,0,-7,1,-56,-139,22,-33],[14.52,487,29,-12,-5,-111,-165,61,26],
 [14.91,462,-5,-4,6,-66,-115,24,3],[15.36,515,0,3,-6,-35,-114,30,18],
 [15.67,577,5,8,-10,-86,-93,57,34],[15.94,578,1,6,-6,-82,-90,52,26],
 [16.32,536,0,-5,11,-50,-119,17,-21],[16.72,490,-4,-7,18,-21,-64,5,-48],
 [17.16,360,-12,10,14,-17,-77,15,-39],[17.82,202,0,-2,0,-41,-111,22,-11],
 [18.9,216,0,3,-9,-52,-127,30,14],[19.65,219,0,1,-6,-37,-98,8,-55],
 [20.5,257,0,-4,7,-16,-86,31,-12],[21.25,333,0,2,-4,-32,-97,51,13],
 [22.24,519,0,2,-7,-37,-117,21,-56],[23,503,-6,-6,13,-10,-73,5,-46],
 [23.45,517,1,3,-6,-58,-110,45,11],[24.07,532,8,-3,-16,-122,-161,86,133],
 [24.52,526,4,-4,-14,-113,-157,81,121],[25.8,524,3,-3,-12,-114,-149,76,112],
 [26.3,528,0,4,3,-64,-112,45,51],[26.84,529,-4,-4,6,-32,-75,25,-23],
 [27.32,557,6,7,-17,-89,-137,64,46],[28.27,558,1,3,-10,-81,-126,56,35],
 [29.35,568,0,1,-6,-70,-113,44,19],[30.14,563,-4,-5,8,-33,-96,10,-37],
 [30.7,581,8,4,-15,-103,-151,70,127],[31.3,584,5,2,-12,-99,-144,68,118],
 [33,587,1,0,-10,-92,-129,62,103],[34,587,0,2,-5,-83,-121,53,77],
 [35.3,566,0,-2,7,-56,-88,26,-4],[36.35,559,0,0,1,-27,-93,3,-74],
 [37.7,561,0,2,6,-25,-96,0,-69],[38.42,561,0,0,-2,-31,-115,-8,-94],
 [39.28,562,-3,8,18,-27,-97,-8,-81],[40,562,-3,8,17,-27,-96,-8,-80],
 [40.68,562,0,0,-7,-31,-110,2,-81],[42,562,0,0,-4,-27,-99,2,-78]]);
 const cyan=track([
 [0,-160,0,3,0,-18,-82,33,7],[7.25,-160,0,3,0,-18,-82,33,7],
 [8.75,164,0,6,-8,-34,-93,46,10],[9.23,244,-4,3,6,-23,-67,23,-15],
 [9.57,230,0,0,-5,-47,-131,32,6],[10.84,236,0,2,-2,-39,-111,31,12],
 [11.6,214,0,-3,-15,-58,-123,45,18],[12.8,265,0,4,-5,-49,-98,54,21],
 [13.61,309,0,2,-8,-60,-137,41,17],[14.6,231,0,-6,9,-22,-86,0,-41],
 [15.65,294,0,4,-9,-58,-124,49,19],[16.6,240,-9,3,13,-17,-65,55,36],
 [16.94,290,55,12,-4,-72,-117,84,63],[17.23,460,117,18,-16,-89,-119,105,115],
 [17.6,609,34,6,-6,-90,-104,70,61],[17.8,624,-7,3,8,-72,-103,49,16],
 [18.07,605,0,-5,-7,-65,-148,50,22],[18.66,537,0,-13,10,-107,-157,54,32],
 [19.05,594,0,3,-7,-64,-103,55,32],[19.34,621,4,8,-9,-86,-95,72,56],
 [19.8,574,0,-2,-8,-52,-133,39,3],[20.13,565,0,-5,11,-17,-77,21,-13],
 [20.58,632,17,7,-11,-92,-125,68,51],[20.97,590,0,-3,3,-84,-131,34,-8],
 [21.4,477,97,-14,7,-99,-148,82,108],[21.83,271,-5,-5,11,-48,-96,32,-11],
 [22.32,235,0,2,-6,-43,-103,44,23],[23.48,249,-3,3,9,-18,-74,35,2],
 [24.54,269,6,-2,-14,-110,-159,71,84],[26.14,265,0,0,-6,-74,-122,44,13],
 [27.63,297,0,6,-4,-81,-102,57,42],[29.1,301,0,-1,-6,-63,-128,39,12],
 [30.75,308,0,0,-9,-86,-134,48,34],[33.38,309,0,1,-6,-57,-117,29,14],
 [34,318,0,5,5,-30,-73,10,-42],[34.46,321,0,6,-10,-69,-129,38,16],
 [35.55,318,0,3,-7,-65,-116,33,8],[37.6,303,0,0,6,-22,-90,0,-68],
 [38.64,303,0,0,-3,-28,-112,-5,-85],[39.44,303,-3,7,13,-27,-92,-5,-80],
 [40.18,303,-3,7,12,-27,-93,-5,-80],[41,303,0,0,-5,-27,-104,1,-79],[42,303,0,0,-3,-26,-102,1,-76]]);
 const warrior=track([
 [0,1570,0,0,0,-51,-106,41,7,-40],[9.5,1570,0,0,0,-51,-106,41,7,-40],
 [10.96,1062,21,2,-4,-62,-107,56,37,-43],[11.83,920,0,4,7,-58,-86,36,2,-59],
 [12.41,942,2,-4,-7,-27,-103,17,-73,-32],[13,971,-3,-5,6,-6,-69,20,-12,-64],
 [13.36,889,2,6,-6,-67,-95,36,-11,-91],[13.61,882,4,4,1,-71,-95,26,-27,-88],
 [14,920,3,-3,-4,-42,-111,41,-11,-132],[14.38,870,14,6,8,-75,-75,38,-26,-76],
 [14.77,908,0,3,12,-58,-63,14,-32,-54],[15.27,892,0,1,6,-30,-95,11,-35,-125],
 [15.72,910,12,-4,-11,-63,-100,54,1,-80],[16.42,944,8,-4,6,-36,-103,34,-25,-58],
 [17.35,991,0,-1,8,-54,-76,7,-63,-79],[17.82,955,0,5,2,-69,-95,37,-10,-89],
 [18.25,989,12,-5,-10,-33,-113,45,5,-125],[18.62,877,5,6,0,-77,-93,36,-4,-92],
 [19.41,970,4,-6,-9,-48,-97,21,-2,-73],[20,977,4,-4,5,-57,-94,43,9,-70],
 [20.62,999,12,-8,-8,-39,-105,39,1,-70],[21.6,914,0,4,5,-66,-75,29,-14,-87],
 [22.71,952,0,3,12,-45,-91,32,-8,-56],[24.19,969,6,-7,-15,-71,-134,77,16,-137],
 [26.55,949,0,2,4,-50,-71,40,-11,-65],[27.47,977,1,-7,-13,-63,-128,51,11,-146],
 [29.27,1017,0,-6,12,-50,-84,45,-3,-55],[30.65,1109,17,-18,-18,-91,-156,77,73,-134],
 [31.85,1550,18,-14,-3,-38,-108,66,32,-82],[42,1600,0,0,0,-32,-81,34,-4,-72]]);

 function stage(){
  const hills=repeat(12,i=>`<path d="M${i*126-160} 480q65 -${240+130*Math.sin(i*8)} 148 -45l72 100h-240Z" fill="#647d86" opacity=".115"/>`);
  const tower=repeat(7,i=>`<g transform="translate(0 ${-i*35}) scale(${1-i*.077} 1)"><path d="M-55 4V-32H55V4Z" fill="#99441f"/>${repeat(7,j=>`<path d="M${j*15-48} -3v-19h7v19" fill="#ffd575"/>`)}<path d="M-90-46Q-60-24-33-49H33Q64-25 90-46L73-25H-73Z" fill="#49271b" stroke="#8b481f" stroke-width="3"/></g>`);
  const heights=[1,.67,.87,1.22,.76,1.03,.82];
  const billows=repeat(3,k=>`<g id="tide${k}" fill="${['#7a9f9a','#376773','#1c4353'][k]}" stroke="#f6e3b1" stroke-width="1.8">${repeat(14,i=>`<g transform="translate(${i*128-256} 0)"><rect y="0" width="129" height="310" stroke="none"/><g transform="scale(1 ${heights[(i+k*2)%7]})"><path d="M0 0Q40-3 54-32Q76-82 131-51Q100-55 103-21Q106-5 129 0V1H0Z" stroke="none"/><path d="M0 0Q40-3 54-32Q76-82 131-51Q100-55 103-21Q106-5 129 0M16 4Q50-3 64-34Q76-56 99-53M60 0Q73-13 82-36Q88-46 95-43Q81-41 87-17Q93-4 106 0" stroke-width="1.3" fill="none"/><path d="M62-47Q87-77 124-53Q105-63 90-48Q76-38 63-23Q69-38 86-53Z" fill="#eee4c5" stroke="none"/><circle cx="81" cy="-69" r="2.2" stroke-width="1"/><circle cx="70" cy="-65" r="3" stroke-width="1"/></g><path d="M0 14Q36 14 74-6Q95 14 129 14M0 28Q52 28 74 10Q98 28 129 28M0 41Q47 41 74 26Q99 41 129 41M0 56Q55 56 74 46Q90 56 129 56" fill="none" stroke-width="1.3"/></g>`)}</g>`);
  return `<svg viewBox="0 0 1280 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="水漫金山寺·游戏改编"><defs><linearGradient id="gauze"><stop stop-color="#9f9381" stop-opacity=".66"/><stop offset=".13" stop-color="#fff9eb"/><stop offset=".36" stop-color="#d4c7b6"/><stop offset=".6" stop-color="#fffcee"/><stop offset="1" stop-color="#ded4ca"/></linearGradient><linearGradient id="rim" x2="0" y2="1"><stop stop-color="#276491" stop-opacity=".75"/><stop offset=".3" stop-color="#829cb8" stop-opacity=".4"/><stop offset="1" stop-color="#cad3d6" stop-opacity="0"/></linearGradient><radialGradient id="lamp"><stop stop-color="#fffdf0"/><stop offset=".72" stop-color="#f8f4e8"/><stop offset="1" stop-color="#bec9cd"/></radialGradient><pattern id="clothWeave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1H5M1 0V5" stroke="#813918" opacity=".067" stroke-width=".6"/></pattern></defs>
  <rect width="1280" height="600" fill="url(#lamp)"/><rect width="1280" height="134" fill="url(#rim)"/><circle cx="780" cy="155" r="89" fill="#ffe1ae" opacity=".7"/>${hills}
  <g transform="translate(1137 391) scale(.8)" opacity=".68"><path d="M0-250V-309" stroke="#4a2619" stroke-width="6"/><circle cy="-289" r="8" fill="#86411d"/>${tower}<path d="M-238 118Q-170 43-100 38L-72-9L56-13Q111 59 220-12V210H-250Z" fill="#573522"/></g>
  <g id="cloudBank" fill="#d8b359" stroke="#744920" stroke-width="1.5">${repeat(4,i=>`<path transform="translate(${i*70} ${12*Math.sin(i)})" d="M-80 17Q-40 10-30-6Q-7-47 17-20Q59-32 53 1L114 14Q30 10 0 22Z M-32 6Q-8 6-7-9Q4-23 14-9Q20-3 14 1Q5 6 4-3Q9 1 11-6Q6-12 1-7Q-6 10-32 6Z"/>`)}</g>
  ${actor('g')}${actor('q')}${actor('w')}${billows}
  <rect width="1280" height="600" fill="url(#clothWeave)"/>
  <g fill="none" stroke="#392421"><rect x="8" y="8" width="1264" height="584" stroke-width="14"/><rect x="21" y="21" width="1238" height="558" stroke-width="3"/></g>
  <text id="caption51" x="640" y="557" text-anchor="middle" font-size="27" font-family="KaiTi,serif" letter-spacing="6" fill="#ffedbb" stroke="#381c13" stroke-width="6" paint-order="stroke"></text></svg>`;
 }
 const smooth=(t,a,b)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)};
 const flood=t=>.46*smooth(t,23.63,25.91)-.18*smooth(t,25.91,27)+.45*smooth(t,27.23,28.99)-.15*smooth(t,29,30)+.42*smooth(t,30.35,32.65)-.82*smooth(t,35,41);
 // All cues use performance time, including slow playback, seeking and QTE holds.
 const binds=[
  // start, catch, release, end, partner, shaft distance, offset below cuff
  [13.17,13.34,13.49,13.80,0,151,11],
  [15.38,15.65,15.76,16.12,0,148,9],
  [17.52,17.79,17.88,18.14,1,146,10],
  [18.32,18.60,18.68,18.97,1,154,12],
  [19.03,19.32,19.42,19.73,1,151,9],
  [20.23,20.56,20.68,21.03,1,146,12]
 ];
 const accent=(t,a,b,c)=>smooth(t,a,b)-smooth(t,b,c);
 function pose(k,t){
  const q=k===1,g=k===2,fn=[white,cyan,warrior][k];
  let clock=t;
  // Both rods arrest together, then the defender turns the point aside.
  for(const [a,b,c,d,j] of binds)if((g||j===k)&&t>a&&t<d){
   clock-=.034*accent(t,a,b-.12,b)+.046*accent(t,b,c,d);
  }
  const [,rootX,lift,lean,,up,,back,,spear]=fn(clock);
  const chin=fn(clock+.056)[4],fore=fn(clock-.036)[6],rear=fn(clock-.063)[8];
  const lunge=g?183*(smooth(t,12,13)-smooth(t,13.57,14.46))+66*accent(t,15.13,15.65,16.21)+96*(smooth(t,17.03,17.66)-smooth(t,18.06,18.51))+22*accent(t,18.08,18.57,18.98)+55*accent(t,18.69,19.05,19.54)+44*accent(t,19.88,20.48,21.18):0;
  let x=rootX+lunge;
  // Leave a corridor for the returning sleeve above the second actor.
  const corridor=u=>82*(smooth(u,21.38,22.31)-smooth(u,31.58,34.02));
  if(q)x-=corridor(t);
  const size=g?1:q ? .91 : 1.055,face=g?-1:1;
  const travel=fn(clock+.032)[1]-fn(clock-.032)[1]-(q?corridor(t+.032)-corridor(t-.032):0);
  const pace=g?0:smooth(Math.abs(travel),1,10)*(1-smooth(lift,5,26));
  const phase=x*Math.PI/(q?46:53);
  const step=sin(phase)*pace;
  const cross=accent(t,16.68,17.13,17.57)+accent(t,20.96,21.51,21.92);
  const y=(g?456:506)-248*size-lift-(g?0:80)*flood(t)-pace*3.4*sin(phase)**2+(g?0:q?-24:8)*cross;
  const theta=lean+(k===0?4*cross:0);
  const transform=(a,b)=>local(0,230,theta,a,b-230);
  function arm(front){
   const vault=q&&front?accent(t,16.59,16.94,17.32)+accent(t,21.26,21.62,21.87):0;
   const alpha=(front?up:back)+(front?-1:1)*step*4+58*vault,beta=(front?fore:rear)+step*3+58*vault;
   const elbow=local(front?13:-12,20,alpha,0,62);
   return {alpha,beta,hand:transform(...local(...elbow,beta,0,g?83:72))};
  }
  const l=arm(false),r=arm(true);
  let angle=g?Math.max(-126+20*smooth(t,29.55,30.52),spear):0;
  if(g)for(const [a,b,c,d,j,len,dy] of binds){
   if(t<=a||t>=d)continue;
   // Solve the mirrored grip against the cuff, keeping the pole rigid.
   const partner=pose(j,t),hand=partner.r.hand;
   const tx=partner.x+hand[0]*partner.size,ty=partner.y+hand[1]*partner.size+dy;
   const vertical=Math.max(-.84,Math.min(.84,(ty-y-r.hand[1])/len));
   const w=smooth(t,a,b)-smooth(t,c,d);
   const target=-Math.acos(vertical)/rad;
   angle+=(target-angle)*w;
   x+=(tx+r.hand[0]-len*sin(target*rad)-x)*w;
  }
  return {x,y,size,theta,chin,step,spear:angle,pace,phase,face,l,r,center:transform(0,0)};
 }
 // Fixed-step angular spring chain. Each link has a rest length and limited
 // curvature. Cache the two arms together, so reversing the playhead is exact.
 const hz=90, links=12,stride=links*2;
 const swishes=[
  [[6.23,.27,1.56],[7.9,.28,-.61],[13.27,.21,1.33],[13.87,.23,1.14],
   [14.31,.3,1.94],[15.61,.22,1.5],[16.32,.22,-.83],[23.76,.39,2.02],
   [26.07,.32,-1.02],[27.13,.29,1.85],[30.51,.37,2.12],[35,.45,-.8]],
  [[9.39,.23,1.3],[16.89,.28,1.26],[17.79,.18,.95],[18.46,.22,1.53],
   [19.15,.23,1.35],[20.4,.26,1.51],[21.22,.26,1.04],[24.24,.32,1.65],
   [27.71,.29,1.42],[30.93,.34,1.67]]
 ];
 function makeSilk(k){
  const frames=new Float32Array((42*hz+2)*stride),speed=new Float64Array(stride);
  let last=0,prev=pose(k,0);
  return (side,t)=>{
   const f=Math.max(0,Math.min(42,t))*hz,i=Math.floor(f);
   while(last<i+1){
    const now=++last/hz,h=pose(k,now),base=last*stride;
    let flick=0;
    for(const [at,width,force] of swishes[k]){
     if(Math.abs(now-at)<width)flick+=force*(1+cos(Math.PI*(now-at)/width))*.5;
    }
    for(let a=0;a<2;a++){
     const arm=a?'r':'l',p=h[arm].hand,q=prev[arm].hand;
     const vx=((h.x-prev.x)/h.size+p[0]-q[0])*hz,vy=((h.y-prev.y)/h.size+p[1]-q[1])*hz;
     const wind=-1.03*Math.tanh(vx/330)+(a?1:-.73)*flick;
     const pitch=-sin((h[arm].beta+h.theta)*rad);
     for(let j=0;j<links;j++){
      const n=a*links+j,u=j/(links-1),pos=base+n,old=frames[pos-stride];
      const near=j?frames[pos-1]:wind+.35*pitch;
      const desired=wind*(.68+.32*u)+.21*pitch*(1-u)+.23*Math.tanh(-vy/240)*(a?1:-1);
      const target=j?.963*near+.037*desired+.032*u*wind:desired+.21*pitch;
      const omega=(k?43:32)-u*11;
      speed[n]+=(omega*omega*(target-old)-(1.13-.31*u)*omega*speed[n])/hz;
      let v=old+speed[n]/hz;
      if(j)v=Math.max(near-.37,Math.min(near+.37,v));
      v=Math.max(-2.25,Math.min(2.25,v));
      speed[n]=(v-old)*hz;
      frames[pos]=v;
     }
    }
    prev=h;
   }
   const p=i*stride+(side==='r'?links:0);
   return j=>frames[p+j]+(frames[p+j+stride]-frames[p+j])*(f-i);
  };
 }
 const cloth=[makeSilk(0),makeSilk(1)];
 function silkPath(k,side,h,t){
  const sample=cloth[k](side,t),len=(k?96:147)*(side==='l'?.84:1);
  let [x,y]=h[side].hand;
  const points=[];
  for(let i=0;i<=links;i++){
   const u=i/links,angle=sample(Math.min(i,links-1)),prior=sample(Math.max(0,i-1));
   if(i){x+=sin(prior)*len/links;y+=cos(prior)*len/links}
   const mid=(prior+angle)*.5;
   const twist=sin(6*u+1.45*mid+(side==='l'?2:0));
   const w=(k?9:11.8)*(1+.26*u+.13*twist-.13*Math.abs(sin(mid)));
   points.push([x,y,cos(mid)*w,-sin(mid)*w,twist]);
  }
  const fmt=([x,y])=>round(x)+' '+round(y);
  function strip(off,rev=false){
   const list=points.map(([x,y,a,b,z],i)=>{
    const d=off+.12*z*(1-off*off),end=(i===links?1:i===links-1?.35:0);
    return [x+a*d-b*end*.21*d,y+b*d+a*end*.21*d];
   });
   if(rev)list.reverse();
   let s=fmt(list[0]);
   for(let i=1;i<links;i++)s+='Q'+fmt(list[i])+' '+fmt([(list[i][0]+list[i+1][0])/2,(list[i][1]+list[i+1][1])/2]);
   return s+'L'+fmt(list[links]);
  }
  const band=(a,b)=>'M'+strip(a)+'L'+strip(b,true)+'Z';
  const end=points[links],hem=(u,v)=>fmt([end[0]+end[2]*u-end[3]*v,end[1]+end[3]*u+end[2]*v]);
  const lip='Q'+hem(-.46,.3)+' '+hem(0,0)+'T'+hem(1,.21);
  return ['M'+strip(-1)+lip+'L'+strip(1,true)+'Z','M'+strip(-.54)+'M'+strip(.44),
   band(-.98,-.69)+band(.21,.44),band(-.46,-.15)+band(.73,.88),
   'M'+hem(-.95,-.41)+'Q'+hem(-.46,.08)+' '+hem(0,-.21)+'T'+hem(.95,0)];
 }







 function binder(a,k){
  const b={};a.querySelectorAll('[data-b]').forEach(e=>b[e.dataset.b]=e);
  function attr(n,key,val){if(b[n])b[n].setAttribute(key,val)}
  function turn(n,x,y,r){attr(n,'transform',`translate(${round(x)} ${round(y)}) rotate(${round(r)})`)}
  function rod(n,p,v){attr('rod'+n,'d',`M${round(p[0])} ${round(p[1])}l${v} 560`)}
  return t=>{
   const h=pose(k,t),{x,y,size,face,theta,step,chin,pace,phase}=h;
   a.setAttribute('transform',`translate(${round(x)} ${round(y)}) scale(${face*size} ${size})`);
   if(x>1650||x< -280)return h;
   const lag=pose(k,t-.12),tail=pose(k,t-.23);
   const sway=face*17*Math.tanh((lag.x-x)/79)+.42*(lag.chin-chin)+.24*(tail.theta-theta);
   const fall=.21*(tail.chin-chin)+.3*(tail.theta-theta);
   turn('tassel',-9,-46,-theta-chin-sway*.8+fall);
   turn('stream',0,120,-.38*(lag.spear-h.spear)+.45*sway);
   attr('spin','transform','rotate('+round(theta)+' 0 230)');
   turn('h',0,0,chin);
   turn('braid',-29,-57,-theta-chin-sway);
   turn('beard',9,-30,-.68*(theta+chin)+sway*.5);
   turn('plume',-12,-91,.45*(lag.chin-chin)+fall-.29*sway);
   turn('sash',-18,80,-.58*sway+.37*fall);
   if(k!==2)attr('panels','transform',`rotate(${round(step*2.3-sway*.21)} 0 81) ${k===1?'translate(0 12) scale(.82 .94)':''}`);
   rod('C',h.center,-74);
   for(const s of ['l','r']){
    const side=s==='l'?-1:1;
    turn(s,side<0?-12:13,20,h[s].alpha);
    turn(s+'e',0,62,h[s].beta-h[s].alpha);
    turn(s+'f',side*(k===2?24:11)+side*step*22,213-pace*Math.max(0,side*cos(phase))*13,-theta+side*step*9);
    rod(s.toUpperCase(),h[s].hand,side===1?-117:87);
    if(k!==2){
     const [outline,folds,shade,gleam,hem]=silkPath(k,s,h,t);
     attr(s+'shade','d',shade);attr(s+'gleam','d',gleam);attr(s+'hem','d',hem);
     attr(s+'silk','d',outline);attr(s+'fold','d',folds);
    }
   }
   if(k===2){
    const angle=h.spear;
    turn('spear',0,0,angle-h.r.beta-theta);
   }
   return h;
  };
 }
 function run(root){
  root.innerHTML=stage();
  const $=s=>root.querySelector(s),cast=['w','q','g'].map((c,i)=>binder($('#a'+c),i));
  const cap=$('#caption51'),cloud=$('#cloudBank'),water=[0,1,2].map(i=>$('#tide'+i));
  const cues=[[0,'白蛇传  ·  水漫金山寺'],[3,'白素贞　法海，还我官人！'],[8.7,'小青　姐姐，我来助你！'],[12,''],[22,'白素贞　水来！'],[26,''],[34,'小青　姐姐，浪已过山门！'],[38,'']];
  let prev=-1;
  return t=>{
   if(prev===t)return;
   prev=t;
   cast[0](t);cast[1](t);const g=cast[2](t);
   cloud.setAttribute('transform',`translate(${round(g.x-116)} ${round(g.y+254)})`);
   water.forEach((el,i)=>el.setAttribute('transform',`translate(${round(42*sin(t*(.83+i*.3)+i)+flood(t)*71)} ${round(578+i*48-flood(t-i*.18)*(239-i*14)+8*sin(2*t+i))})`));
   const label=cues.filter(([at])=>at<=t).at(-1)[1];
   if(cap.textContent!==label)cap.textContent=label;
  };
 }

 function bench({inspect,finish,tap}){
  const pieces=[
   ['head',w.head,305,154,70,370,'头件'],
   ['left',w.upper+'<g transform="translate(0 62) rotate(-28)">'+w.lower+'</g>',293,174,549,238,'后袖'],
   ['body',w.body+'<g transform="translate(-14 213)">'+w.foot+'</g><g transform="translate(12 213)">'+w.foot+'</g>',305,154,150,26,'身段'],
   ['right',w.upper+'<g transform="translate(0 62) rotate(-55)">'+w.lower+'</g>',318,174,478,48,'前袖']
  ];
  inspect(`<article class="work51"><h2>灯下合影</h2><svg id="desk51" viewBox="0 0 640 436"><ellipse cx="308" cy="225" rx="153" ry="194" stroke="#815831" stroke-dasharray="2 6" fill="#fff6c833"/>${[1,2,0,3].map(i=>`<g tabindex="0" role="button" aria-label="${pieces[i][6]}" data-i="${i}">${wrap(pieces[i][1])}</g>`).join('')}</svg><p id="msg51">拖动影件到案心，或点选后点落位处 · Tab 选件，Enter 落位</p><div class="actions"><button id="again51">拆开</button><button id="test51" disabled>试杆</button><button id="done51" disabled>收影</button></div></article>`);
  const el=id=>document.getElementById(id),desk=el('desk51'),msg=el('msg51');
  let placed=[],selected=null,drag=null;
  const nodes=pieces.map((_,i)=>desk.querySelector('[data-i="'+i+'"]'));
  function pos(i,x,y){nodes[i].setAttribute('transform','translate('+x+' '+y+')'+(i===1?' rotate(29)':i===3?' rotate(-34)':''))}
  function draw(){
   nodes.forEach((node,i)=>{const j=placed.includes(i)?2:4;pos(i,pieces[i][j],pieces[i][j+1]);node.style.opacity=i===selected?'.63':'1'});
   el('test51').disabled=placed.length!==4;
  }
  function xy(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(desk.getScreenCTM().inverse())}
  function drop(i,x,y){
   const p=pieces[i],ok=placed.length===0?i===2:placed.length===1?i===0:i===1||i===3;
   if(ok&&Math.hypot(x-p[2],y-p[3])<(i===2?115:48)){
    placed.push(i);tap(2);msg.textContent=placed.length===4?'影件已合。':'咔。';
   }else msg.textContent='没接上。';
   selected=null;draw();
  }
  desk.onpointerdown=e=>{
   const pt=xy(e),node=e.target.closest('[data-i]');
   if(selected!==null){drop(selected,pt.x,pt.y);return}
   if(!node)return;
   const i=Number(node.dataset.i);if(placed.includes(i))return;
   desk.setPointerCapture(e.pointerId);drag={i,pt};selected=i;draw();
  };
  desk.onpointermove=e=>{if(drag){const {i,pt}=drag,p=xy(e);pos(i,pieces[i][4]+p.x-pt.x,pieces[i][5]+p.y-pt.y)}};
  desk.onpointerup=e=>{if(!drag)return;const {i,pt}=drag,p=xy(e);drag=null;
   if(Math.hypot(p.x-pt.x,p.y-pt.y)<5){msg.textContent='已选　'+pieces[i][6];draw();return}
   if(Math.hypot(p.x-pieces[i][2],p.y-pieces[i][3])<50)drop(i,p.x,p.y);else drop(i,pieces[i][4]+p.x-pt.x,pieces[i][5]+p.y-pt.y)};
  desk.onpointercancel=()=>{drag=null;selected=null;draw()};
  desk.onkeydown=e=>{const n=e.target.closest('[data-i]');if(n&&e.key==='Enter'){const i=+n.dataset.i;if(!placed.includes(i))drop(i,pieces[i][2],pieces[i][3])}};
  el('again51').onclick=()=>{placed=[];selected=drag=null;el('done51').disabled=true;msg.textContent='影件已拆。';draw()};
  el('test51').onclick=()=>{
   const begin=performance.now();el('test51').disabled=el('again51').disabled=true;
   function test(now){
    const f=clamp((now-begin)/1600),r=smooth(f,.1,.39)-smooth(f,.58,.97);
    const s=smooth(f,.16,.48)-smooth(f,.67,1);
    nodes[3].lastElementChild.lastElementChild.setAttribute('transform','translate(0 62) rotate('+(-55+21*s)+')');
    nodes[1].setAttribute('transform','translate(293 174) rotate('+(29+r*21)+')');
    nodes[3].setAttribute('transform','translate(318 174) rotate('+(-34-r*62)+')');
    nodes[0].setAttribute('transform','translate(305 154) rotate('+(-10*(smooth(f,0,.27)-smooth(f,.61,.87)))+')');
    if(f<1)requestAnimationFrame(test);else{window.readTest?.();desk.parentNode.querySelectorAll('button').forEach(b=>b.disabled=false);msg.textContent='我  ·  她抬头了。'}
   }
   requestAnimationFrame(test);
  };
  el('done51').onclick=()=>finish('assembled','影人已合。');draw();
 }
 function portrait(root,index){
  const key=['w','q','g'][index];
  const art=actor(key),t=[6.94,9.85,12.21][index];
  root.innerHTML='<svg viewBox="0 0 1280 600" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gauze"><stop stop-color="#e9d8b9"/><stop offset=".5" stop-color="#fffdf3"/><stop offset="1" stop-color="#eee1ce"/></linearGradient><radialGradient id="sheet"><stop stop-color="#fffef0"/><stop offset="1" stop-color="#d8c69e"/></radialGradient></defs><rect width="1280" height="600" fill="url(#sheet)"/><g id="study">'+art+'</g><svg x="620" y="10" width="648" height="578" viewBox="0 0 640 580"><use href="#study" x="0" y="0" transform="translate(-530 114) scale(2.8)"/></svg><path d="M620 52V548" stroke="#68391e" opacity=".35"/><text x="47" y="61" fill="#58271d" font-size="25" letter-spacing="7" font-family="KaiTi,serif">'+['白素贞','小青','天将'][index]+'</text></svg>';
  const figure=root.querySelector('#a'+key);
  binder(figure,index)(t);
  figure.setAttribute('transform','translate('+(index===2?375:263)+' 208) scale('+(index===2?-1.37:1.37)+' 1.37)');
  root.querySelector('use').setAttribute('transform','translate('+(index===2?-729:-422)+' -78) scale(2.8)');
  if(index===2)figure.querySelector('[data-b="spear"]').setAttribute('visibility','hidden');
  figure.querySelectorAll('[data-b^="rod"]').forEach(o=>o.setAttribute('opacity',0));
 }
 function screenCutout(){
  return svg('-145 -118 310 376',w.body+w.head+group('translate(-12 20) rotate(25)',w.upper+group('translate(0 62) rotate(-54)',w.lower))+group('translate(13 20) rotate(-68)',w.upper+group('translate(0 62) rotate(-39)',w.lower))+group('translate(-11 213)',w.foot)+group('translate(11 213)',w.foot))
 }
 return {texture,run,bench,portrait,screenCutout,accents:[...binds.map(v=>v[1]),14.38,24.07,27.32,30.7],fragment:name=>svg(...tiles[name])};
})();



;

// detail-assets.js
'use strict';
// Local, embedded source images keep file:// play working without CORS or a server.
window.CourtyardDetails=(()=>{
 const T=THREE;
 const sources=window.CourtyardImages||{};
 const maps={},ready=[];
 function atlas(name,rect,repeat=[1,1]){
  const c=document.createElement('canvas');c.width=c.height=512;
  const ctx=c.getContext('2d');ctx.fillStyle=name==='puppet'?'rgba(0,0,0,0)':'#a49580';ctx.fillRect(0,0,512,512);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...repeat);t.anisotropy=8;
  if(typeof Image!=='undefined'&&sources[name]){const im=new Image();ready.push(new Promise(resolve=>{im.onload=()=>{ctx.clearRect(0,0,512,512);ctx.drawImage(im,rect[0]*im.width,rect[1]*im.height,rect[2]*im.width,rect[3]*im.height,0,0,512,512);t.needsUpdate=true;resolve(true);};im.onerror=()=>resolve(false);im.src=sources[name];}));}
  return t;
 }
 maps.brick=atlas('materials',[.003,.003,.494,.494]);maps.wood=atlas('materials',[.503,.003,.494,.494]);maps.stone=atlas('materials',[.003,.503,.494,.494]);maps.cloth=atlas('materials',[.503,.503,.494,.494]);
 maps.body=atlas('puppet',[0,0,.5,.5]);maps.head=atlas('puppet',[.5,0,.5,.5]);maps.left=atlas('puppet',[0,.5,.5,.5]);maps.right=atlas('puppet',[.5,.5,.5,.5]);
 function mat(map,color,more={}){return new T.MeshStandardMaterial({map,color,roughness:.88,...more});}
 if(window.Jinshan)for(const id of ['body','head','left','right','upper','lower','foot','robe'])maps[id]=window.Jinshan.texture(id);
 const materials={wood:mat(maps.wood,'#bcb2a5',{bumpMap:maps.wood,bumpScale:.009,roughness:.47}),red:mat(maps.wood,'#9c5142',{bumpMap:maps.wood,bumpScale:.01,roughness:.43}),stone:mat(maps.stone,'#aaa8a2',{bumpMap:maps.stone,bumpScale:.018}),brick:mat(maps.brick,'#a4a8ac',{bumpMap:maps.brick,bumpScale:.024}),cloth:mat(maps.cloth,'#f1e5c7',{side:T.DoubleSide})};
 // Extrude just the cut edges. Both faces retain the original UVs so the hand
 // collision distance field, perforations and painted surface share one silhouette.
 const shells=new WeakMap();
 function leatherGeometry(texture,w,h,depth){
  if(!texture||!texture.userData.leather)return new T.PlaneGeometry(w,h);
  let list=shells.get(texture);
  if(!list){list=new Map();shells.set(texture,list)}
  const key=[w,h,depth].join('/');
  if(list.has(key))return list.get(key);
  const geo=new T.PlaneGeometry(w,h);list.set(key,geo);
  function build(){
   const W=224,H=Math.round(W*h/w),canvas=document.createElement('canvas');
   canvas.width=W+2;canvas.height=H+2;
   const ctx=canvas.getContext('2d');
   ctx.drawImage(texture.image,1,1,W,H);
   const data=ctx.getImageData(0,0,W+2,H+2).data;
   const p=[],uv=[],index=[],norm=[];
   const z=depth*.5;
   for(const side of [1,-1]){
    const j=p.length/3;
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
     p.push((u-.5)*w,(v-.5)*h,z*side);uv.push(u,v);norm.push(0,0,side)
    }
    if(side>0)index.push(j,j+1,j+2,j,j+2,j+3);else index.push(j,j+2,j+1,j,j+3,j+2);
   }
   const alpha=(x,y)=>data[4*(x+y*(W+2))+3]-90;
   for(let y=0;y<=H;y++)for(let x=0;x<=W;x++){
    const a=alpha(x,y),b=alpha(x+1,y),c=alpha(x+1,y+1),d=alpha(x,y+1);
    if(Math.min(a,b,c,d)>=0||Math.max(a,b,c,d)<0)continue;
    const points=[];
    if((a<0)!==(b<0))points.push([a/(a-b),0]);
    if((b<0)!==(c<0))points.push([1,b/(b-c)]);
    if((c<0)!==(d<0))points.push([d/(d-c),1]);
    if((d<0)!==(a<0))points.push([0,a/(a-d)]);
    for(let i=0;i<points.length;i+=2){
     const A=points[i],B=points[i+1],j=p.length/3;
     const dx=(B[0]-A[0])*w/W,dy=-(B[1]-A[1])*h/H;
     const len=Math.hypot(dx,dy)||1;
     for(const [u,v,r] of [[...A,z],[...B,z],[...B,-z],[...A,-z]]){
      p.push(((x+u-.5)/W-.5)*w,(.5-(y+v-.5)/H)*h,r);
      uv.push(0,0);norm.push(-dy/len,dx/len,0)
     }
     index.push(j,j+1,j+2,j,j+2,j+3)
    }
   }
   geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
   geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(index);
   geo.clearGroups();geo.addGroup(0,12,0);geo.addGroup(12,index.length-12,1);
   geo.computeBoundingSphere();geo.computeBoundingBox();
  }
  if(texture.userData.loaded)build();else texture.userData.listeners.push(build);
  return geo;
 }
 const cut=new T.MeshStandardMaterial({color:'#6b341b',roughness:.84,side:T.DoubleSide});
 function finishLeather(o,depth=.0013){
  const m=o.material,{width,height}=o.geometry.parameters;
  if(!m.map?.userData.leather)return o;
  o.geometry=leatherGeometry(m.map,width,height,depth);
  o.material=[m,cut];return o;
 }


 const variants={w:maps};
 function makePuppet({lit=false,role='w'}={}){
  if(window.Jinshan&&!variants[role]){
   variants[role]={};
   for(const id of ['head','robe','upper','lower','foot'])variants[role][id]=window.Jinshan.texture(id,role);
  }
  const g=new T.Group();g.name='leather-puppet';
  const materialCache={};
  function piece(name,w,h,x,y,z,parent=g){let m=materialCache[name];if(!m){const p={map:(variants[role]||maps)[name],color:lit?'#e5ad72':'#fff2dc',side:T.DoubleSide,alphaTest:.28,transparent:false};m=lit?new T.MeshBasicMaterial(p):new T.MeshStandardMaterial({...p,roughness:.84,metalness:0});materialCache[name]=m;}const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.name=name;o.position.set(x,y,z);parent.add(o);return o;}
  if(window.Jinshan){
   const unit=.00385;
   function joint(name,x,y,z,parent=g){const o=new T.Group();o.position.set(x*unit,y*unit,z);o.name=name;parent.add(o);return o}
   function panel(key,w,h,x,y,parent){const mesh=piece(key,w*unit,h*unit,x*unit,y*unit,0,parent);return lit?mesh:finishLeather(mesh,.0037)}
   panel('robe',205,250,-32.5,-111,joint('body',0,248,0));
   if(role==='g')panel('head',246,230,-62,55,joint('neck',0,248,.005));else panel('head',116,188,-10,22,joint('neck',0,248,.005));
   for(const side of [-1,1]){
    const arm=joint(side<0?'left-arm':'right-arm',side*13,228,side*.011);
    panel('upper',50,96,0,-30,arm);
    const elbow=joint(side<0?'left-elbow':'right-elbow',0,-62,.004,arm);
    panel('lower',90,126,-18,-47,elbow);
    arm.rotation.z=side*.48;elbow.rotation.z=side<0?.24:.56;
    const foot=joint(side<0?'left-foot':'right-foot',side*(role==='g'?24:12),35,-.008+side*.002);
    panel('foot',54,42,15,-19,foot);
   }
   return g;
  }
  // Coordinates calibrated against the actual generated atlas, not assumed image bounds.
  piece('body',.9,1.12,0,.55,0);
  piece('head',.48,.48,.025,1.22,.006);
  const left=new T.Group();left.name='left-arm';left.position.set(-.075,.97,.012);g.add(left);piece('left',.48,.76,-.075,-.335,0,left);
  const right=new T.Group();right.name='right-arm';right.position.set(.095,.97,.02);g.add(right);piece('right',.48,.76,.072,-.335,0,right);
  return g;
 }
 // Narrow rods follow the moving hand with a true endpoint, instead of rotating through the cloth.
 function addRods(g){const material=new T.MeshStandardMaterial({color:'#60452d',roughness:.8});const rods=[];for(const name of ['body','left-arm','right-arm']){const r=new T.Mesh(new T.CylinderGeometry(.004,.005,1,6),material);r.name='rod-'+name;g.add(r);rods.push(r);}return ()=>{g.updateMatrixWorld(true);const ends=[new T.Vector3(0,window.Jinshan ? .95 : .7,.035),new T.Vector3(-.19,-.65,.035),new T.Vector3(.19,-.65,.035)];['body','left-arm','right-arm'].forEach((name,i)=>{let end=ends[i];if(i){const elbow=g.getObjectByName(name.replace('arm','elbow'));end=g.worldToLocal(elbow?elbow.localToWorld(new T.Vector3(0,-.305,0)):g.getObjectByName(name).localToWorld(end));}end.z=-.008;const start=new T.Vector3(end.x*.6,-.75,-1.35),delta=end.clone().sub(start),o=rods[i];o.position.copy(start.add(end).multiplyScalar(.5));o.scale.y=delta.length();o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());});};}
 return {maps,materials,finishLeather,makePuppet,addRods,ready:()=>Promise.all(ready)};
})();

;

// beijing.js
'use strict';
// Original architectural interpretation; source notes are in 北京实景参考-v0.14.md.
window.BeijingCourtyard=(()=>{
 const T=THREE, pixels=new Uint8Array(128*128*4);let seed=490;
 for(let i=0;i<128*128;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const x=i%128,y=Math.floor(i/128),v=176+(seed%37)+Math.sin(x*.13)*Math.sin(y*.16)*12;pixels[i*4]=pixels[i*4+1]=pixels[i*4+2]=v;pixels[i*4+3]=255;}
 const mineral=new T.DataTexture(pixels,128,128);mineral.colorSpace=T.SRGBColorSpace;mineral.wrapS=mineral.wrapT=T.RepeatWrapping;mineral.needsUpdate=true;mineral.generateMipmaps=true;mineral.minFilter=T.LinearMipmapLinearFilter;
 function build({scene,box,cylinder,brick,wood,stone,colliders,sightBlockers}){
  const frame=new T.MeshStandardMaterial({color:'#492e29',roughness:.87}),grey=new T.MeshStandardMaterial({color:'#737b7e',map:mineral,roughness:.98}),pane=new T.MeshStandardMaterial({color:'#a4aaa5',roughness:.7}),trim=new T.MeshStandardMaterial({color:'#56605d',roughness:.9});
  function wall(x,w){box(x,1.65,-7.2,w,3.3,.24,brick,true);box(x,.24,-7.03,w,.48,.14,stone);}
  // Enclosed northern rooms, central shadow window, and two side access doors.
  for(const side of [-1,1]){
   wall(side*2.95,2.7);wall(side*6.63,.74);
   window.courtyardWindow(side*2.95,1.99,-7.038,-Math.PI/2,false,false);
   for(const edge of [4.38,6.22])box(side*edge,1.6,-7.06,.12,3.2,.16,frame);
   box(side*5.3,3.13,-7.04,1.96,.18,.2,frame);
  }
  box(0,2.81,-7.17,3.2,.98,.25,brick);box(0,3.33,-7.1,14.2,.13,.38,grey);
  // Brick gate piers and modest stone door bases; keep the playable opening.
  for(const side of [-1,1]){
   box(side*1.98,1.57,12.64,.53,3.14,.85,brick,true);
   box(side*1.98,.16,12.05,.65,.32,.7,stone,true);
   const drum=new T.Mesh(new T.CylinderGeometry(.21,.21,.22,24),stone);drum.rotation.z=Math.PI/2;drum.position.set(side*1.98,.46,12.08);drum.castShadow=true;scene.add(drum);
   box(side*1.98,.7,12.07,.39,.09,.39,stone);
  }
  box(0,3.31,12.62,4.45,.2,.92,grey);box(0,3.48,12.62,4.65,.12,1.04,grey);
  for(const x of [-.52,.52]){const pin=new T.Mesh(new T.CylinderGeometry(.07,.07,.2,8),frame);pin.rotation.x=Math.PI/2;pin.position.set(x,3.1,12.08);scene.add(pin);}
  // A restrained brick relief on the south enclosing wall, outside walking routes.
  const cx=7.2,z=12.81;box(cx,1.65,z,2.5,2.15,.07,grey);
  for(const x of [cx-1.17,cx+1.17])box(x,1.65,z-.06,.085,2.08,.09,stone);
  for(const y of [.64,2.65])box(cx,y,z-.06,2.42,.085,.09,stone);
  const diamond=box(cx,1.67,z-.085,.65,.65,.055,stone);diamond.rotation.z=Math.PI/4;
  box(cx,2.83,z-.02,2.75,.13,.22,grey);
  // Functional shadow-troupe storage labels, original text rather than copied insignia.
  function label(text,x,y,z,w){const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#b7a88b';ctx.fillRect(0,0,512,128);ctx.fillStyle='#3d352c';ctx.font='48px KaiTi,serif';ctx.textAlign='center';ctx.fillText(text,256,83);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const p=new T.Mesh(new T.PlaneGeometry(w,w/4),new T.MeshStandardMaterial({map:t,roughness:1}));p.position.set(x,y,z);scene.add(p);}
  label('影箱 · 轻取轻放',4.8,.65,-11.485,.75);label('景片 · 试光后归架',-4.7,.76,-10.58,.8);
  return {facade:true};
 }
 return {mineral,build};
})();

;

// fabric.js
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

;

// books.js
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

;

// masonry.js
'use strict';
// Closed curved clay shells: local Z is the drainage direction, Y points up.
window.courtyardTileGeometry=function(radius=.105,length=.54){
 const T=THREE,s=new T.Shape(),n=12,inner=radius-.017;
 for(let i=0;i<=n;i++){const a=i*Math.PI/n,x=Math.cos(a)*radius,y=Math.sin(a)*radius;i?s.lineTo(x,y):s.moveTo(x,y);}
 for(let i=n;i>=0;i--){const a=i*Math.PI/n;s.lineTo(Math.cos(a)*inner,Math.sin(a)*inner);}
 s.closePath();const g=new T.ExtrudeGeometry(s,{depth:length,steps:1,bevelEnabled:false,curveSegments:1});g.translate(0,0,-length/2);return g;
};
// Shared fired-clay surface. Each instance samples a different part of seamless noise.
window.courtyardClay=(()=>{
 const T=THREE;
 function random(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
 const r=random(41899),N=512,field=new Float32Array(N*N);
 for(let n=4;n<=256;n*=2){
  const grid=Float32Array.from({length:n*n},()=>r()-.5),amp=35/Math.pow(n/4,.21);
  const at=(x,y)=>grid[(y%n)*n+x%n];
  for(let i=0;i<N*N;i++){
   const u=i%N*n/N,v=Math.floor(i/N)*n/N,x=Math.floor(u),y=Math.floor(v);
   let a=u-x,b=v-y;a*=a*(3-2*a);b*=b*(3-2*b);
   field[i]+=amp*((at(x,y)*(1-a)+at(x+1,y)*a)*(1-b)+(at(x,y+1)*(1-a)+at(x+1,y+1)*a)*b);
  }
 }
 const data=new Uint8ClampedArray(N*N*4);
 for(let i=0;i<field.length;i++){
  const p=field[i]*.53,grain=(r()-.5)*38,spot=r(),v=189+p+grain+(spot<.023?-53:spot>.985?38:0);
  data.set([v+p*.17,v,v-p*.28,255],4*i);
 }
 // Narrow, broken mineral veins and small pits, dispersed across the fired face.
 for(let k=0;k<17;k++){
  let x=r()*N,y=r()*N,angle=r()*6.28;
  const length=15+r()*70;
  for(let i=0;i<length;i++){
   angle+=(r()-.5)*.52;
   x+=Math.cos(angle);y+=Math.sin(angle);
   const off=4*((Math.floor(y)+N)%N*N+(Math.floor(x)+N)%N);
   const dark=1-Math.sin(i/length*Math.PI)*(.17+r()*.31);
   for(let j=0;j<3;j++)data[off+j]*=dark;
  }
 }
 const map=new T.DataTexture(new Uint8Array(data.buffer),N,N,T.RGBAFormat);
 map.wrapS=map.wrapT=T.RepeatWrapping;map.generateMipmaps=true;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.anisotropy=4;map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true;
 function material(){
  const m=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.0022,roughness:.94,vertexColors:true});
  m.onBeforeCompile=shader=>{
   shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
    vec3 center=instanceMatrix[3].xyz;
    vec2 start=fract(vec2(dot(center,vec3(.721,.547,.419)),dot(center,vec3(.362,.834,.781))));
    vec2 ext=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
    vMapUv=start+uv*ext*1.38;
    vBumpMapUv=vMapUv;`);
  };
  return m;
 }
 function shade(geo){
  const p=geo.attributes.position,c=[];
  for(let i=0;i<p.count;i++){
   const k=Math.abs(p.getZ(i))>.49?1:.57;
   c.push(k,k,k);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3));return geo;
 }
 function pave(scene){
  const rnd=random(298136),sets=[[],[],[],[]],obj=new T.Object3D();
  function brick(x,z,w,d,kind){
   const path=kind===1,edge=kind===2;
   const wave=Math.sin(x*2.34+z*.93)*.0021+Math.cos(z*3.02-x*.81)*.0014;
   const stable=(z>11.44||z< -4.92||Math.abs(x)>5.4||z>5.28&&Math.abs(x)>2.02);
   const factor=stable?.14:path?.62:1;
   const top=.0185+factor*(wave+(rnd()-.5)*.006);
   const gap=(path?.0045:.0055)+rnd()*.002;
   obj.position.set(x,top-.021,z);
   obj.rotation.set(-Math.PI/2+(rnd()-.5)*factor*.012,(rnd()-.5)*factor*.009,(rnd()-.5)*.006,'YXZ');
   obj.scale.set(w-gap,d-gap,.042);obj.updateMatrix();
   const stain=Math.max(0,Math.sin(x*1.4+z*.33)+Math.sin(z*1.63-x*.75)-.55);
   const warm=(rnd()-.5)*.044,wear=rnd();
   const v=(path?.555:edge?.385:kind===3?.37:.465)+(rnd()-.5)*.12-stain*.052+(wear<.027?.08:0);
   const color=new T.Color(v+warm+.047,v+.006,v-warm*.55-.046);
   const k=rnd();
   sets[k<.66?0:k<.85?1:k<.96?2:3].push({matrix:obj.matrix.clone(),color});
  }
  // Three courses of square bricks from the gate, continued to both wing doors.
  for(let i=0;i<41;i++)for(let j=-1;j<=1;j++)brick(j*.48,3.5+(i-20)*.48,.48,.48,1);
  for(const side of [-1,1]){
   for(let i=0;i<13;i++)for(let j=-1;j<=1;j++)brick(side*(.96+i*.48),3.5+j*.48,.48,.48,1);
   for(const [lo,hi]of [[-6.34,2.78],[4.22,13.34]]){
    for(let i=0;i<24;i++)brick(side*.801,lo+(i+.5)*.38,.162,.38,3);
    for(let i=0;i<57;i++)brick(side*6.75,lo+(i+.5)*.16,.42,.16,2);
    for(let i=0;i<57;i++){
     const z=lo+(i+.5)*.16;
     for(let x=.882-(i%2)*.157;x<6.54;x+=.31433){
      const a=Math.max(.882,x),b=Math.min(6.54,x+.31433);
      if(b-a>.04)brick(side*(a+b)/2,z,b-a,.16,0);
     }
    }
   }
  }
  for(let i=0;i<43;i++)brick((i-21)*.324,-6.407,.324,.134,3);
  for(const side of [-1,1])for(let row=0;row<26;row++){
   const z=9.18+row*.16;
   for(let i=0;i<15;i++)brick(side*(7.12+i*.32),z,.32,.16,0);
  }
  const m=material();m.roughness=.66;
  sets.forEach((items,k)=>{
   const a=[.012,.034,.063,.093][k],shape=new T.Shape();
   shape.moveTo(-.49+a,-.49);shape.lineTo(.484,-.49);shape.lineTo(.49,-.476);shape.lineTo(.49,.49-a*.53);shape.lineTo(.49-a*.6,.49);
   if(k===3){shape.lineTo(-.11,.49);shape.lineTo(-.157,.449);shape.lineTo(-.224,.49);}
   shape.lineTo(-.475,.49);shape.lineTo(-.49,.471);shape.lineTo(-.49,-.49+a*.91);shape.closePath();
   const geo=new T.ExtrudeGeometry(shape,{depth:.78,bevelSize:.01,bevelThickness:.11,bevelSegments:1,steps:1});
   geo.translate(0,0,-.39);
   const inst=new T.InstancedMesh(shade(geo),m,items.length);inst.name='courtyard-paving-'+k;
   items.forEach((item,i)=>{inst.setMatrixAt(i,item.matrix);inst.setColorAt(i,item.color);});
   inst.receiveShadow=true;scene.add(inst);
  });
 }
 return {pave,material,shade,random};
})();

window.buildCourtyardMasonry=function(scene){
 const T=THREE,D=window.CourtyardDetails;let seed=1637;
 const rand=window.courtyardClay.random(seed);
 const wallMeshes=[];scene.traverse(o=>{const p=o.geometry?.parameters;if(o.isMesh&&o.material===D.materials.brick&&(p?.height>2||p?.height===.85)&&Math.min(p.width,p.depth)<=.5)wallMeshes.push(o);});
 const mortar=new T.MeshStandardMaterial({color:'#524e47',roughness:1});
 const mat=window.courtyardClay.material();
 const sets=[[],[],[]];
 scene.updateMatrixWorld(true);
 for(const wall of wallMeshes){
  const p=wall.geometry.parameters,alongX=p.width>p.depth,length=alongX?p.width:p.depth,thickness=alongX?p.depth:p.width;
  wall.material=mortar;const rows=Math.round(p.height/.119),rh=p.height/rows;
  for(const side of [-1,1])for(let row=0;row<rows;row++){
   const y=-p.height/2+(row+.5)*rh;
   const course=.345+(rand()-.5)*.005,offset=row%2?-course/2:0;
   const base=y+p.height/2;
   for(let start=-length/2+offset;start<length/2;start+=course){
    const lo=Math.max(-length/2,start),hi=Math.min(length/2,start+course),width=hi-lo-.011;if(width<.045)continue;
    const u=(lo+hi)/2,depth=.024+rand()*.014;
    const rise=.0018*Math.sin(u*1.64+row*.35)+(rand()-.5)*.0015;
    const obj=new T.Object3D();obj.position.set(alongX?u:side*(thickness/2+.003),y+rise,alongX?side*(thickness/2+.003):u);
    obj.rotation.set(0,alongX?0:Math.PI/2,(rand()-.5)*.009);
    obj.scale.set(width-rand()*.004,rh-.009-rand()*.002,depth);obj.updateMatrix();obj.matrix.premultiply(wall.matrixWorld);
    // Broad damp zones and a few replacement bricks, rather than random multicolour noise.
    const strip=.5+.5*Math.sin(4.3*u+Math.sin(u*2.1)+wall.position.z);
    const damp=Math.max(0,1-base/(.48+.38*strip));
    const runoff=Math.pow(strip,6)*(.52+.48*Math.sin(y*.8+u*.2));
    const patch=Math.sin(u*2.01+side)+.74*Math.cos(base*4.1+wall.position.x*.6)+.31*Math.sin(u*9.1-y);
    const repair=patch>1.5;
    const age=(rand()-.5)*.074;
    const value=(p.height<1?.349:.487)+(rand()-.5)*.105-.12*damp-.054*runoff+(repair?.08:0)+.022*patch;
    const color=new T.Color(value*.964+age*.55+damp*.016,value*.979,value-age*.32-damp*.035);
    sets[rand()<.13?1:rand()<.08?2:0].push({matrix:obj.matrix.clone(),color});
   }
  }
 }
 sets.forEach((items,variant)=>{
  const shape=new T.Shape(),chip=variant===1?.045:.012;
  shape.moveTo(-.5+chip,-.5);shape.lineTo(.48,-.5);shape.lineTo(.5,-.46);shape.lineTo(.5,.46);shape.lineTo(.47,.5);if(variant===2){shape.lineTo(.2,.5);shape.lineTo(.13,.45);shape.lineTo(.06,.5);}shape.lineTo(-.48,.5);shape.lineTo(-.5,.46);shape.lineTo(-.5,-.5+chip);shape.closePath();
  const geo=new T.ExtrudeGeometry(shape,{depth:.7,bevelEnabled:true,bevelSize:.012,bevelThickness:.15,bevelSegments:1,steps:1});geo.translate(0,0,-.35);

  const sections=new Map(),shared=window.courtyardClay.shade(geo);
  for(const item of items){
   const m=item.matrix.elements,key=Math.floor(m[12]/7)+','+Math.floor(m[14]/7);
   if(!sections.has(key))sections.set(key,[]);
   sections.get(key).push(item);
  }
  for(const [key,items] of sections){
  const mesh=new T.InstancedMesh(shared,mat,items.length);mesh.name='masonry-bricks-'+variant+'-'+key;
  items.forEach((item,i)=>{mesh.setMatrixAt(i,item.matrix);mesh.setColorAt(i,item.color);});mesh.receiveShadow=true;mesh.castShadow=false;mesh.computeBoundingSphere();mesh.frustumCulled=true;scene.add(mesh);
  }
 });
 return {walls:wallMeshes.length,bricks:sets.reduce((n,a)=>n+a.length,0)};
};

;

// atmosphere.js
'use strict';
window.buildCourtyardSky=function(scene){
 const T=THREE,dir=new T.Vector3(-.22,.245,-.944).normalize();
 const material=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{sunDirection:{value:dir}},vertexShader:`varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec3 direction;uniform vec3 sunDirection;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 float fbm(vec2 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+13.1;a*=.5;}return v;}
 void main(){vec3 d=normalize(direction);float h=max(d.y,0.);float toward=max(dot(d,sunDirection),0.);
 vec3 horizon=mix(vec3(.48,.42,.39),vec3(.94,.43,.17),pow(toward,12.));
 vec3 sky=mix(horizon,vec3(.13,.24,.40),smoothstep(0.,.78,h));
 sky+=vec3(.5,.20,.055)*pow(toward,80.);
 float disk=1.-smoothstep(.010,.014,acos(clamp(dot(d,sunDirection),-1.,1.)));
 sky+=vec3(4.,2.5,1.1)*disk;
 vec2 p=d.xz/(max(d.y,.035)+.22);float n=fbm(p*vec2(2.8,10.)+vec2(4.,1.));
 float cloud=smoothstep(.47,.72,n)*smoothstep(.02,.12,h)*(1.-smoothstep(.65,.95,h));
 vec3 cloudColor=mix(vec3(.25,.28,.34),vec3(.75,.42,.25),pow(toward,5.));
 sky=mix(sky,cloudColor,cloud*.78);gl_FragColor=vec4(sky,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
 const dome=new T.Mesh(new T.SphereGeometry(70,32,20),material);dome.name='evening-sky';dome.renderOrder=-100;scene.add(dome);
 scene.fog.color.set('#a18b81');return {direction:dir};
};

;

// domestic.js
'use strict';
window.CourtyardDomestic=function({scene,wood,metal,colliders}){
 const T=THREE;let seed=162;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const mat=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.85,...extra});

 const speckle=document.createElement('canvas');speckle.width=512;speckle.height=256;
 const ctx=speckle.getContext('2d'),rng=window.courtyardClay.random(1542);
 ctx.fillStyle='#e4e1d5';ctx.fillRect(0,0,512,256);
 for(let j=0;j<17000;j++){
  ctx.fillStyle=j%5?'#59422a20':'#ffffff58';ctx.fillRect(rng()*512,rng()*256,1+rng()*3,.4+rng()*1.4);
 }
 for(let j=0;j<90;j++){
  ctx.fillStyle='#8e6d4529';ctx.fillRect(rng()*512,220+rng()*36,1+rng()*9,rng()*15);
 }
 const zinc=new T.CanvasTexture(speckle);zinc.colorSpace=T.SRGBColorSpace;
 const pail=mat('#c2c8c7',{map:zinc,bumpMap:zinc,bumpScale:.006,roughness:.48,metalness:.22});
 const iron=mat('#687472',{map:zinc,roughness:.51,metalness:.16});
 const straw=mat('#9d8358'),binding=mat('#6a5237'),rim=mat('#a2a49e',{metalness:.65,roughness:.4});
 function mesh(g,m,parent,pos=[0,0,0]){const o=new T.Mesh(g,m);o.position.set(...pos);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function tube(parent,points,r,m){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),12,r,5,false),m,parent);}
 function group(name,x,y,z){const g=new T.Group();g.name=name;g.position.set(x,y,z);scene.add(g);return g;}
 function bucket(x,z){const g=group('detailed-water-bucket',x,.035,z);
  const points=[[.15,0],[.17,.018],[.225,.35],[.228,.37],[.211,.375],[.207,.35],[.158,.036],[0,.036]].map(p=>new T.Vector2(...p));
  const geo=new T.LatheGeometry(points,48);const pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){const xx=pos.getX(i),yy=pos.getY(i),zz=pos.getZ(i),a=Math.atan2(zz,xx);const dent=1-.022*Math.exp(-Math.pow((a-.7)*5,2))*Math.sin(yy/.375*Math.PI);pos.setXYZ(i,xx*dent,yy,zz*dent);}geo.computeVertexNormals();mesh(geo,pail,g);
  for(const y of [.035,.11,.29,.37]){const radius=.17+y*.15;const ring=mesh(new T.TorusGeometry(radius,.009,8,48),rim,g,[0,y,0]);ring.rotation.x=Math.PI/2;}
  const handle=[];for(let i=0;i<=20;i++){const a=i*Math.PI/20;handle.push([Math.cos(a)*.214,.32+Math.sin(a)*.25,0]);}tube(g,handle,.008,rim);

  const grip=mesh(new T.CylinderGeometry(.018,.018,.151,20),wood,g,[0,.564,0]);grip.rotation.z=Math.PI/2;
  for(const k of [-1,1]){
   mesh(new T.BoxGeometry(.009,.085,.065),iron,g,[k*.217,.315,0]);
   const pin=mesh(new T.CylinderGeometry(.012,.012,.03,16),rim,g,[k*.222,.321,0]);pin.rotation.z=Math.PI/2;
   const hoop=mesh(new T.TorusGeometry(.018,.004,6,18),rim,g,[k*.223,.332,0]);hoop.rotation.y=Math.PI/2;
   const end=mesh(new T.TorusGeometry(.017,.0035,6,18),iron,g,[k*.073,.562,0]);end.rotation.y=Math.PI/2;
  }
  const water=mesh(new T.CircleGeometry(.181,48),mat('#709295',{metalness:.08,roughness:.17,transparent:true,opacity:.82,emissive:'#1e292c'}),g,[0,.16,0]);water.name='pail-water';water.castShadow=false;water.rotation.x=-Math.PI/2;
  for(let j=0;j<3;j++){
   const pts=[];for(let i=0;i<=12;i++){const a=.3+i*.11+j*1.56;pts.push([.173*Math.cos(a),.161,.173*Math.sin(a)])}
   tube(g,pts,.0016,rim);
  }
  colliders.push({x,z,w:.48,d:.48});return g;
 }

 function broom(x,z){
  const g=group('bound-straw-broom',x,.023,z);
  const fibres=[straw,mat('#b78d50'),mat('#96703c'),mat('#c8a065'),mat('#775431')];
  tube(g,[[0,.29,0],[-.061,.85,.143],[-.134,1.54,.362]],.021,wood);
  for(let i=0;i<208;i++){
   const u=rng()-.5,d=(rng()-.5)*.104;
   const o=tube(g,[[u*.438+.015*Math.sin(i),rng()*.028,d],[u*.38,.122,d+.022],[u*.151-.014,.35,d*.77+.024],[u*.086-.033,.51+rng()*.046,d*.55+.054]],.0022+rng()*.0024,fibres[i%5]);o.castShadow=false;
  }
  for(let j=0;j<3;j++)for(let n=0;n<3;n++){
   const y=.276+j*.088+n*.008;
   const o=mesh(new T.TorusGeometry(.049,.0045,6,24),j===1?iron:binding,g,[-.009-.01*j,y,.022+.011*j]);
   o.rotation.x=Math.PI/2;o.scale.set(2.26-j*.43,1.05-j*.057,1);
  }
  for(let i=0;i<6;i++)tube(g,[[-.121,1.398+i*.012,.324+i*.003],[-.124,1.405+i*.012,.329+i*.003]],.023,binding);
  colliders.push({x,z,w:.6,d:.32});return g;
 }
 function dustpan(x,z){
  colliders.push({x,z,w:.42,d:.45});const g=group('folded-metal-dustpan',x,.021,z);
  mesh(new T.BoxGeometry(.393,.009,.414),iron,g,[0,.008,0]);
  mesh(new T.BoxGeometry(.402,.006,.034),rim,g,[0,.007,-.213]);
  for(const k of [-1,1]){
   const side=new T.Shape();side.moveTo(-.199,.013);side.lineTo(.202,.013);side.lineTo(.202,.127);side.quadraticCurveTo(-.128,.103,-.199,.013);
   const cheek=mesh(new T.ExtrudeGeometry(side,{depth:.006,bevelEnabled:false}),iron,g,[k*.193,.001,0]);cheek.rotation.y=-Math.PI/2;
   tube(g,[[k*.194,.015,-.203],[k*.194,.074,-.084],[k*.194,.128,.2]],.0055,rim);
   tube(g,[[k*.163,.075,.192],[k*.076,.137,.189],[0,.255,.224]],.008,iron);
   mesh(new T.SphereGeometry(.009,8,6),rim,g,[k*.16,.077,.19]);
  }
  mesh(new T.BoxGeometry(.395,.12,.012),iron,g,[0,.068,.201]);
  tube(g,[[0,.083,.192],[0,.45,.268],[0,.68,.348]],.018,wood);
  tube(g,[[0,.53,.295],[0,.61,.32],[0,.68,.348]],.024,binding);return g;
 }
 function photograph(x,y,z){const g=group('framed-rehearsal-illustration',x,y,z);const c=document.createElement('canvas');c.width=512;c.height=384;const ctx=c.getContext('2d');
  ctx.fillStyle='#9b8b70';ctx.fillRect(0,0,512,384);ctx.fillStyle='#3e382f';ctx.fillRect(24,25,464,280);ctx.fillStyle='#c0b494';ctx.fillRect(63,47,386,193);ctx.strokeStyle='#5b5141';ctx.lineWidth=4;
  for(let i=0;i<3;i++){const x=150+i*105;ctx.fillStyle='#625440';ctx.beginPath();ctx.arc(x,105-i*8,15,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(x-12,120);ctx.lineTo(x-24,196);ctx.lineTo(x+25,196);ctx.lineTo(x+10,120);ctx.fill();ctx.beginPath();ctx.moveTo(x-10,135);ctx.lineTo(x-35,156);ctx.lineTo(x-49,131);ctx.moveTo(x+10,132);ctx.lineTo(x+37,148);ctx.lineTo(x+49,120);ctx.stroke();}
  for(let i=0;i<11;i++){ctx.fillStyle=i%2?'#71634e':'#554a3b';ctx.beginPath();ctx.arc(45+i*43,283+(i%3)*5,17,0,Math.PI*2);ctx.fill();}
  ctx.fillStyle='#473d32';ctx.font='23px KaiTi,serif';ctx.fillText('排练留影 · 场景插画',126,345);
  for(let i=0;i<1200;i++){ctx.fillStyle=i%2?'#ffffff0a':'#0000000a';ctx.fillRect(rand()*512,rand()*384,1,1);}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
  if(typeof Image!=='undefined'&&window.CourtyardPhoto){const im=new Image();im.onload=()=>{ctx.fillStyle='#c8b799';ctx.fillRect(0,0,512,384);ctx.filter='sepia(.6) saturate(.55) brightness(1.22)';ctx.drawImage(im,20,20,472,310);ctx.filter='none';ctx.fillStyle='#514331';ctx.font='21px KaiTi,serif';ctx.fillText('小院留影 · 原创场景',132,360);t.needsUpdate=true;};im.src=window.CourtyardPhoto;}
  mesh(new T.BoxGeometry(.79,.62,.035),wood,g);
  mesh(new T.PlaneGeometry(.70,.53),mat('#fff2d6',{map:t}),g,[0,0,.023]);
  for(const x of [-.38,.38])mesh(new T.BoxGeometry(.028,.62,.045),wood,g,[x,0,.025]);for(const y of [-.295,.295])mesh(new T.BoxGeometry(.79,.028,.045),wood,g,[0,y,.025]);
  tube(g,[[-.25,.31,-.01],[0,.46,-.014],[.25,.31,-.01]],.003,binding);const nail=mesh(new T.CylinderGeometry(.008,.008,.10,8),metal,g,[0,.46,-.035]);nail.rotation.x=Math.PI/2;g.rotation.y=Math.PI;return g;
 }
 return {bucket,broom,dustpan,photograph};
};

// A courtyard ginkgo. All branch and leaf placement is deterministic across saves.
window.buildAutumnTree=function(scene){
 const T=THREE, V=(...p)=>new T.Vector3(...p),rng=window.courtyardClay.random(110421),tau=Math.PI*2;
 const random=(lo,hi)=>lo+(hi-lo)*rng(),pick=a=>a[Math.floor(rng()*a.length)];
 const origin=V(-4.2,0,8.6),clock={value:0};
 // Fissures wander along the grain, with a separate seed for seasonal colour.
 const grain=window.courtyardClay.random(117),pixels=new Uint8ClampedArray(256*512*4);
 for(let y=0;y<512;y++)for(let x=0;x<256;x++){
  const t=y*tau/512,u=x+3.1*Math.sin(t*2+x*.05)+1.25*Math.sin(t*7+x*.12)+grain()*.92;
  const crack=Math.pow(.5+.5*Math.sin(u*.54+Math.sin(u*.22+t)),7);
  const v=157-77*crack+19*Math.cos(u*.16)+12*Math.sin(u*2.96+t*4)+(grain()-.5)*53;
  pixels.set([v,v*.86,v*.71,255],(y*256+x)*4);
 }
 const ridges=new T.DataTexture(new Uint8Array(pixels.buffer),256,512,T.RGBAFormat);
 ridges.wrapS=ridges.wrapT=T.RepeatWrapping;ridges.magFilter=T.LinearFilter;ridges.minFilter=T.LinearMipmapLinearFilter;ridges.generateMipmaps=true;ridges.colorSpace=T.SRGBColorSpace;ridges.needsUpdate=true;
 const bark=new T.MeshStandardMaterial({map:ridges,bumpMap:ridges,bumpScale:.008,roughness:.99,emissive:'#594431',emissiveMap:ridges});
 window.courtTreeBark=bark;window.courtForks=[];
 const twigs=new T.MeshLambertMaterial({color:'#62422a'});
 const twigParts=[],leaves=[],temp=new T.Object3D();
 function twig(a,b,rad){
  const v=b.clone().sub(a);
  temp.position.lerpVectors(a,b,.5);temp.scale.set(rad,v.length()+.003,rad);
  temp.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());temp.updateMatrix();twigParts.push(temp.matrix.clone());
 }
 function limb(points,r0,r1){
  const curve=new T.CatmullRomCurve3(points),n=r0>.13?42:r0>.04?24:6,m=r0>.13?46:r0>.04?18:6;
  const geo=new T.TubeGeometry(curve,n,1,m,false),p=geo.attributes.position,uv=geo.attributes.uv;
  for(let i=0;i<=n;i++){
   const t=i/n,axis=curve.getPointAt(t),radius=(r1+(r0-r1)*Math.pow(1-t,1.16))*(r0>.13?1:1+.32*Math.exp(-Math.pow((t-.103)*10,2)));
   for(let j=0;j<=m;j++){
    const k=i*(m+1)+j,a=j*tau/m;
    const ridge=.53*Math.cos(13*a+t*7)+.29*Math.sin(a*19-t*4)+.18*Math.cos(a*8+t*11);
    const point=V().fromBufferAttribute(p,k).sub(axis).multiplyScalar(radius*(1+.087*ridge+.055*Math.sin(5*a+3*t))).add(axis);
    p.setXYZ(k,...point.toArray());uv.setXY(k,j/m,t*(r0>.13?3.6:1.12));

   }
  }
  geo.computeVertexNormals();

  if(r0>.13||r0>.049&&r0<.079){
   const path=[];
   for(let j=0;j<=n;j++){
    const f=j/n;path.push([curve.getPointAt(f),Math.max(r0>.07?.011:.021,r1+(r0-r1)*Math.pow(1-f,1.16))]);
   }
   window.courtForks.push(path);geo.dispose();return curve;
  }
  const piece=new T.Mesh(geo,bark);piece.castShadow=piece.receiveShadow=true;scene.add(piece);
  return curve;
 }
 const trunk=limb([[0,.28,0],[-.065,.64,.01],[-.12,1.55,.06],[.075,2.46,.025],[.14,3.15,-.08],[.03,4.1,-.12],[.18,5.1,.1],[.31,6.1,.03],[.2,7.04,.18]].map(a=>origin.clone().add(V(...a))),.246,.018);
 for(let i=0;i<9;i++){
  const a=i*2.4,root=(r,y)=>origin.clone().add(V(Math.cos(a)*r,y,Math.sin(a)*r));
  limb([root(.11,.68),root(.214,.407),root(.365,.318),root(random(.45,.59),.291)],.078,.009);
 }
 function limit(p){
  p.x=Math.max(-5.04-Math.max(0,p.y-4.23)*.66,p.x);
  p.z=Math.min(11.35,p.z);return p;
 }
 const palette=['#efac19','#ffcb21','#f5b421','#facd35','#ffdf58','#f6bf22','#d8920d'];
 function sprig(a,b){
  twig(a,b,.006);
  const angle=rng()*tau;
  for(let j=0;j<5;j++){
   const stem=a.clone().lerp(b,.17+j*.205);
   for(let k=0;k<5;k++){
    const theta=angle+j*2.4+k*tau/5+random(-.32,.32);
    const tilt=random(-.75,.95),size=random(.078,.135);
    temp.position.copy(stem);
    temp.rotation.set(tilt,theta,random(-.78,.78),'YXZ');
    temp.scale.set(size*random(.82,1.15),size,size);temp.updateMatrix();
    const radius=Math.hypot(stem.x-origin.x,stem.z-origin.z);
    const bright=random(.69,1.09)*Math.min(1,.37+.28*radius+.12*(stem.y-3));
    leaves.push([temp.matrix.clone(),new T.Color(pick(palette)).multiplyScalar(bright)]);
   }
  }
 }
 for(let i=0;i<24;i++){
  const t=.284+i*.0296,start=trunk.getPointAt(t),angle=i*2.4+.37;
  const span=(1.96-Math.max(0,t-.53)*3)*random(.77,1.15);
  const step=(a,r,h)=>V(Math.cos(a)*r,h,Math.sin(a)*r);
  const reach=step(angle,span,random(.54,1.17));
  if(reach.x<0&&start.y<4)reach.x*=.26;
  const at=(v,h)=>limit(start.clone().addScaledVector(reach,v).add(V(.09*Math.sin(v*4),h,.071*Math.sin(v*5))));
  const arm=limb([start,at(.24,.15),at(.61,-.065),at(1,0)],.071-.041*t,.009);
  for(let j=0;j<7;j++){
   const a=angle+(j%2?1:-1)*random(.48,1.31),base=arm.getPointAt(.32+j*.11);
   const tip=limit(base.clone().add(step(a,random(.32,.79),random(.16,.88))));
   const mid=limit(base.clone().lerp(tip,.52).add(step(a+.75,.12,-.057)));
   limb([base,mid,tip],.021,.004);
   for(let k=0;k<6;k++){
    const u=k*.19,from=u<.5?base.clone().lerp(mid,u*2):mid.clone().lerp(tip,u*2-1);
    const to=limit(from.clone().add(step(a+2.4*k,random(.23,.46),random(-.16,.41))));
    sprig(from,to);
   }
  }
 }
 const fine=new T.InstancedMesh(new T.CylinderGeometry(.45,1,1,5,1,true),twigs,twigParts.length);
 twigParts.forEach((matrix,i)=>fine.setMatrixAt(i,matrix));fine.name='ginkgo-twigs';scene.add(fine);
 // Fan blade with radial ridges, a cleft, a wavy rim and a narrow petiole.
 function fan(n){
  const xyz=[],uv=[],idx=[],colors=[];
  for(let j=0;j<=n;j++){
   const f=j/n,u=2*f-1,a=u*1.03,edge=.752+.022*Math.sin(j*4.1)-.159*Math.exp(-u*u*110);
   for(const t of [0,1]){
    const r=t?edge:.013;
    xyz.push(Math.sin(a)*r,.02+t*(.115*u*u+.036*Math.sin(j*2.5)),.303+Math.cos(a)*r);
    uv.push(f,t);colors.push(t?1:.64,t?1:.57,t?.96:.45);
   }
   if(j<n){const b=2*j;idx.push(b,b+1,b+3,b,b+3,b+2);}
  }
  const k=xyz.length/3;
  xyz.push(-.009,0,0,.009,0,0,.014,.02,.319,-.014,.02,.319);idx.push(k,k+2,k+1,k,k+3,k+2);
  uv.push(0,0,1,0,1,1,0,1);for(let i=0;i<4;i++)colors.push(.68,.51,.4);
  const g=new T.BufferGeometry();
  for(const [name,values,size] of [['position',xyz,3],['uv',uv,2],['color',colors,3]])g.setAttribute(name,new T.Float32BufferAttribute(values,size));
  g.setIndex(idx);g.computeVertexNormals();return g;
 }
 function gold(wind,light){
  const m=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
  m.customProgramCacheKey=()=> 'november'+wind+light;
  m.onBeforeCompile=sh=>{
   sh.uniforms.treeTime=clock;
   sh.vertexShader='varying vec2 bladeUv;\n'+sh.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n bladeUv=uv;');
   sh.fragmentShader='varying vec2 bladeUv;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float rib=abs(fract(bladeUv.x*23.)-.5);
   diffuseColor.rgb*=1.-.18*(1.-smoothstep(.012,.072+fwidth(bladeUv.x)*2.,rib))*(1.-smoothstep(.006,.034,fwidth(bladeUv.x)));
   diffuseColor.rgb*=1.-.14*smoothstep(.91,1.,bladeUv.y);`);
   if(wind)sh.vertexShader='uniform float treeTime;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vec3 base=instanceMatrix[3].xyz;
    float flutter=sin(dot(base,vec3(5.6,2.8,7.7))+treeTime*4.2);
    transformed.y+=position.z*(.19*flutter+.13*sin(base.x*2.+treeTime*2.));
    transformed.x+=position.z*.067*sin(base.z*3.+treeTime*3.);`);
   sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    totalEmissiveRadiance+=diffuseColor.rgb*float(${light});`);
  };
  return m;
 }
 const crown=new T.InstancedMesh(fan(10),gold(true,.33),leaves.length);
 crown.name='golden-ginkgo';crown.castShadow=true;crown.receiveShadow=true;scene.add(crown);
 leaves.forEach(([m,c],i)=>{crown.setMatrixAt(i,m);crown.setColorAt(i,c);});
 const detail=fan(26),fallen=new T.InstancedMesh(detail,gold(false,.21),125);
 fallen.name='curled-veined-leaves';fallen.receiveShadow=true;scene.add(fallen);
 const clear=(x,z)=>x> -5.19&&x<-.52&&z>5.35&&z<11.55&&(Math.abs(x+4.2)>.85||Math.abs(z-8.6)>.85)&&!(x> -3.59&&x< -2.19&&z>7.27&&z<9.39);
 function landing(){
  for(;;){
   const a=rng()*tau,r=random(.9,3.35),x=-4.01+r*Math.cos(a),z=8.6+r*Math.sin(a);
   if(clear(x,z))return V(x,.022,z);
  }
 }
 for(let i=0;i<fallen.count;i++){
  const site=landing();
  temp.position.copy(site);temp.rotation.set(random(-.042,.013),rng()*tau,random(-.066,.066),'YXZ');
  temp.scale.setScalar(random(.081,.134));temp.updateMatrix();
  fallen.setMatrixAt(i,temp.matrix);fallen.setColorAt(i,new T.Color(pick(palette)).multiplyScalar(random(.52,.97)));
 }
 const drift=new T.InstancedMesh(detail,gold(false,.43),11);
 drift.name='fluttering-leaves';drift.frustumCulled=false;scene.add(drift);
 const paths=Array.from({length:drift.count},(_,i)=>{
  let start,end;
  do{
   start=V().setFromMatrixPosition(pick(leaves)[0]);
   end=V(start.x+random(.51,1.26),.023,start.z+random(-.75,.58));
  }while(!clear(end.x,end.z)||start.x< -5||start.x> -1.6||start.y<3.1);
  drift.setColorAt(i,new T.Color(pick(palette)));
  return {start,end,duration:random(10,17),offset:rng(),size:random(.093,.143)};
 });
 return function tick(ms){
  const t=ms*.001;clock.value=t;
  paths.forEach(({start,end,duration,offset,size},i)=>{
   const age=(t/duration+offset)%1,p=Math.min(1,age*2.12),s=Math.sin(Math.PI*p);
   temp.position.lerpVectors(start,end,p);
   temp.position.x+=s*.26*Math.sin(15*p+i);temp.position.z+=s*.23*Math.cos(11*p+i);
   temp.position.y+=s*.087*Math.cos(p*17);
   temp.rotation.set(s*1.4*Math.sin(i+p*19),p*8+i,s*1.12*Math.sin(i+p*14),'YXZ');
   temp.scale.setScalar(size*Math.min(1,age*42,Math.max(0,(.81-age)*8)));temp.updateMatrix();drift.setMatrixAt(i,temp.matrix);
  });
  drift.instanceMatrix.needsUpdate=true;
 };
};

;

// architecture.js
'use strict';
window.buildDetailedArchitecture=function(a){
 const {scene,box,cylinder,wood,red,stone,paper,brick,colliders,rod,mesh,batch,rand,maps}=a,T=THREE;
 const timber=wood.clone();timber.color.set('#84725f');const iron=new T.MeshStandardMaterial({color:'#514a3f',metalness:.65,roughness:.65});
 const tile=new T.MeshStandardMaterial({color:'#68727a',map:window.BeijingCourtyard.mineral,bumpMap:window.BeijingCourtyard.mineral,bumpScale:.008,roughness:.95});
 const cream=new T.MeshStandardMaterial({color:'#e2d2b3',map:maps.cloth,roughness:1,side:T.DoubleSide});
 // Closed gable ends prevent the exterior matte from appearing inside the rooms.
 function gable(x,z,width,angle=0){const s=new T.Shape();s.moveTo(-width/2,3.4);s.lineTo(0,4.8);s.lineTo(width/2,3.4);s.closePath();const m=brick.clone();m.side=T.DoubleSide;const o=mesh(new T.ShapeGeometry(s),m,x,0,z);o.rotation.y=angle;}
 for(const side of [-1,1]){gable(side*9.5,-7.35,5.8);gable(side*9.5,9.35,5.8);}gable(-7.4,-10,6.8,Math.PI/2);gable(7.4,-10,6.8,Math.PI/2);
 const geoCache=new Map();
 function bevel(x,y,z,w,h,d,m,r=.015){const key=[w,h,d,r].join(',');let geo=geoCache.get(key);if(!geo){const s=new T.Shape();s.moveTo(-w/2+r,-h/2+r);s.lineTo(w/2-r,-h/2+r);s.lineTo(w/2-r,h/2-r);s.lineTo(-w/2+r,h/2-r);s.closePath();geo=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*r),bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:r,bevelThickness:r,curveSegments:1});geo.translate(0,0,-d/2+r);geoCache.set(key,geo);}return mesh(geo,m,x,y,z);}
 // An uninterrupted eave silhouette with round tile mouths and projecting rafters.
 for(const side of [-1,1]){
  box(side*5.35,3.35,1,.13,.23,16.8,timber);box(side*5.38,3.22,1,.15,.06,16.9,red);
  const tileRows=[];for(let z=-7.4;z<9.5;z+=.23)for(let n=0;n<5;n++){const x=5.35+n*.35;tileRows.push({pos:[side*x,3.52+n*.065+(rand()-.5)*.008,z+(rand()-.5)*.008],rot:[0,side*Math.PI/2,0],scale:[1,1,.98+rand()*.04],color:new T.Color().setScalar(.86+rand()*.14)});}
  batch(window.courtyardTileGeometry(.12,.44).rotateX(-.184),tile,tileRows);
  const rafters=[];for(let z=-7.3;z<9.4;z+=.46)rafters.push({pos:[side*6.1,3.39,z],scale:[1.7,.1,.1]});batch(new T.BoxGeometry(1,1,1),timber,rafters);
  // Small corner braces beneath beams, not monumental palace brackets.
  for(const z of [-3.5,2,9]){
   for(const dz of [-.55,.55])rod([side*5.7,2.85,z],[side*5.7,3.25,z+dz],.048,timber);
   cylinder(side*5.7,.26,z,.2,.12,stone);cylinder(side*5.7,.08,z,.24,.16,stone);
  }
  // Upper transom band, recessed panels and thicker window reveals.
  for(const [z,d] of [[-2.2,9.6],[6.7,4.6]]){
   box(side*6.79,.69,z,.13,.85,d-.12,brick);

   box(side*6.67,1.12,z,.12,.07,d,wood);box(side*6.67,.28,z,.12,.07,d,wood);
  }
// Hinges sit on the room side of a continuous recessed stop.
 }
 const lacquer=new T.MeshStandardMaterial({map:maps.wood,color:'#ce8754',roughness:.68,emissive:'#29160c'});
 const walnut=new T.MeshStandardMaterial({map:maps.wood,color:'#a15e40',roughness:.48,emissive:'#1b0e07'});
 const brass=new T.MeshStandardMaterial({color:'#bb8d49',metalness:.55,roughness:.29});
 const backing=new T.MeshStandardMaterial({map:maps.cloth,color:'#eac99e',emissive:'#a6672e',emissiveIntensity:.26});
 function joinery(g){
  function put(geo,m,x,y,z){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o;}
  function bar(x,y,z,w,h,d,m=walnut){return put(new T.BoxGeometry(w,h,d),m,x,y,z);}
  function pull(x,y,z,face){
   for(const [r,l,m,offset] of [[.091,.014,iron,.007],[.071,.015,brass,.016],[.052,.018,iron,.024],[.023,.057,brass,.042]]){
    put(new T.CylinderGeometry(r,r,l,8),m,x+face*offset,y,z).rotation.z=Math.PI/2;
   }
   put(new T.TorusGeometry(.072,.009,9,28),brass,x+face*.064,y-.067,z).rotation.y=Math.PI/2;
  }
  // A paper-backed lattice with a narrow fret border on both faces.
  function light(y,z,h,w,cols,rows){
   bar(0,y,z,.023,h,w,backing);
   for(const f of [-1,1]){
    for(let i=0;i<=cols;i++)bar(f*.024,y,z-w/2+w*i/cols,.025,h+.024,.021,walnut);
    for(let j=0;j<=rows;j++)bar(f*.024,y-h/2+h*j/rows,z,.026,.022,w+.022,walnut);
    for(let i=1;i<cols;i++)for(const j of [1,rows-1]){
     const b=bar(f*.038,y-h/2+h*j/rows,z-w/2+w*i/cols,.008,.074,.074,lacquer);
     b.rotation.x=Math.PI/4;
    }
   }
  }
  return {bar,pull,light,put};
 }
// Local +X points towards the viewer. Short tenons alternate along each pair of rails.
 function brocade(g,y,z,h,w,cols,rows,face=1){
  const {bar}=joinery(g),x=.028*face;
  const dz=w/cols,dy=h/rows;
  for(let i=0;i<=cols;i++)bar(x,y,z-w/2+i*dz,.032,h,.023,walnut);
  for(let j=0;j<=rows;j++)bar(x,y-h/2+j*dy,z,.033,.023,w,walnut);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const u=z-w/2+(i+.5)*dz,v=y-h/2+(j+.5)*dy;
   if((i+j)%2===0){
    bar(x,v,u,.025,.017,dz,walnut);
    for(const sign of [-1,1])bar(x,v+sign*dy*.25,u+sign*dz*.23,.025,dy*.5,.016,walnut);
   }else{
    bar(x,v,u,.025,dy,.016,walnut);
    for(const sign of [-1,1])bar(x,v+sign*dy*.23,u-sign*dz*.25,.025,.016,dz*.5,walnut);
   }
  }
 }
 const silk=new T.MeshStandardMaterial({map:maps.cloth,color:'#d5bd94',emissive:'#b9773e',emissiveIntensity:.32});
 const cool=new T.MeshStandardMaterial({map:maps.cloth,color:'#b7ad98',emissive:'#886447',emissiveIntensity:.18});
 window.courtyardWindow=function(x,y,z,angle,warm,tilt){
  const frame=new T.Group();frame.name='courtyard-sash';frame.position.set(x,y,z);frame.rotation.y=angle;scene.add(frame);
  const {bar,put}=joinery(frame);
  bar(-.026,0,0,.052,1.67,1.84,wood);
  for(const u of [-.9,0,.9])bar(.036,0,u,.128,1.72,u===0?.064:.094,walnut);
  for(const v of [-.827,-.194,.827])bar(.043,v,0,.142,.071,1.89,walnut);
  bar(.049,-.91,0,.231,.103,2.026,stone);
  bar(.085,-.848,0,.168,.027,1.96,lacquer);
  bar(.05,.893,0,.188,.064,2,wood);
  for(const s of [-1,1]){
   const u=s*.443;
   for(const top of [true,false]){
    const h=top?.947:.557,v=top?.317:-.51;
    const sash=new T.Group();frame.add(sash);sash.position.set(.044,v+h/2,u);
    if(top&&tilt&&s===1)sash.rotation.z=.285;
    const center=-h/2,q=joinery(sash);
    q.bar(0,center,0,.021,h,.819,warm?silk:cool);
    for(const edge of [-1,1]){
     q.bar(.023,center,edge*.39,.068,h,.039,walnut);
     q.bar(.023,center+edge*(h/2-.019),0,.068,.038,.746,walnut);
     q.bar(.058,center,edge*.37,.009,h-.073,.012,lacquer);
    }
    if(top)brocade(sash,center,0,h-.08,.735,3,4);
    else{
     for(const k of [-1,0,1])q.bar(.027,center,k*.179,.031,h-.078,.022,walnut);
     for(const k of [-1,1])q.bar(.027,center+k*.151,0,.032,.021,.74,walnut);
    }
    for(const k of [-1,1]){
     q.bar(.062,-.032,k*.26,.013,.064,.046,iron);
     q.put(new T.SphereGeometry(.009,8,6),brass,.07,-.027,k*.26);
    }
    if(sash.rotation.z){
     bar(.015,v,u,.019,h,.81,cool);
     colliders.push({x:x+Math.cos(angle)*.16,z:z+Math.cos(angle)*u,w:.32,d:.82});
     for(const k of [-1,1]){
      const a=new T.Vector3(.102,-.164,u+k*.34),b=new T.Vector3(.319,-.102,u+k*.34);
      const stick=put(new T.CylinderGeometry(.012,.014,a.distanceTo(b),9),lacquer,...a.clone().lerp(b,.5).toArray());
      stick.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());
     }
    }
   }
   put(new T.TorusGeometry(.032,.006,7,16),brass,.124,-.243,u).rotation.y=Math.PI/2;
   bar(.108,-.211,u,.04,.028,.037,iron);
  }
 };
 for(const side of [-1,1])for(const z of [-5.6,0,7.5]){
  window.courtyardWindow(side*6.82,1.994,z,side===1?Math.PI:0,side<0||z<0,z===0);
  window.courtyardWindow(side*7.18,1.994,z,side===1?0:Math.PI,true,false);
 }
 for(const side of [-1,1]){
  const frame=new T.Group();frame.position.set(side*7,0,3.5);scene.add(frame);
  const f=joinery(frame);
  for(const edge of [-1,1]){
   f.bar(0,1.7,edge*.852,.324,3.4,.096);
   f.bar(0,1.365,edge*.557,.324,2.55,.086);
   f.bar(side*.138,1.365,edge*.508,.047,2.55,.064);
   f.bar(-side*.176,1.64,edge*.83,.038,3.28,.068,lacquer);
   f.bar(0,.72,edge*.7,.1,1.24,.215,lacquer);
   f.light(1.956,edge*.7,1.262,.208,1,8);
   for(const y of [.192,1.04,1.27])f.bar(0,y,edge*.7,.134,.094,.208);
   colliders.push({x:side*7,z:3.5+edge*.688,w:.36,d:.424});
  }
  f.bar(0,.055,0,.4,.074,1.61,stone);
  f.bar(0,.121,0,.322,.058,1.61);
  f.bar(0,2.668,0,.32,.16,1.61);
  f.bar(0,3.315,0,.32,.17,1.61);
  f.light(2.989,0,.485,1.61,10,3);
  f.bar(-side*.175,2.69,0,.05,.045,1.84,lacquer);
  const door=new T.Group();door.name=side>0?'east-room-door':'west-room-door';door.userData.dynamic=true;
  door.position.set(side*7.22,0,2.99);scene.add(door);
  const {bar,pull,put}=joinery(door);
  door.userData.length=1.02;
  for(const z of [.051,.969])bar(0,1.373,z,.102,2.56,.102);
  for(const [y,h]of [[.185,.184],[1.04,.18],[1.271,.1],[2.58,.146]])bar(0,y,.51,.102,h,.816);
  bar(0,1.914,.51,.023,1.187,.816,backing);
  bar(0,.613,.51,.056,.676,.816,lacquer);
  bar(0,1.176,.51,.056,.1,.816,lacquer);
  for(const face of [-1,1]){
   brocade(door,1.914,.51,1.187,.816,4,5,face);
   for(const inset of [0,.039]){
    for(const sign of [-1,1]){
     bar(face*.036,.613,.51+sign*(.38-inset),.016,.644-2*inset,.015);
     bar(face*.036,.613+sign*(.313-inset),.51,.017,.016,.763-2*inset);
    }
   }
   for(const z of [.27,.51,.75])bar(face*.037,1.176,z,.019,.052,.052,brass).rotation.x=Math.PI/4;
   pull(face*.051,1.06,.823,face);
   for(const y of [.185,1.04,2.58]){
    bar(face*.056,y,.109,.013,.053,.218,iron);
    for(const z of [.07,.182])put(new T.SphereGeometry(.012,8,6),brass,face*.063,y,z);
   }
  }
  for(const y of [.185,1.04,2.58])put(new T.CylinderGeometry(.032,.032,.135,16),iron,0,y,0);
 }

 // The gate closes against the outer rebate. Its raised sill stays behind the swing.
 const oxblood=new T.MeshStandardMaterial({map:maps.wood,color:'#844234',roughness:.72});
 box(0,.079,12.09,3.35,.12,.44,stone);
 box(0,.181,12.145,2.12,.084,.102,walnut);
 box(0,3.084,12.18,3.48,.28,.48,walnut);
 box(0,2.928,12.15,3.08,.078,.096,walnut);
 box(0,3.263,12.085,3.65,.087,.38,lacquer);
 for(const side of [-1,1]){
  bevel(side*1.83,1.63,12.05,.32,3.26,.42,red,.025);
  box(side*1.433,1.477,12.195,.49,2.954,.464,brick,true);
  box(side*1.437,.26,11.924,.504,.52,.119,stone);
  box(side*1.113,1.54,12.19,.154,2.82,.39,walnut);
  box(side*1.112,1.54,11.985,.083,2.82,.023,lacquer);
  box(side*1.418,2.826,11.92,.535,.142,.13,stone);
  const pin=new T.Mesh(new T.CylinderGeometry(.08,.08,.164,8),lacquer);
  pin.rotation.x=Math.PI/2;pin.position.set(side*.48,3.096,11.879);scene.add(pin);
  const core=new T.Mesh(new T.CylinderGeometry(.052,.052,.018,8),walnut);
  core.rotation.x=Math.PI/2;core.position.set(side*.48,3.096,11.793);scene.add(core);
  colliders.push({x:side*1.111,z:12.16,w:.252,d:.44});
  box(side*1.025,1.56,12.142,.111,2.78,.096,walnut);
  const g=new T.Group();scene.add(g);g.name='gate-leaf-'+side;g.userData.dynamic=true;
  g.position.set(side*1.02,0,12.03);g.userData.length=1.02;
  const panel=new T.Group();panel.rotation.y=-side*Math.PI/2;g.add(panel);
  const {bar,pull,put}=joinery(panel);
  bar(0,1.54,.51,.073,2.79,1.02,walnut);
  for(let i=0;i<6;i++)bar(0,1.54,(i+.5)*.17,.088,2.79,.167,oxblood);
  for(const y of [.32,1.08,2.13,2.78]){
   bar(-side*.067,y,.51,.046,.105,1.02,walnut);
   for(let n=0;n<4;n++)put(new T.SphereGeometry(.017,9,6),brass,-side*.091,y,.12+n*.26);
  }
  for(const face of [-1,1]){
   put(new T.CylinderGeometry(.13,.13,.014,12),iron,face*.05,1.48,.819).rotation.z=Math.PI/2;
   put(new T.TorusGeometry(.111,.005,6,24),brass,face*.059,1.48,.819).rotation.y=Math.PI/2;
   pull(face*.058,1.48,.819,face);
  }
  for(const z of [.052,.968])bar(-side*.049,1.54,z,.01,2.78,.075,walnut);
  for(const y of [.28,1.6,2.82])put(new T.CylinderGeometry(.038,.224/6,.21,14),iron,0,y,0);
 }

 // Keep both stair landings open beneath the lintel.
 bevel(0,3.4,-7.02,9.3,.26,.3,wood,.025);
 // The cloth itself stays softly luminous, free of the roof's hard exterior shadows.
 for(const o of scene.children){if(o.isMesh&&o.geometry.type==='BoxGeometry'&&Math.abs(o.position.z+7)<.01&&o.position.y===2.05)o.receiveShadow=false;}
 // Ceiling beams visible from the first-person work areas.
 for(const side of [-1,1])for(const z of [-6,-2,2,6,8]){bevel(side*9.45,3.15,z,4.7,.16,.18,wood);}
 // Table aprons, lower stretchers, brass corners, and papers in actual volume.
 for(const [x,z,w,d]of [[9.5,-3.5,2,1.2],[-9.5,5,2.6,1.3],[-9.5,-3.5,2,1],[10.5,7.85,2,1]]){
  bevel(x,.94,z,w+.04,.08,d+.04,wood,.018);
  for(const dz of [-d/2+.1,d/2-.1])bevel(x,.73,z+dz,w-.17,.18,.07,timber);
  for(const dx of [-w/2+.13,w/2-.13])box(x+dx,.27,z,.07,.06,d-.15,wood);
 }
 // Work cloth under the main tray, slightly offset and folded at the edge.
 const cloth=bevel(9.5,.987,-3.5,.86,.012,.64,cream,.003);cloth.rotation.y=.025;
 // Sample sheets and thin leather silhouettes hung on the wall behind the table.
 for(const [x,part]of [[8.2,'body'],[9.1,'head']]){
  const sheet=new T.Mesh(new T.PlaneGeometry(.65,.88),cream);sheet.position.set(x,2.08,-6.83);scene.add(sheet);
  const print=new T.Mesh(new T.PlaneGeometry(.48,.7),new T.MeshBasicMaterial({map:maps[part],alphaTest:.3,color:'#765a41',side:T.DoubleSide}));print.position.set(x,2.08,-6.82);scene.add(print);cylinder(x,2.54,-6.82,.018,.025,iron);
 }
 // Bound volumes sit between the uprights, with the workshop set beside the practice screen.
 for(const side of [-1,1]){
  const {z,width,levels}=window.CourtyardBooks.layout(side),x=side*11.59;
  box(x,.24,z,.52,.4,width,wood,true);
  box(side*11.84,1.31,z,.04,1.74,width,timber);
  for(const end of [-1,1])bevel(x,1.32,z+end*(width/2+.027),.53,1.76,.054,wood);
  for(const [row,y]of levels.entries()){
   bevel(x,y,z,.53,.064,width,wood);
   window.CourtyardBooks.shelf(scene,side,y,row);
  }
  bevel(x,2.148,z,.56,.08,width+.16,wood);
  const light=new T.PointLight(side>0?'#ffe4bc':'#ffd598',3.3,3.7,2);light.position.set(side*10.5,2.48,z);scene.add(light);
 }
 // Soft contact shading grounds furniture and columns without expensive extra shadow lights.
 const shadowMaterial=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{strength:{value:.3}},vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 vUv; uniform float strength; void main(){float r=length((vUv-.5)*2.);gl_FragColor=vec4(.08,.065,.045,(1.-smoothstep(.15,1.,r))*strength);}',polygonOffset:true,polygonOffsetFactor:-1});
 function contact(x,z,w,d,y=.043){const o=new T.Mesh(new T.PlaneGeometry(w,d),shadowMaterial);o.rotation.x=-Math.PI/2;o.position.set(x,y,z);scene.add(o);}
 for(const [x,z,w,d]of [[9.5,-3.5,2.8,1.9],[-9.5,5,3.2,2],[-9.5,-3.5,2.7,1.8],[10.5,7.85,2.7,1.8],[-4.2,8.6,2,2]])contact(x,z,w,d);
 for(const side of [-1,1])for(const z of [-3.5,2,9])contact(side*5.7,z,.9,.9);
 for(const x of [-3,3])for(const z of [-4.5,-2.8])contact(x,z,3.4,1.1);
 // Dusk sky gradient replaces the flat clear-color background.
 window.buildCourtyardSky(scene);
};

;

// art.js
'use strict';
// Original, modular environment assets. No external network or model dependency.
window.buildCourtyardArt=function({scene,box,cylinder,wood,brick,red,stone,paper,gold,colliders}){
 const T=THREE, mesh=(geo,mat,x,y,z)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;};
 const material=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.88,...extra});
 let seed=812;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 function surface(kind){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=kind==='wood'?'#b6a28a':'#b6b4ae';g.fillRect(0,0,256,256);for(let i=0;i<15000;i++){const a=rand()*.12;g.fillStyle=rand()>.5?`rgba(0,0,0,${a})`:`rgba(255,255,255,${a})`;g.fillRect(rand()*256,rand()*256,kind==='wood'?1:2,kind==='wood'?10:2);}if(kind==='wood'){for(let i=0;i<90;i++){g.strokeStyle=`rgba(40,24,13,${rand()*.18})`;g.beginPath();g.moveTo(i*3,0);g.bezierCurveTo(i*3+12,80,i*3-8,150,i*3,256);g.stroke();}}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;return t;}
 const stoneTexture=window.CourtyardDetails.maps.stone,woodTexture=window.CourtyardDetails.maps.wood;

 const dark=material('#382c29'),trim=wood,bark=material('#756751',{map:woodTexture,bumpMap:woodTexture,bumpScale:.08}),soil=material('#48443b'),tile=material('#636d75',{map:window.BeijingCourtyard.mineral,bumpMap:window.BeijingCourtyard.mineral,bumpScale:.008}),brass=material('#9d804c',{metalness:.4,roughness:.48});
 function rod(a,b,r,m){const start=new T.Vector3(...a),end=new T.Vector3(...b),v=end.clone().sub(start);const o=mesh(new T.CylinderGeometry(r*.75,r,v.length(),7),m,...start.clone().add(end).multiplyScalar(.5).toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;}
 function batch(geo,mat,items){const o=new T.InstancedMesh(geo,mat,items.length),d=new T.Object3D();items.forEach((p,i)=>{d.position.set(...p.pos);d.rotation.set(...(p.rot||[0,0,0]));d.scale.set(...(p.scale||[1,1,1]));d.updateMatrix();o.setMatrixAt(i,d.matrix);if(p.color)o.setColorAt(i,new T.Color(p.color));});o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;}
 window.courtyardClay.pave(scene);
 // Rounded tile rows follow each gable slope; instancing bounds draw calls.
 function tiledRoof(x,z,w,d){
  const rise=d===2?1.3:2.5,peak=d===2?4.24:4.84,tiles=[],slope=Math.atan(rise/d),step=.225;
  for(let dx=-w/2+.11;dx<w/2;dx+=step)for(const side of [-1,1])for(let dz=.18;dz<d/2;dz+=.43){
   const tone=.82+rand()*.15;
   tiles.push({pos:[x+dx+(rand()-.5)*.009,peak-dz*rise/d+(rand()-.5)*.009,z+side*dz],rot:[side*slope,(rand()-.5)*.012,(rand()-.5)*.014],scale:[.98+rand()*.04,.58,.97+rand()*.06],color:new T.Color().setRGB(tone*.97,tone,tone)});
  }
  batch(window.courtyardTileGeometry(.117,.57),tile,tiles);
  const ridge=[];for(let xx=-w/2;xx<w/2;xx+=.39)ridge.push({pos:[x+xx+.18,peak+.1,z],rot:[0,Math.PI/2,0],color:new T.Color().setScalar(.88+rand()*.12)});
  batch(window.courtyardTileGeometry(.18,.43),tile,ridge);
  for(const side of [-1,1]){box(x,3.49,z+side*d/2,w,.18,.16,trim);for(let dx=-w/2;dx<w/2;dx+=.46)box(x+dx,3.38,z+side*(d/2-.12),.12,.14,.48,wood);}
 }

 function wingTiles(x){const before=scene.children.length;tiledRoof(0,0,16.8,5.8);const g=new T.Group();scene.children.slice(before).forEach(o=>g.add(o));g.rotation.y=Math.PI/2;g.position.set(x,0,1);scene.add(g);}
 wingTiles(-9.5);wingTiles(9.5);tiledRoof(0,-10,15,6.8);tiledRoof(0,12.6,4.8,2);
 // Corridor beams, bases and inset lattice screens over the existing solid walls.
 for(const side of [-1,1]){
  for(const [z,d] of [[-2.2,9.6],[6.7,4.6]])box(side*6.85,.18,z,.36,.36,d,stone);
  for(const z of [-3.5,2,9]){box(side*5.7,.15,z,.42,.3,.42,stone);box(side*5.7,3.1,z,.5,.15,.45,trim);}


 }
 // Portable teaching shadow window is assembled in fabric.js.
 // Raised planting bed for the ginkgo.
 const tx=-4.2,tz=8.6;box(tx,.13,tz,1.45,.26,1.45,stone,true);box(tx,.28,tz,1.25,.04,1.25,soil);

 // Stone bench, enamel cup, and a few restrained objects at the perimeter.
 box(4.3,.48,9,1.7,.15,.5,stone,true);for(const x of [3.7,4.9])box(x,.24,9,.22,.48,.38,stone);
 const enamel=material('#d3d2bd',{roughness:.35});cylinder(4.5,.65,9,.09,.2,enamel);const rim=mesh(new T.TorusGeometry(.09,.008,6,20),dark,4.5,.75,9);rim.rotation.x=Math.PI/2;const handle=mesh(new T.TorusGeometry(.055,.012,6,12),enamel,4.61,.66,9);handle.rotation.y=Math.PI/2;

 function sheet(x,y,z,w=.35,d=.42){const o=box(x,y,z,w,.008,d,material('#c9b796'));o.rotation.y=(rand()-.5)*.3;return o;}
 function tray(x,z){const before=scene.children.length;box(x,1.018,z,.72,.035,.54,trim);box(x,1.042,z,.66,.012,.48,material('#bcb19b'));for(const dz of [-.26,.26])box(x,1.055,z+dz,.74,.05,.025,wood);for(const dx of [-.35,.35])box(x+dx,1.055,z,.025,.05,.54,wood);scene.children.slice(before).forEach(o=>o.position.y+=x>0?-.0065:-.0195);}

 for(const [x,z] of [[-9.5,5]]){tray(x,z);box(x+.65,.99,z+.3,.035,.018,.35,brass).rotation.y=.14;cylinder(x-.15,1.081,z-.47,.065,.2,trim);for(let i=0;i<3;i++)rod([x-.17+i*.025,1.12,z-.47],[x-.2+i*.045,1.36,z-.48],.009,wood);}
 // Thin articulated teaching figure: perforated skirt and shaped profile, not a 3D doll.
 function figure(x,y,z,scale,flat=false,role){const g=window.CourtyardDetails.makePuppet({role});scene.add(g);g.position.set(x,y,z);g.scale.setScalar(scale);if(flat)g.rotation.x=-Math.PI/2;return g;}


 // Spare figures and scenery panels are kept alongside the operator, not on the route.
 for(let i=0;i<3;i++){figure(-5.2+i*.52,1.35,-12.55,.65,false,["q","w","g"][i]);rod([-5.2+i*.52,2,-12.55],[-5.2+i*.52,2.5,-12.55],.009,trim);}
 box(-4.7,2.5,-12.5,2,.08,.12,wood);sheet(2.14,.949,-9,.3,.3);
 for(let i=0;i<4;i++){const panel=box(-5.4+i*.43,1.371,-11,.035,.85,.65,paper);panel.rotation.z=.08;}
 box(4.8,.5,-11.9,1.8,.84,.8,wood,true);for(const dx of [-.65,.65])box(4.8+dx,.44,-11.48,.07,.75,.025,brass);
 // Background silhouette beyond the boundary creates depth without expanding the map.
 // Exterior is now represented only by image planes in living.js.
 window.buildDetailedArchitecture({scene,box,cylinder,wood,red,stone,paper,brick,colliders,rod,mesh,batch,rand,materials:window.CourtyardDetails.materials,maps:window.CourtyardDetails.maps});
 return {figure};
};



;

// hutong.js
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











;

// living.js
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





;

// static-batch.js
'use strict';
// Merge fixed scenery by material; animated cloth and interaction markers stay independent.
window.batchCourtyardStatic=function(scene){
 const T=THREE,groups=new Map();scene.updateMatrixWorld(true);
 const local=new T.Matrix4().copy(scene.matrixWorld).invert();
 scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material)||o.material.isShaderMaterial||o.name.startsWith('exterior-'))return;for(let p=o;p&&p!==scene;p=p.parent)if(p.userData.dynamic)return;const g=o.geometry;if(!g.attributes.position||!g.attributes.normal||!g.attributes.uv)return;const key=o.material.uuid+':'+o.castShadow+':'+o.receiveShadow;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(o);});
 for(const objects of groups.values()){if(objects.length<3)continue;const pieces=objects.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(new T.Matrix4().multiplyMatrices(local,o.matrixWorld));return g;});const geometry=new T.BufferGeometry();for(const [name,size]of [['position',3],['normal',3],['uv',2]]){const count=pieces.reduce((n,g)=>n+g.attributes[name].array.length,0),array=new Float32Array(count);let offset=0;for(const g of pieces){array.set(g.attributes[name].array,offset);offset+=g.attributes[name].array.length;}geometry.setAttribute(name,new T.BufferAttribute(array,size));}geometry.computeBoundingSphere();const merged=new T.Mesh(geometry,objects[0].material);merged.name='static-scenery';merged.castShadow=objects[0].castShadow;merged.receiveShadow=objects[0].receiveShadow;scene.add(merged);objects.forEach(o=>o.removeFromParent());pieces.forEach(g=>g.dispose());}
};

;

// exploration.js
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

;

// stage-platform.js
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

;

// doors.js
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

;

// lighting.js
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

;

// master.js
'use strict';
// Coordinates in metres, +Z faces the workshop aisle.
window.buildShadowMaster=function({scene,camera,station,stations,colliders,toast,getProgress}){
 const T=THREE,V=(...a)=>new T.Vector3(...a),pi=Math.PI;
 function joint(parent,name,x=0,y=0,z=0){
  const o=new T.Group();o.name=name;o.position.set(x,y,z);parent.add(o);return o;
 }
 const actor=joint(scene,'workshop-master',-9.98,.04,-2.35);
 actor.userData.dynamic=true;actor.rotation.y=.23;
 const mat=(color,opts={})=>new T.MeshStandardMaterial({color,roughness:.83,...opts});
 const fabric=c=>mat(c,{map:window.CourtyardDetails.maps.cloth,bumpMap:window.CourtyardDetails.maps.cloth,bumpScale:.0021});
 const linen=mat('#cdc6b4',{side:T.DoubleSide,bumpMap:window.CourtyardDetails.maps.cloth,bumpScale:.00044,roughness:.93});
 const blush=mat('#bd7355'),crease=mat('#8e4c3b'),ink=mat('#241c1b');
 const sole=mat('#ac9878'),cord=mat('#aa7c49',{roughness:.69});
 function mesh(parent,geo,m,x=0,y=0,z=0){
  const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o;
 }
 function oval(g,m,x,y,z,w,h,d){
  const o=mesh(g,new T.SphereGeometry(1,24,16),m,x,y,z);o.scale.set(w,h,d);return o;
 }
 function line(g,m,r,...pts){
  const curve=new T.CatmullRomCurve3(pts.map(p=>V(...p)));
  return mesh(g,new T.TubeGeometry(curve,Math.max(5,pts.length*3),r,7,false),m);
 }
 function circle(g,m,x,y,z,r,width){
  return mesh(g,new T.TorusGeometry(r,width,7,36),m,x,y,z);
 }
 // The trousers use the earlier, worn cotton atlas.
 const atlas=window.masterOutfit?new T.TextureLoader().load(window.masterOutfit):null;
 if(atlas){atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=4;}
 function textile(tint,gain){
  const m=mat(atlas?'#ffffff':tint,{map:atlas,bumpMap:atlas,bumpScale:.00072,roughness:.94,side:T.DoubleSide});
  if(atlas)m.color.multiplyScalar(gain);
  return m;
 }
 const trousers=textile('#4d4743',1.32);
 const sq=x=>Math.exp(-x*x),mix=(a,b,t)=>a+(b-a)*t;
 function pattern(g,name,m,n,h,fn){
  const positions=[],uv=[],idx=[];
  for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
   const [v,x,y]=fn(i/n,j/h);
   positions.push(v.x,v.y,v.z);uv.push(x/1024,1-y/1536);
   if(i&&j){const k=j*(n+1)+i;idx.push(k-n-2,k-n-1,k,k-n-2,k,k-1);}
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(idx);geo.computeVertexNormals();
  const o=mesh(g,geo,m);o.name=name;return o;
 }
 const seam=fabric('#66707c'),binding=fabric('#303749'),welt=mat('#d0bf9b');
 const lower=[];
 // Directional light falls off in the recesses of the garment and under the hem.
 function clothTone(piece,tones){
  piece.geometry.setAttribute('color',new T.Float32BufferAttribute(tones,3));
  piece.material.vertexColors=true;
  return piece;
 }
 const gabardine=trousers.clone();
 gabardine.color.multiplyScalar(1.27);gabardine.roughness=.89;
 const shoeCotton=mat('#33363b',{bumpMap:window.CourtyardDetails.maps.cloth,bumpScale:.00085,roughness:.91}),weltCloth=fabric('#88807a'),ankleCloth=fabric('#8f8a78');
 const thread=mat('#a29a80'),shank=mat('#41382d'),piping=mat('#342f2a');
 for(const m of [shoeCotton,weltCloth,ankleCloth,shank,piping])m.side=T.DoubleSide;
 // Feathered contact shadows stay in the sole's local space.
 function groundShade(parent,width,depth,z,alpha,soft,y){
  const geo=new T.PlaneGeometry(2*width,2*depth,30,40),p=geo.attributes.position,rgba=[];
  for(let k=0;k<p.count;k++){
   const r=Math.hypot(p.getX(k)/width,p.getY(k)/depth);
   rgba.push(1,1,1,alpha*(1-T.MathUtils.smoothstep(r,soft,1))**1.6);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(rgba,4));
  const o=mesh(parent,geo,new T.MeshBasicMaterial({color:'#090604',vertexColors:true,transparent:true,depthWrite:false}),0,y,z);
  o.rotation.x=-pi/2;o.castShadow=o.receiveShadow=false;o.name='floor-contact';
 }
 groundShade(actor,.395,.35,-.045,.37,.06,.00055);
 // The window casts a broad, soft shadow opposite its light. A small number of
 // overlapping lobes follow the weight shift without a second shadow-map pass.
 const cast=joint(scene,'workshop-floor-penumbra',actor.position.x,.04,actor.position.z);
 cast.userData.dynamic=true;cast.rotation.y=.654;
 groundShade(cast,.34,.61,-.34,.36,.28,.0006);
 groundShade(cast,.435,.73,-.862,.31,.36,.00068);
 groundShade(cast,.326,.412,-1.363,.23,.21,.00072);
 for(const s of [-1,1]){
  const spread=s>0?.124:.135,step=s>0?.082:-.079;
  const leg=joint(actor,'trouser',s*spread,0,step);
  // The supporting shin rises nearly straight from the heel, the other knee
  // remains elastically flexed. A slightly oblique hem settles over the shoe.
  const shape=new T.CatmullRomCurve3([[.095,.071,.071],[.113,.073,.074],[.143,.074,.079],[.191,.07,.077],[.268,.073,.081],[.33,.075,.085],[.397,.076,.083],[.46,.081,.09],[.53,.082,.093],[.607,.09,.103],[.69,.096,.105],[.786,.092,.096]].map(p=>V(...p)));
  const tones=[];
  function panel(u,v,colors=false){
   const a=2*pi*(u-.5),c=Math.cos(a),b=Math.sin(a),{x:h,y:w,z:d}=shape.getPointAt(v);
   const hem=sq((h-.095)/.073),stride=T.MathUtils.smoothstep(h,.145,.742);
   const knee=sq((h-.45)/.134),outer=s*b;
   const y=h+hem*(.011*c-.006*outer+.002*Math.cos(a*3+s))+.004*s*(1-stride);
   const bend=s>0?.024:.054;
   const z=bend*knee-step*stride-.012*sq((h-.298)/.084)+.013*hem;
   const x=s*(.081-spread)*stride+.007*s*knee;
   // A few individual compression folds and directional creases, rather than uniform rings.
   const crease=(center,skew,bias,radius)=>sq((y-center-skew*outer-bias*c)/radius);
   const f1=.010*crease(.147+s*.005,.015,-.014,.017)-.006*crease(.165+s*.005,.014,-.015,.01);
   const f2=.007*crease(.19,-.022,.02,.021)-.004*crease(.211,-.023,.021,.011);
   const f3=(.009*crease(.436+s*.014,-.027,.023,.018)-.007*crease(.455+s*.014,-.03,.025,.011))*(.74-.36*c);
   const f4=(.008*crease(.5+s*.012,.027,.014,.023)-.004*crease(.522+s*.012,.026,.01,.013))*(.8-.33*c);
   const f5=.005*crease(.396,-.031,-.027,.017)*sq((outer-.4)/.76);
   const pinTuck=.0037*Math.cos(7*a+s+6*y)+.0018*Math.cos(13*a-10*y)+.0022*Math.cos(5*a+20*y);
   const fall=(1-.46*knee)*pinTuck;
   const fold=(f1+f2+f3+f4+f5+fall)*T.MathUtils.smoothstep(v,0,.047);
   const volume=1+.045*sq((h-.6)/.13)*c;
   const p=V(x+(.87*w+fold*.75)*b,y,z+(.87*d+fold*.75)*volume*c);
   if(colors){
    const ao=(.94+.07*outer)*(1-.42*T.MathUtils.smoothstep(y,.644,.739))*(1-.22*hem+.15*Math.tanh(fold*119));
    tones.push(ao*.9,ao*.959,ao*1.05);
   }
   const across=2*Math.asin(Math.sin(a))/pi;
   return [p,499+s*(162-44*v)+across*(88+6*v),1515-760*v];
  }
  const clothLeg=clothTone(pattern(leg,'creased-trousers',gabardine,72,124,(u,v)=>panel(u,v,true)),tones);
  const seamPoint=(i,offset=0)=>panel(.5+s*(.25+offset),i)[0].toArray();
  const sideSeam=line(leg,binding,.00165,...Array.from({length:74},(_,i)=>seamPoint(i/74)));
  const topStitch=line(leg,seam,.00062,...Array.from({length:74},(_,i)=>seamPoint(i/74,.011)));
  const roll=line(leg,binding,.00165,...Array.from({length:73},(_,i)=>panel(i/72,.001)[0].toArray()));
  const cuff=line(leg,seam,.00071,...Array.from({length:73},(_,i)=>panel(i/72,.015)[0].toArray()));
  const facing=pattern(leg,'trousers-hem',binding,72,4,(u,v)=>{
   const p=panel(u,.002)[0];
   return [V(p.x*(1-.11*v),p.y+.018*v,p.z*(1-.11*v)),1024*u,1536*v];
  });
  // Transfer pelvis motion to the legs while both shoes remain planted.
  for(const piece of [clothLeg,sideSeam,topStitch,roll,cuff,facing]){
   const geo=piece.geometry,base=geo.attributes.position;
   geo.morphAttributes.position=[-1,1].map(dir=>{
    const attr=base.clone();
    for(let i=0;i<base.count;i++){
     const y=base.getY(i),hip=T.MathUtils.smoothstep(y,.175,.735),k=sq((y-.445)/.114);
     const crease=.0038*sq((y-.426)/.084)*Math.sin(y*85+s*29*base.getX(i));
     attr.setXYZ(i,base.getX(i)+dir*(.031*hip+.007*k),
      y-dir*(.004*hip+s*.003*k),base.getZ(i)+dir*(.018*hip+.012*k+crease));
    }
    return attr;
   });
   piece.updateMorphTargets();lower.push(piece);
  }
  const foot=joint(leg,'cloth-shoe');foot.rotation.y=s>0?.112:-.278;
  groundShade(foot,.113,.218,.048,.58,.28,.0008);
  groundShade(foot,.075,.163,.048,.81,.66,.001);
  // Asymmetric last, softened square toe, waist pinch and upturned toe spring.
  function last(a){
   const c=Math.cos(a),b=Math.sin(a),d=Math.sign(c)*Math.pow(Math.abs(c),.845);
   const W=.0538+.0055*d-.007*sq((d+.39)/.26);
   const x=Math.sign(b)*Math.pow(Math.abs(b),.77)*W-s*(.011*Math.max(0,d)**2+.002*sq((d+.42)/.22));
   const z=.053+.134*d;
   const spring=.008*T.MathUtils.smoothstep(d,.62,1)**2+.0025*sq((d+.39)/.28);
   return {x,z,spring};
  }
  const stack=[[0,.956],[.0015,.989],[.004,.998],[.006,.985],[.008,1],[.017,1.008],[.02,.995],[.021,.98]];
  function solePoint(u,y,r){
   const {x,z,spring}=last(u*2*pi);
   return V(x*r,y+spring,.053+(z-.053)*r);
  }
  pattern(foot,'layered-sole',sole,88,7,(u,v)=>{
   const [y,r]=stack[Math.round(v*7)];return [solePoint(u,y,r),0,0];
  });
  for(const [y,r,m] of [[.0024,.00245,shank],[.0065,.0011,piping],[.011,.0009,thread],[.015,.0009,thread],[.019,.0017,welt]]){
   line(foot,m,r,...Array.from({length:89},(_,j)=>solePoint(j/88,y,1.004).toArray()));
  }
  // Running cotton stitches down the edge of the stacked sole, batched into one mesh.
  const stitches=new T.InstancedMesh(new T.SphereGeometry(1,5,3),welt,96);
  for(let i=0;i<96;i++){
   const o=new T.Object3D();o.position.copy(solePoint((i+.5)/96,.013,1.012));
   o.scale.set(.00078,.0039,.00078);o.rotation.z=.13;o.updateMatrix();stitches.setMatrixAt(i,o.matrix);
  }
  foot.add(stitches);
  // Shaped vamp rises to the instep and descends again at the heel.
  const vampTone=[];
  function vamp(u,v,color=false){
   const a=2*pi*u,c=Math.cos(a),b=Math.sin(a);
   const p=solePoint(u,.021,.974);
   const front=T.MathUtils.smoothstep(c,-.05,1);
   const t=v*v*(1.9-.9*v),rise=.067+.022*front-.011*b*b;
   const flex=.0023*sq((v-.68)/.23)*Math.sin(49*v+1.5*b)*front;
   const q=V(mix(p.x,.038*b,.9*t*t),mix(p.y,rise,1-(1-v)**1.76)+flex,mix(p.z,.002+.063*c,t));
   if(color){
    const tone=(.69+.4*sq((v-.57)/.42)+.38*front+.11*c+.17*flex/.0023);
    vampTone.push(tone*.96,tone,tone*1.06);
   }
   return [q,1024*u,1536*v];
  }
  const boot=clothTone(pattern(foot,'cotton-vamp',shoeCotton,80,34,(u,v)=>vamp(u,v,true)),vampTone);
  const edgePath=(v,m,r)=>line(foot,m,r,...Array.from({length:81},(_,i)=>vamp(i/80,v)[0].toArray()));
  edgePath(1,piping,.0028);edgePath(.945,weltCloth,.0013);edgePath(.078,weltCloth,.0012);
  line(foot,weltCloth,.001,...Array.from({length:19},(_,i)=>vamp(.5,i/18)[0].toArray()));
  const sock=pattern(foot,'rib-knit-sock',ankleCloth,88,19,(u,v)=>{
   const a=2*pi*u,r=1+.022*Math.sin(38*a)+.023*Math.sin(21*v+Math.cos(a));
   return [V(.037*r*Math.sin(a),.051+.104*v,.004+.05*r*Math.cos(a)),1024*u,1536*v];
  });
 }
 const upper=joint(actor,'breath',0,.81,0);
 // A single cotton material, laid out in metres on each tailored panel.
 const denim=window.indigo31?new T.TextureLoader().load(window.indigo31):null;
 if(denim){
  denim.wrapS=denim.wrapT=T.MirroredRepeatWrapping;
  denim.anisotropy=8;denim.colorSpace=T.SRGBColorSpace;
 }
 function cotton(color,gain=1){
  const m=mat(denim?color:'#42536b',{map:denim,bumpMap:denim,bumpScale:.00049,roughness:.89,side:T.DoubleSide,vertexColors:true});
  m.color.multiplyScalar(gain);
  if(denim)m.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    vec3 weave=texture2D(map,vMapUv).rgb;
    float y=dot(weave,vec3(.27,.54,.19));
    vec2 uv=vMapUv*17.;
    vec2 line=abs(fract(uv)-.5);
    vec2 stripe=1.-smoothstep(vec2(.025),vec2(.054)+fwidth(uv),line);
    diffuseColor.rgb*=vec3(.118,.183,.206)*(.58+min(1.3,8.*y))*(1.-.18*stripe.x-.13*stripe.y);
   `);
  };
  return m;
 }
 const indigo=cotton('#fffefa',1.48),facing=cotton('#dae1ed'),padding=cotton('#fffefa',1.4);
 const piping31=mat('#53696c'),button31=mat('#e3d7ba',{roughness:.59}),edge31=mat('#1a202e');
 const fade=(x,a,b)=>T.MathUtils.smoothstep(x,a,b);
 // Ambient occlusion along the seam allowances and the underarm.
 function dye(o,fn){
  const pos=o.geometry.attributes.position,colors=[];
  for(let k=0;k<pos.count;k++){
   const v=fn(pos.getX(k),pos.getY(k),pos.getZ(k),k);
   colors.push(v,v,v);
  }
  o.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  return o;
 }
 const clothUV=(p,u,v)=>[p,1024*u/.353,1536*v/.353];
 const cut=new T.CatmullRomCurve3([[-.106,.226,.157],[-.087,.224,.155],[.024,.213,.145],[.095,.201,.141],[.155,.195,.148],[.223,.187,.14],[.302,.186,.134],[.404,.199,.131],[.461,.201,.124],[.495,.195,.119],[.526,.181,.11],[.548,.152,.096],[.572,.1,.076],[.587,.061,.061]].map(p=>V(...p)));
 const samples=Array.from({length:2401},(_,k)=>cut.getPointAt(k/2400));
 function torsoPoint(a,t){
  const i=t*2400,l=Math.min(2399,Math.floor(i));
  const {x:y,y:w,z:d}=samples[l].clone().lerp(samples[l+1],i-l),c=Math.cos(a),sn=Math.sin(a),b=Math.abs(sn),side=sn*sn;
  const belly=.006*sq((y-.16)/.17),slouch=.031*fade(y,.435,.594)-.006*sq((y-.387)/.123);
  const fold=(centre,width)=>sq((y-centre)/width);
  const pull=.24-.15*b+.023*sn;
  const tension=b*(.011*fold(pull,.024)-.007*fold(pull+.029,.015)+.009*fold(pull+.09+.035*sn,.025)-.006*fold(pull+.116+.035*sn,.018));
  const shoulder=.8*sq((b-.66)/.28)*(.007*fold(.52-.076*b,.021)-.004*fold(.549-.076*b,.012)+.006*fold(.397-.108*b,.025));
  const back=fade(-c,0,.32)*(.013*sq((b-.51)/.31)*fold(.417,.09)-.007*sq(sn/.18)*fold(.367,.174)
   +.011*fold(.398,.147)-.007*fold(.174,.072)+.005*fold(.093+.05*sn,.022)-.0035*fold(.119+.05*sn,.014));
  const ridge=(.0038*Math.cos(11*a+4*y)+.0024*Math.sin(17*a-6*y)+.0013*Math.cos(24*a+.3))*sq((y-.06)/.32);
  const gravity=(.0055*Math.sin(17*a+1.5*Math.sin(y*14))+.004*Math.cos(9*a-.9*sn+3*y))*fold(-.011,.135);
  const drape=.008*fold(.326-.21*b+.037*sn,.03)-.005*fold(.286-.21*b+.037*sn,.018);
  const r=tension+shoulder+back+ridge+gravity+drape*fade(b,.05,.6)+.0018*Math.sin(5*a+19*y)*fold(.31,.23);
  const fit=fade(y,.49,.575);
  return V((w*(.87+.13*fit)+r*.71)*sn+.004*Math.sin(5*y),y-.014*side*t+.006*sn+.006*Math.cos(a*3)*(1-t),slouch+belly+(d*(.83+.17*fit)+r*.71)*c+.012*fold(.527,.115));
 }
 const armMid=.69,armHalf=.18,armArc=.599;
 function armhole(side,a){
  return torsoPoint(side*(pi/2+armArc*Math.sin(a)),armMid+armHalf*Math.cos(a));
 }
 for(const front of [true,false]){
  const panel=pattern(upper,front?'jacket-front':'jacket-back',indigo,88,200,(u,v)=>{
   if(v>=.51&&v<=.87)v=mix(v,armMid-armHalf*Math.cos(pi*(v-.51)/.36),Math.abs(2*u-1)**8);
   const notch=armArc*Math.sqrt(Math.max(0,1-((v-armMid)/armHalf)**2));
   const a=(u-.5)*(pi-2*notch)+(front?0:pi),p=torsoPoint(a,v);
   return clothUV(p,.16*(a-(front?0:pi)),p.y+.045*fade(v,.8,1));
  });
  dye(panel,(x,y,z)=>{
   const underarm=.41*sq((Math.abs(x)-.175)/.042)*sq((y-.27)/.158);
   const lapel=front?.32*sq(x/.018):0;
   const collar=.38*sq((y-.579)/.031);
   return (1-underarm-lapel-collar)*(.98+.08*Math.sin(60*y+17*x))*(.96+.064*Math.sin(29*y+x*12)+.055*Math.sin(54*x-17*y));
  });
 }
 // Running stitches are a single mesh; individual stitches follow the fabric.
 const threadPoints=[];
 function stitches(path,n,offset=0){
  for(let j=0;j<n;j++)for(const f of [.055,.66]){
   const p=path((j+f)/n);threadPoints.push(p.x,p.y,p.z+offset);
  }
 }
 const points=(fn,n=30)=>Array.from({length:n+1},(_,j)=>fn(j/n).toArray());
 const surfacePoint=(a,t,h)=>torsoPoint(a,t).add(V(Math.sin(a)*h,0,Math.cos(a)*h));
 // Curved patch pockets with separately turned top edges and recessed openings.
 for(const [side,mid,span,bottom,height] of [[1,.474,.258,.516,.161],]){
  const pos=(u,v,r=0)=>{
   const a=side*mid+(2*u-1)*span;
   const t=bottom+height*v+.021*Math.pow(Math.abs(u*2-1),8)*(1-v)**8-.005*Math.sin(u*pi)*v*v;
   const rise=.0016+.008*Math.sin(pi*u)*(.18+.82*v)+.0016*Math.sin(15*u+v)*v;
   return surfacePoint(a,t,rise+r);
  };
  const pocket=pattern(upper,'patch-pocket',padding,36,29,(u,v)=>clothUV(pos(u,v),u*span*.37,v*height*.76));
  dye(pocket,(x,y,z,k)=>.89+.095*Math.cos(k%37*.4)-.22*sq((Math.floor(k/37)-26)/1.3));
  const lip=pattern(upper,'turned-pocket',facing,36,4,(u,v)=>clothUV(pos(u,1,-.002*v),u*.152,v*.002));
  dye(lip,()=>.45);
  line(upper,piping31,.0018,...points(u=>pos(u,1)));
  for(const u of [.038,.962])stitches(v=>pos(u,v,.0008),26);
  for(const v of [.039,.883,.96])stitches(u=>pos(u,v,.0008),24);
  // A short red sketch pencil sits between the front of the shirt and the breast pocket.
  if(bottom>.5){
   const point=pos(.66,1,-.005),pencil=joint(upper,'sketch-pencil',...point.toArray());
   pencil.rotation.set(-.038,.49,-.103);
   const lacquer=mat('#8a3e31',{roughness:.64}),wood=mat('#bf9266'),brass=mat('#ad8351',{roughness:.47,metalness:.51});
   mesh(pencil,new T.CylinderGeometry(.0034,.0034,.054,6),lacquer,0,.003,0);
   mesh(pencil,new T.CylinderGeometry(.00346,.00346,.00065,6),brass,0,.025,0);
   mesh(pencil,new T.CylinderGeometry(.00344,.00344,.00035,6),brass,0,.0234,0);
   mesh(pencil,new T.CylinderGeometry(.00324,.0034,.0011,6),wood,0,.0302,0);
   mesh(pencil,new T.CylinderGeometry(.001,.001,.001,10),ink,0,.0304,0);
  }
 }
 for(const s of [-1,1]){
  for(const [start,end] of [[.87,1],[0,.51]])line(upper,piping31,.0012,...points(t=>surfacePoint(s*pi/2,mix(start,end,t),.0005)));
  line(upper,piping31,.0017,...points(t=>surfacePoint(s*pi*t,.004,.0006),60));
  stitches(t=>surfacePoint(s*pi*t,.019,.0014),110);
 }
 const placket=(t,x=0,z=0)=>surfacePoint(0,t,.0027+z).add(V(x,0,0));
 const facingPanel=pattern(upper,'button-band',facing,12,102,(u,v)=>clothUV(placket(v*.903,(u-.5)*.032),u*.032,v*.637));
 dye(facingPanel,(x,y,z,k)=>.91+.11*Math.cos(k%13));
 for(const sign of [-1,1]){
  line(upper,piping31,.0014,...points(t=>placket(t*.9,sign*.015,.0006),60));
  stitches(t=>placket(t*.9,sign*.012,.0015),109);
 }

 for(const t of [.08,.20,.32,.44,.56,.68,.8,.891]){
  const [x,y,z]=placket(t,0,.004);
  oval(upper,button31,x,y,z,.0059,.0059,.0022);
  for(const i of [-1,1])oval(upper,edge31,x+.00145*i,y,z+.002,.00069,.00069,.00053);
 }
 // Neck surface narrows toward the jaw. The stand collar flares around it
 // and falls away from the chin in front, with a visible cotton lining.
 const lateral=window.masterSide?new T.TextureLoader().load(window.masterSide):null;
 if(lateral){lateral.colorSpace=T.SRGBColorSpace;lateral.anisotropy=4;}
 const neckMat=mat(lateral?'#fff2ea':'#be805e',{map:lateral,side:T.DoubleSide,roughness:.84,vertexColors:true});
 if(lateral)neckMat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
   float az=6.2831853*vMapUv.x;
   vec2 lateralUv=vec2(687.-121.*cos(az),1254.-1201.+259.*vMapUv.y);
   vec2 napeUv=vec2(723.+162.*sin(az),1254.-1225.+249.*vMapUv.y+12.*sin(az));
   vec3 neckTint=texture2D(map,lateralUv/1254.).rgb;
   vec3 nape=texture2D(map,napeUv/1254.).rgb*.85;
   diffuseColor.rgb*=mix(neckTint,nape,smoothstep(.36,.85,abs(cos(az))));
  `);
 };
 const neck=pattern(upper,'neck',neckMat,80,46,(u,v)=>{
  const a=pi*2*u,y=.548+.186*v,r=.052+.011*sq(v/.255)+.01*sq((v-1)/.36);
  const tendon=.003*sq((Math.abs(Math.sin(a))-.46-.5*v)/.12);
  // Ease the upper nape under the occiput when the master lowers his head.
  const taper=T.MathUtils.smoothstep(y,.613,.715)*Math.max(0,-Math.cos(a));
  const z=.035+.015*v+(r+tendon+.003)*Math.cos(a)-.006*sq((v-.52)/.27)+.011*taper;
  return [V((r+tendon)*Math.sin(a),y,z),u*1024,(1-v)*1536];
 });
 dye(neck,(x,y,z)=>.64+.36*sq((y-.642)/.04));
 const rim31=(u,v,extra=0)=>{
  const cutout=.009+.184*v*v,a=cutout+u*(2*pi-2*cutout),c=Math.cos(a);
  const y=.555+.036*v+.013*(1-c)*.5-.010*v*sq(Math.min(u,1-u)/.031);
  return V((.093-.017*v+extra)*Math.sin(a),y,.033+.004*v+(.082-.013*v+extra)*c);
 };
 const collar=pattern(upper,'shirt-stand',facing,116,14,(u,v)=>clothUV(rim31(u,v),u*.515,v*.067));
 dye(collar,(x,y,z)=>.74+.27*sq((y-.598)/.022));
 const lining=pattern(upper,'inner-collar',linen,116,14,(u,v)=>{
  const p=rim31(u,v,-.004);p.y+=.005;return clothUV(p,u*.515,v*.067);
 });
 line(upper,piping31,.0017,...points(u=>rim31(u,1),100));
 stitches(u=>rim31(u,.937,.0014),91);
 for(const u of [0,1])line(upper,piping31,.002,...points(t=>rim31(u,t),14));
 for(const side of [-1,1]){
  const leaf=(u,v)=>{
   const top=rim31(side===1?u*.39:1-u*.39,1,.002);
   const a=.42+u*2.18,tip=Math.exp(-u*8);
   const p=V(side*.107*Math.sin(a),.558-.037*tip+.012*u,.036+.105*Math.cos(a)+.003*tip);
   top.lerp(p,v);top.z+=.008*Math.sin(v*pi)*(1-u);
   top.x+=side*.006*Math.sin(v*pi)*Math.sin(a);
   return top;
  };
  const flap=pattern(upper,'folded-point',padding,52,22,(u,v)=>clothUV(leaf(u,v),u*.19,v*.08));
  dye(flap,()=>1.2);
  line(upper,piping31,.00095,...points(u=>leaf(u,1),64));
  stitches(u=>leaf(u,.94),39);
 }
 const threads=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(threadPoints,3)),new T.LineBasicMaterial({color:'#a3a39e',transparent:true,opacity:.22,depthWrite:false}));
 threads.name='hand-stitching';upper.add(threads);
 const throat=mat('#312c28',{side:T.DoubleSide});
 pattern(upper,'collar-return',throat,96,5,(u,v)=>{
  const p=rim31(u,.81,-.002);
  return [p.lerp(V(0,.589,.03),v),1024*u,1536*v];
 });
 const head=joint(upper,'master-head',0,.651,.053);head.scale.set(.981,.947,.97);
// Continuous facial surface. Dimensions in millimetres in this section.
 const mm=(x,y,z)=>V(x*.001,y*.001,z*.001);
 const gauss=x=>Math.exp(-x*x);
 const rgb=c=>new T.Color(c);
 let seed=68921;
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
 function surface(parent,name,material){
  const pos=[],colors=[],idx=[];
  function point(v,c){pos.push(v.x,v.y,v.z);colors.push(c.r,c.g,c.b);}
  function grid(nx,ny,fn){
   const base=pos.length/3;
   for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
    fn(i/nx,j/ny,point);
    const k=base+j*(nx+1)+i;
    if(i&&j)idx.push(k-nx-2,k-nx-1,k,k-nx-2,k,k-1);
   }
  }
  function finish(){
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   geo.setIndex(idx);geo.computeVertexNormals();
   const o=mesh(parent,geo,material);o.name=name;return o;
  }
  return {grid,finish};
 }
 const paint=mat('#ffffff',{vertexColors:true,side:T.DoubleSide,roughness:.69});
 // Project the original fictional portrait onto a sculpted head in local space.
 const complexion=paint.clone();
 const face=surface(head,'portrait',complexion),uvFace=[];
 const portrait=window.masterPortrait?new T.TextureLoader().load(window.masterPortrait):null;
 if(portrait){
  portrait.colorSpace=T.SRGBColorSpace;
  portrait.anisotropy=4;
  complexion.map=portrait;
  complexion.bumpMap=portrait;
  complexion.bumpScale=.00035;
  complexion.roughness=.76;
  complexion.onBeforeCompile=shader=>{
   shader.uniforms.sidePortrait={value:lateral||portrait};
   shader.vertexShader='varying vec3 objectMM;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nobjectMM=position*1000.;');
   shader.fragmentShader='varying vec3 objectMM; uniform sampler2D sidePortrait;\n'+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    vec2 pixel=vMapUv*1254.;
    pixel.y=1254.-pixel.y;
    float side=smoothstep(231.,380.,abs(pixel.x-635.));
    float temple=smoothstep(41.,83.,objectMM.y);
    float lateralX=481.-3.88*(objectMM.z-42.)-temple*70.;
    float lateralY=900.-(objectMM.y-17.)*5.05;
    lateralX=mix(lateralX,450.-1.46*(objectMM.z-59.),temple);
    lateralY=mix(lateralY,554.-3.72*(objectMM.y-80.),temple);
    vec3 cheek=texture2D(sidePortrait,vec2(lateralX,1254.-lateralY)/1254.).rgb;
    vec2 jawUv=vec2(691.-2.35*objectMM.z,1254.-1022.+objectMM.y*1.9)/1254.;
    vec3 underEar=texture2D(sidePortrait,jawUv).rgb;
    cheek=mix(cheek,underEar*.9,smoothstep(-27.,23.,-objectMM.z));
    side=max(side,1.-smoothstep(-5.,39.,objectMM.z));
    vec2 eye=vec2(abs(pixel.x-635.)-166.,pixel.y-556.);
    float aperture=1.-smoothstep(.94,1.31,length(eye/vec2(78.,29.)));
    vec3 albedo=texture2D(map,vMapUv).rgb;
    vec3 lid=texture2D(map,vec2(vMapUv.x,1.-(pixel.y-52.)/1254.)).rgb;
    albedo=mix(albedo,lid*.84,aperture);
    diffuseColor.rgb*=mix(albedo,cheek,side);
   `);
  };
 }
 const skull=[[-34,1,1,65],[-32,23,25,62],[-27,36,42,51],[-19,49,58,40],[-9,59,70,29],[2,66,77,21],[18,72,84,16],[38,76,93,8],[62,81,102,-1],[83,82,104,-5],[105,82,105,-6],[135,81,101,-8],[162,76,92,-10],[184,65,78,-12],[198,50,61,-12],[208,31,37,-12],[212,17,21,-12],[214,1,1,-12]];
 function section(y){
  let i=0;while(i<skull.length-2&&y>skull[i+1][0])i++;
  const a=skull[Math.max(i-1,0)],b=skull[i],c=skull[i+1],d=skull[Math.min(i+2,skull.length-1)];
  const t=(y-b[0])/(c[0]-b[0]);
  return [1,2,3].map(k=>b[k]+.5*t*(c[k]-a[k]+t*(2*a[k]-5*b[k]+4*c[k]-d[k]+t*(3*(b[k]-c[k])+d[k]-a[k]))));
 }
 function features(x,y){
  const u=Math.abs(x),g=(cx,cy,w,h)=>gauss((u-cx)/w)*gauss((y-cy)/h);
  const hollow=g(32,82,20,12),cheek=g(46,60,24,16),brow=g(33,102,26,9);
  const nose=g(0,67,12,29)*12+g(0,47,15,12)*17+g(15,41,8,7)*12;
  const smile=g(19+(42-y)*.48,26,2.2,16),bag=g(32,65+.011*(u-32)**2,18,1.6);
  const lip=g(0,17+.006*u*u,22,1.2);
  const furrow=gauss((y-120-1.4*Math.sin(x*.12))/1.1)+gauss((y-131-1.1*Math.sin(.16*x+1))/1.2);
  let wrinkle=furrow*gauss(u/42)+bag+smile;
  for(let k=-1;k<=1;k++)wrinkle+=g(54,80+(u-45)*(.34*k-.15),10,.85)*.68;
  const dz=nose+4*brow-5*hollow+5*cheek+3*g(30,70,17,4)-3*g(52,28,14,21)+4*g(0,22,25,14)+4*g(0,-14,23,10)-1*g(0,2,22,5)-.49*wrinkle-1.1*lip+2.1*g(0,12,17,3)+1.6*g(7,20,12,2.6);
  return {dz,wrinkle,hollow,cheek,lip,nose};
 }
 function skinZ(x,y){
  const [w,d,z]=section(y);
  return z+d*Math.sqrt(Math.max(0,1-(x/w)**2))+features(x,y).dz;
 }
 face.grid(224,214,(u,v,add)=>{
  const y=-34+248*v,[w,d,z]=section(y),a=(u-.5)*2*pi,c=Math.cos(a),x=w*Math.sin(a);
  const f=features(x,y),front=T.MathUtils.smoothstep(c,.15,.58);
  // Landmarks in the square reference, independently aligned in x and y.
  const landmarks=[[-34,1214],[-12,1100],[17,956],[39,799],[65,650],[81,555],[104,431],[150,155],[176,69],[214,10]];
  let j=1;while(j<landmarks.length-1&&landmarks[j][0]<y)j++;
  const [y0,p0]=landmarks[j-1],[y1,p1]=landmarks[j];
  const py=p0+(p1-p0)*(y-y0)/(y1-y0);
  const px=635+T.MathUtils.clamp(a,-1.48,1.48)*w*5.03;
  uvFace.push(px/1254,1-py/1254);
  const color=portrait?rgb('#fff8f5').multiplyScalar(1.18-.16*f.hollow):rgb('#d39a72');
  const angleOfJaw=5*gauss((y-5)/21)*gauss((c-.18)/.34);
  const occiput=8*gauss((y-35)/38)*Math.max(0,-c)**2;
  add(mm(x,y+angleOfJaw,z+d*c+front*f.dz+occiput+.055*(random()-.5)),color);
 });
 const visage=face.finish();
 visage.geometry.setAttribute('uv',new T.Float32BufferAttribute(uvFace,2));
 // Speech moves the lower lip and the jaw without stretching the brows.
 const baseFace=visage.geometry.attributes.position;
 const jaw=baseFace.clone();
 for(let i=0;i<baseFace.count;i++){
  const x=baseFace.getX(i)*1000,y=baseFace.getY(i)*1000;
  const f=gauss(x/31)*gauss((y-6)/24)*T.MathUtils.smoothstep(baseFace.getZ(i),.04,.09)*(1-T.MathUtils.smoothstep(y,15,19));
  jaw.setY(i,y*.001-f*.0045);
 }
 visage.geometry.morphAttributes.position=[jaw];
 visage.updateMorphTargets();
 // Tapered locks, eyebrows, whiskers and individual flyaways share a draw call.
 const fibers=surface(head,'silver-hair',mat('#ffffff',{vertexColors:true,side:T.DoubleSide,roughness:.79}));
 function strand(fn,width,tint,steps=8){
  const color=rgb(tint).multiplyScalar(.75+.3*random());
  fibers.grid(1,steps,(u,v,add)=>{
   const p=fn(v),w=(u-.5)*width*(1-v*.94);
   add(mm(p[0]+w,p[1],p[2]+w*.38),color.clone().multiplyScalar(.67+.44*Math.sin(v*2.5)));
  });
 }
 // Comb short locks on the curved scalp, using the same surface for roots
 // and tips. Local distances are millimetres, with the crown at the pole.
 const hairCloth=paint.clone();hairCloth.roughness=.87;
 if(lateral)hairCloth.onBeforeCompile=shader=>{
  shader.uniforms.groom={value:lateral};
  shader.vertexShader='varying vec3 hLocal;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhLocal=position*1000.;');
  shader.fragmentShader='varying vec3 hLocal;uniform sampler2D groom;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 st=vec2(815.-2.15*hLocal.z,544.-2.07*hLocal.y);
   vec2 rear=vec2(951.+1.88*hLocal.x-.42*hLocal.y,808.-2.91*hLocal.y-.29*hLocal.x);
   vec2 front=vec2(764.+1.95*(hLocal.y-161.)+1.43*hLocal.z,297.+2.43*hLocal.x);
   vec2 base=mix(rear,front,smoothstep(-28.,38.,hLocal.z));
   vec3 fiber=texture2D(groom,vec2(st.x,1254.-st.y)/1254.).rgb;
   vec3 above=texture2D(groom,vec2(base.x,1254.-base.y)/1254.).rgb;
   vec3 raw=mix(above,fiber,smoothstep(23.,58.,abs(hLocal.x)));
   float l=dot(raw,vec3(.3,.55,.15));
   float rearMask=1.-smoothstep(-58.,-20.,hLocal.z);
   float flow=hLocal.x+.07*hLocal.y+1.7*sin(hLocal.y*.072+hLocal.x*.06);
   float strand=.053*sin(flow*3.25)+.065*cos(flow*1.32)+.04*sin(flow*7.63);
   float value=mix(.47+.59*l/.187,.89+.21*l/.187+strand,rearMask);
   diffuseColor.rgb*=clamp(vec3(value),.58,1.76);
  `);
 };
 const scalp=surface(head,'swept-hair',hairCloth);
 const contour=[[0,159],[.18,160],[.37,159],[.58,153],[.76,145],[.95,130],[1.074,109],[1.16,88],[1.26,74],[1.321,73],[1.445,88],[1.57,96],[1.72,97],[1.82,91],[1.94,68],[2.045,50],[2.19,41],[2.44,33],[2.72,26],[pi,22]];
 function crop(a){
  const d=Math.acos(Math.cos(a));
  let k=0;while(k<contour.length-2&&contour[k+1][0]<d)k++;
  const [x,y]=contour[k],[z,h]=contour[k+1],t=(d-x)/(z-x);
  const slope=(i,j)=>(contour[j][1]-contour[i][1])/(contour[j][0]-contour[i][0]);
  const l=k?slope(k-1,k+1):0,r=k<contour.length-2?slope(k,k+2):0;
  return y+(h-y)*t*t*(3-2*t)+(z-x)*t*(1-t)*((1-t)*l-t*r)
    +1.19*Math.sin(5*a+.6)+.4*Math.cos(16*a)+.32*Math.sin(30*a)+.19*Math.cos(73*a);
 }
 const sizes=Array.from({length:4101},(_,i)=>section(i*.05+9));
 function crown(n,extra=0){
  const a=Math.atan2(n.x,n.z),y=107+107*n.y,co=Math.cos(a),s=Math.sin(a),lo=crop(a);
  const ix=T.MathUtils.clamp((y-9)*20,0,4099.99),i=Math.floor(ix),t=ix-i;
  const [w,d,z]=sizes[i].map((v,k)=>mix(v,sizes[i+1][k],t));
  const temple=fade(Math.abs(n.x),.59,.91);
  const part=.83*sq((n.x+.415+.13*n.z)/.037)*fade(n.z,-.1,.41);
  const curl=.83*Math.sin(n.x*27+4*n.z)+.36*Math.sin(n.x*51+5*n.y-3*n.z);
  const rise=fade(y-lo,-.37,13);
  const h=.47+extra+rise*(1.34+4.93*fade(y,87,205)+n.z*1.03+1.18*temple
    +fade(y,136,185)*(2.15*sq((n.x-.23)/.53)*fade(n.z,-.16,.51)-1.65*part+curl*.54));
  const pole=fade(n.y,.978,1);
  const R=Math.hypot(n.x,n.z);
  const p=V(s*mix(w,93*R,pole),y,z+co*mix(d,104*R,pole)+8*gauss((y-35)/38)*Math.max(0,-co)**2);
  p.addScaledVector(n,h);
  return p;
 }
 const rootTone=(n,edge)=>{
  const temp=fade(Math.abs(n.x),.38,.96)*fade(n.z,-.54,.17);
  const v=.074+.034*n.y+temp*.044+.014*Math.sin(n.x*23+3*n.z);
  const color=new T.Color(v*.96,v,v*1.06);
  const nape=1-fade(n.z,-.62,-.18);
  return color.lerp(new T.Color(.32,.139,.073),(.48+.30*nape)*(1-fade(edge,0,5.5+4*nape)));
 };
 scalp.grid(224,60,(u,v,add)=>{
  const a=(u-.5)*2*pi,lo=crop(a),theta=Math.acos((lo-107)/107)*(1-v);
  const n=V(Math.sin(a)*Math.sin(theta),Math.cos(theta),Math.cos(a)*Math.sin(theta));
  if(v===1)n.set(0,1,0);
  const p=crown(n);add(p.multiplyScalar(.001),rootTone(n,107+107*n.y-lo));
 });
 const cap=scalp.finish();
 // The common pole and shared longitudinal seam have continuous normals.
 const capG=cap.geometry,indices=[];
 for(const name of ['position','color']){
  const src=capG.attributes[name].array,out=new Float32Array((60*224+1)*3);
  for(let j=0;j<60;j++)out.set(src.subarray(j*675,j*675+672),j*672);
  out.set(src.subarray(60*675,60*675+3),60*672);
  capG.setAttribute(name,new T.BufferAttribute(out,3));
 }
 for(let j=0;j<60;j++)for(let i=0;i<224;i++){
  const a=j*224+i,b=j*224+(i+1)%224;
  if(j===59)indices.push(a,b,60*224);
  else indices.push(a,b,b+224,a,b+224,a+224);
 }
 capG.setIndex(indices);
 capG.computeVertexNormals();
 const strands=[],shade=[],norms=[],tri=[];
 const breeze=V(),baseT=V(),cross=V();
 function comb(n,drift){
  const front=fade(n.z,-.62,.7),sides=fade(Math.abs(n.x),.47,.92);
  const part=Math.tanh((n.x+.42+.13*n.z)*10);
  const sweep=(.35*part+.17+.075*Math.sin(9*n.x+6*n.z))*front;
  const flow=.91*n.z*(1-.46*sides)-.14*sides+.071*Math.sin(n.z*9+4*n.y);
  const back=-.98*Math.max(.17,n.y)-.83*sides+.39*(1-front);
  breeze.set(sweep+.09*Math.sin(n.y*4)+drift,flow,back);
  return breeze.addScaledVector(n,-breeze.dot(n)).normalize();
 }
 const hairSeed=seed;
 function hair(n,len,drift,width,lum,fly){
  const segments=len>20?7:5,first=strands.length/3;
  const wav=random()*2*pi;
  for(let i=0;i<=segments;i++){
   const f=i/segments,bow=Math.sin(f*pi);
   const dir=comb(n,drift+.042*Math.sin(wav+4*f));
   cross.crossVectors(n,dir).normalize();
   const side=width*(1-.94*f*f)*(.92+.08*bow);
   const room=107+107*n.y-crop(Math.atan2(n.x,n.z));
   const height=.15+bow*(.35+fly)+.28*f-.36*sq(f/.14);
   if(room < -3.7 && i>0){
    if(i===1)strands.length=norms.length=shade.length=first*3;
    break;
   }
   const p=crown(n,height);
   const g=.61+.39*fade(f,0,.26);
   const tone=lum*g*(1-.18*fade(f,.81,1))*(.67+.33*fade(room,-2,6));
   const fadeTip=(1-fade(n.z,-.61,-.21))*(1-fade(room,-2,6));
   for(const k of [-1,1]){
    baseT.copy(p).addScaledVector(cross,k*side*.5);
    strands.push(baseT.x*.001,baseT.y*.001,baseT.z*.001);
    norms.push(n.x,n.y,n.z);
    shade.push(mix(tone*.939,.204,fadeTip),mix(tone,.089,fadeTip),mix(tone*1.087,.046,fadeTip));
   }
   if(i){const l=first+i*2;tri.push(l-2,l,l-1,l,l+1,l-1);}
   if(i<segments)n.addScaledVector(dir,len/(segments*100)).normalize();
  }
 }
 // Short locks share a direction and root value, with finer individual silver hairs.
 for(let j=0;j<2410;j++){
  const a=(random()*2-1)*pi,lo=crop(a),edge=j<550;
  const initial=edge?lo+(random()-.58)*7:mix(lo,213.99,random());
  const temples=fade(Math.abs(Math.sin(a)),.68,.98);
  const silver=.78*random()+.12*temples+.05*Math.cos(19*a);
  const drift=(random()-.5)*.31;
  for(let k=0;k<4;k++){
   const u=a+.063*(random()-.5),y=T.MathUtils.clamp(initial+3*(random()-.5),14,213.995);
   const theta=Math.acos((y-107)/107);
   const n=V(Math.sin(u)*Math.sin(theta),Math.cos(theta),Math.cos(u)*Math.sin(theta));
   const thick=fade(y,76,157);
   const len=(10+15*thick+13*random())*(edge?.69:1);
   const lum=.036+.32*(silver*.82+random()*.37)**2+.083*random()**4;
   hair(n,len,drift+.06*(random()-.5),(.12+random()*.25)*(edge?.71:1),lum,random()**4*(edge?.46:1.02));
  }
 }
 const groomG=new T.BufferGeometry();
 for(const [name,data]of [['position',strands],['color',shade],['normal',norms]])groomG.setAttribute(name,new T.Float32BufferAttribute(data,3));
 groomG.setIndex(tri);
 const groom=mesh(head,groomG,paint.clone());groom.material.roughness=.87;groom.name='combed-locks';groom.castShadow=false;
 seed=hairSeed;
 const eyes=[],pupils=[];
 const bronze=mat('#d9a467',{metalness:.4,roughness:.24});
 const metal=mat('#96683f',{metalness:.5,roughness:.25});
 const glass=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`varying vec3 p,n;varying vec2 coord;
  void main(){coord=uv;vec4 v=modelViewMatrix*vec4(position,1.);p=v.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*v;}`,
  fragmentShader:`varying vec3 p,n;varying vec2 coord;
  void main(){
   vec3 v=normalize(-p);float f=1.-abs(dot(normalize(n),v));
   float shine=smoothstep(.68,.98,coord.y+.26*coord.x+v.x*.25);
   gl_FragColor=vec4(.51,.61,.63,.015+.087*shine+.09*f*f);
  }`
 });

 for(const s of [-1,1]){
  // Concha, antihelix, outer helix and lobule. Both ears share the profile atlas.
  const earMat=mat(lateral?'#fff4eb':'#c98b6c',{map:lateral,roughness:.78,side:T.DoubleSide});
  pattern(head,'auricle',earMat,84,28,(u,r)=>{
   const a=u*pi*2,ca=Math.cos(a),sa=Math.sin(a);
   const py=679+168*sa*r,px=757+91*ca*r-44*sa*r;
   const rim=6*gauss((r-.83)/.14),bowl=-4*gauss((r-.21)/.34);
   const cartilage=3*gauss((r-.54)/.13)*(1-sa);
   const x=83+rim*.88+bowl*.53+cartilage*.64+2*ca*r-6.5*(sa*r)**4-15*T.MathUtils.smoothstep(r,.86,1);
   return [mm(s*x,61-(py-679)*.195,-12-(px-757)*.204),px*1024/1254,py*1536/1254];
  });
  const eye=joint(head,'eyelids',s*.032,.081,.0887);eyes.push(eye);
  // Fit the moist surface to the orbital rim. Clip the iris at both lids,
  // even when the head is down and the pupil follows the figure.
  const iris=joint(eye,'gaze');pupils.push(iris);
  const sclera=mat('#ffffff',{roughness:.35,side:T.DoubleSide});
  sclera.onBeforeCompile=shader=>{
   shader.uniforms.lookOffset={value:iris.position};
   shader.vertexShader='varying vec2 eyePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\neyePoint=position.xy*1000.;');
   shader.fragmentShader='varying vec2 eyePoint; uniform vec3 lookOffset;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 p=eyePoint-lookOffset.xy*1000.;
    float r=length(p);
    vec3 whitePart=mix(vec3(.48,.37,.29),vec3(.229,.094,.066),smoothstep(7.,13.7,abs(eyePoint.x)));
    vec3 brown=mix(vec3(.088,.04,.017),vec3(.012,.005,.004),smoothstep(3.38,4.57,r));
    vec3 iris=mix(vec3(.005,.003,.003),brown,smoothstep(2.,2.58,r));
    vec3 eye=mix(iris,whitePart,smoothstep(4.57,4.98,r));
    eye*=.96-.37*smoothstep(.41,3.52,eyePoint.y);
    eye+=.78*(1.-smoothstep(.26,.7,length(p-vec2(-1.27,1.34))));
    diffuseColor.rgb*=eye;
   `);
  };
  const eyePoint=(u,v)=>{
   const x=(u*2-1)*13.5,arch=Math.sin(pi*u)**.77;
   const y=.31*s*x/13.5-.42+(v*7.15-3.04)*arch;
   const z=skinZ(s*32+x,81+y)-88.7+.36+2.2*arch*Math.sin(pi*v);
   return mm(x,y,z);
  };
  pattern(eye,'cornea',sclera,44,16,(u,v)=>[eyePoint(u,v),0,0]);
  line(eye,ink,.00052,...points(t=>eyePoint(t,1),21));
  line(eye,blush,.00059,...points(t=>eyePoint(t,0),21));
  // Upper eyelid fold and lower tear margin sit against the orbital socket.
  for(const fold of [-1,1]){
   const pts=[];
   for(let j=0;j<=10;j++){
    const f=(j-5)/5,x=32+f*14,y=81+fold*(1+5*(1-f*f))-.65*f;
    pts.push([s*x*.001,y*.001,(skinZ(x,y)+.21)*.001]);
   }
   line(head,fold>0?crease:blush,fold>0?.00037:.00032,...pts);
  }
  for(let i=0;i<60;i++){
   const start=13+36*random(),h=5*random()-2.5;
   strand(t=>{const x=start+8*t,y=101+h+4*Math.cos((x-30)*.075)+2*t;return [s*x,y,skinZ(x,y)+1.1+t];},1.15,i%4?'#524d46':'#a59c8b',4);
  }
  const rim=circle(head,metal,s*.033,.078,.111,.026,.00116);
  rim.scale.y=.945;rim.rotation.y=s*.142;
  const lens=mesh(head,new T.CircleGeometry(.0257,48),glass,s*.033,.078,.111);
  lens.castShadow=false;lens.scale.y=.945;lens.rotation.y=s*.142;
  oval(head,bronze,s*.060,.081,.107,.0025,.0019,.002);
  line(head,metal,.00117,[s*.059,.081,.107],[s*.075,.081,.073],[s*.085,.095,-.004],[s*.085,.096,-.022],[s*.082,.082,-.037]);
  line(head,bronze,.00077,[s*.061,.082,.106],[s*.064,.082,.1],[s*.066,.082,.094]);
  for(let i=0;i<60;i++){
   const a=random(),x=1+a*22,y=33-a*4+random()*4;
   strand(t=>{const xx=x+t*(4+5*a),yy=y-t*(9+3*Math.sin(i));return [s*xx,yy,skinZ(xx,yy)+1+3*Math.sin(t*2)];},1.25,i%4?'#77736a':'#c1bcad',5);
  }
 }
 line(head,metal,.00133,[-.008,.081,.115],[0,.085,.117],[.008,.081,.115]);
 const mouth=oval(head,mat("#6e3d33"),0,.017,.102,.019,.001,.0015);
 for(let i=0;i<100;i++){
  const x=(random()-.5)*69,y=-3-random()*12+.006*x*x;
  strand(t=>{const yy=y-t*(5+4*gauss(x/19)+3*Math.sin(i)),xx=x*(1-.28*t);return [xx,yy,skinZ(x,y)+1+3*Math.sin(t*3)-6*t*t];},.69,i%3?'#aaa699':'#77736e',6);
 }
 fibers.finish();
 // Grip and control rods move together as a small rehearsal figure raises its sleeve.
 const figure=window.CourtyardDetails.makePuppet();upper.add(figure);figure.name='practice-figure';
 figure.scale.setScalar(.23);figure.position.set(-.033,.3,.424);
 const sleeve=figure.getObjectByName('right-arm'),sticks=[],lashings=[];
 // Reuse a small cheek swatch as skin grain, independent of the face UVs.
 const fingerSkin=portrait?mat('#ffffff',{map:portrait,bumpMap:portrait,bumpScale:.00008,roughness:.78,vertexColors:true,side:T.DoubleSide}):paint;
 const sleeves=[];
 let posture=0;
 function tailorSleeve(s,elbow,local){
  const E=V(...elbow),L=V(...local);
  function pose(angle){
   const arm=L.clone().applyAxisAngle(V(1,0,0),angle);
   const shoulder=V(s*.174,.524,.017),axis=E.clone().sub(shoulder).normalize();
   const A0=E.clone().addScaledVector(axis,-.118),B0=E.clone().addScaledVector(arm,.48);
   const path=new T.CurvePath();
   path.add(new T.QuadraticBezierCurve3(shoulder,V(s*.199,.431,.026),A0));
   path.add(new T.QuadraticBezierCurve3(A0,E,B0));
   path.add(new T.LineCurve3(B0,E.clone().addScaledVector(arm,.934)));
   const rings=[];
   for(let j=0;j<=66;j++){
    const t=j/66,P=path.getPoint(t),N=path.getTangent(t);
    const B=V(1,0,0).cross(N).normalize(),A=N.clone().cross(B);
    rings.push({P,A,B});
   }
   return (u,t)=>{
    const {P,A,B}=rings[Math.round(t*66)],a=u*2*pi;
    const outer=.5+.5*Math.sin(a),inside=1-outer;
    const elbowFold=sq((t-.597)/.136);
    const r=.056-.014*t+.002*sq((t-.255)/.162)+(.009*outer-.005*inside)*elbowFold;
    const k=t+.032*Math.cos(a+s*.7)+.014*Math.cos(2*a+t*8);
    const fold=(p,w)=>sq((k-p)/w);
    const wave=.003*Math.sin(7*a+6*t+s)+.0012*Math.cos(11*a-5*t)
      +(.0056-.004*angle)*(.78+.63*inside)*(fold(.451,.024)-.85*fold(.49,.02)+1.1*fold(.536,.022)-fold(.572,.018)+fold(.613,.022)-.8*fold(.65,.022)+.64*fold(.686,.022))
      +.0027*sq((t-.82)/.16)*Math.sin(t*54-2*Math.sin(a));
    const p=P.clone().addScaledVector(A,s*(r+.75*wave)*Math.cos(a)).addScaledVector(B,(r+.75*wave)*Math.sin(a));
    if(t<.34){
     const start=armhole(s,a),f=t/.34;
     const high=.5+.5*Math.cos(a);
     const control=V(s*(.138+.103*high),start.y-.026*high-.025*(1-high),start.z-.016*Math.sin(a));
     const cap=start.clone().multiplyScalar((1-f)**2).addScaledVector(control,2*f*(1-f)).addScaledVector(p,f*f);
     p.lerp(cap,1-fade(f,.48,1));
    }
    return clothUV(p,.44*u,.582*t);
   };
  }
  const sleeve=pattern(upper,'jointed-sleeve',indigo,144,66,pose(.05));
  dye(sleeve,(x,y,z,i)=>{
   const t=Math.floor(i/145)/66,a=(i%145)*pi/72;
   return (1-.41*sq((Math.abs(x)-.14)/.043)*sq((y-.32)/.128))*(.985-.21*sq(t/.024)-.23*sq((t-.935)/.04)+.036*Math.cos(7*a+13*t));
  });
  line(upper,piping31,.00145,...points(t=>armhole(s,t*2*pi),144));
  const geo=sleeve.geometry;
  geo.morphAttributes.position=[];geo.morphAttributes.normal=[];
  for(const a of [-.28,-.61]){
   const target=geo.clone(),attr=target.attributes.position,fn=pose(a);
   for(let j=0;j<=66;j++)for(let i=0;i<=144;i++){
    const [p]=fn(i/144,j/66);attr.setXYZ(j*145+i,p.x,p.y,p.z);
   }
   target.computeVertexNormals();
   geo.morphAttributes.position.push(attr);geo.morphAttributes.normal.push(target.attributes.normal);
  }
  // Add an independent reach to the flexion shapes. Relative deltas ease
  // down the upper arm and become a rigid translation before the elbow.
  for(const delta of [V(.016,0,0),V(0,.014,0),V(0,0,.04)]){
   const target=new T.BufferGeometry(),attr=geo.attributes.position.clone();
   const weight=Array.from({length:67},(_,k)=>fade(k/66,.013,.53));
   for(let i=0;i<attr.count;i++){
    const w=weight[Math.floor(i/145)];
    attr.setXYZ(i,attr.getX(i)+delta.x*w,attr.getY(i)+delta.y*w,attr.getZ(i)+delta.z*w);
   }
   target.setAttribute('position',attr);target.setIndex(geo.index);target.computeVertexNormals();
   geo.morphAttributes.position.push(attr);geo.morphAttributes.normal.push(target.attributes.normal);
  }
  sleeve.updateMorphTargets();sleeves.push(sleeve);
 }
 const grips=[],forearms=[];
 for(const s of [-1,1]){
  const elbow=[s*.199,.192,.097],wrist=[s*.137,.227,.318];
  const fore=joint(upper,'forearm',...elbow);forearms.push(fore);
  const local=wrist.map((n,i)=>n-elbow[i]);
  tailorSleeve(s,elbow,local);
  const cuff=joint(fore,'turned-cuff');
  const armAxis=V(...local),length=armAxis.length();
  cuff.quaternion.setFromUnitVectors(V(0,1,0),armAxis.normalize());
  function band(name,m,profile){
   return dye(pattern(cuff,name,m,76,profile.length-1,(u,v)=>{
    const [t,radius]=profile[Math.round(v*(profile.length-1))];
    const a=2*pi*u,r=.844*radius+.0016*Math.cos(7*a+t*4)+.0012*Math.cos(4*a+2*t);
    return clothUV(V(r*Math.sin(a),t*length+.002*Math.sin(a*3),r*Math.cos(a)),u*.33,(t-.84)*length+.06*v);
   }),(_,y,z,i)=>.82+.12*Math.cos(i%77*2*pi/11)+.11*Math.cos(y*214));
  }
  // Each layer shares its boundary ring with the next, including the turned-in lip.
  band('sleeve-binding',facing,[[.838,.058],[.858,.059],[.889,.058],[.91,.057],[.924,.0573],[.941,.0564],[.946,.055],[.946,.0532],[.94,.05]]);
  band('rolled-lining',linen,[[.94,.05],[.954,.05],[.973,.049],[.992,.047],[1.003,.046],[1.008,.044],[1.008,.041],[1.005,.039],[.989,.035],[.974,.031]]);
  band('cuff-depth',facing,[[.974,.031],[.952,.028],[.926,.024],[.916,.011]]);
  band('cuff-hem',padding,[[.892,.0583],[.895,.0589],[.898,.0588],[.902,.0576]]);
 const hand=joint(fore,'hand',...local);grips.push(hand);
  // Mirrored wrist coordinates in mm. The stem touches the palm between
  // the curved fingers and thenar pad. The index arches over the grip.
  const xyz=(x,y,z)=>V(s*x*.001,y*.001,z*.001);
  const gripSkin=fingerSkin.clone();
  if(portrait){
   gripSkin.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
     vec3 handGrain=texture2D(map,vMapUv).rgb;
     diffuseColor.rgb*=mix(vec3(.57,.277,.167),handGrain,.45);
    `);
   };
  }
  const skinPatch=(name,n,m,fn)=>{
   const part=surface(hand,name,gripSkin),tex=[];
   part.grid(n,m,(u,v,add)=>{
    const [p,shade,blush=0]=fn(u,v);
    const col=rgb(portrait?'#f5f4fd':'#d99a75').lerp(rgb(portrait?'#ecdddc':'#ab6049'),blush);
    add(p,col.multiplyScalar(shade));
    const wrap=.5+.5*Math.cos(2*pi*u-1.42);
    tex.push(.254+.079*wrap+.006*v,.306+.104*v+.009*wrap);
   });
   const result=part.finish();
   result.geometry.setAttribute('uv',new T.Float32BufferAttribute(tex,2));
  };
  const profile=(keys,t)=>{
   let i=1;while(i<keys.length-1&&keys[i][0]<t)i++;
   const [a,b]=keys[i-1],[c,d]=keys[i];
   return b+(d-b)*(t-a)/(c-a);
  };
  // Palm heel and dorsal tendons flow from the cuff into staggered metacarpals.
  skinPatch('palm',64,44,(u,t)=>{
   const a=u*2*pi,co=Math.cos(a),si=Math.sin(a),z=-25+80*t;
   const half=profile([[0,26],[.26,24],[.48,25],[.71,23],[.84,21],[.93,15],[1,2]],t);
   const spread=profile([[0,28],[.27,30],[.5,38],[.70,40],[.84,36],[1,27]],t);
   const y=1+4*t+spread*Math.sign(si)*Math.abs(si)**.85;
   const tendons=.95*gauss((t-.61)/.23)*Math.cos(.311*y+.03*z);
   const veins=.52*gauss((y-7*Math.sin(t*5)-3)/1.4)*gauss((t-.54)/.18);
   const relief=Math.min(1,Math.max(0,co))*(tendons+veins);
   const x=(9-7*t)+half*Math.sign(co)*Math.abs(co)**.8+relief+6*t*t;
   return [xyz(x,y,z-t*(t*14-1)*gauss((y+28)/16)),.93+.03*relief-.16*gauss((t-.33)/.14),.09];
  });
  // Each phalanx has a flatter dorsal face, skin folds over the hinge,
  // a tapered fleshy pad and a rounded tip. Different curvature per digit.
  function bend(name,path,radius,isThumb=false){
   const curve=new T.CatmullRomCurve3(path.map(p=>V(...p)));
   const axis=isThumb?V(0,0,1):V(0,1,0);
   const point=(u,t)=>{
    const p=curve.getPointAt(t),dir=curve.getTangentAt(t);
    const across=dir.clone().cross(axis).normalize(),up=across.clone().cross(dir).normalize();
    const theta=2*pi*u,si=Math.sin(theta),co=Math.cos(theta);
    const joint1=isThumb?.38:.44,joint2=isThumb?.65:.71;
    const j=gauss((t-joint1)/.066)+gauss((t-joint2)/.057);
    const creaseAt=k=>gauss((t-k-.009*Math.cos(theta*2))/.010)+.67*gauss((t-k-.032)/.007);
    const groove=(creaseAt(joint1)+creaseAt(joint2))*Math.max(.14,isThumb?co:Math.abs(si));
    const tip=Math.sqrt(Math.max(0,1-Math.max(0,(t-.905)/.095)**2))*Math.sqrt(Math.max(0,1-Math.max(0,1-t/.105)**2));
    const r=radius*tip*(profile([[0,1.05],[.15,1.16],[.36,.94],[.7,.85],[.9,.846],[1,.82]],t)+.116*j-.065*groove);
    const scale=v=>Math.sign(v)*Math.abs(v)**.87;
    p.addScaledVector(up,scale(co)*r).addScaledVector(across,scale(si)*r*(isThumb?1:1.042));
    const c=isThumb?1:.82+.18*Math.abs(si);
    return [xyz(p.x,p.y,p.z),c*(1-.28*groove-.12*gauss((t-.1)/.12)),.19+.29*j];
   };
   skinPatch(name,26,84,point);return point;
  }
  const two=s<0;
  bend('finger',[[14,26,18],[22,30,47],[19,32,64],[7,32,73],[-12,29,77],[-30,26,72],[-36,19,57]],9.4);
  bend('finger',[[15,12,15],[25,12,44],[22,13,61],[10,13,70],[-11,10,72],[-26,7,62],[-29,6,44]],9.7);
  bend('finger',[[14,-7,14],[24,-6,40],[23,-7,55],[13,-8,62],[-6,-9,65],[-18,-11,57],[-21,-12,40]],9.06);
  bend('finger',[[15,-19,9],[21,-23,32],[24,-24,46],[16,-25,54],[0,-26,56],[-11,-26,51],[-14,-25,38]],7.95);
  // Opposed thumb, angled down over the index finger. Keep a clear channel
  // for both crossing bamboo shafts on the supporting hand.
  const offset=two?0:4;
  bend('thenar',[[-8,8,0],[-16,16,19],[-21,24,29],[-30,26,36]],17,true);
  const thumb=bend('thumb',[[-17,19,13],[-31,27,30],[-40,28,48],[-41,25,67],[-33,20,79],[-19+offset,14,83],[-6+offset,9,83]],12.4,true);
  // Nail curves around distal pad with lunula, cuticle and pale free edge.
  const plate=surface(hand,'thumbnail',paint);
  plate.grid(20,24,(u,v,add)=>{
   const side=u*2-1;
   const w=7.9*Math.sqrt(1-.57*Math.pow((v-.5)*2,4));
   const t=.786+v*.161-.009*side*side;
   const edge=gauss((v-.954)/.063),base=gauss((v-.12)/.095),rim=gauss((v-.03)/.055);
   const col=rgb('#c28874').lerp(rgb('#ebc6a2'),.71*edge+.24*base).multiplyScalar(1-.21*rim);
   const [cuticle]=thumb(side*w*.0138,t);cuticle.z+=.00072+.0003*(1-side*side);add(cuticle,col);
  });
  plate.finish();
 }
 for(let i=0;i<3;i++){
  const rod=mesh(upper,new T.CylinderGeometry(.0021,.0028,1,12),cord);sticks.push(rod);
  // A cotton binding and a pin at each connection to the leather.
  const binding=joint(upper,'rod-lashing');
  const thread=mat(i===1?'#77402d':'#693225',{roughness:.84});
  mesh(binding,new T.CylinderGeometry(.00254,.00272,.012,12),thread,0,-.0086,0);
  for(let k=0;k<3;k++)mesh(binding,new T.CylinderGeometry(.0028,.0028,.00066,12),cord,0,-.0033-.005*k,0);
  oval(binding,bronze,0,0,0,.0032,.0032,.0032);
  lashings.push(binding);
 }
 // The workshop window is to the sitter's right. Soft warm fill from the bench.
 const light=new T.PointLight('#ffe4c9',2.84,3.15,2);light.position.set(-8.94,2.29,-1.01);scene.add(light);
 const bounce=new T.PointLight('#ffcc98',1.06,2.45,2);bounce.position.set(-10.96,1.96,-2.85);scene.add(bounce);
 colliders.push({x:-9.94,z:-2.21,w:.66,d:.73});
 station('master','和师傅说话',-9.89,-2.03);Object.assign(stations.at(-1),{ambient:true,y:1.41,range:2.08,lookDot:.87});
 let talking=0,lip=null,speech=null,speechLength=0,opening=0;
 function speak(){
  const p=getProgress();talking=speechLength=5.4;lip=speech=null;
  const words=p.performed?'今儿这折戏演完了。把影人归好套，下回还得靠它教孩子们。':p.assembled&&p.scenery?'灯亮了。你到幕后去，今儿这折戏交给你。':p.assembled?'试光时记住，人站稳了才抬袖，袖起了水纹才跟上。':p.head&&p.body&&p.arms?'头、身、袖都有了。把身段铺稳，再看颈和肩上的接点。':'你瞧，抬袖得先稳住身段。手里这根杆动一点儿，幕上就看得清。';
  toast('师傅  ·  '+words);
 }
 // Solve elbow flexion for a fixed bamboo shaft from hand to puppet.
 const up=V(0,1,0),axis=V(1,0,0);
 const anchors=[V(.001,.018,.055),V(.02,.018,.055),V(-.012,.018,.055)];
 const elbows=forearms.map(o=>o.position.clone()),travel=V();
 const pivot=elbows[1],reach=grips[1].position.clone().add(anchors[2]);
 const sleeveTip=V(.18,-.64,.022).multiplyScalar(.23).addScaledVector(sleeve.position,.23).add(figure.position);
 const span=sleeveTip.distanceTo(reach.clone().add(pivot));
 const sample=V();
 const rest=figure.position.clone().sub(pivot),wristPoint=V();
 let elapsed=0,attention=0,visitor=false;
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
 const windowed=(x,a,b,c,d)=>ease((x-a)/(b-a))*(1-ease((x-c)/(d-c)));
 const neutral=V(.18,-.64,.022);
 const targets=['left-arm','body','right-arm'].map(n=>figure.getObjectByName(n));
 function tick(ms,dt){
  elapsed+=Math.min(dt,.05);const t=elapsed;const spoken=speech&&!speech.failed?Math.min(speechLength,speech.clock()):speechLength-Math.max(0,talking-dt);
  talking=Math.max(0,speechLength-spoken);

  const dx=camera.position.x-actor.position.x,dz=camera.position.z-actor.position.z;
  // At the other end of the courtyard the sub-pixel locks only add shimmer.
  groom.visible=dx*dx+dz*dz<(groom.visible?38:31);
  const yaw=Math.atan2(dx,dz)-actor.rotation.y;
  const near=Math.abs(yaw)<1.3&&Math.hypot(dx,dz)<(visitor?2.5:2.3);
  if(near&&!visitor)attention=2.2;
  visitor=near;attention=Math.max(0,attention-dt);
  const smooth=1-Math.exp(-dt*5),phase=t%10.6;
  const inspect=windowed(phase,5.2,6.65,8.15,10.1);
  const address=near?Math.max(ease(attention/.65),windowed(spoken,0,.25,speechLength-.38,speechLength)):0;
  const lean=inspect*(1-address);
  // Transfer weight to the forward foot before leaning in to inspect the puppet.
  const weight=-.45+.88*windowed(phase,4.8,6.32,8.22,10.38)+.095*Math.sin(t*1.2)-.13*address;
  posture+=(weight-posture)*(1-Math.exp(-dt*3.7));
  cast.position.x=actor.position.x+.033*posture;
  cast.rotation.y=.654-.043*posture+.029*lean;
  for(const part of lower){
   part.morphTargetInfluences[0]=Math.max(0,-posture);
   part.morphTargetInfluences[1]=Math.max(0,posture);
  }
  upper.position.set(.031*posture,.81-.004*posture+.0017*Math.sin(t*1.84),.018*posture);
  upper.rotation.x+=((.032+.061*lean-.026*address+.003*Math.sin(t*1.84))-upper.rotation.x)*smooth;
  upper.rotation.z+=((-.026*posture+.009*Math.sin(t*.89)+.013*Math.cos(4*pi*phase/10.6)) - upper.rotation.z)*smooth;
  upper.rotation.y+=((address*yaw*.15-.085*lean+.035*posture)-upper.rotation.y)*smooth;
  const gaze=address*yaw*.68-(1-address)*(.052+.083*lean+.055*Math.cos(phase*4*pi/10.6));
  head.rotation.y+=(gaze-head.rotation.y)*smooth;
  head.rotation.z+=((-.105*lean)-head.rotation.z)*smooth;
  const nod=.062*Math.sin((spoken)*5.1)*Math.min(1,talking)*Math.exp(-.6*Math.abs(spoken));
  head.rotation.x+=((.298-.081*lean)*(1-address)+address*(-.091+nod)-upper.rotation.x*.72-head.rotation.x)*smooth;
  // Rotate about a point below the ear instead of the chin.
  head.position.copy(V(0,.69,.049)).sub(V(0,.039,-.004).applyQuaternion(head.quaternion));
  const blink=1-.96*(windowed(phase,.54,.62,.65,.78)+windowed(phase,4.34,4.42,4.44,4.56)+windowed(phase,7.83,7.91,7.94,8.07));
  eyes.forEach(o=>o.scale.y=blink);
  pupils.forEach((o,i)=>{
   const focus=(1-address)*(.00039*Math.sin(t*1.3)+(1-2*i)*.00095);
   o.position.x+=(address*yaw*.0034+focus-o.position.x)*smooth;
   o.position.y+=(.00032*address-.00071*(1-address)+lean*.00046-o.position.y)*smooth;
  });
  const u=spoken*50,j=Math.floor(u),f=u-j;
  const energy=lip?((lip[j]||0)*(1-f)+(lip[j+1]||0)*f)*.011:Math.abs(Math.sin(t*13))*Math.abs(Math.cos(t*3.6));
  opening+=((talking?Math.min(1,energy):0)-opening)*(1-Math.exp(-dt*38));
  const speakAmount=opening;
  visage.morphTargetInfluences[0]=speakAmount;
  mouth.scale.y=.0006+.002*speakAmount;
  mouth.position.y=.017-.0018*speakAmount;
  const cycle=.5-.5*Math.cos(phase*4*pi/10.6-.35*Math.sin(phase*2*pi/10.6));
  const lift=(.02*cycle+.98*ease(cycle))*(1-.65*inspect);
  // Both forearms pivot on the same horizontal line. Rotate the practice
  // figure about it too, keeping all three control lengths invariant.
  const raise=-.25*inspect-.025*lift-.009*Math.sin(t*1.55);
  forearms[0].rotation.x=raise;
  figure.rotation.x=raise;
  figure.position.copy(rest).applyAxisAngle(axis,raise).add(pivot);
  sleeve.rotation.z=lift*.94;
  const tip=sample.copy(neutral).applyQuaternion(sleeve.quaternion).add(sleeve.position).multiplyScalar(figure.scale.x).add(rest).add(pivot);
  let lo=-.08,hi=.44;
  for(let k=0;k<16;k++){
   const angle=(lo+hi)/2;
   wristPoint.copy(reach).applyAxisAngle(axis,-angle).add(pivot);
   if(wristPoint.distanceTo(tip)>span)lo=angle;else hi=angle;
  }
  forearms[1].rotation.x=raise-(lo+hi)/2;
  // Lead the cloth with the elbow, draw the puppet closer when studying it,
  // and keep the relative positions of all three handles unchanged.
  const lead=.5-.5*Math.cos(phase*4*pi/10.6+.44-.35*Math.sin(phase*2*pi/10.6));
  const reachX=.54*Math.sin(phase*2*pi/10.6-.51)+.21*lead;
  const reachY=.48*lead+.29*inspect-.19+.11*Math.sin(1.84*t);
  const reachZ=.58*lead-.21-.62*inspect+.24*address;
  travel.set(.016*reachX,.014*reachY,.04*reachZ);
  figure.position.add(travel);
  for(let i=0;i<2;i++){
   forearms[i].position.copy(elbows[i]).add(travel);
   const q=T.MathUtils.clamp((.05-forearms[i].rotation.x)/.33,0,2);
   sleeves[i].morphTargetInfluences[0]=1-Math.abs(q-1);
   sleeves[i].morphTargetInfluences[1]=Math.max(0,q-1);
   sleeves[i].morphTargetInfluences[2]=reachX;
   sleeves[i].morphTargetInfluences[3]=reachY;
   sleeves[i].morphTargetInfluences[4]=reachZ;
  }
  upper.updateWorldMatrix(true,true);
  for(let i=0;i<3;i++){
   const end=upper.worldToLocal(targets[i].localToWorld(V(i===1?0:i===0?-.18:.18,i===1?.26:-.64,.022)));
   const grip=grips[i===2?1:0],start=upper.worldToLocal(grip.localToWorld(anchors[i].clone()));
   const dir=end.clone().sub(start),rod=sticks[i];
   start.addScaledVector(dir,-.116/dir.length());
   rod.position.lerpVectors(start,end,.5);rod.scale.y=start.distanceTo(end);rod.quaternion.setFromUnitVectors(up,dir.normalize());
   const binding=lashings[i];
   binding.position.copy(end);binding.quaternion.copy(rod.quaternion);
  }
 }
 tick(0,1);return {tick,speak,actor,talkFor(seconds,envelope=null,track=null){talking=speechLength=seconds;lip=envelope;speech=track;opening=0}};
};

;

// apprentice-body.js
'use strict';
// First-person body, in floor coordinates. Camera optics and input remain with the caller.
window.makeApprenticeBody=function({root,cloth}){
 const T=THREE,pi=Math.PI,V=(...v)=>new T.Vector3(...v),clamp=T.MathUtils.clamp;
 const sq=x=>Math.exp(-x*x),smooth=T.MathUtils.smoothstep;
 function group(g,name){const o=new T.Group();o.name=name;g.add(o);return o;}
 function mesh(g,name,geo,m){const o=new T.Mesh(geo,m);o.name=name;g.add(o);o.receiveShadow=true;return o;}
 function line(g,m,r,pts){
  return mesh(g,'stitch',new T.TubeGeometry(new T.CatmullRomCurve3(pts),pts.length*2,r,6,false),m);
 }
 const plain=c=>new T.MeshStandardMaterial({color:c,roughness:.86,side:T.DoubleSide});
 const shirt=cloth('#b6af82',2.73),edge=cloth('#9c966d',2.32),blue=plain('#172242'),tape=plain('#e1d9b9');
 const pants=cloth('#76747b',1.67),pump=cloth('#504e50',1.58),sock=cloth('#b3ab98',1.56);
 const sole=plain('#e0dfcd'),twine=plain('#ede6d6'),tread=plain('#383436'),trim=plain('#262629');
 function shell(g,name,m,n,h,fn){
  const xyz=[],uv=[],indices=[];
  for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
   const u=i/n,v=j/h,p=fn(u,v),k=j*(n+1)+i;
   xyz.push(p.x,p.y,p.z);uv.push(u,v);
   if(i&&j)indices.push(k-n-2,k-n-1,k,k-n-2,k,k-1);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();
  return mesh(g,name,geo,m);
 }
 const upper=group(root,'apprentice-jacket');
 function front(a,v){
  const c=Math.cos(a),s=Math.sin(a),chest=sq((v-.67)/.23);
  const shoulder=smooth(v,.852,.984);
  const width=.19-.008*Math.sin(v*pi)+.012*chest-.126*shoulder;
  const depth=.150-.025*v+.005*chest-.043*shoulder;
  const pleats=.0026*Math.sin(13*a+1.8*v)+.002*Math.cos(22*a-2*v)
    +.004*sq((v-.27)/.33)*Math.cos(8*a+2*v)+.002*sq((v-.11)/.12)*Math.sin(52*v+3*a);
  const y=.857+.611*v-.006*s*s+.004*Math.sin(4*a)*sq(v/.12);
  return V((width+pleats)*s,y,.099+.006*v-(depth+pleats)*c);
 }
 const accent=plain('#d8d3c5'),tee=cloth('#56555b',1.72),metal=plain('#c2c1b7');
 metal.metalness=.58;metal.roughness=.31;
 const samples=(fn,n=28)=>Array.from({length:n+1},(_,i)=>fn(i/n));
 const under=(a,v)=>V((.148+.025*Math.sin(pi*v)-.076*smooth(v,.84,1))*Math.sin(a),.936+.508*v-.027*Math.cos(a)*v**6,
    .097-(.11+.009*Math.sin(v*pi)-.037*smooth(v,.84,1)+.002*Math.sin(a*8+v*6))*Math.cos(a));
 shell(upper,'collar-stand',edge,76,12,(u,v)=>{
  const a=.68+(pi-.68)*2*u;
  return V((.087-.012*v)*Math.sin(a),1.393+.079*v-.016*Math.cos(a),.105-(.095-.018*v)*Math.cos(a));
 });
 shell(upper,'tee-back-neck',tee,60,6,(u,v)=>under(2*pi*u,1).lerp(V(0,1.423,.1),v));
 shell(upper,'black-tee',tee,88,55,(u,v)=>under(2*pi*u,v));
 line(upper,tee,.004,samples(u=>under(2*pi*u,.992),84));
 const opening=v=>.365-.129*Math.sin(v*2.32)+.54*smooth(v,.785,1);
 for(const s of [-1,1]){
  const panel=(u,v,d=0)=>{
   const a=s*(opening(v)*(1-u)+pi*u),p=front(a,v);
   p.z-=d+.009*sq(u/.066);p.y+=.005*Math.cos(5*a)*sq(v/.085);return p;
  };
  const outer=shell(upper,'twill-front',shirt,80,88,(u,v)=>panel(u,v));
  if(window.apprenticeFace){
   const tex=window.apprenticeTwill??=new T.TextureLoader().load(window.apprenticeFace);
   tex.colorSpace=T.SRGBColorSpace;
   const m=outer.material=shirt.clone();m.map=tex;
   m.color.setRGB(1.12,1.10,1.07);
   const uv=outer.geometry.attributes.uv;
   for(let k=0;k<uv.count;k++){
    const u=uv.getX(k),v=uv.getY(k),front=u<.49;
    const pos=outer.geometry.attributes.position;
    const x=969+pos.getX(k)*(front?-242:270);
    const y=front?479-158*v:481-171*v;
    uv.setXY(k,x/1080,1-y/848);
   }
  }
  shell(upper,'facing',edge,7,72,(u,v)=>panel(.055*u,v,.002));
  for(const u of [.005,.05])line(upper,edge,.00085,samples(v=>panel(u,v,.003)));
  for(const v of [.009,.046])line(upper,edge,.00095,samples(u=>panel(u,v,.001),80));
  line(upper,edge,.001,samples(u=>panel(.52+.48*u,.791+.014*Math.cos(pi*u),-.001)));
  const pocket=(u,v,d=0)=>panel(.072+.231*u,.503+.204*v+.017*Math.abs(2*u-1),.002+d+.004*Math.sin(pi*u));
  shell(upper,'patch-pocket',shirt,32,18,(u,v)=>pocket(u,v));
  shell(upper,'flap',edge,32,12,(u,v)=>pocket(u,.782+.29*v,.005));
  for(const u of [.02,.98])line(upper,edge,.00073,samples(v=>pocket(u,v,.002)));
  for(const v of [.032,.799])line(upper,edge,.00085,samples(u=>pocket(u,v,v>.7?.006:.002)));
  const button=(p,a)=>{
   const o=mesh(upper,'snap',new T.CylinderGeometry(.006,.006,.0025,18),trim);o.rotation.set(pi/2,0,a);o.position.copy(p);
   const rim=mesh(upper,'brushed-rim',new T.TorusGeometry(.005,.0008,5,18),plain('#565144'));
   rim.rotation.y=-a;rim.position.copy(p);rim.position.z-=.0016;
  };
  button(pocket(.49,.91,.009),s*.65);
  if(s>0)for(let i=0;i<5;i++)button(panel(.025,.036+i*.168,.005),s*.3);
  const collar=(u,v)=>{
   const x=.055+.1*u-.08*u*v;
   const y=1.361+.105*v+.022*(1-u)*(1-v)+.012*Math.sin(pi*u)*(1-v);
   const z=-.044+.087*v+.048*u*u+.035*u*v-.008*Math.sin(pi*v);
   return V(s*x,y,z);
  };
  shell(upper,'point-collar',shirt,36,20,collar);
  line(upper,edge,.0011,samples(u=>collar(u,.037)));
  line(upper,edge,.0012,samples(v=>collar(.987,v)));
  line(upper,metal,.0011,samples(t=>V(s*.071*t,1.308+.144*t,-.028+.071*t*t)));
 }
 line(upper,metal,.0026,[V(0,1.308,-.028),V(0,1.292,-.028),V(0,1.279,-.028)]);
 shell(upper,'seat',pants,80,24,(u,v)=>{
  const a=2*pi*u;
  return V(.155*Math.sin(a)*(.83+.17*v),.764+.246*v+.062*Math.sin(a)**2*(1-v),.098-(.066+.046*v)*Math.cos(a));
 });
 shell(upper,'waistband',pants,80,8,(u,v)=>V(.157*Math.sin(2*pi*u),.97+.043*v,.097-.116*Math.cos(2*pi*u)));


 // Faded contact patch under the sole. Fade out at the edge of a tread.
 const patch=new T.PlaneGeometry(.215,.405,18,24),rgba=[];
 for(let i=0;i<patch.attributes.uv.count;i++){
  const u=patch.attributes.uv.getX(i)*2-1,v=patch.attributes.uv.getY(i)*2-1;
  rgba.push(1,1,1,1-smooth(u*u+v*v,.06,.97));
 }
 patch.setAttribute('color',new T.Float32BufferAttribute(rgba,4));
 const legs=[];
 for(const s of [-1,1]){
  const foot=group(root,'apprentice-shoe');
  const last=(u,v,y)=>{
   const a=u*2*pi,c=Math.cos(a),b=Math.sin(a),k=Math.sign(c)*Math.abs(c)**.82;
   const w=.054+.005*k-.006*sq((k+.37)/.29);
   return V(v*(Math.sign(b)*w*Math.abs(b)**.79-s*.009*Math.max(0,k)**2),y+.008*smooth(k,.61,1)**2+.0022*sq((k+.392)/.25),-.059-.139*k*v);
  };
  shell(foot,'stitched-sole',sole,64,5,(u,v)=>last(u,1-.022*Math.cos(2*pi*v),.001+.021*v));
  for(const [m,y,r]of [[tread,.0027,.0026],[twine,.017,.0016],[trim,.022,.0019]]){
   line(foot,m,r,Array.from({length:65},(_,i)=>last(i/64,1.004,y)));
  }
  const stitch=new T.InstancedMesh(new T.SphereGeometry(1,5,4),twine,84),o=new T.Object3D();
  for(let i=0;i<84;i++){
   o.position.copy(last((i+.5)/84,1.024,.0125));o.scale.set(.00085,.0039,.00085);
   o.rotation.z=.19;o.updateMatrix();stitch.setMatrixAt(i,o.matrix);
  }
  foot.add(stitch);
  function vamp(u,v){
   const a=2*pi*u,b=Math.sin(a),c=Math.cos(a),p=last(u,.97,.022);
   const t=v*v*(1.94-.94*v),top=.071+.024*Math.max(c,0)-.011*b*b;
   p.y+=(top-p.y)*(1-(1-v)**1.77)+.0023*sq((v-.67)/.19)*Math.sin(43*v+2*b)*Math.max(c,0);
   p.z+=(-.003-.064*c-p.z)*t;
   p.x+=(.039*b-p.x)*.91*t*t;
   return p;
  }
  shell(foot,'cloth-upper',pump,64,26,vamp);
  shell(foot,'toe-cap',trim,32,5,(u,v)=>{const p=vamp((u-.5)*.43,.12+.18*v);p.z-=.001;p.y+=.0012;return p;});
  for(let j=0;j<4;j++)for(const side of [-1,1]){
   const path=Array.from({length:19},(_,i)=>{
    const q=i/18,p=vamp((q-.5)*.155*side,.415+(j+q)*.102);
    p.y+=.0037+.002*Math.sin(Math.PI*q)*(side+1);p.z-=.0026;return p;
   });
   line(foot,twine,.0022,path);
   const eyelet=mesh(foot,'eyelet',new T.TorusGeometry(.004,.0011,6,16),metal);
   eyelet.position.copy(path[0]);eyelet.rotation.x=Math.PI*.53;
  }
  for(const side of [-1,1])line(foot,tape,.0013,Array.from({length:24},(_,i)=>{
   const p=vamp(side*.093,.38+.49*i/23);p.y+=.0015;return p;
  }));
  for(const [m,v,r]of [[trim,1,.0027],[tape,.945,.0009],[trim,.078,.0014]]){
   line(foot,m,r,Array.from({length:65},(_,i)=>vamp(i/64,v)));
  }
  shell(foot,'cotton-sock',sock,56,10,(u,v)=>{
   const a=2*pi*u,r=1+.026*Math.cos(25*a)+.018*Math.cos(14*v+Math.sin(a));
   return V(.036*r*Math.sin(a),.054+.103*v,-.005-.051*r*Math.cos(a));
  });
  const n=52,h=78,leg=shell(root,'apprentice-trousers',pants,n,h,(u,v)=>V(u,v,0));
  // Precompute the tailored sections once. Flexion changes the arc through the knee.
  const strips=[];
  for(let j=0;j<=h;j++){
   const v=j/h,ring=[];
   for(let i=0;i<=n;i++){
    const a=2*pi*(i/n-.5),b=Math.sin(a),c=Math.cos(a),k=sq((v-.47)/.108);
    const pleat=1.8*b*s+.5*c+1.2*v;
    const f=.0025*Math.sin(7*a+v*3)+.0016*Math.cos(12*a-3*v)
     +(.011*Math.cos(73*v+pleat*1.68)+.004*Math.sin(114*v-pleat))*sq((v-.063)/.076)
     +.004*Math.sin(44*v+pleat*2)*k+.0035*sq((b-.27*s)/.12);
    const w=.061+.010*sq(v/.15)+.019*smooth(v,.43,.83);
    const d=w+.006+.014*v+.004*k;
    const tuck=1-.96*smooth(v,.907,1);ring.push([(w+f)*b*tuck,(.009*c-.007*s*b)*sq(v/.09),-(d+f)*c*tuck]);
   }
   strips.push({v,ring});
  }
  // Fill both tube ends, visible through the foreshortened leg on a long stride.
  const idx=Array.from(leg.geometry.index.array);
  for(let i=1;i<n-1;i++){
   const m=h*(n+1);
   idx.push(0,i,i+1,m,m+i+1,m+i);
  }
  leg.geometry.setIndex(idx);
  leg.frustumCulled=false;
  const attr=leg.geometry.attributes.position;attr.setUsage(T.DynamicDrawUsage);
  const shadow=mesh(root,'shoe-contact',patch,new T.MeshBasicMaterial({color:'#0e0a06',vertexColors:true,transparent:true,depthWrite:false}));
  shadow.rotation.order='YXZ';shadow.rotation.x=-pi/2;
  legs.push({s,leg,foot,attr,strips,shadow,groundY:0});
 }
 // Contact state lives in world space, including the shoe heading. Only
 // the free foot is retargeted, and its target freezes before heel strike.
 const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
 let swing=null,lastYaw,lead=1,rest=0,load=0,level,twist=0,settled=false,first=true;
 function advance(st){
  const {dt,forward,strafe,move,travel,reset,floor}=st;
  const {x:X,y:Y,z:Z}=root.position,A=root.rotation.y,C=Math.cos(A),S=Math.sin(A);
  const turn=angle(A-(lastYaw??A));lastYaw=A;
  const pressing=travel>.00008||Math.abs(turn)>.0006;
  const stairs=Math.abs(X)>4.24&&Math.abs(X)<6.36&&Z< -4.13&&Z> -7.28;
  const lateral=Math.abs(strafe),speed=travel/Math.max(dt,.001);
  const stride=THREE.MathUtils.lerp(stairs?.48:.60,.189,Math.min(1,lateral*1.5));
  const target=(s,ahead,sideAhead=ahead)=>{
   const opening=.099+.048*lateral*move;
   const x=s*opening+strafe*sideAhead,z=(stairs?.038:.079)-.023*s-forward*ahead;
   const p=V(X+C*x+S*z,0,Z-S*x+C*z);
   const yaw=A-s*.103;
   const surface=(d)=>floor(p.x+d*Math.sin(yaw),p.z+d*Math.cos(yaw));
   if(stairs&&p.z< -4.76&&p.z> -6.72){
    // Centre the whole sole on a tread, including when facing downhill.
    const centre=p.z-.059*Math.cos(yaw);
    const i=clamp(Math.floor((-centre-5.01)/.48),-1,3);
    const mid=-5.25-.48*i+.059*Math.cos(yaw);
    const room=.162-.121*Math.abs(Math.cos(yaw));
    p.z=clamp(p.z,mid-room,mid+room);
    if(!ahead&&!travel&&Math.abs(Math.cos(A))>.84&&Math.abs(Z+6.45)<.19&&s*Math.cos(A)>0)p.z=-6.61;
   }
   p.y=Math.max(surface(-.192),surface(.071),surface(0),surface(-.093));
   return {p,yaw};
  };
  if(reset||!legs[0].p){
   swing=null;load=twist=0;level=Y;rest=0;settled=true;first=true;
   for(const l of legs)Object.assign(l,target(l.s,0),{lift:0,roll:0});
  }
  if(rest>.22)first=true;
  if(pressing){rest=0;settled=false;}else rest+=dt;
  const err=l=>{
   const b=target(l.s,0);
   return l.p.distanceTo(b.p)+.19*Math.abs(angle(l.yaw-b.yaw));
  };
  if(!swing&&!settled&&dt>0){
   const running=travel>.00008;
   const preferred=running&&lateral>.54?Math.sign(strafe):turn?-Math.sign(turn):lead;
   const a=legs[0],b=legs[1];
   let leg=err(a)+(preferred===-1?.095:0)>err(b)+(preferred===1?.095:0)?a:b;
   if(running&&!first&&(stairs||err(a)<.58&&err(b)<.58))leg=lead===1?b:a;
   if(running&&lateral>.54&&first){
    const gap=(b.p.x-a.p.x)*C-(b.p.z-a.p.z)*S;
    leg=legs[(gap>.32?strafe<0:strafe>0)?1:0];
   }
   if(running||err(leg)>(pressing?.073:.037)||(!pressing&&rest>.12&&Math.max(err(a),err(b))>.04)){
    if(!pressing)leg=err(a)>err(b)?a:b;
    const duration=running?clamp((first?.5:1)*stride/Math.max(speed,stairs?.8:1.1),.119,.54):.235;
    first=false;
    swing={leg,start:leg.p.clone(),yaw:leg.yaw,t:0,duration};
    lead=-leg.s;
   }else if(rest>.12)settled=true;
  }
  let lift=0,balance=0;
  if(swing&&dt>0){
   const k=swing,l=k.leg;
   const rate=Math.max(1/k.duration,speed/stride,(!stairs&&k.leg.p.distanceTo(root.position)>.39?6:0),Math.abs(turn)/dt/.79);
   const u=k.t=Math.min(1,k.t+dt*Math.min(8,rate));
   const side=lateral>.54;
   const reach=side?(l.s*strafe>0?.18:-.18):.48;
   if(!k.end||u<(stairs?.10:.68)||(!stairs&&!pressing&&u<.7)){
    const remaining=(1-u)*speed/rate;
    const bias=travel>.00008?stride:0;
    k.end=target(l.s,remaining+bias*.48,remaining+bias*reach);
   }
   const dest=k.end,dy=dest.p.y-k.start.y;
   if(lateral>.2&&travel&&!stairs){
    const support=legs[l.s>0?0:1].p;
    const width=l.s*((dest.p.x-support.x)*C-(dest.p.z-support.z)*S);
    const offset=l.s*(clamp(width,.157,.69)-width);
    dest.p.x+=C*offset;dest.p.z-=S*offset;
   }
   const h=stairs?smooth(u,.25,.75):smooth(u,.045,.96);
   l.p.lerpVectors(k.start,dest.p,h);
   l.yaw=k.yaw+angle(dest.yaw-k.yaw)*h;
   const arch=Math.sin(pi*u)**1.45;
   lift=l.lift=arch*clamp(k.start.distanceTo(dest.p)*2.6+.25,.4,1);
   const yMix=dy>.05?smooth(u,0,.51):dy<-.05?smooth(u,.49,1):h;
   l.p.y=k.start.y+dy*yMix+lift*(stairs?.087:.065);
   l.roll=lift*(-.205*Math.cos(pi*u)*forward+.042);
   if(stairs&&u<1){
    for(const d of [-.19,-.06,.07]){
     const y=floor(l.p.x+d*Math.sin(l.yaw),l.p.z+d*Math.cos(l.yaw));
     l.p.y=Math.max(l.p.y,y+Math.max(0,d*Math.sin(l.roll)));
    }
   }
   balance=-l.s*arch;
   if(u>=1){l.p.copy(dest.p);l.roll=l.lift=0;swing=null;}
  }
  const blend=1-Math.exp(-dt*14);
  load+=(balance-load)*blend;
  twist+=(clamp(turn/Math.max(dt,.001),-3,3)*.077-twist)*blend;
  const mean=(legs[0].p.y+legs[1].p.y)*.5;
  level+=(clamp(mean-.03*lift,Y-.15,Y+.15)-level)*(1-Math.exp(-dt*11));
  st.lean=.043*move*(1+.65*lift);
  st.sway=load*(.035+.026*lateral*move+.017*Number(stairs));
  st.twist=twist;st.lift=lift;st.rise=clamp(level-Y,-.18,.18);
  st.elevation=level;st.stairs=stairs;
  for(const l of legs){
   const dx=l.p.x-X,dz=l.p.z-Z;
   l.x=C*dx-S*dz;l.z=S*dx+C*dz;
  }
  const opposition=move<.01?0:clamp((legs[0].z-legs[1].z-.046)/.63,-1,1);
  st.arm+=(opposition-st.arm)*(1-Math.exp(-dt*15));
  st.lag+=(st.arm-st.lag)*(1-Math.exp(-dt*10));
 }
 function pose({neck=0,dt,phase,move,forward,strafe,time,sway,rise,twist,arm,lift:up}){
  const gait=move;
  upper.position.set(sway,rise+.002*Math.sin(time*1.78)+.006*up,.033*gait*(1+.65*up)-.082*neck);
  upper.rotation.set(.158*neck+.0025*Math.sin(time*1.78)-.043*gait*(1+.65*up),+.105*arm-.56*twist,-.014*sway);
  for(const item of legs){
   const {s,foot,strips,leg,attr,shadow,x,z,lift}=item;
   const y=item.p.y-root.position.y,yaw=angle(item.yaw-root.rotation.y);
   foot.position.set(x,y,z);foot.rotation.set(item.roll,yaw,0,'YXZ');
   foot.userData.planted=swing?.leg!==item;
   shadow.position.set(x-.059*Math.sin(yaw),y+.004,z-.059*Math.cos(yaw));shadow.rotation.y=yaw;
   shadow.material.opacity=foot.userData.planted?.47:0;
   const bend=.021+.084*lift+.154*Math.max(0,y-rise);
   const hipX=.083*s+sway,hipZ=.101-.022*s*arm;
   const kneeX=(x+hipX)*.5-.001*s+.021*s*Math.abs(strafe)*gait,kneeZ=(z+hipZ)*.5-bend;

   for(let j=0;j<strips.length;j++){
    const {ring,v}=strips[j],k=1-Math.abs(2*v-1),arc=k*(2-k);
    const cx=x+(hipX-x)*v+arc*(kneeX-(hipX+x)*.5);
    const cz=z+(hipZ-z)*v+arc*(kneeZ-(hipZ+z)*.5);
    const cy=.065+y+(.903+rise-y)*v-.014*arc*lift;
    for(let i=0;i<ring.length;i++){
     const [dx,dy,dz]=ring[i];
     attr.setXYZ(j*ring.length+i,cx+dx,cy+dy,cz+dz);
    }
   }
   attr.needsUpdate=true;leg.geometry.computeVertexNormals();
  }
 }
 return {advance,pose};
};

;

// apprentice-hand.js
'use strict';
// Hands are defined once in wrist space. Finger dimensions and control points
// are in mm. The two mirrored hands share the same flexion and the nails are
// sampled on their distal segments, including in the two closed shapes.
window.makeApprenticeHand=function(parent,s,grain){
 const T=THREE,pi=Math.PI,V=(...v)=>new T.Vector3(...v),g=x=>Math.exp(-x*x);
 const hand=new T.Group();parent.add(hand);hand.name=s>0?'apprentice-right':'apprentice-left';
 const pigment=new T.MeshStandardMaterial({color:'#fff9f3',side:T.DoubleSide,roughness:.56,vertexColors:true});
 if(grain){
  pigment.map=grain;pigment.bumpMap=grain;pigment.bumpScale=.00039;
  pigment.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 restSkin;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrestSkin=position*1000.;');
   shader.fragmentShader=`varying vec3 restSkin;
    float hashSkin(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
    float fieldSkin(vec3 p){
     vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     vec3 d=vec3(1.,0.,0.);
     return mix(mix(mix(hashSkin(i),hashSkin(i+d),f.x),mix(hashSkin(i+d.yxz),hashSkin(i+d.xxy),f.x),f.y),
      mix(mix(hashSkin(i+d.yzx),hashSkin(i+d.xyx),f.x),mix(hashSkin(i+d.yxx),hashSkin(i+1.),f.x),f.y),f.z)-.5;
    }
   `+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    vec3 tint=texture2D(map,vMapUv).rgb;
    float fine=fieldSkin(restSkin*1.93);
    float coarse=fieldSkin(restSkin*.19);
    float detail=1.-smoothstep(.45,1.7,length(fwidth(restSkin)));
    diffuseColor.rgb*=1.+.13*fine*detail+vec3(.064,.105,.133)*coarse;
    diffuseColor.rgb+=vec3(.009,.002,.001)*smoothstep(70.,145.,-restSkin.z);
    diffuseColor.rgb*=clamp(vec3(.87)+.24*tint/vec3(.62,.29,.155),.83,1.17);
   `);
   shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor+=.13*fine*detail+.1*coarse;');
  };
 }
 // Keep the fine flexion lines in the rest coordinates of the palm. At this
 // scale a narrow groove baked into the vertex colours breaks up into dots.
 const palmar=pigment.clone();
 palmar.customProgramCacheKey=()=> 'apprentice-palm-v1-'+s;
 palmar.onBeforeCompile=shader=>{
  pigment.onBeforeCompile(shader);
  shader.vertexShader='varying vec3 handPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   handPoint=position*1000.;
  `);
  shader.fragmentShader='varying vec3 handPoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float u=handPoint.x * ${s.toFixed(1)}, v=-handPoint.z;
   float sideMask=1.-smoothstep(-9.,-2.,handPoint.y);
   float arc=u+5.0+.010*(v-36.)*(v-36.)-.063*(v-30.);
   float middle=v-48.+.32*u-.004*u*u;
   float topLine=v-62.-.0025*u*u+.085*u;
   float aa=clamp(fwidth(u)+fwidth(v),.3,5.);
   float a=exp(-abs(arc)/(.42+.18*aa))*smoothstep(7.,23.,v)*(1.-smoothstep(48.,65.,v));
   float b=exp(-abs(middle)/(.37+.19*aa))*smoothstep(-32.,-19.,u)*(1.-smoothstep(18.,36.,u));
   float c=exp(-abs(topLine)/(.36+.16*aa))*smoothstep(-19.,-6.,u)*(1.-smoothstep(23.,39.,u));
   float ripple=exp(-abs(middle-2.7-.05*u)/(.27+.1*aa))*(1.-smoothstep(0.,18.,abs(u-9.)));
   float ridge=exp(-abs(v-10.+.007*u*u)/(.55+.1*aa))*(1.-smoothstep(4.,24.,abs(u)));
   float pad=sideMask*(1.-smoothstep(45.,81.,v))*(1.-smoothstep(18.,38.,abs(u)));
   diffuseColor.rgb*=mix(vec3(1.),vec3(1.11,1.095,1.07),pad)*(1.-sideMask*(.20*a+.22*b+.17*c+.11*ripple+.09*ridge));
  `);
 };
 const polish=new T.MeshStandardMaterial({color:'#fff9ef',side:T.DoubleSide,roughness:.39,vertexColors:true});
 const xyz=(x,y,z)=>V(x*s,y,z),parts=[];
 function grid(name,n,h,shape,material=pigment,flex=false){
  const base=[],uv=[],index=[],colors=[],poses=[[],[],[]];
  const skin=new T.Color(grain?'#d49774':'#dca88e'),flush=new T.Color('#bc6858');
  for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
   const u=i/n,v=j/h,k=j*(n+1)+i;
   const [p,shade,red,custom]=shape(u,v,0);
   const c=(custom||skin.clone().lerp(flush,red)).multiplyScalar(shade);
   colors.push(c.r,c.g,c.b);base.push(p.x*.001,p.y*.001,p.z*.001);
   uv.push(.26+.085*(.5+.5*Math.cos(2*pi*u+.34*v)),.33+.116*v);
   if(i&&j)index.push(k-n-2,k-n-1,k,k-n-2,k,k-1);
   if(flex)for(let t=0;t<3;t++){const q=shape(u,v,t+1)[0];poses[t].push(q.x*.001,q.y*.001,q.z*.001);}
  }
  const geom=new T.BufferGeometry();geom.setIndex(index);
  geom.setAttribute('position',new T.Float32BufferAttribute(base,3));
  geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));geom.computeVertexNormals();
  if(flex){
   geom.morphAttributes.position=[];geom.morphAttributes.normal=[];
   for(const pose of poses){
    const target=new T.BufferGeometry();target.setIndex(index);
    target.setAttribute('position',new T.Float32BufferAttribute(pose,3));target.computeVertexNormals();
    geom.morphAttributes.position.push(target.attributes.position);geom.morphAttributes.normal.push(target.attributes.normal);
   }
  }
  const o=new T.Mesh(geom,material);hand.add(o);o.name='apprentice-'+name;o.receiveShadow=true;if(flex)parts.push(o);
  return o;
 }
 const palmCurve=new T.CatmullRomCurve3([[-39,23,19],[-14,26,19],[4,28,19],[24,34,20],[52,40,17],[69,40,14],[79,36,11],[87,24,7],[90,6,1]].map(p=>V(...p)));
 const palmStations=Array.from({length:61},(_,j)=>palmCurve.getPointAt(j/60));
 const palm=grid('palm',52,60,(u,v)=>{
  const a=2*pi*u,c=Math.cos(a),b=Math.sin(a),{x:z,y:w,z:d}=palmStations[Math.round(v*60)];
  const x=w*Math.sign(b)*Math.abs(b)**.89+.9-3*g((z-27)/18)-7.1*g((z-36)/22)*Math.max(-b,0)**3;
  const tendons=(.82*Math.cos(.334*x+.017*z)+.38*Math.sin(.67*x+.13*z))*g((z-49)/25);
  const base=78-.005*x*x-.135*x;
  const knuckle=g((z-base)/9)*g((Math.abs((x+1)%19)-9)/6);
  const pad=g((z-base+6)/10)*(.55+.45*Math.cos(.326*(x+8)));
  const valley=g((z-base-1)/9)*(.5+.5*Math.cos(.326*(x+17.6)));
  const veins=g((x-6-4*Math.sin(z*.087))/1.1)*g((z-35)/20)+g((x+.32*z-4)/1.28)*g((z-30)/19);
  const crease=g((x+5+.01*(z-36)**2)/3)*g((z-34)/24)+g((z+.32*x-48-.004*x*x)/2.5);
  const ridge=8.7*g((x+24)/17)*g((z-37)/25)+3.1*g((x-25)/12)*g((z-33)/23);
  const y=Math.sign(c)*Math.abs(c)**.72*d+.035*z+Math.max(c,0)*(tendons+2.6*knuckle+.51*veins)
    +Math.max(-c,0)*(1.7*valley-2.8*pad+.57*crease-ridge+1.6*g(x/17)*g((z-37)/29));
  return [xyz(x,y,-z+g((z-87)/11)*(.006*x*x+.11*x+2*valley)+5*g((x-23)/7)*g((z-79)/10)),.99-.14*valley-.05*veins-.16*g((z+11)/8)+.055*tendons*Math.max(c,0),.48*knuckle+.22*Math.max(0,-c)+.17*pad];
 },palmar);
 // Interpolate tangent frames along the flexor side of each finger.
 function digit(id,profiles,r,thumb=false){
  const curves=profiles.map(path=>new T.CatmullRomCurve3(path.map(([x,y,z])=>V(x,y,-z))));
  const frames=curves.map(curve=>{
   const out=[];
   for(let i=0;i<=64;i++){
    const v=i/64,dir=curve.getTangentAt(v),pt=curve.getPointAt(v);
    const right=thumb?dir.clone().cross(V(-.88,.44,-.12)).normalize():V(1,0,0).addScaledVector(dir,-dir.x).normalize();
    const normal=right.clone().cross(dir).normalize();
    out.push({pt,right,normal});
   }
   return out;
  });
  function vertex(u,t,pose,lift=0){
   const a=2*pi*u,b=Math.sin(a),c=Math.cos(a),j0=thumb?.51:.41,j1=thumb?.73:.703;
   const {pt,right,normal}=frames[pose][Math.round(t*64)];
   const hinge=g((t-j0)/.062)+.78*g((t-j1)/.054);
   const cut=k=>g((t-k+.014*c)/.013)+.62*g((t-k-.041+.013*c)/.012);
   const crease=(cut(j0)+cut(j1))*Math.abs(c)**2;
   const tip=Math.sqrt(Math.max(0,1-Math.max(0,(t-.88)/.12)**2));
   const rr=r*(1.08-.305*t+.087*hinge-.046*crease+.075*g((t-.86)/.086)+.10*g((t-.21)/.135))*tip;
   const root=T.MathUtils.smoothstep(t,0,.2);
   const scale=thumb?(.30+.7*root+.16*g((t-.29)/.181)):(.49+.51*root);
   const p=pt.clone().addScaledVector(right,rr*b*scale).addScaledVector(normal,rr*c*(c>0?.91:1.06)*scale+lift);
   const pad=Math.max(0,-c)*g((t-.22)/.4);
   return [xyz(p.x,p.y,p.z),.987+.016*c-.145*crease-(thumb?.01:.05)*g(t/.14)-.025*g((t-1)/.05)+.07*pad,.47*hinge+.36*t+.12*pad];
  }
  const digitMesh=grid(id,24,64,vertex,pigment,true);
  // Match the normals of the buried proximal rings to the surrounding
  // palm. Both hands are mirrored; winding follows the sign of s.
  const geo=digitMesh.geometry;
  const surface=palm.geometry.attributes;
  const src=surface.position,unit=V(),pt=V(),target=V();
  for(let j=0;j<(thumb?32:24);j++){
   for(let i=0;i<=24;i++){
    const k=j*25+i;
    pt.fromBufferAttribute(geo.attributes.position,k);
    let nearest=Infinity,at=0;
    for(let n=53*24;n<src.count;n++){
     const d=(pt.x-src.getX(n))**2+(pt.y-src.getY(n))**2+(pt.z-src.getZ(n))**2;
     if(d<nearest){nearest=d;at=n;}
    }
    target.fromBufferAttribute(surface.normal,at);
    const weight=(1-T.MathUtils.smoothstep(j,thumb?16:12,thumb?32:24))*(1-T.MathUtils.smoothstep(nearest,0,.000083));
    for(const arr of [geo.attributes.normal,...geo.morphAttributes.normal]){
     unit.fromBufferAttribute(arr,k);
     if(unit.dot(target)<-.25)continue;
     unit.lerp(target,weight*.94).normalize();arr.setXYZ(k,unit.x,unit.y,unit.z);
    }
   }
  }
  grid('nail',14,12,(u,v,p)=>{
   const b=(u-.5)*2,angle=b*.123*Math.sqrt(1-.66*(v*2-1)**4);
   const t=(48+12*v)/64;
   const [q]=vertex(angle,t,p,.24+.27*(1-b*b));
   const c=new T.Color('#d89881').lerp(new T.Color('#ffe5c5'),.6*g((v-.95)/.069)+.25*g((v-.12)/.083));
   return [q,1-.14*g(v/.055)-.08*b*b,0,c];
  },polish,true);
 }
 for(let i=0;i<4;i++){
  const x=[-28,-8.3,11.2,30.4][i],z=[77,80,77,65][i],len=[74,80,74,55][i],r=[9.35,9.75,8.96,6.98][i];
  const a=i===3?.203:(i-1.42)*.066;
  const paths=[0,1,2,3].map(mode=>{
   const spread=[1.18,.47,.24,.38][mode],c=i===3?.214:i*.055;
   const angles=mode===3?(i===0?[.38,.96,1.84,2.15]:[.25+c*1.7,.68+c*3.6,1.27+c*4.7,1.89+c*4.8]):mode===2?[.46,1.46,2.41,3.06]:mode===1?[.33+c,.84+c,1.21+c,1.49+c]:[.019+c,.139+c,.22+c,.27+c];
   const path=[[x*.8,0,z-21],[x,2,z]];let y=2,d=z;
   for(let j=0;j<4;j++){
    const size=[.34,.28,.22,.16][j]*len;
    y-=size*Math.sin(angles[j]);d+=size*Math.cos(angles[j]);
    path.push([x+spread*a*(d-z),y,d]);
   }
   if(mode===3&&i===0){
    path.splice(2,4,[-29,-5,99],[-30,-17,115],[-31,-31,120],[-32,-43,117]);
   }
   return path;
  });
  digit('finger',paths,r);
 }
 digit('thumb',[
  [[-19,-7,22],[-30,-10,36],[-46,-13,57],[-54,-16,73],[-60,-19,86],[-60,-21,92]],
  [[-19,-7,22],[-30,-10,36],[-45,-18,54],[-48,-25,70],[-49,-30,82],[-46,-32,89]],
  [[-19,-7,22],[-30,-10,36],[-40,-17,57],[-44,-29,79],[-38,-37,99],[-28,-37,108]],
  [[-19,-7,22],[-30,-10,36],[-41,-18,55],[-45,-35,75],[-41,-50,91],[-34,-58,100]]
 ],10.65,true);
 // Bend the hidden end of the wrist onto the forearm axis, retaining the
 // rotation of the palm. This closes the skin under the lining when turned.
 const attr=palm.geometry.attributes.position,rest=attr.clone(),point=V(),offset=V();
 const rel=new T.Quaternion(),aim=new T.Quaternion();
 attr.setUsage(T.DynamicDrawUsage);
 // Blend the closed shape separately on each ray, including its nail.
 const supports={head:[.12,.10,.15,.57,.68],body:[.16,.125,.12,.165,.8],arms:[.105,.14,.15,.61,.44],reach:[.02,.24,.4,.57,.54]};
 function pose(curl,grip,wrist,kind,amount,follow=0){
  for(const part of parts)part.geometry=part.userData.rest;
  const pinch=kind==='keyFound'?amount:0,profile=supports[kind];
  for(let i=0;i<parts.length;i++){
   const index=i>>1,relaxed=curl*[.67,.86,1.03,1.46,.82][index]+follow*[.021,.038,.056,.082,.012][index];
   const bend=profile?T.MathUtils.lerp(relaxed,profile[index],amount):relaxed;
   const w=parts[i].morphTargetInfluences;
   w[0]=bend*(1-pinch)*(1-grip);w[1]=grip;w[2]=pinch;
  }
  const axis=offset.set(0,0,1).applyQuaternion(wrist.quaternion).applyQuaternion(rel.copy(hand.quaternion).invert());
  rel.setFromUnitVectors(point.set(0,0,1),axis);
  for(let j=0;j<=20;j++){
   const d=-palmStations[j].x;
   const w=T.MathUtils.smoothstep(d,-8,23);
   aim.identity().slerp(rel,w);
   for(let i=0;i<=52;i++){
    const k=j*53+i;
    point.fromBufferAttribute(rest,k).applyQuaternion(aim);
    attr.setXYZ(k,point.x,point.y,point.z);
   }
  }
  // Thenar pad and first web space shorten together in opposition.
  const thumb=parts[8].morphTargetInfluences;
  const opposition=thumb[0]*.38+thumb[1]*.94+thumb[2];
  for(let j=21;j<=60;j++)for(let i=26;i<=52;i++){
   const k=j*53+i,x=rest.getX(k)*s,z=-rest.getZ(k);
   const bulge=g((x+.031)/.014)*g((z-.043)/.022)*opposition;
   const web=g((x+.04)/.011)*g((z-.054)/.015)*T.MathUtils.smoothstep(j,21,29);
   attr.setXYZ(k,rest.getX(k)+s*(.0032*bulge-.003*web*(1-opposition)),
    rest.getY(k)-.0048*bulge-.003*web,rest.getZ(k)-.0025*web);
  }
  attr.needsUpdate=true;palm.geometry.computeVertexNormals();
 }
 // The contact target stores the corrected shape separately. The first
 // three targets remain the unconstrained animation used at the next tick.
 const fingers=[];
 for(let i=0;i<5;i++){
  const pair=parts.slice(i*2,i*2+2);
  for(const part of pair){
   const geo=part.geometry;
   part.userData.rest=geo;
   part.userData.flex=new T.BufferGeometry();
   part.userData.flex.setIndex(geo.index);
   for(const name of ['uv','color'])part.userData.flex.setAttribute(name,geo.attributes[name]);
   for(const name of ['position','normal']){
    const buffer=geo.attributes[name].clone().setUsage(T.DynamicDrawUsage);
    part.userData.flex.setAttribute(name,buffer);
   }
   part.updateMorphTargets();part.frustumCulled=false;
  }
  const rings=Array.from({length:65},()=>({center:V(),offset:V(),weight:0,r:0}));
  fingers.push({pair,rings});
 }
 const grad=V(),delta=V(),centre=V(),probe=V(),scratch=V(),out=V();
 function unposed(part,k,v){
  const geom=part.geometry,w=part.morphTargetInfluences;
  v.fromBufferAttribute(geom.attributes.position,k).multiplyScalar(1-w[0]-w[1]-w[2]);
  for(let j=0;j<3;j++)if(w[j])v.addScaledVector(scratch.fromBufferAttribute(geom.morphAttributes.position[j],k),w[j]);
  return v;
 }
 function solve(shapes,kind){
  const report=hand.userData.contacts=[];
  for(let i=0;i<5;i++){
   const {pair,rings}=fingers[i],skin=pair[0];
   const sheet=kind!=='rod'&&kind!=='keyFound';
   const target=kind==='arms'?(i<2?0:1):0;
   const support=sheet?(i<3||kind==='arms'&&i===3):kind==='keyFound'?i===0||i===4:true;
   const first=i===4?13:10;
   for(let j=first;j<=64;j++){
    const ring=rings[j],k=j*25;
    const c=ring.center;
    c.copy(unposed(skin,k,probe)).add(unposed(skin,k+12,probe)).multiplyScalar(.5);
    ring.r=Math.max(c.distanceTo(probe),c.distanceTo(unposed(skin,k+6,probe)));
    ring.offset.set(0,0,0);
    ring.weight=T.MathUtils.smoothstep(j,first,first+15);
   }
   // A smooth displacement over neighbouring sections preserves the nail
   // bed and avoids a sharp kink at the contact point.
   function move(j,amount){
    const extent=amount<0?28:17;
    for(let k=Math.max(first,j-extent);k<=Math.min(64,j+extent);k++){
     const influence=.5+.5*Math.cos(pi*(k-j)/extent);
     rings[k].offset.addScaledVector(grad,amount*influence*rings[k].weight);
    }
   }
   let min=1,best=0,hit;
   for(let pass=0;pass<12;pass++){
    min=1;
    for(let j=first;j<=64;j++){
     const ring=rings[j];
     centre.copy(ring.center).add(ring.offset);
     for(let h=0;h<shapes.length;h++){
      const d=shapes[h](centre)-ring.r;
      if(d<min){min=d;best=j;hit=shapes[h];}
     }
    }
    if(min<-.00006){
     const ring=rings[best];
     hit(centre.copy(ring.center).add(ring.offset),grad);
     move(best,Math.min(.008,.00014-min));
    }else if(pass===0&&support){
     let gap=1;
     for(let j=37;j<64;j++){
      const ring=rings[j];
      for(let h=0;h<shapes.length;h++){
       if(kind==='arms'&&h!==target)continue;
       const d=shapes[h](ring.center)-ring.r;
       if(d<gap){gap=d;best=j;hit=shapes[h];}
      }
     }
     if(gap>.016||gap<.00012)break;
     hit(rings[best].center,grad);
     move(best,-Math.min(gap,.013));
    }else break;
   }
   // The ring envelope is conservative near the tips. Finish on actual
   // skin samples so the pad, rather than a bounding sphere, meets the object.
   for(let pass=0;pass<5;pass++){
    min=1;
    let pointIndex=0;
    for(let j=first;j<=64;j++){
     const ring=rings[j];
     centre.copy(ring.center).add(ring.offset);
     for(const shape of shapes){
      if(shape(centre)-ring.r>Math.min(min+.001,.007))continue;
      for(let k=j*25;k<j*25+24;k++){
       const d=shape(unposed(skin,k,probe).add(ring.offset));
       if(d<min){min=d;best=j;hit=shape;pointIndex=k;}
      }
     }
    }
    if(min===1||Math.abs(min-.00016)<.0001||pass===4)break;
    if(min>0&&(!support||min>.005||best<first+10))break;
    hit(unposed(skin,pointIndex,probe).add(rings[best].offset),grad);
    move(best,.00016-min);
   }
   report.push(min===1?null:min);
   for(const part of pair){
    const nail=part!==skin,geo=part.geometry;
    const result=part.userData.flex.attributes.position,normal=part.userData.flex.attributes.normal;
    const w=part.morphTargetInfluences;
    for(let k=0;k<result.count;k++){
     const j=nail?48+Math.floor(k/15):Math.floor(k/25);
     unposed(part,k,out).add(rings[j].offset);
     result.setXYZ(k,out.x,out.y,out.z);
     delta.fromBufferAttribute(geo.attributes.normal,k).multiplyScalar(1-w[0]-w[1]-w[2]);
     for(let t=0;t<3;t++)if(w[t])delta.addScaledVector(scratch.fromBufferAttribute(geo.morphAttributes.normal[t],k),w[t]);
     normal.setXYZ(k,delta.x,delta.y,delta.z);
    }
    result.needsUpdate=normal.needsUpdate=true;
    part.geometry=part.userData.flex;
   }
  }
 }

 return {hand,pose,solve};
};

;

// apprentice.js
'use strict';
// A yaw-relative body anchored to the floor. Looking up and down changes
// only the view direction. Hands, cloth and carried objects stay in 3D.
window.buildApprentice=function({scene,camera,platform,master,backPuppet,streetFloor}){
 const T=THREE,V=(...v)=>new T.Vector3(...v),pi=Math.PI,mix=T.MathUtils.lerp,clip=T.MathUtils.clamp,smooth=T.MathUtils.smoothstep;
 const root=new T.Group();root.name='apprentice';root.userData.dynamic=true;scene.add(root);root.visible=false;
 const cotton=master?.actor.getObjectByName('jacket-front').material.map;
 const grain=master?.actor.getObjectByName('portrait').material.map;
 function cloth(hex,gain=1){
  const m=new T.MeshStandardMaterial({color:hex,map:cotton,bumpMap:cotton,bumpScale:.00046,side:T.DoubleSide,roughness:.88});
  if(!cotton){
    m.color.set(({'#b6af82':'#484739','#9c966d':'#403f32','#968e67':'#444236','#76747b':'#1c1d20','#504e50':'#222124','#56555b':'#141416'})[hex]||'#242328');
    m.onBeforeCompile=shader=>{
     shader.vertexShader='varying vec2 loom;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nloom=uv;');
     shader.fragmentShader='varying vec2 loom;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     vec2 p=loom*vec2(225.,243.);
     float fleck=fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.545);
     diffuseColor.rgb*=.922+.14*fleck+.042*cos(loom.x*140.+sin(loom.y*18.));`);
    };
  }
  if(cotton){
   m.color.multiplyScalar(gain*1.32);
   m.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
     vec3 raw=texture2D(map,vMapUv).rgb;
     float y=dot(raw,vec3(.26,.62,.12));
     diffuseColor.rgb*=mix(vec3(y),raw,.38)*.88+vec3(.029);
    `);
   };
  }
  return m;
 }
 const body=window.makeApprenticeBody({root,cloth});
 const blue=cloth('#b6af82',2.73),binding=cloth('#968e67',2.57);
 const mat=(color,roughness=.83)=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide});

 function mesh(parent,name,g,m){
  const o=new T.Mesh(g,m);o.name=name;o.receiveShadow=true;parent.add(o);return o;
 }
 function surface(parent,name,m,n,h,fn,dynamic=false){
  const uv=[],pos=[],index=[];
  for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
   const u=i/n,v=j/h,p=fn(u,v),k=j*(n+1)+i;
   uv.push(u,v);pos.push(p.x,p.y,p.z);
   if(i&&j)index.push(k-n-2,k-n-1,k,k-n-2,k,k-1);
  }
  const geo=new T.BufferGeometry();geo.setIndex(index);geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
  const o=mesh(parent,name,geo,m);
  if(dynamic){geo.attributes.position.setUsage(T.DynamicDrawUsage);o.frustumCulled=false;}
  return o;
 }
 const up=V(0,1,0),right=V(1,0,0),front=V(0,0,-1);
 function makeArm(s){
  const {hand,pose,solve}=window.makeApprenticeHand(root,s,grain);
  const wrist=new T.Group();root.add(wrist);wrist.name='rolled-wrist';
  const sleeve=surface(root,'apprentice-sleeve',blue,40,44,(u,v)=>V(u,v,0),true);
  const clothPos=sleeve.geometry.attributes.position;
  sleeve.geometry.clearGroups();
  sleeve.geometry.addGroup(0,26*240,0);
  sleeve.geometry.addGroup(26*240,4*240,1);
  sleeve.geometry.addGroup(30*240,14*240,2);
  const skin=hand.getObjectByName('apprentice-finger').material;
  const tones=[];
  for(let j=0;j<=44;j++)for(let i=0;i<=40;i++){
   const tint=new T.Color(master?'#d49774':'#dca88e').multiplyScalar(.94+.038*Math.sin(i*.47+j*.19));
   tones.push(tint.r,tint.g,tint.b);
   if(j>=30)sleeve.geometry.attributes.uv.setXY(j*41+i,.26+.085*i/40,.33+.116*(44-j)/14);
  }
  sleeve.geometry.setAttribute('color',new T.Float32BufferAttribute(tones,3));
  sleeve.material=[blue,binding,skin];
  const strips=Array.from({length:45},(_,j)=>{
   const t=j/44;
   return Array.from({length:41},(_,i)=>{
    const a=2*pi*i/40,b=Math.sin(a),c=Math.cos(a);
    const p=t+.039*c+.025*Math.sin(2*a+t*5+s);
    const wrinkles=.0042*Math.sin(64*p+.42*s)*Math.exp(-(((p-.52)/.112)**2))
      +.0027*Math.sin(61*p+2*c)*Math.exp(-(((t-.837)/.154)**2))+.0022*Math.cos(6*a+5*t)+.0014*Math.cos(11*a-4*t);
    const radius=.062-.024*t+.004*Math.sin(t*pi)+wrinkles+.0047*Math.cos(p*83+2*s*b)*Math.exp(-(((t-.5)/.14)**2));
    if(j<=30){
     const roll=[.054,.056,.052,.051,.05,.036];
     const r=(j>=25?roll[j-25]+.27*wrinkles:radius);
     const cap=Math.sqrt(1-Math.pow(Math.max(0,1-j/6),2));return [r*b*cap,.94*r*c*cap];
    }
    const f=(j-30)/14;
    const r=.032-.008*f+.003*Math.sin(1.47*pi*f)+.0011*Math.cos(3*a+f)+.0016*Math.cos(a*2)*f;
    return [r*b,r*(.91-.1*f)*c];
   });
  });
  const cuff=hand.getObjectByName('apprentice-palm').geometry.attributes.position;
  const seam=V();
  const elbow=V(),aX=V(),aY=V(),N=V(),origin=V(),end=V(),P=V(),axis=V();
  function place(pos,rx,ry,rz,curl,grip){
   hand.position.copy(pos);hand.rotation.set(rx,ry,rz,'YXZ');
   if(grip&&s<0){
    // Keep the grip fixed as the knuckle line turns across the moving shaft.
    const socket=V(0,-.025,-.086);
    const fixed=socket.clone().applyQuaternion(hand.quaternion).add(pos);
    const tip=rodPoint(2).localToWorld(shaftEnds[2].clone());
    tip.z=backPuppet.position.z-.008*backPuppet.scale.z;
    const ray=root.worldToLocal(tip).sub(fixed).normalize().applyQuaternion(hand.quaternion.clone().invert());
    const cross=V(.82,-.115,-.56).normalize();
    hand.quaternion.multiply(new T.Quaternion().setFromUnitVectors(cross,ray));
    pos.copy(fixed).sub(socket.applyQuaternion(hand.quaternion));
    hand.position.copy(pos);
   }
   const shift=state.sway;
   origin.set(s*.158+shift,1.408+state.rise-.18*s*shift,.113+.136*state.neck-.56*state.lean+.019*s*state.arm+.093*s*state.twist);
   const d=origin.distanceTo(pos),raise=smooth(pos.y,.87,1.34);
   elbow.lerpVectors(origin,pos,.535);
   elbow.y-=.015+.169*raise;elbow.x+=s*(.016+.065*raise);elbow.z+=.052-.047*raise-.035*smooth(d,.55,.8)
    +.048*s*(state.arm-state.lag)*(1-raise);
   axis.subVectors(pos,elbow).normalize();
   wrist.position.copy(pos);wrist.quaternion.setFromUnitVectors(front,axis);
   pose(curl,grip,wrist,grip||s<0?'':offerWeight>0?gesture:'reach',s>0&&!grip?Math.max(offerWeight,reachWeight):0,grip?0:s*(state.lag-state.arm));
   end.copy(pos).addScaledVector(axis,-.035);
   // Quadratic around the elbow, straight into the folded wrist.
   const control1=elbow.clone().lerp(origin,.24),control2=elbow.clone().lerp(end,.31);
   for(let j=0;j<=44;j++){
    const v=j/44;
    if(v<.39){P.lerpVectors(origin,control1,v/.39);N.subVectors(elbow,origin);}
    else if(v>.71){P.lerpVectors(control2,end,(v-.71)/.29);N.copy(axis);}
    else{
     const u=(v-.39)/.32;
     P.copy(control1).multiplyScalar((1-u)**2).addScaledVector(elbow,2*u*(1-u)).addScaledVector(control2,u*u);
     N.subVectors(elbow,control1).multiplyScalar(1-u).addScaledVector(axis,u*control2.distanceTo(elbow));
    }
    N.normalize();aY.crossVectors(right,N).normalize();aX.crossVectors(N,aY).normalize();
    const ring=strips[j];
    for(let i=0;i<=40;i++){
     const [x,y]=ring[i];
     const point=seam.copy(P).addScaledVector(aX,x).addScaledVector(aY,y);
     if(j>38){
      // Match the palm's first ring to the end of the exposed forearm.
      const centre=V().fromBufferAttribute(cuff,53).add(V().fromBufferAttribute(cuff,79)).multiplyScalar(.5);
      const axisX=V().fromBufferAttribute(cuff,66).sub(centre).normalize().applyQuaternion(hand.quaternion);
      const axisY=V().fromBufferAttribute(cuff,53).sub(centre).normalize().applyQuaternion(hand.quaternion);
      const phase=Math.atan2(aY.dot(axisX),aY.dot(axisY))+s*i*2*pi/40;
      const index=((phase/(2*pi)%1)+1)%1*52,lo=Math.floor(index);
      const q=V().fromBufferAttribute(cuff,lo+53).lerp(V().fromBufferAttribute(cuff,lo+54),index-lo);
      point.lerp(q.applyQuaternion(hand.quaternion).add(pos),smooth(j,38,44));
     }
     clothPos.setXYZ(j*41+i,point.x,point.y,point.z);
    }
   }
   clothPos.needsUpdate=true;sleeve.geometry.computeVertexNormals();
  }
  return {hand,place,s,solve};
 }
 let offerWeight=0,reachWeight=0;
 const arms=[makeArm(-1),makeArm(1)];
 const palm=arms[1].hand,objects={};
 for(const [kind,w,h,x,z]of [['head',.077,.124,-.006,-.126],['body',.158,.196,-.013,-.168],['arms',.076,.156,-.031,-.15],['pair',.076,.156,.015,-.15]]){
  const map=window.CourtyardDetails.maps[kind==='arms'?'left':kind==='pair'?'right':kind];
  const m=new T.MeshStandardMaterial({map,color:'#fff4dd',alphaTest:.34,side:T.DoubleSide,roughness:.71});
  const o=mesh(palm,'in-hand-'+kind,new T.PlaneGeometry(w,h),m);
  // Tip the far edge up and keep the lower edge against the fingertips.
  // Flipping the horizontal axis compensates for the open palm's roll.
  o.position.set(x,-.016-.092*h,z+.009);o.rotation.set(-pi/2-.184,kind==='pair'?.052:-.029,0);
  window.CourtyardDetails.finishLeather?.(o);o.scale.x=-1;o.visible=false;objects[kind]=o;
 }
 const brass=new T.MeshStandardMaterial({color:'#aa763c',metalness:.46,roughness:.41});
 const key=new T.Group();key.name='in-hand-key';key.position.set(-.04,-.059,-.117);key.rotation.set(-.91,.62,.08);key.scale.setScalar(.81);
 mesh(key,'bow',new T.TorusGeometry(.019,.0046,9,30),brass).rotation.x=pi/2;
 for(const [w,d,x,z]of [[.009,.062,0,-.047],[.023,.009,.008,-.076],[.015,.007,.005,-.063]]){
  mesh(key,'bit',new T.BoxGeometry(w,.007,d),brass).position.set(x,0,z);
 }
 palm.add(key);objects.keyFound=key;key.visible=false;
 const rods=['body','left-arm','right-arm'].map(name=>backPuppet.getObjectByName('rod-'+name));
 const jointed=!!backPuppet.getObjectByName('right-elbow');
 const rodPoint=i=>i===0?backPuppet:backPuppet.getObjectByName((i===1?'left-':'right-')+(jointed?'elbow':'arm'));
 const shaftEnds=jointed?[V(0,.95,.035),V(0,-.305,.035),V(0,-.305,.035)]:[V(0,.7,.035),V(-.19,-.65,.035),V(.19,-.65,.035)];
 // Constant shaft lengths in puppet space. The grip may slide a little as
 // the puppet enters, but the exposed bamboo never extends or contracts.
 const lengths=[1.34,1.11,1.17],buffer=V(),delta=V(),anchor=V();
 // Object distances in wrist space. Circles, shafts and the alpha silhouettes
 // use the same local coordinates as the rendered objects, in metres.
 const distanceMaps=new WeakMap();
 function silhouette(o){
  const texture=(Array.isArray(o.material)?o.material[0]:o.material).map,img=texture.image;
  let data=distanceMaps.get(texture);
  if(data&&data.version===texture.version)return data;
  const {width:w,height:h}=o.geometry.parameters;
  const W=196,H=Math.round(W*h/w),step=w/W;
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
  const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,W,H);
  const pixels=ctx.getImageData(0,0,W,H)?.data;
  const field=new Float32Array(W*H);
  for(let i=0;i<field.length;i++)field[i]=pixels&&pixels[i*4+3]<87?1000:0;
  for(const d of [1,-1])for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const x=d===1?i:W-i-1,y=d===1?j:H-j-1,k=x+y*W;
   let f=field[k];
   if(i)f=Math.min(f,field[k-d]+1);
   if(j){
    f=Math.min(f,field[k-d*W]+1);
    if(i)f=Math.min(f,field[k-d*(W+1)]+1.414);
    if(i<W-1)f=Math.min(f,field[k-d*(W-1)]+1.414);
   }
   field[k]=f;
  }
  data={version:texture.version,field,W,H,step};distanceMaps.set(texture,data);return data;
 }
 const inv=new T.Matrix4(),p=V(),q=V();
 function leather(o){
  o.updateMatrix();const trans=o.matrix.clone().invert();
  const {field,W,H,step}=silhouette(o);
  return (v,n)=>{
   p.copy(v).applyMatrix4(trans);
   const x=Math.round(p.x/step+W*.5-.5),y=Math.round(-p.y/step+H*.5-.5);
   const a=clip(x,0,W-1),b=clip(y,0,H-1);
   const edge=(field[b*W+a]+Math.hypot(a-x,b-y))*step;
   if(n)n.set(0,0,1).applyQuaternion(o.quaternion);
   return edge<step*.6?p.z-.00065:Math.hypot(edge,Math.max(0,p.z))-.00045;
  };
 }
 function bronze(o){
  o.updateMatrix();const trans=o.matrix.clone().invert();
  const bits=o.children.slice(1);
  return (v,n)=>{
   p.copy(v).applyMatrix4(trans);
   const r=Math.hypot(p.x,p.z)||1e-9;
   let result=Math.hypot(r-.019,p.y)-.0046;
   if(n)n.set(p.x*(1-.019/r),p.y,p.z*(1-.019/r));
   for(const bit of bits){
    const {width,height,depth}=bit.geometry.parameters;
    q.subVectors(p,bit.position);
    const x=Math.abs(q.x)-width*.5,y=Math.abs(q.y)-height*.5,z=Math.abs(q.z)-depth*.5;
    const dist=Math.hypot(Math.max(x,0),Math.max(y,0),Math.max(z,0))+Math.min(0,Math.max(x,y,z));
    if(dist<result){
     result=dist;
     if(n)n.set(Math.sign(q.x)*Math.max(x,0),Math.sign(q.y)*Math.max(y,0),Math.sign(q.z)*Math.max(z,0));
    }
   }
   if(n)n.normalize().applyQuaternion(o.quaternion);
   return result*o.scale.x;
  };
 }
 function shaft(rod,hand){
  const transform=inv.copy(hand.matrixWorld).invert().multiply(rod.matrixWorld);
  const a=V(0,-.5,0).applyMatrix4(transform),axis=V(0,.5,0).applyMatrix4(transform).sub(a);
  const len=axis.lengthSq();
  return (v,n)=>{
   p.subVectors(v,a);
   const f=clip(p.dot(axis)/len,0,1);
   p.addScaledVector(axis,-f);
   if(n)n.copy(p).normalize();
   return p.length()-(.005-.001*f)*.27;
  };
 }
 function touchRods(){
  backPuppet.updateMatrixWorld(true);
  for(const arm of arms)arm.solve(rods.map(r=>shaft(r,arm.hand)),'rod');
 }
 function connect(){
  root.updateMatrixWorld(true);backPuppet.updateMatrixWorld(true);
  rods.forEach((rod,i)=>{
   // Screen left is local right to the operator standing behind the cloth.
   const arm=arms[i===2?0:1],target=rodPoint(i);
   const end=backPuppet.worldToLocal(target.localToWorld(buffer.copy(shaftEnds[i])));end.z=-.008;
   const handle=arm.hand.localToWorld(anchor.set(i===1?.016:i===0?-.01:0,-.025,-.086));
   backPuppet.worldToLocal(handle);
   delta.subVectors(end,handle).normalize();
   rod.position.copy(end).addScaledVector(delta,-lengths[i]*.5);
   rod.scale.y=lengths[i];
   rod.quaternion.setFromUnitVectors(up,delta);
  });
 }
 const old=camera.position.clone(),look=V(),pos=V();
 const view={bob:0,sway:0,wide:0};
 const state={arm:0,lag:0,phase:0,time:0,move:0,forward:0,strafe:0,dt:0,ground};
 let gesture='',age=10,showHands=0,inspect=false,atRest=false;
 let holding=false,turn=0,turnGoal=0,closeUp=0;
 function gestureStart(kind){
  gesture=kind;age=0;inspect=false;holding=false;turnGoal=0;
  for(const prop of Object.values(objects))prop.visible=false;
 }
 function takeOut(kind){
  if(!Object.hasOwn(objects,kind))return;
  gestureStart(kind);holding=true;age=.2;
 }
 function putAway(){
  if(!holding)return false;
  holding=false;age=Math.max(1.64,age);turnGoal=0;return true;
 }
 function toggle(){if(putAway())return;inspect=!inspect;if(inspect)gestureStartHands();}
 function gestureStartHands(){gesture='';age=10;for(const prop of Object.values(objects))prop.visible=false;}
 function clear(){gestureStartHands();inspect=holding=false;closeUp=turn=turnGoal=showHands=0;state.move=state.strafe=state.forward=0;}
 function floor(x,z){
  const laneY=streetFloor?.(x,z);if(laneY!==undefined)return laneY;
  const base=platform.height(x,z);
  return base|| (Math.abs(x)>7.08&&Math.abs(x)<12&&z>-6.87&&z<8.87?.04:.022);
 }
 function ground(x,z){
  const a=root.rotation.y;
  return floor(root.position.x+x*Math.cos(a)+z*Math.sin(a),root.position.z+z*Math.cos(a)-x*Math.sin(a))-root.position.y;
 }
 function tick(dt,live,playing,paused){
  const dx=camera.position.x-old.x,dz=camera.position.z-old.z;old.copy(camera.position);
  root.visible=live;
  if(!live)return;
  const yaw=camera.rotation.y,pitch=camera.rotation.x,sn=Math.sin(yaw),cs=Math.cos(yaw);
  root.position.set(old.x,floor(old.x,old.z),old.z);root.rotation.y=yaw;
  const dist=Math.hypot(dx,dz),travel=dist<.25&&!paused?dist:0;
  if(dist>=.25){state.move=state.forward=state.strafe=state.arm=state.lag=0;}
  const speed=dt>0?Math.min(1,travel/dt/1.62):0;
  if(travel>.00001){
   const ease=state.move<.02?1:1-Math.exp(-dt*16);
   state.forward=mix(state.forward,-(dx*sn+dz*cs)/travel,ease);
   state.strafe=mix(state.strafe,(dx*cs-dz*sn)/travel,ease);
   state.phase=(state.phase+travel*2*pi/(1.40*(1-.28*Math.abs(state.strafe))))%(2*pi);
  }
  state.move+=(speed-state.move)*(1-Math.exp(-dt*14));state.time+=dt;state.dt=dt;
  state.travel=travel;state.reset=dist>=.25;state.floor=floor;
  body.advance(state);
  const t=state.time;
  age=holding?Math.min(.8,age+dt):age+dt;
  showHands+=((inspect&&!playing?1:0)-showHands)*(1-Math.exp(-dt*9));
  turn+=(turnGoal-turn)*(1-Math.exp(-dt*10));
  closeUp+=((holding?1:0)-closeUp)*(1-Math.exp(-dt*9));
  const pickup=Object.hasOwn(objects,gesture);
  const reach=holding?0:smooth(age,0,.22)*(1-smooth(age,.25,.54));
  const offer=pickup?smooth(age,.2,.6)*(1-smooth(age,1.64,2.02)):0;
  offerWeight=smooth(offer,.08,.45);reachWeight=reach;
  const {move,phase,forward,strafe}=state;
  const weight=playing?0:move*(1-Math.max(showHands,offer,reach));
  view.wide=playing?0:10*smooth(-pitch,.65,1.45)*(1-Math.max(showHands,offer));
  view.sway=playing?0:state.sway*.31;
  view.bob=playing?0:.007*weight*(state.lift*2-1);
  const inspectPitch=clip(pitch,-1.34,.63);
  // The normal forward view contains no part of the player. Skip all mesh
  // updates here, including dynamic normals, until they enter the frustum.
  root.visible=playing||pitch<-.39||showHands>.0001||reach>0||offer>0;
  if(!root.visible){atRest=false;return;}
  if(atRest&&paused){if(playing)connect();return;}
  atRest=paused;
  state.neck=master&&!playing?smooth(-pitch,.59,1.32):0;
  body.pose(state);
  for(const [kind,o]of Object.entries(objects))o.visible=!playing&&offer>.43&&(kind===gesture||kind==='pair'&&gesture==='arms');
  for(const arm of arms){
   const s=arm.s,breath=.005*Math.sin(t*1.65+s*.21);
   // The shoulder leads the wrist. The return stroke passes outside the hip.
   const swing=-s*(.68*state.arm+.32*state.lag),trail=s*(state.arm-state.lag);
   const outside=.013*move+.017*Math.max(0,-swing);
   pos.set(s*(.211+outside+.004*Math.cos(t*1.86))+.76*state.sway+s*.035*move*Math.abs(strafe)-.017*strafe*move,
    .864+breath+state.rise+.049*swing*swing+.021*Math.max(0,swing)-.016*trail+.012*state.lift,
    .038-.23*state.lean-.203*swing+.01*s-.009*move+.174*s*state.twist-.038*s*state.sway);
   let rx=-1.38+.31*swing-.13*trail,ry=.08*s-.62*state.twist,rz=-s*(1.32-.19*swing+.084*trail);
   let curl=.34+.021*s+.023*Math.sin(t*2)-.078*s*state.lag+.048*state.lift,grip=0;
   const aim=(goal,a,b,c,q,w)=>{
    pos.lerp(goal,w);rx=mix(rx,a,w);ry=mix(ry,b,w);rz=mix(rz,c,w);curl=mix(curl,q,w);
   };
   if(!playing){
    if(s===1&&reach>0){
     const tilt=clip(pitch-.08,-1.18,-.28);
     look.set(.086,1.65+.565*Math.sin(tilt),-.565*Math.cos(tilt));
     aim(look,tilt+.18,.36,-.43,.21,reach);
    }
    const hold=showHands+(s===1?offer*(1-showHands):0);
    if(hold>.0005){
     const display=offer>.05;
     const tilt=clip(inspectPitch-(display?.24:.29)-.062*closeUp,-1.46,-.17);
     const distance=.42-.118*closeUp;
     look.set(s*(display?.106-.052*closeUp:.146),1.65+distance*Math.sin(tilt)+breath,-distance*Math.cos(tilt));
     if(!display){
      look.y+=s*.014+.01*Math.sin(1.43*t+s);look.z-=s*.019;
     }
     const roll=2.7+.18*Math.sin(1.17*t+s)+s*.1;
     const keyPinch=gesture==='keyFound',small=gesture==='head',paired=gesture==='arms';
     const angle=keyPinch?.59:small?1.055:paired?.98:.913;
     const rotation=keyPinch?2.34:small?3.24:paired?3.32:3.02;
     aim(look,tilt+(display?angle:1.04),s*(display?(paired?.15:.23):.31)+turn*.12,-s*(display?rotation+turn:roll),display?.155:.24+.061*Math.sin(1.94*t+s)+.05*s,hold);
    }
   }else{
    const shift=-backPuppet.position.x;
    const lift=backPuppet.getObjectByName('right-arm').rotation.z/.8;
    pos.set(s*.129+shift*.73,1.135+(s<0?.077*lift:.006)+breath,-.319-(s<0?.016*lift:0));
    rx=.145;ry=s*.207;rz=-s*pi/2;curl=0;grip=1;
   }
   arm.place(pos,rx,ry,rz,curl,grip);
  }
  if(playing){connect();touchRods();}
  else if(objects[gesture]?.visible){
   const shapes=gesture==='keyFound'?[bronze(key)]:gesture==='arms'?[leather(objects.arms),leather(objects.pair)]:[leather(objects[gesture])];
   arms[1].solve(shapes,gesture);
  }
 }
 return {view,tick,root,gestureStart,toggle,clear,takeOut,putAway,
  get holding(){return holding;},
  turnBy(step){if(holding)turnGoal=clip(turnGoal+step,-.62,.59);}
 };
};

;

// story.js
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

;

// sound.js
'use strict';
window.CourtAudio=()=>{
 const lines=[...(window.CourtDialogue||[]),...(window.AssistVoice||[]),...Object.values(window.CourtAside||{})],btn=document.getElementById('soundButton');
 let ctx,master,music,noise,muted=false,pending=-1,speaking,beat=0,next=0,leaves=0,walk=0,foot=0,hidden=false;
 try{muted=localStorage.getItem('court-quiet')==='1'}catch{}
// User levels stay independent of momentary dialogue ducking.
 const defaults={master:85,voice:100,stage:96,crowd:79,music:48,foley:70,air:57,drums:68};
 const presets={
  balanced:defaults,
  speech:{...defaults,crowd:68,music:26,foley:46,air:34,drums:48,stage:100},
  theatre:{...defaults,stage:100,crowd:95,music:33,drums:88,air:52,foley:61}
 };
 const configKey='court-mix-62',levels={...defaults},bus={},trim={},rooms={};
 let duck=true,sample=null,previewSink;
 try{
  const cfg=JSON.parse(localStorage.getItem(configKey));
  if(cfg){
   for(const k of Object.keys(levels))if(Number.isFinite(cfg[k]))levels[k]=Math.round(Math.min(100,Math.max(0,cfg[k])));
   duck=cfg.duck!==false
  }
 }catch{}
 function applyLevels(){
  if(!ctx)return;
  for(const k of Object.keys(levels)){
   const param=k==='master'?master.gain:trim[k].gain;
   const value=k==='master'&&muted?0:levels[k]/100;
   param.setTargetAtTime(value,ctx.currentTime,.018)
  }
 }
 function persist(){
  applyLevels();
  try{localStorage.setItem(configKey,JSON.stringify({...levels,duck}));localStorage.setItem('court-quiet',muted?'1':'0');return true}
  catch{return false}
 }
 function setMix(k,value){
  if(k==='duck')duck=!!value;
  else if(k==='reset'){Object.assign(levels,defaults);duck=true}
  else if(k==='preset'&&Object.hasOwn(presets,value)){const total=levels.master;Object.assign(levels,presets[value]);levels.master=total;duck=true}
  else if(Object.hasOwn(levels,k)&&Number.isFinite(value))levels[k]=Math.min(100,Math.max(0,Math.round(value)));
  else return false;
  return persist()
 }
 function buildChannels(){
  for(const k of Object.keys(levels)){
   if(k==='master')continue;
   bus[k]=ctx.createGain();trim[k]=ctx.createGain();trim[k].gain.value=levels[k]/100;
   bus[k].connect(trim[k]);trim[k].connect(master)
  }
 }
 const lastGain={};
 function balance(show,paused){
  let dialogue=false,neighbors=false;
  if(duck)for(const track of activeVoices){
   if(!track.src||(frozen&&!track.preview)||levels[track.channel]===0)continue;
   if(track.channel==='crowd')neighbors=true;else dialogue=true
  }
  const talk=dialogue||neighbors;
  function move(param,k,value){
   if(lastGain[k]===value)return;
   const attack=lastGain[k]===undefined||value<lastGain[k];
   param.setTargetAtTime(value,ctx.currentTime,attack?.045:.35);
   lastGain[k]=value
  }
  move(music.gain,'music',previewSink||sample&&!sample.done?0:talk?.23:show?.34:paused?.38:.88);
  move(bus.drums.gain,'drums',dialogue?.47:neighbors?.68:1);
  move(bus.foley.gain,'foley',dialogue?.55:1);
  move(bus.air.gain,'air',talk?.52:1);
  move(bus.crowd.gain,'crowd',dialogue?.53:1)
 }
 function toggleSound(force){
  muted=typeof force==='boolean'?force:!!(ctx&&ctx.state==='running'&&!muted);
  if(muted){hush();quiet();stopPreview()}else unlock();
  const ok=persist();label();return ok
 }
 function stopPreview(){
  dispose(sample);sample=null;
  if(previewSink){previewSink.disconnect();previewSink=null}
  clearTimeout(stopPreview.timer)
 }
 function preview(k){
  stopPreview();
  if(muted)return false;
  unlock();if(!ctx)return false;
  const channel=k==='master'?'voice':k;
  if(['voice','stage','crowd'].includes(channel)){
   const clip=channel==='voice'?lines[1]:window.Neighbors57?.[channel==='stage'?13:1];
   sample=playLine(clip,0,channel==='crowd'?.78:1.06,true,channel,true);
   return !!sample
  }
  const now=ctx.currentTime;
  previewSink=ctx.createGain();previewSink.connect(bus[channel]);
  stopPreview.timer=setTimeout(stopPreview,2850);
  if(channel==='drums'){hit(0,previewSink);hit(2,previewSink,.32);hit(1,previewSink,.55)}
  if(channel==='music')for(const [i,hz] of [196,293.66,392,329.63,293.66].entries()){
   for(const f of [1,2,3.006])tone(hz*f,.092/f,1.4,now+i*.33,previewSink)
  }
  if(channel==='foley')prop('westDoor',true,previewSink);
  if(channel==='air')for(let i=0;i<8;i++)rustle(now+i*.14,2400+i*240,.067,1.28,-.56+i*.16,.18,previewSink);
  return true
 }
 const mixer={set:setMix,preview,stop:stopPreview,toggle:()=>toggleSound(!muted),
  matches:k=>duck&&Object.hasOwn(presets,k)&&Object.keys(levels).every(id=>id==='master'||levels[id]===presets[k][id]),
  example:k=>({master:'师傅',voice:'师傅',stage:'白素贞',crowd:'前排街坊',music:'弦乐',drums:'鼓、板、锣',foley:'开木门',air:'风过树梢'})[k],
  get state(){return {...levels,duck,muted}}};

 function label(){btn.textContent=muted?'开启声音':ctx?.state==='running'?'声音 开':'点击启声';btn.setAttribute('aria-pressed',!muted+'')}
 function unlock(){
  if(muted||document.hidden)return;
  if(!ctx){
   const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   ctx=new AC();master=ctx.createGain();master.gain.value=levels.master/100;buildChannels();
   const peak=ctx.createDynamicsCompressor();master.connect(peak);peak.connect(ctx.destination);
   music=ctx.createGain();music.gain.value=.46;music.connect(bus.music);
   noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
   const samples=noise.getChannelData(0);
   for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
   ctx.onstatechange=label;
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  if(pending>=0){const id=pending;pending=-1;say(id)}
  label()
 }
// Embedded clips work over file:// too. Keep encoded data until first use.
 const cache=new Map(), crowd=new Set(), activeVoices=new Set();
 let frozen=false;
 async function decode(line){
  if(!cache.has(line)){
   const task=Promise.resolve(line.audio||window.CourtBoot.clip(line)).then(encoded=>{
    const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
    return ctx.decodeAudioData(bytes.buffer)
   }).catch(err=>{
    cache.delete(line);console.warn('语音解码失败',line.text,err);return null
   });
   cache.set(line,task);
  }
  return cache.get(line)
 }
 function dispose(track){
  if(!track||track.done)return;
  track.done=true;activeVoices.delete(track);crowd.delete(track);
  if(track.src){
   const at=ctx.currentTime;
   track.gain.gain.setTargetAtTime(0,at,.007);
   track.src.stop(at+.035);track.src=null
  }
 }
 function startVoice(track){
  if(track.done||(frozen&&!track.preview)||!track.buffer||track.src)return;
  const src=ctx.createBufferSource(),g=ctx.createGain(),lr=ctx.createStereoPanner();
  src.buffer=track.buffer;lr.pan.value=track.pan;
  const at=ctx.currentTime;
  g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(track.vol,at+.012);
  src.connect(g);g.connect(lr);lr.connect(bus[track.channel]);
  if(track.room)lr.connect(track.room);
  src.onended=()=>{if(track.src===src){track.src=null;dispose(track)}};
  track.src=src;track.gain=g;track.start=at;
  const stop=Math.min(track.line.cueOut??src.buffer.duration,src.buffer.duration);
  const remaining=Math.max(0,stop-track.offset);
  track.endAt=at+remaining;
  src.start(at,Math.min(track.offset,stop),remaining);
 }
 function pauseVoices(state){
  frozen=state;
  for(const track of activeVoices){
   if(state&&track.src){
    track.offset=track.clock();const src=track.src;track.src=null;src.stop()
   }else if(!state)startVoice(track)
  }
 }
 function playLine(line,pan,vol,space,channel="voice",preview=false){
  if(!ctx||muted||!line)return;
  if(space&&!rooms[channel]){
   // A few early reflections from the walls of the courtyard.
   const room=rooms[channel]=ctx.createBiquadFilter();room.type='lowpass';room.frequency.value=4100;
   for(const [s,v,p] of [[.027,.074,-.48],[.046,.052,.54],[.079,.026,.04]]){
    const d=ctx.createDelay(.12),g=ctx.createGain(),lr=ctx.createStereoPanner();
    d.delayTime.value=s;g.gain.value=v;lr.pan.value=p;
    room.connect(d);d.connect(g);g.connect(lr);lr.connect(bus[channel])
   }
  }
  const track={line,pan,vol,channel,preview,room:space?rooms[channel]:null,start:0,offset:line.cueIn||0,src:null,done:false};
  track.replyDue=()=>!muted&&!frozen&&ctx.currentTime>=track.endAt+(line.rest??0);
  track.clock=()=>track.done?Infinity:track.offset+(track.src?Math.max(0,ctx.currentTime-track.start):0);
  const requested=performance.now();activeVoices.add(track);
  decode(line).then(buffer=>{
   if(track.done)return;
   if(!buffer||(!track.preview&&!frozen&&performance.now()-requested>(track.channel==="voice"?3400:1100))){track.failed=true;dispose(track);return}
   track.buffer=buffer;startVoice(track)
  });
  return track
 }
 function hush(){if(speaking)speaking.cancelled=true;dispose(speaking);speaking=null;pending=-1}
 function say(id){
  if(muted||!lines[id])return;
  if(!ctx){pending=id;return}
  hush();
  const line=lines[id],elder=line.role==='师傅';
  speaking=playLine(line,elder?-.065:0,elder?1.08:1.02,elder||id===0);
  if(id>=0&&id<6)decode(lines[id+1]);
  return speaking
 }
 function aside(key){
  const line=window.CourtAside?.[key];
  if(!line)return 0;
  say(lines.indexOf(line));return line.duration
 }
 function voice(text){
  const clean=s=>s.replace(/[^\u4e00-\u9fff]/g,'');
  const i=lines.findIndex(d=>clean(text).endsWith(clean(d.text)));if(i>=0){say(i);return lines[i].duration}return 0
 }
 function quiet(){for(const v of crowd)dispose(v)}
 function neighbor(i,pan=0,rate=1,vol=.63){
  const v=playLine(window.Neighbors57?.[i],pan,vol,true,(i>=9&&i<=11)||i>=13?'stage':'crowd');
  if(!v)return;
  crowd.add(v);return v.clock
 }
 // Each scene owns its cue cursor. Rewinding a missed input mustn't repeat a shout.
 function stageVoice(){
  const cues=[[3,13,-.23],[8.7,14,-.36],[22,15,-.15],[34,16,-.26]];
  let mark=-1;
  return t=>{
   for(const [at,id,pan] of cues)if(mark<at&&t>=at&&t-at<.4)neighbor(id,pan,1,1.12);
   mark=Math.max(mark,t)
  }
 }

 function tone(hz,level,duration,t,bus,type='sine',end=hz){
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+duration*.53);
  g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(level,t+.006);
  g.gain.exponentialRampToValueAtTime(.00001,t+duration);
  o.connect(g);g.connect(bus);o.start(t);o.stop(t+duration+.01)
 }
 function rustle(t,hz,v,len,pan=0,attack=.015,out=bus.air){
  const n=ctx.createBufferSource(),e=ctx.createGain(),bp=ctx.createBiquadFilter(),lr=ctx.createStereoPanner();
  n.buffer=noise;bp.type='bandpass';bp.frequency.setValueAtTime(hz,t);bp.frequency.exponentialRampToValueAtTime(hz*.56,t+len);
  bp.Q.value=.89;lr.pan.value=pan;
  e.gain.setValueAtTime(.00001,t);e.gain.linearRampToValueAtTime(v,t+attack);e.gain.exponentialRampToValueAtTime(.00001,t+len);
  n.connect(bp);bp.connect(e);e.connect(lr);lr.connect(out);n.start(t,Math.random()*.35,len)
 }
function prop(name,opening=true,out=bus.foley){
  if(!ctx||muted||!out)return;
  const t=ctx.currentTime;
  function knock(delay,hz,power){
   const at=t+delay;
   tone(hz,power,.14,at,out,'sine',hz*.61);
   tone(hz*2.66,power*.29,.083,at,out,'sine',hz*1.91);
   rustle(at,1470,power*.66,.093,0,.003,out)
  }
  if(['westDoor','eastDoor','gateClosed'].includes(name)){
   const heavy=name==='gateClosed',base=(heavy?108:151)*(1+Math.random()*.043);
   if(opening)knock(0,base*1.34,.12);
   for(let n=0;n<5;n++){
    const h=base*(1.8+.18*sinStep(n));
    tone(h,.033,.16,t+.07+n*.072,out,'triangle',h*(opening?1.06:.91))
   }
   rustle(t+.04,630,.069,.56,.08,.12,out);
   if(!opening){knock(.5,base,.25);knock(.56,base*1.37,.085)}
  }else if(name==='drawerOpen'){
   rustle(t,435,.17,.31,-.14,.04,out);rustle(t+.07,1350,.078,.25,.03,.06,out);
   knock(.27,opening?218:144,.17)
  }else if(['keyFound','drawerUnlocked','tinOpen'].includes(name)){
   const h=name==='tinOpen'?477:961;
   for(const [i,f] of [1,1.58,2.87,3.7].entries())tone(f*h,.055/(i+1),.36,t+.081*(i%2),out);
   knock(.12,316,.09)
  }else if(name==='clothLifted'){
   rustle(t,970,.1,.54,.03,.11,out);rustle(t+.18,1980,.052,.54,-.09,.14,out)
  }else{
   rustle(t,2770,.114,.29,-.12,.033,out);rustle(t+.085,1410,.083,.35,.18,.08,out)
  }
  function sinStep(n){return Math.sin(.8*n+(opening?0:1.76))}
 }

 function hit(i,out=bus.drums,delay=0){
  if(!ctx||muted)return;
  const t=ctx.currentTime+delay;
  if(i===0){tone(138,.26,.49,t,out,'sine',76);tone(209,.12,.28,t,out,'sine',143);rustle(t,800,.11,.1,0,.008,out)}
  if(i===1){[302,461,691,935,1280,1933].forEach((f,j)=>tone(f,.115/(1+j*.44),2.1-j*.16,t,out,'sine',f*(1.018+j*.002)));rustle(t,2700,.084,.15,0,.009,out)}
  if(i===2){tone(721,.15,.11,t,out,'triangle');tone(1210,.067,.09,t+.015,out);rustle(t,1450,.11,.085,0,.006,out)}
  if(i===3)prop('paper')
 }
 // Original plucked-string phrases. Schedule against the audio clock, not frame rate.
 const tune=[0,7,12,null,14,12,7,null,9,7,4,2,0,null,-5,null,2,4,7,9,12,null,9,7,4,null,2,4,0,null,null,null,
  7,9,12,16,14,null,12,9,7,null,4,7,2,null,0,null,4,7,9,12,9,7,4,null,2,0,-3,-5,0,null,null,null];
 function tick(dist,x,z,show,paused){
  if(!ctx||muted||ctx.state!=='running'||hidden)return;
  const t=ctx.currentTime,inside=Math.abs(x)>7&&Math.abs(x)<12&&z<9&&z> -7,wood=z< -6.85&&Math.abs(x)<7||inside;
  balance(show,paused);
  if(next<t-.15)next=t+.02;
  while(next<t+.24){
   const note=tune[beat%tune.length];
   if(note!==null){
    const freq=196*Math.pow(2,note/12);
    [1,2,3.006,4.01].forEach((v,j)=>tone(freq*v,.115/(1+j*2),[2.45,1.31,.79,.32][j],next,music,'sine',freq*v*.998));
    tone(freq,.019,1.9,next+.19,music)
   }
   if(beat%8===0)tone([98,73.42,82.41,98][(beat/8)%4],.108,4.4,next,music,'triangle');
   next+=beat++%2?.397:.463
  }
  if(paused||show){walk=0;return}
  if(t>leaves){
   leaves=t+2.5+Math.random()*3;
   const side=Math.random()*1.4-.7;
   for(let i=0;i<6;i++)rustle(t+i*.17,2600+Math.random()*2500,(inside?.008:.032)*(.55+Math.random()),1.35,side+i*.05,.26);
   rustle(t,540,.038,1.58,-side,.45)
  }
  if(dist>0&&dist<.25)walk+=dist;
  if(walk>.59){
   walk-=.59;const lr=++foot%2?.17:-.17,effort=.79+.21*Math.random();
   tone((wood?158:105)+Math.random()*13,.138*effort,wood?.24:.13,t,bus.foley,'sine',wood?89:59);
   rustle(t,wood?405:770,.19*effort,.15,lr,.013,bus.foley);rustle(t+.068,1400,.052,.15,lr,.012,bus.foley);
   if(!wood&&Math.random()<(Math.abs(x+3)<4?.8:.31))for(let i=0;i<4;i++)rustle(t+i*.044,3100+i*530,.067,.14,lr,.015,bus.foley)
  }
 }
 function enable(){if(!ctx||ctx.state!=='running')unlock()}
 for(const key of ['pointerdown','keydown'])window.addEventListener(key,e=>{if(e.target!==btn)enable()},true);
 btn.onclick=()=>{toggleSound();btn.blur()};
 document.addEventListener('visibilitychange',()=>{hidden=document.hidden;if(ctx){if(hidden)ctx.suspend();else unlock()}});
 function ambient(kind,pan=0,v=1){
  if(!ctx||muted||ctx.state!=='running')return;
  const t=ctx.currentTime;
  if(kind==='step'){rustle(t,580,.066*v,.16,pan,.012,bus.foley);rustle(t+.043,1940,.024*v,.13,pan,.012,bus.foley)}
  if(kind==='clap'){
   const f=870+Math.random()*880;
   rustle(t,f,.24*v,.125,pan,.001,bus.crowd);rustle(t+.009,f*2.3,.115*v,.098,pan,.002,bus.crowd);
   rustle(t+.036,695,.036*v,.38,pan*.7,.006,bus.crowd)
  }
  if(kind==='water'){rustle(t,310,.35*v,1.85,pan,.4);rustle(t,2800,.071*v,1.55,-pan,.5)}
  if(kind==='storm'){rustle(t,86,.77,2.36,0,.06);tone(71,.25,2.2,t,bus.air,'sine',29)}
 }
 label();return {talking:()=>!!(speaking&&!speaking.done),mixer,prop,pauseVoices,stageVoice,say,aside,voice,hit,tick,hush,lines,quiet,neighbor,ambient};
};

;

// mix.js
'use strict';
window.CourtMix=function({audio,openPanel,back,fromPause}){
 const controls=[
  ['master','总音量'],['voice','师徒与独白'],['stage','戏中念白'],['crowd','街坊与掌声'],
  ['music','背景弦乐'],['drums','锣鼓与节拍'],['foley','脚步与器物'],['air','风声与水声']
 ];
 const m=audio.mixer,$=s=>document.getElementById(s);
 const rows=controls.map(([key,label])=>`<div class="mixRow">
  <label for="level-${key}">${label}</label>
  <input id="level-${key}" type="range" min="0" max="100" step="1">
  <output for="level-${key}" id="value-${key}"></output>
  <button type="button" aria-label="试听${label}" data-sample="${key}"><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2 L14 8 L4 14Z" fill="currentColor"/></svg>试听</button>
 </div>`).join('');
 openPanel(`<article id="mix62">
  <div class="mixHead"><h2>声音设置</h2><button id="mixBack">${fromPause?'返回暂停菜单':'回到院中'}　×</button></div>
  <div class="mixStyles" role="group" aria-label="声音预设"><button data-style="balanced">均衡</button><button data-style="speech">听清对白</button><button data-style="theatre">戏台现场</button><button id="mixMute"></button></div>
  ${rows}
  <div class="mixEnd"><label><input id="priority62" type="checkbox">说话时压低伴奏和环境声</label><button id="mixReset">恢复默认</button></div>
  <div id="mixNote" role="status"></div>
 </article>`);
 $('overlay').className='overlay sound62';
 const root=$('mix62'),note=$('mixNote');
 const styles=root.querySelectorAll('[data-style]');
 let saveOK=true;
 function info(message){
  const state=m.state;
  note.textContent=message||(state.muted?'全局已静音，打开声音后可试听。':!state.master?'总音量为零，调高后可试听。':saveOK?'音量随调随听，设置自动保存在本机。':'浏览器未允许保存，设置仅本次有效。')
 }
 function draw(){
  const state=m.state;
  for(const [k] of controls){
   $('level-'+k).value=state[k];$('value-'+k).value=state[k]+'%';
   $('level-'+k).style.setProperty('--fill',state[k]+'%')
  }
  $('mixMute').textContent=state.muted?'打开声音':'全部静音';
  $('mixMute').setAttribute('aria-pressed',String(state.muted));
  $('priority62').checked=state.duck;
  for(const b of styles)b.setAttribute('aria-pressed',String(m.matches(b.dataset.style)));
  info()
 }
 function change(k,v){saveOK=m.set(k,v);draw()}
 for(const [key,label] of controls){
  $('level-'+key).oninput=e=>change(key,e.target.valueAsNumber);
  root.querySelector('[data-sample="'+key+'"]').onclick=()=>{
   const st=m.state;
   if(st.muted||!st.master)return info();
   if(st[key]===0||key==='master'&&!st.voice)return info((key==='master'?'师徒与独白':label)+'音量为零。');
   if(m.preview(key))info('试听　·　'+label+'　　'+m.example(key));
   else info('当前浏览器无法播放这段示例。')
  }
 }
 for(const b of styles)b.onclick=()=>change('preset',b.dataset.style);
 $('priority62').onchange=e=>change('duck',e.target.checked);
 $('mixReset').onclick=()=>{m.stop();change('reset',true)};
 $('mixMute').onclick=()=>{saveOK=m.toggle();draw()};
 $('mixBack').onclick=()=>{m.stop();back()};
 root.onkeydown=e=>{
  if(e.key!=='Tab')return;
  const first=$('mixBack'),last=$('mixReset');
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 };
 $('panel').scrollTop=0;draw();$('mixBack').focus({preventScroll:true})
};

;

// craft.js
'use strict';
// Millimetre-scale props on a single, obliquely viewed work surface.
window.CourtCraft=function({id,p,title,storyText,inspect,audio,done}){
 const T=THREE,$=s=>document.getElementById(s),N=p.solution.length;
 const help={
  thread:'从线轴拉出蜡线，穿过空铜眼。也可点选线轴和铜眼。',
  cloud:'拿起印章，在空白印位落印。拖动或依次点选。',
  shaft:'拖转指针，放手定位。按下镜心记位。',
  tide:'敲击乐器或按 1、2、3，在四拍内奏出一小节。',
  waveRig:'拿起散件，放到案心。拖动或依次点选。',
  light:'按住杆柄推至上端，试演一个身段。'
 };
 const names=id==='waveRig'?['蜡线','水纹片','细竹杆','云头片']:p.choices;
 inspect('<article class="desk54"><h2>'+title+'</h2><p class="memory">'+storyText+'</p><canvas id="craft54" aria-label="'+title+'" tabindex="0"></canvas><p>'+help[id]+'　·　P 读诗</p><output id="echo" aria-live="polite"></output><div class="actions"><button id="undoPick">退一手</button><button id="clearPick">复位</button><button id="tryPick">验合</button></div></article>');
 $('overlay').classList.add('craft54');
 const canvas=$('craft54'),scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,2.5,-2.5,.01,50);
 camera.position.set(0,-6.6,14);camera.lookAt(0,0,0);camera.updateMatrixWorld();
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
 renderer.setSize(1440,720,false);renderer.outputColorSpace=T.SRGBColorSpace;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 scene.add(new T.HemisphereLight(0xfff0db,0xb49e8f,1.63));
 const sun=new T.DirectionalLight(0xffecc7,2.05);sun.position.set(-4,3,10);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-5,right:5,top:4,bottom:-4});sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0002;sun.shadow.normalBias=.014;scene.add(sun);
 canvas.dataset.task=id;
 const root=new T.Group();scene.add(root);
 const bronze='#c68039',gold='#f6cb77',jade='#186060',red='#a72f20',dark='#391f18',paper='#efd39a';
 const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,0,1),0),v=new T.Vector3(),mouse=new T.Vector2();
 let mats=new Map(),seq=[],slots=[],selected=-1,down=null,angle=-Math.PI/4,dial,beat=0,tempo=630,badTime=false,anim=0,disposed=false,complete=false;
 let items=[],holes=[],marks=[],tickMarks=[],pulses=[],gauge,handStart=0;
 function tex(draw,w=512,h=512){
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;return m
 }
 const wood=tex((g,w,h)=>{
  g.fillStyle='#713f29';g.fillRect(0,0,w,h);
  for(let i=0;i<620;i++){const y=i/620*h;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(170,y+12*Math.sin(i*.04),300,y-9*Math.sin(i*.07),w,y+3);g.strokeStyle=i%2?'#290d0547':'#efaf6021';g.lineWidth=i%11?1:2;g.stroke()}
 });
 function mesh(geo,c,x,y,z,parent=root){
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({...(typeof c==='string'?{color:c}:{map:c}),roughness:c===bronze||c===gold?.29:.68,metalness:c===bronze||c===gold?.52:.035}));
  const o=new T.Mesh(geo,mats.get(c));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o
 }
 const block=(x,y,z,w,h,d,c,a)=>mesh(new T.BoxGeometry(w,h,d),c,x,y,z,a);
 function disk(x,y,z,r,h,c,a,r2=r){const o=mesh(new T.CylinderGeometry(r,r2,h,56),c,x,y,z,a);o.rotation.x=Math.PI/2;return o}
 const ring=(x,y,z,r,s,c,a)=>mesh(new T.TorusGeometry(r,s,9,60),c,x,y,z,a);
 function group(x,y,z,parent=root){const o=new T.Group();o.position.set(x,y,z);parent.add(o);return o}
 function mark(x,y,z,text,w=.55,c=paper,a=root,seal=false){
  const texture=tex(g=>{
   g.fillStyle=c;g.font='bold 138px KaiTi,serif';g.textAlign='center';g.textBaseline='middle';
   g.fillText(text,100,111);if(seal){g.lineWidth=11;g.strokeRect(12,12,176,176)}
  },200,200);
  const m=new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false});
  const o=new T.Mesh(new T.PlaneGeometry(w,w),m);o.position.set(x,y,z);a.add(o);return o
 }
 function tube(points,r,c,a=root){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),32,r,8,false),c,0,0,0,a)}
 function hit(o,kind,i){o.userData.craft={kind,i};return o}
 function free(obj){
  obj.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material&&!mats.has(o.material.map)&&o.material.isMeshBasicMaterial){o.material.map?.dispose();o.material.dispose()}});
  obj.removeFromParent()
 }
 function border(){
  block(0,0,-.18,9.2,4.78,.28,wood);block(0,0,-.35,9.07,4.65,.1,dark);
  for(const s of [-1,1]){
   block(0,2.32*s,.01,9.22,.17,.16,dark);block(0,2.19*s,0,8.94,.021,.09,gold);
   block(s*4.52,0,.01,.17,4.58,.16,dark);block(s*4.38,0,0,.023,4.38,.09,gold);
   for(const t of [-1,1]){block(s*4.32,t*2.1,.071,.52,.22,.06,bronze);disk(s*4.32,t*2.1,.12,.054,.045,dark)}
  }
 }
 border();
 function target(x,y,i){
  const a=hit(group(x,y,0),'slot',i);holes.push(a);
  if(id==='thread'){
   disk(0,0,.085,.355,.17,bronze,a);ring(0,0,.18,.29,.03,gold,a);disk(0,0,.178,.212,.049,dark,a);ring(0,0,.19,.21,.026,bronze,a)
  }else{
   block(0,0,.14,1.29,1.36,.018,'#d0ac75',a);block(0,0,.153,1.21,1.28,.012,'#f7dfad',a)
  }
 }
 const hue=['#287369','#f4e3bb','#bb2417','#e2a232'];
 function spool(a,i){
  disk(0,0,.42,.45,.61,hue[i],a);
  for(let j=0;j<15;j++)ring(0,0,.15+j*.039,.449,.021,hue[i],a).rotation.x=.042*Math.sin(j);
  for(const z of [.085,.782]){disk(0,0,z,.535,.092,wood,a);ring(0,0,z+.039,.5,.023,bronze,a)}
  disk(0,0,.844,.41,.054,hue[i],a);disk(0,0,.879,.098,.042,dark,a);ring(0,0,.901,.108,.024,gold,a);

 }
 function piece(a,i){
  if(i===0){for(let j=0;j<5;j++)ring(0,0,.1+j*.049,.35+j*.012,.03,red,a);tube([[.3,.1,.12],[.6,-.13,.15],[.7,.03,.11]],.032,red,a)}
  if(i===2){block(0,0,.1,1.68,.14,.15,'#d3994f',a);for(let j=-2;j<=2;j++)block(j*.36,0,.1,.038,.16,.17,'#98662b',a)}
  if(i===1||i===3){
   const s=new T.Shape();s.moveTo(-.83,-.27);s.lineTo(-.83,0);
   for(let j=0;j<3;j++){let u=-.83+j*.55;s.bezierCurveTo(u+.33,.04,u+.17,i===1?.55:.72,u+.55,0)}
   s.lineTo(.82,-.27);s.closePath();
   mesh(new T.ExtrudeGeometry(s,{depth:.055,bevelThickness:.016,bevelSize:.012,bevelSegments:2}),i===1?jade:bronze,0,0,.08,a);
   for(let j=-1;j<=1;j++)tube([[j*.55-.21,-.15,.16],[j*.55+.08,.1,.16],[j*.55+.22,-.09,.16]],.018,gold,a)
  }
 }
 let lightFigure;
 if(id==='thread'||id==='cloud'||id==='waveRig'){
  for(let i=0;i<4;i++){
   const x=(i-1.5)*2.01,a=hit(group(x,1.02,0),'item',i);items.push(a);
   if(id==='thread'){spool(a,i);mark(x,.09,.04,names[i],.43)}
   if(id==='cloud'){
    block(0,0,.19,.94,.94,.38,i%2?'#805346':'#365653',a);
    block(0,0,.405,.97,.97,.07,bronze,a);block(0,0,.47,.91,.91,.07,red,a);
    mark(0,0,.512,names[i],.79,paper,a,true)
   }
   if(id==='waveRig'){
    const pickZone=new T.Mesh(new T.BoxGeometry(1.79,1.11,.51),new T.MeshBasicMaterial({visible:false}));pickZone.position.z=.22;a.add(pickZone);
    piece(a,i);mark(x,-.02,.033,names[i][0],.43)}
  }
  if(id==='cloud'){
   block(0,-1.07,.016,7.59,1.79,.095,'#223039');block(0,-1.04,.09,7.41,1.68,.055,paper);
   for(let j=0;j<5;j++)block(-3.51,-1.72+j*.34,.122,.14,.049,.019,dark);
   for(let i=0;i<3;i++)target(-2.15+i*2.15,-1.03,i);
  }else if(id==='thread'){for(let i=0;i<3;i++)target((i-1)*2.46,-1.29,i)}
  else{
   const a=hit(group(0,-1.16,0),'slot',0);holes.push(a);
   block(0,0,.025,6.56,1.64,.07,'#513527',a);
   block(0,0,.067,6.4,1.48,.04,'#976443',a)
  }
 }
 if(id==='shaft'){
  disk(0,0,.09,2.12,.18,bronze);disk(0,0,.213,1.97,.105,'#365952');ring(0,0,.31,1.94,.047,gold);
  for(let i=0;i<48;i++){
   const f=i*Math.PI/24;block(Math.cos(f)*1.79,Math.sin(f)*1.79,.29,i%3?.095:.21,.025,.045,gold).rotation.z=f;
   if(i%12===0)mark(Math.cos(f)*1.42,Math.sin(f)*1.42,.33,names[(4-i/12)%4],.57,gold)
  }
  for(let j=0;j<4;j++)ring(0,0,.308,.5+j*.18,.014,bronze);
  dial=hit(group(0,0,.416),'dial',0);
  block(.24,0,0,2.04,.12,.12,gold,dial);
  const o=mesh(new T.ConeGeometry(.26,.58,4),red,1.29,0,0,dial);o.rotation.z=-Math.PI/2;
  hit(disk(0,0,.61,.39,.24,bronze),'hub',0);hit(disk(0,0,.75,.28,.06,red),'hub',0);mark(0,0,.8,'定',.42);
  for(let j=0;j<3;j++){disk(3.15,.93-j*.93,.04,.365,.096,dark);ring(3.15,.93-j*.93,.1,.34,.026,gold)}
 }
 if(id==='tide'){
  const x0=[-2.85,0,2.85];
  for(let i=0;i<3;i++){
   const a=hit(group(x0[i],.19,0),'item',i);items.push(a);
   if(i===0){
    disk(0,0,.4,1.14,.75,red,a);disk(0,0,.805,1.08,.09,paper,a);ring(0,0,.84,1.05,.048,dark,a);
    for(let j=0;j<22;j++)disk(.965*Math.cos(j*.286),.965*Math.sin(j*.286),.866,.048,.06,bronze,a)
   }else if(i===1){
    disk(0,0,.16,1.12,.28,bronze,a,1.23);
    for(let j=0;j<9;j++)ring(0,0,.307,.51+j*.074,.012,gold,a);
    disk(0,0,.39,.37,.21,gold,a,.49);disk(0,0,.52,.29,.08,bronze,a)
   }else{
    for(let j=0;j<3;j++){
     const o=group((j-1)*.44,0,.16+j*.09,a);o.rotation.z=(1-j)*.23;
     block(0,0,0,.37,1.91,.21,wood,o);for(let k of [-1,1])block(0,.69*k,.105,.384,.12,.04,bronze,o)
    }tube([[-.32,.71,.3],[0,.61,.45],[.32,.69,.47]],.06,red,a)
   }
   mark(x0[i],-1.34,.08,(i+1)+' '+names[i],.62)
  }
  for(let i=0;i<4;i++)tickMarks.push(disk((i-1.5)*.66,1.91,.06,.088,.12,gold));
  gauge=block(0,1.7,.046,.07,.14,.055,paper);gauge.visible=false
 }
 if(id==='light'){
  block(0,.81,.016,6.9,2.31,.09,paper);
  for(const x of [-3.45,3.45])block(x,.8,.135,.13,2.48,.22,dark);
  lightFigure=group(-.63,.83,.143);lightFigure.visible=false;
  const img=new Image(),map=new T.Texture(img);map.colorSpace=T.SRGBColorSpace;
  img.onload=()=>{if(!disposed){map.needsUpdate=true;render()}};
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(window.Jinshan.screenCutout().replace('<svg ','<svg width="620" height="752" '));
  const o=new T.Mesh(new T.PlaneGeometry(1.71,2.08),new T.MeshBasicMaterial({map,transparent:true}));lightFigure.add(o);
  for(let i=0;i<3;i++){
   const x=(i-1)*2.41;
   block(x,-1.29,.02,.13,1.37,.08,dark);block(x,-1.29,.073,.036,1.3,.04,gold);
   const a=hit(group(x,-1.87,.23),'item',i);items.push(a);disk(0,0,0,.24,.23,bronze,a);ring(0,0,.134,.19,.033,gold,a);
   mark(x-.64,-1.18,.115,names[i][0],.48);mark(x-.64,-1.7,.115,names[i][1],.48)
  }
 }
 function render(){if(!disposed)renderer.render(scene,camera)}
 function update(){
  marks.forEach(free);marks=[];
  const overlay=group(0,0,0);marks.push(overlay);
  if(dial)dial.rotation.z=angle;
  items.forEach((o,i)=>{
   o.position.z=i===selected?.19:0;
   if(id==='waveRig')o.visible=!seq.includes(i);
   if(id==='light')o.position.y=seq.includes(i)?-.68:-1.87;
  });
  if(lightFigure)lightFigure.visible=seq.includes(1);
  seq.forEach((i,j)=>{
   if(id==='thread'){
    const x=items[i].position.x,u=holes[slots[j]].position.x;
    tube([[x,1.01,.99],[x+.18,.49,.8],[(x+u)*.5,-.12,.42],[u,-1.29,.22]],.047,hue[i],overlay)
   }
   if(id==='cloud')mark(holes[slots[j]].position.x,-1.03,.18,names[i],1.16,red,overlay,true);
   if(id==='shaft')mark(3.15,.93-j*.93,.14,names[i],.47,gold,overlay);
   if(id==='waveRig'){
    const a=group(0,-1.13+(i===3?.32:i===1?-.21:0),.08+j*.12,overlay);
    a.scale.set(i===0?.75:i===3?1.9:2.99,.89,1);piece(a,i)
   }
   if(id==='light'&&i===0)for(let k=0;k<4;k++){const a=group((k-1.5)*1.63,-.001,.24,overlay);piece(a,1)}
   if(id==='light'&&i===2){tube([[.06,1.05,.21],[.88,1.31,.21],[1.33,.64,.21],[1.92,.83,.21]],.093,'#fffced',overlay)}
  });
  $('echo').textContent=seq.map(i=>names[i]).join('　·　')+(selected>=0?'　〔'+names[selected]+'〕':'');
  $('tryPick').disabled=seq.length!==N;$('undoPick').disabled=!seq.length;
  render()
 }
 function put(i,j=0){
  if(seq.length>=N||i<0||complete)return;
  if(['thread','cloud'].includes(id)&&slots.includes(j))return;
  if(['waveRig','light'].includes(id)&&seq.includes(i))return;
  if(id==='tide'){
   const t=performance.now();
   if(seq.length===0){beat=t;badTime=false}
   else if(Math.abs(t-beat-seq.length*tempo)>260)badTime=true;
   audio.hit(i);items[i].scale.setScalar(.89);pulses[i]=t;request()
  }else audio.hit(id==='thread'?3:2);
  seq.push(i);slots.push(j);selected=-1;update()
 }
 function animate(t){
  anim=0;if(disposed)return;
  let active=false;
  if(gauge&&canvas.isConnected){
   gauge.visible=!!seq.length&&seq.length<N;
   if(gauge.visible){
    const f=(t-beat)/tempo;
    gauge.position.x=(Math.min(3,f)-1.5)*.66;
    tickMarks.forEach((o,j)=>o.scale.setScalar(1+Math.max(0,1-Math.abs(f-j)*3)));
    if(f>seq.length+.43){badTime=true;$('echo').textContent='这一拍过去了。重新起拍。';seq=[];slots=[];gauge.visible=false;$('tryPick').disabled=true}
    active=true
   }
   pulses.forEach((p,i)=>{const v=Math.min(1,(t-p)/230);items[i].scale.setScalar(1-.11*(1-v)**2);if(v<1)active=true})
  }
  render();if(active)request()
 }
 function request(){if(!anim)anim=requestAnimationFrame(animate)}
 function point(e){
  const r=canvas.getBoundingClientRect();mouse.set(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height);
  ray.setFromCamera(mouse,camera);ray.ray.intersectPlane(plane,v);
  for(const h of ray.intersectObject(root,true)){
   let n=h.object;
   while(n&&!n.userData.craft)n=n.parent;
   if(n&&n.visible&&!marks.includes(n.parent))return n.userData.craft
  }
 }
 const direction=()=>((Math.round(-angle/(Math.PI/2))%4)+4)%4;
 function setAngle(){angle=Math.atan2(v.y+.22,v.x);dial.rotation.z=angle;render()}
 canvas.onpointerdown=e=>{
  if(complete)return;
  const h=point(e);canvas.setPointerCapture(e.pointerId);
  if(id==='shaft'){
   if(h?.kind==='hub'){put(direction());return}
   if(Math.hypot(v.x,v.y+.2)<2.4){down='turn';setAngle()}return
  }
  if(h?.kind==='slot'&&selected>=0){put(selected,h.i);return}
  if(h?.kind!=='item')return;
  if(id==='tide'){put(h.i);return}
  if(id==='light'&&seq.includes(h.i))return;
  down=h.i;selected=h.i;handStart=v.y;update()
 };
 canvas.onpointermove=e=>{
  if(down===null)return;
  point(e);
  if(down==='turn'){setAngle();return}
  if(id==='light'){items[down].position.y=Math.max(-1.87,Math.min(-.68,-1.87+v.y-handStart));render();return}
  update();
  const x=items[down].position.x;
  if(id==='thread')tube([[x,1.01,.98],[x,.46,.75],[v.x,v.y,.26]],.043,hue[down],marks[0]);
  else{
   const o=items[down].clone();o.position.set(v.x,v.y,.34);
   o.traverse(n=>{if(n.geometry)n.geometry=n.geometry.clone();if(n.material?.isMeshBasicMaterial){n.material=n.material.clone();if(n.material.map)n.material.map=n.material.map.clone()}});
   marks[0].add(o)
  }
  render()
 };
 canvas.onpointerup=e=>{
  if(down===null)return;
  const i=down;down=null;
  if(i==='turn'){angle=-direction()*Math.PI/2;audio.hit(2);update();return}
  if(id==='light'){if(items[i].position.y>-.92)put(i);else{selected=-1;update()}return}
  point(e);const j=holes.findIndex(o=>Math.abs(o.position.x-v.x)<(id==='waveRig'?3.36:id==='cloud'?.79:.59)&&Math.abs(o.position.y-v.y)<.9);
  if(j>=0)put(i,j);update()
 };
 canvas.onpointercancel=()=>{down=null;selected=-1;update()};
 function reset(){if(gauge)gauge.visible=false;seq=[];slots=[];selected=-1;angle=-Math.PI/4;badTime=false;beat=0;down=null;tickMarks.forEach(o=>o.scale.setScalar(1));update()}
 $('undoPick').onclick=()=>{if(id==='tide')return reset();seq.pop();slots.pop();selected=-1;update()};
 $('clearPick').onclick=reset;
 $('tryPick').onclick=()=>{
  if(complete)return;
  const answer=holes.length===3?[0,1,2].map(j=>seq[slots.indexOf(j)]):seq;
  if(answer.join()!==p.solution.join()||badTime){$('echo').textContent=badTime?'节拍没有合上。':'还没合上。';audio.hit(0);return}
  complete=true;audio.hit(1);done()
 };
 function keyboard(e){
  if(disposed||e.repeat||e.ctrlKey||e.metaKey)return;
  if(!canvas.isConnected)return;

  const i=Number(e.key)-1;
  if(id==='tide'&&i>=0&&i<3){e.preventDefault();put(i)}
  if(dial&&['ArrowLeft','ArrowRight'].includes(e.key)){angle+=e.key==='ArrowLeft'?Math.PI/2:-Math.PI/2;angle=-direction()*Math.PI/2;update()}
  if(dial&&e.key===' '){e.preventDefault();put(direction())}
 }
 window.addEventListener('keydown',keyboard);window.pauseRhythm=()=>{if(id==='tide'&&seq.length<N)reset()};
 window.clearCraft=()=>{
  disposed=true;window.pauseRhythm=null;window.removeEventListener('keydown',keyboard);cancelAnimationFrame(anim);
  free(root);for(const [m,o] of mats){m.dispose?.();o.dispose()}sun.shadow.dispose();renderer.dispose();renderer.forceContextLoss();window.clearCraft=null
 };
 update();canvas.focus({preventScroll:true})
};

;

// cue.js
'use strict';
// Score on film time; the approach slows before each cue, retries only rewind the gesture.
window.CourtCues=function({stage,audio,draw,replay,finish,pose}){
 const call=audio.stageVoice?.();
 const list=[
  [1.23,'F','挑灯入幕'],[6.56,'Space','翻腕扬袖',.68],[13.34,'D','接枪'],[14.38,'A','撤步'],
  [15.65,'D','回挑'],[17.79,'A','换杆'],[18.60,'D','架枪'],[19.32,'A','拦锋'],[20.56,'D','送锋'],
  [24.07,'Space','起浪',1.04],[27.32,'Space','推潮',.86],[30.70,'Space','漫山',1.16],
  [34.48,'A','撤景'],[39.38,'F','谢幕']
 ];
 const $=s=>document.getElementById(s);
 const hud=document.createElement('aside');hud.id='cue54';
 hud.innerHTML='<span id="line54"></span><button id="pad54" aria-label="操杆"><i></i><b></b></button><span id="judgement54"></span>';
 stage.appendChild(hud);hud.hidden=true;
 const pad=$('pad54'),label=$('line54'),result=$('judgement54'),key=pad.querySelector('b');
 let n=0,t=0,held='',visible=false,retry=0,attempts=0,combo=0,best=0,perfect=0,miss=0,lastPulse=-1,lastAccent=-1,feedback=0;
 const enabled=()=>!replay&&$('overlay').hidden&&!document.hidden&&n<list.length&&!retry;
 function stamp(s,fail=false){
  result.textContent=s;result.className=fail?'lost':'';
  feedback=.53;hud.hidden=false
 }
 function fail(){
  if(!enabled()||!visible)return;
  held='';combo=0;miss++;attempts++;retry=.46;visible=false;
  stamp('偏拍　·　再来一次',true);pad.hidden=true;label.textContent='';audio.hit(0)
 }
 function accept(error){
  const great=error<.064;
  if(great)perfect++;
  combo++;best=Math.max(combo,best);
  stamp((great?'精准':'接住')+'　× '+combo);
  audio.hit(great?2:0);
  pose(n);held='';visible=false;n++;attempts=0;
  pad.hidden=true;label.textContent=''
 }
 function input(k,down){
  if(!enabled()||!visible)return;
  const [at,want,,duration=0]=list[n],gap=at-t,tol=.14+Math.min(3,attempts)*.025;
  if(down){
   if(held)return;
   if(k!==want)return fail();
   if(duration){
    if(gap<duration*.54)return fail();
    held=k;audio.hit(3);
   }else if(Math.abs(gap)<=tol)accept(Math.abs(gap));else fail()
  }else if(held===k){
   if(Math.abs(gap)<=tol)accept(Math.abs(gap));else fail()
  }
 }
 function keyEvent(e){
  if(!['KeyF','Space','KeyA','KeyD','ArrowLeft','ArrowRight'].includes(e.code)||!$('overlay').hidden)return;
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
  const k=({KeyF:'F',KeyA:'A',KeyD:'D',ArrowLeft:'A',ArrowRight:'D',Space:'Space'})[e.code];
  input(k,e.type==='keydown')
 }
 function suspend(){if(held){t=list[n][0]-list[n][3]-.14;held=''}}
 function dispose(){
  audio.quiet?.();
  for(const e of ['keydown','keyup'])window.removeEventListener(e,keyEvent,true);
  window.removeEventListener('blur',suspend);document.removeEventListener('visibilitychange',suspend);
  hud.remove();window.stopCues=null;window.suspendCues=null
 }
 for(const e of ['keydown','keyup'])window.addEventListener(e,keyEvent,true);
 window.addEventListener('blur',suspend);document.addEventListener('visibilitychange',suspend);
 window.stopCues=dispose;window.suspendCues=suspend;
 pad.onpointerdown=e=>{e.preventDefault();pad.setPointerCapture(e.pointerId);input(list[n]?.[1],true)};
 pad.onpointerup=()=>{if(held)input(held,false)};pad.onpointercancel=suspend;
 function sound(){
  call?.(t);
  const pulse=Math.floor(t*8);
  if(window.Jinshan.accents.some(at=>lastAccent<at&&t>=at))audio.hit(1);
  lastAccent=t;
  if(pulse===lastPulse)return;
  lastPulse=pulse;
  if([104,112,119,123,132,138,145,152,160,168,173,189,191,209,215,218,237,242,244,251].includes(pulse))audio.hit(0);
  if([14,22,30,37,66,73,88,95,105,109,113,120,124,135,141,147,154,162,170,185,188,190,212,214,240,243,301,312].includes(pulse))audio.hit(2)
 }
 function tick(dt){
  if(document.hidden)return t;
  if(feedback>0){feedback-=dt;if(feedback<=0)result.textContent=''}
  if(retry>0){
   retry-=dt;
   if(retry<=0){retry=0;const c=list[n];t=c[0]-(c[3]||0)-.56;lastPulse=Math.floor(t*8);lastAccent=t;draw(t)}
   return t
  }
  if(!replay&&n<list.length){
   const [at,want,name,duration=0]=list[n],gap=at-t,tol=.14+Math.min(3,attempts)*.025;
   const begin=duration+.51;
   visible=gap<=begin;
   if(visible){
    hud.hidden=false;pad.hidden=false;
    const target=Math.abs(gap)<=tol,ready=duration&&!held;
    key.textContent=want==='Space'?'空格':want;
    label.textContent=name+'　'+(ready?'按住':duration?'松开':want==='A'?'向左':want==='D'?'向右':'点按');
    pad.className=(target?'inTime ':'')+(held?'hold ':'')+(ready?'ready':'');
    pad.style.setProperty('--size',String(1+1.12*gap/begin));
    pad.style.setProperty('--charge',(Math.max(0,Math.min(1,1-gap/(duration||begin)))*360)+'deg');
    pad.setAttribute('aria-label',label.textContent+' '+key.textContent);
    if(gap< -tol||ready&&gap<duration*.53){fail();return t}
   }else{label.textContent='';pad.hidden=true;hud.hidden=feedback<=0}
   const slowed=visible?(gap<.23?.42:duration&&held?.95:.69):1;
   t+=dt*slowed/(visible?1+Math.min(attempts,3)*.23:1)
  }else{
   t+=dt;hud.hidden=feedback<=0;
   if(replay&&n<list.length&&t>=list[n][0])pose(n++)
  }
  draw(Math.min(42,t));sound();
  if(t>=42){dispose();finish(replay?'':'十四式　·　精准 '+perfect+'　·　最长连贯 '+best+'　·　重试 '+miss);return -1}
  return t
 }
 return tick
};

;

// chest.js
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

;

// assist.js
'use strict';
window.CourtAssist=function({progress,scene,camera,stations,exploration,audio,active,canAsk}){
 const $=s=>document.getElementById(s),T=THREE;
 const triggers=['master','head','keyFound','arms','body','thread','cloud','shaft','tide','waveRig','assembled','scenery','perform','watch','book','locked'];
 const points={master:'master',keyFound:'search_tin',arms:'search_bundle',body:'search_drawer',thread:'thread',cloud:'laneScript',shaft:'shaft',tide:'laneVoice',waveRig:'assemble',assembled:'assemble',scenery:'scenery',perform:'perform',watch:'watch'};
 const entry=$('help56'),card=$('assist56'),lines=window.AssistVoice||[];
 let focus='',shown='',expires=0,changes=[],voice=false;
 const glow=new T.Group();glow.name='requested-hint';glow.visible=false;scene.add(glow);
 // Shared depth-tested falloff. Never render the guide on top of walls or a closed drawer.
 const pixels=new Uint8Array(64*64*4);
 for(let n=0;n<4096;n++){
  const d=((n%64-31.5)**2+((n>>6)-31.5)**2)/1024;
  pixels.set([255,185,63,Math.round(255*(.34*Math.exp(-3.7*d)+.65*Math.exp(-35*d)))],4*n)
 }
 const map=new T.DataTexture(pixels,64,64);map.magFilter=T.LinearFilter;map.needsUpdate=true;
 const halo=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,depthTest:true,toneMapped:false,blending:T.AdditiveBlending}));glow.add(halo);
 function goal(){
  const p=progress(),id=active()?.id;
  if(!p.letterRead)return 'master';
  if(!$('overlay').hidden){
   const task=$('craft54')?.dataset?.task;
   if(task)return task==='light'?'scenery':task;
   if($('desk51'))return 'assembled';
   if(exploration.readingBook&&!p.head)return 'book';
  }
  if(id==='search_drawer'&&!p.body)return p.keyFound||p.drawerUnlocked?'body':'locked';
  if(id==='search_tin'&&!p.keyFound&&!p.drawerUnlocked)return 'keyFound';
  if(id==='search_bundle'&&!p.arms)return 'arms';
  if(id?.startsWith('book_')&&!p.head)return 'head';
  for(const k of ['thread','cloud','shaft','tide'])if(id===points[k]&&!p[k]&&!p.waveRig)return k;
  if(id==='assemble'&&p.head&&p.arms&&p.body&&!p.assembled&&(p.waveRig||!(p.thread&&p.cloud&&p.shaft&&p.tide)))return 'assembled';
  if(id==='scenery'&&p.waveRig&&!p.scenery)return 'scenery';
  if(!p.head)return 'head';
  if(!p.body&&!p.keyFound&&!p.drawerUnlocked)return 'keyFound';
  if(!p.arms)return 'arms';
  if(!p.body)return 'body';
  if(!p.waveRig){
   for(const k of ['thread','cloud','shaft','tide'])if(!p[k])return k;
   return 'waveRig'
  }
  return !p.assembled?'assembled':!p.scenery?'scenery':p.performed?'watch':'perform'
 }
 function restore(){
  for(const [mesh,original,copy] of changes){if(mesh.material===copy)mesh.material=original;copy.dispose()}
  changes=[];glow.visible=false
 }
 function tint(obj){
  obj?.traverse(m=>{
   const original=m.material;
   if(!m.isMesh||!original?.emissive||m.isInstancedMesh)return;
   const copy=original.clone();copy.emissive.setHex(0xffb331);copy.emissiveIntensity=.2;m.material=copy;changes.push([m,original,copy])
  })
 }
 function light(k){
  restore();const p=progress(),o=exploration.objects;
  let place=stations.find(s=>s.id===points[k]),width=.69;
  if(k==='head'){
   const b=o.volume;if(!b)return;
   const info=window.CourtyardBooks.catalog[window.CourtyardBooks.target];
   tint(b);place={x:b.position.x-info.depth/2-.025,y:b.position.y+info.height*.56,z:b.position.z};width=.27
  }
  if(k==='keyFound'){tint(o.tin);tint(o.lid);tint(o.key);place={x:-10.29,y:.87,z:6.96};width=.39}
  if(k==='arms'){tint(p.clothLifted?o.armL:o.cloth);if(p.clothLifted)tint(o.armR);place={x:-10.7,y:.58,z:1.1};width=.78}
  if(k==='body'){if(p.drawerOpen)tint(o.body);else tint(o.drawer);place={x:10.33,y:.78,z:o.drawer.position.z+.09};width=.57}
  if(place){
   const y=place.y??(k==='waveRig'||k==='assembled'?1:k==='watch'?1.4:1.78);
   glow.position.set(place.x,y,place.z);halo.scale.setScalar(width);glow.visible=true
  }
 }
 function close(){card.hidden=true;card.className='';entry.setAttribute('aria-expanded','false');shown=''}
 function clear(){close();restore();focus='';if(voice)audio.hush();voice=false}
 function say(k,answer){
  const puzzle=!$('overlay').hidden&&($('craft54')||$('desk51'));
  const index=triggers.indexOf(k);
  const line=puzzle&&!answer&&index>=5&&index<=11?lines[triggers.length*2+index-5]:lines[index*2+Number(answer)];
  if(!line)return;
  voice=true;audio.voice(line.text);
  card.innerHTML='<small>我　·　'+(answer?'想到了':'想一想')+'</small><button class="exit56" id="exitHelp56" aria-label="关闭帮助">×</button><p>'+line.text+'</p><div class="row56"><button id="more56">'+(answer?'再听一遍':'说出答案')+'</button><button id="end56">'+(focus?'结束高亮':'知道了')+'</button></div>';
  $('exitHelp56').onclick=()=>{close();if(voice)audio.hush();voice=false};
  $('end56').onclick=clear;$('more56').onclick=()=>{if(focus)expires=performance.now()+60000;say(k,true)};
  card.className=(!$('overlay').hidden&&($('craft54')||$('desk51')||exploration.readingBook))?'compactHint':'';
  card.hidden=false;entry.setAttribute('aria-expanded','true')
 }
 function ask(){
  if(!canAsk())return;
  if(document.pointerLockElement)document.exitPointerLock?.();
  if(!card.hidden){close();if(voice)audio.hush();voice=false;return}
  const k=goal();
  const target=k==='locked'?'keyFound':k==='book'?'head':k;
  const insideTask=!$('overlay').hidden&&($('craft54')||$('desk51'));
  if(insideTask){restore();focus=""}
  if(!insideTask){focus=target;light(focus);expires=performance.now()+60000}
  else window.pauseRhythm?.();
  shown=k;say(k,false);entry.blur()
 }
 function progressChange(){
  if(!focus&&!shown)return;
  const p=progress();
  if(focus&&(p[focus]||focus==='master'&&p.letterRead||focus==='perform'&&p.performed)||shown&&p[shown])clear();
  else if(focus)light(focus)
 }
 function tick(now){
  if(!focus)return;
  if(now>=expires){restore();focus='';if(!card.hidden)close();return}
  if(!$('overlay').hidden)return;
  const pulse=.5+.5*Math.sin(now*.0045);
  for(const [m,base,copy] of changes)copy.emissiveIntensity=(focus==="body"?.065:.105)+.235*pulse;
  if(focus==='body')glow.position.z=exploration.objects.drawer.position.z+.09;
  if(focus==='head'&&exploration.objects.volume){
   const b=exploration.objects.volume;
   glow.position.x=b.position.x-window.CourtyardBooks.catalog[window.CourtyardBooks.target].depth*.5-.025;
   glow.position.y=b.position.y+.05
  }
  const distance=glow.position.distanceTo(camera.position);
  halo.material.opacity=(.23+.38*pulse)*Math.max(0,Math.min(1,(10-distance)*.42));
 }
 function leavePanel(){if(!card.hidden){close();if(voice)audio.hush();voice=false}}
 entry.onclick=ask;
 return {tick,ask,clear,close:leavePanel,progressChange,goal,get open(){return !card.hidden}}
};

;

// audience.js
'use strict';
// The local forward axis is -Z. Each point is in metres in a guest's own rig.
window.CourtAudience=function(scene,audio){
 const T=THREE, pi=Math.PI, {sin,cos}=Math;
 const clamp=t=>Math.min(1,Math.max(0,t)),smooth=t=>(t=clamp(t),t*t*(3-2*t));
 const root=new T.Group();root.name='胡同街坊';root.visible=false;scene.add(root);
 const V=(...v)=>new T.Vector3(...v),C=c=>new T.Color(c),mix=(a,b,t)=>a+(b-a)*t;
 const people=[],bones=[],pos=[],col=[],idx=[],weights=[],jointIDs=[],micro=[],weave=[],grids=[];
 let seed=7643;
 const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 let bindCloth=null,detail=false,meta=null,hairMode=false;const reg=[];
 function joint(parent,x=0,y=0,z=0){
  const j=new T.Bone();parent.add(j);j.position.set(x,y,z);j.userData.slot=bones.length;bones.push(j);return j
 }
 // Build coloured surfaces in local joint space. Correct winding before merging.
 function grid(parent,nu,nv,paint,fn,wrap=false,fabric=0,reverse=false){
  const tris=detail?micro:idx;
  const base=pos.length/3,slot=parent.userData.slot;
  const tint=typeof paint==='function'?null:C(paint);
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
   const u=i/nu,v=j/nv,p=fn(u,v),c=tint||paint(u,v,p);
   pos.push(p.x,p.y,p.z);col.push(c.r,c.g,c.b);
   reg.push(...(meta?meta(p,u,v):hairMode?[u,v,0,0]:[0,0,0,0]));weave.push(p.x,p.y,p.z,hairMode?-1:fabric);jointIDs.push(slot,0,0,0);weights.push(1,0,0,0);
   if(bindCloth)bindCloth(p,jointIDs.length-4);
   if(i&&j){
    const n=pos.length/3-1,b=n-nu-1;
    if(reverse)tris.push(b-1,n,b,b-1,n-1,n);else tris.push(b-1,b,n,b-1,n,n-1)
   }
  }
  if(wrap)grids.push([base,nu,nv])
 }
 function ball(parent,c,x,y,z,w,h,d,tilt=0,n=10){
  grid(parent,n,Math.ceil(n*.7),c,(u,v)=>{
   const a=2*pi*u,b=(v-.5)*3.1414,xx=sin(a)*cos(b)*w,yy=sin(b)*h;
   return V(x+xx*cos(tilt)-yy*sin(tilt),y+yy*cos(tilt)+xx*sin(tilt),z+cos(a)*cos(b)*d)
  },true)
 }
 function cord(j,c,r,points,n=6,sides=5){
  const path=new T.CatmullRomCurve3(points.map(p=>p.isVector3?p:V(...p)));
  const frames=path.computeFrenetFrames(n,false),centers=path.getSpacedPoints(n);
  grid(j,sides,n,c,(u,v)=>{
   const k=Math.round(v*n),a=2*pi*u,w=typeof r==='function'?r(v):r;
   return centers[k].clone().addScaledVector(frames.normals[k],w*cos(a)).addScaledVector(frames.binormals[k],w*sin(a))
  },true)
 }
 function section(rings,y){
  let n=0;while(n<rings.length-2&&y>rings[n+1][0])n++;
  const a=rings[Math.max(n-1,0)],b=rings[n],c=rings[n+1],d=rings[Math.min(n+2,rings.length-1)],t=clamp((y-b[0])/(c[0]-b[0]));
  const out=[];
  for(let i=1;i<b.length;i++){
   const k=c[i]-b[i],dy=c[0]-b[0];
   const p=(c[i]-a[i])*dy/(c[0]-a[0]),q=(d[i]-b[i])*dy/(d[0]-b[0]);
   out.push(b[i]+t*(p+t*(3*k-2*p-q+t*(p+q-2*k))))
  }
  return out
 }
 function knit(j,c,rings,fold=.002,n=22,rows=25,fabric=1){
  rings.forEach(r=>{if(r.length===3)r.push(0)});const dye=C(c);
  function point(a,v,raise=0){
   const y=mix(rings[0][0],rings.at(-1)[0],v),[w,d,z=0]=section(rings,y);
   const f=fold*(.37*sin(7*a+3*v)+.49*sin(3*a+v*21)+sin(42*v+2.7*sin(a*2+v*8))*(.63+.4*cos(a*3)))*Math.sqrt(Math.max(0,sin(v*pi)));
   return V((w+f+raise)*sin(a),y,z-(d+f+raise)*cos(a))
  }
  grid(j,n,rows,(u,v)=>dye.clone().multiplyScalar(.95+.05*cos(6*pi*u+v*18)+.035*sin(v*91+sin(5*pi*u))-.17*Math.exp(-v*16)),
   (u,v)=>point(2*pi*u,v),true,fabric,true);
  return point
 }
 // Cloth coordinates are local to an unbent panel. Signed registration codes keep
 // cloth and portraits in the same skinned draw, including stitches and trim.
 function panel(i,zone,fn){
  meta=(p,u,v)=>[...fn(p,u,v),-(1+8*i+zone)]
 }
 const bell=x=>Math.exp(-x*x);
 // One-sided fabric ridges with a broader trough and a soft, broken end.
 function crease(t){return bell(t)-.64*bell((t-1.32)*.82)}
 function tailoredLimb(upper,lower,parent,k,i,color,leg){
  const left=k<0,b=leg?.447:.289,len=leg?.869:.572;
  const knitwear=[0,4,6].includes(i),hood=[1,2,6].includes(i);
  const cloth=leg?2:knitwear?3:hood?1:2;
  const radius=leg?[1.03,1,.94,1.07,1.02,1.11,.96,1.04][i]:[1.03,1.04,.99,.98,1.06,1.09,1.04,1][i];
  const rings=leg?[
   [-.865,.056,.063],[-.855,.069,.069],[-.833,.067,.072],[-.795,.07,.074],[-.71,.065,.069],
   [-.59,.071,.076],[-.493,.07,.077],[-.447,.073,.076],[-.41,.073,.076],[-.32,.076,.081],[-.21,.086,.094],[-.11,.091,.101],[-.03,.092,.104],[.044,.078,.08],[.074,.014,.015]
  ]:[
   [-.571,.035,.036],[-.565,.044,.044],[-.528,.046,.048],[-.516,.056,.057],[-.491,.062,.066],[-.461,.057,.062],
   [-.387,.061,.068],[-.342,.064,.068],[-.287,.067,.071],[-.246,.068,.073],[-.19,.067,.073],
   [-.125,.072,.079],[-.065,.073,.085],[-.01,.074,.088],[.022,.064,.08],[.045,.045,.06],[.058,.023,.03],[.062,.003,.006]
  ];
  const top=rings.at(-1)[0],base=rings[0][0],phase=1.47*i+2.1*k;
  const stitch=C(color).multiplyScalar(1.47),shadow=C(color).multiplyScalar(.51);
  const ripples=[];
  for(const [center,a,span,slant,strength]of [
   [-len+.087,1.7*k,1.94,.027,.007],[-len+.112,-.38*k,1.86,-.021,.006],[-len+.145,-1.9*k,1.6,.036,.005],
   [-b-.088,2.9,1.67,-.046,.006],[-b+.056,1.61*k,1.88,.043,.005],[-b-.037,-1.7*k,1.5,.035,.007],
   [-.073,.51*k,2.2,-.065,.006],[-.11,2.6*k,1.9,.034,.005],[-.16,1.27*k,1.58,-.063,.004]
  ])ripples.push([center+.027*(rng()-.5),a+.6*(rng()-.5),span,slant*(.84+.32*rng()),strength*(.73+.62*rng())]);
  function surface(a,y,raise=0){
   const [w,d]=section(rings,y),x=sin(a),z=-cos(a);
   let f=.0015*sin(6*a+13*y+phase)+.0012*sin(4*a-7*y);
   for(const [h,c,span,slant,amp] of ripples){
    const along=sin(a-c),off=y-h-slant*along-.011*(1-cos(a-c));
    if(Math.abs(off)<.061)f+=amp*crease(off/.012)*smooth(1-(1-cos(a-c))/span)
   }
   const cuff=smooth((y-base-.035)/.044)*smooth((top-y)/.047);
   f=f*cuff+(1-cuff)*.0007*sin(24*a);
   const drape=leg?0:-k*.025*smooth((y+.014)/.079);
   return V(drape+x*(radius*w+f+raise),y,z*(radius*d+f+raise))
  }
  function fold(p){
   const d=p.y+b,a=Math.atan2(p.x,-p.z)+(leg?pi:0);
   const face=.5+.5*cos(a);
   const s=.031*sin(a*k+.23*i),t=.007*cos(2*a+phase);
   return .012*(.12+face*.88)*(crease((d-.036+s+t)/.013)+.9*crease((d+.042-s*.76)/.013)
     +.62*crease((d-.083-s)/.013)+.78*crease((d+.095+t*.7+.027*sin(a))/.016))
    +.004*crease((d+.14+.035*sin(2*a+phase))/.015)
  }
  bindCloth=(p,slot)=>{
   const below=smooth((.083-p.y-b)/.166),above=leg?0:.9*smooth((p.y+.053)/.104);
   jointIDs[slot+1]=(below>0?lower:parent).userData.slot;weights[slot+1]=above+below;weights[slot]=1-above-below
  };
  panel(i,(leg?3:1)+(left?0:1),(p,u,v)=>[u*(cloth===3?2:1.4),v*(leg?2.7:2),fold(p)]);
  const dye=C(color),length=top-base;
  grid(upper,32,leg?78:70,(u,v,p)=>{
   const y=p.y,a=2*pi*u,tone=.96+.038*sin(5*a+3*v+phase)+.021*cos(14*v+phase);
   const seam=.18*bell((y-base-(leg?.019:.043))/.005)+.12*bell((y-base)/.014);
   return dye.clone().multiplyScalar((tone-seam)*(1-.21*smooth((y+.1)/.14)*(.5-.5*k*sin(a))))
  },(u,v)=>surface(2*pi*u,base+length*v),true,cloth,true);
  const edge=(a,y)=>surface(a,y,.0015);
  cord(upper,shadow,.00165,Array.from({length:51},(_,n)=>edge(k*(1.55+.09*sin(n*.098)),mix(base+.022,top-.034,n/50))),50,4);
  for(const h of [base+.008,base+(leg?.019:.042)])cord(upper,stitch,.0011,Array.from({length:35},(_,n)=>edge(n*pi/17,h)),34,4);
  if(!leg){
   const cuffH=base+.041;
   if(hood||knitwear)grid(upper,84,6,(u,v)=>dye.clone().multiplyScalar(.76+.24*cos(84*pi*u)),(u,v)=>surface(u*2*pi,mix(base+.002,cuffH,v),.0018+.0011*cos(84*pi*u)),true,3,true);
   else{
    grid(upper,7,6,stitch,(u,v)=>surface(k*(.95+1.18*u),base+.006+.03*v,.0028),false,2);
    ball(upper,0x44322a,...surface(1.24*k,base+.021,.005).toArray(),.004,.006,.006)
   }
  }
  meta=bindCloth=null
 }
 function finishMesh(){
  const geom=new T.BufferGeometry();
  const attr=(name,array,size)=>geom.setAttribute(name,new T.Float32BufferAttribute(array,size));
  attr('position',pos,3);attr('color',col,3);attr('weave',weave,4);attr('registration',reg,4);reg.length=0;
  const regular=idx.length;geom.setIndex(idx.concat(micro));geom.computeVertexNormals();
  const N=geom.attributes.normal;
  for(const [start,u,v]of grids)for(let k=0;k<=v;k++){
   const i=start+k*(u+1),n=V().fromBufferAttribute(N,i).add(V().fromBufferAttribute(N,i+u)).normalize();
   N.setXYZ(i,n.x,n.y,n.z);N.setXYZ(i+u,n.x,n.y,n.z)
  }
  root.updateMatrixWorld(true);
  for(let i=0;i<pos.length/3;i++){
   const m=bones[jointIDs[4*i]].matrixWorld,p=V().fromBufferAttribute(geom.attributes.position,i).applyMatrix4(m);
   geom.attributes.position.setXYZ(i,p.x,p.y,p.z);
   const n=V().fromBufferAttribute(N,i).transformDirection(m);N.setXYZ(i,n.x,n.y,n.z)
  }
  geom.setAttribute('skinIndex',new T.Uint16BufferAttribute(jointIDs,4));attr('skinWeight',weights,4);
  const expression=people.map(p=>p.face.motion),mood=people.map(p=>p.face.mood);
  const lips=people.map(p=>p.face.landmarks);
  const photo=new T.Texture(),ready={value:0};
  function attachCostumes(){
  if(window.NeighborPortraits&&typeof Image!=='undefined'){
   const image=new Image();image.onload=()=>{photo.image=image;photo.colorSpace=T.SRGBColorSpace;photo.needsUpdate=true;ready.value=1};
   image.src=window.NeighborPortraits
  }

  if(window.NeighborWeave&&typeof Image!=='undefined'){
   const image=new Image();image.onload=()=>{swatch.image=image;swatch.needsUpdate=true;clothReady.value=1};image.src=window.NeighborWeave
  }
  }
  const drape=people.map(p=>p.drape),tension=people.map(p=>p.tension);
  const swatch=new T.Texture(),clothReady={value:0};
  if(window.CourtBoot&&!window.NeighborPortraits)CourtBoot.costumes().then(attachCostumes);else attachCostumes();
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.83,side:T.DoubleSide});
  mat.onBeforeCompile=sh=>{
   Object.assign(sh.uniforms,{drape:{value:drape},tension:{value:tension},swatch:{value:swatch},clothReady,castPhoto:{value:photo},portraitReady:ready,expression:{value:expression},mood:{value:mood},features:{value:lips}});
   sh.vertexShader=`
   attribute vec4 weave, registration;
   varying vec4 textile, portrait, response;
   varying vec3 behavior;
   uniform vec4 expression[8], mood[8], features[8],drape[8],tension[8];
   `+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    textile=weave; portrait=registration; response=vec4(0.);behavior=vec3(0.);
    if(registration.w<-.5){
     float code=-registration.w-1.;
     int who=int(floor(code/8.));
     float zone=code-8.*float(who);
     vec4 D=drape[who],B=tension[who];
     float h=weave.y;
     vec2 radial=normalize(weave.xz+vec2(.00001));
     if(zone<.5){
      float lift=mix(D.y,D.z,smoothstep(-.08,.08,weave.x));
      float pull=smoothstep(.15,.36,h)*smoothstep(.03,.17,abs(weave.x));
      float gather=1.-smoothstep(.09,.32,h);
      float fold=registration.z*(D.x*gather+lift*pull);
      transformed.xz+=radial*fold;
      transformed.y+=.014*lift*pull+.037*D.x*gather*(1.-smoothstep(-.11,.08,weave.z));
      transformed.z-=.014*D.x*gather*(1.-smoothstep(-.115,-.03,weave.z));
      behavior.x=fold*88.;
     }else if(zone<4.5){
      bool leg=zone>2.5;
      float bend=zone<1.5?B.x:zone<2.5?B.y:zone<3.5?B.z:B.w;
      float dist=h+(leg?.447:.289);
      float inside=.5+.5*radial.y*(leg?1.:-1.);
      float ring=1.-smoothstep(.004,.087,abs(dist));
      float fold=bend*registration.z;
      transformed.xz+=radial*(fold+.017*bend*ring*(1.-.6*inside));
      transformed.y-=bend*dist*ring*inside*.38;
      behavior.x=fold*82.;
     }else if(zone<5.5){
      transformed.x+=.018*D.w*registration.z;
      transformed.z-=.015*abs(D.w)*registration.z;
     }else if(zone<6.5){
      transformed.x+=.006*D.w*registration.z;
      transformed.z+=.002*D.w*registration.z;
     }else{
      transformed.x+=.011*D.w*registration.z;
      transformed.z-=.008*abs(D.w)*registration.z;
     }
    }
    if(registration.w>.5){
     int actor=int(floor((registration.w-1.)/8.));
     vec4 F=features[actor],E=expression[actor],M=mood[actor];
     float layer=registration.w-1.-8.*float(actor);
     float x=weave.x,y=weave.y,u=abs(x),span=F.x;
     float mid=16.+F.y*min(1.,(x/span)*(x/span));
     float lip=clamp(1.-(x/span)*(x/span),0.,1.);
     float mask=smoothstep(35.,71.,-weave.z);
     float jaw=(1.-smoothstep(-6.,35.,y))*(1.-smoothstep(24.,72.,u));
     float local=exp(-pow(abs((y-mid)/13.),2.));
     float opening=E.x*pow(lip,.73);
     float lower=(layer<.5?1.:0.);
     if(layer>1.5)lower=clamp(.5-(y-mid)/.79,0.,1.);
     float edge=local*opening*(2.35-13.4*lower);
     float smile=E.z*exp(-pow(abs((u-span)/14.),2.));
     float cheeks=exp(-pow(abs((u-43.)/24.),2.)-pow(abs((y-54.)/16.),2.));
     float eyebrows=exp(-pow(abs((u-32.)/25.),2.)-pow(abs((y-103.)/10.),2.));
     vec3 shift=vec3(
       x*local*(.075*E.z-.23*E.y+.042*M.x)*(1.-smoothstep(17.,42.,u)),
       edge-5.7*E.x*jaw+smile*local*4.3+3.8*M.y*eyebrows+2.8*E.z*cheeks,
       -3.25*E.y*lip*local+3.9*E.x*jaw-1.75*E.z*cheeks);
     transformed+=shift*mask*F.w;
     response=vec4(E.w,M.z,M.w,F.z);behavior=vec3(layer,E.x,E.z);
    }`);
   sh.fragmentShader=`
   varying vec4 textile, portrait, response;
   varying vec3 behavior;
   uniform sampler2D castPhoto;
   uniform float portraitReady,clothReady;
   uniform sampler2D swatch;
   `+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    if(textile.w>.5||textile.w<-.5){
     bool hair=textile.w<-.5;
     vec2 uv=portrait.xy;
     if(portrait.w==0.&&!hair)uv=vec2(textile.x+textile.z,textile.y)*3.4;
     vec2 tile=hair?vec2(1.,0.):(textile.w>2.5?vec2(0.):vec2(textile.w>1.5?1.:0.,1.));
     vec2 folded=1.-abs(mod(uv,2.)-1.);
     float grain=texture2D(swatch,.5*(tile+.035+.93*folded)).r;
     float fade=clothReady*(1.-smoothstep(.026,.19,length(fwidth(uv))));
     if(hair){
      diffuseColor.rgb*=mix(1.,clamp(.21+4.25*grain,.51,2.74),fade);
     }else{
      float shade=clamp(1.+behavior.x*.47,.55,1.27);
      diffuseColor.rgb*=shade*mix(1.,clamp(.27+1.54*grain,.5,1.62),fade);
     }
    }
    if(portrait.w>.5){
     if(behavior.x>1.5){
      if(behavior.y<.042)discard;
      diffuseColor.rgb*=.29+.7*smoothstep(.13,.73,behavior.y);
     }else if(portrait.z>.001){
      vec2 eye=vec2(abs(textile.x)-response.w,textile.y-81.);
      float iris=1.-smoothstep(4.2,9.,length(eye-vec2(0.,.55)));
      float blink=response.x;
      vec2 sampleUV=portrait.xy+iris*vec2(response.y/1774.,response.z/887.);
      vec3 tint=texture2D(castPhoto,sampleUV).rgb;
      float edge=1.-smoothstep(.78,1.18,length(eye/vec2(17.,6.6)));
      if(blink>.01&&edge>0.){
       float line=eye.y-.055*eye.x+.7+1.9*(1.-pow(abs(eye.x/16.),2.));
       float fold=1.-smoothstep(.36,1.15,abs(line));
       vec3 lid=texture2D(castPhoto,portrait.xy+vec2(0.,.021)).rgb;
       tint=mix(tint,lid*(.94-.72*fold),edge*blink);
      }
      float pores=fract(sin(dot(floor(textile.xy*2.65+textile.zz),vec2(67.153,39.11)))*47181.)-.5;
      float small=1.-smoothstep(.36,1.65,length(fwidth(textile.xy)));
      vec3 tone=tint*vec3(1.055,1.012,.965)*(1.+.093*pores*small);
      diffuseColor.rgb=mix(diffuseColor.rgb,tone,portrait.z*portraitReady);
     }
    }
    if(textile.w<-.5){
     float t=portrait.x*831.+sin(portrait.y*8.+portrait.x*12.)*2.1;
     float alias=1.-smoothstep(1.,4.,fwidth(t));
     diffuseColor.rgb*=1.+alias*.14*sin(t);
    }
   `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    if(portrait.w>.5&&portrait.z>.2){
     vec2 orb=vec2(abs(textile.x)-response.w,textile.y-81.);
     float wet=1.-smoothstep(.6,1.2,length(orb/vec2(13.,5.)));
     roughnessFactor=.59-.21*wet*(1.-response.x)-.076*(1.-smoothstep(1.,15.,abs(textile.x)));
    }else if(textile.w<-.5)roughnessFactor=.54;else if(textile.w>.5)roughnessFactor=textile.w>2.5?.94:.79;
   `).replace('#include <opaque_fragment>',`
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    if(portrait.w>.5&&portrait.z>.1)outgoingLight+=portrait.z*diffuseColor.rgb*vec3(.21,.147,.112)*(.8+rim);
    if(textile.w<-.5)outgoingLight+=vec3(.017,.014,.012)*rim;else if(textile.w>.5)outgoingLight+=diffuseColor.rgb*.13*rim;
    #include <opaque_fragment>`)
  };
  const mesh=new T.SkinnedMesh(geom,mat);root.add(mesh);mesh.name='街坊 · 合批骨骼';
  mesh.bind(new T.Skeleton(bones));mesh.boundingSphere=new T.Sphere(V(0,1,6),12.3);mesh.frustumCulled=true;
  // Omit individual hair strands at wide angles. The fitted scalp stays in all shots.
  const center=V(0,1,-3.6);
  mesh.onBeforeRender=(renderer,scene,camera)=>{
   geom.setDrawRange(0,time>27&&camera.position.distanceToSquared(center)>72?regular:Infinity)
  };
  mesh.receiveShadow=mesh.castShadow=true;
  pos.length=micro.length=idx.length=weights.length=jointIDs.length=col.length=weave.length=grids.length=0;
 }
 const data=[
 // seat x,z, height ratio, top, knitwear, pants, hair, coiffure
 [-3.74,-4.5,.96,0x933f35,0xe0b66b,0x36404b,0x251a1a,1],
 [3.73,-4.5,1.04,0x29536a,0xcad3ce,0x262833,0x161416,0],
 [-2.46,-4.5,.81,0xe2a233,0x82362c,0x305071,0x231720,2],
 [2.45,-4.5,.99,0x48504b,0x342922,0x312c2c,0x94908a,3],
 [-3.65,-2.8,.94,0x543954,0xcf8673,0x262433,0x5b5050,4],
 [3.75,-2.8,1.025,0xb37843,0x413526,0x424950,0x2b2022,0],
 [-2.42,-2.8,1.01,0x354e43,0xe4d7bb,0x2c2f38,0x1d1c20,0],
 [2.42,-2.8,.955,0xede1c9,0x519799,0x393b46,0x281c1a,1]
 ];
 function portrait(parent,i,skin,hair){
  const female=[0,2,4,7].includes(i),old=i===3||i===4,kid=i===2;
  const width=[.953,.939,1.04,1.015,1.05,1.084,.945,.927][i],jaw=[.93,.98,.94,1.04,.92,1.09,1,.88][i];
  const j=joint(parent,0,-.08,0),scale=kid?.00114:.001;j.scale.setScalar(scale);

  const skull=[[-32,1,1,63],[-29,21,23,61],[-22,37,40,50],[-12,49,55,37],[1,61,71,24],[20,70,82,14],[39,74,89,7],[64,79,96,1],[83,80,99,-2],[107,80,101,-4],[135,78,97,-6],[157,74,90,-9],[180,64,77,-11],[198,46,56,-12],[208,26,33,-12],[213,1,1,-12]];
  const dims=y=>{const d=section(skull,y);d[0]*=width*mix(jaw,1,smooth((y+5)/50));return d};
  const exp=(x,y)=>Math.exp(-x*x-y*y);
  const reach=[.81,.96,.69,1.08,.97,1.06,1.03,.85][i];
  function delta(x,y){
   x=Math.abs(x);
   const g=(a,b,c,d)=>exp((x-a)/c,(y-b)/d);
   return reach*(11*g(0,72,11,29)+19*g(0,49,13,13)+10*g(13,43,7,7))
   -5*g(32,81,20,12)+(female?3.4:5.1)*g(33,100,25,10)+5*g(45,61,26,17)
   +(kid?5:1.4)*g(39,35,23,16)+4*g(0,19,25,13)+3.7*g(0,-15,20,9)
   -2.3*g(0,2,19,5)+2.2*g(3,12,16,3.2)+1.9*g(7,21,12,3)
   -(old?2:.45)*g(18+(43-y)*.49,29,2,17)
  }
  function front(x,y,h=0){
   const [w,d,z]=dims(y);return V(x,y,-z-d*Math.sqrt(Math.max(0,1-(x/w)**2))-delta(x,y)-h)
  }
  // Registered feature centres in the eight portrait cells, in full atlas pixels.
  // [centre, eye y, half IPD, nose base, lip seam, lip half-width, chin, hairline, cheek half-width]
  const [cx,ey,ipd,ny,my,mw,chin,hairline,cheek]=[
   [225,192,61,285,331,58,422,42,140],[672,188,61,282,330,52,420,55,137],
   [1109,196,60,282,325,57,413,38,143],[1555,181,62,272,325,62,419,27,145],
   [230,627,63,718,771,53,869,485,146],[667,618,63,705,762,57,862,484,147],
   [1110,626,61,718,770,52,861,496,137],[1556,636,61,731,779,54,868,499,139]
  ][i];
  const ec=[31,31.6,33,32.1,33.5,34,31,31.4][i],span=[26,24,25,28,25,26,23,24][i];
  const corner=[4.7,1,3,2.3,3,.8,1.3,3.6][i];
  const skinTone=C(skin).lerp(C(0xbd7b64),old?.23:.07);
  const uv=(x,y)=>{
   const u=Math.abs(x),bl=smooth((y-24)/41),near=smooth((u-ec)/42);
   const fx=mix(mix(mw/span,ipd/ec,bl),cheek/(76*width),near)*(1-.19*smooth((26-y)/45)*smooth((u-23)/24));
   const fy=y<16?mix(my,chin,(16-y)/48):y<40?mix(my,ny,(y-16)/24):y<81?mix(ny,ey,(y-40)/41):mix(ey,hairline,(y-81)/75);
   return [(cx-x*fx)/1774,1-fy/887]
  };
  // The two facial surfaces meet along the vermilion line. The interior shares its boundary.
  const seam=x=>16+corner*Math.min(1,(x/span)**2)*smooth((45-Math.abs(x))/15);
  const position=(a,y)=>{
   const [w,d,z]=dims(y),x=w*sin(a);
   return V(x,y,-z-d*cos(a)-delta(x,y)*smooth(cos(a)*3))
  };
  function faceMeta(p,side){
   const [u,v]=uv(p.x,p.y),f=smooth((-p.z-18)/42)*(1-.91*smooth((25-p.y)/48)*smooth((Math.abs(p.x)-29)/23))*smooth((p.y+32)/13)*smooth((162-p.y)/18);
   return [u,v,f,1+i*8+side]
  }
  for(const top of [false,true]){
   meta=p=>faceMeta(p,top?1:0);
   grid(j,112,top?62:22,(u,v,p)=>skinTone.clone().multiplyScalar(.67+.3*smooth((p.y+28)/38)),(u,v)=>{
    const l=2*u-1,a=pi*l*(.48+.52*l*l);
    const mid=seam(dims(16)[0]*sin(a));
    const y=top?mix(mid,213,.61*v+.39*v*v):mix(-32,mid,v);
    return position(a,y)
   },true,0,true)
  }
  meta=p=>[0,0,0,1+i*8+2];
  grid(j,38,12,(u,v)=>{
   const x=Math.abs(u*2-1);
   if(v>.76&&x<.76)return C(0xe3d5bd).multiplyScalar(.83-.23*x-.12*Math.cos(22*u*pi)**14);
   return C(v<.29?0x843c3d:0x431f23).multiplyScalar(.83+.11*sin(u*pi))
  },(u,v)=>{
   const x=span*(u*2-1),y=seam(x);
   return front(x,y,1.15+.23*sin(u*pi)).add(V(0,(v-.5)*.79,0))
  },false,0,true);
  meta=null;
  for(const s of [-1,1]){
   ball(j,skinTone,s*81*width,63,5,11,25,14,-s*.22);
   ball(j,0xb57058,s*89*width,65,1,4,15,8,-s*.26);
   cord(j,skinTone,2.8,[[s*84*width,47,1],[s*90*width,62,10],[s*89*width,81,6],[s*82*width,84,-6],[s*78*width,70,-8]],13,5);
   if(i===0||i===7)ball(j,i?0xffecc1:0xb18b4a,s*81*width,40,1,3.5,5,3.5);
   if(i===1||i===3||i===4){
    const frames=i===1?0x372925:0x906842;
    const shape=Array.from({length:25},(_,k)=>{
     const a=2*pi*k/24,q=cos(a);return V(s*(33+24*q),80+sin(a)*(i===4?19:16),-110+8*q)
    });
    cord(j,frames,i===1?1.37:.86,shape,24,6);
    cord(j,frames,1.35,[[57*s,82,-102],[75*s,84,-86],[80*s,81,-18],[80*s,70,6]],12);
    if(s===1)cord(j,frames,1.17,[[-9,84,-118],[0,87,-120],[9,84,-118]])
   }
  }
  hairMode=true;
  // Hair follows the cranial surface. Keep a broad mass at distance and fine
  // overlapping locks near the face. Individual flyaways share each lock's flow.
  const bob=i===7,short=i===3||i===5,swept=i===1||i===6||bob;
  const part=[-.31,.32,.08,-.59,-.46,0,-.48,-.27][i];
  const bulk=[9,13,7,4,8,3,14,11][i],hairlineY=[153,149,154,166,157,148,151,154][i];
  const strandColor=(a,value=1)=>{
   const grey=old?smooth((Math.abs(a)-.45)/.9)*.21:0;
   return C(hair).lerp(C(0xaaa59b),grey).multiplyScalar(value)
  };
  function scalp(a,v,offset=0){
   const f=cos(a),side=Math.abs(sin(a)),brow=smooth((f-.26)/.66);
   const y0=36+40*smooth((f+.47)/.79)+brow*(hairlineY-76)
     +4*sin(a*7+i)+2*sin(13*a+.71*i)+9*bell((a-part)/.22)*brow
     -17*bell((Math.abs(a)-1.21)/.164)+12*bell((Math.abs(a)-1.57)/.193);
   const crown=1-(1-v)**1.52,h=mix(y0,i===5?176:212.99,crown);
   const [w,d,z]=dims(h),puff=bulk*(.77+.24*f+.32*side+.17*sin(4*a+i))*(1-.28*bell((a-part)/.08));
   const k=puff+offset,cap=k*(1-v**2);
   return V((w+cap)*sin(a),h+mix(k,bulk+1,v)*v,-z-(d+cap)*cos(a))
  }
  const sweep=(a,v)=>a+(swept?.75:.44)*v*sin(a-part)*(.7+.3*cos(a))+.062*sin(6*a+i)*sin(pi*v);
  meta=(p,u,v)=>[u*3.76+.071*sin(v*4+u*16),v*1.13,0,0];
  grid(j,88,26,(u,v)=>strandColor((2*u-1)*pi,.72+.19*sin(23*u+v*4)+.21*rng()),(u,v)=>scalp(sweep((u*2-1)*pi,v),v),true,0,true);
  // Broad interleaved sections, then fine tapered silhouettes rooted at the same part.
  for(let n=0;n<(i===5?69:127);n++){
   const a=(n+rng())*2*pi/(i===5?69:127)-pi,front=smooth((cos(a)-.47)/.43);
   const length=.56+.43*rng(),phase=rng()*pi*2;
   const fullness=(short?.49:1)*(1.6+4*rng()+front*(swept?7:2));
   const baseWidth=.048+.103*rng(),bend=(swept?.15:.045)*front*sin(a*4+i);
   const drop=front*(swept?(9+15*bell((a-part)/.6)+6*sin(9*a))*(.56+.64*rng()):kid?5*rng():1+rng()*3);
   const value=.71+.68*rng(),roll=.025+.083*rng();
   const strand=(u,v,elev,off)=>{
    const t=v*length,arc=sin(pi*v),side=(u-.5)*baseWidth*(.039+arc**.55);
    const b=sweep(a,t)+side+bend*arc+.023*sin(phase+v*4.7)+off;
    const o=(fullness+elev)*(.23+.77*arc)+sin(pi*u)*2.8*arc-.9;
    const p=scalp(b,t,o);
    p.y-=drop*(1-v)**4;p.z-=.31*drop*(1-v)**4;
    return p
   };
   meta=(p,u,v)=>[phase+.073*u+roll*v,v*.92,0,0];
   grid(j,3,10,(u,v)=>strandColor(a,value*(.71+.3*sin(pi*u)+.25*v)),(u,v)=>strand(u,v,0,0),false,0,true);
   detail=true;
   for(let n=0;n<3;n++){
    const dis=.089*(rng()-.5),elev=1.1+4.4*rng()**3,w=.003+.009*rng();
    const col=old&&rng()<.37?C(0xb8b4ad).multiplyScalar(.67+.3*rng()):strandColor(a,value*(.88+1.22*rng()));
    grid(j,1,9,col,(u,v)=>strand(.5,v,elev,dis+(u-.5)*w*sin(pi*v)**.55+.024*sin(phase+4*v)*v),false,0,true)
   }
   detail=false
  }
  meta=null;
  if(i!==5){
   // Sparse temple hairs and a narrow part that fades towards the crown.
   for(const k of [-1,1])for(let n=0;n<22;n++){
    const a=k*(1.058+.32*rng()),length=6+18*rng(),shift=.074*rng();
    const shade=strandColor(a,.53+1.27*rng());
    grid(j,1,7,shade,(u,v)=>{
     const b=a+k*shift*v+.008*(u-.5)*(1-v);
     const p=scalp(b,.22*(1-v),1.3+1.7*sin(v*pi));p.y-=length*v**3;return p
    })
   }
  }
  hairMode=false;
  if(i===5){
   const denim=0x363d49;
   grid(j,40,16,(u,v)=>C(denim).multiplyScalar(.91+.08*cos(12*pi*u)),(u,v)=>{
    const a=2*pi*u,b=v*1.567;
    return V(98*cos(b)*sin(a),109+122*sin(b)+24*cos(a)*cos(b),-127*cos(b)*cos(a)+9)
   },true,1);
   grid(j,28,7,0x2b333c,(u,v)=>{
    const a=mix(-1.15,1.15,u);
    return V(91*sin(a)*(1+.088*v),135-10*a*a-12*v,-cos(a)*112-(17+48*cos(a))*v)
   },false,1);
   ball(j,denim,0,231,0,8,5,8);
   for(let k=0;k<6;k++){
    const a=k*pi/3;
    cord(j,0x515865,1.4,Array.from({length:12},(_,n)=>{const b=n*1.566/11;return V(99*cos(b)*sin(a),109+123*sin(b)+24*cos(a)*cos(b),-128*cos(b)*cos(a)+9)}),11)
   }
  }
  hairMode=true;
  if(i===0||i===4||kid){
   for(const k of kid?[-1,1]:[1]){
    const bx=kid?79*k:0,by=kid?131:i?57:114,bz=kid?60:116,w=kid?41:53;
    const coil=(a,t,lift)=>{
     const b=(t-.5)*pi,r=a+t*2.8+.14*sin(5*a+t*7),f=w+lift+2.8*sin(5*a+t*9);
     return V(bx+f*sin(r)*cos(b),by+(.9*w+lift)*sin(b)+2.1*sin(r*3),bz+.88*f*cos(r)*cos(b))
    };
    ball(j,hair,bx,by,bz,w*.98,w*.89,w*.86,0,18);
    for(let n=0;n<44;n++){
     const a=n*pi/22,h=2.7+rng()*3.8;
     meta=(p,u,v)=>[a+u*.095,v,0,0];
     grid(j,3,13,strandColor(a,.59+1.03*rng()),(u,v)=>coil(a+.23*(u-.5),v,h*sin(pi*u)))
    }
    meta=null;hairMode=false;
    if(kid){
     ball(j,0xad3126,70*k,105,43,32,12,25,.38*k,16);
     for(const s of [-1,1])cord(j,0xca4431,2.7,[[k*86,106,33],[k*(85+11*s),99,17],[k*(89+19*s),116,18],[k*86,106,33]],11,5)
    }else if(!i)cord(j,0xb19452,2,[[-82,104,112],[0,122,126],[71,140,129]]);
    hairMode=true
   }
  }
  if(bob){
   for(let n=0;n<76;n++){
    const a=1.13+n*.053,fall=8*rng()+11*sin(3*a)+4*sin(8*a);
    const tint=strandColor(a,.65+.68*rng());
    panel(i,6,(p,u,v)=>[a+u*.13,v*.94,smooth((62-p.y)/122)]);
    grid(j,4,14,tint,(u,v)=>{
     const b=a+.15*(u-.5)*(1-.83*v**5)+.047*sin(5*v+a*4);
     const q=scalp(b,.68*(1-v),4.2*sin(pi*u));
     return q.lerp(V((98-16*v**6+4*sin(pi*u))*sin(b),133-183*v+fall*v**4,-117*cos(b)-8*v**3),smooth(v*2.6))
    })
   }
   meta=null
  }
  hairMode=false;
  return {motion:new T.Vector4(),mood:new T.Vector4(),landmarks:new T.Vector4(span,corner,ec,scale)}
 }
 function build([x,z,s,top,trim,pants,hair,style],i){
  const sign=Math.sign(x),skin=[0xedb794,0xeab490,0xf0bd9e,0xca9372,0xe6ad8c,0xce9273,0xdfa684,0xf1c3a7][i];
  const kid=i===2,female=[0,2,4,7].includes(i),older=i===3||i===4;
  const hoodie=i===1||kid||i===6,scarf=i===0||i===4;
  const a=joint(root),hips=joint(a),chest=joint(hips),head=joint(chest,0,.636,-.039);
  const w=[.957,1.028,.93,1.005,1.036,1.114,1.03,.94][i],hem=i===4?-.084:hoodie?-.051:-.077;
  const face=portrait(head,i,skin,hair);
  const seam=C(top).multiplyScalar(.52),edgeTint=C(top).multiplyScalar(1.28),light=0xd7b67e;
  const stripPoints=(a,b,f,n=16)=>Array.from({length:n+1},(_,k)=>f(mix(a,b,k/n)));
  const trimLine=(c,r,from,to,fn,n=10)=>cord(chest,c,r,stripPoints(from,to,fn,n),n,5);
  const jacquard=i===4||i===0,fleece=i===6,zip=hoodie&&i!==6,utility=i===5||i===3||i===7;
  const fabric=jacquard||fleece?3:hoodie?1:2;
  const start=hem+[0,-.009,.031,-.014,-.018,.012,.015,.007][i];
  const rings=[[start,.17*w,.109],[start+.018,.187*w,.125],[.033,.191*w,.13],[.095,.18*w,.12],[.175,(female?.167:.178)*w,.117],[.264,.179*w,.126],[.328,.187*w,.13],[.383,.191*w,.12],[.422,.197*w,.112],[.456,.171*w,.092],[.481,.125*w,.079],[.502,.078,.075],[.514,.05,.045]];
  const fabricColor=C(top);
  // A loose cut at the waist, darts from the armholes, compression against the lap.
  const slack=[.81,1.09,1.27,.89,.73,.91,1.15,.84][i];
  function form(a,v,raise=0){
   const y=mix(start,.514,v),[rw,rd]=section(rings,y),x=sin(a),f=cos(a);
   let r=.0035*sin(8*a+.63*i+4*v)+.0028*cos(5*a-2*v)+.0016*sin(15*a+5*v+i);
   const asym=.017*sin(3*a+.86*i),near=.5+.5*f,side=Math.abs(x);
   r+=.009*crease((y-.084-.042*x-asym)/.021)*(.4+.6*near)
     +.006*crease((y-.038+.034*x+.022*sin(2*a+i))/.013)
     +.009*crease((y-.173+.093*x+.021*cos(5*a+i))/.015)*smooth(x+.6)
     +.008*crease((y-.305+.092*(1-side)+.012*sin(4*a+i))/.014)*side
     +.006*crease((y-.35+.132*(1-side)+.019*sin(a+i))/.015)*side
     +.004*crease((y-.413+.085*(1-side)+.02*x)/.012);
   if(kid||i===4){
    const spacing=kid?.093:.079,offset=y+.009*sin(4*a+i)+.018*x;
    r+=.009*(1-bell((offset-spacing*Math.round(offset/spacing))/.012))
   }
   r*=slack*smooth((v-.01)/.096)*smooth((1-v)/.14);
   const lifted=.009*sin(a+i)*smooth((.21-v)/.19);
   return V(x*(rw+r+raise),y+lifted,-f*(rd+r+raise))
  }
  function tensionAt(p){
   const x=p.x,y=p.y,a=Math.atan2(x,-p.z),skew=.013*sin(4*a+.73*i);
   return slack*(.016*crease((y-.07-.25*x-skew)/.019)+.012*crease((y-.142+.32*x+skew)/.017)
    +.009*crease((y-.217-.41*x)/.018)+.011*crease((y-.294+.41*(.17-Math.abs(x))-skew)/.016))
  }
  const coatMeta=(p,u,v)=>[u*(fabric===3?4:3),v*1.75,tensionAt(p)];
  panel(i,0,coatMeta);
  grid(chest,66,62,(u,v,p)=>{
   const a=2*pi*u,y=p.y,arm=smooth((Math.abs(p.x)-.124)/.06)*bell((y-.32)/.17);
   const shade=.974-.32*arm-.16*bell((y-.455)/.052)-.09*bell((v-.042)/.016);
   return fabricColor.clone().multiplyScalar(shade+.034*sin(i*3+a*9+v*6))
  },(u,v)=>form(u*2*pi,v),true,fabric,true);
  const patch=(dye,a0,a1,b0,b1,raise,flap=0)=>{
   const pt=(u,v)=>form(mix(a0,a1,u),mix(b0,b1,v)-flap*sin(pi*u)*(1-v),raise+.002*sin(pi*u)*sin(pi*v));
   grid(chest,15,32,dye,pt,false,fabric,true);
   trimLine(seam,.00155,0,1,u=>pt(u,0),16);
   for(const u of [.035,.965])trimLine(edgeTint,.00088,0,1,v=>pt(u,v),10);
   return pt
  };
  for(const k of [-1,1]){
   trimLine(seam,.002,.072,.823,v=>form(k*1.51,v,.0015),38);
   trimLine(edgeTint,.0021,.05,1.49,a=>form(k*a,.785+.036*sin(2.5*a+.4),.002),26);
   trimLine(seam,.0018,.05,1.49,a=>form(k*a,.773+.036*sin(2.5*a+.4),.0018),26);
   if(utility&&(i!==3||k===1)){
    patch(C(top).multiplyScalar(.92),.21*k,.84*k,.488,.685,.005,.018);
    const flap=patch(edgeTint,.188*k,.864*k,.622,.69,.011,.031);
    ball(chest,i===3?0x473727:0xb18f5a,...flap(.5,.28).toArray(),.007,.007,.004)
   }
   if(hoodie){
    const pocket=(u,v)=>form(k*(.035+u*(1.031-v*.49)),.111+.258*v,.006+.006*sin(pi*v)*sin(pi*u));
    grid(chest,19,13,C(top).multiplyScalar(1.03),pocket,false,1);
    trimLine(seam,.0038,0,1,v=>pocket(1,v),24);
    trimLine(edgeTint,.002,0,1,v=>pocket(.94,v),24);
    trimLine(edgeTint,.002,0,1,u=>pocket(u,1),15)
   }else{
    trimLine(seam,.006,.14,.373,v=>form(k*(.43+1.23*v),v,.006),24);
    trimLine(edgeTint,.0032,.14,.373,v=>form(k*(.493+1.23*v),v,.008),24)
   }
  }
  trimLine(seam,.002,-pi,pi,a=>form(a,.064,.0025),80);
  if(!fleece){
   patch(C(top).multiplyScalar(.86),-.116,.109,.03,.922,.0075);
   if(!zip){
    for(let n=0;n<6;n++){
     const v=.135+n*.135;
     ball(chest,0x33231b,...form(.025,v,.019).toArray(),.009,.009,.004);
     ball(chest,0xaf8555,...form(.025,v,.022).toArray(),.0057,.0057,.002)
    }
   }else{
    trimLine(0x473729,.0029,.038,.925,v=>form(0,v,.016),78);
    for(const k of [-1,1])trimLine(0xb4aaa0,.001,.04,.92,v=>form(k*.02,v,.018),78);
    const pt=form(0,.84,.016);
    cord(chest,0xb7a181,.0024,[pt,pt.clone().add(V(.006,-.022,-.005)),pt.clone().add(V(-.006,-.022,-.005)),pt],9)
   }
  }
  meta=null;
  knit(chest,C(skin).multiplyScalar(.69),[[.443,.073,.064],[.513,.054,.054,-.013],[.561,.051,.052,-.019],[.616,.068,.074,-.02]],0,28,14,0);
  const collarColor=hoodie?top:trim;
  const collar=knit(chest,collarColor,[[.449,.098,.099],[.477,.102,.092],[.511,.083,.073,-.012],[.526,.062,.062,-.014]],.002,42,16,3);
  trimLine(C(collarColor).multiplyScalar(1.31),.0024,-pi,pi,a=>collar(a,.94,.001),44);
  if(scarf){
   const wool=C(trim);
   function wrap(u,v){
    const a=2*pi*u,fold=.009*sin(v*11+.9*sin(a+.5*i))+.003*cos(5*a+v*7);
    const h=.415+.112*v+.013*sin(a*2+v*3)-.028*cos(a)+.017*sin(a);
    return V((.117-.025*v+fold)*sin(a),h,-(.134-.032*v+fold)*cos(a)-.016)
   }
   panel(i,5,(p,u,v)=>[4*u,v*.65,0]);
   grid(chest,62,26,(u,v)=>wool.clone().multiplyScalar(.77+.22*v+.079*sin(11*v+3*u)),wrap,true,3,true);
   for(const v of [0,1])trimLine(wool,.004,0,1,u=>wrap(u,v),60);
   for(let t=0;t<2;t++){
    const length=(t?.145:.207)*(i===4?.73:1.04);
    function end(u,v){return V((t?-.085:.012)+u*.081+.017*sin(3.6*v+t)-.029*v,.44-length*v+.01*sin(5*u+t),-.171-.01*t+.007*cos(10*u+2*v)-.008*sin(5*v))}
    panel(i,5,(p,u,v)=>[u*.54,v*1.12,smooth((.413-p.y)/length)]);
    grid(chest,22,23,(u,v)=>wool.clone().multiplyScalar(.93+.11*sin(9*u+v*2)-(v>.8&&v<.86?.22:0)),end,false,3);
    for(let k=0;k<18;k++){
     const p=end((k+.3)/18,1);cord(chest,trim,.00145,[p,p.clone().add(V(.003,-.013,0)),p.clone().add(V(.008*rng(),-.018-.017*rng(),.002))],4,4)
    }
   }
  }else if(hoodie){
   const hood=(u,v)=>{
    const a=(u-.5)*3.91;
    return V((.051+.092*Math.sqrt(v))*sin(a),.257+.224*v+.031*sin(a*1.7)*v+.011*sin(a*3+v*8),.104+(.021+.08*v)*cos(a)+.033*sin(v*pi)-.066*v**5)
   };
   grid(chest,38,23,C(top).multiplyScalar(.76),hood,false,1);
   trimLine(edgeTint,.007,0,1,u=>hood(u,1),38);
   for(const k of [-1,1]){
    const cordColor=i===6?0x98a892:trim;
    panel(i,7,(p,u,v)=>[u,v,smooth((.465-p.y)/.158)]);
    const pit=V(k*.061,.472,-.093),tail=V(k*(k>0?.04:.05),.312+.021*k,-.161);
    ball(chest,0x615449,...pit.toArray(),.007,.008,.004);
    cord(chest,cordColor,.0037,[pit,V(k*.057,.448,-.128),V(k*.049,.396,-.155),tail],17,7);
    ball(chest,0x8e8377,...tail.toArray(),.004,.011,.004)
   }
  }else{
   for(const k of [-1,1]){
    const lapel=(u,v)=>form(k*(.075+.74*u+.29*(1-v)),.786+.138*v+.052*u-.034*sin(pi*u)*(1-v),.013+.017*u*(1-v)+.009*sin(pi*v));
    grid(chest,17,13,edgeTint,lapel,false,2);
    trimLine(seam,.0019,0,1,u=>lapel(u,.025),18)
   }
  }
  meta=null;
  if(i===6||i===7){
   panel(i,0,coatMeta);trimLine(i===6?0x2a2725:0x6c4d34,.014,-1.24,1.28,t=>form(t,.466-.333*t,.027),64);
   trimLine(0x563f2c,.016,1.26,4.89,t=>form(t,.04+.89*(t-1.26)/3.63,.022),32);
   cord(chest,0x563f2c,.016,[form(-1.24,.879,.018),V(-.116,.505,0),form(4.89,.93,.022)],9);
   meta=null;const bag=joint(chest,.192,.034,.004);bag.rotation.y=1.33;knit(bag,0x50372c,[[-.105,.086,.031],[-.094,.132,.044],[.065,.124,.044],[.082,.103,.034],[.085,.015,.008]],.001,20,12);cord(bag,0x91634a,.005,[[-.106,-.013,.021],[0,-.028,.05],[.106,-.013,.021]],12);ball(bag,light,0,-.025,.051,.012,.016,.005)
  }
  ball(hips,pants,0,-.008,0,.184,.086,.108,0,16);
  const arms=[],legs=[];
  for(const k of [-1,1]){
   const thigh=joint(hips,k*.088,0,0),shin=joint(thigh,0,-.447,0),foot=joint(shin,0,-.422,0);
   tailoredLimb(thigh,shin,hips,k,i,pants,true);
   const shoe=older?0x312727:i===7?0xd9d2bf:0x33383a,sole=older?0x211e1e:0xb8ab95;
   knit(foot,sole,[[-.086,.057,.131,-.051],[-.08,.065,.145,-.053],[-.064,.065,.145,-.053],[-.056,.061,.139,-.05]],.0002,24,6);
   knit(foot,shoe,[[-.064,.063,.143,-.052],[-.033,.064,.139,-.051],[-.01,.061,.107,-.026],[.027,.056,.085,-.008],[.051,.055,.071],[.054,.05,.06]],.0007,26,12);
   if(!older)for(let l=0;l<4;l++){
    const y=-.014+l*.012,z=-.133+l*.0135;
    cord(foot,0xe4d7bf,.0026,[[-.032,y,z+.006],[0,y+.007,z-.009],[.031,y+.003,z+.005]],4)
   }
   legs.push({k,thigh,shin,foot});
   const upper=joint(chest,k*.169*w,.412,0),lower=joint(upper,0,-.289,0),hand=joint(lower,0,-.284,0);
   tailoredLimb(upper,lower,chest,k,i,top,false);
   ball(lower,skin,0,-.286,0,.031,.043,.034);
   ball(hand,C(skin).multiplyScalar(.91),0,-.043,0,.024,.059,.042,0,14);
   ball(hand,skin,-k*.015,-.043,-.025,.018,.037,.021);
   const fingers=[];
   for(let l=0;l<4;l++){
    const length=[.074,.081,.075,.061][l],f=joint(hand,0,-.075+l*.001,(l-1.5)*.0185);
    cord(f,skin,t=>.0096-.0021*t,[[0,0,0],[0,-length*.41,0],[-k*.003,-length*.73,0],[-k*.009,-length,0]],5,7);
    ball(f,skin,-k*.009,-length,0,.0078,.009,.0076,0,7);
    ball(f,C(skin).lerp(C(0xfccdc1),.32),-k*.001,-length+.005,0,.0014,.0075,.0051,0,7);
    fingers.push(f)
   }
   cord(hand,skin,t=>.015-.005*t,[[-k*.007,-.026,-.02],[-k*.021,-.053,-.048],[-k*.035,-.083,-.049]],6,8);
   ball(hand,skin,-k*.035,-.083,-.049,.0096,.012,.01);
   arms.push({k,upper,lower,hand,fingers})
  }
  // First fill outer places, approaching each bench from the front.
  const edge=z-.56, aisle=sign*(.49+i%3*.077);
  const path=new T.CatmullRomCurve3([[sign*2.65,15.7],[sign*.68,14.7],[sign*.34,13.6],[sign*.34,11.65],[aisle,7.3],[aisle,1],[aisle,edge+1],[sign*1.16,edge],[x,edge]].map(([u,v])=>new T.Vector3(u,0,v)));
  path.arcLengthDivisions=360;
  return {drape:new T.Vector4(),tension:new T.Vector4(),face,a,hips,chest,head,arms,legs,x,z,s,sign,path,edge,len:path.getLength(),speed:1.68-(i%3)*.036,delay:i*1.47,step:0}
 }
 function create(){
  if(people.length)return;
  data.forEach((r,i)=>people.push(build(r,i)));
  finishMesh()
 }
 let time=-1,cheer=-1;
 const lines=[[1.57,0,-.4,1],[4.72,1,.4,1],[7.8,2,-.32,1],[11.35,3,.45,1],[15.2,4,-.35,1]];
 const calls=[[0,5,-.6,1],[.26,6,.53,1],[.85,7,.12,1],[1.88,12,.42,1],[2.28,8,-.55,1]];
 const env=(window.Neighbors57||[]).map(d=>d.lip);
 // Secondary lip shapes in source time, gated by the new recording's envelope.
 const shapes=[
  [[.15,-.6],[.43,-.7],[1.15,.4],[1.95,-.7]],
  [[.16,.9],[.38,2],[.86,-.6],[1.47,2],[1.65,.93],[1.93,2],[2.27,2]],
  [[.1,.83],[.46,-.38],[.77,.78],[1.79,.92],[2.43,-.44],[2.84,.65]],
  [[.19,-.74],[.55,2],[.82,-.42],[1.87,.32],[2.06,2],[2.38,-.53]],
  [[.2,.98],[1.21,-.46],[1.95,2],[2.81,.6],[3,2]],
  [[.17,.51],[.38,-.55]],[[.19,.5],[.46,-.68]],[[.06,2],[.21,.63],[.63,-.75]],
  [[.2,-.69],[.47,-.6],[.74,-.49]],[],[],[],[[.16,.53],[.53,.61]]
 ];
 const speakers=[0,1,3,2,4],cheering=[6,2,5,1,0];
 let playing=[];
 function line(n,i,pan,rate,vol,when,clock){
  const source=audio.neighbor(n,pan,rate,vol);
  if(env[n])playing.push({n,i,when,clock,rate,source})
 }
 function act(p,i,sit,walk,clap,blink){
  let gap=0,purse=0,wide=0,talk=0,stress=0;
  const cheerUp=cheer<0?0:smooth(cheer*3)*(1-smooth((cheer-4.5)/1.4));
  for(const q of playing){
   if(i!==q.i)continue;
   const dt=q.elapsed;
   if(dt<0||dt>env[q.n].length*.02)continue;
   const u=dt*50,at=Math.floor(u),a=env[q.n];
   const energy=mix(a[at]||0,a[at+1]||0,u-at)*.01;
   let close=0;
   for(const [t,k]of shapes[q.n]){
    const w=Math.exp(-(((dt-t)/(k===2?.043:.104))**2));
    if(k===2)close=Math.max(close,w);else if(k>0)purse=Math.max(purse,k*w);else wide=Math.max(wide,-k*w)
   }
   const emph=q.clock==='cheer'?1.21:.87;
   gap=clamp(energy*emph*(1-.91*close)*(1-.29*purse));
   stress=Math.min(1,(a[at-2]||0)*.011);
   talk=smooth(dt/.16)*(1-smooth((dt-(a.length*.02-.19))/.19))
  }
  const smile=clamp(.055+.11*(1+sin(i*12))+.12*talk+cheerUp*(.47+.22*sin(i*4))+.22*gap);
  const nod=sin(time*6.4+i)*.043*talk+.056*stress;
  const glance=(at,end)=>smooth((time-at)/.56)*(1-smooth((time-end)/.64));
  const look=[-.55*glance(2.4,4.3),.42*glance(4.33,6.3),-.46*glance(10.97,12.44),.35*glance(7.77,9.59),-.5*glance(14.63,16.42),.33*glance(12.4,14.6),.26*glance(12.23,14.16),-.32*glance(14.9,15.8)][i];
  const b=smooth(blink)+.13*cheerUp;
  p.face.motion.set(gap,purse*clamp(gap*4),smile,clamp(b));
  p.face.mood.set(wide*clamp(gap*3),.41*stress+.54*cheerUp+.13*sin(1.8*time+i),2.83*look+sin(Math.floor(time*1.34+i)*4)*.92,.94*sin(Math.floor(time*.85+i)));
  p.head.rotation.y+=look+.09*clap*sin(time*3.15+i);
  p.head.rotation.x+=nod+.05*cheerUp+.021*sin(2.24*time+i);
  p.head.rotation.z=.035*sin(1.17*time+i)+.096*look-.027*stress;
  p.chest.rotation.y+=.27*look+.031*cheerUp*sin(i+time*3.2);
  p.chest.rotation.x+=.012*stress+.014*sin(time*2.21+3*i)+.035*cheerUp;
  p.chest.rotation.z=.014*sin(1.43*time+i)+.015*walk*sin(time*5.23);
  return talk
 }
 function pose(p,i){
  const {a,hips,chest,head,arms,legs,x,z,s,sign,path,len,speed,delay}=p;
  const t=time-delay,d=clamp(t*speed/len),tail=t-len/speed,pos=path.getPointAt(d),dir=path.getTangentAt(d);
  const turn=smooth((tail+.15)/.89),sit=smooth((tail-.72)/1.17),back=smooth((tail-.52)/1.28);
  const walk=smooth(t*4)*(1-smooth((tail+.23)/.64)),phase=pi*t*speed/.635;
  const clap=cheer>=0?smooth((cheer-i*.04)*2.7)*(1-smooth((cheer-3.35)/1.95)):0;
  const beat=cos(cheer*(9+i*.36)-i);
  a.position.set(pos.x,0,pos.z+(z-p.edge-.027)*back);
  a.rotation.y=Math.atan2(-dir.x,-dir.z)*(1-turn)+turn*sign*.255;
  a.scale.setScalar(t<0?.00001:s);if(t<0)a.position.y=-5;
  const over=Math.max(0,1-Math.abs(pos.z-12.15)/.66);
  const level=.019+.187*over;
  hips.position.y=(.955-(.031+.026*cos(2*phase))*walk+level/s)*(1-sit)+(.545/s+.086)*sit;
  hips.position.x=.022*walk*sin(phase);
  const lean=[.016,.058,.069,.127,.09,.062,.008,.04][i];
  chest.rotation.x=-.038-.27*sin(sit*pi)-lean*sit+.011*sin(time*2+i)-clap*.052;
  chest.rotation.y=.086*sin(phase)*walk+.038*sin(i*7+time*.87)*sit;
  const turnHead=smooth((tail+.47)/.71);
  head.rotation.y=.056*sin(time*1.33+i*4)+(1-turnHead)*sin(.96*time+i)*.132+turnHead*sign*(Math.atan2(Math.abs(x),z+7)-.255)*.73;
  head.rotation.x=.053+.021*sin(2*time+i)+(.147+lean)*sit+.033*clap*beat;
  const blink=(time+i*.91)%(3.7+.146*i);
  const talking=act(p,i,sit,walk,clap,Math.exp(-(((blink-.15)/.059)**2)));
  let seatDrop=0;
  for(const {k,thigh,shin,foot}of legs){
   // Solve knee bend against stance and swing targets.
   const q=((phase/pi+(k>0?0:1))%2+2)%2,v=clamp(q-1),lift=sin(v*pi)**2;
   const stride=(q<1?.294-.588*q:.588*smooth(v)-.294)*walk;
   const y=.086+level/s+walk*lift*(.114+.099*over);
   const dy=hips.position.y-y,dst=Math.min(.8689,Math.hypot(dy,stride));
   const bend=Math.acos(clamp((dst*dst-.447**2-.422**2)/(2*.447*.422)))*walk;
   const pitch=Math.atan2(stride,dy)+Math.atan2(.422*sin(bend),.447+.422*cos(bend));
   const shift=(i===2?.15*sin(3.57*time+k)+.07:.034*i%.082)+.02*k;
   const flex=Math.min(i===2?.106:.29,Math.asin(clamp((.545/s-.019/s-.422*cos(shift))/.447)));
   seatDrop=flex;
   thigh.rotation.x=mix(pitch,pi/2-flex,sit);
   shin.rotation.x=mix(-bend,-pi/2+flex+shift,sit);
   thigh.rotation.z=k*(.014+.055*sit);foot.rotation.x=-shin.rotation.x-thigh.rotation.x;
   foot.rotation.y=-k*(.073+.087*sit)
  }
  for(const {k,upper,lower,hand,fingers}of arms){
   const wave=Math.abs(sin(clapPhase(cheer,i)*pi))**1.44;
   const swing=-k*cos(phase)*walk;
   const target=V(k*(.234+.011*cos(i)), -.128+.032*Math.abs(swing),-.073-.169*swing);
   const reachKnee=.245+.032*cos(i*4+k);
   const height=.121+(lean+.019-Math.tan(seatDrop))*reachKnee;
   target.lerp(V(k*(.103+.009*sin(i)),height+.003*k,-reachKnee),sit);
   const gesture=(i===0&&k===1||i===3&&k===-1||i===2&&k===1)?talking*(1-sit):0;
   target.lerp(V(k*.263,.23+.051*sin(time*6+i),-.29),gesture*.84);
   target.lerp(V(k*(.025+(.111+.024*sin(i))*wave)+.024*sin(time*2.7+i),.331+.028*sin(i)+.004*k+.033*sin(time*4+i),-.368+.045*wave),clap);
   const reach=target.sub(upper.position),l=Math.min(.572,reach.length());reach.normalize();
   const pole=V(k*(.25+.43*clap),-.85,.6);pole.addScaledVector(reach,-pole.dot(reach)).normalize();
   const u=(l*l+.289**2-.284**2)/(2*l),elbow=reach.clone().multiplyScalar(u).addScaledVector(pole,Math.sqrt(Math.max(0,.289**2-u*u)));
   const down=V(0,-1,0),fore=reach.multiplyScalar(l).sub(elbow).normalize();
   upper.quaternion.setFromUnitVectors(down,elbow.normalize());
   lower.quaternion.copy(upper.quaternion).invert().multiply(new T.Quaternion().setFromUnitVectors(down,fore));
   const aim=V(-k*.06,-1,-.12-.25*swing).lerp(V(-k*.15,.18,-1),gesture).lerp(V(-k*.116,-.075-seatDrop+lean,-1),sit).lerp(V(-k*.019,.84,-.71),clap).normalize();
   const basis=V(1,0,0),up=aim.negate(),depth=basis.clone().cross(up).normalize();
   basis.crossVectors(up,depth);
   hand.quaternion.copy(lower.quaternion).invert().multiply(upper.quaternion.clone().invert()).multiply(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(basis,up,depth)));
   hand.rotateY(k*(1.41*sit*(1-clap)+gesture*.83));
   fingers.forEach((f,n)=>{f.rotation.z=-k*(.14+.071*n+.04*swing)*(1-.68*sit)*(1-.8*clap)+.038*sin(time*4+n+i)*gesture;f.rotation.x=(1.5-n)*(.05+.037*clap*wave+.019*gesture)})
  }
  // Bend angles drive compression on the inside of the joint. Use the same pose for stills and replay.
  const flexOf=j=>clamp((1-Math.abs(j.quaternion.w))*3.2);
  p.tension.set(flexOf(arms[0].lower),flexOf(arms[1].lower),flexOf(legs[0].shin),flexOf(legs[1].shin));
  const swingL=flexOf(arms[0].upper),swingR=flexOf(arms[1].upper);
  p.drape.set(clamp(.71*sit+Math.abs(chest.rotation.x)*1.58),swingL,swingR,
   .82*walk*sin(phase-.73)+.44*clap*sin(cheer*6.4+i)+.65*head.rotation.y+.36*sin(sit*pi));
  if(walk>.6&&Math.floor(phase/pi)>p.step){p.step=Math.floor(phase/pi);audio.ambient('step',sign*.32,.57)}
 }
 function clapPhase(t,i){return t*(2.48+i*.112)+.077*sin(t*4+i)-i*.22}
 function tick(dt){
  if(time<0)return;
  const last=time;time+=dt;
  lines.forEach(([at,n,pan,rate],i)=>{if(last<at&&time>=at)line(n,speakers[i],pan,rate,.5,at,'talk')});
  if(cheer>=0){
   const prev=cheer;cheer+=dt;
   calls.forEach(([at,n,pan,rate],i)=>{if(prev<=at&&cheer>at)line(n,cheering[i],pan,rate,.74,at,'cheer')});
   for(let i=0;i<8;i++){
    const taper=smooth((cheer-i*.04)*2.7)*(1-smooth((cheer-3.35)/1.95));
    if(taper>.76&&Math.floor(clapPhase(prev,i))!==Math.floor(clapPhase(cheer,i)))audio.ambient('clap',i*.21-.73,taper*(.55+Math.random()*.38))
   }
  }
  playing=playing.filter(q=>{q.elapsed=q.source?q.source():((q.clock==='cheer'?cheer:time)-q.when)*q.rate;return q.elapsed<env[q.n].length*.02});people.forEach(pose);root.updateMatrixWorld(true);
 }
 function start(seated=false){
  playing=[];create();time=seated?32:0;cheer=-1;root.visible=true;tick(0)
 }
 function reset(){playing=[];time=cheer=-1;root.visible=false;audio.quiet();people.forEach(p=>p.step=0)}
 function rehearse(i){
  const n=speakers.indexOf(i);
  if(n<0)return;
  const [,id,pan,rate]=lines[n];line(id,i,pan,rate,.58,time,'talk')
 }
 return {start,reset,tick,rehearse,get active(){return time>=0},get arriving(){return time>=0&&time<14.25},get time(){return time},
  ovation(){playing=[];cheer=0},people}
};

;

// finale.js
'use strict';
window.CourtFilm=function({camera,scene,renderer,lane,audio,guests,player,lights}){
 const T=THREE,$=s=>document.getElementById(s),clamp=x=>Math.max(0,Math.min(1,x)),S=(x,a,b)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
 const {sin,cos,PI}=Math;
 let state=null,images=null;
 function preload(){
  if(images)return;
  images=['flood','dawn'].map(name=>{const i=new Image();i.src='assets/'+name+'57.png';return i})
 }
 function start(kind,finish){
  preload();const first=kind==='entry';
  const wrap=document.createElement('section');wrap.id='film57';
  wrap.innerHTML='<canvas></canvas><div class="wash"></div><div class="sub" role="status"></div><button>跳过　››</button>';
  document.body.appendChild(wrap);document.body.classList.add('reel57');
  const canvas=wrap.querySelector('canvas'),stage=$('stage51');
  if(!first)stage.classList.add('in57');
  const view=camera.clone(false);
  state={first,finish,wrap,stage,view,canvas,g:canvas.getContext('2d'),sub:wrap.querySelector('.sub'),wash:wrap.querySelector('.wash'),time:0};
  wrap.querySelector('button').onclick=end;
  if(document.pointerLockElement)document.exitPointerLock?.();
  player.root.visible=false;tick(0,performance.now())
 }
 function end(){
  const f=state;if(!f)return;
  state=null;f.wrap.remove();document.body.classList.remove('reel57');
  f.stage.classList.remove('in57');f.stage.style.transform='';f.stage.style.opacity='';
  if(!f.first)audio.quiet();
  f.finish()
 }
 function frame(f,t){
  const {canvas:c,g}=f,w=Math.round(Math.min(innerWidth*devicePixelRatio,1920)),h=Math.round(w*innerHeight/innerWidth);
  if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  g.clearRect(0,0,w,h);g.fillStyle='#0f1727';g.fillRect(0,0,w,h);
  function plate(i,opacity,k,anchor){
   const p=images[i];if(!p.naturalWidth)return;
   const scale=Math.max(w/p.naturalWidth,h/p.naturalHeight)*k;
   const W=p.naturalWidth*scale,H=p.naturalHeight*scale;
   g.globalAlpha=opacity;g.drawImage(p,(w-W)*anchor,(h-H)*.41,W,H);g.globalAlpha=1
  }
  const ebb=S(t,6.7,8.35),storm=1-ebb;
  if(storm>0)plate(0,1,1.19-.17*S(t,.6,8),.19+.59*S(t,1,7.6));
  if(ebb)plate(1,ebb,1+.114*S(t,7,14.2),.69);
  // Wind-driven rain, ballistics for breaking spray, warm pollen after the storm.
  g.save();g.scale(w/1600,h/900);g.globalCompositeOperation='lighter';
  if(storm>0){
   for(let i=0;i<280;i++){
    const a=i*.4683%1,dy=(i*193+t*(670+a*680))%1040-65,x=(i*73.86-dy*.48+1800)%1800-90;
    g.strokeStyle='rgba(188,217,250,'+storm*(.055+.175*a)+')';g.lineWidth=.6+a;g.beginPath();g.moveTo(x,dy);g.lineTo(x-5-9*a,dy+10+18*a);g.stroke()
   }
   for(let i=0;i<290;i++){
    const life=(t*(.51+.27*sin(i))+.618*i)%1,r=i*14.369%1,v=290+r*520;
    const x=(i%2?1450:720)+170*sin(i*32)-life*(90+180*r),y=705-110*cos(i*.26)-v*life+880*life*life;
    g.fillStyle='rgba(173,214,237,'+(.67*storm*sin(PI*life))+')';
    g.beginPath();g.arc(x,y,.8+2.3*r,0,2*PI);g.fill()
   }
   const flash=.35*Math.exp(-((t-2.44)**2)*42)+.13*Math.exp(-((t-2.77)**2)*75);
   g.fillStyle='rgba(166,196,255,'+flash+')';g.fillRect(0,0,1600,900)
  }
  for(let i=0;i<150;i++){
   const x=(i*431+1920-t*27)%1660,y=860-(i*97+t*(23+12*cos(i)))%900;
   g.fillStyle='rgba(255,193,100,'+ebb*(.27+.26*sin(i+3*t))+')';g.beginPath();g.arc(x,y,1.1+.9*sin(i),0,2*PI);g.fill()
  }
  g.restore()
 }
 function tick(dt,now){
  const f=state;if(!f)return;
  const {view,first,stage,canvas,sub,wash}=f;
  const old=f.time,t=f.time+=dt;
  const at=v=>old<v&&t>=v;
  let subtitle='',world=false;
  view.aspect=innerWidth/innerHeight;
  if(first){
   world=true;canvas.hidden=true;
   wash.style.opacity=Math.max(1-S(t,0,.62),S(t,18.15,18.96));
   const u=S(t,0,5.35),v=S(t,4.17,10.3),seat=S(t,9.2,15.2);
   view.position.set(-1.95+u*.72-2.86*v+3.64*seat,1.39+.62*u+.98*v-.92*seat,8.15-5.66*u-8.44*v);
   view.lookAt(0,1.25-.16*v+.06*seat,13.24-5.47*u-8.21*v-2.01*seat);view.fov=47+v*15+seat*17;
   if(t>10.28){
    const settle=S(t,10.28,18.95);
    view.position.set(2.24-1.93*settle,2.53+.64*settle,4.32-2.7*settle);
    view.lookAt(0,1.18,-3.6);view.fov=73
   }
   wash.style.opacity=Math.max(+wash.style.opacity,1-S(Math.abs(t-10.28),0,.42));
   // Match the walkers' forward motion while keeping the camera independent of footfall.
   const inset=(a,b,id,dx,dz,h)=>{
    if(t<a-.15||t>b+.15)return;
    wash.style.opacity=Math.max(+wash.style.opacity,.94*(1-S(Math.min(Math.abs(t-a),Math.abs(t-b)),0,.15)));
    if(t<a||t>b)return;
    const p=guests.people[id],u=S(t,a,b),x=p.a.position.x,z=p.a.position.z;
    const eye=1.56*p.s+.17*(1-S(Math.abs(z-12.15),0,.85));
    view.position.set(x+dx*(1.08-u*.24),eye+h,z-dz-.18*u);
    view.lookAt(x+.12*dx,eye-.084,z);view.fov=30+3*u
   };
   inset(4.67,7.48,1,-.56,1.27,.012);
   inset(11.17,14.12,2,.43,1.2,.154);
   subtitle=t<1.57?'':t<4.7?'街坊　　快进来，今儿个唱什么戏呀？':t<7.78?'水漫金山！咱们坐前排吧。':t<11.32?'我小时候，也在这院儿里听过戏。':t<14.96?'那条白蛇，真是用一张皮子刻的？':'嘘，灯亮了，等着瞧吧。'
  }else{
   const enter=S(t,0,1.84);
   stage.style.transform='scale('+(1+.63*enter)+')';stage.style.opacity=1-enter;
   canvas.style.opacity=S(t,.36,1.82)*(1-S(t,13.5,15.14));canvas.hidden=t>=15.2;
   if(!canvas.hidden)frame(f,t);
   if(at(.25)||at(2.47)||at(4.3)||at(6.1))audio.ambient('water',sin(t)*.66,t>6?.52:1);
   if(at(2.55))audio.ambient('storm');
   if(at(3.1))audio.neighbor(9,.3,1,1.12);
   if(at(7.32))audio.neighbor(10,-.23,1,1.1);
   if(at(11.48))audio.neighbor(11,-.15,1,1.1);
   subtitle=t<2.98?'':t<5.94?'小青　　姐姐，寺又高了一丈！':t<7.24?'':t<11.36?'白素贞　　小青，收了水吧。莫再伤了百姓。':t<14.91?'官人，断桥上，我等你。':'';
   if(at(15.32)){audio.hit(1);guests.ovation()}
   if(t>13.32){
    // Match the fade to the gauze, then hold a seated-height view of the applause.
    world=true;
    if(t<15.32){
     view.position.set(0,1.55,-4.68);view.lookAt(0,2.22,-7);view.fov=51
    }else if(t<18.6){
     const beat=S(t,15.32,18.6);
     view.position.set(-1.7-.33*beat,1.49,-6.48-.27*beat);
     view.lookAt(-2.87-.27*beat,1.063,-4.49);view.fov=35+beat*2
    }else{
     view.position.set(0,1.55,.52);view.lookAt(0,1.91,-7);view.fov=53;
     if(t>18.94&&t<21.43)subtitle='一方影窗，一院灯火。'
    }
    wash.style.opacity=Math.max(S(t,21.21,22.08),.98*(1-S(Math.min(Math.abs(t-15.32),Math.abs(t-18.6)),0,.26)))
   }
  }
  if(sub.textContent!==subtitle)sub.textContent=subtitle;
  if(world){
   view.updateProjectionMatrix();view.updateMatrixWorld();
   // The stage and sky listen to the gameplay camera; lend it the shot pose for one frame.
   const pos=camera.position.clone(),q=camera.quaternion.clone();
   camera.position.copy(view.position);camera.quaternion.copy(view.quaternion);
   lane.tick(now);lights(now);renderer.render(scene,view);
   camera.position.copy(pos);camera.quaternion.copy(q)
  }
  if(t>=(first?19:22.12))end()
 }
 return {start,end,tick,preload,get active(){return !!state},get time(){return state?.time}}
};

;

// game.js
'use strict';
(() => {
const $ = id => document.getElementById(id);
if (!window.THREE) {CourtBoot.fail("三维引擎未载入，请重新载入。"); $('panel').innerHTML='<h2>三维库未加载</h2><p>请完整解压项目，保留 vendor 文件夹后重新打开。</p>'; return; }
const SAVE_KEY='shadow-courtyard-v1';
const fresh=()=>({chorus:false,recite:false,blade:false,palette:false,bowl:false,stepAct:false,tear:false,tune:false,mirror:false,thread:false,shaft:false,cloud:false,tide:false,waveRig:false,letterRead:false,eastDoor:false,westDoor:false,laneScript:false,laneVoice:false,gateClosed:false,head:false,body:false,arms:false,scenery:false,assembled:false,performed:false,shelfMoved:false,tinOpen:false,keyFound:false,drawerUnlocked:false,drawerOpen:false,clothLifted:false,bookLeafFound:false});
let progress=fresh(), saveAvailable=true;
try { const raw=JSON.parse(localStorage.getItem(SAVE_KEY)||'null'); if(raw && raw.version===1) for(const key of Object.keys(progress)) progress[key]=raw[key]===true; } catch { saveAvailable=false; }
if(!progress.waveRig&&progress.performed&&progress.assembled&&progress.scenery){
 // Preserve a completed v0.49 performance and its replay.
 progress.thread=progress.cloud=progress.shaft=progress.tide=progress.waveRig=true;
}
if(!progress.waveRig)progress.scenery=false;
if(!progress.head||!progress.body||!progress.arms) progress.assembled=false;
if(!progress.assembled||!progress.scenery) progress.performed=false;
let scene, renderer, camera;
try {
 scene=new THREE.Scene(); scene.background=new THREE.Color('#7b8c9e'); scene.fog=new THREE.Fog('#9d9994',102,248);
 renderer=new THREE.WebGLRenderer({canvas:$('world'),antialias:!CourtBoot.slim}); renderer.setPixelRatio(Math.min(devicePixelRatio,CourtBoot.slim?.8:1.5,Math.sqrt((CourtBoot.slim?960000:3000000)/(innerWidth*innerHeight)))); renderer.setSize(innerWidth,innerHeight); renderer.shadowMap.enabled=!CourtBoot.slim; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.12;
 camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.08,260); camera.position.set(0,1.65,11.5); camera.rotation.order='YXZ';
} catch { CourtBoot.fail('无法创建 WebGL 画面。请启用浏览器图形加速，或尝试低负载模式。');$('panel').innerHTML='<h2>无法启动三维场景</h2><p>请在支持 WebGL 的桌面浏览器中打开，并启用硬件加速。</p>'; return; }
const sightBlockers=[], colliders=[], stations=[], keys=new Set(); let paceForward=0,paceSide=0;let yaw=0,pitch=0,drag=false,lastX=0,lastY=0,active=null,started=false,performanceTime=-1;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mat=(c,extra={})=>new THREE.MeshStandardMaterial({color:c,roughness:.88,...extra});
function texture(kind) {
 const c=document.createElement('canvas'); c.width=c.height=256;const g=c.getContext('2d');
 g.fillStyle=kind==='wood'?'#594030':kind==='roof'?'#484b48':'#8c8b80';g.fillRect(0,0,256,256);
 if(kind==='wood'){for(let n=0;n<80;n++){g.strokeStyle=`rgba(25,15,8,${.03+n%5*.018})`;g.beginPath();g.moveTo(n*3.7,0);g.bezierCurveTo(n*3.7+8,80,n*3.7-7,150,n*3.7,256);g.stroke();}}
 else {const h=kind==='roof'?256:32,w=kind==='roof'?24:64;for(let y=0;y<256;y+=h)for(let x=-w;x<256;x+=w){const xx=x+(y/h%2)*w/2;g.strokeStyle='#4d504943';g.lineWidth=2;g.strokeRect(xx,y,w,h);g.fillStyle=`rgba(255,247,220,${((x+w+y)%11)/90})`;g.fillRect(xx+2,y+2,w-4,h-4);}}
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(kind==='wood'?1:6,kind==='wood'?1:6);return tex;
}
const wood=window.CourtyardDetails.materials.wood,brick=window.CourtyardDetails.materials.brick,roofmat=mat('#6b706f',{map:window.CourtyardDetails.maps.stone}),red=window.CourtyardDetails.materials.red,stone=window.CourtyardDetails.materials.stone,gold=mat('#a58248',{metalness:.3}),paper=mat('#f1dfba',{map:window.CourtyardDetails.maps.cloth,side:THREE.DoubleSide,emissive:'#dbac64',emissiveMap:window.CourtyardDetails.maps.cloth,emissiveIntensity:.42});
function box(x,y,z,w,h,d,m,solid=false){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);if(m===brick){const uv=o.geometry.attributes.uv,n=o.geometry.attributes.normal;for(let i=0;i<uv.count;i++){const horizontal=Math.abs(n.getX(i))>.5?d:w;uv.setXY(i,uv.getX(i)*horizontal/1.7,uv.getY(i)*(Math.abs(n.getY(i))>.5?d:h)/1.25);}}o.castShadow=true;o.receiveShadow=true;scene.add(o);if(solid){colliders.push({x,z,w,d});if(h>2)sightBlockers.push({x,z,w,d});}return o;}
function cylinder(x,y,z,r,h,m){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,12),m);o.position.set(x,y,z);o.castShadow=true;scene.add(o);return o;}
function wallX(x,z,w){box(x,1.7,z,w,3.4,.25,brick,true);box(x,3.4,z,w+.15,.16,.4,stone);}
function wallZ(x,z,d){box(x,1.7,z,.25,3.4,d,brick,true);box(x,3.4,z,.4,.16,d+.15,stone);}
function roof(x,z,w,d){const shape=new THREE.Shape();shape.moveTo(-d/2,0);shape.lineTo(0,d===2?.65:1.25);shape.lineTo(d/2,0);shape.lineTo(d/2,-.12);shape.lineTo(0,d===2?.48:1.08);shape.lineTo(-d/2,-.12);const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:w,bevelEnabled:false}),roofmat);mesh.rotation.y=Math.PI/2;mesh.position.set(x-w/2,3.55,z);mesh.castShadow=true;scene.add(mesh);box(x,d===2?4.18:4.78,z,w+.2,.12,.16,stone);}
function roofWing(x){const before=scene.children.length;roof(0,0,16.8,5.8);const g=new THREE.Group();scene.children.slice(before).forEach(o=>g.add(o));g.rotation.y=Math.PI/2;g.position.set(x,0,1);scene.add(g);}
function sign(text,x,y,z,angle=0,width=2.4){const c=document.createElement('canvas');c.width=768;c.height=192;const g=c.getContext('2d');g.fillStyle='#39291d';g.fillRect(0,0,768,192);g.strokeStyle='#a57a45';g.lineWidth=6;g.strokeRect(12,12,744,168);g.font='64px KaiTi, serif';g.fillStyle='#f4dca7';g.textAlign='center';g.textBaseline='middle';g.fillText(text,384,98);const mesh=new THREE.Mesh(new THREE.PlaneGeometry(width,width/4),new THREE.MeshBasicMaterial({map:(()=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})(),side:THREE.DoubleSide}));mesh.position.set(x,y,z);mesh.rotation.y=angle;scene.add(mesh);}
const lights=window.courtyardLighting(scene,camera);
function table(x,z,w=2,d=1){box(x,.87,z,w,.15,d,wood,true);for(const dx of [-w/2+.12,w/2-.12])for(const dz of [-d/2+.12,d/2-.12])box(x+dx,z< -7?.47:.43,z+dz,.1,z< -7?.78:.86,.1,wood);}
function station(id,name,x,z){const marker=new THREE.Mesh(new THREE.SphereGeometry(.035,12,8),new THREE.MeshStandardMaterial({color:'#ffd594',emissive:'#e29842',emissiveIntensity:.6}));marker.userData.dynamic=true;marker.visible=false;marker.position.set(x,1.14,z);scene.add(marker);stations.push({id,name,x,z,marker});}
function ornament(x,z){box(x,.2,z,1.3,.4,1.3,stone,true);box(x,.42,z,1.15,.05,1.15,mat('#524735'));for(let i=0;i<7;i++){const a=i*2.4;cylinder(x+Math.cos(a)*.35,.9+i*.08,z+Math.sin(a)*.35,.035,1+i*.1,wood);for(let j=0;j<3;j++){const leaf=new THREE.Mesh(new THREE.SphereGeometry(.23,7,5),mat(i%2?'#60654a':'#78805a'));leaf.scale.set(1,.25,2);leaf.position.set(x+Math.cos(a)*.5,1+j*.25+i*.07,z+Math.sin(a)*.5);leaf.rotation.z=a;scene.add(leaf);}}}
scene.add(new THREE.HemisphereLight('#bfcede','#696156',1.55));const sun=new THREE.DirectionalLight('#ffd0a0',1.65);sun.position.set(-12,14,-52);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:90});sun.shadow.bias=-.0004;scene.add(sun);
box(0,-.15,0,25,.3,27,mat('#514c42',{map:window.BeijingCourtyard.mineral}));wallX(0,-13,24);wallZ(-12,0,26);wallZ(12,0,26);wallX(-6.8,13,10.4);wallX(6.8,13,10.4);
// Side wings, with one working door per room.
for(const side of [-1,1]){wallX(side*9.5,-7,5);wallX(side*9.5,9,5);for(const [z,d]of [[-2.2,9.6],[6.7,4.6]])wallZ(side*7,z,d);roofWing(side*9.5);box(side*9.5,.02,1,4.75,.04,15.75,wood);for(const z of [-3.5,2,9]){cylinder(side*5.7,1.65,z,.12,3.3,red);box(side*6.2,3.25,z,1.6,.17,.2,wood);}box(side*6.1,3.4,1,1.7,.14,16.5,roofmat);}
// Backstage has accessible doorways on both sides; screen faces the courtyard.
wallX(0,-12.8,14);for(const side of [-1,1]){wallZ(side*7,-12,1.6);wallZ(side*7,-8,2);cylinder(side*6.7,1.65,-7,.15,3.3,red);}roof(0,-10,15,6.8);box(0,.04,-10,13.7,.08,5.6,wood);const stagePartsStart=scene.children.length;const fabricStage=window.CourtyardFabric.stage({scene,box,wood,stone,colliders,sightBlockers});for(const x of [-1.34,1.34])box(x,1.33,-7,.12,1.82,.16,wood,true);box(0,2.14,-7,2.8,.1,.18,wood);box(0,1,-7,2.8,.08,.18,wood,true);scene.children.slice(stagePartsStart).forEach(o=>o.userData.stageAssembly=true);sign('光 影 留 声',0,2.83,-6.99,0,2.6);
for(const x of [-3,3])for(const z of [-4.5,-2.8]){box(x,.47,z,2.8,.15,.48,wood,true);for(const dx of [-1.1,1.1])box(x+dx,.23,z,.13,.46,.35,wood);}
for(const x of [-1.9,1.9]){box(x,1.7,12.7,.3,3.4,.4,red,true);lights.lantern(x,2.66,11.49);box(x,3.09,11.715,.075,.072,.56,wood);}roof(0,12.6,4.8,2);
table(9.5,-3.5,2,1.2);
table(10.5,7.85,2,1);
table(-9.5,-3.5,2,1);const practiceCloth=window.CourtyardFabric.hanging(1.7,1.15,window.CourtyardFabric.linen);practiceCloth.position.set(-9.5,1.65,-3.6);scene.add(practiceCloth);box(-9.5,2.3,-3.6,1.9,.08,.08,wood);for(const x of [-10.4,-8.6])box(x,1.45,-3.6,.08,1.9,.08,wood);
table(-9.5,5,2.6,1.3);station('assemble','工案',-9,4.5);
table(-4.7,-11,2.5,.8);station('scenery','景片试光',-4.5,-10.5);for(let i=0;i<5;i++)box(-5.5+i*.4,1.546,-11,.08,1.2,.8,wood);
table(2.5,-9,1.2,.55);station('perform','幕后台 · 操演位',0,-7.15);Object.assign(stations[stations.length-1],{y:1.32,range:1.6,lookDot:.75});station('master','和师傅说话',-1.55,8.24);Object.assign(stations.at(-1),{y:1.41,range:2.42,lookDot:.62});station('watch','幕前重看',0,-4.9);
const art=window.buildCourtyardArt({scene,box,cylinder,wood,brick,red,stone,paper,gold,colliders});
const living=window.buildLivingCourtyard({scene,box,cylinder,wood,red,stone,paper,colliders,stations,station});
const doors=window.buildDoors({scene,camera,stations,station,toast,progress:()=>progress,save});
const exploration=window.buildExploration({camera,inspect,scene,box,cylinder,wood,stone,colliders,station,stations,getProgress:()=>progress,save,finish,framePanel,toast});
// Add collision footprints for architectural posts and stored domestic objects.
for(const side of [-1,1]){for(const z of [-3.5,2,9])colliders.push({x:side*5.7,z,w:.34,d:.34});colliders.push({x:side*6.7,z:-7,w:.36,d:.36});}
colliders.push({x:-6.3,z:-11.4,w:.55,d:1.4});
for(const side of [-1,1]){for(const edge of [4.38,6.22])colliders.push({x:side*edge,z:-7.06,w:.12,d:.16});}
for(const c of [{x:3.3,z:12.62,w:1.15,d:.4},{x:-11.56,z:7.5,w:.4,d:.6},{x:-11.25,z:6.5,w:.85,d:.17},{x:4.45,z:7.6,w:.7,d:.7},{x:4.8,z:8.15,w:.45,d:.4},{x:4.6,z:5.7,w:.7,d:.55}])colliders.push(c);
window.BeijingCourtyard.build({scene,box,cylinder,brick,wood,stone,colliders,sightBlockers});
const platform=window.CourtyardPlatform;platform.build({scene,box,wood,brick,stone,stations});
lights.lantern(0,3.1,-11.5);
lights.desk(-8.75,.981,4.7);
lights.desk(2.95,1.546,-9.1);
lights.candle();
lights.halo(fabricStage.bulb,.43,.038,'#ffc264',.61);
lights.halo(living.laneGlow,1.17,.208,'#ffa43a',.61);
// Rig the mentor before mounting the actor and contact shadow near the gate.
const studio=new THREE.Group(),offstage=[];
const master=window.buildShadowMaster({scene:studio,camera,station:(id,name,x,z)=>offstage.push({id,name,x,z}),stations:offstage,colliders:[],toast,getProgress:()=>progress});
const updateLighting=lights.finish();
const masonry=window.buildCourtyardMasonry(scene);
window.batchCourtyardStatic(scene);
const lane=window.buildHutong({scene,camera,station,stations,sun,props:living.props});
const outside=(x,z)=>z>12.4||Math.abs(x)>11.6||z< -12.5;
// Shared detailed articulated leather image parts across desk, rack and stage.
const puppet=window.CourtyardDetails.makePuppet({lit:true});scene.add(puppet);puppet.position.set(0,1.09+platform.top,-6.975);puppet.scale.setScalar(.27);
const sleeve=puppet.getObjectByName('right-arm');
const waves=new THREE.Group();scene.add(waves);waves.position.set(0,1.1+platform.top,-6.98);waves.scale.setScalar(.27);for(let i=-8;i<=8;i++){const shape=new THREE.Shape();shape.moveTo(i*.4,0);shape.quadraticCurveTo(i*.4+.2,.25,i*.4+.4,0);shape.lineTo(i*.4+.4,-.12);shape.lineTo(i*.4,-.12);shape.closePath();const m=new THREE.Mesh(new THREE.ShapeGeometry(shape),new THREE.MeshBasicMaterial({color:'#49706b',side:THREE.DoubleSide,transparent:true,opacity:.65}));waves.add(m);}
let targetX=0,targetSleeve=0,showTick=null;
const backPuppet=window.CourtyardDetails.makePuppet();backPuppet.scale.copy(puppet.scale);scene.add(backPuppet);const updateRods=window.CourtyardDetails.addRods(backPuppet);const backWaves=waves.clone();scene.add(backWaves);
const player=window.buildApprentice({scene,camera,platform,master,backPuppet,streetFloor:lane.streetFloor});
const story=window.CourtStory({lane,scene,camera,platform,canStand,canTraverse,progress:()=>progress,save,openPanel,closePanel,toast});
function updateHUD(){
 $('objective').hidden=true;living.mail.visible=false;
 $('poemButton').hidden=!progress.letterRead;
 $('poemButton').onclick=()=>{if(!conversation&&performanceTime<0&&started&&$('overlay').hidden)story.paper(true)};
 puppet.visible=progress.performed;waves.visible=progress.performed;
}
function save(){help.progressChange();try{localStorage.setItem(SAVE_KEY,JSON.stringify({version:1,...progress}));}catch{saveAvailable=false;}updateHUD();}
const reactions={'小铜钥匙收进了戏箱。':'keyFound','锁舌纹丝不动。':'locked','咔哒，铜锁松开了。':'drawerUnlocked','台上还没准备好。':'early'};
let nextThought=0;
function walkThought(now,x,z,dx,dz){
 if(!progress.letterRead||progress.performed||now<nextThought||
    conversation||film.active||help.open||player.holding||performanceTime>=0||
    document.hidden||!$('overlay').hidden||$('toast').style.opacity==='1'||audio.talking()||
    Math.hypot(dx,dz)>.2)return;
 // From the courtyard east to the junction, then north along the lane.
 let key;
 if(z>13&&z<18.5&&x>2&&x<14&&dx>.001)key='tear';
 else if(z>13&&z<18.5&&x>=17&&x<27&&dx>.001)key='tune';
 else if(x>23.9&&x<28.1&&z<10&&z>-.5&&dz<-.001)key='mirror';
 if(progress.cloud)key=null;
 // Spoken recollections are tied to the direction of travel, never to a puzzle solution.
 if(z>13&&z<18.5){
  if(x< -2&&x> -12&&dx<-.001)key='chorus';
  else if(x> -20&&x< -11&&dx>.001&&progress.chorus)key='recite';
  else if(x>31&&x<44&&dx>.001)key='bowl';
  else if(x>39&&x<55&&dx<-.001)key='palette';
 }else if(x>23.9&&x<28.1){
  if(z>22&&z<30&&dz>.001)key='stepAct';
  else if(z>24&&z<37&&dz<-.001&&progress.shaft)key='blade';
 }
 if(!key||progress[key]||!window.CourtAside?.[key])return;
 const line=window.CourtAside[key];
 progress[key]=true;save();
 nextThought=now+(line.duration+1.6)*1000;
 toast('我  ·  '+line.text);
}
const lastAside=new Map();
function toast(text,key=reactions[text]){
 const line=window.CourtAside?.[key],now=performance.now();
 const freshLine=line&&now-(lastAside.get(key)??-Infinity)>16000;
 const duration=freshLine?audio.aside(key):audio.voice(text)||0;
 if(freshLine){lastAside.set(key,now);text+='　 我 · '+line.text}
 $('toast').className=text.startsWith('师傅  ·')?'speech':performanceTime>=0||active?.id.startsWith('book_')?'cue':'';$('toast').textContent=text;$('toast').style.opacity=1;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').style.opacity=0,Math.max(duration*1000+320,text.length>24?6500:3500));}
function inspect(html){
 openPanel('<button class="close" id="close">放回 ×</button>'+html);
 $('overlay').className='overlay inspect';
 $('close').onclick=closePanel;
}
function openPanel(html){help.close();$('toast').style.opacity=0;$('turnGuide').hidden=true;$('overlay').className='overlay';if(document.pointerLockElement)document.exitPointerLock();keys.clear();paceForward=paceSide=0;drag=false;$('panel').innerHTML=html;$('overlay').hidden=false;const focus=$('panel').querySelector('button,input');if(focus)focus.focus();}
let underPage=null;
function closePanel(){
 audio.mixer.stop();
 audio.pauseVoices(false);help.close();
 if(!underPage&&window.clearCraft){window.clearCraft();audio.hush()}
 story.onClose();
 if(underPage){
  const {nodes,style,scroll,focus}=underPage;underPage=null;
  $('panel').replaceChildren(...nodes);$('overlay').className=style;$('panel').scrollTop=scroll;
  focus?.focus({preventScroll:true});return;
 }exploration.release();active=null;keys.clear();paceForward=paceSide=0;$('overlay').hidden=true;$('world').focus();}
function framePanel(title,body){openPanel(`<button class="close" id="close">收起 ×</button><small>光影留声 · 戏班手记</small><h2>${title}</h2>${body}`);$('close').onclick=closePanel;}
function finish(key,message){
 progress[key]=true;save();closePanel();
 if(['head','body','arms'].includes(key))player.gestureStart(key);
 toast(message,key);if(key==='head')$('toast').className='cue';
}
function hint(text){$('hint').textContent=text;}
const audio=window.CourtAudio();
 function mixMenu(fromPause=false){
  if(film.active||(!fromPause&&!$('overlay').hidden))return;
  audio.pauseVoices(true);
  window.CourtMix({audio,openPanel,back:fromPause?pause:closePanel,fromPause})
 }
 $('mixButton').onclick=()=>mixMenu();
const guests=window.CourtAudience(scene,audio);
const film=window.CourtFilm({camera,scene,renderer,lane,audio,guests,player,lights:updateLighting});
function roll(kind,done){
 help.clear();player.clear();keys.clear();active=null;drag=false;paceForward=paceSide=0;
 audio.hush();story.tick(performance.now(),false,yaw);film.start(kind,()=>{keys.clear();drag=false;done()})
}
const mentor=master.actor;
mentor.position.set(-1.55,.024,8.24);mentor.rotation.y=.44;
const shadeMaster=studio.getObjectByName('workshop-floor-penumbra');
shadeMaster.position.z=mentor.position.z;
scene.add(mentor,shadeMaster);
const warm=new THREE.PointLight('#ffdfb1',1.26,2.88,2);warm.position.set(-.55,2.23,9.14);scene.add(warm);
const stools={x:-1.55,z:8.24,w:.64,d:.71};
let conversation=0,recalling=false,turn=null;
const help=window.CourtAssist({progress:()=>progress,scene,camera,stations,exploration,audio,active:()=>active,
 canAsk:()=>started&&!conversation&&performanceTime<0});

function syncMaster(){
 const live=recalling||!progress.letterRead;
 mentor.visible=shadeMaster.visible=warm.visible=live;
 const i=colliders.indexOf(stools);
 if(live&&i<0)colliders.push(stools);
 if(!live&&i>=0)colliders.splice(i,1)
}
function greet(){
 help.clear();
 $('opening54').hidden=true;
 if(progress.letterRead&&!recalling)return;
 conversation++;
 if(conversation>6){
  conversation=0;turn=null;master.talkFor(0);audio.hush();audio.hit(3);
  $('talk54').hidden=true;
  recalling=false;story.paper(true);
  syncMaster();return
 }
 playTurn();
}
function playTurn(){
 const line=window.CourtDialogue[conversation],elder=line.role==='师傅';
 turn=audio.say(conversation);

 master.talkFor(elder?line.duration:0,elder?line.lip:null,elder?turn:null);
 keys.clear();paceForward=paceSide=0;
 $('toast').style.opacity=0;$('talk54').hidden=false;
 $('talk54').innerHTML='<b>'+(elder?'师傅':'我')+'</b><span>'+line.text+'</span>';
 $('interact').textContent=dialogueAction();
}
function dialogueAction(){return (conversation===6?'F · 接过诗稿':'F · 下一句')+'　 R · 重听'}
function introduction(){
 nextThought=0;lastAside.clear();
 turn=null;master.talkFor(0);
 if(progress.scenery&&!guests.active)guests.start(true);
 help.clear();
 started=true;closePanel();conversation=0;recalling=false;$('talk54').hidden=true;
 yaw=progress.letterRead?0:.445;pitch=-.097;
 camera.rotation.set(pitch,yaw,0);syncMaster();
 toast('我  ·  '+window.CourtDialogue[progress.letterRead?8:0].text);
 if(!progress.letterRead){
  $('opening54').hidden=false;
  $('opening54').textContent='院中寻师　·　走近师傅，按 F 说话';
 }else $('opening54').hidden=true;
}

window.readMemory=i=>audio.say(9+i);window.readTest=()=>audio.say(24);
function streetPlan(){framePanel('灯影胡同',lane.map()+'<div class="actions"><button id="insidePlan">查看戏班小院</button></div>');$('insidePlan').onclick=insidePlan;if(!started)$('close').onclick=introduction;}
function showMap(){if(!progress.letterRead||conversation||!$('overlay').hidden)return;if(!window.showStep&&outside(camera.position.x,camera.position.z)){streetPlan();return}insidePlan()}
function insidePlan(){if(window.showStep){toast('请先完成这段操演，再查看院图。');return;}framePanel('一院灯影',`<div class="courtyard-plan" role="img" aria-label="北侧幕后台，西侧工坊，东侧影样间，南侧门厅，中间院心"><span class="north">北 · 幕后台</span><span class="west">工<br>坊</span><span class="center">院 心<br><small>观众席 · 石径</small></span><span class="east">影<br>样<br>间</span><span class="south">门厅 · 南入口</span></div><p class="muted">南门外是灯影胡同。</p><div class="actions"><button id="streetPlan">查看胡同街区</button></div>`);$('streetPlan').onclick=streetPlan;if(!started)$('close').onclick=introduction;}
function travel(id){if((conversation||!progress.letterRead)&&id!=='entry'){closePanel();return}paceForward=paceSide=0;player.clear();const positions={entry:[0,11.5,0],screen:[0,-4.5,0],screenback:[1.8,-8.5,Math.PI-.8],cloth:[-9.1,6.4,Math.PI/2],courtgate:[0,1,Math.PI],courtgateleft:[-3,3,Math.PI+.27],courtgateright:[3,3,Math.PI-.27],shelf:[9.8,2,-Math.PI/2],manuals:[-9.7,-4.8,Math.PI/2],drawer:[10.33,-4.5,0],bundle:[-9.4,1.1,Math.PI/2],head:[9,-1.3,0],body:[9,6.6,0],arms:[-9,-1.3,0],assemble:[-9,6.6,0],scenery:[-4.5,-8.8,0],perform:[0,-7.6,Math.PI],watch:[0,-4.5,0],rest:[-9.1,7.1,Math.PI/2],gate:[0,10,Math.PI],cleaning:[-3.15,10.75,Math.PI],pegs:[3.1,10.9,Math.PI],leaves:[-2.7,6.7,Math.PI+.5],backstore:[3.9,-9.8,0],rodstore:[-5,-9.8,.5],storagecase:[10.5,6.35,Math.PI],backcloth:[5.4,-10.5,-.35],stairs:[5.3,-3.9,0],eastdoor:[4.8,3.5,-Math.PI/2],westdoor:[-4.8,3.5,Math.PI/2],seat:[-8.15,6.6,Math.PI],teatable:[-9.35,7.05,Math.PI/2]};const p=positions[id];camera.position.set(p[0],1.65+platform.height(p[0],p[1]),p[1]);yaw=p[2];pitch=-.12;camera.rotation.set(pitch,yaw,0);active=targetStation();$('interact').hidden=!active;if(active)$('interact').textContent='F · '+active.name;started=true;closePanel();}
const keepsakes={keyFound:'小铜钥匙',head:'头件',body:'身段',arms:'袖臂'};
const chest=window.CourtChest({progress:()=>progress,openPanel,closePanel,notes:lane.panels,audio,
 read(poem){preservePanel();story.paper(poem)},
 source(){preservePanel();showSources()},
 take(key){
  closePanel();player.takeOut(key);$('toast').style.opacity=0;
  $('interact').textContent=keepsakes[key]+'　·　滚轮或 Q / E 转腕　·　F 放回'
 }
});
function preservePanel(){
 if(!$('overlay').hidden&&!underPage)underPage={nodes:[...$('panel').childNodes],scroll:$('panel').scrollTop,style:$('overlay').className,focus:document.activeElement}
}
function showBag(){
 if(!progress.letterRead||conversation||!$('overlay').hidden)return;
 if(window.showStep){toast('请先完成这段操演，再整理戏箱。');return}
 audio.hit(3);chest.open()
}
function showSources(){framePanel('北京皮影 · 选材手记',`<p>本次体验参考北京西派路家皮影的传承资料。国家图书馆记录介绍了路宝刚及其细腻、干净到位的操演特点；中国工美馆、中国非遗馆介绍了北京皮影剧团与路家影戏的联系。</p><p>《水漫金山寺》有可查的北京皮影演出实例。游戏依据北京市文旅局记述的出场人物和迎战场面进行改编。人物比例、镂空图案、动作与台词为游戏创作。幕色、水袖及操杆参考现场照片，动作节奏参考北京皮影剧团《龟与鹤》片段。</p><p class="muted">本项目影窗为 2.4 × 1 米，下沿距原型院地约 1.73 米；高台台面高 0.68 米，影人按约 35 厘米的可见轮廓校准。影窗和灯位是本项目教学设计值，非路氏统一规格；现用影人是原创示意，未复刻路氏实物。</p><p>院落建筑另参考北京传统民居的灰砖灰瓦、宅门和砖石构件。当前布局为原创传习场景，保留中轴入口与教学影窗，非路氏故居、真实传习所或标准四合院的测绘复原。京西皮影园资料仅用作北京地区当代展示场所参照，不混同路氏传承实物。</p><div class="sources"><p><a target="_blank" rel="noopener" href="https://www.gmfyg.org.cn/learning/detail/560">中国非遗馆 · 北京皮影剧团《龟与鹤》视频与水袖示范照片</a></p><p><a target="_blank" rel="noopener" href="https://www.gmfyg.org.cn/event/detail/565">中国非遗馆 · 人物戏与幕后操杆照片</a></p><p><a target="_blank" rel="noopener" href="https://www.ihchina.cn/project_details/16582">中国非遗网 · 北京皮影传习所</a></p><p><a target="_blank" rel="noopener" href="https://ghzrzyw.beijing.gov.cn/zhengwuxinxi/zxzt/mcbhdjt/yjnr/202105/t20210501_2380481.html">北京市规划自然资源委 · 老城院落风貌</a></p><p><a target="_blank" rel="noopener" href="https://r1.visitbeijing.com.cn/vbj-s/pdf/BaseManual/BaseManual_30.pdf">北京旅游网 · 京西皮影文化体验基地实景手册</a></p><p><a target="_blank" rel="noopener" href="https://ich.nlc.cn/detail/1894">国家图书馆 · 路宝刚传承记录</a></p><p><a target="_blank" rel="noopener" href="https://www.gmfyg.org.cn/event/detail/560">中国工美馆、中国非遗馆 · 北京皮影戏社教活动</a></p><p><a target="_blank" rel="noopener" href="https://epaper.tianjinwe.com/tjrb/html/2026-05/27/content_143100_3473785.htm">天津日报 · 北京皮影的各自生长（西派影人尺寸参考）</a></p><p><a target="_blank" rel="noopener" href="https://www.ihchina.cn/art/detail/id/13405.html">中国非物质文化遗产网 · 北京皮影戏</a></p><p><a target="_blank" rel="noopener" href="https://whlyj.beijing.gov.cn/zwgk/xwzx/gzdt/202309/t20230926_3266888.html">北京市文旅局 · 2023 年《水漫金山寺》演出活动记录</a></p></div>`);}
function recall(){
  if(!progress.letterRead||performanceTime>=0)return;
  travel('entry');recalling=true;conversation=0;syncMaster();
  camera.position.set(-.78,1.65,9.92);yaw=.435;pitch=-.13;camera.rotation.set(pitch,yaw,0);
  greet();
 }
 function pause(){audio.mixer.stop();audio.pauseVoices(true);help.close();window.suspendCues?.();$('interact').onpointercancel?.();framePanel('灯还亮着',`<p>进度${saveAvailable?'已保存在这台设备的当前浏览器中':'无法保存，关闭页面后可能丢失'}。</p><div class="actions"><button id="resume" class="primary">继续探索</button>${progress.letterRead&&performanceTime<0&&!conversation?'<button id="recall54">重温师徒对话</button>':''}<button id="mixPause">声音设置</button><button id="reset">重新整理这折戏</button><button id="sourcePause">选材依据</button></div>`);$('mixPause').onclick=()=>mixMenu(true);if($('recall54'))$('recall54').onclick=recall;$('resume').onclick=()=>{started=true;closePanel();};$('sourcePause').onclick=showSources;$('reset').onclick=()=>{framePanel('重新开始',`<p>将清空本原型的收集与演出进度。</p><div class="actions"><button id="confirmReset">清空并重新入院</button><button id="cancelReset">保留进度</button></div>`);$('cancelReset').onclick=pause;$('confirmReset').onclick=()=>{curtainDown();window.showStep=null;showTick=null;performanceTime=-1;guests.reset();progress=fresh();story.reset();doors.reset();save();travel('entry');audio.hush();introduction();};};}
// The poem owns all clues. Props expose only their controls and observable state.
const errands={
 thread:['惠民 · 线匣','小时候嫌戏长，我就趴在这扇窗前数汽水瓶。如今瓶子还在，老板已经换了两副眼镜。','蜡线'],
 cloud:['故居 · 戏本','扉页上的字很眼熟。师父第一次独自上台，也把自己的名字写得这么小。','云头片'],
 shaft:['新风 · 镜盘','理发师把门口的凳子都搬走了。每年开戏，他总把最矮的那把留给孩子。','细竹杆'],
 tide:['街坊 · 老相册','相片一角露着半截辫子。那年我踮着脚看戏，直到散场，才知道有人一直举着我。','水纹片']
};
const riddles={
 thread:{choices:['青','白','朱','黄'],solution:[2,1,0]},
 cloud:{choices:['月','云','塔','舟'],solution:[0,2,3]},
 shaft:{choices:['东','南','西','北'],solution:[2,3,0]},
 tide:{choices:['鼓','锣','板'],solution:[0,2,2,1]},
 waveRig:{choices:['thread','tide','shaft','cloud'],solution:[2,1,3,0]}
};
function percussion(i){audio.hit(i)}
function laneGame(id){
 const rig=id==='waveRig',p=riddles[id];
 if(rig&&!p.choices.every(k=>progress[k])){toast('我  ·  旧案上连一道刀痕都还在。');return}
 const [title,storyText,item]=rig?['工坊 · 合景','','云水景杆']:errands[id];
 if(progress[id]){framePanel(title,'<p>'+storyText+'</p><p>已收存　·　'+item+'</p>');return}
 if(!rig)audio.say(26+['thread','cloud','shaft','tide'].indexOf(id));
 window.CourtCraft({id,p,title,storyText,inspect,audio,done:()=>finish(id,rig?'我  ·  水在走，云也在走。':item+'　·　已收存')});
}
function interact(id){
 if(id==='master'){greet();return}
 if(help.open)help.close();
 if(id==='thread'||id==='shaft'){laneGame(id);return}
 if(id==='laneScript'||id==='laneVoice'){
  progress[id]=true;save();laneGame(id==='laneScript'?'cloud':'tide');return;
 }
 if(id==='assemble'&&!progress.waveRig&&(!progress.head||!progress.body||!progress.arms||progress.assembled||progress.thread&&progress.cloud&&progress.shaft&&progress.tide)){laneGame('waveRig');return}
 if(id==='scenery'&&!progress.waveRig){toast('台面上空荡荡的。');return}
 if(lane.panels[id]){
  const [title,a,b]=lane.panels[id];
  progress[id]=true;save();framePanel(title,'<p>'+a+'</p><p>'+b+'</p><p class="muted">戏中虚构手记 · 已收入戏箱</p>');return;
 }

 const flags=['eastDoor','westDoor','gateClosed','tinOpen','drawerUnlocked','drawerOpen','clothLifted','keyFound'];
 const before=flags.map(k=>progress[k]);
 const drawerLabel=id.startsWith('folio_')?active?.name:null;
 if(id==='gateDoor'&&guests.arriving){toast('街坊们还在进院。');return}
 if(living.archive(id,camera,toast)||doors.handle(id)||exploration.handle(id)){
  if(id.startsWith('folio_')){
   if(drawerLabel!==active?.name){audio.prop('drawerOpen',drawerLabel==='拉开档案抽屉');player.gestureStart('reach')}
  }else if(id.startsWith('book_'))audio.prop('paper');
  else {
   const changed=flags.find((k,i)=>before[i]!==progress[k]);
   if(changed)audio.prop(changed,changed==='gateClosed'?!progress[changed]:progress[changed]);
   else if(active?.action?.startsWith('take_'))audio.prop('paper')
  }
  for(let i=0;i<flags.length;i++)if(before[i]!==progress[flags[i]])player.gestureStart(flags[i]);
  return;
 }
 if(living.notes[id]){inspect('<article class="memo"><h2>'+living.notes[id][0]+'</h2><p>'+living.notes[id][1]+'</p></article>');return;}

 if(id==='watch'){if(!progress.performed){toast('等这折戏演完，就能在台下重看了。');return;}startPerformance(true);return;}
 if(id==='perform'){if(!progress.waveRig||!progress.assembled||!progress.scenery){toast('台上还没准备好。');return;}startPerformance(false);return;}
 const key=id==='assemble'?'assembled':id;
 if(progress[key]){toast(id==='assemble'?'完整影人已经送到后台。':'水纹景片已经就位。');return;}
 if(id==='scenery'){
 const tryLight=()=>window.CourtCraft({id:'light',title:'后台 · 景片试光',storyText:'',p:{choices:['水起','入幕','抬袖'],solution:[1,2,0]},inspect,audio,done:()=>finish('scenery','景片就位。')});
 if(guests.active){tryLight();return}
 if(progress.gateClosed){doors.handle('gateDoor');if(!progress.gateClosed)audio.prop('gateClosed')}
 guests.start();roll('entry',tryLight);
 }else if(id==='assemble'){
 if(!progress.head||!progress.body||!progress.arms){toast('我  ·  还凑不成一副。');return;}
 window.Jinshan.bench({inspect,finish,tap:percussion});
 }
}
function curtainDown(){window.stopCues?.();window.suspendCues=null;
 $('stage51').hidden=true;$('stage51').innerHTML='';
 $('interact').hidden=true;$('interact').style.bottom='20%';
 $('interact').onpointerdown=$('interact').onpointerup=$('interact').onpointercancel=$('interact').onlostpointercapture=null;
}
function startPerformance(replay){
 film.preload();
 if(!guests.active)guests.start(true);
 help.clear();
 player.clear();

 camera.position.set(0,1.65+(replay?0:platform.top),replay?-5:-7.6);yaw=replay?0:Math.PI;pitch=replay?.18:-.563;puppet.visible=true;waves.visible=false;puppet.position.x=-.35;targetX=-.35;sleeve.rotation.z=0;targetSleeve=0;
 if(!replay)audio.aside('ready');
 framePanel(replay?'幕前重看':'一折初演',(!replay?'<p>我 · '+window.CourtAside.ready.text+'</p>':'')+`<p>${replay?'自动重看，无需按键。':'看光圈收拢，亮金时按 F、A 或 D。出现「按住」就按下空格，光圈合拢时松开。也可直接点按或按住下方圆钮。偏拍只重试这一式。'}</p><p class="muted">《水漫金山寺》　·　互动改编，操演 42 秒，关键动作局部慢放，另有约 22 秒可跳过的尾声。影人造型与身段为教学创作，配合成锣鼓，无真人唱腔。</p><div class="actions"><button id="startShow" class="primary">开始${replay?'重看':'操演'}</button></div>`);
 $('startShow').onclick=()=>{
  closePanel();active=null;performanceTime=0;
  const button=$('interact');button.hidden=true;button.style.bottom='3%';
  const stage=$('stage51'),draw=window.Jinshan.run(stage);stage.hidden=false;draw(0);
  audio.hush();audio.quiet();percussion(1);
  function pose(n){
   if(n===0)targetX=0;if(n===1)targetSleeve=.88;
   if(n===9)waves.visible=true;if(n===12){targetSleeve=0;targetX=.4}
  }
  function finishShow(score){
   progress.performed=true;save();showTick=null;window.showStep=null;
   roll('ending',()=>{
   if(!replay)audio.say(25);
   window.showStep=null;showTick=null;performanceTime=-1;button.hidden=true;button.style.bottom='20%';curtainDown();
   button.onpointerdown=button.onpointerup=button.onpointercancel=button.onlostpointercapture=null;
   framePanel('灯下，影已归',(!replay?'<p>「'+window.CourtDialogue[25].text+'」</p>':'')+(score?'<p>'+score+'</p>':'')+'<p>最后一声锣落下，前排的长凳上，有个孩子踮着脚问我，水怎么就能漫过山呢？</p><p>我把他领到幕布后头。好多年前，师父也是这样，往旁边挪了半步，给我腾了个位置。</p><div class="actions"><button id="backCourt" class="primary">回到院中</button><button id="endSources">查看资料出处</button></div>');
   $('backCourt').onclick=closePanel;$('endSources').onclick=showSources;
   });
  }
  window.showStep=()=>{};
  const conduct=window.CourtCues({stage,audio,draw,replay,finish:finishShow,pose});
  showTick=dt=>{const t=conduct(dt);if(!film.active)performanceTime=t};
 };
}
function canStand(x,z){
 if(guests.active&&guests.people.some(p=>p.a.scale.x>.1&&(x-p.a.position.x)**2+(z-p.a.position.z)**2<.385**2))return false;
 if(outside(x,z))return lane.stand(x,z);const r=.23;return !doors.solid(x,z)&&!colliders.some(c=>x>c.x-c.w/2-r&&x<c.x+c.w/2+r&&z>c.z-c.d/2-r&&z<c.z+c.d/2+r);}
function canTraverse(x,z,xx,zz){return canStand(xx,zz)&&Math.abs(platform.height(xx,zz)-platform.height(x,z))<.181;}
function move(dx,dz){const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.08));for(let i=0;i<steps;i++){const x=clamp(camera.position.x+dx/steps,-49,101);if(canTraverse(camera.position.x,camera.position.z,x,camera.position.z))camera.position.x=x;const z=clamp(camera.position.z+dz/steps,-39.5,71);if(canTraverse(camera.position.x,camera.position.z,camera.position.x,z))camera.position.z=z;}}
function areaName(){const {x,z}=camera.position;if(outside(x,z))return lane.area(x,z);return z<-7?'幕后台':x>7?'影样间':x<-7?'工坊':z>9?'门厅':Math.abs(x)>5.5?'回廊':'院心';}
const direction=new THREE.Vector3();
function clearSight(x,z){if(doors.blocks(x,z))return false;
 const start=camera.position;
 for(const block of sightBlockers){
  let low=0,high=1;
  for(const [origin,delta,min,max] of [[start.x,x-start.x,block.x-block.w/2,block.x+block.w/2],[start.z,z-start.z,block.z-block.d/2,block.z+block.d/2]]){
   if(Math.abs(delta)<.00001){if(origin<min||origin>max){low=2;break;}}
   else{const a=(min-origin)/delta,b=(max-origin)/delta;low=Math.max(low,Math.min(a,b));high=Math.min(high,Math.max(a,b));}
  }
  if(low<=high&&low<.99&&high>.01)return false;
 }
 return true;
}
function targetStation(){camera.getWorldDirection(direction);if(recalling||!progress.letterRead){const m=stations.find(s=>s.id==="master"),dx=m.x-camera.position.x,dz=m.z-camera.position.z,d=Math.hypot(dx,dz);return conversation||d<m.range&&(direction.x*dx+direction.z*dz)>.57*d?m:null}const book=exploration.aim(direction);if(book)return book;let best=null,score=-Infinity;for(const s of stations){if(s.id==='master'&&progress.letterRead)continue;if(s.id.startsWith('search_'))exploration.describe(s);const dx=s.x-camera.position.x,dz=s.z-camera.position.z,dy=s.y===undefined?0:s.y-camera.position.y,dist=Math.hypot(dx,dz),aimDist=Math.hypot(dx,dy,dz);if(dist>(s.range||1.8)||!clearSight(s.x,s.z))continue;const dot=(dx*direction.x+dy*direction.y+dz*direction.z)/(aimDist||1);if(dot<(s.lookDot||.72))continue;const rank=dot-dist*.15;if(rank>score){best=s;score=rank;}}return best;}
async function lockView(){
 if(document.pointerLockElement){document.exitPointerLock();return;}
 if(!$('overlay').hidden)return;
 try{await $('world').requestPointerLock();toast('视角已锁定，移动鼠标环顾；Esc 释放。');}
 catch{toast('当前环境无法锁定视角，可继续按住鼠标拖动环顾。');}
}
$('lookButton').onclick=lockView;
$('interact').onclick=()=>{if(player.putAway())return;if(window.showStep)window.showStep();else if(active)interact(active.id);};$('mapButton').onclick=showMap;$('bagButton').onclick=showBag;$('pauseButton').onclick=pause;
$('world').addEventListener('wheel',e=>{
 if(!$('overlay').hidden||!player.holding)return;
 e.preventDefault();player.turnBy(Math.sign(e.deltaY)*.15);
},{passive:false});
$('world').addEventListener('pointerdown',e=>{if(!$('overlay').hidden)return;drag=true;lastX=e.clientX;lastY=e.clientY;$('world').setPointerCapture(e.pointerId);});$('world').addEventListener('pointermove',e=>{if(conversation)return;if(document.pointerLockElement===$('world')){yaw-=e.movementX*.0025;pitch=clamp(pitch-e.movementY*.0025,-1.45,1.1);return;}if(!drag)return;yaw-=(e.clientX-lastX)*.004;pitch=clamp(pitch-(e.clientY-lastY)*.003,-1.45,1.1);lastX=e.clientX;lastY=e.clientY;});$('world').addEventListener('pointerup',()=>drag=false);$('world').addEventListener('pointercancel',()=>drag=false);
window.addEventListener('keydown',e=>{
 if(film.active){if(e.key==='Escape'&&!e.repeat)film.end();e.preventDefault();return}
 if(conversation&&$('overlay').hidden&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.code==='KeyR'){
  e.preventDefault();if(!e.repeat)playTurn();return
 }
 if(!$('overlay').hidden&&$('mix62')){
  if(e.key==='Escape'){e.preventDefault();if(!e.repeat)$('mixBack').click()}
  return
 }
 if(e.key.toLowerCase()==='j'&&!e.repeat&&performanceTime<0){e.preventDefault();help.ask();return}
 if(e.key==='Escape'&&help.open){help.close();return}
 if(e.key==='Tab'&&!$('overlay').hidden){
  if($('overlay').classList.contains('case56')){e.preventDefault();if(!e.repeat)closePanel()}
  return
 }
if(['Tab','ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key)&&!['INPUT','TEXTAREA'].includes(e.target.tagName))e.preventDefault();if(e.key==='Escape'){if($('overlay').hidden&&player.putAway())return;if($('overlay').hidden)pause();else if(started)closePanel();return;}if(e.key.toLowerCase()==='p'&&!conversation&&started&&!e.repeat&&performanceTime<0){
 if(story.reading){closePanel();return}
 if(progress.letterRead){
  window.pauseRhythm?.();if(underPage)return;preservePanel();
  story.paper(true);return;
 }
}
if(!$('overlay').hidden)return;
if(!e.repeat&&e.key.toLowerCase()==='g'&&performanceTime<0){story.toggle();return}
keys.add(e.key.toLowerCase());if(e.repeat)return;if(e.key.toLowerCase()==='h'&&performanceTime<0)player.toggle();if(e.key.toLowerCase()==='l'&&performanceTime<0)lockView();if(e.key.toLowerCase()==='m')showMap();if(e.key==='Tab')showBag();if(e.key.toLowerCase()==='f'){if(window.showStep)window.showStep();else $('interact').click();}});window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>{$('interact').onpointercancel?.();keys.clear();paceForward=paceSide=0;drag=false;});document.addEventListener('visibilitychange',()=>{keys.clear();paceForward=paceSide=0;drag=false;});
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
let waitingFirstFrame=true;
let prevX=0,prevZ=11.5,previous=performance.now();function animate(now){const elapsed=Math.max(0,(now-previous)/1000),dt=Math.min(elapsed,.04);previous=now;requestAnimationFrame(animate);
 const filmDt=document.hidden?0:Math.min(elapsed,.12);
 if(film.active){
  doors.tick(filmDt);guests.tick(filmDt);living.tick(now,filmDt);fabricStage.tick(filmDt,true,now);
  audio.tick(0,0,0,true,false);film.tick(filmDt,now);return
 }
 const lightPuzzle=!$('overlay').hidden&&$('craft54')?.dataset.task==='light';
 if(guests.active&&($('overlay').hidden||lightPuzzle)){
  guests.tick(filmDt);
  if(lightPuzzle)doors.tick(filmDt)
 }
 if($('overlay').hidden&&started){
 advanceDialogue(filmDt);
 doors.tick(dt);if(performanceTime<0){if(!conversation)yaw+=((keys.has('arrowleft')?1:0)-(keys.has('arrowright')?1:0))*dt*1.5;if(!conversation)pitch=clamp(pitch+((keys.has('arrowup')?1:0)-(keys.has('arrowdown')?1:0))*dt,-1.45,1.1);let forward=(keys.has('w')?1:0)-(keys.has('s')?1:0),side=(keys.has('d')?1:0)-(keys.has('a')?1:0);const norm=Math.hypot(forward,side)||1;
 const easing=1-Math.exp(-dt*(forward||side?11:19));
 paceForward+=((forward<0?1.16:1.62)*forward/norm-paceForward)*easing;
 paceSide+=(.86*side/norm-paceSide)*easing;
 if(Math.hypot(paceForward,paceSide)<.006)paceForward=paceSide=0;
 const stairWalk=Math.abs(camera.position.x)>4.21&&Math.abs(camera.position.x)<6.38&&camera.position.z< -4.5&&camera.position.z> -7;
 const stepDt=conversation?0:dt*(stairWalk?.56:1);
 move((-Math.sin(yaw)*paceForward+Math.cos(yaw)*paceSide)*stepDt,(-Math.cos(yaw)*paceForward-Math.sin(yaw)*paceSide)*stepDt);
 if(player.holding){
  player.turnBy(((keys.has('e')?1:0)-(keys.has('q')?1:0))*dt*1.55);
  pitch=Math.min(pitch,.35+Math.max(0,pitch-.35)*Math.exp(-dt*6));
  active=null;$('objective').hidden=true;$('interact').hidden=false;$('interact').style.bottom='8%';
 }else{
  active=targetStation();const reading=active?.id.startsWith('book_');$('objective').hidden=true;$('interact').style.bottom=(reading||active?.id==='master')?'6%':'20%';$('interact').hidden=!active;if(!progress.letterRead)$('opening54').hidden=!!active||!!conversation;if(active)$('interact').textContent=conversation?dialogueAction():'F · '+active.name;
 }
 }else{showTick?.(dt);if(film.active)return;puppet.position.x+=(targetX-puppet.position.x)*(1-Math.exp(-dt*4));sleeve.rotation.z+=(targetSleeve-sleeve.rotation.z)*(1-Math.exp(-dt*5));waves.position.x=Math.sin(performanceTime)*.035;}}camera.position.y+=(1.65+platform.height(camera.position.x,camera.position.z)-camera.position.y)*(1-Math.exp(-dt*14));camera.rotation.set(pitch,yaw,0);for(const s of stations){s.marker.rotation.y=now*.0007;s.marker.position.y=1.14+Math.sin(now*.002+s.x)*.025;const key=s.id==='assemble'?'assembled':s.id;s.marker.visible=false;}backPuppet.position.copy(puppet.position);backPuppet.position.z=-7.025;backPuppet.visible=puppet.visible;backPuppet.getObjectByName('right-arm').rotation.z=sleeve.rotation.z;updateRods();backWaves.position.copy(waves.position);backWaves.position.z=-7.03;backWaves.visible=waves.visible;living.tick(now,dt);fabricStage.tick(dt,performanceTime>=0||progress.performed,now);exploration.sync(dt);updateLighting(now);
 $('crosshair').hidden=player.holding||performanceTime>=0;
 const paused=!$('overlay').hidden;help.tick(now);
 const p=camera.position;
 if(started)walkThought(now,p.x,p.z,p.x-prevX,p.z-prevZ);
 audio.tick(Math.hypot(p.x-prevX,p.z-prevZ),p.x,p.z,performanceTime>=0,paused);prevX=p.x;prevZ=p.z;
 if(mentor.visible){
  master.tick(now,paused?0:dt);
  if(conversation){
   const a=Math.atan2(p.x-mentor.position.x,p.z-mentor.position.z);
   yaw+=Math.atan2(Math.sin(a-yaw),Math.cos(a-yaw))*(1-Math.exp(-5*dt));
   pitch+=(-.137-pitch)*(1-Math.exp(-6*dt));
  }
 }
 player.tick(paused?0:dt,started,performanceTime>=0&&camera.position.z< -7,paused);
 // Keep the collision origin and interaction rays independent of head motion.
 const view=player.view, fov=58+view.wide;
 if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix();}
 const {x,y,z}=camera.position;
 camera.position.set(x+view.sway*Math.cos(yaw),y+view.bob,z-view.sway*Math.sin(yaw));
 story.tick(now,!conversation&&started&&!paused&&performanceTime<0&&!player.holding,yaw);if(performanceTime<0){lane.tick(now);renderer.render(scene,camera);if(waitingFirstFrame&&!renderer.getContext().isContextLost()){waitingFirstFrame=false;CourtBoot.render()}}
 camera.position.set(x,y,z);}
function advanceDialogue(dt){
 if(conversation>0&&conversation<6&&turn?.done&&turn.buffer&&!turn.failed&&!turn.cancelled&&!document.hidden&&audio.mixer.state.master&&audio.mixer.state.voice){
  // Use the playback clock so a slow frame does not add another full pause.
  if(turn.replyDue())greet()
 }
}
updateHUD();introduction();requestAnimationFrame(animate);
// Optional local review views use the same navigation and renderer as normal play.
if(typeof location!=='undefined'){const view=new URLSearchParams(location.search).get('view');if(['entry','head','rest','gate','perform','assemble','shelf','manuals','drawer','bundle','courtgate','courtgateleft','courtgateright','screen','screenback','cloth','cleaning','pegs','leaves','backstore','rodstore','seat','teatable','storagecase','backcloth','stairs','eastdoor','westdoor'].includes(view)){travel(view);pitch=['backstore','rodstore','seat','teatable','assemble','storagecase','backcloth','stairs'].includes(view)?-.55:view==='cleaning'?-.5:view==='pegs'?-.05:view==='leaves'?-.65:view==='perform'?-.45:view==='screen'?-.08:view==='bundle'?-.65:view==='shelf'||view==='manuals'?-.21:view==='drawer'?-.5:view==='head'?-.3:view==='rest'?-.18:-.04;}}
})();

;
};
