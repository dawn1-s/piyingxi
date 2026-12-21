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


