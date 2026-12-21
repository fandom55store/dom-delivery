// Things that happen in the street while riding: a burst water pipe, stray dogs, a power cut. Rules and looks together, one at a time.
import * as T from 'three';
import {Kit} from './mesh.js';
import {onRoad,onMedian,ZS,XS,CW} from './map.js';
import {CALLER,SMOKE} from './village.js';
import {ROWS,SHOUTS,deck} from './rows.js';
import {makeBubbles,makeScuffle} from './scuffle.js';
const DARK=24,COATS=[['#b98a5a','#e6cda6','#7a5436'],['#4b3a34','#b98a5a','#2d221f'],['#d8c3a5','#f3e8d6','#a58a68'],['#8a5a38','#e9d8c0','#59361f']];
// Baladi dog, facing +x: deep chest, tucked belly, pointed ears, curled tail. Torso, head (pivot at the neck), leg (pivot at the hip).
export function dogParts([c,l,d]){const b=new Kit(),h=new Kit(),f=new Kit();
 b.ball(c,.2,.6,0,.5,.42,.32).ball(c,-.1,.63,0,.62,.32,.27).ball(c,-.34,.62,0,.36,.36,.3).ball(l,.24,.5,0,.34,.26,.24).ball(l,-.05,.53,0,.4,.16,.18).ball(d,-.05,.765,0,.62,.08,.14).rod(c,[.32,.68,0],[.5,.86,0],.115,.085,true).ball(l,.43,.7,0,.16,.22,.17);
 for(const z of [-.1,.1])b.ball(c,-.36,.55,z,.28,.34,.14).ball(c,.24,.54,z,.2,.3,.12);
 h.ball(c,.07,.06,0,.29,.25,.25).ball(c,.17,.02,0,.2,.16,.17).rod(l,[.16,0,0],[.35,-.025,0],.066,.045,true).ball(d,.36,.005,0,.06,.05,.06).ball('#b8475a',.3,-.07,0,.13,.025,.05).ball(l,.22,-.065,0,.2,.05,.09);
 for(const z of [-1,1])h.ball('#17131b',.175,.085,z*.075,.04,.045,.03).ball('#fff',.19,.095,z*.08,.012,.012,.012).rod(c,[.03,.14,z*.075],[0,.31,z*.1],.062,.012).rod(d,[.045,.15,z*.077],[.02,.27,z*.097],.036,.008);
 f.rod(c,[0,0,0],[-.03,-.22,0],.062,.042,true).rod(c,[-.03,-.22,0],[.01,-.47,0],.038,.03,true).ball(l,.035,-.49,0,.13,.07,.09);
 const t=new Kit();let p=[0,0,0];for(let i=0;i<5;i++){const a=2.5-i*.62,q=[p[0]+Math.cos(a)*.1,p[1]+Math.sin(a)*.1,0];t.rod(i>3?l:c,p,q,.045-i*.005,.04-i*.005,true);p=q;}return {b,h,f,t};}
export function makeStreet(scene,{plain},traffic){
 const pool=new T.Mesh(new T.CircleGeometry(1,40).rotateX(-Math.PI/2),new T.MeshPhongMaterial({color:0x5f86a8,transparent:true,opacity:.72,shininess:120,specular:0xffe0b8,depthWrite:false})),cone=new Kit();
 cone.cyl('#e0622c',0,.4,0,.26,.8,.15,12).cyl('#f6efe6',0,.45,0,.2,.18,.8,12).box('#2b2430',0,.04,0,.62,.08,.62);const cones=new T.InstancedMesh(cone.build(),plain,6),o=new T.Object3D();cones.frustumCulled=false;scene.add(pool,cones);
 const dogs=COATS.map((coat,i)=>{const g=new T.Group(),k=dogParts(coat),add=(kit,x,y,z,to=g)=>{const m=new T.Mesh(kit.build(),plain);m.position.set(x,y,z);m.castShadow=true;to.add(m);return m;};add(k.b,0,0,0);const head=add(k.h,.5,.88,0),tail=add(k.t,-.5,.68,0),leg=k.f.build(),legs=[[.24,.1],[.24,-.1],[-.36,.1],[-.36,-.1]].map(([x,z])=>{const m=new T.Mesh(leg,plain);m.position.set(x,.53,z);m.castShadow=true;g.add(m);return m;});g.scale.setScalar([1,1.08,.9,.98][i]);g.visible=false;scene.add(g);return {g,legs,head,tail,x:0,z:0,h:0,v:0,off:0};});
 pool.visible=cones.visible=false;let cur=null,wait=26,cry=0,puff=0;const CRIES=['طنطا طنطا طنطا!','واحد ويطلع! واحد بس!','فاضل كرسي ورا!','اركب يا هندسة!','الأجرة قبل ما نتحرك!'];const bubbles=makeBubbles(scene,5),row=makeScuffle(scene,plain,bubbles),cards=deck(),EVENTS=['pipe','dogs','jam','row','power','row'];
 const stop=()=>{if(cur?.kind==='jam')traffic.free();if(cur?.kind==='row'){row.clear();traffic.block(null);}cur=null;pool.visible=cones.visible=false;dogs.forEach(d=>d.g.visible=false);};
 // A spot on the route ahead, in the middle of a stretch of street.
 const ahead=(pts,min,max)=>{let acc=0;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],l=Math.hypot(b.x-a.x,b.z-a.z);if(l>44){const s=Math.max(min-acc,22);if(s<l-22&&acc+s<max)return {x:a.x+(b.x-a.x)*s/l,z:a.z+(b.z-a.z)*s/l,dx:(b.x-a.x)/l,dz:(b.z-a.z)/l};}acc+=l;if(acc>max)return null;}return null;};
 return {bubbles,get now(){return cur?.kind||null;},get tip(){return row.tip;},get help(){return row.help;},row,
  // A driver the rider has just hit has something to say.
  shout(x,z){bubbles.say(2,SHOUTS[Math.floor(Math.random()*SHOUTS.length)],2.2,true);bubbles.at(2,x,2.5,z);},stop(){stop();wait=20;},
  // Starts one by name (or a random one); needs the route. Returns the event for the shell or null.
  begin(b,pts,night,kind,weak){
   // Everything takes its turn; nothing that hurts the box while it is nearly broken.
   const name=ROWS[kind]?kind:null;if(name)kind='row';kind||=cards.draw('event',EVENTS,k=>(night||k!=='power')&&!(weak&&(k==='pipe'||k==='dogs')));if(!kind)return null;
   if(kind==='power')cur={kind,t:0};else if(kind==='jam'){const p=ahead(pts,150,460);if(!p||!traffic.jam(p,b))return null;cur={kind,t:0,x:p.x,z:p.z};}
   else if(kind==='row'){const p=ahead(pts,135,420);if(!p)return null;const r=Math.abs(p.dx)>.5?ZS.find(r=>Math.abs(r.z-p.z)<1):{w:CW};if(!r||r.w>24)return null;const off=-(r.w>=18?6.7:r.w/4),x=p.x-p.dz*off,z=p.z+p.dx*off;if(onMedian(x,z)||!onRoad(x,z)||!onRoad(x+p.dx*16,z+p.dz*16)||!onRoad(x-p.dx*16,z-p.dz*16))return null;
    const id=name||cards.draw('row',Object.keys(ROWS));if(!id||!traffic.block(row.set(ROWS[id],x,z,p.dx,p.dz))){row.clear();return null;}cur={kind,t:0,x,z,id};return {type:'row',text:ROWS[id].toast,quiet:true};}
   else{const p=ahead(pts,kind==='pipe'?75:38,170);if(!p)return null;
    if(kind==='pipe'){const side=Math.random()<.5?1:-1,x=p.x-p.dz*side*2.2,z=p.z+p.dx*side*2.2;if(onMedian(x,z)||!onRoad(x,z))return null;cur={kind,t:0,x,z,r:1,hit:0};for(let i=0;i<6;i++){const a=i*Math.PI/3+.3;o.position.set(x+Math.cos(a)*2,.02,z+Math.sin(a)*2);o.updateMatrix();cones.setMatrixAt(i,o.matrix);}cones.instanceMatrix.needsUpdate=true;}
    else{cur={kind,t:0,bark:0,bite:0,fear:0};dogs.forEach((d,i)=>Object.assign(d,{x:p.x-p.dz*(5+i)+p.dx*i*1.4,z:p.z+p.dx*(5+i)+p.dz*i*1.4,h:0,v:0,off:(i-1.5)*1}));}}
   return {type:kind};},
  horn(b){if(cur?.kind==='row'&&Math.hypot(cur.x-b.x,cur.z-b.z)<30)row.answer();if(cur?.kind==='dogs'&&dogs.some(d=>Math.hypot(d.x-b.x,d.z-b.z)<16)&&!cur.fear){cur.fear=.01;return true;}return false;},
  step(dt,b,pts,{night,busy,life,weak}){const ev=[];
   // The Kobri in Shubar: the roastery smokes and the caller never rests.
   const far=Math.hypot(CALLER.x-b.x,CALLER.z-b.z);if(far<130&&(puff-=dt)<0){puff=.3;life.spawn(SMOKE.x,SMOKE.y,SMOKE.z,.5,1.3,.2,2.4,.9,'#a89a96');}if(far<34&&(cry-=dt)<0){cry=4.5+Math.random()*3;bubbles.say(1,CRIES[Math.floor(Math.random()*CRIES.length)],2.6);bubbles.at(1,CALLER.x,2.3,CALLER.z);}
   if(!cur){if(!busy&&(wait-=dt)<=0){const e=this.begin(b,pts,night,null,weak);wait=e?45+Math.random()*35:4;if(e)ev.push(e);}return ev;}
   cur.t+=dt;
   if(cur.kind==='pipe'){cur.r=Math.min(6.4,cur.r+dt*1.2);const d=Math.hypot(cur.x-b.x,cur.z-b.z);if(d<150&&Math.random()<dt*55){const a=Math.random()*6.3,q=Math.random()*1.4;life.spawn(cur.x,.3,cur.z,Math.cos(a)*q,6.5+Math.random()*3,Math.sin(a)*q,1.3,.2,Math.random()<.5?'#bfe2f2':'#8fc3de',-11);}
    if(d<cur.r){const v=Math.abs(b.v);if(v>3&&Math.random()<dt*40)life.spawn(b.x,.2,b.z,(Math.random()-.5)*5,2+Math.random()*2,(Math.random()-.5)*5,.6,.16,'#bfe2f2',-9);if(v>12){b.h+=Math.sin(cur.t*9)*dt*1.5;if(!cur.hit){cur.hit=1;ev.push({type:'splash'});}}}
    if(cur.t>90||cur.t>12&&d>190)stop();}
   else if(cur.kind==='dogs'){const run=cur.t<9&&!cur.fear;let near=99;for(const d of dogs){const dx=b.x-d.x,dz=b.z-d.z,l=Math.hypot(dx,dz);near=Math.min(near,l);const want=run?l<2?Math.abs(b.v):12.5:7,h=run?Math.atan2(dz+Math.cos(b.h)*d.off,dx-Math.sin(b.h)*d.off):Math.atan2(-dz,-dx);d.v+=(want-d.v)*Math.min(1,dt*4);d.h+=Math.atan2(Math.sin(h-d.h),Math.cos(h-d.h))*Math.min(1,dt*8);const x=d.x+Math.cos(d.h)*d.v*dt,z=d.z+Math.sin(d.h)*d.v*dt;if(run||onRoad(x,z)){d.x=x;d.z=z;}}
    if(near<26&&(cur.bark-=dt)<=0){cur.bark=.22+Math.random()*.4;ev.push({type:'bark',d:near,x:dogs[0].x,z:dogs[0].z});cur.snap=cur.t;}if(run&&near<1.5&&cur.t>5&&!cur.bite){cur.bite=1;ev.push({type:'bite'});}if(cur.t>14||cur.fear&&(cur.fear+=dt)>4)stop();}
   else if(cur.kind==='row'){if(!row.step(dt,b,life,ev))stop();}
   else if(cur.kind==='jam'){if(cur.t>55||!traffic.stuck)stop();}
   else if(cur.t>DARK){stop();ev.push({type:'light'});}
   return ev;},
  // 0..1 darkness with a flicker at both ends.
  dark(){if(cur?.kind!=='power')return 0;const t=cur.t;return t<.7?Math.floor(t*12)%2:t>DARK-.5?Math.floor(t*14)%2:1;},
  pose(t,dt,eye){if(CALLER.f){CALLER.f.wave.rotation.z=2.5+Math.sin(t*6)*.35;CALLER.f.g.rotation.y=-Math.PI/2+Math.sin(t*.7)*.7;}row.pose(t,dt);bubbles.pose(dt,eye);pool.visible=cones.visible=cur?.kind==='pipe';if(pool.visible){pool.position.set(cur.x,.05,cur.z);pool.scale.setScalar(cur.r*(1+Math.sin(t*3)*.015));}
   dogs.forEach((d,i)=>{d.g.visible=cur?.kind==='dogs';if(!d.g.visible)return;const q=t*17+i*2;const run=Math.min(1,d.v/6);d.g.position.set(d.x,Math.abs(Math.sin(q))*.1*run,d.z);d.g.rotation.y=-d.h;d.g.rotation.z=Math.sin(q*1)*.07*run;d.tail.rotation.x=Math.sin(t*14+i)*.5;d.head.rotation.z=(i%2===Math.floor(t*3)%2&&cur.t-(cur.snap||-9)<.25?.35:0)+Math.sin(q+1)*.08*run;d.legs.forEach((m,k)=>m.rotation.z=Math.sin(q+(k<2?k*.5:Math.PI+k*.5))*.95*run);});}};}
