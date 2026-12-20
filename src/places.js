// More of Tanta: the university, the club, the garden and the rest of the outer landmarks. Simplified shapes, not surveys.
// Same convention as landmarks.js: k = matte, L = glowing. s = the solid box of the block; fronts face south (+z).
import * as T from 'three';
import {sign,arcade,arch,dome,seeded} from './mesh.js';
import {CANAL,ZS,rowAt,YARD} from './map.js';
const HP=Math.PI/2,STONE='#e6d2b6',TRIM='#f3e4cc',GRASS='#6d9a4f';
const put=(scene,text,w,h,o,x,y,z)=>{const g=sign(text,w,h,o);g.position.set(x,y,z);scene.add(g);};
// Plain institutional block: floors of lit windows on all sides, cornice, flat roof.
function hall(k,L,x,z,w,d,n,c=STONE,{base=0,band='#b9998a',step=3.4,lit=.42,seed=3}={}){
 const r=seeded(seed+Math.abs(Math.round(x*7+z*3))+1),h=n*3.6+1.2,y=base;k.box(c,x,y+h/2,z,w,h,d).box(band,x,y+h+.2,z,w+.8,.5,d+.8).box(band,x,y+.4,z,w+.4,.8,d+.4);
 for(const s of [-1,1]){const cols=Math.floor((w-2)/step),q=Math.floor((d-2)/step);
  for(let f=0;f<n;f++){const Y=y+2.4+f*3.6;
   for(let i=0;i<cols;i++){const X=x-(cols-1)*step/2+i*step;(r()<lit?L.box(r()<.5?'#ffd08a':'#e8a860',X,Y,z+s*(d/2+.03),step*.5,1.8,.08):k.box('#675a7c',X,Y,z+s*(d/2+.03),step*.5,1.8,.08));k.box(band,X,Y-1.05,z+s*(d/2+.1),step*.6,.14,.3);}
   for(let i=0;i<q;i++){const Z=z-(q-1)*step/2+i*step;const on=r()<lit;(on?L:k).box(on?'#ffd08a':'#675a7c',x+s*(w/2+.03),Y,Z,.08,1.8,step*.5);}}}
 return y+h;}
const wall=(k,s,gate,c='#c9a98c')=>{const z=s.z1-.2,cx=(s.x0+s.x1)/2;for(const [a,b] of [[s.x0,cx-gate],[cx+gate,s.x1]]){k.box(c,(a+b)/2,.6,z,b-a,1.2,.5);for(let x=a+.6;x<b;x+=1.1)k.box('#3a3344',x,1.9,z,.07,1.5,.07);k.box('#3a3344',(a+b)/2,2.6,z,b-a,.08,.08);}
 for(const x of [s.x0+.2,s.x1-.2])k.box(c,x,1.2,(s.z0+s.z1)/2,.4,2.4,s.z1-s.z0);k.box(c,cx,1.2,s.z0+.2,s.x1-s.x0,2.4,.4);};
const tree=(k,x,z,h=1)=>k.cyl('#6b4a3f',x,1.2*h,z,.2*h,2.4*h,.8,6).ball('#4d7248',x,3.6*h,z,3.4*h,3*h,3.4*h).ball('#5c8552',x+.5*h,4.4*h,z+.3*h,2.2*h,1.9*h,2.2*h);
const car=(k,x,z,c,r=0)=>k.box(c,x,.7,z,r?1.8:4.2,.62,r?4.2:1.8).box('#3b3350',x,1.2,z,r?1.5:2.2,.5,r?2.2:1.5).box(c,x,1.5,z,r?1.4:1.8,.1,r?1.8:1.4);

// University campus: gate with two pylons, long avenue, domed administration and faculty halls on lawns.
export function university(k,L,scene,s){
 const cx=(s.x0+s.x1)/2,z1=s.z1;k.flat(s.x0,s.x1,s.z0,z1,.2,GRASS).flat(cx-6,cx+6,s.z0+30,z1+4,.22,'#d9bd9c').flat(s.x0+6,s.x1-6,s.z0+42,s.z0+50,.215,'#d9bd9c');wall(k,s,9);
 for(const q of [-9.5,9.5])k.box(TRIM,cx+q,5,z1-.6,2.4,10,2.4).box('#1f3d5c',cx+q,10.2,z1-.6,3,.5,3).ball(TRIM,cx+q,11.4,z1-.6,1.8);k.box(TRIM,cx,9,z1-.6,19,1.5,1.4);put(scene,'جامعة طنطا',15,2.8,{bg:'#1f3d5c'},cx,11.3,z1+.2);
 const top=hall(k,L,cx,s.z0+17,54,20,4,STONE);k.cyl(TRIM,cx,top+2,s.z0+17,8,4,1,24).at(dome(28,.02),'#8fb0a6',cx,top+4,s.z0+17,8,7,8).rod('#e0b25a',[cx,top+11,s.z0+17],[cx,top+14,s.z0+17],.12);for(let i=0;i<6;i++)k.cyl(TRIM,cx-10+i*4,6,s.z0+28.6,.6,12,.9,10);k.box(TRIM,cx,12.6,s.z0+28,25,1.2,3.4);
 for(const [x,t,c] of [[s.x0+30,'كلية الطب','#8a2f45'],[s.x0+74,'كلية الصيدلة','#1f6f5c'],[s.x1-74,'كلية العلوم','#23498f'],[s.x1-30,'طب الأسنان','#574069']]){hall(k,L,x,z1-22,30,15,4,'#dcc3a6');put(scene,t,10,2,{bg:c},x,17.4,z1-14);}
 for(const x of [s.x0+26,s.x1-26])hall(k,L,x,s.z0+16,34,16,5,'#d3b79b');
 for(let i=0;i<14;i++)for(const q of [-9,9])if(i!==7)tree(k,cx+q,z1-8-i*3.9,.62+i%3*.08);for(let i=0;i<10;i++)k.box('#8a5a3a',cx+(i%2?7:-7),.6,z1-10-i*5,.6,.1,2);}
// Faculty of commerce, the Sebrbay colleges: a wide hall behind a fence.
const college=(name,c,n,second)=>(k,L,scene,s)=>{const cx=(s.x0+s.x1)/2;k.flat(s.x0,s.x1,s.z0,s.z1,.2,GRASS).flat(cx-4,cx+4,s.z0+30,s.z1+4,.22,'#d9bd9c');wall(k,s,6);const top=hall(k,L,cx,s.z0+22,74,22,n,STONE);for(let i=0;i<8;i++)k.box(TRIM,cx-14+i*4,top/2,s.z0+33.6,.9,top,1.2);k.box(TRIM,cx,top+1.2,s.z0+33,32,2.2,2);put(scene,name,20,2.6,{bg:c},cx,top+1.2,s.z0+34.1);
 if(second){hall(k,L,s.x0+14,s.z1-22,20,28,3,'#d3b79b');hall(k,L,s.x1-14,s.z1-22,20,28,3,'#d3b79b');}for(let i=0;i<12;i++)tree(k,s.x0+8+i*(s.x1-s.x0-16)/11,s.z1-5,.7);};
export const commerce=college('كلية التجارة','#23498f',5,true),engineering=college('الهندسة والحقوق','#8a2f45',6,true);
export const school=(k,L,scene,s)=>{const cx=(s.x0+s.x1)/2;k.flat(s.x0,s.x1,s.z0,s.z1,.2,'#c9a58c');wall(k,s,4,'#d9a441');hall(k,L,cx,s.z0+9,s.x1-s.x0-8,12,4,'#e8c98f',{band:'#b5562f'});put(scene,'مدرسة',8,2,{bg:'#b5562f'},cx,14,s.z0+15.4);k.cyl('#d8cfc8',cx,5,s.z1-12,.12,10,1,8).box('#b8323f',cx+1.2,9.4,s.z1-12,2.4,.5,.06).box('#f4eee6',cx+1.2,8.9,s.z1-12,2.4,.5,.06).box('#211c28',cx+1.2,8.4,s.z1-12,2.4,.5,.06);
 for(const x of [-18,18]){k.rod('#54465a',[cx+x,0,s.z1-20],[cx+x,3.6,s.z1-20],.1).box('#fff',cx+x,3.9,s.z1-20,.1,1.2,1.8);}for(let i=0;i<7;i++)tree(k,s.x0+6+i*(s.x1-s.x0-12)/6,s.z1-4,.6);};
// Hospitals: stacked slabs, red cross-free signs in the crescent's colours, ambulance at the door.
const hospital=(name,c,n)=>(k,L,scene,s)=>{const cx=(s.x0+s.x1)/2,cz=s.z0+24;k.flat(s.x0,s.x1,s.z0,s.z1,.2,'#c4a79c');const top=hall(k,L,cx,cz,64,24,n,'#e9ddd4',{band:c,lit:.6});hall(k,L,s.x0+15,s.z1-24,22,34,3,'#e2d2c8',{band:c,lit:.55});hall(k,L,s.x1-15,s.z1-24,22,34,3,'#e2d2c8',{band:c,lit:.55});
 k.box(c,cx,4.6,cz+18,22,.5,12);for(const q of [-9.5,9.5])k.cyl('#f3e9df',cx+q,2.3,cz+23,.4,4.6,1,10);L.box('#fff0cf',cx,2.2,cz+12.2,9,3.6,.1);put(scene,name,24,3,{bg:c,fg:'#fff'},cx,top+2.4,cz+11.6);k.box('#8f7480',cx-9,top+.8,cz+11.2,.3,3,.3).box('#8f7480',cx+9,top+.8,cz+11.2,.3,3,.3);
 L.cyl('#ff5a4a',cx,top-4,cz+12.15,2.5,.14,1,26,HP);k.cyl('#e9ddd4',cx+.9,top-4,cz+12.2,2,.16,1,26,HP);k.box('#f6f1ee',cx+6,1.3,cz+26,5,1.9,2).box('#b8323f',cx+6,1.2,cz+26,5.04,.3,2.04);L.box('#ff5a4a',cx+6.8,2.4,cz+26,.4,.2,1.3);for(let i=0;i<5;i++)car(k,cx-14+i*6,s.z1-7,['#e4dcd6','#4f6a94','#8a2f45','#3a3442','#c9a24b'][i],1);};
export const medical=hospital('مستشفى الجامعة','#1f6f5c',8),shorouk=hospital('مستشفى الشروق','#23498f',6);

// Sporting club: pool, pitch with lights, courts and a clubhouse.
export function club(k,L,scene,s){
 const cx=(s.x0+s.x1)/2,z0=s.z0,z1=s.z1,line=(x0,x1,z0,z1)=>k.flat(x0,x1,z0,z0+.18,.27,'#fff').flat(x0,x1,z1-.18,z1,.27,'#fff').flat(x0,x0+.18,z0,z1,.27,'#fff').flat(x1-.18,x1,z0,z1,.27,'#fff');k.flat(s.x0,s.x1,z0,z1,.2,'#b99a86');wall(k,s,8,'#8c4a5a');
 const px=s.x0+50;for(let i=0;i<8;i++)k.flat(px-40+i*10,px-30+i*10,z0+10,z1-12,.24,i%2?'#5f9150':'#6b9d5a');line(px-39,px+39,z0+11,z1-13);k.flat(px-.1,px+.1,z0+11,z1-13,.27,'#fff').ring('#fff',px,.2,(z0+z1)/2-1,8,.1,HP);for(const q of [-39,39])for(const a of [-3.6,3.6])k.rod('#fff',[px+q,0,(z0+z1)/2+a-1],[px+q,2.5,(z0+z1)/2+a-1],.08);
 for(const x of [px-42,px+42])for(const z of [z0+9,z1-11]){k.rod('#54465a',[x,0,z],[x,17,z],.22);L.box('#fff4d6',x,17.4,z,2.6,1.4,.5);}
 k.flat(cx+8,cx+44,z0+12,z0+32,.24,'#efe0cf');L.flat(cx+10,cx+42,z0+14,z0+30,.28,'#5fb6cf');for(let i=1;i<5;i++)k.flat(cx+10,cx+42,z0+14+i*3.2,z0+14.2+i*3.2,.3,'#fff0f0');for(let i=0;i<7;i++)k.box('#fff',cx+12+i*5,.6,z0+35,.8,.14,2).cyl(['#b8465a','#f3e1c4','#4f6a94'][i%3],cx+14+i*5,2.7,z0+35,1.6,.6,.05,8).rod('#e8dccf',[cx+14+i*5,0,z0+35],[cx+14+i*5,2.8,z0+35],.04);
 for(let i=0;i<3;i++){const x=cx+16+i*27;k.flat(x-11,x+11,z0+44,z0+70,.24,i%2?'#3f7a8f':'#b5623f');line(x-9,x+9,z0+46,z0+68);k.box('#f3ead9',x,.9,z0+57,20,.9,.06);}
 hall(k,L,s.x1-22,z0+20,34,20,3,'#ead6c0',{band:'#7340b8',lit:.7});for(const q of [-9,9])k.box(TRIM,cx+q,3.6,z1-.4,2,7.2,2);k.box('#7340b8',cx,7.4,z1-.4,21,1,2.2);put(scene,'نادي طنطا الرياضي',17,2.4,{bg:'#4d2685'},cx,9.1,z1+.3);for(let i=0;i<20;i++)tree(k,s.x0+6+i*11,z0+4,.7);}

// Andalus garden: arcaded gate, lake with a kiosk, flower beds. Open ground: the bike may ride through.
export function andalus(k,L,scene,b){
 const x=60,z=-565,y=.19,f=b.z1-1.5;for(const [x0,x1] of [[b.x0+1.5,x-4],[x+4,b.x1-1.5]])for(const [z0,z1] of [[b.z0+1.5,z-3],[z+3,b.z1-4]])k.flat(x0,x1,z0,z1,y,'#6d9a4f');k.flat(x-4,x+4,b.z0,b.z1,y-.005,'#e0bd98').flat(b.x0+1,b.x1-1,z-3,z+3,y-.01,'#e0bd98');
 arcade(k,'#e9cfa8',x-22,0,f-.4,32,6,.8,[-12,-6,0,6,12].map(q=>[q,3.6,4.6]));arcade(k,'#e9cfa8',x+22,0,f-.4,32,6,.8,[-12,-6,0,6,12].map(q=>[q,3.6,4.6]));for(const s of [-6,6])k.box('#b5563c',x+s,4.4,f,1.8,8.8,1.8).cyl('#3d8a6a',x+s,9.8,f,1.5,2,.05,4,0,Math.PI/4);k.box('#e9cfa8',x,7.6,f,12,1.4,1.2);arch(k,'#b5563c','#f3e4cc',x,2.6,f,4.4,.9,1,15);put(scene,'حديقة الأندلس',11,2,{bg:'#1d4a3a',fg:'#fff0cf'},x,9.4,f+.7);
 k.cyl('#d9c0aa',118,.35,-588,1,.5,1,30).at(new T.CylinderGeometry(1,1,1,36),'#d9c0aa',118,.3,-588,13,.5,9);L.at(new T.CylinderGeometry(1,1,1,36),'#6fb9d2',118,.36,-588,12.2,.5,8.2);k.cyl('#d9c0aa',118,1,-588,2.6,1,1,16);for(let i=0;i<6;i++){const a=i*Math.PI/3;k.cyl('#f3e4cc',118+Math.cos(a)*2.2,3,-588+Math.sin(a)*2.2,.16,3.4,1,7);}k.at(dome(16,.03),'#3d8a6a',118,4.7,-588,2.8,2,2.8);
 for(let i=0;i<90;i++){const X=b.x0+6+(i*47.7)%218,Z=b.z0+6+(i*29.3)%84;if(Math.abs(X-x)<5||Math.abs(Z-z)<4.4||Math.hypot((X-118)/14,(Z+588)/10)<1)continue;k.ball(['#e2698c','#ffd166','#f4f0ff','#b68af6'][i%4],X,.42,Z,.7,.5,.7).ball('#4d7a3c',X,.24,Z,1,.3,1);}
 for(let i=0;i<10;i++)for(const q of [-5,5]){k.rod('#33283a',[x+q,0,b.z0+6+i*9],[x+q,3.4,b.z0+6+i*9],.06);L.ball('#ffdf9e',x+q,3.6,b.z0+6+i*9,.5);}}

// Delta City Mall: glass drum at the corner, lit bands, rooftop sign.
export function mall(k,L,scene,s){
 const cx=(s.x0+s.x1)/2,cz=(s.z0+s.z1)/2,w=s.x1-s.x0,d=s.z1-s.z0;k.box('#cfc3cc',cx,11,cz,w-4,22,d-6).box('#4d2685',cx,22.4,cz,w-3,.8,d-5);for(let f=0;f<5;f++){const y=3+f*4.2;L.box(f?'#a9d4e6':'#ffd796',cx,y,s.z1-2.9,w-10,f?1.7:3.6,.12);k.box('#7d6f8a',cx,y+1.7,s.z1-2.8,w-6,.35,.4);for(const q of [-1,1])L.box('#8fb9d0',cx+q*(w/2-1.94),y,cz,.12,1.7,d-14);}
 for(let i=0;i<14;i++)k.box('#7d6f8a',s.x0+8+i*(w-16)/13,11,s.z1-2.7,.3,20,.3);k.cyl('#3f5f86',cx,14,s.z1-6,10,28,1,28).cyl('#4d2685',cx,28.5,s.z1-6,10.6,1,1,28);for(let f=0;f<6;f++)L.cyl('#9fd0e8',cx,4+f*4.1,s.z1-6,10.1,1.6,1,28);L.box('#ffe2ae',cx,2,s.z1+4.2,7,3.6,.1);put(scene,'دلتا سيتي مول',24,4,{bg:'#4d2685',glow:1},cx,32,s.z1-5);k.box('#3a3344',cx-8,29.6,s.z1-5.4,.3,3,.3).box('#3a3344',cx+8,29.6,s.z1-5.4,.3,3,.3);for(let i=0;i<6;i++)car(k,s.x0+8+i*5.5,s.z1-.4,['#e4dcd6','#4f6a94','#8a2f45','#3a3442','#c9a24b','#7a8f6a'][i],1);}

// El-Manshawy mosque (one minaret, one dome) with the old hospital wing beside it.
export function manshawy(k,L,scene,s){
 const x=s.x0+30,f=s.z1-3,P='#e9d3b0',D='#b98d66',C='#f6e8cf';k.box(P,x,6,f-18,44,12,34).box(C,x,12.3,f-18,45,.7,35);arcade(k,P,x,0,f-.6,44,10,.8,[-16,-8,0,8,16].map(q=>[q,4.6,8]));for(const q of [-16,-8,0,8,16]){arch(k,D,C,x+q,5.7,f+.3,2.3,.7,.2,11);L.box('#f2b15e',x+q,3.6,f-1,3,6.4,.1);}for(let i=0;i<30;i++)k.box(C,x-21.5+i*1.48,13.1,f-.6,.7,1,.5);
 k.cyl(P,x,14,f-20,9,4,1,20).at(dome(24,.03),C,x,16,f-20,9,9.6,9).rod('#e0b25a',[x,25.6,f-20],[x,29,f-20],.14);for(let i=0;i<12;i++){const a=i*Math.PI/6;L.box('#ffc877',x+Math.cos(a)*9.05,14.4,f-20+Math.sin(a)*9.05,.4,1.9,1.2,0,-a,0);}
 const mx=x+25;k.box(P,mx,9,f-4,6,18,6).box(C,mx,18.3,f-4,7.6,.7,7.6).cyl(P,mx,24,f-4,2.3,11,.94,8).cyl(C,mx,29.8,f-4,3.4,.6,1,12).cyl(P,mx,33,f-4,1.5,6,.9,10).ball(C,mx,37.4,f-4,2.6,3.6,2.6).rod('#e0b25a',[mx,39,f-4],[mx,42,f-4],.1);L.ring('#7dffb0',mx,18.9,f-4,4.4,.1,HP).ring('#7dffb0',mx,30.2,f-4,3.5,.1,HP);put(scene,'مسجد المنشاوي',15,2,{bg:'#1d4a3a',fg:'#fff0cf',edge:'#e0b25a'},x,11.2,f+.4);
 hall(k,L,s.x1-20,s.z0+42,34,70,3,'#e3cba9',{band:'#b5563c',lit:.55});put(scene,'مستشفى المنشاوي',15,2.2,{bg:'#b5563c'},s.x1-20,13.6,s.z0+77.7);}

// St Bishoy church: twin bell towers, round window, central dome.
export function church(k,L,scene,s){
 const x=(s.x0+s.x1)/2,f=s.z1-6,P='#ead9c0',C='#f8eedb',D='#b58a6a';k.flat(s.x0,s.x1,s.z0,s.z1,.2,'#c9a798');wall(k,s,6,'#d8c0a4');k.box(P,x,8,f-24,28,16,46).box(C,x,16.3,f-24,29.2,.7,47);k.box(P,x,10,f-1,16,20,3);arcade(k,C,x,0,f+.6,16,9,.6,[[0,4.6,7]]);L.box('#f2b15e',x,3.4,f+.4,4.2,6.6,.1);L.cyl('#c58bd6',x,13.4,f+.6,2.3,.16,1,24,HP);k.ring(D,x,13.4,f+.7,2.4,.3).box(D,x,13.4,f+.72,.22,4.6,.1).box(D,x,13.4,f+.72,4.6,.22,.1);
 const cross=(X,Y,Z,q=1)=>k.box('#e0b25a',X,Y+1.1*q,Z,.24*q,2.6*q,.24*q).box('#e0b25a',X,Y+1.5*q,Z,1.5*q,.24*q,.24*q);
 for(const q of [-11,11]){k.box(P,x+q,13,f-1.6,7,26,7).box(C,x+q,26.3,f-1.6,8.2,.7,8.2);for(const y of [8,15,22])L.box('#eea44e',x+q,y,f+1.95,1.8,3.4,.08).cyl('#eea44e',x+q,y+1.7,f+1.95,.9,.08,1,12,HP);for(const a of [-2.4,2.4])for(const e of [-2.4,2.4])k.cyl(C,x+q+a,28.6,f-1.6+e,.4,4,1,8);k.ball('#d9a441',x+q,28.6,f-1.6,1.9,2,1.9).at(dome(16,.03),'#8c3f4a',x+q,30.6,f-1.6,3.7,4,3.7);cross(x+q,34.6,f-1.6);}
 k.cyl(P,x,18.6,f-26,7.4,4.6,1,20).at(dome(22,.03),'#8c3f4a',x,21,f-26,7.6,7.4,7.6);cross(x,28.4,f-26,1.4);for(let i=0;i<10;i++){const a=i*Math.PI/5;L.box('#ffc877',x+Math.cos(a)*7.45,18.8,f-26+Math.sin(a)*7.45,.4,2.2,1.2,0,-a,0);}
 for(const q of [-1,1])for(let i=0;i<7;i++)L.box('#eea44e',x+q*14.05,8,f-7-i*5.6,.08,5.6,1.6).cyl('#eea44e',x+q*14.05,10.8,f-7-i*5.6,.8,.08,1,12,0,0,HP);put(scene,'كنيسة القديس بيشوي',15,1.9,{bg:'#5a2433',fg:'#fff0cf'},x,9.9,f+1.4);for(const q of [-1,1])for(let i=0;i<5;i++)tree(k,x+q*(26+i*5.5),s.z1-5,.75);hall(k,L,s.x0+14,s.z0+24,18,36,3,P,{band:D});hall(k,L,s.x1-14,s.z0+24,18,36,3,P,{band:D});}

// Tanta museum: five storeys, tall niches with antique figures.
export function museum(k,L,scene,cx,z0,z1){
 const C='#e0c8a0',T1='#f3e2bf',w=30,z=(z0+z1)/2;k.box(C,cx,9,z,w,18,z1-z0).box(T1,cx,18.3,z,w+1.4,.9,z1-z0+1.4);for(let i=0;i<6;i++)k.box(T1,cx-14+i*5.6,9,z1+.25,1,17.4,.6);for(const y of [6.8,12.4])k.box(T1,cx,y,z1+.2,w,.4,.5);
 for(const i of [0,1,3,4]){const X=cx-11.2+i*5.6;L.box('#ffcf86',X,9.6,z1+.06,2.6,3.6,.1).box('#e8a860',X,15.2,z1+.06,2.6,3,.1);k.box('#b98d5a',X,1.2,z1+.7,1.8,2.4,1).box('#8a6a45',X,3.4,z1+.7,1,2.2,.7).ball('#8a6a45',X,4.9,z1+.7,.9,1,.8).box('#4f6a94',X,5,z1+.6,1.2,.9,.5);}L.box('#ffd79a',cx,2.6,z1+.1,4,5,.1);put(scene,'متحف طنطا',13,2.6,{bg:'#6b3f2c'},cx,20.2,z1+.4);}

// Agizy bus station: canopies, parked microbuses, route boards.
export function buses(k,L,scene,b){
 const x=(b.x0+b.x1)/2;k.flat(b.x0+1,b.x1-1,b.z0+1,b.z1-1,.18,'#5c4d60');for(let i=0;i<7;i++)k.flat(x-42.2+i*12,x-41.8+i*12,495,507,.2,'#e9dcd0').flat(x-42.2+i*12,x-41.8+i*12,534,546,.2,'#e9dcd0');
 k.box('#4d2685',x,4.4,521,36,.35,9).box('#b68af6',x,4.15,521,36.2,.14,9.2);for(let i=0;i<5;i++)k.cyl('#e8dccf',x-15+i*7.5,2.2,521,.25,4.4,1,8).box('#8a5a3a',x-15+i*7.5,.7,522.4,4,.14,.7);for(let i=0;i<8;i++)L.box('#ffe2ae',x-15+i*4.3,4,521,2.6,.1,.4);k.box('#c9a98c',x,.35,521,35,.5,3);
 put(scene,'موقف العجيزي',18,3,{bg:'#23498f'},x,8,568.2);for(const q of [-10,10])k.box('#54465a',x+q,4.6,568,.5,9.2,.5);k.box('#54465a',x,6.3,568,20.5,.3,.3);['المحلة','كفر الزيات','شبين الكوم','السنطة'].forEach((t,i)=>put(scene,t,5,1.2,{bg:'#2f6b3c',fg:'#fff'},x-13+i*8.7,5.3,525.6));}
// Petrol station on the open side of a block: canopy, two pumps, office, price board.
export function fuel(k,L,scene,b){const x=(b.x0+b.x1)/2,z=b.z1-9,a=b.z1-YARD;k.flat(b.x0+1,b.x1-1,a,b.z1,.19,'#6b6470');
 k.box('#f3ece2',x,5.6,z-1.5,30,.9,14).box('#c43f4a',x,5.6,z+5.56,30.1,.5,.1).box('#c43f4a',x,5.6,z-8.56,30.1,.5,.1);for(const q of [-13,13])for(const w of [-7,3.6])k.cyl('#d8d0d4',x+q,2.6,z+w,.22,5.2,1,10);for(let i=0;i<5;i++)L.box('#fff3cf',x-11+i*5.5,5.1,z-1.5,2.6,.1,6);
 k.box('#b8b0bd',x,.2,z-3.3,18,.4,1.8);for(const q of [-5,5]){k.box('#f3ece2',x+q,1.3,z-3.3,1.1,1.9,.8).box('#c43f4a',x+q,2.4,z-3.3,1.2,.35,.9).rod('#1b181f',[x+q+.6,1.7,z-3],[x+q+.8,.7,z-2.7],.04).rod('#1b181f',[x+q+.8,.7,z-2.7],[x+q+.62,1.4,z-2.9],.04);for(const s of [-1,1])L.box('#9fe8c8',x+q,1.75,z-3.3+s*.42,.7,.4,.04);}
 k.flat(x-7,x+7,z-1.6,z+2.2,.205,'#7d7482');for(const q of [-30,30])k.box(q<0?'#e8c98f':'#d9b48f',x+q,1.9,a+4,16,3.8,7).box('#8a4a3a',x+q,3.95,a+4,16.6,.3,7.6);for(let i=0;i<3;i++)L.box('#ffd08a',x-35+i*5,1.9,a+7.54,3.2,1.9,.06);k.box('#3a3344',x+30,1.6,a+7.52,9,2.9,.06);put(scene,'ميني ماركت',9,1.2,{bg:'#23498f'},x-30,4.8,a+7.9);put(scene,'غسيل وتشحيم',9,1.2,{bg:'#2f6b3c'},x+30,4.8,a+7.9);
 k.box('#54465a',x+20,3.4,b.z1-3,.3,6.8,.3);for(const s of [-1,1]){const g=sign('بنزينة',4.4,1.6,{bg:'#c43f4a',fg:'#fff6e6',edge:'#fff6e6',glow:1});g.position.set(x+20+s*.18,6.4,b.z1-3);g.rotation.y=s*HP;scene.add(g);}put(scene,'بنزينة طنطا',14,1.5,{bg:'#c43f4a',fg:'#fff6e6',edge:'#fff6e6',glow:1},x,6.9,z+5.5);}
// The corniche: an open promenade between the street and the canal, with railings, benches, lamps and tea tables.
export function corniche(k,L,scene,b){const {x0,x1,z0,z1}=b,n=Math.max(1,Math.floor((z1-z0)/12));k.flat(x0+3,x1,z0+1,z1-1,.2,'#b99a8c').flat(x0+10,x0+16,z0+4,z1-4,.215,GRASS).flat(x0+25,x0+26,z0+1,z1-1,.215,'#e2c9b2');
 for(let i=0;i<=n;i++){const z=z0+1.5+i*(z1-z0-3)/n;k.cyl('#e8d2ba',x1-.4,.75,z,.2,1.3,.8,8).ball('#e8d2ba',x1-.4,1.5,z,.34);if(i===n)break;const d=(z1-z0-3)/n,m=z+d/2;for(const y of [.6,1.1])k.box('#4d3b52',x1-.4,y,m,.07,.07,d);const q=i%4;
  if(q===0){k.box('#8a5a3a',x1-3.4,.62,m,.7,.1,2.6).box('#8a5a3a',x1-3.75,1,m,.08,.5,2.6).box('#3a3344',x1-3.4,.35,m-1,.6,.5,.1).box('#3a3344',x1-3.4,.35,m+1,.6,.5,.1);}
  else if(q===1){k.cyl('#33283a',x1-1.8,2.4,m,.08,4.6,.7,7);L.ball('#ffdf9e',x1-1.8,4.8,m,.5);}
  else if(q===2){k.cyl('#d8cfc8',x0+21,.9,m,.5,.08,1,12).cyl('#6b4a3f',x0+21,.5,m,.06,.8,1,6).cyl('#33283a',x0+21,1.7,m,.04,2.4,1,6).cyl(['#c43f4a','#4d2685','#1f6f5c'][i%3],x0+21,2.9,m,1.7,.6,.05,8);for(const s of [-1,1])k.box('#e8dccf',x0+21,.5,m+s*1.1,.45,.5,.45);}
  else tree(k,x0+13,m,.8);}}
// Public housing: the same slab repeated, coloured balconies.
export function estate(k,L,scene,s){const cs=['#d9b48f','#cfa08c','#d8c2a4'],w=s.x1-s.x0;k.flat(s.x0,s.x1,s.z0,s.z1,.2,'#8f8560');for(let r=0;r<3;r++)for(let c=0;c<3;c++){const x=s.x0+w*(c+.5)/3,z=s.z0+13+r*31,bw=w/3-7,q=cs[(r+c)%3],top=hall(k,L,x,z,bw,13,6,q,{step:3.8});for(let f=0;f<6;f++)for(let i=0;i<3;i++)for(const e of [-1,1])k.box(i%2?'#5d7a8a':'#a8563f',x-bw/2+bw*(i+.5)/3,1.5+f*3.6,z+e*7,3,1.1,1.2);k.box('#b08f88',x,top+1.4,z,4,2.8,4).cyl('#5f7fb0',x+6,top+1.2,z,.8,2.2);}for(let i=0;i<8;i++)tree(k,s.x0+8+i*(w-16)/7,s.z0+28.5,.6);}

// Canal bridges and the corniche rail.
export function bridges(k,L){const m=(CANAL.x0+CANAL.x1)/2,l=CANAL.x1-CANAL.x0+4;for(const c of CANAL.rows){const w=ZS[rowAt(c)].w;k.box('#6b5b66',m,-.33,c,l,.62,w+3.4);for(const s of [-1,1]){const z=c+s*(w/2+.9);k.box('#cdb3a0',m,.65,z,l,1.3,.7);for(let i=0;i<6;i++){const x=CANAL.x0+i*l/5-2;k.box('#e8d2ba',x,1,z,1,2,1);k.rod('#33283a',[x,2,z],[x,4.4,z],.07);L.ball('#ffdf9e',x,4.6,z,.55);}}for(const x of [m-9,m,m+9])k.box('#8f7480',x,-1,c,1.4,1.4,w+2);}}
export const PLACES={university,commerce,engineering,medical,shorouk,club,mall,manshawy,church,estate,school};
