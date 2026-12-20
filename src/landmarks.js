// Tanta's landmarks, modelled from photographs of the real places (simplified, not to scale).
// k = matte parts, L = glowing parts; both are Kits shared with the block they stand in.
import * as T from 'three';
import {Kit,paint,skull,sign,arcade,arch,dome} from './mesh.js';
import {CLOCK,STORE,ALLEY} from './map.js';
const HP=Math.PI/2;
const place=(scene,s,x,y,z,north)=>{s.position.set(x,y,z);if(north)s.rotation.y=Math.PI;scene.add(s);return s;};
const finial=(k,x,y,z,s=1)=>k.rod('#e0b25a',[x,y,z],[x,y+2.2*s,z],.09*s).ball('#e0b25a',x,y+.5*s,z,.5*s).ring('#e0b25a',x,y+2.6*s,z,.36*s,.07*s);

// El-Sayed El-Badawi mosque: striped arcade to the square, two towering minarets at its corners, ribbed domes behind.
export function mosque(k,L,scene){
 const P='#e6bda2',C='#f1dcc2',D='#c99478',R='#b5685a',front=-10,n=9,step=5.3,holes=[];
 for(let i=0;i<n;i++)holes.push([(i-4)*step,3.9,7.9]);
 arcade(k,P,0,.6,front,48.5,10.6,1,holes);for(const [x] of holes){arch(k,R,C,x,6.55,front-.05,1.95,.75,.22,11);arch(k,D,D,x,6.55,front-.02,2.75,.14,.16,14);}
 for(let i=0;i<=n;i++){const x=(i-4.5)*step;k.cyl(C,x,2.9,front+.1,.42,4.6,.9,10).box(D,x,5.35,front+.1,1.25,.45,1.25).box(D,x,.8,front+.1,1.2,.5,1.2);}
 k.box(D,0,.3,8,62,.6,42).box(C,0,11.45,front+.4,49.5,.5,1.8).box(P,0,11,-6.5,49,.5,7).box(P,0,6.2,13.5,56,11.4,34).box(C,0,12.1,13.5,57,.5,35);
 for(let i=0;i<40;i++){const x=-23.9+i*1.225;k.box(C,x,12.1,front+.1,.62,.9,.45).cyl(C,x,12.75,front+.1,.36,.5,.02,4,0,Math.PI/4);}
 for(let i=0;i<28;i++)for(const x of [-28.1,28.1])k.box(C,x,12.8,-2.5+i*1.2,.45,.9,.62);
 for(const [x] of holes){L.box('#f2b15e',x,3.4,-3.62,2.2,5,.1).cyl('#f2b15e',x,5.9,-3.62,1.1,.1,1,14,HP);k.box('#7a4a38',x,3.2,-3.72,.12,5.2,.08).box('#7a4a38',x,4.4,-3.72,2.2,.1,.08);L.ball('#ffd98e',x,7.6,-7,.5,.7,.5);k.rod('#5a4038',[x,10.8,-7],[x,8,-7],.03);}
 // Side walls: tall blind arches with lit windows.
 for(const s of [-1,1])for(let i=0;i<6;i++){const z=1+i*5.2;k.box(D,s*28.05,5.4,z,.3,8,3.2);L.box('#eea44e',s*28.22,5.4,z,.06,4.6,1.6).cyl('#eea44e',s*28.22,7.7,z,.8,.06,1,12,0,0,HP);}
 // Minarets: square shaft with panels, balcony on corbels, octagon, round, bulb.
 for(const x of [-27.6,27.6]){const z=-8.4;k.box(D,x,1,z,7.4,2,7.4).box(P,x,11.5,z,6,20,6);
  for(const [dx,dz,w,d] of [[0,-3.05,2.2,.12],[0,3.05,2.2,.12],[-3.05,0,.12,2.2],[3.05,0,.12,2.2]])for(const y of [6,11.6,17.2])k.box(D,x+dx,y,z+dz,w,4,d),L.box('#e89b4a',x+dx*1.02,y,z+dz*1.02,w*.32||.1,2.2,d*.32||.1);
  for(let i=0;i<4;i++)k.box(i%2?C:D,x,21.7+i*.42,z,6.3+i*.55,.42,6.3+i*.55);k.box(C,x,23.8,z,8.2,.25,8.2);for(const [dx,dz,w,d] of [[0,-3.9,7.9,.2],[0,3.9,7.9,.2],[-3.9,0,.2,7.9],[3.9,0,.2,7.9]])k.box(C,x+dx,24.4,z+dz,w,1,d);
  k.cyl(P,x,29,z,2.5,10,.94,8);for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;L.box('#ffc26a',x+Math.cos(a)*2.32,28.6,z+Math.sin(a)*2.32,.7,3.2,.7,0,-a,0);}k.cyl(D,x,34.5,z,2.5,1.2,1.45,8).cyl(C,x,35.3,z,3.7,.35,1,12).ring(C,x,36.1,z,3.5,.12,HP).cyl(P,x,39,z,1.6,7.2,.88,12).cyl(D,x,43,z,1.5,.8,1.6,12).cyl(C,x,43.6,z,2.4,.3,1,12);
  for(let i=0;i<6;i++){const a=i*Math.PI/3;k.cyl(C,x+Math.cos(a)*1,45.2,z+Math.sin(a)*1,.16,3,1,6);}k.cyl(D,x,46.9,z,1.4,.4,1,12).ball(C,x,48.4,z,2.1,3,2.1);finial(k,x,49.8,z,1.1);
  for(const y of [24.1,35.6])L.ring('#7dffb0',x,y,z,y<30?4.4:3.6,.1,HP);}
 // Domes.
 for(const [x,z,r,h] of [[0,13,8.2,17],[-17.5,20,3.8,14.2],[17.5,20,3.8,14.2]]){k.cyl(P,x,(12+h)/2,z,r*1.04,h-11.6,1,16);for(let i=0;i<12;i++){const a=i*Math.PI/6;L.box('#ffc877',x+Math.cos(a)*r*1.035,h-1.5,z+Math.sin(a)*r*1.035,.35,r*.22,r*.14,0,-a,0);}k.cyl(D,x,h,z,r*1.09,.4,1,20);k.at(dome(26),C,x,h+.1,z,r,r*1.12,r);finial(k,x,h+r*1.12,z,r>5?1.5:1);}
 place(scene,sign('ميدان السيد البدوي',15,1.5,{bg:'#1d4a3a',fg:'#fff0cf',edge:'#e0b25a'}),0,9.9,front-.2,true);
}

// Tanta station: a long neo-Mamluk front, three storeys of arches, clock tower with a domed lantern, pavilions with wide eaves.
export function station(k,L,scene,s){
 const A='#e8c796',B='#cfa671',C='#f3ddb6',z=s.z1-7,front=s.z1-.9,holes=[];for(let i=0;i<17;i++)if(i!==8)holes.push([(i-8)*5.6,3.8,5.8]);
 k.box(A,0,8.3,z-1,96,16.6,11);arcade(k,A,0,0,front,97,7.2,1.1,holes);
 for(const [x] of holes){arch(k,B,C,x,3.9,front+1.1,1.9,.5,.16,9);L.box('#ffc67a',x,2.2,front-.28,3.2,4.2,.1);k.box('#6f4c3a',x,2.2,front-.18,.12,4.4,.1);
  for(const d of [-.75,.75]){L.box('#ffd08a',x+d,10,front-.36,.85,2,.1).cyl('#ffd08a',x+d,11,front-.36,.425,.1,1,10,HP);k.box(C,x+d,8.75,front-.2,1.2,.2,.4);L.box('#e79f54',x+d,14.1,front-.36,.7,1.3,.1);}
  k.box(B,x,12.35,front-.3,4.4,.16,.3);arch(k,C,B,x,11.1,front-.35,1.5,.28,.2,9);}
 for(const y of [7.4,12.9,16.7])k.box(C,0,y,front-.1,98,.4,1.5);for(let i=0;i<66;i++)k.box(C,-48+i*1.477,17.5,front-.1,.75,1.2,.5);
 for(const x of [-47,47]){k.box(A,x,9.4,z,11,18.8,14.5).box(B,x,18.9,z,12,.4,15.5).box('#8d5a45',x,19.6,z,15.5,.45,19).box(C,x,20.3,z,9,1,12);for(const d of [-2.6,0,2.6]){L.box('#ffc67a',x+d,13.6,s.z1+.3,1.3,3.6,.1).cyl('#ffc67a',x+d,15.4,s.z1+.3,.65,.1,1,10,HP);L.box('#ffc67a',x+d,4.4,s.z1+.3,1.5,4,.1);}for(const d of [-5,5])k.rod('#8d5a45',[x+d,17,s.z1+.2],[x+d,19.4,s.z1+2],.14);}
 // Clock tower.
 k.box(A,0,12,z+1,10.5,24,13.6);arcade(k,C,0,0,s.z1+.8,10.5,12,.7,[[0,6.2,10]]);arch(k,B,C,0,6.9,s.z1+1.5,3.1,.9,.2,13);L.box('#ffd79a',0,4,s.z1+.9,5.6,7.6,.06);k.box('#6f4c3a',0,4,s.z1+1,.2,8,.06).box(C,0,24.2,z+1,12,.6,15);
 L.cyl('#fff0cc',0,18.5,s.z1+.9,2.3,.2,1,26,HP);k.ring(B,0,18.5,s.z1+1,2.4,.22).box('#2b2033',0,19.2,s.z1+1.1,.2,1.7,.06).box('#2b2033',.6,18.5,s.z1+1.1,1.4,.18,.06);
 k.cyl(A,0,25.6,z+1,4.6,2.6,1,8);for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;k.cyl(C,Math.cos(a)*3.9,28.7,z+1+Math.sin(a)*3.9,.36,4,1,7);}L.cyl('#ffc76e',0,28.6,z+1,2.6,3.6,1,10);k.cyl('#8d5a45',0,31,z+1,6.2,.5,.96,8).cyl(A,0,31.9,z+1,3.7,1.5,1,12);k.at(dome(20,.02),C,0,32.6,z+1,3.6,3.9,3.6);finial(k,0,36.5,z+1,1);
 place(scene,sign('محطة طنطا',9,2,{bg:'#23355f'}),0,13.7,s.z1+1.65);
 for(const x of [-30,30]){k.cyl('#6f5a4a',x,.5,s.z1+2,1.5,.7,1.1,10).ball('#4d7248',x,1.6,s.z1+2,2.4,1.9,2.4);}}

// Cultural centre (the old municipal theatre): two ribbed towers around a recessed front with a curved balcony.
export function theatre(k,L,scene,x,z0,z1){
 const C='#ead6b4',D='#cbb08a',f=z1;k.box(C,x,7,(z0+z1)/2-2,42,14,z1-z0-4);
 for(const s of [-1,1]){const X=x+s*14.5;k.box(C,X,8.5,f-4,13,17,8);for(let y=1.2;y<16.6;y+=.62)k.box(D,X,y,f+.03,12.6,.12,.14);k.box(C,X,17.2,f-4,13.5,.5,8.6);L.box('#ffb45e',X-s*6.2,9,f+.12,.16,15,.1);
  const c=['#b8465a','#4a4f8a'][(s+1)/2],p=paint(192,288,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);skull(g,w/2,118,62);g.fillStyle='#ffe6bd';g.textAlign='center';g.font='900 34px Tahoma';g.fillText(s>0?'ليلة DOM':'عرض الليلة',w/2,226);g.font='24px Tahoma';g.fillText('المسرح الكبير',w/2,262);});
  const m=new T.Mesh(new T.PlaneGeometry(3.6,5.4),new T.MeshLambertMaterial({map:p,emissive:0xffffff,emissiveMap:p,emissiveIntensity:.55}));m.position.set(X,4.6,f+.25);scene.add(m);k.box('#54386f',X,4.6,f+.1,4,5.8,.12);}
 k.box(C,x,13.6,f-3.2,16.4,6.4,1).box(D,x,13.8,f-2.6,12,3.2,.2).box(C,x,17,f-3,17,.6,2.4);place(scene,sign('المركز الثقافي لمدينة طنطا',11.4,2.6,{bg:'#ead6b4',fg:'#6b3f2c',edge:'#b48f62',size:.5,glow:.35}),x,13.8,f-2.45);
 // Curved balcony: the front half sits out over the door.
 k.cyl(C,x,6.9,f-3.4,7.6,1.5,1,28,0,0,0).cyl(D,x,6.05,f-3.4,7.75,.25,1,28).cyl(D,x,7.75,f-3.4,7.75,.2,1,28).ring('#4a3a44',x,8.6,f-3.4,7.4,.07,HP);for(let i=0;i<15;i++){const a=i*Math.PI/14;k.rod('#4a3a44',[x+Math.cos(a)*7.4,7.8,f-3.4+Math.sin(a)*7.4],[x+Math.cos(a)*7.4,8.6,f-3.4+Math.sin(a)*7.4],.04);}
 for(const d of [-3.4,0,3.4]){L.box('#ffcf86',x+d,9.5,f-2.6,1.8,2.6,.1);L.box('#ffd79a',x+d,2.6,f-2.6,2.5,4.6,.1);}for(const d of [-5.4,-1.8,1.8,5.4])k.cyl(C,x+d,3,f+1.2,.36,6,1,10);
 k.flat(x-2,x+2,f-2.4,f+4,.19,'#a12f3d');for(let i=0;i<19;i++){const a=i*Math.PI/18;L.ball(i%2?'#ffe9b0':'#ffb46b',x+Math.cos(a)*7.7,6.05,f-3.4+Math.sin(a)*7.7,.3);}}

// Clock-square tower: tapered brick shaft with white dials and a crown of steel lamps, in a round garden.
export function clock(k,L){
 const {x,z}=CLOCK,B='#d3a27c';k.cyl('#8f7480',x,.3,z,3.4,.6,1,28).cyl('#4d7248',x,.7,z,2.95,.35,.96,24);for(let i=0;i<20;i++){const a=i*Math.PI/10;k.ball(['#d8577a','#ffce5c','#b68af6'][i%3],x+Math.cos(a)*2.6,1,z+Math.sin(a)*2.6,.45,.4,.45);k.box(i%2?'#2b2033':'#f2b63d',x+Math.cos(a)*3.3,.85,z+Math.sin(a)*3.3,.12,.8,.9,0,-a,0);}
 const g=new T.CylinderGeometry(1.75/Math.SQRT1_2*.72,2.5/Math.SQRT1_2*.72,13.4,4);k.at(g,B,x,7.2,z,1,1,1,0,Math.PI/4,0);for(let i=0;i<20;i++){const t=i/20;k.box('#b98560',x,1.2+i*.64,z,(2.5-.75*t)*1.46,.07,(2.5-.75*t)*1.46);}
 k.box(B,x,14.1,z,3.1,.5,3.1).box('#8d6a55',x,14.6,z,2.5,.4,2.5);for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const s=dz!==0,r=1.43;L.cyl('#fff2d2',x+dx*r,11.6,z+dz*r,1.1,.14,1,22,s?HP:0,0,s?0:HP);k.ring('#54386f',x+dx*(r+.08),11.6,z+dz*(r+.08),1.12,.1,0,s?0:HP).box('#2b2033',x+dx*(r+.12),11.95,z+dz*(r+.12),.1,.85,.1).box('#2b2033',x+dx*(r+.12)+(s?.28:0),11.6,z+dz*(r+.12)+(s?0:.28),s?.62:.1,.1,s?.1:.62);}
 for(const a of [0,1,2,3,4,5]){const t=a*Math.PI/3,X=x+Math.cos(t)*1.9,Z=z+Math.sin(t)*1.9;k.rod('#3a3344',[x,14.8,z],[X,16.4,Z],.07).box('#3a3344',X,16.4,Z,.7,.12,.5);L.box('#fff6da',X,16.31,Z,.55,.06,.4);}k.rod('#3a3344',[x,14.8,z],[x,17.6,z],.06);L.ball('#ff5a4a',x,17.7,z,.25);}

// Child's park gate, paths, fountain water and play corner.
export function park(k,L,scene,b){
 const x=240,y=.19,G='#6d9a4f';k.flat(b.x0+1.2,x-3,b.z0+3.4,-2,y,G).flat(x+3,b.x1-1.2,b.z0+3.4,-2,y,G).flat(b.x0+1.2,x-3,6,b.z1-3,y,'#7ba758').flat(x+3,b.x1-1.2,6,b.z1-3,y,'#7ba758').flat(b.x0+1,b.x1-1,-2,6,y-.01,'#e0bd98').flat(x-3,x+3,b.z0,b.z1,y-.005,'#e0bd98');
 for(const s of [-6,6])k.box('#c98a58',x+s,2.6,-35,1.2,5.2,1.2).box('#f0ddc0',x+s,5.3,-35,1.6,.3,1.6);k.box('#f0ddc0',x,5.6,-35,14,.5,1.4);for(let i=0;i<24;i++)for(const s of [-1,1])k.cyl('#c2562f',x-6.9+i*.6,6.35,-35+s*.75,.3,1.9,1,6,s*.95);k.rod('#8f3d22',[x-7.2,6.95,-35],[x+7.2,6.95,-35],.22);
 place(scene,sign('حديقة الطفل',9,2.1,{bg:'#1f4fa0',fg:'#ffd94a',edge:'#ffd94a'}),x,8.6,-35.2,true);for(const s of [-3.6,3.6])k.rod('#54465a',[x+s,6.9,-35],[x+s,8,-35],.09);
 k.cyl('#d9c0aa',x,.5,2,3.3,.9,1,24).cyl('#d9c0aa',x,1.5,2,.5,2,.8,10).cyl('#d9c0aa',x,2.5,2,1.5,.3,1.15,16);L.cyl('#8fd6ea',x,.93,2,3,.06,1,24).cyl('#b7ecf6',x,2.7,2,1.45,.06,1,16);
 for(let i=0;i<46;i++){const a=i*2.39,r=6+(i*7%23),X=x+Math.cos(a)*r*1.9,Z=2+Math.sin(a)*r*1.25;if(Math.abs(X-x)<4||Z>-2.5&&Z<6.5||Z<-34||Z>40)continue;k.ball(['#e2698c','#ffd166','#f4f0ff','#b68af6'][i%4],X,.38,Z,.5,.42,.5).ball('#4d7a3c',X,.22,Z,.8,.3,.8);}
 for(const [X,Z] of [[228,-4],[252,-4],[228,8],[252,8]])k.box('#8a5a3a',X,.62,Z,2.2,.1,.6).box('#8a5a3a',X,1,Z+Math.sign(Z)*.3,2.2,.5,.08).box('#3a3344',X-.8,.4,Z,.1,.45,.5).box('#3a3344',X+.8,.4,Z,.1,.45,.5);}

// New Railway Street market: stalls of chickpeas and sweets under cloth canopies.
export function market(k,L,scene){
 const {z0,z1}=ALLEY,cloth=['#b8465a','#e7b04b','#4f6a94','#7340b8','#3d8a6a'];k.flat(-ALLEY.x,ALLEY.x,z0-.5,z1+.5,.18,'#b98f86');
 for(let z=z0+5,i=0;z<z1-3;z+=5.2,i++)for(const s of [-1,1]){const X=s*5.2,c=cloth[(i+(s>0?2:0))%5];k.box('#7d5238',X,.65,z,1.4,1,3.6).box(c,X-s*.75,.75,z,.08,.85,3.6).box(c,X-s*.2,3.05,z,2.5,.08,4,0,0,s*.22).rod('#5a4038',[X-s*1.2,0,z-1.8],[X-s*1.2,2.8,z-1.8],.05).rod('#5a4038',[X-s*1.2,0,z+1.8],[X-s*1.2,2.8,z+1.8],.05);
  for(let j=0;j<4;j++){const Z=z-1.3+j*.87,t=(i*3+j+(s>0))%5;if(t<2)k.cyl(t?'#e8c489':'#d9a05a',X,1.42,Z,.4,.55,.05,9);else if(t===2)for(let q=0;q<5;q++)k.ball(['#f08aa8','#fff0f4','#ffd166'][q%3],X+(q%2-.5)*.4,1.27+(q>3?.25:0),Z+(q%3-1)*.2,.28);else k.box(t===3?'#f7e3c4':'#d86a86',X,1.28,Z,.8,.26,.6).box('#b98243',X,1.43,Z,.6,.06,.4);}
  L.ball('#ffd98e',X-s*.9,2.55,z,.26);}
 for(let z=z0+8,i=0;z<z1-4;z+=8,i++){for(let q=0;q<6;q++){const a=-4.6+q*1.84;k.quad([a,6.6-Math.sin(q/6*Math.PI)*.9,z+3.2],[a+1.84,6.6-Math.sin((q+1)/6*Math.PI)*.9,z+3.2],[a+1.84,6.6-Math.sin((q+1)/6*Math.PI)*.9,z],[a,6.6-Math.sin(q/6*Math.PI)*.9,z],[0,-1,0],null,cloth[(i+q%2)%5]).quad([a,6.62-Math.sin(q/6*Math.PI)*.9,z],[a+1.84,6.62-Math.sin((q+1)/6*Math.PI)*.9,z],[a+1.84,6.62-Math.sin((q+1)/6*Math.PI)*.9,z+3.2],[a,6.62-Math.sin(q/6*Math.PI)*.9,z+3.2],[0,1,0],null,cloth[(i+q%2)%5]);}
  for(let q=0;q<9;q++)L.ball(['#ffd27a','#ff8fb0','#8fe3c0'][q%3],-4.4+q*1.1,5.3-Math.sin(q/8*Math.PI)*.8,z+5.4,.2);}
 for(const [z,n] of [[z0-.2,true],[z1+.2,false]]){k.box('#5a3350',0,5.4,z,11.6,.4,.4);for(const s of [-5.6,5.6])k.box('#5a3350',s,2.7,z,.45,5.4,.45);place(scene,sign('شارع السكة الجديدة',10,1.6,{bg:'#5a1f3a'}),0,6.4,z+(n?-.25:.25),n);}}

// Mawlid fair in the mosque square: swing boats, sugar dolls, sweet tents.
export function fair(k,L,kind,p){
 const {x,z}=p;
 if(kind==='swing'){for(const s of [-1,1]){k.rod('#c23a47',[x-3.2,0,z+s*1.3],[x-2.6,4.6,z],.1).rod('#c23a47',[x+3.2,0,z+s*1.3],[x+2.6,4.6,z],.1);}k.rod('#f2b63d',[x-2.8,4.6,z],[x+2.8,4.6,z],.12);for(const [d,c] of [[-1.3,'#7340b8'],[1.3,'#1f9c94']]){for(const q of [-.8,.8])k.rod('#3a3344',[x+d,4.6,z],[x+d+q,1.5,z],.035);k.ball(c,x+d,1.2,z,2.2,.9,1).box('#f2b63d',x+d,1.55,z,2,.1,.9);}for(let i=0;i<11;i++)L.ball(i%2?'#ff8fb0':'#ffd27a',x-2.8+i*.56,4.85,z,.2);}
 else if(kind==='dolls'){k.box('#a12f3d',x,.6,z,6,1.2,2.4).box('#f2b63d',x,1.22,z,6.2,.1,2.6).box('#a12f3d',x,4.3,z,6.6,.2,3);for(const a of [-3,3])for(const q of [-1.2,1.2])k.rod('#f2b63d',[x+a,0,z+q],[x+a,4.3,z+q],.07);
  for(let i=0;i<7;i++){const X=x-2.4+i*.8,c=['#f08aa8','#b68af6','#8fe3c0','#ffd166'][i%4];k.cyl(c,X,1.75,z,.36,.95,.25,10).ball('#f6d5bd',X,2.42,z,.34).ball('#2b2033',X,2.52,z+.04,.36,.28,.34);for(let a=0;a<7;a++){const t=a*Math.PI/6;k.ball(['#fff0f4',c][a%2],X+Math.cos(t)*.48,2.35+Math.sin(t)*.5,z+.12,.22,.22,.06);}}
  for(let i=0;i<12;i++)L.ball(['#ffd27a','#ff8fb0','#8fe3c0'][i%3],x-3.2+i*.58,4.1,z-1.5,.2);}
 else{const cs=['#b8465a','#f3e1c4','#4f6a94','#f3e1c4'];for(let i=0;i<18;i++)for(const s of [-1,1]){k.box(cs[i%4],x-4.25+i*.5,1.7,z+s*4,.5,3.4,.1);if(i<16&&(s<0||x>0&&false||true))k.box(cs[i%4],x+s*4.5,1.7,z-3.75+i*.5,.1,3.4,.5);}k.at(new T.ConeGeometry(6.6,2.6,4),'#b8465a',x,4.7,z,1,1,.9,0,Math.PI/4,0).cyl('#f3e1c4',x,5.1,z,2.6,1.9,.02,4,0,Math.PI/4);L.box('#ffcf86',x,1.6,z-4.08,2.4,3,.06);finial(k,x,5.9,z,.7);for(let i=0;i<9;i++)L.ball(i%2?'#ff8fb0':'#ffd27a',x-4+i,3.5,z-4.3,.22);}}

export function stadium(k,L,scene,s){
 const x=(s.x0+s.x1)/2,z=(s.z0+s.z1)/2,a=(s.x1-s.x0)/2-1,b=(s.z1-s.z0)/2-1,n=44;k.flat(x-a*.7,x+a*.7,z-b*.65,z+b*.65,.3,'#5f9150');
 for(let i=0;i<n;i++){const t=i/n*Math.PI*2,u=(i+1)/n*Math.PI*2,P=(q,r,h)=>[x+Math.cos(q)*a*r,h,z+Math.sin(q)*b*r],N=[Math.cos(t)*.9,.2,Math.sin(t)*.9];
  k.quad(P(u,1,0),P(t,1,0),P(t,1,13),P(u,1,13),N,null,i%2?'#e3cdb9':'#d3b49f').quad(P(t,.7,2),P(u,.7,2),P(u,1,13),P(t,1,13),[0,1,0],null,i%3?'#7340b8':'#efdcc8').quad(P(u,1.005,9),P(t,1.005,9),P(t,1.005,11),P(u,1.005,11),N,null,'#6a3fa0');if(i%2)L.box('#ffce86',...P((t+u)/2,1,3.2),1.6,3.4,1.6);
  if(i%2){const e=P(t,1,0);k.rod('#54465a',[e[0],13,e[2]],[e[0],15.6,e[2]],.07).box(i%4===1?'#b68af6':'#ffb46b',e[0]+.7,15.1,e[2],1.3,.8,.05);}}
 for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const X=x+i*a*.8,Z=z+j*b*.8;k.rod('#54465a',[X,0,Z],[X,26,Z],.4).box('#54465a',X,27,Z,5,3,.6);L.box('#fff4d6',X-i*.3,27,Z-j*.4,4.6,2.6,.5);}
 place(scene,sign('استاد طنطا',16,2.8,{bg:'#4d2685'}),x,6.2,s.z0-.4,true);}

export function university(k,L,scene,cx,z){place(scene,sign('جامعة طنطا',13,2.4,{bg:'#1f3d5c'}),cx,6.6,z+1.75);for(const q of [-7.6,7.6])k.box('#e6d2bf',cx+q,3.9,z+1,1.4,7.8,1.4).box('#c9a98c',cx+q,.5,z+1,1.8,1,1.8).ball('#e6d2bf',cx+q,9.1,z+1,1.3);k.box('#e6d2bf',cx,8.1,z+1,18,1,1.6).box('#1f3d5c',cx,8.75,z+1,18.4,.25,1.9);}

export function store(k,L,scene,z0,z1,at=STORE.x){// The shop, with DOM's head on the roof.
 const x=at,z=(z0+z1)/2,d=z1-z0;k.box('#3a2352',x,5.5,z,22,11,d).box('#8d5bd0',x,11.2,z,22.8,.6,d+.8).box('#241630',x,.2,z,22.6,.4,d+.6);L.box('#b68af6',x,10.7,z0-.42,22.6,.14,.08).box('#b68af6',x,6.1,z0-.1,20,.12,.08);
 for(const q of [-7,7]){L.box('#ffd796',x+q,2.5,z0-.06,6,3.9,.12);['#b8465a','#8fa6d8','#efdcc8','#3d7a52'].forEach((c,i)=>{const X=x+q-2+i*1.35;k.box(c,X,2.4,z0-.25,.85,1.15,.2).box(c,X-.5,2.5,z0-.25,.3,.9,.2,0,0,-.25).box(c,X+.5,2.5,z0-.25,.3,.9,.2,0,0,.25);});}
 L.box('#ffe2ae',x,2.3,z0-.06,3.4,4.2,.12);k.box('#241630',x,2.3,z0-.15,.14,4.2,.1);for(let i=0;i<11;i++)k.box(i%2?'#efdcc8':'#7340b8',x-10+i*2,5.1,z0-1,2,.1,2.2,-.3);
 place(scene,sign('FANDOM',17,3.4,{bg:'#17131b',fg:'#f3e6ff',edge:'#b68af6',font:'"Readex Pro",Arial',size:.7,glow:1}),x,8.4,z0-.12,true);
 const face=paint(1024,512,(c,w,h)=>{c.fillStyle='#241e2a';c.fillRect(0,0,w,h);skull(c,512,322,150);}),m=new T.Mesh(new T.SphereGeometry(4,28,20),new T.MeshLambertMaterial({map:face,emissive:0xffffff,emissiveMap:face,emissiveIntensity:.35}));m.position.set(x,15.2,z0+7);m.rotation.y=Math.PI/2;scene.add(m);
 k.ball('#2b2532',x,17.9,z0+7,8.1,5.8,8.1).cyl('#3a3243',x,17.5,z0+7,4.2,1.3,1,28).cyl('#54386f',x,11.6,z0+7,2.6,.8,1,20);}
