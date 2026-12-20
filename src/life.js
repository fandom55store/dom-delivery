// Street life: pavement props, lamp glow, hanging lanterns, pigeons, lost beanies, dust and confetti.
import * as T from 'three';
import {Kit,paint,seeded} from './mesh.js';
import {PROPS,POSTS,ZS,XS,CW,BEANIES,MEDIAN,MW,SAID,NAHHAS} from './map.js';
import {fair} from './landmarks.js';
const HP=Math.PI/2;
// Models face +z (towards the road); white parts take the instance colour.
function models(lite=false){const kit=()=>Object.assign(new Kit(),{lite});
 const car=kit();car.box('#fff',0,.68,0,4.2,.6,1.7).box('#3b3350',-.2,1.2,0,2.2,.52,1.46).box('#fff',-.25,1.5,0,1.8,.1,1.4).box('#d9d2d6',2.12,.55,0,.1,.18,1.6).box('#d9d2d6',-2.12,.55,0,.1,.18,1.6);for(const x of [-1.35,1.35])for(const z of [-.78,.78])car.cyl('#1d1922',x,.33,z,.33,.2,1,12,HP).cyl('#a8a0b0',x,.33,z,.17,.22,1,8,HP);
 const kiosk=kit();kiosk.box('#fff',0,.55,0,2.6,1.1,1.4).box('#efe0c8',0,1.75,-.3,2.6,1.4,.8).box('#4a3340',0,1.75,.12,2.2,1.1,.06).box('#fff',0,2.5,.15,3,.1,2,.12).box('#efe0c8',0,1.12,.6,2.5,.08,.5);for(let i=0;i<14;i++)kiosk.box(['#d8577a','#ffce5c','#5fb89a','#8fa6d8'][i%4],-.95+i%7*.32,1.4+(i>6?.45:0),.2,.2,.32,.1);kiosk.box('#b8323f',1.75,.75,.1,.7,1.5,.7).box('#e9f3f6',1.75,.9,.47,.5,.9,.04);
 const cart=kit();cart.box('#fff',0,.85,0,2.3,.6,1.1).box('#f2b63d',0,1.18,0,2.4,.08,1.2).box('#f2b63d',0,.6,.56,2.3,.06,.04);for(const x of [-.75,.75])for(const z of [-.58,.58])cart.ring('#5a3a2a',x,.42,z,.38,.05).cyl('#5a3a2a',x,.42,z,.08,.1,1,8,HP);cart.cyl('#b9b4c6',-.6,1.55,0,.34,.7,1,14).ball('#d8d2de',-.6,1.95,0,.62,.4,.62);for(let i=0;i<9;i++)cart.ball(['#d9823c','#c96a2c','#e6a04c'][i%3],.2+i%3*.32,1.32+(i>5?.16:0),-.25+(i/3|0)%2*.35,.32,.26,.3);cart.rod('#5a4038',[.2,1.2,-.4],[.2,3,-.4],.04).cyl('#fff',.2,2.95,-.3,1.7,.55,.05,8);
 const cafe=kit();for(const x of [-1.2,1.1]){cafe.cyl('#c9a27a',x,.8,0,.42,.06,1,12).cyl('#5a4038',x,.4,0,.05,.8,1,6).cyl('#b5532f',x-.1,.92,.1,.07,.18,1.1,8).cyl('#b5532f',x+.15,.92,-.08,.07,.18,1.1,8);for(const d of [-.75,.75])cafe.box('#fff',x+d,.48,0,.46,.06,.46).box('#fff',x+d*1.28,.85,0,.05,.7,.46).box('#5a4038',x+d,.24,.18,.4,.46,.05).box('#5a4038',x+d,.24,-.18,.4,.46,.05);}
 return {parked:car,kiosk,cart,cafe};}
const TINT={parked:['#e4dcd6','#8a2f45','#4f6a94','#3a3442','#7a8f6a','#c9a24b'],kiosk:['#c23a47','#2f6f9a','#3d8a5a','#e08a2c'],cart:['#3d8a6a','#b8465a','#4f6a94'],cafe:['#8a5a3a','#3d6a8a','#a33445']};

export function makeLife(scene,{put,inst,plain,glow,lods}){
 const rnd=seeded(631),M=models(),M2=models(true),L=new Kit(),k=new Kit(),spots=[];
 for(const kind of ['parked','kiosk','cart','cafe'])for(const [m,list] of inst(M[kind],plain,PROPS.filter(p=>p.kind===kind),(o,p)=>{o.position.set(p.x,kind==='parked'?.08:.16,p.z);o.rotation.y=kind==='parked'?(p.c>.5?Math.PI:0):p.side>0?Math.PI:0;},true)){m.receiveShadow=true;lods.push([m,m.geometry,M2[kind]=M2[kind].build?M2[kind].build():M2[kind]]);list.forEach((p,i)=>{m.setColorAt(i,new T.Color(TINT[kind][Math.floor(p.c*97)%TINT[kind].length]));if(kind==='kiosk'||kind==='cart')spots.push([p.x,2.6,p.z,2.6]);});}
 for(const p of PROPS)if(['swing','dolls','tent'].includes(p.kind)){fair(k,L,p.kind,p);spots.push([p.x,4.4,p.z-1.5,5]);}
  else if(p.kind==='van')k.box(p.c<.5?'#efe6dc':'#d9cfc8',p.x,1.25,p.z,1.9,1.6,4.8).box('#3b3350',p.x,1.6,p.z-.1,1.94,.6,4).box('#8d5bd0',p.x,.9,p.z,1.95,.18,4.84).box('#1d1922',p.x,.35,p.z-1.5,2,.6,.6).box('#1d1922',p.x,.35,p.z+1.5,2,.6,.6);
  else if(p.kind==='slide')k.box('#1f9c94',p.x-1.6,1.1,p.z,1,2.2,.9).box('#ffce5c',p.x+.5,1.15,p.z,3.6,.12,.8,0,0,-.55).box('#c23a47',p.x-1.6,2.9,p.z,1.2,.1,1.1);
 // El-Bahr street island: kerb, hedge and the black and gold railing.
 for(const m of MEDIAN){const w=m.x1-m.x0,x=(m.x0+m.x1)/2;if(w<4)continue;k.box('#b39a94',x,.1,-50,w,.24,MW*2).box('#5c8552',x,.25,-50,w-.5,.12,MW*2-.5);for(let q=m.x0+.6;q<m.x1;q+=2.1)for(const s of [-1,1]){k.box('#262030',q,.62,-50+s*1.35,.07,.85,.07).ball('#f2b63d',q,1.08,-50+s*1.35,.16);if(q+2<m.x1)k.ring('#f2b63d',q+1.05,.6,-50+s*1.35,.28,.035,0,0,0,true);}for(const s of [-1,1])for(const y of [.35,.92])k.box('#262030',x,y,-50+s*1.35,w-1,.05,.05);for(let i=0;i<w/5;i++)k.ball(['#e2698c','#ffd166','#b68af6'][i%3],m.x0+2+i*5,.5,-50+(i%2-.5),.8,.6,.8);}
 // Yellow box junctions where El-Bahr meets the cross streets.
 for(const c of XS)if(c!==-180&&c<1180)for(let i=-4;i<=4;i++)for(const s of [-1,1])k.box('#d9ae3c',c+i*1.15,.015,-50,.13,.02,10,0,s*.62,0);
 // Lanterns and little flags strung across the narrow streets.
 const flags=['#c23a47','#f3e1c4','#7340b8','#e7b04b','#1f9c94'];
 for(const j of [SAID,NAHHAS])for(let x=-470,n=0;x<480;x+=26,n++){if(XS.some(c=>Math.abs(c-x)<9))continue;const r=ZS[j],W=r.w/2+4,h=7.4;let a=null;for(let i=0;i<=12;i++){const t=i/12,p=[x,h-Math.sin(t*Math.PI)*1.3,r.z-W+t*W*2];if(a)k.rod('#2b2033',a,p,.02);a=p;
   if(n%2&&i>0&&i<12)k.quad([x,p[1],p[2]-.3],[x,p[1],p[2]+.3],[x,p[1]-.7,p[2]],[x,p[1]-.7,p[2]],[1,0,0],null,flags[i%5]).quad([x,p[1],p[2]+.3],[x,p[1],p[2]-.3],[x,p[1]-.7,p[2]],[x,p[1]-.7,p[2]],[-1,0,0],null,flags[i%5]);
   else if(!(n%2)&&(i===3||i===6||i===9)){const c=['#ffb04a','#ff6f8f','#7fe0c0'][i/3-1],y=p[1]-.75;k.cyl('#c99a3c',x,y+.5,p[2],.28,.3,.1,6).cyl('#c99a3c',x,y-.42,p[2],.22,.12,1.2,6);L.cyl(c,x,y,p[2],.24,.72,1.25,6);spots.push([x,y,p[2],2.4]);}}}
 put(k,plain,true,0,false,120);put(L,glow);
 // Soft glow around every lamp: one draw call, no post-processing.
 const dot=paint(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.18,'#c9c9c9');q.addColorStop(.5,'#3a3a3a');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,64,64);});
 const points=(n,blend,tex)=>{const g=new T.BufferGeometry(),pos=new Float32Array(n*3),col=new Float32Array(n*3),size=new Float32Array(n);g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));g.setAttribute('size',new T.BufferAttribute(size,1));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:blend,uniforms:{map:{value:tex},scale:{value:500},power:{value:1}},vertexShader:'attribute float size;attribute vec3 color;varying vec3 c;varying float f;uniform float scale;void main(){c=color;vec4 p=modelViewMatrix*vec4(position,1.);f=clamp(1.-(-p.z-60.)/240.,0.,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(260.,size*scale/max(.5,-p.z));}',fragmentShader:blend===T.AdditiveBlending?'varying vec3 c;varying float f;uniform sampler2D map;uniform float power;void main(){gl_FragColor=vec4(c*texture2D(map,gl_PointCoord).r*f*power,1.);}':'varying vec3 c;varying float f;void main(){vec2 d=gl_PointCoord-.5;if(dot(d,d)>.25)discard;gl_FragColor=vec4(c,.75*f);}'});
  const p=new T.Points(g,m);p.frustumCulled=false;scene.add(p);return {p,g,m,pos,col,size};};
 const all=[...POSTS.filter(p=>p.lamp).map(p=>[p.x,6.65,p.z-p.side*1.75,4]),...spots],halo=points(all.length,T.AdditiveBlending,dot);all.forEach(([x,y,z,s],i)=>{halo.pos.set([x,y,z],i*3);halo.col.set([.62,.36,.14],i*3);halo.size[i]=s;});

 // Pigeons peck in the square and the park, and burst into the air when the bike or the horn comes close.
 const bird=new Kit().ball('#d8d2dc',0,0,0,.42,.2,.18).ball('#8a8296',.22,.09,0,.14,.14,.12).box('#bdb5c6',-.26,.01,0,.2,.03,.14),wing=new Kit().flat(-.12,.14,0,.42,0,'#f1ecf4').quad([-.12,0,0],[.14,0,0],[.14,0,.42],[-.12,0,.42],[0,-1,0],null,'#a79fb2'),flock=[],NB=54,o=new T.Object3D();
 const bm=new T.InstancedMesh(bird.build(),plain,NB),wm=new T.InstancedMesh(wing.build(),plain,NB*2);for(const m of [bm,wm]){m.frustumCulled=false;scene.add(m);}
 const homes=[[-12,-28],[14,-24],[232,-10],[60,-1130],[-420,-1322]];for(let i=0;i<NB;i++){const [x,z]=homes[i%5],a=i*2.4,r=1+i%7*.6;flock.push({hx:x+Math.cos(a)*r,hz:z+Math.sin(a)*r*.6,a,g:i%5,up:0,t:rnd()*9,x:0,y:0,z:0});}
 const scare=homes.map(()=>0);
 // Beanies to collect.
 const hat=new Kit().ball('#3a2f4a',0,.12,0,.9,.95,.9).cyl('#7340b8',0,-.12,0,.5,.28,1,18).ball('#b68af6',0,.62,0,.26);const hats=BEANIES.map(b=>{const g=new T.Group(),m=new T.Mesh(hat.build(),plain),r=new T.Mesh(new T.RingGeometry(.75,.9,28).rotateX(-HP),new T.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.8,depthWrite:false}));r.position.y=-.95;g.add(m,r);g.position.set(b.x,1.25,b.z);scene.add(g);return {g,m,b};});
 // Particles: dust, tyre smoke, confetti.
 const NP=220,dust=points(NP,T.NormalBlending),parts=Array.from({length:NP},()=>({l:0}));let next=0;const c=new T.Color();
 const spawn=(x,y,z,vx,vy,vz,l,s,color,g=0)=>{const p=parts[next];Object.assign(p,{x,y,z,vx,vy,vz,l,m:l,s,g});c.set(color);dust.col.set([c.r,c.g,c.b],next*3);next=(next+1)%NP;};
 return {halo:halo.m,spawn,
  hats(found){hats.forEach(h=>h.g.visible=!found.has(h.b.id));},
  confetti(x,y,z){for(let i=0;i<60;i++){const a=rnd()*6.3,v=2+rnd()*4;spawn(x,y,z,Math.cos(a)*v,4+rnd()*5,Math.sin(a)*v,1.6+rnd(),.16,['#b68af6','#ffb46b','#7fe0c0','#ff8fb0','#fff0c8'][i%5],-9);}},
  scare(x,z,r){homes.forEach(([hx,hz],i)=>{if(Math.hypot(hx-x,hz-z)<r)scare[i]=7;});},
  update(t,dt,b,h){const sc=h*.9;halo.m.uniforms.scale.value=dust.m.uniforms.scale.value=sc;
   homes.forEach(([x,z],i)=>{scare[i]=Math.max(0,scare[i]-dt);if(Math.hypot(x-b.x,z-b.z)<9&&Math.abs(b.v)>2)scare[i]=7;});
   flock.forEach((p,i)=>{const go=scare[p.g]>0;p.up+=((go?1:0)-p.up)*Math.min(1,dt*(go?1.6:.5));const u=p.up,R=u*(9+i%5*1.6),a=p.a+t*.9*(i%2?1:-1)*(u>.02?1:0);o.position.set(p.hx+Math.cos(a)*R,.3+u*(8+i%6*1.5)+(u<.02?Math.abs(Math.sin(t*5+p.t))*.04:Math.sin(t*3+p.t)*.4),p.hz+Math.sin(a)*R);o.rotation.set(0,u>.02?-a-(i%2?HP:-HP):p.a,u<.02?-Math.max(0,Math.sin(t*3+p.t*3))*.5:.1);o.scale.setScalar(1);o.updateMatrix();bm.setMatrixAt(i,o.matrix);
    const f=u>.03?Math.sin(t*22+p.t)*.9:1.45;for(const s of [0,1]){const q=o.matrix.clone(),w=new T.Matrix4().makeRotationX(s?Math.PI+f:-f);q.multiply(w);if(u<=.03)q.scale(new T.Vector3(1,1,.5));wm.setMatrixAt(i*2+s,q);}});bm.instanceMatrix.needsUpdate=wm.instanceMatrix.needsUpdate=true;
   hats.forEach((h,i)=>{if(h.g.visible){h.m.rotation.y=t*1.8+i;h.m.position.y=Math.sin(t*2.4+i)*.14;}});
   parts.forEach((p,i)=>{if(p.l>0){p.l-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y=Math.max(.06,p.y+p.vy*dt);p.z+=p.vz*dt;dust.pos.set([p.x,p.y,p.z],i*3);dust.size[i]=p.g?p.s:p.s*(1.6-p.l/p.m)*Math.min(1,p.l/p.m*2);}else dust.size[i]=0;});dust.g.attributes.position.needsUpdate=dust.g.attributes.size.needsUpdate=dust.g.attributes.color.needsUpdate=true;}};
}
