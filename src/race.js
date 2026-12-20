// Races on the corniche: no DOM, no three.js. A racer is the player, a bot, or (later) somebody else on the network: all share one shape.
// s = metres done along the course, lat = metres east of the middle of the street.
import {dice} from './progress.js';
export const COURSE={x:1140,start:120,r:2.7};
export const RACES=[
 {name:'سباق الحتة',how:'700 متر على طول',len:700,back:false,rivals:2,pace:22.2,hour:16.8,pay:[40,15]},
 {name:'سباق الكورنيش',how:'1,350 متر على الترعة',len:1350,back:false,rivals:3,pace:24.6,hour:18.2,pay:[80,30,10]},
 {name:'رايح جاي',how:'2 كيلو، وتلف في النص',len:1000,back:true,rivals:4,pace:26,hour:20,pay:[140,50,20]},
 {name:'ليلة الكبار',how:'الكورنيش كله رايح جاي بالليل',len:1440,back:true,rivals:5,pace:28.4,hour:23,pay:[260,90,40]}];
const NAMES=['كوكو','شيبا','ميدو','تايسون','بندق','زيزو','حوكشة','فلفل','سمسم','أبو سريع'],INK=['#c43f4a','#2f6fb0','#e0aa2c','#4f8a52','#d9709f','#1f9c94','#e07a2c'],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export class Race{
 constructor(tier,seed=1){const T=RACES[tier],r=this.rand=dice(seed);Object.assign(this,{tier,T,seed,t:-3.6,over:false,turned:false,first:null,tail:0});this.arc=T.back?Math.PI*COURSE.r:0;this.turn=COURSE.start-T.len;this.len=T.back?T.len*2+this.arc:T.len;
  const pool=NAMES.map(n=>[r(),n]).sort((a,b)=>a[0]-b[0]),tint=Math.floor(r()*INK.length);
  this.racers=[{id:0,kind:'me',name:'إنت'},...Array.from({length:T.rivals},(_,i)=>({id:i+1,kind:'bot',name:pool[i][1],c:INK[(tint+i)%INK.length],pace:T.pace*(1.02-.028*i+(r()-.5)*.012),beat:r()*9}))].map((q,i)=>{const k=i?i-1:T.rivals;const col=k%2,row=k>>1;return {...q,s:-4-row*5,lat:T.back?(col?3.6:1.2):col?2:-2,v:0,done:0,burst:0};});
  for(const q of this.racers)this.place(q);
  // Cones to dodge and turbo pads, the same for everybody with the same seed.
  this.items=[];for(let s=110;s<this.len-70;s+=48+r()*34){if(T.back&&Math.abs(s-T.len-this.arc/2)<60)continue;const [a,b]=this.lane(s),pad=r()<.4,lat=a+1+r()*(b-a-2);this.items.push({s,lat,kind:pad?'pad':'cones',got:false,...this.at(s,lat)});}}
 // Part of the street that belongs to this stretch: all of it one way, the right-hand half when there is a way back.
 lane(s){return !this.T.back?[-4.4,4.4]:s<this.T.len?[.7,4.4]:[-4.4,-.7];}
 at(s,lat){const {x,start,r}=COURSE,L=this.T.len;if(!this.T.back||s<=L)return {x:x+lat,z:start-s,h:-Math.PI/2};if(s<L+this.arc){const a=(s-L)/r;return {x:x+Math.cos(a)*r,z:this.turn-Math.sin(a)*r,h:-Math.PI/2-a};}return {x:x+lat,z:this.turn+s-L-this.arc,h:Math.PI/2};}
 place(q){Object.assign(q,this.at(q.s,q.lat));}
 get me(){return this.racers[0];}
 get live(){return this.t>=0;}
 ranks(){return [...this.racers].sort((a,b)=>a.done&&b.done?a.done-b.done:a.done?-1:b.done?1:b.s-a.s);}
 rank(id=0){return this.ranks().findIndex(q=>q.id===id)+1;}
 // What a player would send to the others, and what comes back from them.
 packet(){const {s,lat,v,done}=this.me;return [+s.toFixed(1),+lat.toFixed(2),+v.toFixed(1),+done.toFixed(2)];}
 join(id,name,c='#7340b8'){const q={id,kind:'net',name,c,s:-4,lat:1.2,v:0,done:0,burst:0,aim:null};this.place(q);this.racers.push(q);return q;}
 hear(id,[s,lat,v,done]){const q=this.racers.find(q=>q.id===id&&q.kind==='net');if(q&&[s,lat,v,done].every(Number.isFinite)){q.aim={s:clamp(s,-60,this.len+40),lat:clamp(lat,-9,9)};q.v=clamp(v,0,50);q.done=done;}}
 // b = the player's bike. Returns events: go, count, pad, cone, touch, finish, end.
 step(dt,b){const ev=[],was=this.t;this.t+=dt;if(was<0){const a=Math.ceil(-was),c=Math.ceil(-this.t);if(c<a&&c>0&&c<=3)ev.push({type:'count',n:c});if(this.t>=0)ev.push({type:'go'});if(this.t<0)return ev;}
  const me=this.me,{x,start}=COURSE,L=this.T.len;
  if(!me.done){if(this.T.back&&!this.turned&&b.z<this.turn+3&&Math.abs(b.x-x)<24)this.turned=true;
   me.s=this.T.back?this.turned?Math.max(L+this.arc/2,L+this.arc+b.z-this.turn):Math.min(L,start-b.z):start-b.z;}
  Object.assign(me,{x:b.x,z:b.z,h:b.h,v:b.v,lat:b.x-x});
  for(const i of this.items)if(!i.got&&Math.abs(i.z-b.z)<1.5&&Math.abs(i.x-b.x)<(i.kind==='pad'?1.5:1.35)){i.got=true;ev.push({type:i.kind==='pad'?'pad':'cone',item:i});}
  for(const q of this.racers){if(q.kind==='net'&&q.aim){q.aim.s+=q.v*dt;q.s+=(q.aim.s-q.s)*Math.min(1,dt*8);q.lat+=(q.aim.lat-q.lat)*Math.min(1,dt*8);this.place(q);}else if(q.kind==='bot')this.bot(q,dt);if(q!==me&&!me.done)this.touch(q,b,ev);}
  for(const q of this.racers)if(!q.done&&q.s>=this.len&&q.kind!=='net'){q.done=this.t;if(q===me)ev.push({type:'finish',place:this.rank()});}
  // The race closes a moment after the player is in, or well after everybody else is.
  if(me.done||this.racers.every(q=>q===me||q.done))this.tail+=dt;if(!this.over&&(me.done?this.tail>2.6:this.tail>30)){this.over=true;ev.push({type:'end',place:me.done?this.rank():this.racers.length});}
  return ev;}
 bot(q,dt){const me=this.me,[a,b]=this.lane(q.s),L=this.T.len;let want=q.pace*(1+.018*Math.sin(this.t*.5+q.beat))*(1+clamp((me.s-q.s)/320,-.06,.045));if(q.done)want=10;
  if((q.burst-=dt)>0)want*=1.16;if(q.aimLat===undefined)q.aimLat=clamp(q.lat,a,b);
  if(this.T.back&&q.s<L+this.arc){const d=L-q.s;want=Math.min(want,Math.sqrt(81+22*Math.max(0,d)));if(d<45)q.aimLat=COURSE.r;}else if(this.T.back&&q.aimLat>0)q.aimLat=-COURSE.r;
  for(const i of this.items){const d=i.s-q.s;if(d<-1||d>24)continue;const off=i.lat-q.aimLat;if(i.kind==='cones'&&Math.abs(off)<1.9&&d>0)q.aimLat=i.lat+(i.lat-a>b-i.lat?-2.1:2.1);if(i.kind==='pad'&&d<.6&&Math.abs(i.lat-q.lat)<1.4)q.burst=1.3;}
  // Overtake whoever is slower just ahead.
  for(const o of this.racers)if(o!==q){const d=o.s-q.s;if(d>0&&d<9&&Math.abs(o.lat-q.aimLat)<1.5&&o.v<want+1){const side=o.lat-a>b-o.lat?-1.9:1.9;q.aimLat=o.lat+side;if(d<2.6&&Math.abs(o.lat-q.lat)<1)want=Math.min(want,o.v*.96);}}
  q.aimLat=clamp(q.aimLat,a,b);q.v+=q.v<want?Math.min(want-q.v,12*(1-q.v/(want*1.12))*dt+.4*dt):Math.max(want-q.v,-16*dt);q.lat+=clamp(q.aimLat-q.lat,-3.4*dt,3.4*dt);q.s+=q.v*dt;const h=q.h;this.place(q);if(this.T.back&&q.s>L&&q.s<L+this.arc)q.lat=q.x-COURSE.x;q.lean=clamp((q.aimLat-q.lat)*.18,-.3,.3)*(q.h>0?-1:1);}
 // Side by side: bikes lean off each other, nobody falls.
 touch(q,b,ev){const dx=b.x-q.x,dz=b.z-q.z,along=Math.abs(dz),off=Math.abs(dx);if(along>1.7||off>.95)return;const g=Math.sign(dx)||1;b.x+=g*(.95-off)*.6;q.lat-=g*(.95-off)*.4;if(along>1.2){if((b.z-q.z)*Math.sin(b.h)<0)b.v=Math.min(b.v,q.v*.97);else q.v=Math.min(q.v,Math.max(0,b.v*.97));}if(this.t-(this.bump||-9)>.7){this.bump=this.t;ev.push({type:'touch',name:q.name});}}
}
// The prize is whole the first time each day, a third after that; a better place pays the difference. Winning opens the next race.
export function prize(s,tier,place,d){if(s.race.d!==d)s.race={...s.race,d,paid:[0,0,0,0]};const p=RACES[tier].pay[place-1]||0,old=s.race.paid[tier],pay=Math.max(p-old,Math.round(p/15)*5),again=old>0;if(place===1)s.race.wins[tier]++;const opened=place===1&&tier===s.race.open&&tier<RACES.length-1;if(opened)s.race.open++;s.race.paid[tier]=Math.max(old,p);s.wallet+=pay;return {pay,again,opened};}
export const raceXp=(tier,place)=>place===1?50+25*tier:place<=3?20+8*tier:8;
