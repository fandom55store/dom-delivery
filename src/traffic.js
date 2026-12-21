// Moving traffic on the long streets, and people on the pavements. Both live in a window that travels with the bike.
import * as T from 'three';
import {Kit,seeded} from './mesh.js';
import {dogParts} from './street.js';
import {makeCrowd,astride,seated} from './people.js';
import {ZS,XS,BLOCKS,STORE,GEISH,BAHR,SAID,openRow,open,push,hit} from './logic.js';
const WIN=500,SIDE=380;
export const TYPES={sedan:{l:4.3,w:1.8},micro:{l:4.9,w:1.95},tuk:{l:2.6,w:1.35},moto:{l:2,w:.8},pickup:{l:4.8,w:1.9},bus:{l:8.6,w:2.3},karo:{l:3.8,w:1.4},wedding:{l:4.3,w:1.8}};
// empty: nobody at the wheel.
export function model(type,c,empty=false){
 const k=new Kit(),g=new Kit(),G='#3b3350',wheel=(x,z,r=.33)=>k.cyl('#1d1922',x,r,z,r,.2,1,12,Math.PI/2).cyl('#a8a0b0',x,r,z,r*.5,.22,1,8,Math.PI/2);
 if(type==='moto'){// a rider in a full helmet, sometimes with a parcel behind
  for(const x of [-.62,.66])k.ring('#1b181f',x,.34,0,.28,.07).ring('#a8a0b0',x,.34,0,.19,.018);k.ball(c,.12,.82,0,.6,.28,.28).ball('#1b181f',-.35,.82,0,.66,.14,.28).box('#6f6a7c',0,.45,0,.38,.28,.24).rod('#a8a0b0',[.66,.36,0],[.42,1.02,0],.035).rod('#1b181f',[.4,1.05,-.32],[.4,1.05,.32],.025).rod('#a8a0b0',[-.1,.32,.16],[-.75,.4,.18],.045);
  if(!empty)astride(k,c==='#c4453f'?{top:'#e2b23a',hat:'#c4453f'}:c==='#2f6f9a'?{top:'#b8465a',legs:'#3f5878',hat:'#2f6f9a'}:{top:'#4a5f86',vest:'#3a3442'});
  if(c==='#c4453f')k.box('#e2b23a',-.72,1.08,0,.44,.42,.46).box('#8a5a1f',-.72,1.3,0,.46,.03,.48);g.ball('#fff0c8',.62,.92,0,.08,.16,.16).box('#ff4a40',-.72,.8,0,.04,.07,.16);}
 else if(type==='tuk'){
  k.box(c,-.35,.62,0,1.6,.5,1.25).box(c,.75,.6,0,.7,.45,.6).box('#211c28',-.3,1.72,0,1.9,.12,1.3).box('#211c28',-1.1,1.2,0,.1,1,1.2).box(G,.68,.98,0,.06,.22,1,0,0,.2).box('#5a3350',-.75,1,0,.4,.5,1.1).box('#b68af6',-1.18,1.45,0,.03,.3,.8);
  for(const z of [-.6,.6])k.rod('#211c28',[.55,.8,z],[.5,1.7,z],.04).rod('#211c28',[-.3,.8,z],[-.3,1.7,z],.04);wheel(.95,0,.25);wheel(-.8,.55,.25);wheel(-.8,-.55,.25);
  if(!empty)seated(k,-.02,.65,{top:c==='#7340b8'?'#d9a441':c==='#e2b23a'?'#4f6a94':'#e7e0d2',reach:.5});k.rod('#211c28',[.52,.94,-.24],[.52,.94,.24],.022).rod('#211c28',[.52,.94,0],[.66,.78,0],.025);
  g.ball('#fff0c8',1.12,.7,0,.1,.2,.2);for(const z of [-.5,.5])g.box('#ff4a40',-1.17,.7,z,.05,.14,.16);}
 else if(type==='karo'){// donkey cart loaded with watermelons
  k.box('#8a5a3a',-.7,.75,0,2.3,.12,1.3).box(c,-.7,.95,.62,2.3,.3,.06).box(c,-.7,.95,-.62,2.3,.3,.06);for(let i=0;i<11;i++)k.ball(i%3?'#3d7a3c':'#5a9a4c',-1.5+i%4*.5,1.05+(i>7?.3:0),-.35+(i>>2)%2*.6,.5,.46,.46);for(const z of [-.68,.68])k.ring('#5a3a2a',-.8,.5,z,.46,.07).box('#5a3a2a',-.8,.5,z,.9,.06,.05).box('#5a3a2a',-.8,.5,z,.06,.9,.05);
  const g='#9a8f94';k.ball(g,1.15,.95,0,1.2,.6,.5).rod(g,[1.6,1.1,0],[1.85,1.5,0],.13).ball(g,2,1.52,0,.5,.26,.24).rod(g,[1.8,1.6,.08],[1.74,1.9,.12],.04).rod(g,[1.8,1.6,-.08],[1.74,1.9,-.12],.04);for(const x of [.8,1.5])for(const z of [-.14,.14])k.rod(g,[x,.8,z],[x,0,z],.06);k.rod('#5a3a2a',[.3,.8,.4],[1.5,.95,.3],.03).rod('#5a3a2a',[.3,.8,-.4],[1.5,.95,-.3],.03);if(!empty)seated(k,-.1,.98,{top:'#7d90a8',legs:'#7d90a8',turban:1,reach:.4});}
 else{
  if(type==='bus'){k.box(c,0,1.6,0,8.6,2.3,2.2).box('#f3e1c4',0,1.15,0,8.64,.3,2.24).box(G,-.2,2.1,0,7.8,.8,2.23).box('#f3e1c4',0,2.8,0,8.3,.15,2);for(const x of [-2.7,2.7])for(const z of [-1,1])wheel(x,z,.48);for(const z of [-.8,.8]){g.box('#fff0c8',4.32,.9,z,.05,.25,.4);g.box('#ff4a40',-4.32,.9,z,.05,.25,.3);}for(let i=0;i<6;i++)g.box('#ffd79a',-3.2+i*1.15,2.1,1.13,.85,.6,.02).box('#ffd79a',-3.2+i*1.15,2.1,-1.13,.85,.6,.02);return [k.build(),g.build()];}
  if(type==='micro')k.box(c,0,1.2,0,4.8,1.5,1.85).box(c,-.2,2.05,0,4.2,.35,1.7).box(G,-.3,1.55,0,4,.55,1.88).box(G,2.3,1.5,0,.24,.75,1.6,0,0,.2).box('#8d5bd0',0,.85,0,4.84,.16,1.88);
  else{k.box(c,0,.68,0,4.3,.62,1.78);
   if(type==='pickup')k.box(G,.5,1.25,0,1.4,.6,1.5).box(c,.45,1.58,0,1.2,.1,1.5).box('#54465a',-1.25,1.02,0,1.8,.1,1.6).box('#d9a441',-1.3,1.35,0,1.3,.6,1.2).box(c,-1.25,1.1,.85,1.9,.3,.08).box(c,-1.25,1.1,-.85,1.9,.3,.08);
   else if(type==='wedding'){k.box(G,-.2,1.2,0,2.2,.52,1.5).box(c,-.25,1.5,0,1.8,.1,1.45).box('#f08aa8',1.2,1.02,0,1.9,.04,.16).box('#f08aa8',0,1.57,0,.16,.04,1.5).box('#f08aa8',-.25,1.57,0,1.8,.04,.16);for(let i=0;i<16;i++)k.ball(['#f08aa8','#fff0f4','#e2536f'][i%3],1.9-(i%8)*.24,1.05,(i>7?.45:-.45),.2);for(let i=0;i<7;i++)k.ball(['#b68af6','#ff8fb0','#ffd166','#8fe3c0'][i%4],-1.9+i%3*.3,2.1+(i>>1)*.28,-.6+i*.2,.46,.54,.46).rod('#fff',[-1.8,.95,0],[-1.9+i%3*.3,2+(i>>1)*.28,-.6+i*.2],.01);}
   else k.box(G,-.2,1.2,0,2.2,.52,1.5).box(c,-.25,1.5,0,1.8,.1,1.45).box(c,-.2,1.2,0,.12,.55,1.54);}
  for(const x of [-1.4,1.4])for(const z of [-.82,.82])wheel(x,z);const X=type==='micro'?2.42:2.16;for(const z of [-.62,.62]){g.box('#fff0c8',X,.75,z,.05,.2,.34);g.box('#ff4a40',-X,.8,z,.05,.18,.34);}}
 return [k.build(),g.build()];}

export function makeTraffic(scene){
 const rnd=seeded(77),mat=new T.MeshLambertMaterial({vertexColors:true}),glow=new T.MeshBasicMaterial({vertexColors:true}),names=['sedan','micro','tuk','moto','sedan','tuk','pickup','moto','tuk'];
 const cols={sedan:['#e4dcd6','#8a2f45','#4f6a94','#3a3442'],micro:['#efe6dc','#d9cfc8'],tuk:['#e2b23a','#7340b8','#c4453f','#2f8a7a'],moto:['#c4453f','#3a3442','#2f6f9a'],pickup:['#b8b0bd','#4f7a6a'],bus:['#b8323f','#2f6f9a'],karo:['#3d8a6a'],wedding:['#fbf4f0']},cars=[],made={};
 ZS.forEach((r,j)=>{const q=r.w/4,lanes=j===BAHR?[[-8.4,-1],[-4.6,-1],[4.6,1],[8.4,1]]:r.w>=18?[[-6.7,-1],[-2.3,-1],[2.3,1],[6.7,1]]:[[-q,-1],[q,1]],big=lanes.length>2;
  lanes.forEach(([dz,dir],lane)=>{const n=big?8:4;for(let i=0;i<n;i++){let type=names[Math.floor(rnd()*names.length)];if(j===GEISH&&lane===3&&i===2||j===BAHR&&lane===0&&i===1||j<GEISH&&lane===0&&i===j%5)type='bus';if(j>BAHR&&lane===1&&i===1&&j%2===0)type='karo';if(j===BAHR&&lane===2&&i===2)type='wedding';if((j===GEISH||j===SAID)&&lane===1&&i===0)type='tuk';const c=cols[type][Math.floor(rnd()*cols[type].length)],key=type+c,[a,b]=made[key]||=model(type,c),g=new T.Group(),m=new T.Mesh(a,mat);
   m.castShadow=true;g.userData={c};g.add(m,new T.Mesh(b,glow));g.rotation.order='YXZ';g.rotation.y=dir>0?0:Math.PI;scene.add(g);const want=type==='karo'?3.4:type==='wedding'?7:type==='bus'?8:(type==='tuk'?6.5:type==='moto'?11:9.5)+rnd()*3;
   const alt=big?r.z+lanes.find(l=>l[1]===dir&&l[0]!==dz)[0]:null,hot=!['bus','karo','wedding'].includes(type)&&(i*7+j*3+lane)%5===0;cars.push({g,type,...TYPES[type],alt,hot,wait:0,cool:0,x:STORE.x-WIN+(i+rnd()*.6)*WIN*2/n,z:r.z+dz,z0:r.z+dz,mid:r.z,dir,v:want,want:hot?want*1.18:want,t:rnd()*9,miss:0,street:j,job:false});}});});
 // Cross streets: plain cars, three a lane.
 const ups=[];XS.forEach((x,i)=>{for(const dir of [-1,1])for(let n=0;n<3;n++){const type=names[Math.floor(rnd()*names.length)],c=cols[type][Math.floor(rnd()*cols[type].length)],[a,b]=made[type+c]||=model(type,c),g=new T.Group(),m=new T.Mesh(a,mat);m.castShadow=true;g.userData={c};g.add(m,new T.Mesh(b,glow));g.rotation.order='YXZ';g.rotation.y=dir>0?-Math.PI/2:Math.PI/2;g.visible=false;scene.add(g);const want=(type==='tuk'?6.5:type==='moto'?10.5:9)+rnd()*3;ups.push({g,type,...TYPES[type],x:x-dir*2.75,z:STORE.z-SIDE+(n+rnd()*.7)*SIDE*2/3,dir,v:want,want,miss:0,col:i});}});
 // The wedding car leads a zaffa: three cars stay behind it in its lane.
 const bride=cars.find(c=>c.type==='wedding');if(bride){bride.alt=null;cars.filter(c=>c!==bride&&c.z0===bride.z0&&!['bus','karo'].includes(c.type)).slice(0,3).forEach((c,i)=>{Object.assign(c,{lead:bride,gap:7+i*6.5,alt:null,hot:false,want:bride.want});c.x=bride.x-bride.dir*c.gap;});}
 const streets=ZS.map((_,j)=>cars.filter(c=>c.street===j)),lanes=XS.map((_,i)=>[-1,1].map(d=>ups.filter(c=>c.col===i&&c.dir===d)));
 // Passers-by; what they look like is in people.js.
 const N=72,M=36,people=makeCrowd(scene,N+M),walkers=[],o=new T.Object3D(),blocks=BLOCKS.filter(b=>b.z1-b.z0>60&&b.x1-b.x0>60);let cell='',round=[];
 const next=new Map();for(const b of blocks){const same=q=>Math.abs(q.z0-b.z0)<4&&Math.abs(q.z1-b.z1)<4;next.set(b,[blocks.find(q=>same(q)&&q.x1<b.x0&&b.x0-q.x1<30)||null,blocks.find(q=>same(q)&&q.x0>b.x1&&q.x0-b.x1<30)||null]);}
 // Puts a passer-by on the pavement of a block near (x, z) but not right in front of the rider.
 const land=(w,x,z,min)=>{const key=Math.round(x/60)+','+Math.round(z/60);if(key!==cell){cell=key;round=blocks.filter(b=>Math.abs((b.x0+b.x1)/2-x)<210&&Math.abs((b.z0+b.z1)/2-z)<200);}for(let n=0;n<8&&round.length;n++){const b=round[Math.floor(rnd()*round.length)];const south=rnd()<.5,X=b.x0+4+rnd()*(b.x1-b.x0-8);if(Math.hypot(X-x,(south?b.z1:b.z0)-z)<min)continue;Object.assign(w,{x:X,z:south?b.z1-2.2-rnd():b.z0+2.2+rnd(),x0:b.x0+3,x1:b.x1-3,blk:b,in:south?-1:1,cross:null,run:0});return;}};
 // The crowd in the Sayed el-Badawi square: each one wanders in its own part of it (in front, beside or behind the mosque), stops, looks about.
 const SQ=[[-52,52,-37,-15],[31,42,-12,42],[-42,-31,-12,42],[-42,42,32,42]],aim=w=>{const q=SQ[w.q];w.tx=q[0]+rnd()*(q[1]-q[0]);w.tz=q[2]+rnd()*(q[3]-q[2]);};
 const square=Array.from({length:M},(_,i)=>{const w={q:[0,0,1,2,3][i%5],x:0,z:0,tx:0,tz:0,v:.7+rnd()*.6,wait:rnd()*3,step:rnd()*6,p:rnd()*9,yaw:rnd()*6.3,tall:.93+rnd()*.13};aim(w);w.x=w.tx;w.z=w.tz;aim(w);return w;});
 // Stray dogs resting on the pavement: lying and sitting, two meshes.
 const strays=[],packs=[['#b98a5a','#e6cda6','#7a5436'],['#d8c3a5','#f3e8d6','#a58a68']].map((coat,i)=>{const p=dogParts(coat),m=new T.InstancedMesh((()=>{const k=p.b,y=i?0:-.42;const legs=i?[[.28,.5,.1,0],[.28,.5,-.1,0]]:[[.45,.1,.12,1],[.45,.1,-.12,1],[-.15,.1,.2,1],[-.15,.1,-.2,1]];for(const [x,yy,z,flat] of legs)k.rod(coat[0],[x-(flat?.15:0),yy-y,z],[x+(flat?.25:0),(flat?.07:.04)-y,z],.05,.04,true).ball(coat[1],x+(flat?.28:.04),.05-y,z,.14,.07,.09);k.ball(coat[0],.56,.95,0,.29,.25,.25).rod(coat[1],[.66,.9,0],[.85,.87,0],.066,.045,true).ball('#17131b',.86,.9,0,.06,.05,.06);for(const z of [-1,1])k.ball('#17131b',.67,.98,z*.075,.04,.045,.03).rod(coat[0],[.52,1.03,z*.075],[.49,1.2,z*.1],.062,.012);k.rod(coat[0],[-.5,.6,0],[-.75,i?.3:.5,.12],.045,.025,true);const g=k.build();g.translate(0,y,0);if(i)g.rotateZ(.38),g.translate(.05,.02,0);return g;})(),new T.MeshLambertMaterial({vertexColors:true}),7);m.frustumCulled=false;m.castShadow=true;scene.add(m);return m;});
 for(let i=0;i<14;i++)strays.push({x:1e5,z:0,x0:0,x1:0,h:rnd()*6.3,kind:i%2,n:i>>1});
 for(let i=0;i<N;i++){const w={x:0,z:0,x0:0,x1:0,d:rnd()<.5?1:-1,v:rnd()<.25?0:.8+rnd()*.7,p:rnd()*9,step:rnd()*6,off:0,run:0,in:1,cross:null,blk:null,yaw:rnd()*6.3,tall:.93+rnd()*.13};w.look=w.yaw;for(let n=0;n<9&&!w.x1;n++)land(w,STORE.x,STORE.z,0);walkers.push(w);}
 let heat=0,crossing=[],beep=0,hold=null,shut=null,bar=null;const ahead=(e,w)=>e>0&&e<15?Math.min(w,e*.9):w,bump=(c,b,ev,rel,n)=>{const k=ev.length;hit(b,n,ev,rel);if(ev.length>k){c.rock=1;c.halt=1.5;ev.at(-1).car=c.type;ev.at(-1).ref=c;knock(c,b,ev.at(-1).speed||0);ev.at(-1).at={x:c.x,z:c.z};ev.push({type:'honk',car:c.type,x:c.x,z:c.z});}},knock=(c,b,sp)=>{const roll=c.type==='moto'&&sp>4||c.type==='tuk'&&sp>10;if(roll&&!c.fall){c.fall=c.type==='moto'?6:8;c.halt=Math.max(c.halt,c.fall+1.2);c.side=(c.col===undefined?Math.sign(c.z-b.z)*c.dir:-c.dir*Math.sign(c.x-b.x))||1;}else if(!roll&&c.type!=='moto'&&c.type!=='tuk'&&c.type!=='karo'){c.dent=Math.min(1,(c.dent||0)+sp/22);c.g.scale.x=1-.09*c.dent;c.g.scale.y=1-.03*c.dent;}},
  mend=c=>{c.fall=c.tip=c.dent=0;c.g.scale.set(1,1,1);},
  rock=(c,dt,t)=>{c.halt=Math.max(0,(c.halt||0)-dt);c.rock=Math.max(0,(c.rock||0)-dt*1.6);if(c.fall>0){if(c.halt<100)c.fall=Math.max(0,c.fall-dt);c.tip=Math.min(1,(c.tip||0)+dt*3.4);}else if(c.tip)c.tip=Math.max(0,c.tip-dt*1.1);const k=c.tip?c.tip*c.tip*(3-2*c.tip):0,a=k*(c.type==='moto'?1.42:1.5)*(c.side||1);c.g.rotation.z=Math.sin(t*24)*c.rock*.05;c.g.rotation.x=a+Math.sin(t*19)*c.rock*.06;if(k)c.g.position.y+=Math.sin(Math.abs(a))*c.w*.42;};// shut = x of a street closed for a race
 const seat=(c,out)=>{const m=c.g.children[0],k='0'+c.type+c.g.userData.c;if(out){c.full||=m.geometry;m.geometry=(made[k]||=model(c.type,c.g.userData.c,true))[0];}else if(c.full)m.geometry=c.full;};
 return {seat,bride,cars,ups,strays,walkers,get stuck(){return !!hold;},
  // Packs a stretch of street ahead with cars, out of the rider's sight. Returns false where it cannot.
  jam(p,b){const j=ZS.findIndex(r=>Math.abs(r.z-p.z)<1);if(j<0||Math.abs(p.dx)<.5||Math.abs(p.x-b.x)<130)return false;const row=streets[j].filter(c=>!c.job&&Math.abs(c.x-b.x)>115&&Math.abs(c.x-p.x)<WIN);if(row.length<5)return false;
   const by=new Map();for(const c of row){const a=by.get(c.z0)||[];by.set(c.z0,a);a.push(c);}for(const a of by.values()){let x=p.x-a.reduce((s,c)=>s+c.l+1.7,0)/2;for(const c of a){x+=c.l/2;c.x=x;c.v=0;x+=c.l/2+1.7;}}hold={j,x:p.x,half:75};return true;},
  // Closes one lane around a scene (box in metres) and moves whoever is already inside back behind it. Null opens it again.
  block(q){bar=null;if(!q)return true;if(cars.some(c=>c.job&&c.z0>q.z0&&c.z0<q.z1))return false;bar=q;const n={};for(const c of cars)if(c.z0>q.z0&&c.z0<q.z1&&c.x+c.l/2>q.x0-2&&c.x-c.l/2<q.x1+2){const i=n[c.z0]=(n[c.z0]||0)+1;c.x=c.dir>0?q.x0-i*8:q.x1+i*8;c.v=0;}for(const c of ups)if(c.x>q.x0&&c.x<q.x1&&c.z+c.l/2>q.z0-2&&c.z-c.l/2<q.z1+2){const i=n[c.x]=(n[c.x]||0)+1;c.z=c.dir>0?q.z0-i*8:q.z1+i*8;c.v=0;}return true;},
  free(){hold=null;},
  // A crash: everyone close by runs off for a few seconds, the way people do.
  scare(x,z,r=24){for(const w of walkers)if(!w.cross&&Math.hypot(w.x-x,w.z-z)<r){w.d=Math.sign(w.x-x)||1;w.run=2.2+rnd()*1.5;}},close(x=null){shut=x;},
  get heat(){return heat;},
  // Advances everything; returns events for the rider (crash / near miss). Drivers brake for the bike and each other.
  update(dt,b,t,speed=1){const ev=[];
   for(const c of cars){if(c.lead){const x=c.lead.x-c.lead.dir*c.gap;if(Math.abs(c.x-x)>25&&(!c.g.visible||Math.hypot(c.x-b.x,c.z-b.z)>140)){c.x=x;c.z0=c.z=c.lead.z0;c.dir=c.lead.dir;c.v=c.lead.v;}}if(!c.job&&Math.abs(c.mid-b.z)>340){c.g.visible=false;continue;}let want=c.want*speed;if(hold&&c.street===hold.j&&Math.abs(c.x-hold.x)<hold.half)want=.5+Math.max(0,Math.sin(t*.6+c.t))*1.1;if(shut!==null){const e=(shut-c.x)*c.dir-c.l/2-8;if(Math.abs(c.x-shut)<c.l/2+7.5)c.x=shut-c.dir*(c.l/2+9);else if(e>0&&e<14)want=Math.min(want,e*.9);}if(bar&&c.z0>bar.z0&&c.z0<bar.z1)want=ahead((c.dir>0?bar.x0-c.x:c.x-bar.x1)-c.l/2,want);if(c.halt)want=0;const f=c.dir*(b.x-c.x);if(f>0&&f<16&&Math.abs(b.z-c.z)<1.7)want=Math.min(want,Math.max(0,(f-c.l/2-2.4)*1.3));
    for(const q of streets[c.street])if(q!==c&&q.z0===c.z0){const d=(q.x-c.x)*c.dir;if(d<=0)continue;const near=(c.l+q.l)/2+1.2;if(d<near+(c.hot?5:9))want=Math.min(want,Math.max(0,q.v*(d-near)/(c.hot?4:7)));}
    // Junctions: wait for a car that is already crossing in front.
    {const i=Math.round((c.x-XS[0])/(XS[1]-XS[0])),xs=XS[i];if(xs!==undefined){const d=(xs-c.x)*c.dir-c.l/2;if(d>1&&d<14&&lanes[i].some(a=>a.some(q=>q.g.visible&&Math.abs(q.z-c.z)<q.l/2+c.w/2+.8)))want=Math.min(want,Math.max(0,(d-2.5)*1.3));}}
    // Held up behind something slow (a tuk-tuk, a cart, the bike) on a wide street: check the other lane and pull out.
    c.cool=Math.max(0,c.cool-dt);c.wait=!c.job&&!c.halt&&c.v<c.want*.5&&want<c.want*.6?c.wait+dt:0;
    if(c.alt!==null&&c.wait>(c.hot?.7:1.6)&&!c.cool&&!(hold&&c.street===hold.j)&&!(bar&&c.alt>bar.z0&&c.alt<bar.z1)&&!(Math.abs(b.z-c.alt)<2.6&&(b.x-c.x)*c.dir>-c.l-6&&(b.x-c.x)*c.dir<22)&&!streets[c.street].some(q=>q!==c&&Math.abs(q.z0-c.alt)<.5&&Math.abs(q.x-c.x)<(c.l+q.l)/2+(((q.x-c.x)*c.dir>0)?14:6))){const o=c.z0;c.z0=c.alt;c.alt=o;c.cool=5;c.wait=0;}
    c.v+=Math.max(-18*dt,Math.min(5*dt,want-c.v));c.x+=c.dir*c.v*dt;
    // A customer's car stays in the centre and turns round at the ends; the rest wrap around the rider's window.
    if(c.job){if(c.x*c.dir>440){c.dir=-c.dir;c.z0=2*c.mid-c.z0;c.v*=.4;}}else if(c.x-b.x>WIN){c.x-=WIN*2;mend(c);}else if(b.x-c.x>WIN){c.x+=WIN*2;mend(c);}
    const yaw=(c.dir>0?0:Math.PI)-c.dir*Math.max(-.3,Math.min(.3,(c.z0-c.z)*.12));c.g.rotation.y+=(yaw-c.g.rotation.y)*Math.min(1,dt*3);c.z+=(c.z0+(c.type==='tuk'?Math.sin(t*.7+c.t)*.4:0)-c.z)*Math.min(1,dt*3);c.g.visible=openRow(c.street,c.x-c.l/2,c.x+c.l/2);if(!c.g.visible)continue;c.g.position.set(c.x,c.type==='tuk'?Math.abs(Math.sin(t*9+c.t))*.015:0,c.z);rock(c,dt,t);
    const n=push(b,c.x-c.l/2,c.x+c.l/2,c.z-c.w/2,c.z+c.w/2,.5);
    if(n){c.miss=3;bump(c,b,ev,n[0]*c.dir*c.v,n);}
    else{c.miss=Math.max(0,c.miss-dt);const gap=Math.abs(b.z-c.z)-c.w/2-.5;if(!c.miss&&Math.abs(b.x-c.x)<c.l/2&&gap<1&&b.v>11&&Math.abs(Math.cos(b.h)*b.v-c.dir*c.v)>7){c.miss=4;ev.push({type:'near',side:Math.sign(c.z-b.z)});}}}
   for(const c of ups){if(Math.abs(c.x-b.x)>250||shut!==null&&Math.abs(c.x-shut)<9){c.g.visible=false;continue;}let want=c.want*speed;if(bar&&c.x>bar.x0&&c.x<bar.x1)want=ahead((c.dir>0?bar.z0-c.z:c.z-bar.z1)-c.l/2,want);if(c.halt)want=0;const f=c.dir*(b.z-c.z);if(f>0&&f<16&&Math.abs(b.x-c.x)<1.7)want=Math.min(want,Math.max(0,(f-c.l/2-2.4)*1.3));
    for(const q of lanes[c.col][c.dir>0?1:0])if(q!==c){const d=(q.z-c.z)*c.dir,near=(c.l+q.l)/2+1.2;if(d>0&&d<near+9)want=Math.min(want,Math.max(0,q.v*(d-near)/7));}
    // Give way to cars on the street ahead.
    for(let j=0;j<ZS.length;j++){const r=ZS[j],gap=(r.z-c.z)*c.dir-r.w/2-c.l/2;if(gap>0&&gap<9&&streets[j].some(q=>q.g.visible&&Math.abs(q.x+q.dir*6-c.x)<11))want=Math.min(want,Math.max(0,(gap-1.5)*1.5));}
    for(const w of crossing)if(Math.abs(w.x-c.x)<2.6){const d=(w.z-c.z)*c.dir-c.l/2;if(d>0&&d<14)want=Math.min(want,Math.max(0,(d-2.2)*1.2));}
    c.v+=Math.max(-18*dt,Math.min(5*dt,want-c.v));c.z+=c.dir*c.v*dt;if(c.z-b.z>SIDE){c.z-=SIDE*2;mend(c);}else if(b.z-c.z>SIDE){c.z+=SIDE*2;mend(c);}
    c.g.visible=open(c.col,c.z-c.l/2,c.z+c.l/2);if(!c.g.visible)continue;c.g.position.set(c.x,0,c.z);rock(c,dt,t);const n=push(b,c.x-c.w/2,c.x+c.w/2,c.z-c.l/2,c.z+c.l/2,.5);
    if(n){c.miss=3;bump(c,b,ev,n[1]*c.dir*c.v,n);}else{c.miss=Math.max(0,c.miss-dt);const gap=Math.abs(b.x-c.x)-c.w/2-.5;if(!c.miss&&Math.abs(b.z-c.z)<c.l/2&&gap<1&&b.v>11&&Math.abs(Math.sin(b.h)*b.v-c.dir*c.v)>7){c.miss=4;ev.push({type:'near',side:Math.sign(c.x-b.x)});}}}
   // Impatient drivers: whoever is held up near the rider sounds the horn, more often in a jam.
   const near=[];for(const c of cars)if(c.g.visible&&c.type!=='karo'&&c.v<c.want*.45&&Math.abs(c.x-b.x)<75&&Math.abs(c.z-b.z)<40)near.push(c);for(const c of ups)if(c.g.visible&&c.v<c.want*.4&&Math.abs(c.z-b.z)<60&&Math.abs(c.x-b.x)<60)near.push(c);heat=hold&&Math.abs(b.z-ZS[hold.j].z)<20?Math.max(0,1-Math.max(0,Math.abs(b.x-hold.x)-60)/90):0;
   if((beep-=dt)<=0&&(near.length||rnd()<dt*.12)){const all=near.length?near:cars.filter(c=>c.g.visible&&Math.abs(c.x-b.x)<90);if(all.length){const c=all[Math.floor(rnd()*all.length)];beep=heat?.35+rnd()*1.1:2.2+rnd()*5;ev.push({type:'honk',car:c.type,x:c.x,z:c.z});}}
    return ev;},
  // People and resting dogs: once a frame, however many steps the ride took. n = how many people, r = how far they are drawn, ahead = skip whoever is behind the rider.
  crowd(dt,b,t,{people:n=N,crowd:r=125}={},ahead=false){const cx=Math.cos(b.h),cz=Math.sin(b.h),seen=[0,0];
   strays.forEach(s=>{if(Math.hypot(s.x-b.x,s.z-b.z)>240){land(s,b.x,b.z,45);}if(Math.hypot(s.x-b.x,s.z-b.z)>r)return;o.position.set(s.x,.16,s.z);o.rotation.set(0,s.h,0);o.updateMatrix();packs[s.kind].setMatrixAt(seen[s.kind]++,o.matrix);});packs.forEach((m,i)=>{m.count=seen[i];m.instanceMatrix.needsUpdate=true;});
   crossing=[];const fast=b.v>7;
   walkers.forEach((w,i)=>{if(i>=n)return;if(Math.hypot(w.x-b.x,w.z-b.z)>260)land(w,b.x,b.z,110);
    const rx=w.x-b.x,rz=w.z-b.z,fw=rx*cx+rz*cz,far=Math.hypot(rx,rz);
    // A bike coming straight at them: they jump to the wall and hurry off out of its way.
    if(fast&&!w.cross&&fw>0&&fw<4+b.v*.55&&Math.abs(rx*cz-rz*cx)<2.6){if(w.run<.5)w.d=Math.sign(rx)||w.d;w.run=Math.max(w.run,1.4);}
    w.run=Math.max(0,w.run-dt);const v=w.run?3.4:w.cross?Math.max(1.3,w.v):w.v;w.x+=w.d*v*dt;
    // At the end of the block some walk on across the side street; the cars there stop for them.
    if(w.cross){if((w.x-w.cross.x)*w.d>=0){const q=w.cross.b;w.blk=q;w.x0=q.x0+3;w.x1=q.x1-3;w.cross=null;}else crossing.push(w);}
    else if(w.x>w.x1||w.x<w.x0){const e=w.x>w.x1,q=w.blk&&!w.run&&w.v&&rnd()<.45?next.get(w.blk)?.[e?1:0]:null;if(q)w.cross={b:q,x:e?q.x0+3:q.x1-3};else{w.d=e?-1:1;w.run=0;}}
    const step=w.run?w.in*1.3:far<2.2?(Math.sign(rz)||1)*1.2:0;w.off+=(step-w.off)*Math.min(1,dt*7);w.step+=v*dt*4.6;
    // Standing about, they turn to watch the rider go by.
    const want=v?(w.d>0?0:Math.PI):far<14?Math.atan2(rz,-rx):w.look;w.yaw+=Math.atan2(Math.sin(want-w.yaw),Math.cos(want-w.yaw))*Math.min(1,dt*5);
    if(far<r&&!(ahead&&fw<-10))people.pose(i,{x:w.x,z:w.z+w.off,yaw:w.yaw,go:v?Math.min(1,.55+v*.35):0,step:w.step,p:w.p,tall:w.tall},t);});;if(Math.abs(b.x)<r+60&&Math.abs(b.z)<r+60)square.forEach((w,i)=>{const dx=w.tx-w.x,dz=w.tz-w.z,l=Math.hypot(dx,dz);let go=0;if(w.wait>0)w.wait-=dt;else if(l<.3){w.wait=1+rnd()*4;aim(w);}else{const s=Math.min(l,w.v*dt);w.x+=dx/l*s;w.z+=dz/l*s;go=w.v;w.yaw=Math.atan2(-dz,dx);}
    const rx=w.x-b.x,rz=w.z-b.z,far=Math.hypot(rx,rz);if(!go&&far<14)w.yaw=Math.atan2(rz,-rx);w.step+=go*dt*4.6;if(far<r)people.pose(N+i,{x:w.x,z:w.z,yaw:w.yaw,go:go?Math.min(1,.55+go*.35):0,step:w.step,p:w.p,tall:w.tall},t);});
   people.done();}};
}
