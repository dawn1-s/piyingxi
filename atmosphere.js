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
