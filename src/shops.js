// Shop fronts you can read from the bike: one stamp per kind of shop (the supermarket open with shelves and a man at the door,
// the pharmacy with its glass door and green cross, the greengrocer's crates on the pavement...). Only the shops near the rider are drawn.
// Local frame of a stamp: the building front at z=0, the street towards +z, 6 m wide along x, the floor at y=0.
// A stamp is drawn with the kit pushed IN by SINK, so what it lays out at z 0..1.5 ends up inside the shop; out() draws on the front itself.
import * as T from 'three';
import {Kit,seeded} from './mesh.js';
const SKIN=['#c08a62','#a8714e','#d0a07a'],HAIR='#1c1418',GOODS=['#c4453f','#e2b23a','#2f8a7a','#4f6a94','#f0f0e8','#7340b8','#e07a2f','#3f7d3c'];
// A shopkeeper, low on detail: legs, shirt or galabiya, arms, head and hair.
function man(k,x,z,shirt,{robe=false,ry=0,skin=0}={}){const c=Math.cos(ry),s=Math.sin(ry),P=(dx,dz)=>[x+dx*c+dz*s,z-dx*s+dz*c],b=(col,dx,y,dz,w,h,d)=>{const [X,Z]=P(dx,dz);k.box(col,X,y,Z,w,h,d,0,ry,0);};
 if(robe)b(shirt,0,.72,0,.5,1.44,.32);else{b('#2b2430',-.1,.42,0,.15,.84,.17);b('#2b2430',.1,.42,0,.15,.84,.17);}
 b(shirt,0,1.14,0,.48,.62,.28);b(shirt,-.31,1.1,0,.13,.56,.15);b(shirt,.31,1.1,0,.13,.56,.15);const [X,Z]=P(0,0);k.ball(SKIN[skin],X,1.62,Z,.3).ball(HAIR,X,1.7,Z,.31,.16,.31);}
const SINK=1.75,out=(k,f)=>{const o=k.oz;k.oz=0;f();k.oz=o;};
// A glass shop front across the whole opening: frame and mullions here, the glass itself is one see-through pane per shop (makeShops).
const front=(k,col)=>out(k,()=>{k.box(col,0,2.66,-.04,6,.12,.12).box(col,0,.06,-.04,6,.12,.12);for(const x of [-2.94,-1.1,1.1,2.94])k.box(col,x,1.35,-.04,.1,2.7,.12);k.box('#c8ccd0',.95,1.2,.04,.05,.5,.05);});
const glassDoor=(k,frame,pane)=>{k.box(frame,0,1.35,.06,1.9,2.7,.1).box(pane,0,1.3,.1,1.6,2.45,.06).box(frame,.62,1.3,.14,.06,.3,.06).box('#d8d0c8',0,.06,.45,2.4,.12,.8);};
const shelf=(k,x,z,w,d,r,levels=3)=>{k.box('#e8e2d8',x,1,z,w,2,.08);for(let i=0;i<levels;i++){const y=.3+i*.6;k.box('#d8d0c4',x,y,z+d/2,w,.05,d);k.box('#ffffff',x,y+.01,z+d+.01,w,.06,.02);for(let g=0;g<Math.floor(w/.24);g++){const c=GOODS[Math.floor(r()*GOODS.length)],gx=x-w/2+.14+g*.24;if(r()<.4)for(const o of [-.12,.12])k.cyl(c,gx,y+.17,z+d/2+o,.06,.3,.7,6);else k.box(c,gx,y+.15,z+d/2,.18,.26+r()*.1,d*.7);}}};
const crate=(k,x,y,z,fruit,tilt=0)=>{k.box('#a5774a',x,y,z,.62,.26,.44,tilt);for(let i=0;i<6;i++)k.ball(fruit,x-.2+(i%3)*.2,y+.16,z-.1+(i>2?.2:0),.17);};
// Same order as SHOPS in city.js.
export const STAMPS={
 'حلويات المولد':(k,r)=>{k.box('#e8f0f2',0,.5,1,3.6,1,.7).box('#bfe3ea',0,1.05,1,3.5,.1,.62);for(let i=0;i<10;i++)k.box(['#f08aa8','#ffd23f','#7ac74f','#ffffff'][i%4],-1.55+i*.34,1.2,1,.26,.18,.4);for(const x of [-1.2,1.2])k.cyl('#f08aa8',x,1.45,1,.16,.5,.2,8).ball('#f6dfc8',x,1.8,1,.2);man(k,0,.35,'#ffffff');},
 'حمص وحلاوة':(k,r)=>{for(let i=0;i<5;i++){const x=-2+i*1;k.cyl('#c9a36a',x,.35,1,.34,.7,.85,8).ball(['#e8c88a','#b8763a','#f0e0b8'][i%3],x,.72,1,.5,.16,.5);}man(k,.4,.3,'#e8e0d0',{robe:true});},
 'كشري':(k,r)=>{k.box('#cfc4b8',0,.5,.8,3.8,1,.8).box('#8f1f24',0,.5,1.21,3.8,.7,.02);for(const x of [-1.2,0,1.2])k.cyl('#b8b8c0',x,1.22,.8,.36,.44,1,12).cyl('#c9a06a',x,1.45,.8,.3,.02,1,12);man(k,0,.25,'#ffffff');},
 'فول وطعمية':(k,r)=>{k.box('#3f7d5a',0,.75,1.3,2.4,.8,1).box('#e2b23a',0,1.17,1.3,2.5,.06,1.1);for(const x of [-.9,.9])k.cyl('#2b2430',x,.28,1.82,.28,.12,1,10,Math.PI/2);k.cyl('#b5733a',-.5,1.5,1.3,.32,.6,.8,12).box('#c9a06a',.6,1.3,1.3,.8,.16,.5);man(k,1.6,1,'#e8e0d0',{robe:true,ry:-.6});},
 'صيدلية':(k,r)=>{front(k,'#e8eef0');shelf(k,-1.6,-.4,2.4,.4,r,4);shelf(k,1.6,-.4,2.4,.4,r,4);k.box('#f4f4f4',0,.5,.9,2.4,1,.5);man(k,0,.5,'#f4f4f4');out(k,()=>{for(const [w,h] of [[.7,.22],[.22,.7]])k.box('#2fbf6a',2.2,3.25,.55,w,h,.12);k.box('#e8eef0',2.2,3.25,.3,.1,.1,.5);});},
 'موبايلات':(k,r)=>{front(k,'#2b2430');k.box('#2b2430',0,.45,.7,3.2,.9,.6).box('#bfe3ea',0,.95,.7,3.1,.1,.55);for(let i=0;i<9;i++)k.box('#1c1418',-1.3+i*.32,1.06,.7,.16,.03,.3);k.box('#f4f4f4',2.2,1.5,.1,1,1.8,.06);for(let i=0;i<8;i++)k.box(GOODS[i],1.9+(i%2)*.5,.9+Math.floor(i/2)*.4,.16,.3,.3,.04);man(k,-.5,.25,'#23498f');},
 'قهوة':(k,r)=>{for(const x of [-1.6,1.4]){k.cyl('#e8e0d0',x,.72,1.5,.38,.04,1,12).cyl('#5a3a26',x,.36,1.5,.05,.72,1,6);for(const d of [-.6,.6])k.box('#8a5a3a',x+d,.24,1.5,.42,.48,.42).box('#8a5a3a',x+d+(d>0?.2:-.2),.6,1.5,.06,.6,.42);}k.cyl('#3f7d9a',.1,.4,1.3,.12,.8,.6,8).ball('#c4453f',.1,.9,1.3,.2);man(k,.2,.6,'#f4f4f4',{ry:.3});},
 'مكتبة':(k,r)=>{k.box('#5a3a26',0,.9,.45,3,1.8,.3,-.15);for(let i=0;i<4;i++)for(let j=0;j<7;j++)k.box(GOODS[(i*7+j)%GOODS.length],-1.2+j*.4,.4+i*.42,.62-i*.06,.32,.38,.03,-.15);man(k,2,.6,'#3d3a7a',{ry:-.8});},
 'حلاق':(k,r)=>{front(k,'#2b2430');k.box('#bfe3ea',0,1.5,-.4,3.4,1.2,.05);for(const x of [-1,1])k.box('#c4453f',x,.45,.5,.6,.5,.6).box('#c4453f',x,.95,.25,.6,.6,.12);man(k,-1.6,.6,'#f4f4f4');out(k,()=>{for(let i=0;i<8;i++)k.cyl(i%2?'#f4f4f4':'#c4453f',2.6,1.2+i*.14,.25,.11,.14,1,10);k.ball('#e8e0d0',2.6,2.35,.25,.24);});},
 'عصير قصب':(k,r)=>{k.box('#4f7a1f',0,.55,.8,3.4,1.1,.7).box('#c8ccd0',.8,1.4,.8,.8,.6,.5);for(let i=0;i<7;i++)k.rod('#7aa83a',[-2.6+i*.12,0,.25],[-2.2+i*.12,2.4,.08],.045);for(let i=0;i<4;i++)k.cyl('#c9d48a',-.9+i*.35,1.2,.8,.08,.2,1,8);man(k,0,.25,'#f4f4f4');},
 'مخبز':(k,r)=>{k.box('#c8b8a0',0,.55,.6,3.6,1.1,.5);for(let i=0;i<3;i++){k.box('#8a5a3a',0,1.16+i*.02,.6,3.4,.04,.45);for(let j=0;j<9;j++)k.ball('#e0b070',-1.5+j*.37,1.2,.6,.3,.12,.3);}for(let i=0;i<5;i++)k.box('#8a5a3a',2.4,.25+i*.35,1.3,.9,.04,.6).box('#d9a86a',2.4,.3+i*.35,1.3,.8,.06,.5);man(k,-.6,.2,'#ffffff');},
 'ترزي':(k,r)=>{k.cyl('#2b2430',-1.8,.5,.6,.03,1,1,6).cyl(GOODS[Math.floor(r()*8)],-1.8,1.35,.6,.26,.7,.75,10).ball('#e8e0d0',-1.8,1.85,.6,.24);for(let i=0;i<5;i++)k.cyl(GOODS[i+1],.4+i*.36,1.5,.2,.14,1.3,1,10,0,0,Math.PI/2);k.box('#5a3a26',1.1,1.3,.3,2,.06,.5);man(k,.6,.8,'#574069');},
 'سوبر ماركت':(k,r)=>{shelf(k,-2.3,-.3,1.2,.5,r,4);shelf(k,2.3,-.3,1.2,.5,r,4);
  k.box('#f4f4f4',.9,1,-.1,1,2,.6);for(let i=0;i<4;i++)for(let j=0;j<4;j++)k.cyl(['#c4453f','#2f8a4a','#e8a23a','#3a6ad0'][j],.6+j*.2,.3+i*.45,.05,.06,.32,.75,6);k.box('#cfeaf2',.9,1,.21,.95,1.9,.02);
  k.box('#7a5a3a',-.7,.5,.85,1.2,1,.5).box('#2b2430',-1,1.1,.85,.3,.2,.25).box('#e8e2d8',-.4,1.02,.85,.5,.04,.4);
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)k.box('#9fd3ec',-1.95+j*.42,.15+i*.3,1.3,.4,.28,.3);for(let i=0;i<3;i++)k.ball('#efe6d2',1.5+i*.42,.25,1.3,.4,.5,.3);
  k.box('#5a4a3a',2.65,1.25,1.42,.05,2.5,.05);for(let i=0;i<5;i++)k.box(['#e8c23a','#d8352a','#3a6ad0','#2f8a4a','#f08a1f'][i],2.65,.6+i*.38,1.48,.3,.32,.06);
  man(k,-.7,.35,'#2f6f9a',{ry:.4});},
 'خضار وفاكهة':(k,r)=>{const F=['#d8352a','#f08a1f','#5a9a3a','#f0d23f','#7a2f5a','#e85a3a'];
  for(let i=0;i<8;i++)crate(k,-2.2+(i%4)*1.45,.2+Math.floor(i/4)*.3,.1,F[(i+3)%6]);
  k.box('#8a5a3a',0,.45,1.2,4,.9,1.2,-.2);for(let i=0;i<6;i++){const x=-1.6+(i%3)*1.6,y=.96+(i>2?-.12:.12),z=1.05+(i>2?.4:0);crate(k,x,y,z,F[i],-.2);for(let n=0;n<3;n++)k.ball(F[i],x-.1+n*.1,y+.3,z,.17);k.box('#ffffff',x,y+.55,z-.15,.26,.16,.02).box('#5a4a3a',x,y+.38,z-.16,.02,.24,.02);}
  for(let i=0;i<5;i++)k.ball('#2f6a2a',-1.9+i*.5,.19,2.05,.44,.36,.36);for(let i=0;i<4;i++)k.box('#f0d23f',-2.4+i*.16,2.05-i%2*.06,.5,.08,.4,.08,0,0,.3);
  out(k,()=>k.box('#3f7d3c',0,2.6,.7,5.6,.06,1.4,.2).box('#f4f4f4',0,2.57,.7,5.6,.04,1.35,.2));man(k,2.4,.7,'#8a5a3a',{robe:true,ry:-.5});}};
export function makeShops(scene,mat,names,slots){
 const r=seeded(91),CAP=20,o=new T.Object3D();
 const GLASS=new Set(['صيدلية','موبايلات','حلاق']),pane=new T.InstancedMesh(new T.PlaneGeometry(5.8,2.5).translate(0,1.35,-.04),new T.MeshLambertMaterial({color:'#cfeaf2',transparent:true,opacity:.28,depthWrite:false}),48);pane.count=0;pane.frustumCulled=false;pane.renderOrder=2;scene.add(pane);
 const mesh=names.map(n=>{const f=STAMPS[n];if(!f)return null;const k=new Kit();k.oz=n==='خضار وفاكهة'?-1.2:-SINK;f(k,r);const m=new T.InstancedMesh(k.build(),mat,CAP);m.count=0;m.frustumCulled=false;m.receiveShadow=true;scene.add(m);return m;});
 let lx=1e9,lz=1e9,lr=0;
 return {
  // b = the rider; reach = how far shop fronts are drawn. Re-placed only after the rider has moved a bit.
  update(b,reach=110){if(Math.hypot(b.x-lx,b.z-lz)<12&&reach===lr)return;lx=b.x;lz=b.z;lr=reach;const n=mesh.map(()=>0);
   const near=slots.filter(s=>Math.abs(s.x-b.x)<reach&&Math.abs(s.z-b.z)<reach).sort((p,q)=>(p.x-b.x)**2+(p.z-b.z)**2-(q.x-b.x)**2-(q.z-b.z)**2);
   let g=0;for(const s of near){const m=mesh[s.s];if(!m||n[s.s]>=CAP)continue;o.position.set(s.x,0,s.z);o.rotation.set(0,Math.atan2(s.nx,s.nz),0);o.scale.set(s.w/6,1,1);o.updateMatrix();m.setMatrixAt(n[s.s]++,o.matrix);if(GLASS.has(names[s.s])&&g<48)pane.setMatrixAt(g++,o.matrix);}pane.count=g;pane.instanceMatrix.needsUpdate=true;
   mesh.forEach((m,i)=>{if(!m)return;m.count=n[i];m.instanceMatrix.needsUpdate=true;});}};
}
