// The streets: blocks of flats over shops, landmarks, railway, canal and the fields around the city.
import * as T from 'three';
import {Kit,paint,seeded,sign} from './mesh.js';
import * as LM from './landmarks.js';
import {PLACES,andalus,buses,museum,bridges,fuel,corniche} from './places.js';
import {VILLAGE,gate,bridge,crown} from './village.js';
import {makeLife} from './life.js';
import {SQUARE_ROWS,BLOCKS,XS,ZS,COLS,CW,WALK,CLOCK,STORE,BUMPS,POSTS,RAIL,CANAL,SPANS,ROWS,RAILS,BANKS,GEISH,BAHR,NAHHAS,ANDALUS,BUSES,STATION,CROSSING,onRoad,open,openRow,blockAt,rowAt,PUMPS,BASES,SHUBAR,VCOLS,inShubar} from './map.js';
const TRACK=RAIL.track;
const WALLS=['#d9a98c','#c98e78','#e0bc9c','#b9826f','#cfa3a0','#a9788a','#d8c0ae','#b5695a','#c7a184','#9c7f9c'];
// How deep a shop goes into its building, and the height of its opening (the sign is above it).
export const DEEP=2.2,OPEN=2.7;
const SHOPS=[['حلويات المولد','#7a1f4d'],['حمص وحلاوة','#a5521f'],['كشري','#8f1f24'],['فول وطعمية','#2f6b3c'],['صيدلية','#1f6f5c'],['موبايلات','#23498f'],['قهوة','#5a3a26'],['مكتبة','#3d3a7a'],['حلاق','#8a2f5e'],['عصير قصب','#4f7a1f'],['مخبز','#a06a1f'],['ترزي','#574069'],['سوبر ماركت','#1f5f8f'],['خضار وفاكهة','#3f7d3c']];
const VWALLS=['#e8d3a8','#d8b98a','#c9dcd2','#b9cfe0','#e6c3b2','#efe4cc','#c7a27a','#d9cfa0'];
const NEW=['#e6dccb','#d9cfc6','#cbbfb8','#e2cdb4','#bfc4c9'],OLD=['#e8d6b8','#d9c3a0','#cdb9a6','#e3c8a8','#bfae9f'],BRICK=['#b8674c','#a85a44','#c27a58'];
const DISPLAY='"Rakkas","Readex Pro",Tahoma',SUN=new T.Vector3(-.62,.5,-.6).normalize();

function facadeMaps(style){
 const r=seeded(91+style*7),lit=Array.from({length:16},()=>r()<.36),old=style===1,brick=style===2;
 const pane=(g,x,y,w,h)=>{g.beginPath();if(old){g.moveTo(x,y+h);g.lineTo(x,y+w/2);g.arc(x+w/2,y+w/2,w/2,Math.PI,0);g.lineTo(x+w,y+h);}else g.rect(x,y,w,h);g.fill();};
 const cells=(g,glow)=>{for(let i=0;i<16;i++){g.save();g.translate(i%4*128,(i>>2)*128);
  if(glow){g.fillStyle='#000';g.fillRect(0,0,128,128);if(lit[i]){g.fillStyle=i%2?'#c9803c':'#d89a52';old?pane(g,42,24,44,80):(pane(g,38,30,24,66),pane(g,66,30,24,66));}}
  else if(old){g.fillStyle='rgba(70,35,50,.2)';g.fillRect(0,118,128,10);g.fillStyle='rgba(255,246,230,.55)';g.fillRect(0,112,128,6);g.fillStyle='rgba(90,50,50,.16)';g.fillRect(0,0,6,128);g.fillRect(122,0,6,128);g.fillStyle='rgba(255,246,230,.75)';pane(g,32,12,64,98);g.fillStyle='#4b3a4c';pane(g,39,20,50,86);g.fillStyle=lit[i]?'#ffd08a':'#675a7c';pane(g,42,24,44,80);g.fillStyle='#4b3a4c';g.fillRect(62,20,4,86);g.fillRect(40,62,48,4);
   if(i%2)for(const x of [22,92]){g.fillStyle='#5d7a6a';g.fillRect(x,30,14,74);g.fillStyle='rgba(20,30,30,.3)';for(let y=34;y<102;y+=6)g.fillRect(x+1,y,12,2);}}
  else{if(brick){g.fillStyle='rgba(90,25,20,.22)';for(let y=0;y<128;y+=8)for(let x=(y/8%2)*8;x<128;x+=16)g.fillRect(x,y,15,1.5),g.fillRect(x,y,1.5,8);g.fillStyle='#cdbcb0';g.fillRect(0,116,128,12);g.fillRect(0,0,7,128);}
   else{g.fillStyle='rgba(70,35,50,.13)';g.fillRect(0,122,128,6);}
   g.fillStyle=brick?'rgba(225,210,198,.8)':'rgba(255,240,225,.35)';g.fillRect(28,20,72,86);g.fillStyle='#4b3a4c';g.fillRect(34,26,60,74);g.fillStyle=lit[i]?'#ffd08a':'#6d5d7e';g.fillRect(38,30,24,66);g.fillRect(66,30,24,66);
   if(i%3===0){g.fillStyle='#7d5a4d';g.fillRect(14,24,20,78);g.fillRect(94,24,20,78);g.fillStyle='rgba(40,20,30,.35)';for(let y=28;y<100;y+=7){g.fillRect(15,y,18,2);g.fillRect(95,y,18,2);}}
   if(i%5===1){g.fillStyle='#e6dfe0';g.fillRect(88,96,34,20);g.fillStyle='#8f8794';g.beginPath();g.arc(100,106,7,0,7);g.fill();}
   if(i%7===2||brick&&i%5===3)['#d46a6a','#e9d9c3','#6f86c4','#c58bd6'].forEach((c,k)=>{g.fillStyle=c;g.fillRect(20+k*23,100,17,20);});}
  g.restore();}};
 return [paint(512,512,g=>{g.fillStyle='#fff';g.fillRect(0,0,512,512);cells(g,false);},{repeat:true}),paint(512,512,g=>cells(g,true),{repeat:true})];}

function shopMaps(){
 const draw=glow=>(g,w,h)=>SHOPS.forEach(([t,c],i)=>{const x=i*256;g.fillStyle=glow?'#000':'#5c4650';g.fillRect(x,0,256,h);g.fillStyle=glow?'#1b0f14':c;g.fillRect(x+6,8,244,72);
  g.fillStyle=glow?'#ffcf8f':'#ffe9c4';g.font='52px '+DISPLAY;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x+128,46,226);
  const l=g.createLinearGradient(0,92,0,h);l.addColorStop(0,glow?'#a8692f':'#ffd796');l.addColorStop(1,glow?'#3f2418':'#a56a4e');g.fillStyle=l;g.fillRect(x+14,92,150,150);
  if(!glow){g.fillStyle='#3b2a35';g.fillRect(x+174,92,66,164);g.fillStyle=c;for(let k=0;k<12;k++)g.fillRect(x+22+k%6*23,150+(k>5?46:0),17,30+k%3*5);g.strokeStyle='#3b2a35';g.lineWidth=5;g.strokeRect(x+14,92,150,150);}});
 return [paint(SHOPS.length*256,256,draw(false)),paint(SHOPS.length*256,256,draw(true))];}

export function makeCity(scene){
 const rnd=seeded(4211),R=(a,b)=>a+rnd()*(b-a),pick=a=>a[Math.floor(rnd()*a.length)],lam=o=>new T.MeshLambertMaterial({vertexColors:true,...o});
 const [sm,se]=shopMaps(),fronts=[0,1,2].map(i=>{const [map,emissiveMap]=facadeMaps(i);return lam({map,emissive:0xffffff,emissiveMap});}),shops=lam({map:sm,emissive:0xffffff,emissiveMap:se}),plain=lam(),glow=new T.MeshBasicMaterial({vertexColors:true});
 const put=(kit,mat,cast=false,order=0,all=false,step)=>{if(kit.empty)return null;let m;const made=[];for(const g of kit.slices(step)){m=new T.Mesh(g,mat);made.push(m);m.castShadow=cast;m.receiveShadow=true;m.matrixAutoUpdate=false;m.renderOrder=order;scene.add(m);}return all?made:m;};
 const lights=new Kit(),slots=[];
 ground(put,lam,plain);

 // A row of flats: shops at street level, balconies, and roof life.
 const homes=({A:kA,S:kS,P:kP,D:kD},x0,x1,z0,z1,lo,hi,faces,style)=>{
  for(let x=x0;x1-x>7;){
   let w=Math.min(x1-x,R(13,24));if(x1-x-w<9)w=x1-x;
   const n=Math.round(R(lo,hi)),g0=4,H=g0+n*3.2,st=style==='brick'?(rnd()<.72?2:0):style==='tower'?0:style==='village'?(rnd()<.35?2:0):style==='mid'?(rnd()<.2?1:rnd()<.3?2:0):hi<5?(rnd()<.6?2:0):rnd()<.34?1:rnd()<.4?2:0,c=pick(st===1?OLD:st===2?BRICK:style==='tower'?NEW:style==='village'?VWALLS:WALLS),a=x,b=x+w,u=Math.floor(rnd()*4)/4,v=Math.floor(rnd()*4)/4,dz=z1-z0,mx=(a+b)/2,mz=(z0+z1)/2;
   const wall=(p,q,nx,nz,len)=>kA[st].quad([p[0],g0,p[1]],[q[0],g0,q[1]],[q[0],H,q[1]],[p[0],H,p[1]],[nx,0,nz],[u,v,u+Math.max(1,Math.round(len/3.2))/4,v+n/4],c);
   wall([a,z1],[b,z1],0,1,w);wall([b,z0],[a,z0],0,-1,w);wall([b,z1],[b,z0],1,0,dz);wall([a,z0],[a,z1],-1,0,dz);
   const front=(p,q,nx,nz,len)=>{const k=Math.max(1,Math.round(len/6));
    for(let i=0;i<k;i++){const s=Math.floor(rnd()*SHOPS.length)/SHOPS.length,A=i/k,B=(i+1)/k,l=(t,d)=>p[d]+(q[d]-p[d])*t;
     // Most village houses have a door and a window on the street instead of a shop.
     if(style==='village'&&rnd()<.78){const m=(A+B)/2,X=l(m,0),Z=l(m,1),D=pick(['#3f6b8a','#5a3a26','#2f6b5a','#8a3f2f']),off=len/k*.27;kP.quad([l(A,0),0,l(A,1)],[l(B,0),0,l(B,1)],[l(B,0),g0,l(B,1)],[l(A,0),g0,l(A,1)],[nx,0,nz],null,c);const bit=(cc,t,y,w,h,o)=>kP.box(cc,X+(nx?0:t)+nx*o,y,Z+(nx?t:0)+nz*o,nx?.12:w,h,nx?w:.12);bit('#f3e4cc',-off,1.45,1.8,2.9,.02);bit(D,-off,1.35,1.4,2.6,.07);bit('#f3e4cc',off,2,1.7,1.6,.02);bit(D,off,2,1.35,1.3,.07);if(rnd()<.3)kD.box('#8a5a3a',X+nx*.9+(nx?0:off),.5,Z+nz*.9+(nx?off:0),nx?.6:2.2,.16,nx?2.2:.6);continue;}
     // A shop goes into the building: the sign stays on the front, under it an opening ${DEEP} m deep with the shop window drawn on its back wall, a ceiling, a tiled floor and a pier between shops.
     const u0=s+.001,u1=s+1/SHOPS.length-.001,P=(t,y,o)=>[l(t,0)-nx*o,y,l(t,1)-nz*o],seg=len/k,mid=P((A+B)/2,0,DEEP/2),bx=(sx,sy,sz,y,o,col)=>{const p=P((A+B)/2,y,o);kP.box(col,p[0],y,p[2],nx?sz:sx,sy,nx?sx:sz);};
     kS.quad(P(A,OPEN,0),P(B,OPEN,0),P(B,g0,0),P(A,g0,0),[nx,0,nz],[u0,.66,u1,1],'#fff');kS.quad(P(A,0,DEEP-.02),P(B,0,DEEP-.02),P(B,OPEN,DEEP-.02),P(A,OPEN,DEEP-.02),[nx,0,nz],[u0,0,u1,.66],'#fff');
     bx(seg,.12,DEEP-.08,OPEN+.06,DEEP/2+.04,'#e6dccf');bx(seg,.04,DEEP,.02,DEEP/2,pick(['#c9b8a4','#d8cfc2','#b8a898']));const pr=P(A,OPEN/2,DEEP/2);kP.box(c,pr[0],OPEN/2,pr[2],nx?DEEP:.4,OPEN,nx?.4:DEEP);if(i===k-1){const e=P(B,OPEN/2,DEEP/2);kP.box(c,e[0],OPEN/2,e[2],nx?DEEP:.4,OPEN,nx?.4:DEEP);}slots.push({x:l((A+B)/2,0)+(kS.ox||0),z:l((A+B)/2,1)+(kS.oz||0),nx,nz,w:len/k,s:Math.round(s*SHOPS.length)});
     if(rnd()<.5)kD.box(pick(['#9b3f6b','#6a3fa0','#c25a3f','#2f6f6a','#d9a441']),l((A+B)/2,0)+nx*.7,2.72,l((A+B)/2,1)+nz*.7,nx?1.5:len/k*.86,.08,nx?len/k*.86:1.5,nz*.3,0,-nx*.3);}};
   if(faces.s)front([a,z1],[b,z1],0,1,w);if(faces.n)front([b,z0],[a,z0],0,-1,w);if(faces.e&&b>x1-.1)front([b,z1],[b,z0],1,0,dz);if(faces.w&&a<x0+.1)front([a,z0],[a,z1],-1,0,dz);
   {// The ground floor stands back where shops open into it.
    const S=faces.s?DEEP:0,N=faces.n?DEEP:0,E=faces.e&&b>x1-.1?DEEP:0,W=faces.w&&a<x0+.1?DEEP:0;kP.box('#8f6d6d',(a+W+b-E)/2,g0/2,(z0+N+z1-S)/2,w-.2-W-E,g0-.02,dz-.2-N-S);
    for(const [X,Z,on] of [[a,z0,W||N],[b,z0,E||N],[a,z1,W||S],[b,z1,E||S]])if(on)kP.box(c,X+(X===a?DEEP/2:-DEEP/2),OPEN/2,Z+(Z===z0?DEEP/2:-DEEP/2),DEEP,OPEN,DEEP);}kP.flat(a,b,z0,z1,H,'#a88a86');
   kP.box(c,mx,H+.4,z1-.15,w,.8,.3).box(c,mx,H+.4,z0+.15,w,.8,.3).box(c,a+.15,H+.4,mz,.3,.8,dz).box(c,b-.15,H+.4,mz,.3,.8,dz);
   for(const s of [-1,1]){if(!(s>0?faces.s:faces.n))continue;const cols=Math.floor(w/3.2);
    for(let i=0;i<cols;i++)if((i+n)%3!==1)for(let f=0;f<n;f++)if(rnd()<.62){const px=a+(i+.5)*w/cols,py=g0+f*3.2,pz=(s>0?z1:z0)+s*.55;kD.box('#cbb0a6',px,py+.08,pz,2.5,.16,1.1).box(rnd()<.5?c:'#7d6472',px,py+.6,pz+s*.5,2.5,.9,.08);}}
   if(st===1){kP.box('#f1e3cb',mx,H+.1,mz,w+1.2,.5,dz+1.2).box('#f1e3cb',mx,g0+.05,mz,w+.7,.35,dz+.7);for(const X of [a+.9,b-.9])for(const Z of [z0+.9,z1-.9])kP.ball('#f1e3cb',X,H+1.5,Z,.9);
    for(const s of [-1,1])if(s>0?faces.s:faces.n)kP.box('#f1e3cb',mx,H+1.5,(s>0?z1:z0)+s*.1,5,1.6,.5).cyl('#f1e3cb',mx,H+2.2,(s>0?z1:z0)+s*.1,2.1,.5,1,16,Math.PI/2);}
   if(st===2)for(let i=0;i<6;i++){const X=a+1+i*(w-2)/5;for(const Z of [z0+.5,z1-.5])kD.box('#8d7f7c',X,H+1.1,Z,.35,1.6,.35).rod('#6b4a3f',[X,H+1.8,Z],[X,H+2.7,Z],.04);}
   if(rnd()<.35){const z=z0+dz*.5,x=R(a+3,b-3);for(const q of [-2.4,2.4])kD.rod('#6b4a3f',[x+q,H,z],[x+q,H+2.1,z],.05);kD.rod('#3a3344',[x-2.4,H+2,z],[x+2.4,H+2,z],.02);for(let i=0;i<6;i++)kD.box(['#d46a6a','#efe6d6','#6f86c4','#c58bd6','#e7b04b'][Math.floor(rnd()*5)],x-2+i*.8,H+1.45,z,.6,1,.04);}
   kP.box('#b08f88',R(a+3,b-3),H+1.4,mz,3.4,2.8,3.4).cyl(pick(['#5f7fb0','#d8d0d4']),R(a+2,b-2),H+1.1,z0+dz*.25,.8,2.1);
   for(let i=0;i<3;i++)kD.cyl('#e0d8dc',R(a+1,b-1),H+1.1,R(z0+1,z1-1),.6,.1,.5,10,1,R(-1,1),0);
   if(rnd()<(style==='village'?.3:.14)){const pz=z0+dz*.7;for(const [i,k] of [[-1,-1],[1,-1],[1,1],[-1,1]])kP.box('#6f4c3a',mx+i,H+3,pz+k,.16,6,.16);for(let y=0;y<3;y++)kP.box(['#c0703f','#e0b060','#7f4fa0'][y],mx,H+4+y*1.2,pz,2.6-y*.4,1,2.6-y*.4);}
   x+=w;}};

 // Small parts (balconies, awnings, washing) are only drawn near the bike.
 const small=[],far=[],kits=()=>({A:[new Kit(),new Kit(),new Kit()],S:new Kit(),P:new Kit(),D:new Kit()});
 const rowsOf=s=>s.z1-s.z0>50?[[s.z0,s.z0+26],[s.z1-26,s.z1]]:[[s.z0,s.z1]];
 const fill=(K,s,F,lo,hi,style,gap)=>{const rows=rowsOf(s);rows.forEach(([z0,z1],q)=>{const f=rows.length>1?{...F,n:F.n&&q===0,s:F.s&&q===1}:F,g=gap&&gap.q===q?gap:null;
   if(g){homes(K,s.x0,g.x-g.w,z0,z1,lo,hi,{...f,e:false},style);homes(K,g.x+g.w,s.x1,z0,z1,lo,hi,{...f,w:false},style);g.make(K.P,lights,scene,z0,z1);}else homes(K,s.x0,s.x1,z0,z1,lo,hi,f,style);});
  if(rows.length>1)for(const x of [s.x0,s.x1])K.P.box('#b48a7e',x,1.3,(s.z0+s.z1)/2,.3,2.6,s.z1-s.z0-52);};
 // Ordinary blocks outside the centre share a few ready-made models per district style: little memory, quick start.
 const models=new Map(),STYLE={'طه الحكيم':'mid','مجمع الكليات':'brick','مساكن سليمان':'brick','شمس الدين':'mid','سعيد':'mid','المحطة':'mid','كفر عصام':'brick','قحافة':'brick','سبرباي':'brick','الجامعة':'mid','النادي':'tower','حسن رضوان':'mid','سيجر':'brick','السلخانة':'brick','وسط البلد':'mid','العجيزي':'brick','الدفراوية':'mid','الجلاء':'tower','المملكة شوبر':'village'},FL={brick:[3,6],mid:[4,8],tower:[7,12],village:[1,3]};
 const model=(w,d,style,v)=>{const key=[w,d,style,v].join();if(!models.has(key)){const K=kits(),[lo,hi]=style!=='village'&&(d<60||w<100)?[2,4]:FL[style],x=w/2-WALK,z=d/2-WALK;const at=slots.length;fill(K,{x0:-x,x1:x,z0:-z,z1:z},{n:true,s:true,e:true,w:true},lo,hi,style);const mine=slots.splice(at);models.set(key,Object.assign([...K.A.map((k,i)=>[k,fronts[i]]),[K.S,shops],[K.P,plain],[K.D,plain,true]].filter(([k])=>!k.empty).map(([k,m,fine])=>[k.build(),m,fine]),{slots:mine}));}return models.get(key);};
 // Builds a model somewhere else than where it was drawn: shifts both kits and hangs its signs on a moved group.
 const moved=(k,x,z,make)=>{const g=new T.Group();g.position.set(x,0,z);scene.add(g);for(const q of [k,lights]){q.ox=x;q.oz=z;}make(g);for(const q of [k,lights])q.ox=q.oz=0;};
 for(const b of BLOCKS){
  const s=b.solid,cx=(s.x0+s.x1)/2,cz=(s.z0+s.z1)/2,centre=s.x0>-440&&s.x1<440&&s.z0>-150&&s.z1<290;
  if(b.kind==='homes'&&!centre){const mx=(b.x0+b.x1)/2,mz=(b.z0+b.z1)/2,w=b.x1-b.x0,d=b.z1-b.z0,common=d>90&&w>100;
   // The shop fronts of a shared block model, moved to where this copy stands (some are turned round).
   const md=model(w,d,STYLE[b.area],common?(b.i*5+b.j*3)%4:b.i%2),turn=!((b.i+b.j)%3);for(const q of md.slots)slots.push(turn?{...q,x:mx-q.x,z:mz-q.z,nx:-q.nx,nz:-q.nz}:{...q,x:mx+q.x,z:mz+q.z});
   for(const [g,mat,fine] of md){const m=new T.Mesh(g,mat);m.position.set(mx,0,mz);m.rotation.y=(b.i+b.j)%3?0:Math.PI;m.updateMatrix();m.matrixAutoUpdate=false;m.castShadow=m.receiveShadow=true;scene.add(m);(fine?small:far).push({m,x:mx,z:mz});}continue;}
  const K=kits(),kP=K.P,F={n:!b.up,s:!b.down,e:true,w:true},edge=b.up||b.down;
  if(b.kind==='corniche')corniche(kP,lights,scene,b);
  else if(b.kind==='fuel'){const v=inShubar(b.z0);fill(K,s,F,v?1:3,v?3:5,v?'village':'mid');fuel(kP,lights,scene,b);}
  else if(VILLAGE[b.kind])VILLAGE[b.kind](kP,lights,scene,s,b);
  else if(PLACES[b.kind])PLACES[b.kind](kP,lights,scene,s);
  else if(b.kind==='andalus')moved(kP,0,ANDALUS,g=>andalus(kP,lights,g,{...b,z0:b.z0-ANDALUS,z1:b.z1-ANDALUS}));
  else if(b.kind==='buses')moved(kP,0,BUSES.z,g=>buses(kP,lights,g,{...b,z0:b.z0-BUSES.z,z1:b.z1-BUSES.z}));
  else if(b.kind==='mosque'){LM.mosque(kP,lights,scene);for(const r of SQUARE_ROWS)homes(K,r.x0,r.x1,r.z0,r.z1,3,5,{n:true,s:true,e:true,w:true},'mid');}
  else if(b.kind==='station')moved(kP,STATION,0,g=>LM.station(kP,lights,g,s));
  else if(b.kind==='stadium')LM.stadium(kP,lights,scene,s);
  else if(b.kind==='park')LM.park(kP,lights,scene,b);
  else if(b.kind==='market'){const m=(s.z0+s.z1)/2;for(const [z0,z1,q] of [[s.z0,m,0],[m,s.z1,1]]){const f={n:!q,s:!!q,e:true,w:true};homes(K,s.x0,-6.2,z0,z1,4,6,f);homes(K,6.2,s.x1,z0,z1,4,6,f);}LM.market(kP,lights,scene);}
  else if(b.up&&Math.abs(Math.abs(cx-STATION)-120)<1){// open yard: the railway shows over a low wall
   kP.box('#b48a7e',cx,1.1,s.z1-.2,s.x1-s.x0,2.2,.4).box('#8a6763',cx,.25,cz-6,s.x1-s.x0,.5,10).box('#7a4f6b',cx,5.2,cz-6,s.x1-s.x0,.25,8);for(let x=s.x0+5;x<s.x1;x+=14)kP.box('#6f5a6b',x,2.6,cz-6,.3,5,.3);}
  else fill(K,s,F,inShubar(b.z0)?1:edge?2:4,inShubar(b.z0)?3:edge?4:8,inShubar(b.z0)?'village':undefined,b.kind==='store'?{q:0,x:(b.x0+b.x1)/2,w:11,make:(k,L,sc,a,c)=>{const x=(b.x0+b.x1)/2;LM.store(k,L,sc,a,c,x);if(inShubar(a)){crown(k,L,x,21,a+7,2.2);const g=sign('فرع المملكة شوبر',11,1.5,{bg:'#4d2685',fg:'#ffe2a0',edge:'#e2b44a',glow:1});g.position.set(x,6.9,a-.2);g.rotation.y=Math.PI;sc.add(g);}}}:b.kind==='theatre'?{q:1,x:0,w:21.5,make:(k,L,sc,a,c)=>LM.theatre(k,L,sc,0,a,c)}:b.kind==='museum'?{q:1,x:-240,w:15.5,make:(k,L,sc,a,c)=>museum(k,L,sc,-240,a,c)}:null);
  K.A.forEach((k,i)=>put(k,fronts[i],true));put(K.S,shops);put(kP,plain,true);const d=put(K.D,plain,true);if(d)small.push({m:d,x:cx,z:cz});}

 // Clock tower in El-Bahr street.
 const k=new Kit();LM.clock(k,lights);put(k,plain,true);

 // Lamps, light pools, trees.
 const lamps=POSTS.filter(p=>p.lamp),trees=POSTS.filter(p=>!p.lamp);
 const inst=(kit,mat,list,place,cast,whole)=>{const geo=kit.build?kit.build():kit;if(!whole&&list.length>24){const z=new Map(),all=[];for(const p of list){const k=Math.floor(p.x/240)*1000+Math.floor(p.z/240);z.has(k)?z.get(k).push(p):z.set(k,[p]);}for(const l of z.values())all.push([inst(geo,mat,l,place,cast,true),l]);return all;}const m=new T.InstancedMesh(geo,mat,list.length),o=new T.Object3D();list.forEach((p,i)=>{o.rotation.set(0,0,0);o.scale.setScalar(1);place(o,p,i);o.updateMatrix();m.setMatrixAt(i,o.matrix);});m.castShadow=!!cast;m.computeBoundingSphere();scene.add(m);return m;};
 const stand=(o,p)=>{o.position.set(p.x,.1,p.z);o.rotation.y=p.side>0?Math.PI:0;};
 inst(new Kit().cyl('#33283a',0,3.2,0,.09,6.4,.6,7).cyl('#33283a',0,.3,0,.2,.6,.7,7).rod('#33283a',[0,6.3,0],[0,6.7,1.7],.05),plain,lamps,stand);inst(new Kit().ball('#ffdf9e',0,6.62,1.75,.5,.2,.34),glow,lamps,stand);
 const halo=paint(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'#c98a4a');q.addColorStop(.5,'#4a2c20');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,128,128);}),pk=new Kit();
 for(const p of [...lamps.map(p=>({x:p.x,z:p.z-p.side*2.2,r:6.5})),...BASES.map(s=>({x:s.x,z:s.z+6,r:13})),{x:-480,z:-4435,r:20},{x:-600,z:-4494,r:14},{x:SHUBAR.gate.x,z:SHUBAR.gate.z,r:14},{x:0,z:-18,r:22},{x:0,z:-156,r:14},{x:STATION,z:276,r:16},{x:-420,z:-1320,r:16},{x:-300,z:-990,r:15},{x:60,z:-1100,r:14},{x:-120,z:-880,r:16},{x:120,z:-370,r:14},...PUMPS.map(p=>({x:p.x,z:p.z-1,r:15})),{x:-720,z:-480,r:14}])pk.flat(p.x-p.r,p.x+p.r,p.z-p.r,p.z+p.r,.2,'#fff');
 const pools=put(pk,new T.MeshBasicMaterial({map:halo,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,opacity:.7}),false,1);
 const palm=new Kit();for(let i=0;i<6;i++)palm.cyl(i%2?'#8d6650':'#7a5646',Math.sin(i*.3)*.18,.6+i*1.15,0,.2-i*.012,1.2,.85,7);
 for(let i=0;i<11;i++){const a=i*Math.PI*2/11,l=i%2?2.5:3,h=7.3,A=[.17,h,0],B=[.17+Math.cos(a)*l*.55,h+.65-(i%2)*.4,Math.sin(a)*l*.55],C=[.17+Math.cos(a)*l,h-.75-(i%2)*.5,Math.sin(a)*l];
  for(const [p,q,w] of [[A,B,.34],[B,C,.3]]){const nx=-Math.sin(a)*w,nz=Math.cos(a)*w;for(const s of [1,-1])palm.quad([p[0]-nx*s,p[1],p[2]-nz*s],[q[0]-nx*s,q[1],q[2]-nz*s],[q[0]+nx*s,q[1],q[2]+nz*s],[p[0]+nx*s,p[1],p[2]+nz*s],[0,1,0],null,i%2?'#4f7a4a':'#5f8f52');}}
 palm.ball('#b5713a',.3,7,.25,.5,.6,.5).ball('#b5713a',0,7,-.3,.5,.6,.5);
 // Trees and street stalls have a plain twin for the two lighter graphics settings.
 const lods=[],ficus=(lite=false)=>Object.assign(new Kit(),{lite}).cyl('#6b4a3f',0,1.3,0,.17,2.6,.8,7).ball('#4d7248',0,3.7,0,3.2,2.7,3.2).ball('#5c8552',.5,4.4,.3,2.2,1.9,2.2).ball('#436642',-.6,3.5,-.5,2,1.8,2);
 const scatter=(o,p,i)=>{o.position.set(p.x,.12,p.z);if(p.side===0&&p.palm)o.position.y=.3;o.rotation.y=i*2.4;o.scale.setScalar(.85+(i*37%10)/28);};
 inst(palm,plain,trees.filter(p=>p.palm),scatter,true);const simple=ficus(true).build();for(const [m] of inst(ficus(),plain,trees.filter(p=>!p.palm),scatter,true))lods.push([m,m.geometry,simple]);

 // Festive bulbs over El-Bahr street by the mosque square.
 const bulbs=[];for(let x=-48;x<=48;x+=12)for(let i=0;i<=22;i++){const t=i/22;bulbs.push({x,y:8.4-Math.sin(t*Math.PI)*1.9,z:-62+t*24,c:['#ffd27a','#ff8fb0','#b68af6','#8fe3c0'][bulbs.length%4]});}
 const bm=inst(new Kit().ball('#fff',0,0,0,.24),new T.MeshBasicMaterial(),bulbs,(o,p)=>o.position.set(p.x,p.y,p.z),false,true);bulbs.forEach((p,i)=>bm.setColorAt(i,new T.Color(p.c)));

 // Railway and canal with their fences, the level crossings, the bridges, barriers where a street ends, fields all round.
 const out=new Kit(),bar=i=>i%2?'#e8dccf':'#c43f4a',wall=(x0,z0,x1,z1,c,h)=>{const l=Math.max(x1-x0,z1-z0),ew=x1-x0>z1-z0;for(let q=0;q<l;q+=120){const w=Math.min(120,l-q);out.box(c,ew?x0+q+w/2:x0,h/2,ew?z0:z0+q+w/2,ew?w:.25,h,ew?.25:w);}for(let q=0;q<=l;q+=6)out.box('#8d7480',ew?x0+q:x0,h/2+.15,ew?z0:z0+q,.32,h+.3,.32);};
 for(const s of RAILS){wall(s.x0,RAIL.z0,s.x1,RAIL.z0,'#a8837c',1.5);wall(s.x0,RAIL.z1,s.x1,RAIL.z1,'#a8837c',1.5);}
 for(const s of BANKS)for(const [x,q] of [[CANAL.x0+.6,-.3],[CANAL.x1-.6,.3]]){wall(x,s.z0,x,s.z1,'#6f5a6b',1);for(let z=s.z0;z<s.z1;z+=120)out.box('#8f6d6d',x+q,-.6,z+Math.min(120,s.z1-z)/2,1.4,1.2,Math.min(120,s.z1-z));}
 // Striped barriers where a street stops at the railway or the canal.
 XS.forEach((c,i)=>{if(!RAIL.cols.includes(c))for(const z of [RAIL.z0-.7,RAIL.z1+.7])if(open(i,z,z))for(let q=0;q<5;q++)out.box(bar(q),c-4+q*2,.75,z,2,.5,.2);});
 ZS.forEach((r,j)=>{if(!CANAL.rows.includes(r.z))for(const x of [CANAL.x0-.8,CANAL.x1+.8])if(openRow(j,x,x))for(let q=0;q<r.w/2;q++)out.box(bar(q),x,.75,r.z-r.w/2+1+q*2,.2,.5,2);});
 // Fields: strips of crops in squares, small farmhouses, hay.
 for(let x=-1980;x<1980;x+=132)for(let z=-5460;z<2100;z+=210){if(x+132>CANAL.x0&&x<CANAL.x1){for(const [a,b] of [[x,CANAL.x0],[CANAL.x1,x+132]])if(b>a)out.flat(a,b,z,z+210,-.12,'#587a3d');continue;}const n=Math.abs(Math.round(x*7+z*3));for(let q=0;q<2;q++)out.flat(x+q*66,x+66+q*66,z,z+210,-.12,['#6f8f4a','#587a3d','#93a556','#7f8a4c'][(n+q*(1+n%3))%4]);}
 for(let i=0;i<420;i++){const x=R(-1500,1420),z=R(-3700,1600),w=R(8,14);if([[0,0],[-16,-14],[16,14],[-16,14],[16,-14]].some(([a,b])=>blockAt(x+a,z+b)||onRoad(x+a,z+b))||Math.abs(x-1200)<40||Math.abs(z-212)<34)continue;if(i%3)out.box(pick(BRICK),x,2.6,z,w,5.4,8).box('#8d7f7c',x,5.5,z,w+.4,.3,8.4);else out.ball('#c9a95a',x,.8,z,3.2,2.6,3.2).ball('#d8ba6c',x+3.4,.6,z+1,2.4,2,2.4).cyl('#6b4a3f',x-4,1.4,z,.2,2.8,.8,6).ball('#4d7248',x-4,4,z,4,3.6,4);}
 // Around Shubar: more of the same, low and scattered.
 for(let i=0;i<150;i++){const x=R(-1500,400),z=R(-4860,-3560);if([[0,0],[-16,-14],[16,14],[-16,14],[16,-14]].some(([a,b])=>blockAt(x+a,z+b)||onRoad(x+a,z+b))||Math.abs(x+420)<22)continue;if(i%4===0)out.box(pick(BRICK),x,2,z,R(8,12),4.2,8).box('#8d7f7c',x,4.3,z,12,.3,8.4);else if(i%4===1)out.ball('#c9a95a',x,.8,z,3.2,2.6,3.2).ball('#d8ba6c',x+3.4,.6,z+1,2.4,2,2.4);else out.cyl('#6b4a3f',x,1.4,z,.2,2.8,.8,6).ball('#4d7248',x,4,z,4,3.6,4);}
 gate(out,lights,scene,SHUBAR.gate.x,SHUBAR.gate.z);bridge(out,lights,scene,SHUBAR.gate.x,-4674,-4625);
 bridges(out,lights);
 // Level crossings: crossed boards, red lamps, keeper's hut; the arms are separate so they can move.
 const armKit=new Kit();for(let i=0;i<10;i++)armKit.box(bar(i),.6+i*1.1,0,0,1.1,.2,.12);armKit.box('#54465a',-.7,0,0,1.4,.5,.4);const armGeo=armKit.build(),arms=[];
 for(const c of RAIL.cols){out.flat(c-CW/2,c+CW/2,RAIL.z0,RAIL.z1,.07,'#6b5b66');for(const [z,n] of [[RAIL.z1+.4,1],[RAIL.z0-.4,-1]]){const x0=c-n*6.3;out.box('#d8cfc8',x0,.8,z,.6,1.6,.6);const m=new T.Mesh(armGeo,plain);m.position.set(x0,1.35,z);m.rotation.y=n>0?0:Math.PI;scene.add(m);arms.push({m,x:c});
   for(const s of [-1,1]){const x=c+s*6.9;out.cyl('#e8dccf',x,2.4,z,.09,4.8,1,8);for(const a of [-.6,.6])out.box('#f3e9df',x,4.5,z+n*.16,2.2,.34,.08,0,0,a).box('#c43f4a',x,4.5,z+n*.2,1,.34,.08,0,0,a);out.box('#2b2430',x,3.4,z+n*.12,1.5,.6,.14);for(const q of [-.42,.42])lights.ball('#ff4a40',x+q,3.4,z+n*.24,.42);}}
  out.box('#4f6a94',c-11.5,1.6,RAIL.z1-3,3.4,3.2,3).box('#a33445',c-11.5,3.3,RAIL.z1-3,4,.25,3.6);lights.box('#ffd08a',c-11.5,1.9,RAIL.z1-1.46,1.6,1.1,.06);}
 {const c=-540,z=RAIL.z1+.4,g=sign('مزلقان سيجر',6.4,1.5,{bg:'#a33445',fg:'#fff6e6',edge:'#fff6e6'});g.position.set(c,6.7,z);scene.add(g);out.box('#54465a',c-6.4,5.9,z-.3,.14,2.4,.14).box('#54465a',c+6.4,5.9,z-.3,.14,2.4,.14).box('#54465a',c,7.1,z-.3,12.9,.14,.14);}
 for(let x=-1800;x<1800;x+=120){if(x+120>CANAL.x0&&x<CANAL.x1)out.box('#7d6a6c',x+60,-.4,(RAIL.z0+RAIL.z1)/2,120,.86,RAIL.z1-RAIL.z0);else out.flat(x,x+120,RAIL.z0,RAIL.z1,.04,'#7d6a6c');for(const z of [.8,-.7,-6.2,-7.7])out.box('#b8aeb8',x+60,.12,TRACK+z,120,.16,.12);}for(let x=-1300;x<1300;x+=40)out.box('#54465a',x,4,TRACK-3.2,.25,8,.25).box('#54465a',x,7.6,TRACK-3.2,.15,.15,9);
 put(out,plain,true);const wk=new Kit();for(let z=-5460;z<2100;z+=210)wk.flat(CANAL.x0,CANAL.x1,z,z+210,-.5,'#8f5f86');const waterM=new T.MeshPhongMaterial({vertexColors:true,shininess:90,specular:0xffb27a});const waters=put(wk,waterM,false,0,true);
 const train=new T.Group(),tk=new Kit(),tw=new Kit();for(let i=0;i<7;i++){const x=-i*21;tk.box(i?'#e8ddd6':'#a33445',x,2.3,0,20,3,3).box(i?'#6a3fa0':'#2f2735',x,1.4,0,20.04,.7,3.04).box('#9a8f9c',x,3.95,0,19,.35,2.4).box('#2b2430',x,.5,0,18,.7,2.2);if(i)for(let j=0;j<8;j++)tw.box('#ffd08a',x-8+j*2.3,2.8,0,1.5,.9,3.08);}
 tw.ball('#fff3cf',10.1,2.2,0,.4,.6,1.6);train.add(new T.Mesh(tk.build(),plain),new T.Mesh(tw.build(),glow));train.position.set(-900,0,TRACK);scene.add(train);
 put(lights,glow);

 const life=makeLife(scene,{put,inst,plain,glow,lods});
 for(const [t,x,y,z,n,bg] of [['FANDOM',-112,33,-62,false,'#4d2685'],['دليفري DOM',338,31,-62,false,'#a33445'],['FANDOM',-340,32,-38,true,'#1f5c6a'],['حلاوة المولد',-112,32,-38,true,'#a5521f']]){const g=sign(t,13,4,{bg,fg:'#fff0d0',edge:'#ffd27a',size:.66,glow:1});g.position.set(x,y,z);if(n)g.rotation.y=Math.PI;scene.add(g);const p=new Kit();for(const q of [-5,0,5])p.rod('#3a3344',[x+q,y-9,z+(n?.4:-.4)],[x+q,y+2,z+(n?.4:-.4)],.14);p.box('#3a3344',x,y,z+(n?.2:-.2),13.4,4.4,.2);put(p,plain);}
 // Street names on every other corner: one atlas, one material. A plate lies along the street it names.
 const vill=Object.keys(VCOLS),names=[...ZS.map(r=>r.name),...COLS,...Object.values(VCOLS)],NR=Math.ceil(names.length/2),atlas=paint(1024,NR*72,g=>names.forEach((n,i)=>{const x=i%2*512,y=(i>>1)*72;g.fillStyle='#fff';g.fillRect(x,y,512,72);g.fillStyle=i<ZS.length?'#1d4f91':'#2f6b3c';g.fillRect(x+4,y+4,504,64);g.fillStyle='#fff';g.font='44px '+DISPLAY;g.textAlign='center';g.textBaseline='middle';g.fillText(n,x+256,y+39,470);})),plates=new Kit(),poles=new Kit();
 const uv=i=>{const u=i%2/2,v=1-(i>>1)/NR;return [u+.002,v-1/NR+.001,u+.498,v-.001];};
 ZS.forEach((r,j)=>XS.forEach((c,i)=>{const x=c+CW/2+1.2,z=r.z+(j===NAHHAS?-1:1)*(r.w/2+1.2);if((i+j)%2||!openRow(j,c,c)||!open(i,r.z,r.z)||!blockAt(x,z))return;const a=uv(j),b=uv(ZS.length+(inShubar(z)?COLS.length+vill.indexOf(''+i):i)),w=1.9;poles.cyl('#54465a',x,1.75,z,.06,3.5,1,6);
  for(const s of [1,-1]){plates.quad([x-s*w,3.3,z+s*.05],[x+s*w,3.3,z+s*.05],[x+s*w,3.85,z+s*.05],[x-s*w,3.85,z+s*.05],[0,0,s],a,'#fff');plates.quad([x+s*.05,2.65,z+s*w],[x+s*.05,2.65,z-s*w],[x+s*.05,3.2,z-s*w],[x+s*.05,3.2,z+s*w],[s,0,0],b,'#fff');}}));
 put(plates,lam({map:atlas,emissive:0xffffff,emissiveMap:atlas,emissiveIntensity:.35}));put(poles,plain);

 const u=Object.fromEntries(['h0','h1','h2','c0','c1','sc'].map(k=>[k,{value:new T.Vector3()}]));u.s={value:new T.Vector3(-.72,.12,-.6).normalize()};u.star={value:0};u.cut={value:.9958};
 const sky=new T.Mesh(new T.SphereGeometry(470,24,14),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:u,
  vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 d;uniform vec3 s,h0,h1,h2,c0,c1,sc;uniform float star,cut;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),a=max(dot(v,s),0.);vec2 q=v.xz/(y+.14);
vec3 c=mix(h0,h1,smoothstep(0.,.26,y));c=mix(c,h2,smoothstep(.18,.8,y));c+=sc*pow(a,9.)*.4;
vec2 g=floor(q*46.);c+=star*step(.986,h(g))*smoothstep(.08,.35,y)*(.4+.6*h(g+7.))*smoothstep(.45,.1,length(fract(q*46.)-.5));
c=mix(c,min(vec3(1.),sc*1.2+.45),smoothstep(cut,cut+.0012,a));
float f=n(q*1.3)*.6+n(q*3.1)*.4;c=mix(c,mix(c0,c1,smoothstep(0.,.5,y)),smoothstep(.52,.8,f)*.5*smoothstep(.02,.15,y));
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));sky.renderOrder=-1;scene.add(sky);
 const lit=[...fronts,shops];
 const A={},mix=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*t):a+(b-a)*t,col=new T.Color(),col2=new T.Color();let seen=0;
 return {shopSlots:slots,shopNames:SHOPS.map(q=>q[0]),sun:SUN.clone(),life,train,trainX:null,arms,dark:0,mats:{plain,glow},
  // The light of the hour: morning, afternoon, sunset, night. refs = the scene's lights and fog.
  sky(h,{hemi,sunLight,fog}){let i=DAYLIGHT.findIndex(([q])=>q>h);if(i<1)i=i<0?DAYLIGHT.length-1:1;const [h0,a]=DAYLIGHT[i-1],[h1,b]=DAYLIGHT[i],t=Math.max(0,Math.min(1,(h-h0)/(h1-h0)));
   for(const k in a)A[k]=typeof a[k]==='string'?a[k]:mix(a[k],b[k],t);for(const k of ['h0','h1','h2','c0','c1','sc'])u[k].value.fromArray(A[k]);u.s.value.fromArray(A.disc).normalize();u.star.value=A.star;u.cut.value=A.cut;this.sun.fromArray(A.dir).normalize();
   sunLight.color.set(a.sun).lerp(col2.set(b.sun),t);sunLight.intensity=A.power;hemi.color.set(a.up).lerp(col.set(b.up),t);hemi.groundColor.set(a.down).lerp(col.set(b.down),t);hemi.intensity=A.fill;fog.color.setRGB(...A.fog);for(const m of lit)m.emissiveIntensity=A.glow*(1-this.dark);glow.color.setScalar(Math.min(1,.6+A.glow*.4)*(1-.8*this.dark));pools.material.opacity=A.pool*(1-this.dark);life.halo.uniforms.power.value=A.halo*(1-.95*this.dark);waterM.color.setRGB(...A.water);},
  detail(full){for(const [m,a,b] of lods)m.geometry=full?a:b;},
  // Crossing arms are down while the train is close.
  shut(x){const d=this.train.position.x-x;return d>-75&&d<155;},
  update(t,dt,p,near,view=490){sky.position.set(p.x,0,p.z);sky.scale.setScalar(view/490);if(this.trainX!==null)train.position.x=this.trainX;else{train.position.x+=23*dt;if(train.position.x>1650)train.position.x=-1500;}for(const a of arms){const want=this.shut(a.x)?0:1.25;a.m.rotation.z+=(want-a.m.rotation.z)*Math.min(1,dt*3);}for(const w of waters){w.position.y=Math.sin(t*.8)*.03;w.updateMatrix();}
   if((seen-=dt)<=0){seen=.3;for(const q of small)q.m.visible=Math.hypot(q.x-p.x,q.z-p.z)<near;for(const q of far)q.m.visible=Math.abs(q.x-p.x)<view+90&&Math.abs(q.z-p.z)<view+90;}}};
}
const SUNSET={h0:[.86,.36,.21],h1:[.36,.11,.25],h2:[.055,.03,.14],c0:[1,.42,.24],c1:[.33,.14,.3],sc:[1,.4,.12],disc:[-.72,.12,-.6],cut:.9958,star:0,dir:[-.62,.5,-.6],sun:'#ffb27a',power:2.7,up:'#c9b4ff',down:'#8a5a52',fill:1.55,fog:[.55,.23,.21],glow:1,pool:.7,halo:1,water:[1,1,1]};
const NIGHT={h0:[.12,.05,.17],h1:[.035,.025,.11],h2:[.006,.008,.04],c0:[.2,.1,.24],c1:[.05,.04,.12],sc:[.42,.5,.8],disc:[-.6,.42,-.5],cut:.9982,star:1.1,dir:[-.5,.75,-.45],sun:'#9fb2ff',power:1.15,up:'#8f86e8',down:'#5a3a52',fill:1.35,fog:[.075,.04,.12],glow:1.5,pool:1,halo:1.7,water:[.4,.4,.7]};
const MORNING={h0:[.95,.66,.42],h1:[.42,.6,.72],h2:[.11,.28,.56],c0:[1,.86,.72],c1:[.86,.88,.94],sc:[1,.75,.42],disc:[.7,.3,-.5],cut:.9965,star:0,dir:[.55,.62,-.5],sun:'#ffe2b8',power:3.1,up:'#dbe6ff',down:'#a08468',fill:1.75,fog:[.72,.58,.47],glow:.22,pool:.08,halo:.18,water:[1.1,1.5,1.5]};
const DUSK={...SUNSET,h0:[.42,.17,.24],h1:[.15,.06,.2],h2:[.025,.018,.09],sc:[.5,.2,.2],disc:[-.74,-.2,-.6],star:.3,power:1.4,sun:'#d99fc0',fill:1.45,fog:[.25,.11,.17],glow:1.3,pool:.9,halo:1.4,water:[.7,.65,.85]};
const DAYLIGHT=[[10,MORNING],[14.5,{...MORNING,h0:[.8,.7,.58],h1:[.36,.6,.8],disc:[.1,.75,-.6],dir:[.1,.8,-.55],fog:[.66,.6,.55],power:3.3}],[17.2,SUNSET],[18.8,DUSK],[18.82,{...DUSK,disc:[-.7,-.2,-.5],sc:NIGHT.sc,cut:NIGHT.cut}],[20.5,NIGHT],[24,NIGHT]];

function ground(put,lam,plain){
 const speck=(a,b,n)=>paint(256,256,g=>{g.fillStyle=a;g.fillRect(0,0,256,256);const q=seeded(5);g.fillStyle=b;for(let i=0;i<n;i++){g.globalAlpha=.05+q()*.2;g.fillRect(q()*256,q()*256,1+q()*3,1+q()*3);}},{repeat:true});
 const tar=new Kit(),pave=(x0,x1,z0,z1,y)=>{for(let x=x0;x<x1;x+=240)for(let z=z0;z<z1;z+=240){const a=Math.min(x+240,x1),b=Math.min(z+240,z1);tar.flat(x,a,z,b,y,'#fff',[x/8,z/8,a/8,b/8]);}};ROWS.forEach((s,j)=>s.forEach(([a,b])=>pave(a,b,ZS[j].z-ZS[j].w/2,ZS[j].z+ZS[j].w/2,0)));SPANS.forEach((s,i)=>s.forEach(([a,b])=>pave(XS[i]-CW/2,XS[i]+CW/2,a,b,.004)));
 put(tar,lam({map:speck('#57495a','#2d2434',2600)}));
 const tiles=paint(128,128,g=>{g.fillStyle='#a98680';g.fillRect(0,0,128,128);for(let i=0;i<16;i++){g.fillStyle=['#c4a097','#b98f8c','#cfb0a2'][(i*7+(i>>2))%3];g.fillRect(i%4*32+1,(i>>2)*32+1,30,30);}},{repeat:true});
 const stripes=paint(64,8,g=>{g.fillStyle='#efe2d4';g.fillRect(0,0,64,8);g.fillStyle='#2f2735';g.fillRect(0,0,32,8);},{repeat:true}),slab=new Kit(),kerb=new Kit(),mark=new Kit(),bumps=new Kit(),y=.16,k=.35,W='#fff';
 for(const {x0,x1,z0,z1} of BLOCKS){const L=(x1-x0)/4,D=(z1-z0)/4;slab.flat(x0,x1,z0,z1,y,W,[x0/4,z0/4,x1/4,z1/4]);
  kerb.flat(x0,x1,z0,z0+k,y+.01,W,[0,0,L,1]).flat(x0,x1,z1-k,z1,y+.01,W,[0,0,L,1]);
  kerb.quad([x0,0,z1],[x1,0,z1],[x1,y,z1],[x0,y,z1],[0,0,1],[0,0,L,1],W).quad([x1,0,z0],[x0,0,z0],[x0,y,z0],[x1,y,z0],[0,0,-1],[0,0,L,1],W).quad([x1,0,z1],[x1,0,z0],[x1,y,z0],[x1,y,z1],[1,0,0],[0,0,D,1],W).quad([x0,0,z0],[x0,0,z1],[x0,y,z1],[x0,y,z0],[-1,0,0],[0,0,D,1],W);}
 put(slab,lam({map:tiles}));put(kerb,lam({map:stripes}));
 ZS.forEach((r,j)=>{for(let x=XS[0]-4;x<XS.at(-1);x+=9){if(XS.some(c=>Math.abs(c-x-2)<CW/2+6)||!openRow(j,x,x+4))continue;if(j!==BAHR)mark.flat(x,x+4,r.z-.09,r.z+.09,.02,'#e9dcd0');if(r.w>=18)for(const s of [-1,1]){const q=j===BAHR?6.5:r.w/4;mark.flat(x,x+3,r.z+s*q-.07,r.z+s*q+.07,.02,'#a898a0');}}
  for(const c of XS)for(const s of [-1,1])if(openRow(j,c,c+s*8)&&open(XS.indexOf(c),r.z,r.z)&&blockAt(c+s*(CW/2+3),r.z+r.w/2+2))for(let q=-r.w/2+1;q<r.w/2-1;q+=1.5)mark.flat(c+s*(CW/2+2.6)-1.3,c+s*(CW/2+2.6)+1.3,r.z+q,r.z+q+.75,.02,'#ded0c8');});
 XS.forEach((c,i)=>{for(const [a,b] of SPANS[i])for(let z=a+6;z<b-6;z+=9)if(!ZS.some((r,j)=>Math.abs(r.z-z-2)<r.w/2+6&&openRow(j,c,c)))mark.flat(c-.09,c+.09,z,z+4,.022,'#e9dcd0');});
 for(const u of BUMPS){bumps.box('#3a2f3e',u.x,.03,u.z,.9,.16,u.w-.6);for(let q=-u.w/2+.8;q<u.w/2-.6;q+=1.6)bumps.box('#f2b63d',u.x,.045,u.z+q,.94,.16,.7);}
 put(mark,plain);put(bumps,plain);}

