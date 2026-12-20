// The people of the town: six kinds of passers-by, customers, riders, drivers and officers.
// Faces stay fully covered (mask or scarf plus dark glasses), like everyone in the Fandom world. Everyone faces +x.
import * as T from 'three';
import {Kit} from './mesh.js';
const S=new T.SphereGeometry(.5,12,8),SM=new T.SphereGeometry(.5,7,5),INK='#1b181f',SHOE='#f4efe6',SOLE='#d9cdbb';
const b=(k,c,x,y,z,w,h=w,d=w,rx,ry,rz)=>k.at(S,c,x,y,z,w,h,d,rx,ry,rz),s=(k,c,x,y,z,w,h=w,d=w,rx,ry,rz)=>k.at(SM,c,x,y,z,w,h,d,rx,ry,rz);
const limb=(k,c,p,r)=>{for(let i=1;i<p.length;i++)k.rod(c,p[i-1],p[i],r[i-1],r[i]);p.forEach((q,i)=>s(k,c,...q,r[i]*2));},lathe=p=>new T.LatheGeometry(p.map(([r,y])=>new T.Vector2(r,y)),14);
const TORSO=lathe([[.165,.84],[.175,.95],[.195,1.12],[.212,1.3],[.185,1.39],[.1,1.455],[.065,1.48]]),ROBE=lathe([[.31,.1],[.3,.12],[.265,.45],[.215,.85],[.21,1.1],[.215,1.28],[.185,1.39],[.1,1.455],[.065,1.48]]),COAT=lathe([[.275,.42],[.265,.44],[.225,.72],[.185,.96],[.2,1.15],[.208,1.29],[.18,1.385],[.1,1.45],[.065,1.48]]);
// Cloth colour c darkened by f. White cloth gives pure greys, which is what the crowd material tints.
const dim=(c,f)=>new T.Color(c).multiplyScalar(f);
function head(k,skin,mask,y=1.66,x=.01){k.rod(skin,[x-.01,y-.26,0],[x,y-.12,0],.062);b(k,skin,x,y,0,.33,.39,.32);for(const z of [-1,1])s(k,skin,x-.01,y,z*.16,.07,.1,.04);
 b(k,mask,x+.035,y-.075,0,.3,.23,.3);k.rod(mask,[x+.12,y-.05,.12],[x-.02,y+.01,.165],.008).rod(mask,[x+.12,y-.05,-.12],[x-.02,y+.01,-.165],.008);glasses(k,x,y);}
function glasses(k,x,y){for(const z of [-1,1]){s(k,INK,x+.142,y+.045,z*.073,.06,.095,.135,0,-z*.32);s(k,'#6d7fa3',x+.168,y+.062,z*.06,.016,.026,.04);k.rod(INK,[x+.13,y+.055,z*.13],[x-.02,y+.05,z*.165],.009);}k.rod(INK,[x+.16,y+.055,-.03],[x+.16,y+.055,.03],.011);}
const hair=(k,c,y=1.66)=>{b(k,c,-.035,y+.065,0,.34,.33,.355);b(k,c,.06,y+.17,0,.24,.11,.28,0,0,-.2);s(k,c,.02,y+.205,.05,.2,.1,.18);};
// Short hair that stays under a cap.
const nape=(k,c)=>b(k,c,-.045,1.665,0,.33,.31,.35);
const scarf=(k,c,y=1.66)=>{b(k,c,-.03,y+.02,0,.39,.45,.4);b(k,dim(c,.93),.055,y+.17,0,.26,.13,.31,0,0,-.35);b(k,c,.01,y-.24,0,.34,.24,.4);b(k,dim(c,.9),.08,y-.31,.04,.24,.26,.3,0,0,.25);};
const collar=(k,c)=>{for(const z of [-1,1])k.box(c,.075,1.45,z*.05,.09,.035,.09,z*.5,0,-.5);};
// Arms and legs are built around their joint at 0,0,0, so they can swing.
function arm(c,skin,{wide=0,short=0,cuff}={}){const k=new Kit(),r=.062+wide*.03;if(short){limb(k,skin,[[0,-.1,0],[.01,-.28,0],[.1,-.5,0]],[.045,.043,.034]);limb(k,c,[[0,0,0],[.005,-.2,0]],[.075,.07]);}
 else{limb(k,c,[[0,0,0],[.01,-.27,0],[.09,-.48,0]],[.074+wide*.015,r,.048+wide*.04]);k.rod(cuff||dim(c,.8),[.082,-.46,0],[.1,-.505,0],.052+wide*.04,.05+wide*.04);}s(k,skin,.115,-.55,0,.085,.12,.06,0,0,.3);s(k,skin,.145,-.53,.02,.035,.07,.035,0,0,.5);return k;}
function leg(c,{shoe=SHOE,sole=SOLE,robe=0}={}){const k=new Kit();if(!robe){limb(k,c,[[0,0,0],[.02,-.38,0],[-.01,-.72,0]],[.098,.076,.06]);k.rod(dim(c,.82),[-.01,-.7,0],[-.01,-.75,0],.067,.069);}else k.rod(c,[0,-.45,0],[0,-.74,0],.055,.05);
 b(k,shoe,.04,-.795,0,.25,.115,.115);k.box(sole,.04,-.838,0,.26,.032,.115).box(dim(shoe,.75),.07,-.742,0,.08,.02,.06);return k;}
const bag=(k,c)=>{b(k,c,-.22,1.16,0,.22,.44,.34);b(k,dim(c,.82),-.31,1.06,0,.1,.2,.26);k.box('#e8c35a',-.36,1.1,0,.012,.02,.1);for(const z of [-1,1])limb(k,dim(c,.75),[[-.12,1.43,z*.12],[.06,1.425,z*.14],[.165,1.3,z*.145],[.165,1.12,z*.16],[-.04,1,z*.2]],[.022,.022,.022,.02,.018]);};
// What each kind wears. c is the main cloth colour; the crowd passes white and tints it per person.
const LOOKS=[
 c=>{const k=new Kit();k.at(TORSO,c,0,0,0,.8,1,1.08);head(k,'#b98a68','#2c3a4e');hair(k,'#2a1d1a');k.rod(dim(c,.8),[.0,1.43,0],[.01,1.475,0],.1,.085);k.box(dim(c,.78),0,.85,0,.28,.035,.37).box('#efdcc8',.158,1.23,0,.02,.13,.17,0,0,.08).box('#7340b8',.17,1.23,0,.014,.07,.1,0,0,.08);limb(k,INK,[[-.06,1.43,-.14],[.16,1.2,0],[.1,.95,.17]],[.016,.016,.016]);k.box(INK,.07,.9,.2,.2,.16,.07).box('#4b4256',.07,.93,.238,.17,.03,.01);
  return {k,arm:arm(c,'#b98a68',{short:1}),leg:leg('#3f5878')};},
 c=>{const k=new Kit();k.at(TORSO,c,0,0,0,.88,1,1.14);head(k,'#d9ab86','#1f1c26');b(k,c,-.09,1.45,0,.27,.2,.36);b(k,dim(c,.85),-.12,1.48,0,.18,.12,.26);k.box(dim(c,.85),.16,1,0,.05,.16,.25,0,0,.05).rod('#efe4d2',[.15,1.42,.045],[.2,1.22,.05],.007).rod('#efe4d2',[.15,1.42,-.045],[.2,1.24,-.05],.007).rod(dim(c,.72),[0,.82,0],[0,.88,0],.165,.17);nape(k,'#241a1a');b(k,'#7340b8',-.015,1.755,0,.36,.26,.36);k.box('#4d2685',.185,1.755,0,.2,.022,.26,0,0,-.12);s(k,'#4d2685',-.015,1.885,0,.05,.03,.05);bag(k,'#3a3344');
  return {k,arm:arm(c,'#d9ab86'),leg:leg('#2d2935',{shoe:'#c4453f'})};},
 c=>{const k=new Kit();k.at(ROBE,c,0,0,0,.92,1,1.06);for(let i=-2;i<3;i++)k.rod(dim(c,.88),[.195-Math.abs(i)*.012,.95,i*.055],[.275-Math.abs(i)*.02,.16,i*.085],.008);k.box(dim(c,.8),.185,1.24,0,.03,.3,.022,0,0,.06);head(k,'#a87857','#e9dfcd');b(k,'#e9dfcd',0,1.44,0,.36,.17,.42);k.rod('#d8cbb4',[.14,1.42,.1],[.205,1.02,.12],.045,.06).rod('#d8cbb4',[.1,1.42,-.12],[.17,1.16,-.13],.045,.055);k.ring('#f4ecdd',0,1.8,0,.135,.052,Math.PI/2).ring('#e6dac4',-.005,1.855,0,.115,.048,Math.PI/2+.12,.1);b(k,'#f4ecdd',0,1.87,0,.25,.16,.25);
  return {k,arm:arm(c,'#a87857',{wide:1}),leg:leg('#a87857',{robe:1,shoe:'#6b4428',sole:'#3a2619'})};},
 c=>{const k=new Kit();k.at(ROBE,c,0,0,0,.86,1,.98);for(let i=-2;i<3;i++)k.rod(dim(c,.86),[.175,.9,i*.05],[.255-Math.abs(i)*.02,.16,i*.085],.008);k.rod(dim(c,.72),[0,.95,0],[0,.995,0],.2,.2);k.box('#e8c35a',.2,.972,0,.02,.05,.06);head(k,'#dcb08c','#f0d9cf');scarf(k,'#d8a7b0');limb(k,'#6b3a2a',[[-.04,1.43,-.13],[.14,1.2,.04],[.05,.92,.22]],[.011,.011,.011]);b(k,'#7d4632',.05,.84,.27,.27,.23,.1);k.box('#5d3020',.05,.9,.325,.2,.09,.015).box('#e8c35a',.05,.865,.335,.035,.03,.012);
  return {k,arm:arm(c,'#dcb08c'),leg:leg('#3a3340',{robe:1,shoe:'#3a2c38',sole:'#221a22'})};},
 c=>{const k=new Kit();k.at(TORSO,c,0,0,0,1,1,1.1);collar(k,dim(c,1));for(let i=0;i<5;i++)s(k,'#54465a',[.178,.188,.2,.208,.19][i],.94+i*.1,0,.022);k.box(dim(c,.86),.19,1.25,.09,.03,.1,.09);k.rod('#4a2f20',[0,.83,0],[0,.88,0],.193,.193);k.box('#d9b45a',.19,.855,0,.02,.04,.05);head(k,'#c2926d','#3d5a4c');nape(k,'#8d8790');b(k,'#5a4636',-.01,1.79,0,.38,.16,.38);b(k,'#4a3829',.12,1.765,0,.2,.05,.27,0,0,-.18);
  return {k,arm:arm(c,'#c2926d'),leg:leg('#6a5a4a',{shoe:'#4a2f20',sole:'#221813'})};},
 c=>{const k=new Kit();k.at(COAT,'#e7dccb',0,0,0,.86,1,1);for(let i=0;i<4;i++)s(k,'#8a6a4a',.185+(i?0:-.01),.96+i*.1,0,.022);k.rod('#d3c5b0',[.168,.95,0],[.225,.5,0],.007).rod('#cdbda6',[0,.93,0],[0,.97,0],.182,.182);head(k,'#e3b994','#54406b');scarf(k,c);bag(k,'#b8465a');
  return {k,arm:arm('#e7dccb','#e3b994'),leg:leg('#4a6288')};}
];
const TINTS=[['#c4453f','#e7e0d2','#2f7a72','#d9a441','#4f6a94'],['#544a66','#b8465a','#3d7a52','#d8d2c4','#35507c'],['#b9c4d2','#e9e2d4','#8a7866','#7d90a8','#6f7f6a'],['#5b3f78','#2d4a5f','#7a3548','#3f5a4a','#33303c'],['#a9c1dc','#e8ddca','#b58f9d','#8fae98','#d8b98a'],['#7340b8','#c96f86','#3d8a86','#d0a04a','#4f5f9a']];
const HIP=.85,SHOULDER=1.37,OUT=[.225,.24,.225,.205,.235,.205],ROBED=k=>k===2||k===3,made=new Map();
// One separate person for a close look, with a right arm that can wave. female picks a suitable kind.
export function figure(female,n=0){const kind=female?[3,5][n%2]:[0,4,1,2][n%4],c=TINTS[kind][(n*3+1)%5],key=kind+c;if(!made.has(key)){const l=LOOKS[kind](c);made.set(key,{body:l.k.build(),arm:l.arm.build(),leg:l.leg.build()});}
 const p=made.get(key),g=new T.Group(),add=(geo,x,y,z)=>{const m=new T.Mesh(geo,MAT);m.castShadow=true;m.position.set(x,y,z);g.add(m);return m;};add(p.body,0,0,0);const legs=[add(p.leg,0,HIP,-.095),add(p.leg,0,HIP,.095)],other=add(p.arm,0,SHOULDER,-OUT[kind]),wave=add(p.arm,0,SHOULDER,OUT[kind]);return {g,wave,other,legs,kind};}
const MAT=new T.MeshLambertMaterial({vertexColors:true});
// The crowd: every kind is three instanced meshes (body, arms, legs). Only grey cloth takes the colour of the person.
export function makeCrowd(scene,count){const mat=new T.MeshLambertMaterial({vertexColors:true});
 mat.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\n#ifdef USE_INSTANCING_COLOR\nif(abs(color.r-color.g)+abs(color.g-color.b)>.0005)vColor.rgb=color.rgb;\n#endif');};
 const size=LOOKS.map((_,i)=>Math.ceil((count-i)/LOOKS.length)),sets=LOOKS.map((look,i)=>{const l=look('#fff'),mk=(k,n)=>{const m=new T.InstancedMesh(k.build(),mat,n);m.frustumCulled=false;m.castShadow=true;m.receiveShadow=false;scene.add(m);return m;};return {body:mk(l.k,size[i]),arm:mk(l.arm,size[i]*2),leg:mk(l.leg,size[i]*2)};});
 const tint=TINTS.map(a=>a.map(c=>new T.Color(c))),used=sets.map(()=>0);
 sets.forEach((q,i)=>{for(const m of [q.body,q.arm,q.leg])for(let n=0;n<m.instanceMatrix.count;n++)m.setColorAt(n,tint[i][0]);});
 const base=new T.Object3D(),part=new T.Object3D(),M=new T.Matrix4();base.rotation.order='YXZ';
 return {
  // w: x, z, yaw, go (0 standing .. 1 walking), step (phase of the walk), p (personal offset), tall.
  // Call only for people near enough to see: each call takes the next free place.
  pose(i,w,t){const kind=i%LOOKS.length,n=used[kind]++,q=sets[kind],c=tint[kind][Math.floor(i/LOOKS.length)%5],robe=ROBED(kind),swing=Math.sin(w.step),a=w.go;
   base.position.set(w.x,.16+a*Math.abs(Math.cos(w.step))*.035,w.z);base.rotation.set(a*swing*.025,w.yaw,-a*.04+(1-a)*Math.sin(t*1.3+w.p)*.012);base.scale.setScalar(w.tall);base.updateMatrix();q.body.setMatrixAt(n,base.matrix);q.body.setColorAt(n,c);for(const z of [0,1]){q.arm.setColorAt(n*2+z,c);q.leg.setColorAt(n*2+z,c);}
   for(const z of [0,1]){const d=z?1:-1;part.position.set(0,HIP,d*.095);part.rotation.set(0,0,a*swing*d*(robe?.24:.5));part.updateMatrix();q.leg.setMatrixAt(n*2+z,M.multiplyMatrices(base.matrix,part.matrix));
    // Standing people hold a phone, or let their arms hang.
    const phone=!z&&i%3===0,hang=.04+Math.sin(t*1.1+w.p+z)*.03;part.position.set(0,SHOULDER,d*OUT[kind]);part.rotation.set(-d*.09+(phone?(1-a)*.35:0),0,-a*swing*d*.5+(1-a)*(phone?1.35+Math.sin(t*2+w.p)*.03:hang));part.updateMatrix();q.arm.setMatrixAt(n*2+z,M.multiplyMatrices(base.matrix,part.matrix));}},
  done(){sets.forEach((q,i)=>{for(const m of [q.body,q.arm,q.leg]){m.count=used[i]*(m===q.body?1:2);m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true;}used[i]=0;});}};}
// Full helmet with a dark visor.
function helmet(k,c,x,y){b(k,c,x,y,0,.38,.38,.36);b(k,c,x+.06,y-.09,0,.3,.22,.31);b(k,INK,x+.065,y+.02,0,.3,.17,.33);s(k,'#6d7fa3',x+.2,y+.055,.05,.03,.035,.12);k.box(dim(c,.7),x-.02,y+.19,0,.26,.02,.06);}
// Someone astride a motorbike: hips on the seat, hands on the bars, feet on the pegs.
export function astride(k,{top='#4a5f86',legs='#2a2431',hat='#e4dcd6',shoe=SHOE,dy=0,vest}={}){const y=dy;k.at(TORSO,top,-.46,.16+y,0,.85,.92,1.06,0,0,-.2);if(vest)k.at(TORSO,vest,-.46,.185+y,0,.93,.88,1.1,0,0,-.2);k.rod(dim(legs,.7),[-.29,.9+y,0],[-.275,.96+y,0],.18,.18);b(k,legs,-.27,.88+y,0,.34,.24,.36);helmet(k,hat,-.1,1.69+y);
 for(const z of [-1,1]){limb(k,top,[[-.17,1.4+y,z*.2],[.1,1.16+y,z*.3],[.34,1.08+y,z*.29]],[.07,.058,.046]);s(k,INK,.39,1.08+y,z*.29,.11,.08,.09);limb(k,legs,[[-.24,.89+y,z*.11],[.12,.76+y,z*.21],[-.03,.4+y,z*.21]],[.1,.078,.058]);b(k,shoe,.03,.32+y,z*.21,.26,.11,.11);}return k;}
// Someone sitting at the wheel of a tuk-tuk or on a cart. x,y is the seat.
export function seated(k,x,y,{top='#6f8fb0',legs='#3a3442',turban,reach=.45}={}){k.at(TORSO,top,x,y-.86,0,.85,1,1.05);b(k,legs,x+.02,y+.04,0,.34,.22,.36);const h=y+.78;head(k,'#b07f5c',turban?'#e9dfcd':'#2c3a4e',h,x+.01);if(turban){k.ring('#f4ecdd',x,h+.14,0,.135,.052,Math.PI/2);b(k,'#f4ecdd',x,h+.2,0,.25,.16,.25);b(k,'#e9dfcd',x,y+.56,0,.36,.17,.42);}else{b(k,'#2a1d1a',x-.035,h+.065,0,.34,.33,.355);}
 for(const z of [-1,1]){limb(k,top,[[x,y+.5,z*.21],[x+.16,y+.26,z*.27],[x+reach,y+.28,z*.2]],[.07,.056,.045]);s(k,'#b07f5c',x+reach+.05,y+.28,z*.2,.09,.08,.08);limb(k,legs,[[x+.05,y+.04,z*.1],[x+.4,y+.02,z*.12],[x+.42,y-.32,z*.12]],[.095,.075,.058]);b(k,INK,x+.47,y-.37,z*.12,.24,.1,.11);}return k;}
// Traffic officer in summer whites; with stop he holds out a round stop paddle.
export function officer(k,stop){const W='#f1eee9',N='#23355f';k.at(TORSO,W,0,0,0,.88,1,1.12);collar(k,W);k.rod(INK,[0,.84,0],[0,.9,0],.172,.175).box('#d9b45a',.16,.87,0,.02,.05,.06).box(INK,.02,.82,-.2,.12,.17,.06).rod(N,[.15,1.4,0],[.185,1.08,0],.022,.032).box('#d9b45a',.165,1.28,-.09,.02,.05,.05);head(k,'#b98a68',N);nape(k,'#241a1a');
 k.rod(N,[-.005,1.755,0],[.0,1.81,0],.172,.18);b(k,W,-.01,1.845,0,.44,.13,.44);k.box(INK,.18,1.765,0,.16,.02,.25,0,0,-.3);s(k,'#e8c35a',.18,1.81,0,.03,.06,.06);
 for(const z of [-1,1]){k.box(N,0,1.425,z*.17,.12,.025,.11,z*.25);limb(k,'#e4ded4',[[0,.85,z*.095],[.02,.47,z*.1],[0,.12,z*.1]],[.1,.077,.06]);b(k,INK,.045,.06,z*.1,.27,.12,.12);}
 limb(k,W,[[0,1.37,-.235],[.02,1.1,-.27],[.12,.9,-.26]],[.074,.06,.048]);s(k,'#b98a68',.14,.85,-.26,.09,.12,.07);
 if(stop){limb(k,W,[[0,1.37,.235],[.25,1.32,.29],[.5,1.5,.3]],[.074,.06,.048]);s(k,'#f4f0ea',.54,1.54,.3,.1,.11,.08);k.rod('#f1eee9',[.55,1.5,.3],[.56,1.76,.3],.014);k.cyl('#c43f4a',.56,1.92,.3,.18,.03,1,18,0,0,Math.PI/2).cyl(W,.56,1.92,.3,.13,.036,1,18,0,0,Math.PI/2).cyl('#c43f4a',.56,1.92,.3,.1,.042,1,18,0,0,Math.PI/2);}
 else{limb(k,W,[[0,1.37,.235],[.02,1.1,.27],[.12,.9,.26]],[.074,.06,.048]);s(k,'#b98a68',.14,.85,.26,.09,.12,.07);}return k;}
