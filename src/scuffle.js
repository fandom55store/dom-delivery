// A scene in the left lane: two vehicles meet, the drivers get out and argue, people calm them down and somebody is always in a hurry.
import * as T from 'three';
import {paint} from './mesh.js';
import {model,TYPES} from './traffic.js';
import {figure} from './people.js';
import {push,hit} from './logic.js';
const FONT='"Readex Pro",Tahoma,Arial,sans-serif',ease=t=>t*t*(3-2*t),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
// Speech over somebody's head.
export function makeBubbles(scene,n=3){const list=Array.from({length:n},()=>{const map=paint(640,150,()=>{}),s=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthTest:false,depthWrite:false}));s.renderOrder=9;s.visible=false;s.center.set(.5,0);scene.add(s);return {map,s,t:0};});
 return {say(i,text,dur=2.4,loud=false){const b=list[i],g=b.map.image.getContext('2d');g.clearRect(0,0,640,150);let z=54;do g.font=`700 ${z}px ${FONT}`;while(g.measureText(text).width>580&&--z>24);const w=g.measureText(text).width+52,x=320-w/2;g.fillStyle=loud?'#ffcf7a':'#f7ecdc';g.beginPath();g.roundRect(x,12,w,98,26);g.fill();g.beginPath();g.moveTo(300,108);g.lineTo(340,108);g.lineTo(318,142);g.fill();g.fillStyle='#2a1d33';g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillText(text,320,63);b.map.needsUpdate=true;b.t=dur;b.s.visible=true;},
  at(i,x,y,z){list[i].s.position.set(x,y,z);},clear(){for(const b of list){b.t=0;b.s.visible=false;}},
  pose(dt,eye){for(const b of list){if(!b.s.visible)continue;b.t-=dt;if(b.t<=0){b.s.visible=false;continue;}const k=cl(b.s.position.distanceTo(eye)*.075,.75,2.6)*Math.min(1,b.t*6);b.s.scale.set(4.3*k,1*k,1);}}};}
export function makeScuffle(scene,plain,bubbles){
 const glow=new T.MeshBasicMaterial({vertexColors:true}),blink=new T.MeshBasicMaterial({color:0xffa52a}),lampG=new T.BoxGeometry(.1,.16,.24),made=new Map(),melonG=new T.SphereGeometry(.27,10,8),melonM=new T.MeshLambertMaterial({color:'#3f7d3c'});let cur=null;
 const car=(type,c)=>{const key=type+c;if(!made.has(key)){const [a,b]=model(type,c,true),g=new T.Group(),m=new T.Mesh(a,plain),L=TYPES[type],lamps=new T.Group();m.castShadow=true;for(const x of [-1,1])for(const z of [-1,1]){const q=new T.Mesh(lampG,blink);q.position.set(x*L.l/2,.75,z*(L.w/2-.14));lamps.add(q);}g.add(m,new T.Mesh(b,glow),lamps);made.set(key,{g,lamps,...L});}return made.get(key);};
 const man=(role,n,[fa,fb],[a,b],face)=>{const f=figure(false,n);f.g.rotation.order='YXZ';return {...f,role,fa,fb,a,b,A:fa,B:fb,face,p:n*1.7,walk:0};};
 const clear=()=>{if(!cur)return;scene.remove(cur.root);cur.root.clear();cur=null;bubbles.clear();};
 return {get on(){return !!cur;},get tip(){return cur?.near?cur.row.push?'اقف وزُقّ معاهم':cur.between?'بتحوّش بينهم... خليك في النص':cur.foot?'ادخل بينهم في النص':'اقف وهدّي بينهم أو انزل حوّش':'';},get help(){return cur?.near?cur.help/2.2:0;},get cur(){return cur;},clear,
  // x,z = middle of the left lane; dx,dz = the way the rider is going. Everything in the scene faces the other way.
  set(row,x,z,dx,dz){clear();const root=new T.Group();root.position.set(x,0,z);root.rotation.y=-Math.atan2(dz,dx);const cars=row.cars.map(c=>car(...c)),[A,B]=cars;cars.forEach(c=>{c.g.rotation.set(0,Math.PI,0);c.g.visible=true;root.add(c.g);});
   const a0=row.push?0:-A.l/2-.08,b0=B?B.l/2+.08:0,end=B?B.l+.2:A.l/2,men=row.push?[man('a',0,[-3,1.3],[-3.4,2.1],0),...[-.75,0,.75].map((q,i)=>man(['b','m','w'][i],i+1,[end-1-i,1.6],[end+.62,q],Math.PI)),man('film',4,[2,-6],[1,-2.3],Math.PI/2)]
    :[man('a',0,[a0,1.2],[-.62,2.15],0),man('b',2,[b0,1.2],[.62,2.15],Math.PI),man('m',3,[-1,-6],[.05,3],-Math.PI/2),man('m2',1,[2,-6],[1.55,2.5],Math.PI*.92),man('w',6,[end+5,1],[end+2.4,.9],Math.PI*.95),man('film',4,[-2,-6],[-1.4,-2.3],1.25),man('film2',5,[3,-6],[1.2,-2.45],1.75)];
   men.forEach(m=>{m.g.visible=false;root.add(m.g);});const melons=Array.from({length:row.melons||0},(_,i)=>{const m=new T.Mesh(melonG,melonM);m.castShadow=true;m.visible=false;root.add(m);return {m,a:-1,b:.4,va:(Math.random()-.6)*7,vb:1+Math.random()*4.6-(i%4===0?4:0),y:1.1,vy:2+Math.random()*2};});
   scene.add(root);cur={row,root,x,z,dx,dz,cars,A,B,a0,b0,end,men,melons,u:-1,help:0,near:false,peace:0,line:0,say:0,knock:0,v:0,off:0};
   const R=(a,b)=>[x+a*dx-b*dz,z+a*dz+b*dx],p=R(-A.l-3,-2.6),q=R(end+3.4,2.9);return {x0:Math.min(p[0],q[0]),x1:Math.max(p[0],q[0]),z0:Math.min(p[1],q[1]),z1:Math.max(p[1],q[1])};},
  // Rules, once a step. Calls back with events for the shell.
  step(dt,b,life,ev){const c=cur,W=(a,q)=>[c.x+a*c.dx-q*c.dz,c.z+a*c.dz+q*c.dx],d=Math.hypot(c.x-b.x,c.z-b.z),sp=Math.abs(b.v);
   if(c.u<0){if(d<85)c.u=0;return d<230;}c.u+=dt;const u=c.u;
   if(!c.knock&&u>=1){c.knock=.001;const [x,z]=W(c.row.push?c.end:0,0);ev.push({type:c.row.push?'stall':'bang',d,x,z,slow:c.row.slow});for(let i=0;i<(c.row.push?8:22);i++)life.spawn(x,.8,z,(Math.random()-.5)*7,1+Math.random()*4,(Math.random()-.5)*7,.8,i%2?.12:.5,i%2?'#ffd98a':'#b9a6ae',i%2?-9:0);}
   if(c.knock){c.knock+=dt;if(!c.peace&&Math.random()<dt*(c.row.push?9:4)){const [x,z]=W(c.row.push?c.end-.5:c.b0-c.B.l/2+.5,0);life.spawn(x,1.1,z,.3,1.1,.2,1.6,.7,'#8d838f');}}
   for(const m of c.melons){if(u<1)continue;m.y=Math.max(.27,m.y+m.vy*dt);m.vy=m.y>.27?m.vy-12*dt:Math.abs(m.vy)>1.6?-m.vy*.4:0;m.va*=1-dt*.9;m.vb*=1-dt*.9;m.a+=m.va*dt;m.b+=m.vb*dt;const [x,z]=W(m.a,m.b);if(m.m.visible!==false&&!m.gone&&Math.hypot(x-b.x,z-b.z)<.75&&sp>3){m.gone=true;for(let i=0;i<14;i++)life.spawn(x,.4,z,(Math.random()-.5)*6,1.5+Math.random()*3,(Math.random()-.5)*6,.7,.16,i%4?'#e0485a':'#3f7d3c',-9);ev.push({type:'melon'});}}
   // Solid cars; people only slow the bike down.
   c.cars.forEach((k,i)=>{const [x,z]=W((i?c.b0:c.a0)-c.off,0),along=Math.abs(c.dx)>.5,l=k.l/2,w=k.w/2+.1,n=push(b,x-(along?l:w),x+(along?l:w),z-(along?w:l),z+(along?w:l),.5);if(n)hit(b,n,ev);});
   if(u>2.5&&!c.peace)for(const m of c.men){const [x,z]=W(m.A,m.B);if(push(b,x-.3,x+.3,z-.3,z+.3,.45)&&sp>4)b.v*=.9;}
   const [mx,mz]=W(0,2.15);c.foot=!!b.foot;c.between=c.foot&&!c.peace&&!c.row.push&&Math.hypot(mx-b.x,mz-b.z)<1.9;c.near=u>3.2&&!c.peace&&d<13;c.help=c.near&&(c.foot?c.between:sp<1.6)?c.help+dt*(c.foot?1.3:1):Math.max(0,c.help-dt*.5);
   if(!c.peace&&(c.help>=2.2||u>48)){c.peace=.001;c.say=0;c.line=0;ev.push({type:'peace',by:c.help>=2.2,push:c.row.push,foot:c.between});c.between=false;}
   if(c.peace){c.peace+=dt;if(c.peace>5.6){c.v=Math.min(9,c.v+dt*3);c.off+=c.v*dt;}if(c.peace>6.5&&(c.off>70||d>70))return false;}
   // Talking: one line at a time, the way people really argue.
   if(u>3&&d<60&&(c.say-=dt)<=0){const p=c.peace;if(!p){const [who,text]=c.row.lines[c.line++%c.row.lines.length];c.who=who;c.say=2.7;bubbles.say(0,text,2.5,who==='a'||who==='b');if(who!=='m'&&Math.random()<.5)ev.push({type:'grumble',x:c.x,z:c.z});}else if(c.line<2){c.who=c.line?'b':'a';bubbles.say(0,c.row.peace[c.line++],2.3);c.say=2.4;}}
   return u<3||d<190;},
  answer(){if(!cur||cur.peace||cur.u<3||cur.hush>cur.u)return false;cur.hush=cur.u+4;cur.who='m2';if(cur.row.push)cur.who='m';bubbles.say(0,['حاضر يا عم، دقيقة!','سمعناك والله!','الكلاكس مش هيحلّها!'][Math.floor(Math.random()*3)],2);cur.say=2.2;return true;},
  pose(t,dt){const c=cur;if(!c)return;const u=c.u,k=c.knock,shake=k?Math.exp(-k*3.2):0,p=c.peace,go=cl(u);blink.color.set(Math.sin(t*9)>0?'#ffb23a':'#5a3310');
   const A=c.A,B=c.B;if(c.row.push){const heave=k&&!p?Math.max(0,Math.sin(t*2.6))*.16:0;A.g.position.set(k?-heave-c.off:(1-ease(go))*13,p&&p<5.6?Math.abs(Math.sin(t*30))*.02:0,0);A.g.rotation.z=-heave*.05;}
   else{A.g.position.set(c.a0-c.off-(k?(1-Math.exp(-k*5))*.25:0),Math.abs(Math.sin(k*22))*shake*.09,0);A.g.rotation.set(Math.sin(k*20)*shake*.07,Math.PI+(p>5.6?0:.1*Math.min(1,k*4)),Math.sin(k*17)*shake*.08);const s=c.row.slow?.55:1;B.g.position.set(u<1?c.b0+(1-go*go*(2-go))*17*s:c.b0-c.off,Math.abs(Math.sin(k*18))*shake*.14,0);B.g.rotation.set(0,Math.PI-(p>5.6?0:.16*Math.min(1,k*5)),-shake*.12*Math.cos(k*14));}
   for(const q of c.cars)q.lamps.visible=!!k&&!(p>5.6);
   c.melons.forEach(m=>{m.m.visible=u>=1&&!m.gone&&!(p>5.6);m.m.position.set(m.a,m.y,m.b);m.m.rotation.set(m.b*3,0,-m.a*3);});
   const leave=p>4.4?cl((p-4.4)/1.6):0;c.men.forEach((m,i)=>{const s=cl((u-1.5-i*.16)/1.5)*(1-leave);m.g.visible=s>0;if(!m.g.visible)return;const e=ease(s),walk=s<1&&s>0,talk=c.who===m.role&&c.say>.3,fighter=m.role==='a'||m.role==='b',pushy=c.row.push&&i>0&&i<4,hug=p>.2&&fighter&&!c.row.push?cl((p-.2)*2):0;
    const jab=fighter&&!p&&!c.row.push?Math.max(0,Math.sin(t*2.1+i*2.6))*.16:0;m.A=m.fa+(m.a-m.fa)*e+Math.cos(m.face)*(jab+hug*.17);m.B=m.fb+(m.b-m.fb)*e;m.g.position.set(m.A,.03+(walk?Math.abs(Math.sin(t*9+i))*.04:0),m.B);
    const ang=walk?Math.atan2((m.b-m.fb)*(leave?-1:1),(m.a-m.fa)*(leave?-1:1)):m.face+(fighter&&!hug?Math.sin(t*1.7+m.p)*.12:0);m.g.rotation.set(0,-ang,pushy&&!p?-.28-Math.max(0,Math.sin(t*2.6))*.1:fighter&&talk&&!p?-.12:0);
    m.legs.forEach((l,n)=>l.rotation.z=walk?Math.sin(t*9+i+n*Math.PI)*.55:pushy&&!p?(n?.45:-.25)+Math.sin(t*2.6+n*3)*.12:0);let r=.05,l=.05,rx=0,lx=0;
    if(!walk){if(p>.2&&!hug){const q=Math.abs(Math.sin(t*9+i))*.3;r=l=1.3;rx=-q;lx=q;}else if(hug){r=1.15+Math.sin(t*9)*.12*(p<2.5);l=p>1.2?1.3:.1;}
     else if(pushy){r=l=1.45;}else if(m.role==='film'||m.role==='film2'){r=1.6;rx=-.15;l=i%2?1.5:.1;lx=.15;}
     else if(fighter&&c.between){r=l=1.45;rx=-.15;lx=.15;}
     else if(fighter){r=talk?1.5+Math.sin(t*11)*.5:.75+Math.sin(t*3+i)*.2;l=talk?1.1+Math.sin(t*8+1)*.6:.3;rx=Math.sin(t*7)*.2;}
     else if(m.role==='w'){r=talk?2.5+Math.sin(t*7)*.3:1.25;l=talk?2.3+Math.sin(t*7+1)*.3:.1;rx=-.3;lx=.3;}
     else{r=1.2+Math.sin(t*4.2)*.16;l=1.2+Math.sin(t*4.2+.6)*.16;rx=.3;lx=-.3;}}
    m.wave.rotation.set(rx,0,r);m.other.rotation.set(lx,0,l);
    if(talk||hug&&c.who===m.role){const R=c.root.rotation.y,x=m.A*Math.cos(R)+m.B*Math.sin(R),z=-m.A*Math.sin(R)+m.B*Math.cos(R);bubbles.at(0,c.x+x,2.15,c.z+z);}});}};}
