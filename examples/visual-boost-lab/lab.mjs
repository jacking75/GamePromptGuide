import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {BokehPass} from 'three/addons/postprocessing/BokehPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
const W=640,H=360;
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(1);renderer.setSize(W,H);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment(),env=pmrem.fromScene(room,.06);room.dispose();pmrem.dispose();
const v=(x,y,z)=>new T.Vector3(x,y,z);
const rgb=x=>new T.Color(x);
function rng(seed=621){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function std(color,roughness=.75,metalness=0,props={}){return new T.MeshStandardMaterial({color,roughness,metalness,...props})}
function mesh(s,g,m,x,y,z){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;s.add(o);return o;}
function box(s,w,h,d,m,x,y,z){return mesh(s,new T.BoxGeometry(w,h,d),m,x,y,z)}
function sphere(s,r,m,x,y,z){return mesh(s,new T.SphereGeometry(r,36,24),m,x,y,z)}
function cylinder(s,r1,r2,h,m,x,y,z,n=14){return mesh(s,new T.CylinderGeometry(r1,r2,h,n),m,x,y,z)}
function ground(s,color,size=150){const m=std(color,.94);const o=mesh(s,new T.PlaneGeometry(size,size),m,0,0,0);o.rotation.x=-Math.PI/2;return o;}
function scene(bg,cam,target,{ambient=.78,sun=3,shadow=true,position=[-8,13,-6],fov=43,environment=false}={}){
 const s=new T.Scene();s.background=rgb(bg);if(environment){s.environment=env.texture;s.environmentIntensity=.72;}
 const c=new T.PerspectiveCamera(fov,W/H,.1,180);c.position.set(...cam);c.lookAt(...target);c.updateMatrixWorld();
 s.add(new T.HemisphereLight(0xdfedff,0x635744,ambient));
 const l=new T.DirectionalLight(0xffe5c4,sun);l.position.set(...position);l.target.position.set(0,0,-4);s.add(l,l.target);l.castShadow=shadow;l.shadow.mapSize.set(1024,1024);Object.assign(l.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.1,far:80});l.shadow.bias=-.0005;l.shadow.normalBias=.025;s.add(l);
 return {s,c,l,target};
}
function grass(s,seed,count=150){const r=rng(seed),mat=std(0x6b813b,.96);for(let i=0;i<count;i++){const x=(r()-.5)*31,z=-r()*34+3; if(Math.abs(x)<2)continue;const h=.12+r()*.16;const b=cylinder(s,0,.07,h,mat,x,h/2,z,4);b.rotation.z=(r()-.5)*.4;}}
function tree(s,x,z,h,random,autumn=false){
 const trunk=std(0x65523e,.95), palette=autumn?[0xc88347,0xb24937,0xd7a253]:[0x426842,0x587a46,0x365938,0x78904d];
 cylinder(s,.15,.25,h*.69,trunk,x,h*.345,z,10);
 for(let j=0;j<5;j++){
  const ang=j*2.4,rr=.3+random()*.65,y=h*(.59+random()*.30),rad=h*(.15+random()*.075);
  const m=std(palette[j%palette.length],.94),o=mesh(s,new T.IcosahedronGeometry(rad,1),m,x+Math.cos(ang)*rr,y,z+Math.sin(ang)*rr);o.scale.set(1.34,.76,1.1);o.rotation.y=random()*6;
 }
}
function building(s,x,z,w,h,d,color,detail=true){
 const wall=std(color,.86),trim=std(0x353b47,.76),glass=std(0x435a71,.25,.3);
 box(s,w,h,d,wall,x,h/2,z);
 box(s,w+.12,.19,d+.12,trim,x,h+.1,z);
 if(detail)for(let row=.65;row<h-.25;row+=.88)for(let col=-w/2+.38;col<w/2-.15;col+=.59){
  box(s,.30,.46,.045,glass,x+col,row,z+d/2+.028);
  box(s,.32,.05,.08,trim,x+col,row-.26,z+d/2+.04);
 }
}
function normalMap(n=128){
 const d=new Uint8Array(n*n*4),r=rng(72);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let a=x/n*2*Math.PI,b=y/n*2*Math.PI,j=(y*n+x)*4, v1=.31*Math.sin(13*a+2*Math.sin(5*b))+.22*Math.cos(27*b+9*a),v2=.34*Math.cos(17*b+2*Math.cos(6*a))+.13*Math.sin(39*a+3*b);d[j]=Math.round(127+v1*100);d[j+1]=Math.round(127+v2*100);d[j+2]=246;d[j+3]=255;}
 const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;
}
const normal=normalMap();
function roughMap(){const n=128,d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){let k=(y*n+x)*4,val=150+Math.round(35*Math.sin(x*.19)*Math.cos(y*.27)+30*Math.sin(x*.71+y*.44));d[k]=d[k+1]=d[k+2]=val;d[k+3]=255;}const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;return t;}
const rough=roughMap();
function forest(on){
 const q=scene(0x9cbea4,[0,2.1,7.2],[0,2.0,-10],{ambient:1.35,sun:2.75,position:[-12,12,-7],fov:54});const {s}=q;
 ground(s,0x536c37);const path=box(s,2.7,.012,43,std(0x99866a,.98),0,.015,-13);path.castShadow=false;
 const r=rng(113);for(let i=0;i<35;i++){const side=i%2?1:-1,x=side*(2.1+r()*9),z=-Math.floor(i/2)*1.7+r()*1.4+2;tree(s,x,z,4.9+r()*3.8,r);}
 // A canopy across the path makes light/shadow volumes spatially distinguishable.
 const leaves=[std(0x365b35,.96),std(0x496940,.96),std(0x5d7848,.96)];
 for(let j=0;j<6;j++){const z=0-j*4.2;for(let k=0;k<5;k++){const x=-2.2+k*1.10+(r()-.5)*.36;const o=mesh(s,new T.IcosahedronGeometry(1.1+r()*.38,1),leaves[(j+k)%3],x,4.3+r()*.45,z+(r()-.5)*.7);o.scale.set(1.22,.50,.65);}}
 grass(s,242,200);
 for(let i=0;i<23;i++){let x=(r()-.5)*18,z=-r()*25,h=.15+r()*.26; if(Math.abs(x)>1.5){let rock=mesh(s,new T.IcosahedronGeometry(h,0),std(0x747d69,.98),x,h*.4,z);rock.scale.set(1.5,.6,1)}}q.volume=true;q.volumeAmount=on?1:0;return q;
}
function materialScene(kind,on){
 const q=scene(0x28333e,[2.65,2.65,6.7],[0,1.12,0],{ambient:1.35,sun:3.8,position:[-4,6,5],fov:39,environment:true});const {s}=q;
 ground(s,0x233344,35);box(s,7,.26,2.5,std(0x4d5d6b,.58),0,.13,0);
 for(let i=0;i<3;i++){
  let color=[0xc48c4f,0x738a9e,0x98452d][i],params={},m;
  if(kind==='pbr'){m=on?std(color,[.28,.17,.67][i],[1,1,0][i],{normalMap:normal,normalScale:new T.Vector2(.29,.29),roughnessMap:rough}):new T.MeshLambertMaterial({color});}
  else if(kind==='normal'){m=std(color,.55,0,on?{normalMap:normal,normalScale:new T.Vector2(1.3,1.3)}:{});}
  else m=new T.MeshPhysicalMaterial({color:0xa82824,metalness:.25,roughness:.45,clearcoat:on?1:0,clearcoatRoughness:.065});
  let obj=sphere(s,.93,m,(i-1)*2.1,1.19,0);
  if(kind==='clearcoat'&&i===1)obj.scale.set(1.05,.72,1.15);
 }
 return q;
}
function canal(on){
 const q=scene(0xb0c9d4,[.4,3.5,10],[0,2,-12],{ambient:1.2,sun:2.6,position:[-8,10,5],fov:49});const {s}=q;
 const walkway=std(0x9d967f,.86),stone=std(0x716c5d,.91),palette=[0xd7a779,0xe4ce92,0xb67361,0x809c9e,0xd1bdaa];
 for(const sign of [-1,1]){box(s,9,.55,34,walkway,sign*7,.18,-8);box(s,.3,.6,34,stone,sign*2.55,.24,-8);for(let i=0;i<8;i++){let z=5-i*3.9,h=3.5+(i%3)*.74;building(s,sign*7,z,3.3,h,3.2,palette[(i+(sign>0?1:0))%5]);if(i%2===0)tree(s,sign*3.7,z-.6,3.4,rng(i+11),true);}}
 box(s,5,.40,2,stone,0,.77,-18);for(let i=0;i<10;i++)box(s,.12,.58,.12,stone,-2.3+i*.52,1.24,-18);
 const hull=box(s,.9,.26,1.9,std(0x98533c,.56),.25,.24,-3.5);hull.rotation.y=.22;
 cylinder(s,.045,.045,2.25,std(0x9c846a,.81),.25,1.44,-3.5);
 const sail=new T.BufferGeometry();sail.setAttribute('position',new T.Float32BufferAttribute([.25,2.48,-3.5,.25,.53,-3.5,1.32,.53,-3.5],3));sail.computeVertexNormals();mesh(s,sail,new T.MeshStandardMaterial({color:0xf5d6a0,roughness:.88,side:T.DoubleSide}),0,0,0);
 const p=new T.PlaneGeometry(5.1,36);
 if(on){
  const sh={...Reflector.ReflectorShader,fragmentShader:Reflector.ReflectorShader.fragmentShader.replace('texture2DProj( tDiffuse, vUv )','texture2DProj( tDiffuse, vUv + vec4(0.0018 * sin(vUv.y * 34.0), 0.001 * cos(vUv.x * 29.0), 0.0, 0.0) * vUv.w )')};
  const water=new Reflector(p,{textureWidth:640,textureHeight:360,color:0x8db7bd,clipBias:.001,shader:sh,multisample:0});water.rotation.x=-Math.PI/2;water.position.set(0,.04,-8);s.add(water);q.reflector=water;
 }else{let water=mesh(s,p,std(0x407987,.78,0),0,.04,-8);water.rotation.x=-Math.PI/2;water.castShadow=false;}
 return q;
}
function city(on){
 const q=scene(0x9ebfd3,[15,12,31],[0,5,-30],{ambient:1.15,sun:2.7,position:[-20,25,12],fov:48,shadow:false});const {s}=q;
 ground(s,0x77898c,400);const r=rng(321);
 for(let row=0;row<12;row++)for(let col=0;col<9;col++){
  let x=(col-4)*5.5+r()*1.0,z=-row*7+6,h=3+r()*12+(row>4?3:0);
  building(s,x,z,3.7,h,4.4,[0x8997a4,0x936f63,0x9cabb4,0xb4a18d,0x526773][Math.floor(r()*5)],row<4);
 }
 if(on)s.fog=new T.FogExp2(0x9ebfd3,.023);return q;
}
function robot(s,x,z,scale=1,color=0xdfad69){
 let g=new T.Group();s.add(g);g.position.set(x,0,z);g.scale.setScalar(scale);
 const mat=std(color,.44,.15),dark=std(0x18242d,.28,.25),trim=std(0xd5e2e5,.28,.55);
 const body=box(g,1.10,1.16,.68,mat,0,.96,0);body.rotation.y=.08;
 const head=sphere(g,.69,mat,0,2.02,0);head.scale.set(1,.78,.9);
 const visor=box(g,.86,.36,.20,dark,0,2.04,.57);
 for(const sign of [-1,1]){let e=sphere(g,.10,new T.MeshStandardMaterial({color:0x55ddeb,emissive:0x23cfe9,emissiveIntensity:.9,roughness:.5}),sign*.235,2.05,.68);e.scale.set(1.05,1,0.6);box(g,.22,.36,.33,trim,sign*.31,.28,0);cylinder(g,.13,.17,.65,mat,sign*.73,.95,0);sphere(g,.18,trim,sign*.73,.60,0);}
 cylinder(g,.02,.032,.47,trim,.22,2.76,0);sphere(g,.075,std(0xff6f47,.55),.22,3.0,0);return g;
}
function portrait(on,mode='dof'){
 const q=scene(0x243444,[1.35,2.0,5.8],[0,1.72,0],{ambient:1.10,sun:2.25,position:[-5,6,5],fov:38,environment:true});const {s,c}=q;
 ground(s,0x384754);robot(s,0,0,1,0xd9a66a);
 for(let i=0;i<8;i++){const x=(i%4-1.5)*3.1,z=-6-Math.floor(i/4)*6;box(s,2.55,4,.45,std(i%2?0x617083:0x434f60),x,2,z);for(let j=0;j<3;j++)sphere(s,.19,new T.MeshStandardMaterial({color:0xffc281,emissive:0xff9d4a,emissiveIntensity:2.8}),x+.8,1+j*1.1,z+.3);}
 if(mode==='dof'||mode==='grade')q.usePost=true;
 if(mode==='dof'&&on){const focus=v(0,2.04,.58).sub(c.position).dot(c.getWorldDirection(v(0,0,0)));q.dof=focus;}
 if(mode==='rim'&&on){const l=new T.DirectionalLight(0x58dfff,4.5);l.position.set(2,3,-3);s.add(l);}
 if(mode==='grade'&&on)q.grade=true;
 return q;
}
function contact(on){
 const q=scene(0xb4b5a8,[6,5.5,8.8],[0,.8,0],{ambient:1.2,sun:3.4,position:[-5,8,3],fov:27,shadow:on});const {s}=q;ground(s,0xa4a297,40);
 const a=std(0x8a8176,.92),b=std(0xc6a36d,.9),c=std(0x4f7684,.75);
 box(s,3.3,.42,2.65,a,0,.21,0);box(s,1.2,1.5,1.15,b,-.8,1.17,-.5);box(s,1.10,.65,1.3,c,.67,.745,.25);sphere(s,.52,std(0xafa99b,.68),.40,1.57,.24);for(let i=0;i<4;i++)box(s,.36,.28,.45,a,-1.25+i*.72,.14,2.1);return q;
}
function neon(on,wet=false){
 const q=scene(0x141a30,[.3,2.7,8],[0,1.35,-12],{ambient:.45,sun:.7,position:[-4,8,4],fov:58,environment:true});const {s}=q;
 const floor=ground(s,0x31475a); floor.material.roughness=wet&&on?.18:.87;floor.material.metalness=0;floor.material.normalMap=normal;floor.material.normalScale.set(.7,.7);
 const wall=std(0x32415b,.77);for(let k=0;k<7;k++){let z=3-k*4;for(let side of [-1,1]){box(s,2.4,5.2,3.5,wall,side*4.8,2.6,z);box(s,.25,3.7,.25,std(0x273748),side*3.55,1.85,z+1.25);const neonMat=new T.MeshStandardMaterial({color:side===1?0x46dbe8:0xff4c86,emissive:side===1?0x10bccc:0xef2b73,emissiveIntensity:3.25,roughness:.4});box(s,.12,2.5,.11,neonMat,side*3.32,2.4,z+1.35);box(s,1.6,.14,.10,neonMat,side*4.5,3.7,z+1.88);if(k<4){const l=new T.PointLight(side===1?0x18b3eb:0xff367f,18,9,2);l.position.set(side*3,2.3,z+1);s.add(l);}}}
 for(let i=0;i<7;i++)box(s,.12,.014,1.1,std(0xd6b06b,.75),0,.015,1-i*3);robot(s,0,-6,.73,0x709399);if(!wet)q.usePost=true;if(on&&!wet)q.bloom=true;return q;
}
function scaleScene(){const q=city(false);q.c.position.set(12,9,19);q.c.lookAt(0,4,-12);q.c.updateMatrixWorld();return q;}
// Depth-aware single scattering: actual orthographic occluder depth from the scene, integrated along camera rays.
const volShader={
 uniforms:{tColor:{value:null},tDepth:{value:null},tShadow:{value:null},invProjection:{value:new T.Matrix4()},cameraWorld:{value:new T.Matrix4()},lightVP:{value:new T.Matrix4()},lightDir:{value:v(0,0,0)},amount:{value:1}},
 vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`#include <packing>
 varying vec2 vUv; uniform sampler2D tColor,tDepth,tShadow; uniform mat4 invProjection,cameraWorld,lightVP; uniform vec3 lightDir;uniform float amount;
 float visibility(vec3 p){vec4 h=lightVP*vec4(p,1.0);vec3 n=h.xyz/h.w*.5+.5;if(n.x<0.||n.x>1.||n.y<0.||n.y>1.||n.z>1.)return 1.;return step(n.z-.0015,unpackRGBAToDepth(texture2D(tShadow,n.xy)));}
 void main(){float depth=texture2D(tDepth,vUv).x;vec4 pp=invProjection*vec4(vUv*2.-1.,depth*2.-1.,1.);pp/=pp.w;vec3 end=(cameraWorld*pp).xyz,origin=cameraWorld[3].xyz;vec3 ray=normalize(end-origin);float len=min(length(end-origin),42.);float stepLen=len/40.;float trans=1.;vec3 scatter=vec3(0.);float phase=0.35+0.65*pow(max(0.,dot(ray,lightDir)),4.);
 for(int i=0;i<40;i++){vec3 p=origin+ray*(float(i)+.5)*stepLen;float density=.022*exp(-max(p.y,0.)*.13)*amount;float vis=visibility(p);float alpha=1.-exp(-density*stepLen);scatter+=trans*alpha*(vec3(.045,.07,.055)+vis*phase*vec3(3.6,2.7,1.25));trans*=1.-alpha;}
 vec3 color=texture2D(tColor,vUv).rgb;gl_FragColor=vec4(color*trans+scatter,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`};
function renderVolume(q){
 const target=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,depthBuffer:true});target.depthTexture=new T.DepthTexture(W,H);
 const shadow=new T.WebGLRenderTarget(512,512,{depthBuffer:true});shadow.texture.minFilter=shadow.texture.magFilter=T.NearestFilter;
 const lc=new T.OrthographicCamera(-22,22,22,-22,.1,80);lc.position.copy(q.l.position);lc.lookAt(q.l.target.position);lc.updateMatrixWorld();
 const dep=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});const override=q.s.overrideMaterial;const bg=q.s.background;q.s.background=rgb(0xffffff);q.s.overrideMaterial=dep;
 renderer.setRenderTarget(shadow);renderer.render(q.s,lc);q.s.overrideMaterial=override;q.s.background=bg;
 renderer.setRenderTarget(target);renderer.render(q.s,q.c);renderer.setRenderTarget(null);
 const m=new T.ShaderMaterial({uniforms:T.UniformsUtils.clone(volShader.uniforms),vertexShader:volShader.vertexShader,fragmentShader:volShader.fragmentShader,depthTest:false,depthWrite:false});
 Object.assign(m.uniforms.tColor,{value:target.texture});m.uniforms.amount.value=q.volumeAmount;m.uniforms.tDepth.value=target.depthTexture;m.uniforms.tShadow.value=shadow.texture;m.uniforms.invProjection.value.copy(q.c.projectionMatrixInverse);m.uniforms.cameraWorld.value.copy(q.c.matrixWorld);m.uniforms.lightVP.value.multiplyMatrices(lc.projectionMatrix,lc.matrixWorldInverse);m.uniforms.lightDir.value.copy(lc.position).sub(q.l.target.position).normalize();
 const fs=new T.Scene();fs.add(new T.Mesh(new T.PlaneGeometry(2,2),m));renderer.render(fs,new T.Camera());m.dispose();target.dispose();shadow.dispose();dep.dispose();
}
function post(q){
 const comp=new EffectComposer(renderer);comp.setSize(W,H);comp.addPass(new RenderPass(q.s,q.c));
 if(q.dof){comp.addPass(new BokehPass(q.s,q.c,{focus:q.dof,aperture:.022,maxblur:.014}));}
 if(q.bloom){comp.addPass(new UnrealBloomPass(new T.Vector2(W,H),.28,.26,1.10));}
 if(q.grade){comp.addPass(new ShaderPass({uniforms:{tDiffuse:{value:null}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 vUv;uniform sampler2D tDiffuse;void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,.82);c*=mix(vec3(.78,.96,1.10),vec3(1.20,1.04,.82),smoothstep(.12,.9,l));gl_FragColor=vec4(c,1.);}' }));}
 comp.addPass(new OutputPass());comp.render();comp.dispose();
}
const cases=[
 ['volumetric','01 · Volumetric lighting','Depth + occluder-map single scattering (40 samples) · same forest',forest],
 ['pbr','02 · Physically based rendering','Lambert → standard GGX PBR; roughness, metalness & normal maps · same studio',on=>materialScene('pbr',on)],
 ['planar','03 · Planar reflection','Matte plane → mirrored camera render; ripple UV distortion · same canal',canal],
 ['aerial','04 · Atmospheric perspective','No fog → exponential distance fog · same city',city],
 ['dof','05 · Cinematic depth of field','Sharp all depths → BokehPass, focus at robot visor · same camera',on=>portrait(on,'dof')],
 ['contact','06 · Contact & cast shadows','Shadow map disabled → enabled · identical lighting and objects',contact],
 ['bloom','07 · Emissive bloom','Emissive geometry only → thresholded multiscale bloom · identical emissive energy',on=>neon(on,false)],
 ['normal','08 · Normal mapping','Normal map off → procedural tangent-space normal map · same geometry',on=>materialScene('normal',on)],
 ['clearcoat','09 · Clear coat','Same red substrate; secondary clearcoat lobe 0 → 1',on=>materialScene('clearcoat',on)],
 ['wetness','10 · Wet surface','Same pavement; roughness .87 → .18 · environment/light response',on=>neon(on,true)],
 ['rim','11 · Rim lighting','Same robot; add cyan back light only',on=>portrait(on,'rim')],
 ['grade','12 · Color grading','Neutral → controlled warm highlights / cool shadows (not a LUT)',on=>portrait(on,'grade')],
 ['upscale','13 · Render scale / upscaling baseline','640×360 native vs 320×180 bilinear → 640×360 · NOT FSR or DLSS',scaleScene]
];
const byId=Object.fromEntries(cases.map(x=>[x[0],x]));
function renderOne(data,on,canvas,scale){
 renderer.setSize(scale?W/2:W,scale?H/2:H,false);
 const q=data[3](on);
 if(q.volume)renderVolume(q);else if(q.usePost||q.dof||q.bloom||q.grade)post(q);else renderer.render(q.s,q.c);
 const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='medium';ctx.drawImage(renderer.domElement,0,0,W,H);
 let geo=new Set(),mat=new Set();q.s.traverse(o=>{if(o.geometry)geo.add(o.geometry);if(o.material)mat.add(o.material);});for(const g of geo)g.dispose();for(const m of mat)m.dispose();q.reflector?.dispose();q.l.shadow.map?.dispose();
}
window.renderPair=async id=>{
 const data=byId[id];if(!data)throw Error('unknown case');
 document.querySelector('#title').textContent=data[1];document.querySelector('#caption').textContent=data[2];document.querySelector('#choice').value=id;
 document.querySelector('#leftLabel').textContent=id==='upscale'?'NATIVE 640 × 360':'BASELINE / OFF';
 document.querySelector('#rightLabel').textContent=id==='upscale'?'320 × 180 → 640 × 360 BILINEAR':'EFFECT ON';
 const l=document.querySelector('#left'),r=document.querySelector('#right');
 renderOne(data,false,l,false);renderOne(data,true,r,id==='upscale');
 const a=l.getContext('2d').getImageData(0,0,W,H).data,b=r.getContext('2d').getImageData(0,0,W,H).data;
 let changed=0,abs=0,nonzero=0;for(let i=0;i<a.length;i+=4){let d=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);if(d>8)changed++;abs+=d;if(a[i]+a[i+1]+a[i+2]>15&&b[i]+b[i+1]+b[i+2]>15)nonzero++;}
 const glError=renderer.getContext().getError();document.querySelector('#status').textContent='Rendered · changed pixels '+(100*changed/(W*H)).toFixed(1)+'% · WebGL error '+glError;
 return {id,changedPixels:changed,meanAbsoluteRGBDifference:abs/(W*H*3),nonBlackPixelsBoth:nonzero,glError};
};
window.caseIds=cases.map(c=>c[0]);const select=document.querySelector('#choice');for(const [id,name] of cases){const o=document.createElement('option');o.value=id;o.textContent=name;select.append(o);}select.onchange=()=>window.renderPair(select.value);document.querySelector('#rerender').onclick=()=>window.renderPair(select.value);
await window.renderPair(cases[0][0]);
window.ready=true;
