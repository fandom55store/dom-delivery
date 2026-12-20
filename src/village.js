// The Kingdom of Shubar: the real village north-west of Tanta, along its canal, with a crown on top. Layout after OpenStreetMap
// (canal and main road on the north, houses south of them, fields all round); the buildings are simplified by eye.
// Same convention as places.js: k = matte, L = glowing, s = the solid box of the block, fronts face south (+z).
import {sign,arch,dome,paint} from './mesh.js';
import {figure} from './people.js';
const HP=Math.PI/2,GOLD='#e2b44a',GRASS='#6d9a4f',MUD='#b98d66',MILK='#f1e6d2',WATER='#5f93a3';
const put=(scene,text,w,h,o,x,y,z,back)=>{const g=sign(text,w,h,o);g.position.set(x,y,z);if(back)g.rotation.y=Math.PI;scene.add(g);};
const tree=(k,x,z,h=1)=>k.cyl('#6b4a3f',x,1.2*h,z,.2*h,2.4*h,.8,6).ball('#4d7248',x,3.6*h,z,3.4*h,3*h,3.4*h).ball('#5c8552',x+.5*h,4.4*h,z+.3*h,2.2*h,1.9*h,2.2*h);
export function crown(k,L,x,y,z,r){k.cyl(GOLD,x,y,z,r,r*.5,1.06,20).cyl('#c9962f',x,y-r*.2,z,r*1.08,r*.16,1,20);for(let i=0;i<8;i++){const a=i*Math.PI/4,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r;k.cyl(GOLD,X,y+r*.6,Z,r*.3,r*.85,.06,6).ball('#fff0cf',X,y+r*1.07,Z,r*.2);L.ball(['#b68af6','#ff6a7a','#7dffb0'][i%3],x+Math.cos(a+.39)*r*1.02,y,z+Math.sin(a+.39)*r*1.02,r*.22);}}
// Animals: one shape, turned and coloured.
const beast=(k,x,z,c,s=1,r=0)=>{const C=Math.cos(r),S=Math.sin(r),p=(a,b)=>[x+(a*C+b*S)*s,z+(-a*S+b*C)*s],at=(a,b)=>p(a,b);let q=at(0,0);k.box(c,q[0],1.05*s,q[1],1.9*s,.85*s,.8*s,0,r);q=at(1.25,0);k.box(c,q[0],1.35*s,q[1],.7*s,.5*s,.42*s,0,r);for(const a of [-.7,.7])for(const b of [-.28,.28]){q=at(a,b);k.box(c,q[0],.35*s,q[1],.2*s,.72*s,.2*s);}for(const b of [-.3,.3]){q=at(1.15,b);k.rod('#e8dccf',[q[0],1.55*s,q[1]],[q[0]-.2*s*C,1.8*s,q[1]+.2*s*S],.05*s);}};
const duck=(k,x,z,c='#f4efe4')=>k.ball(c,x,.42,z,.55,.34,.36).ball(c,x+.24,.68,z,.22,.24,.2).box('#e0902f',x+.38,.66,z,.14,.05,.09);

// The canal of Om Rabia: stone edge, reeds, palms, and what stands along the water.
function tiraa(k,L,scene,s,b){const a=s.z0,c=s.z1,n=Math.round((b.x0+1020)/120);k.flat(b.x0,b.x1,b.z0,a,.19,'#7c9a4e').flat(b.x0,b.x1,c,b.z1-3,.19,GRASS).flat(b.x0,b.x1,a+1,c-1,.3,WATER).flat(b.x0,b.x1,a+6,a+8,.31,'#8fbcc4').flat(b.x0,b.x1,c-5,c-4.2,.31,'#79a9b6');
 for(const z of [a,c])k.box('#b9a48e',(b.x0+b.x1)/2,.35,z,b.x1-b.x0,.7,.9);for(let x=b.x0+3;x<b.x1;x+=4.5)k.box('#d8c6ae',x,.95,c,.35,.6,.35);k.box('#d8c6ae',(b.x0+b.x1)/2,1.2,c,b.x1-b.x0,.12,.2);
 for(let i=0;i<16;i++){const x=b.x0+4+i*7+i*3%4;for(let q=0;q<3;q++)k.rod('#6f8f3c',[x+q*.5,.2,a-1-q*.3],[x+q*.7-.4,2.1+q*.3,a-1.3],.05);}
 for(let i=0;i<3;i++)tree(k,b.x0+16+i*40,b.z0+9+i%2*8,1.1);
 // Every stretch has a scene of its own: buffaloes, ducks, a boat, the water wheel, washing.
 const x=(b.x0+b.x1)/2,m=(a+c)/2;if(n%3===0){beast(k,x-12,a-7,'#4a4048',1.15,.4);beast(k,x-4,a-9,'#5a4d52',1.05,2.6);beast(k,x+14,a-7,'#c9b79c',.8,1);k.ball('#c9a95a',x+26,1,a-9,5,3.4,5);}
 else if(n%3===1){for(let i=0;i<7;i++)duck(k,x-14+i*3.4,m+(i*5%7)-3,i%3?'#f4efe4':'#8c6a4a');k.box('#8a5a3a',x+26,.55,m,7,.5,2).box('#b07a4c',x+26,.85,m,7.4,.16,2.3).box('#b07a4c',x+24,1,m,.4,.1,2.1);}
 else{k.ring('#8a5a3a',x,2.5,a+1,2.7,.16).ring('#6b4a3f',x,2.5,a+1,1.2,.12);for(let i=0;i<10;i++){const q=i*Math.PI/5;k.rod('#8a5a3a',[x,2.5,a+1],[x+Math.cos(q)*2.7,2.5+Math.sin(q)*2.7,a+1],.07).box('#c27a58',x+Math.cos(q)*2.8,2.5+Math.sin(q)*2.8,a+1,.6,.5,.7);}k.box('#b9a48e',x-3.6,1.2,a+1,.5,2.6,1.4).box('#b9a48e',x+3.6,1.2,a+1,.5,2.6,1.4);}
 for(const q of [-38,0,38]){k.box('#8a5a3a',x+q,.66,c+5,2.6,.1,.7).box('#8a5a3a',x+q,1.05,c+4.7,2.6,.5,.08).box('#3a3344',x+q-1,.4,c+5,.1,.5,.6).box('#3a3344',x+q+1,.4,c+5,.1,.5,.6);}}

// The big mosque: white and green, one tall minaret.
function jamea(k,L,scene,s){const x=(s.x0+s.x1)/2,f=s.z1-6,G='#2f7a5c';k.flat(s.x0,s.x1,s.z0,s.z1,.2,'#cbb49c');k.box(MILK,x,5.5,f-19,52,11,38).box(G,x,11.2,f-19,53,.6,39).box(G,x,.5,f-19,52.4,1,38.4);
 for(let i=0;i<34;i++)k.box(MILK,x-25.2+i*1.53,12.1,f-.4,.8,1.2,.5);for(const q of [-19,-11,11,19]){L.box('#ffcf86',x+q,5,f+.04,3,5.4,.1);arch(k,G,MILK,x+q,7.6,f+.1,1.6,.5,.25,9);}
 k.box(G,x,4.4,f+.2,9,8.8,.6).box('#5a3a26',x,3.3,f+.6,5.4,6.6,.2);arch(k,MILK,G,x,6.6,f+.6,2.8,.8,.4,11);L.ball('#ffdf9e',x,9.4,f+1,.9);
 k.cyl(MILK,x,13.6,f-20,9.5,4.4,1,20).at(dome(24,.03),G,x,15.6,f-20,9.5,9.8,9.5).rod(GOLD,[x,25.2,f-20],[x,28.6,f-20],.16);for(let i=0;i<12;i++){const a=i*Math.PI/6;L.box('#ffcf86',x+Math.cos(a)*9.55,14,f-20+Math.sin(a)*9.55,.4,2,1.2,0,-a,0);}
 const m=x+31;k.box(MILK,m,8,f-5,6.4,16,6.4).box(G,m,16.2,f-5,7.8,.6,7.8).cyl(MILK,m,23.5,f-5,2.5,14,.92,8).cyl(G,m,30.8,f-5,3.6,.7,1,12).cyl(MILK,m,35,f-5,1.7,8,.9,10).cyl(G,m,41.4,f-5,1.9,5,.05,10).rod(GOLD,[m,43.6,f-5],[m,46.4,f-5],.1);L.ring('#7dffb0',m,17,f-5,4.6,.1,HP).ring('#7dffb0',m,31.4,f-5,3.7,.1,HP);
 put(scene,'المسجد الكبير',13,2.1,{bg:'#1d4a3a',fg:'#fff0cf',edge:GOLD},x,10.1,f+.75);for(const q of [-42,-34])tree(k,x+q,f-6,.9);for(let z=s.z0+5;z<f-44;z+=9)for(let q=-40;q<=40;q+=13)tree(k,x+q,z,.75);}

// The mayor's house: a wide old villa with a mandara, palms and a courtyard.
function dawar(k,L,scene,s){const x=(s.x0+s.x1)/2,f=s.z1-22,C='#e7cfa4',T='#b5562f';k.flat(s.x0,s.x1,s.z0,s.z1,.2,'#b39a78');k.box(C,x,5,f-13,46,10,26).box('#f6e8cf',x,10.3,f-13,47.6,.7,27.6).box('#f6e8cf',x,5.2,f+.1,46.6,.4,.4);
 for(let i=0;i<6;i++){const q=x-17.5+i*7;for(const y of [2.7,7.7]){if(y<4&&(i===2||i===3))continue;L.box(i%2?'#ffd08a':'#e8a860',q,y,f+.06,2,2.6,.1);k.box('#3f6b5a',q-1.5,y,f+.12,.9,2.8,.12).box('#3f6b5a',q+1.5,y,f+.12,.9,2.8,.12);}}
 k.box('#f6e8cf',x,5.3,f+4,15,.5,8).box(T,x,9.7,f+4,15.8,.3,8.8);for(const q of [-6.6,-2.4,2.4,6.6])k.cyl('#f6e8cf',x+q,2.7,f+7.4,.4,5.2,.9,10).cyl('#f6e8cf',x+q,7.5,f+7.4,.28,4.2,.9,10);k.box('#5a3a26',x,2.3,f+.2,4.4,4.4,.2);L.ball('#ffdf9e',x,4.7,f+4,.7);
 for(const q of [-16,-11,11,16])k.box('#8a5a3a',x+q,.75,f+7,3.4,.14,1).box('#a33445',x+q,.95,f+7,3.2,.2,.9).box('#8a5a3a',x+q,1.4,f+6.5,3.4,.9,.12);
 const z=s.z1-.3;for(const [a,b] of [[s.x0,x-5],[x+5,s.x1]])k.box(C,(a+b)/2,1.1,z,b-a,2.2,.5).box(T,(a+b)/2,2.3,z,b-a,.25,.8);for(const q of [-5.4,5.4])k.box(C,x+q,2.4,z,1.2,4.8,1.2).ball(T,x+q,5.2,z,1.4);for(const q of [s.x0+.2,s.x1-.2])k.box(C,q,1.1,(s.z0+s.z1)/2,.4,2.2,s.z1-s.z0);
 put(scene,'دوّار العمدة',10,1.9,{bg:'#6b3a22',fg:'#ffe9c4',edge:GOLD},x,11.8,f+.3);for(let i=0;i<5;i++)tree(k,s.x0+9+i*20,s.z0+9,1);k.box('#4f6a94',x-32,.9,s.z1-9,4.4,.8,1.9).box('#3b3350',x-32.3,1.5,s.z1-9,2.2,.6,1.7);beast(k,x+33,s.z1-9,'#8d7f7c',.75,.8);}

// Market ground: the tents are props of the map; here the goods, the arch and the strings of lamps.
function souk(k,L,scene,s,b){const x=(b.x0+b.x1)/2,z=(b.z0+b.z1)/2;k.flat(b.x0+1,b.x1-1,b.z0+1,b.z1-1,.2,'#c9a884');for(let i=0;i<12;i++)k.flat(b.x0+6+i*31%90,b.x0+14+i*31%90,b.z0+6+i*23%80,b.z0+11+i*23%80,.21,'#bd9a76');
 const C=['#e0902f','#c43f4a','#5c8552','#f2c94c','#7f4fa0'];for(let r=0;r<2;r++)for(let i=0;i<5;i++){const X=x-40+i*20,Z=z-18+r*30;for(let q=0;q<3;q++){k.box('#8a5a3a',X-2.6+q*2.6,.6,Z+5.4,2.2,.5,1.6);for(let a=0;a<6;a++)k.ball(C[(i+q+r)%5],X-3.3+q*2.6+a%3*.7,1,Z+5+(a>2?.7:0),.6);}}
 for(const Z of [z-26,z+4])for(let q=0;q<22;q++){const X=x-46+q*4.4;L.ball(['#ffd27a','#ff8fb0','#8fe3c0'][q%3],X,5.3-Math.sin(q%11/10*Math.PI)*.9,Z,.28);if(q%11===0)k.cyl('#54465a',X,2.8,Z,.1,5.6,1,6);}
 for(const q of [-7,7])k.box('#7a3f6b',x+q,3.4,b.z1-5,1.3,6.8,1.3).ball(GOLD,x+q,7.3,b.z1-5,1.5);k.box('#7a3f6b',x,6.4,b.z1-5,15.4,1.2,1.2);put(scene,'سوق شوبر',11,2,{bg:'#4d2685',fg:'#ffe9c4',edge:GOLD},x,8.2,b.z1-5);put(scene,'سوق شوبر',11,2,{bg:'#4d2685',fg:'#ffe9c4',edge:GOLD},x,8.2,b.z1-5.1,true);}

// The square of the kingdom: a throne-sized crown on steps, purple banners round it.
function royal(k,L,scene,s,b){const x=(b.x0+b.x1)/2,z=(b.z0+b.z1)/2;k.flat(b.x0+1,b.x1-1,b.z0+1,b.z1-1,.2,'#cdb6a8').cyl('#8d7bb0',x,.24,z,30,.1,1,40).cyl('#e6d2b6',x,.28,z,26,.1,1,40).cyl('#8d7bb0',x,.32,z,12,.12,1,32);
 for(let i=0;i<3;i++)k.cyl(i%2?'#e6d2b6':'#f3e4cc',x,.5+i*.5,z,6.4-i*1.3,.5,1,24);k.cyl('#4d2685',x,4.2,z,2.5,5,.85,16).cyl(GOLD,x,6.8,z,2.9,.5,1,20);crown(k,L,x,8.6,z,3.1);k.ball('#7340b8',x,8.8,z,5,3.6,5);L.ring('#b68af6',x,2.2,z,3.1,.1,HP);
 for(let i=0;i<10;i++){const a=i*Math.PI/5+.31,X=x+Math.cos(a)*27,Z=z+Math.sin(a)*27;k.cyl('#54465a',X,3.6,Z,.1,7,1,6).box(i%2?'#4d2685':'#7340b8',X+.95,5.3,Z,1.8,3,.08).ball(GOLD,X,7.2,Z,.5);L.box('#ffd27a',X+.95,5.5,Z+.06,.7,.7,.04).box('#ffd27a',X+.95,5.5,Z-.06,.7,.7,.04);}
 for(let i=0;i<8;i++){const a=i*Math.PI/4,X=x+Math.cos(a)*19,Z=z+Math.sin(a)*19;k.box('#8a5a3a',X,.75,Z,2.6,.14,.8,0,-a+HP).cyl('#8d7f7c',X,.5,Z,.3,.5,1,8);}for(const [p,q] of [[-44,-38],[44,-38],[-44,38],[44,38],[0,-42]])tree(k,x+p,z+q,1);
 put(scene,'ميدان المملكة',12,2,{bg:'#4d2685',fg:'#ffe9c4',edge:GOLD},x-36,4.4,b.z1-6);k.box('#54465a',x-41,2,b.z1-6.1,.2,4,.2).box('#54465a',x-31,2,b.z1-6.1,.2,4,.2);}

function clinic(k,L,scene,s){const x=(s.x0+s.x1)/2,f=s.z1-18;k.flat(s.x0,s.x1,s.z0,s.z1,.2,'#c4a79c').box('#eef0ea',x,3.8,f-9,44,7.6,18).box('#2f8f83',x,7.8,f-9,45,.6,19).box('#2f8f83',x,.6,f-9,44.4,1.2,18.4);for(let i=0;i<8;i++)for(const y of [2.4,5.6])if(i!==3&&i!==4||y>4)L.box('#ffe0a8',x-18.9+i*5.4,y,f+.05,2.6,1.7,.1);
 k.box('#2f8f83',x,4,f+3,12,.4,6).cyl('#eef0ea',x-5,2,f+5.4,.25,4,1,8).cyl('#eef0ea',x+5,2,f+5.4,.25,4,1,8);L.box('#fff0cf',x,1.8,f+.1,6,3.4,.1);put(scene,'الوحدة الصحية',14,2.2,{bg:'#1f6f5c',fg:'#fff'},x,9.4,f+.4);k.box('#f6f1ee',x+15,1.3,f+9,5,1.9,2).box('#b8323f',x+15,1.2,f+9,5.04,.3,2.04);L.box('#ff5a4a',x+15.8,2.4,f+9,.4,.2,1.3);for(let i=0;i<6;i++)tree(k,s.x0+8+i*16,s.z0+10,.9);for(const q of [-24,-18,24])tree(k,x+q,s.z1-6,.6);}

// Pigeon towers: tall mud cones full of holes, as they stand over the villages of the Delta.
function pigeons(k,L,scene,s){const x=(s.x0+s.x1)/2,z=(s.z0+s.z1)/2;k.flat(s.x0,s.x1,s.z0,s.z1,.2,'#a98c62');[[-26,6,1],[0,-4,1.25],[26,8,.95],[-12,-26,.8],[17,-27,.85]].forEach(([p,q,h],n)=>{const X=x+p,Z=z+q,H=19*h;k.cyl(n%2?'#cda67c':MUD,X,H/2,Z,5*h,H,.5,14).ball(MILK,X,H+.4,Z,5.4*h,3.6*h,5.4*h).cyl('#f1e6d2',X,H*.72,Z,3.35*h,.5,1,14);
  for(let r=0;r<6;r++)for(let i=0;i<9;i++){const a=i*Math.PI*2/9+r*.35,y=3.4*h+r*2.5*h,R=5*h*(1-.5*y/H)+.02;k.box('#4b3228',X+Math.cos(a)*R,y,Z+Math.sin(a)*R,.2,.6,.6,0,-a);}
  for(let i=0;i<5;i++){const a=i*1.26+n;k.rod('#6b4a3f',[X,H*.86,Z],[X+Math.cos(a)*4.2*h,H*.88,Z+Math.sin(a)*4.2*h],.09).ball(i%2?'#f4efe4':'#9aa0b4',X+Math.cos(a)*3.9*h,H*.88+.3,Z+Math.sin(a)*3.9*h,.6,.45,.4);}});
 k.box(MUD,x,1,s.z1-.3,s.x1-s.x0,2,.6).box(MUD,s.x0+.3,1,z,.6,2,s.z1-s.z0).box(MUD,s.x1-.3,1,z,.6,2,s.z1-s.z0);beast(k,x-38,z+32,'#5a4d52',1,.4);k.ball('#c9a95a',x+38,1.4,z+30,7,5,7).ball('#d8ba6c',x+31,1,z+33,5,3.4,5);put(scene,'أبراج الحمام',10,1.8,{bg:'#8a5a3a',fg:'#fff0cf'},x,3.4,s.z1-.2);}

// The Kobri: the bridge over the canal, and across the main road from it the stop for Tanta, the roastery everybody smells
// before they see it, and the shops round them (after the satellite picture the owner sent). Everything here faces north, -z.
export const CALLER={x:-359,z:-4584.5,f:null},SMOKE={x:-377,y:13.6,z:-4559};
const stand=(scene,n,female,x,z,yaw,arm=.06)=>{const f=figure(female,n);f.g.position.set(x,.2,z);f.g.rotation.y=yaw;f.wave.rotation.z=arm;scene.add(f.g);return f;};
// A small shop with a flat above it; d = the way it faces along z.
function shop(k,L,scene,x,z,w,dep,d,name,wall,c,h=7.6){const f=z+d*dep/2;k.box(wall,x,h/2,z,w,h,dep).box('#f3e4cc',x,h+.15,z,w+.6,.4,dep+.6);L.box('#ffd79a',x-w*.14,1.8,f+d*.05,w*.55,2.7,.08);k.box('#3a3344',x+w*.32,1.5,f+d*.06,w*.18,3,.1).box(c,x,3.5,f+d*.9,w*.94,.12,1.9);for(let i=0;i<3;i++){L.box(i%2?'#ffcf86':'#b9794a',x-w*.3+i*w*.3,h-1.9,f+d*.05,1.5,1.7,.08);k.box('#f3e4cc',x-w*.3+i*w*.3,h-3,f+d*.2,1.9,.14,.5);}
 const g=sign(name,w*.86,1.15,{bg:c,fg:'#fff3d6',edge:GOLD,glow:.9});g.position.set(x,4.3,f+d*.14);if(d<0)g.rotation.y=Math.PI;scene.add(g);}
function kobri(k,L,scene,s,b){const X=-386,F=-4570;k.flat(b.x0+1,b.x1-1,b.z0+1,b.z1-1,.2,'#8d7a74').flat(-368,b.x1-1,b.z0+1,-4550,.21,'#6f6472').flat(b.x0+1,-369,b.z0+1,-4550,.21,'#c9a88f');for(let i=0;i<7;i++)k.flat(-356.6+i*7,-356.4+i*7,-4583,-4571,.22,'#efe4d2');
 // Roastery: tiled front, lit bins behind glass, the drum with its fire, the chimney.
 k.box('#e9d2a4',X,4.4,F+8,26,8.8,16).box('#7a3a22',X,8.9,F+8,27,.5,17).box('#7a3a22',X,.5,F-.05,26.1,1,.1).box('#a8552f',X,5.5,F-1.4,25,.16,3.4,-.16).box('#f3e4cc',X,5.3,F-2.95,25,.7,.08);for(let i=0;i<12;i++)k.box('#a8552f',X-11.5+i*2.1,5.3,F-3,1,.7,.09);
 L.box('#ffd79a',X+3.6,2.7,F-.08,17,3.6,.06);const C=['#f6efdc','#2b2329','#c98a4a','#e6bd5c','#d9773a','#8a4a2a','#7f9a4a','#f2d9a0'];
 for(let r=0;r<2;r++)for(let i=0;i<8;i++)k.box('#7a3a22',X+10.6-i*2,1.9+r*1.5,F-.2,1.8,.16,.5).ball(C[(i+r*3)%8],X+10.6-i*2,2.15+r*1.5,F-.22,1.6,.9,.5);
 k.cyl('#6f6a7c',X-8.6,2.3,F-1,1.15,2.8,1,16,0,0,HP).cyl('#3a3442',X-8.6,2.3,F-1,1.25,.3,1,16,0,0,HP).box('#3a3442',X-8.6,.8,F-1,3,1.2,1.6);L.box('#ff8a3a',X-8.6,.9,F-1.82,2.2,.5,.05).ball('#ffd27a',X-8.6,.9,F-1.84,.9,.4,.1);k.cyl('#54465a',SMOKE.x,11.2,SMOKE.z,.55,4.4,1,10).cyl('#3a3442',SMOKE.x,13.4,SMOKE.z,.8,.3,1,10);
 put(scene,'محمصة الكوبري',17,2.5,{bg:'#8a1f2a',fg:'#ffe9a8',edge:GOLD,glow:1},X,7.2,F-.3,true);put(scene,'لب . سوداني . حمص . مكسرات',15,1.1,{bg:'#4a1a1c',fg:'#fff0cf',edge:GOLD},X,10.1,F-.2,true);
 for(let i=0;i<7;i++){const x=X+8.4-i*2.8,z=F-2.6;k.cyl('#cdb187',x,.75,z,.85,1.1,1.12,12).ring('#b89a6c',x,1.3,z,.9,.12,HP).ball(C[i%8],x,1.28,z,1.65,.8,1.65).box('#b9b4c6',x+.3,1.75,z,.34,.1,.22,0,.6,.4).box('#f3e4cc',x,.8,z-.98,.8,.5,.04);}
 for(let i=0;i<14;i++)L.ball(['#ffd27a','#ff8a6a','#8fe3c0'][i%3],X-12+i*1.85,6.1-Math.sin(i%7/6*Math.PI)*.5,F-3.1,.24);
 // The stop: a long shelter and benches behind the parked microbuses.
 const S=-338,Z=-4560;for(const q of [-13,-4.5,4.5,13])k.box('#23498f',S+q,2.2,Z,.3,4.2,.3);k.box('#23498f',S,4.5,Z-.4,30,.25,4.4).box('#f3e4cc',S,4.2,Z-2.5,30,.5,.1);for(const q of [-8.6,0,8.6])k.box('#8a5a3a',S+q,.8,Z,6.6,.14,1).box('#54465a',S+q-2.6,.5,Z,.2,.6,.8).box('#54465a',S+q+2.6,.5,Z,.2,.6,.8);
 put(scene,'موقف شوبر',13,2.1,{bg:'#23498f',fg:'#fff',edge:'#ffcf5a'},S,5.9,Z-2.4,true);
 // The shops: the cafe on the main road, the others on the street behind.
 shop(k,L,scene,-313,-4555,13,12,-1,'كافيه أبو سليم','#d8b98a','#7a3a22');for(const [x,z] of [[-317,-4564],[-312,-4565],[-308,-4563.5]]){k.cyl('#c8c4cf',x,.95,z,.55,.06,1,12).cyl('#54465a',x,.55,z,.06,.8,1,6);for(const q of [-1,1])k.box('#2f6b5a',x+q*.95,.6,z,.5,.1,.5).box('#2f6b5a',x+q*1.2,1,z,.08,.8,.5);}
 [['Tareek Market','#c9dcd2','#1f6f9a'],['عطارة الرضا','#e8d3a8','#6b7a2a'],['مخبز عاشور','#e6c3b2','#b5562f'],['عاشور للكوتش','#b9cfe0','#3a3442']].forEach(([n,w,c],i)=>shop(k,L,scene,-398+i*26,-4511,25,14,1,n,w,c,i%2?10.5:7.6));for(let i=0;i<4;i++)k.ring('#1b181f',-327+i*1.5,.75,-4502.6,.55,.2);
 for(const [x,z] of [[-409,-4540],[-380,-4535],[-352,-4538],[-326,-4536],[-366,-4583]])tree(k,x,z,.9);
 // People: buyers at the sacks, the seller, passengers, two at the cafe, and the man who fills the buses.
 stand(scene,1,false,X+4,F-1.1,HP,1.1);stand(scene,3,false,X+4.6,F-5,-HP,1.2);stand(scene,5,true,X+.6,F-5.2,-HP*1.1);stand(scene,0,false,X-3,F-4.8,-HP*.8);stand(scene,2,true,S-6,Z-2.2,HP);stand(scene,6,false,S+1,Z-2.4,HP*.8,1.35);stand(scene,7,true,S+7,Z-2,HP*1.2);stand(scene,4,false,-314.6,-4566,-.3,1.2);stand(scene,8,false,-310,-4566,3.3);CALLER.f=stand(scene,9,false,CALLER.x,CALLER.z,HP,2.6);}
// The bridge itself, where the road from Tanta crosses the canal.
export function bridge(k,L,scene,x,z0,z1){const m=(z0+z1)/2,d=z1-z0;for(const q of [-1,1]){const X=x+q*6.3;k.box('#cdbfae',X,.75,m,.7,1.5,d+4).box('#f3e4cc',X,1.6,m,1,.22,d+4.6);for(let i=0;i<=8;i++)k.box('#b9a48e',X,.95,z0+i*d/8,1.1,1.9,1);for(const z of [z0-2.4,z1+2.4]){k.box('#e3c08f',X,1.7,z,1.7,3.4,1.7).box('#f3e4cc',X,3.5,z,2,.3,2).ball(GOLD,X,4.2,z,1);}k.rod('#54465a',[X,2,m],[X,6.4,m],.11).rod('#54465a',[X,6.4,m],[X-q*1.7,6.8,m],.08);L.ball('#ffe2a8',X-q*1.7,6.6,m,.6);}
 const g=z1+5.6;for(const q of [-7,7])k.rod('#54465a',[x+q,0,g],[x+q,6.8,g],.16);for(const back of [false,true])put(scene,'كوبري شوبر',11,1.8,{bg:'#1f6f5c',fg:'#fff',edge:'#f3e4cc'},x,6.4,g+(back?-.12:.12),back);k.box('#54465a',x,6.4,g,14,.2,.14);}

// The youth centre: a five-a-side pitch behind a fence.
function pitch(k,L,scene,s){const x=(s.x0+s.x1)/2,z=(s.z0+s.z1)/2,w=s.x1-s.x0;k.flat(s.x0,s.x1,s.z0,s.z1,.2,'#b99a7c');for(let i=0;i<8;i++)k.flat(x-40+i*10,x-30+i*10,z-26,z+26,.22,i%2?'#5f9a4c':'#6ca657');for(const q of [-40,0,40])k.flat(x+q-.12,x+q+.12,z-26,z+26,.24,'#fff');for(const q of [-26,26])k.flat(x-40,x+40,z+q-.12,z+q+.12,.24,'#fff');k.ring('#fff',x,.25,z,6,.1,HP);
 for(const q of [-40,40]){for(const p of [-3.6,3.6])k.cyl('#fff',x+q,1.3,z+p,.09,2.5,1,6);k.box('#fff',x+q,2.5,z,.16,.16,7.4);}for(const [p,q] of [[-44,-30],[44,-30],[-44,30],[44,30]]){k.cyl('#54465a',x+p,6,z+q,.18,12,.7,7);L.box('#fff3cf',x+p,12,z+q,2.2,1,.5);}
 for(let q=s.x0;q<=s.x1;q+=4)k.cyl('#3f7a5a',q,1.9,s.z1-.2,.07,3.8,1,5);for(const y of [.4,1.6,2.8,3.8])k.box('#3f7a5a',x,y,s.z1-.2,w,.06,.06);for(let r=0;r<3;r++)k.box('#b9a48e',x,.4+r*.5,s.z0+7-r*1.4,50,.8+r,1.4);put(scene,'مركز شباب شوبر',14,2,{bg:'#23498f',fg:'#fff'},x,4.9,s.z1-.1);}

// The way in from Tanta: two towers, a wall walk and the crown.
export function gate(k,L,scene,x,z){for(const q of [-8.4,8.4]){k.box('#e3c08f',x+q,5.5,z,4.4,11,4.4).box('#c99a66',x+q,.8,z,4.9,1.6,4.9).box('#f3e4cc',x+q,11.2,z,5.4,.7,5.4);for(const a of [-2,0,2])for(const b of [-2,2])k.box('#e3c08f',x+q+a,12.1,z+b,1,1.3,1).box('#e3c08f',x+q+b,12.1,z+a,1,1.3,1);k.box('#4d2685',x+q,7,z+2.26,2.2,5,.08).box('#4d2685',x+q,7,z-2.26,2.2,5,.08);L.box('#ffd27a',x+q,7.6,z+2.32,.9,.9,.05).box('#ffd27a',x+q,7.6,z-2.32,.9,.9,.05).ball('#ffdf9e',x+q*.73,4.2,z+2.6,.6).ball('#ffdf9e',x+q*.73,4.2,z-2.6,.6);}
 k.box('#e3c08f',x,9.2,z,12.6,2.6,2.6).box('#f3e4cc',x,10.7,z,12.6,.5,3.2);for(let i=0;i<5;i++)k.box('#e3c08f',x-4.8+i*2.4,11.5,z,1.1,1.2,2.4);crown(k,L,x,13.2,z,1.7);for(const back of [false,true])put(scene,'المملكة شوبر',11.4,2.1,{bg:'#2c1450',fg:'#ffe2a0',edge:GOLD,glow:1},x,9.2,z+(back?-1.36:1.36),back);}
export const VILLAGE={tiraa,jamea,dawar,souk,royal,clinic,pigeons,pitch,kobri};
