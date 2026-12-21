// After the rider hits a car, its driver gets out. The rider can say sorry, argue it out (people step in and part them), or ride off and get a slipper thrown after him.
import * as T from 'three';
import {figure} from './people.js';
const pick=a=>a[Math.floor(Math.random()*a.length)];
export const LINES={
 out:['انت أعمى يا عم؟!','استنى عندك! رايح فين؟','ما تبص قدامك يا كابتن!','يا نهار أبيض! العربية!'],
 sorry:[['حقك عليا يا باشا، ماخدتش بالي','خلاص حصل خير، بس فتّح عينك'],['معلش يا حاج، الأوردر متأخر','ماشي، المرة الجاية بالراحة'],['آسف والله، أنا غلطان','طيب طيب، روح شوف شغلك']],
 pay:'هات 20 جنيه للفانوس وخلصنا',
 fight:[['انت اللي داخل عليا شمال!','أنا؟! انت مش شايف الطريق؟'],['ما تزعّقش!','أزعّق براحتي، دي عربيتي!'],['ابعد عن المكنة!','انزل كده وكلّمني!']],
 calm:['صلّوا على النبي يا جماعة!','خلاص يا عم الحاج، حصل خير','عيب كده، احنا في الشارع'],
 won:'ماشي يا عم، روح شوف شغلك',
 lost:'الواد غلطان، يدفع 40 للتصليح',
 shoe:['خد دي!','ارجع هنا!']};
// bubbles: the street's speech bubbles, slot a over the driver and the people, slot r over the rider.
// seat(car,out): empties or fills the driver's seat of that car (traffic.seat).
export function makeBrawl(scene,bubbles,a=3,r=4,seat=null){
 const men=[1,3,5].map(n=>{const f=figure(false,n);f.g.visible=false;scene.add(f.g);return f;});
 const shoe=new T.Mesh(new T.BoxGeometry(.3,.07,.13),new T.MeshLambertMaterial({color:'#4a2f22'}));shoe.visible=false;scene.add(shoe);
 let cur=null;
 const say=(who,text,d=2.4)=>{bubbles.say(who,text,d,who===a);};
 const end=()=>{if(!cur)return;if(cur.car){cur.car.halt=.6;seat?.(cur.car,false);}for(const m of men)m.g.visible=false;shoe.visible=false;cur=null;};
 return {get on(){return !!cur;},get ask(){return cur?.phase==='ask';},
  // car: the one that was hit (from traffic). Returns false when somebody is already out.
  start(car,b){if(cur||!car)return false;let nx=b.x-car.x,nz=b.z-car.z;const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;
   const x=car.x+nx*(car.w/2+.5),z=car.z+nz*(car.w/2+.5);car.halt=1e3;seat?.(car,true);
   cur={car,phase:'walk',t:0,x,z,x0:x,z0:z,tx:x,tz:z,line:0,next:0,out:null,shove:0,help:[]};say(a,pick(LINES.out));return true;},
  choose(k){if(cur?.phase!=='ask')return false;cur.phase=k;cur.t=0;cur.line=0;cur.next=0;cur.pair=k==='sorry'?pick(LINES.sorry):null;return true;},
  clear:end,
  // Rules, once a step. Pushes events for the shell: sorry, pay, shove, won, lost, shoe, miss.
  step(dt,b,ev){const c=cur;if(!c)return;c.t+=dt;const d=Math.hypot(b.x-c.x,b.z-c.z);
   // Ridden off before it was settled: the slipper.
   if(['walk','ask','fight'].includes(c.phase)&&d>13&&c.t>.6){c.phase='shoe';c.t=0;c.fly={x:c.x,z:c.z,hit:d<26};say(a,pick(LINES.shoe),1.6);shoe.visible=true;}
   if(c.phase==='shoe'){const u=Math.min(1,c.t/.75),f=c.fly;shoe.position.set(f.x+(b.x-f.x)*u,1.5+Math.sin(u*Math.PI)*1.8-u*.8,f.z+(b.z-f.z)*u);shoe.rotation.set(c.t*14,c.t*9,0);
    if(u>=1){shoe.visible=false;ev.push({type:f.hit?'shoe':'miss'});c.phase='leave';c.t=0;}return;}
   // Walks up to the bike and stands beside it.
   if(c.phase==='walk'||c.phase==='ask'||c.phase==='fight'||c.phase==='sorry'){let nx=c.x0-b.x,nz=c.z0-b.z;const l=Math.hypot(nx,nz)||1;c.tx=b.x+nx/l*1.6;c.tz=b.z+nz/l*1.6;}
   if(c.phase==='walk'){const dx=c.tx-c.x,dz=c.tz-c.z,l=Math.hypot(dx,dz),s=Math.min(l,2.6*dt);if(l>.05){c.x+=dx/l*s;c.z+=dz/l*s;}if(l<.3){c.phase='ask';c.t=0;c.next=2.6;}return;}
   if(c.phase==='ask'){if((c.next-=dt)<=0){c.next=3.2;say(a,pick(LINES.out));}return;}
   if(c.phase==='sorry'){if(c.line===0){c.line=1;c.next=2.3;say(r,c.pair[0]);}else if((c.next-=dt)<=0&&c.line===1){c.line=2;c.next=2.6;const pay=Math.random()<.4;c.paid=pay;say(a,pay?LINES.pay:c.pair[1]);ev.push({type:pay?'pay':'sorry',amount:20});}else if(c.line===2&&(c.next-=dt)<=0){c.phase='leave';c.t=0;}return;}
   if(c.phase==='fight'){if((c.next-=dt)<=0&&c.line<6){const p=LINES.fight[Math.floor(c.line/2)%LINES.fight.length];if(c.line===0)c.rows=[...LINES.fight].sort(()=>Math.random()-.5);const q=c.rows[Math.floor(c.line/2)];say(c.line%2?a:r,q[c.line%2],2.1);c.line++;c.next=2.1;if(c.line===4){c.shove=.001;ev.push({type:'shove'});}
     // People come over and step between them.
     if(c.line===3)c.help=[-1,1].map(s=>{let px=-(b.z-c.z),pz=b.x-c.x;const l=Math.hypot(px,pz)||1;px/=l;pz/=l;const mx=(b.x+c.x)/2,mz=(b.z+c.z)/2;return {x:mx+px*s*9,z:mz+pz*s*9,tx:mx+px*s*.9,tz:mz+pz*s*.9};});}
    if(c.line>=4&&c.line<6&&(c.calm=(c.calm||0)-dt)<=0){c.calm=2.2;say(a,pick(LINES.calm),2);}
    if(c.line>=6&&(c.next-=dt)<=0&&!c.out){c.out=Math.random()<.55?'won':'lost';say(a,LINES[c.out],2.6);ev.push({type:c.out,amount:40});c.next=2.8;}
    else if(c.out&&c.next<=0){c.phase='leave';c.t=0;}
    if(c.shove)c.shove+=dt;for(const h of c.help){const dx=h.tx-h.x,dz=h.tz-h.z,l=Math.hypot(dx,dz),s=Math.min(l,3.2*dt);if(l>.05){h.x+=dx/l*s;h.z+=dz/l*s;}}return;}
   // Back to the car, the people go their way.
   if(c.phase==='leave'){const dx=c.x0-c.x,dz=c.z0-c.z,l=Math.hypot(dx,dz),s=Math.min(l,2.4*dt);if(l>.05){c.x+=dx/l*s;c.z+=dz/l*s;}for(const h of c.help){h.tx=h.x+(h.x-c.x)*3;h.tz=h.z+(h.z-c.z)*3;const ex=h.tx-h.x,ez=h.tz-h.z,el=Math.hypot(ex,ez)||1;h.x+=ex/el*1.4*dt;h.z+=ez/el*1.4*dt;}if(l<.3||c.t>8)end();}},
  pose(t,b){const c=cur;if(!c)return;const walk=c.phase==='walk'||c.phase==='leave',fight=c.phase==='fight',talk=!walk;
   const put=(m,x,z,fx,fz,moving,arms)=>{m.g.visible=true;m.g.position.set(x,.03+(moving?Math.abs(Math.sin(t*9))*.04:0),z);m.g.rotation.set(0,-Math.atan2(fz-z,fx-x),0);m.legs.forEach((l,n)=>l.rotation.z=moving?Math.sin(t*9+n*Math.PI)*.55:0);m.wave.rotation.set(arms[1],0,arms[0]);m.other.rotation.set(arms[3],0,arms[2]);};
   const lunge=c.shove?Math.max(0,Math.sin(Math.min(1,c.shove*2.2)*Math.PI))*.45:0,toBike=walk?[c.phase==='leave'?c.x0:c.tx,c.phase==='leave'?c.z0:c.tz]:[b.x,b.z];
   const arms=c.phase==='shoe'?[2.6-c.t*4,.2,.1,0]:talk?[1.5+Math.sin(t*11)*.5,Math.sin(t*7)*.2,1.1+Math.sin(t*8+1)*.6,0]:[.05,0,.05,0];
   put(men[0],c.x+(toBike[0]-c.x)*lunge*.3,c.z+(toBike[1]-c.z)*lunge*.3,toBike[0],toBike[1],walk,lunge?[1.45,0,1.45,0]:arms);
   c.help.forEach((h,i)=>{const m=men[i+1],moving=Math.hypot(h.tx-h.x,h.tz-h.z)>.1||c.phase==='leave',q=Math.abs(Math.sin(t*9+i))*.3;put(m,h.x,h.z,moving?h.tx:c.x,moving?h.tz:c.z,moving,moving?[.05,0,.05,0]:[1.3,-q,1.3,q]);});
   if(!fight)for(const m of men.slice(1+c.help.length))m.g.visible=false;
   bubbles.at(a,c.x,2.5,c.z);bubbles.at(r,b.x,2.6,b.z);}};
}
