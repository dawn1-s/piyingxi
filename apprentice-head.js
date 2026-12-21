'use strict';
// Front projection uses the supplied portrait. The scalp, ears, neck and
// profile are modelled separately so the face has depth at oblique angles.
window.addApprenticeHead=function(parent){
 const T=THREE,V=(...v)=>new T.Vector3(...v),tau=2*Math.PI,g=x=>Math.exp(-x*x);
 const head=new T.Group();head.name='apprentice-head';parent.add(head);head.position.set(0,1.601,.055);
 const skin=new T.MeshStandardMaterial({color:'#d7ae96',roughness:.7});
 const hair=new T.MeshStandardMaterial({color:'#1b1817',roughness:.64});
 const tex=new T.TextureLoader().load(window.apprenticeFace);tex.colorSpace=T.SRGBColorSpace;
 function add(geo,m,p){const o=new T.Mesh(geo,m);o.position.copy(p);head.add(o);return o;}
 function oval(m,x,y,z,w,h,d){const o=add(new T.SphereGeometry(1,32,24),m,V(x,y,z));o.scale.set(w,h,d);return o;}
 // Anatomical neck rings broaden into the trapezius and shade under the jaw.
 const neckPoints=[],neckIndices=[],neckColors=[];
 for(let j=0;j<=48;j++)for(let i=0;i<=72;i++){
  const v=j/48,a=i*Math.PI/36,c=Math.cos(a),b=Math.sin(a),k=j*73+i;
  const tendon=g((Math.abs(b)-.51-.41*v)/.103)*Math.max(c,0);
  const r=.051+.007*v*v+.017*(1-v)**5+.004*tendon;
  neckPoints.push(r*b,-.223+.175*v,.052-.036*v-c*(r+.005+.005*g((v-.38)/.14)*g(b/.23)));
  const shade=.92-.43*g((v-.715)/.26)+.08*tendon-.18*g(v/.18);
  neckColors.push(shade,.99*shade,.96*shade);
  if(i&&j)neckIndices.push(k-74,k-1,k,k-74,k,k-73);
 }
 const ng=new T.BufferGeometry();ng.setAttribute('position',new T.Float32BufferAttribute(neckPoints,3));ng.setAttribute('color',new T.Float32BufferAttribute(neckColors,3));ng.setIndex(neckIndices);ng.computeVertexNormals();
 add(ng,new T.MeshStandardMaterial({color:'#e3bfaa',vertexColors:true,side:T.DoubleSide,roughness:.74}),V());
 const face=new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0x777777,roughness:.8,side:T.DoubleSide});
 const rows=[[-112,1,65,43],[-109,19,77,52],[-99,35,79,65],[-80,57,75,72],[-59,67,76,84],[-27,73,78,91],[0,75,74,96],[17,76,79,99],[48,76,83,96],[76,67,69,84],[97,47,53,60],[110,4,9,7]];
 const profile=new T.CatmullRomCurve3(rows.map(a=>V(a[1],a[0],a[2])));
 const points=[],uv=[],idx=[],fade=[];
 for(let j=0;j<=112;j++){
  const p=profile.getPoint(j/112),y=p.y;
  for(let i=0;i<=128;i++){
   const a=(i/128-.5)*tau,c=Math.cos(a),x=Math.sin(a)*p.x;
   const nose=13*g(x/8.2)*g((y+24)/27)+7*g(x/11)*g((y+38)/8)+5*g((Math.abs(x)-10)/5)*g((y+41)/5);
   const lips=3.7*g(x/19)*g((y+66)/6)+3*g(x/18)*g((y+73)/4);
   const eye=2.5*g((Math.abs(x)-31)/17)*g(y/9)-3*g((Math.abs(x)-39)/21)*g((y+23)/11);
   const depth=c>0?Math.pow(c,.78)*p.z+nose+lips-eye:c*(74+22*g(y/64)+Math.min(0,y+53)*.96);
   points.push(x/1000,y/1000,-depth/1000);
   const edge=T.MathUtils.smoothstep(Math.abs(a),.78,1.18);fade.push(edge);
   uv.push((215-1.145*x)/1080,1-(381-1.182*y)/848);
   const k=j*129+i;if(i&&j)idx.push(k-130,k-129,k,k-130,k,k-1);
  }
 }
 face.onBeforeCompile=shader=>{
   shader.vertexShader='attribute float fade; varying float side;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nside=fade;');
   shader.fragmentShader='varying float side;\n'+shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.332,.233),side);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=1.-side;');
 };
 const geo=new T.BufferGeometry();geo.setAttribute('fade',new T.Float32BufferAttribute(fade,1));geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();add(geo,face,V());
 for(const s of [-1,1]){
  oval(skin,s*.073,-.017,.002,.012,.025,.015);
  const pts=Array.from({length:28},(_,i)=>{const a=i/27*5.25;return V(s*(.081+.003*Math.sin(a)), -.018+.021*Math.cos(a),.002+.012*Math.sin(a));});
  add(new T.TubeGeometry(new T.CatmullRomCurve3(pts),38,.0023,6,false),skin,V());
  oval(new T.MeshStandardMaterial({color:'#ae725e'}),s*.083,-.019,.002,.002,.012,.007);
 }
 let seed=34;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 oval(hair,0,.067,.012,.09,.06,.103);
 oval(hair,0,.018,.065,.084,.107,.054);
 const locks=[],tri=[],colors=[];
 function bundle(nodes,w,count){
  const curve=new T.CatmullRomCurve3(nodes.map(([x,y,z])=>V(x,y,z).multiplyScalar(.001)));
  for(let k=0;k<count;k++){
   const q=rand(),jitter=V((rand()-.5)*w,(rand()-.5)*w,(rand()-.5)*w);
   const width=k===0?w*.40:.00017+rand()*.00105;
   const shade=.002+.009*rand()**2,offset=locks.length/3;
   const end=.78+.21*rand();
   for(let j=0;j<=24;j++){
    const t=j/24,p=curve.getPoint(t*end),n=curve.getTangent(t*end);
    const away=p.clone().sub(V(0,.036,.017)).normalize();
    const cross=n.clone().cross(away).normalize();
    p.addScaledVector(jitter,.9+t*.26).addScaledVector(away,.004*Math.sin(q*8+t*4));
    const radius=width*(.48+.52*Math.sin(t*Math.PI))*(1-T.MathUtils.smoothstep(t,.59,1));
    for(let i=0;i<3;i++){
     const v=p.clone().addScaledVector(cross,(i-1)*radius).addScaledVector(away,i===1?.37*radius:0);
     locks.push(v.x,v.y,v.z);colors.push(shade,shade*.89,shade*.76);
     const h=offset+j*3+i;if(i&&j)tri.push(h-4,h-3,h,h-4,h,h-1);
    }
   }
  }
 }
 for(const s of [-1,1]){
  for(let i=0;i<19;i++){
   const a=i*.166,c=Math.cos(a),b=Math.sin(a);
   bundle([[8,111,21],[s*49*b,120+rand()*14,12-56*c],[s*88*b,91+9*c,11-97*c],[s*99*b,67,12-108*c],[s*(84*b+4),18+40*c,14-98*c],[s*75*b,-34+57*c,14-78*c]],.014,22);
  }
  for(let j=0;j<9;j++){
   const a=j/8;
   const part=s>0?1:-1,drift=rand()*11;
   bundle([[9,108,-37],[s*(21+36*a),120-19*a,-71],[s*(45+39*a),89+drift,-97+32*a],[s*(36+58*a),54+drift,-102+49*a],[s*(25+64*a),28+drift+5*part,-92+53*a],[s*(6+65*a),4+23*a+drift,-82+46*a]],.012,32);
  }
  bundle([[s*60,60,-45],[s*84,24,-36],[s*74,-24,-25]],.013,24);
 }

 for(let i=0;i<9;i++){
  const m=i/9;
  bundle([[26,115,-39],[58-45*m,105,-88],[55-35*m,74,-100],[35-47*m,44,-100],[19-43*m,28+11*m,-91],[-9-27*m,16+15*m,-83]],.0065,8);
 }
 for(let i=0;i<12;i++){
   const a=i*.49;
   bundle([[3,115,-18],[39*Math.sin(a),133,-25-30*Math.cos(a)],[80*Math.sin(a),93,9-94*Math.cos(a)],[97*Math.sin(a),51,2-98*Math.cos(a)],[80*Math.sin(a),29+17*Math.cos(a),5-90*Math.cos(a)]],.011,10);
 }
 for(let j=0;j<13;j++){
   const q=j/12;
   bundle([[6,119,-33],[21-44*q,124,-70],[19-57*q,99,-98],[32-68*q,61,-106],[6-56*q,30-6*q,-97],[-17-49*q,17-13*q,-84]],.006,7);
  }
 const hairGeo=new T.BufferGeometry();hairGeo.setAttribute('position',new T.Float32BufferAttribute(locks,3));hairGeo.setAttribute('color',new T.Float32BufferAttribute(colors,3));hairGeo.setIndex(tri);hairGeo.computeVertexNormals();
 add(hairGeo,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.72}),V());
};
