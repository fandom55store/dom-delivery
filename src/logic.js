// Bike physics: no DOM, no three.js. The map is in map.js, the working day in orders.js.
import {STORE,BUMPS,LIMIT,NEAR,onRoad,onMedian} from './map.js';
import {KM} from './bikes.js';
export * from './map.js';
export * from './orders.js';
export * from './progress.js';
// Bike. h = heading (0 = east, grows clockwise seen from above, so steering right is positive).
// energy = turbo tank (0..1), slip = angle between where the bike points and where it slides.
export const TOP=24,BOOST=31,RADIUS=.75;
export const newBike=()=>({x:STORE.x-5,z:-37.1,h:-.45,v:0,steer:0,lean:0,stun:0,slip:0,energy:.5,boosting:false,drift:0});
export function stepBike(b,input,dt){
 const ev=[],stunned=b.stun>0;b.stun=Math.max(0,b.stun-dt);
 const dry=b.fuel!==undefined&&b.fuel<=0,road=onRoad(b.x,b.z)&&!onMedian(b.x,b.z),gas=stunned?0:input.gas,brake=input.brake;
 b.boosting=!!input.boost&&!stunned&&b.energy>0&&!dry&&road&&b.v>3&&!brake;if(b.boosting)b.energy=Math.max(0,b.energy-dt/(2.8*(b.tank||1)));
 const fast=b.fast||1,burst=Math.min(42,BOOST*fast*(b.turbo||1)),slide=b.slide||1,top=dry?5:road?b.boosting?burst:TOP*fast:14,drift=!stunned&&!!brake&&Math.abs(b.steer)>.35&&b.v>9;
 if(b.boosting)b.v+=20*(1-b.v/(burst*1.05))*dt;else if(gas&&b.v<top)b.v+=gas*14*(b.pull||1)*(1-Math.max(0,b.v)/(top*1.06))*dt;
 if(brake){if(b.v>.2)b.v=Math.max(0,b.v-(drift?6/slide:25*(b.stop||1))*brake*dt);else if(!gas)b.v=Math.max(-4.5,b.v-7*dt);}
 else if(!gas&&!b.boosting)b.v-=Math.sign(b.v)*Math.min(Math.abs(b.v),(2+Math.abs(b.v)*.12)*dt);
 if(b.v>top)b.v-=(b.v-top)*1.8*dt;
 const want=stunned?0:input.steer;b.steer+=(want-b.steer)*Math.min(1,dt*(want&&want*b.steer>=0?8:15)*(b.grip||1));
 const sp=Math.abs(b.v),rate=sp<.1?0:Math.min(1,sp/3)*(2.7-1.7*Math.min(1,sp/TOP))*(drift?1.35+.15*slide:1)*(b.grip||1);b.h+=b.steer*rate*Math.sign(b.v)*dt;
 // Hands off the bars: settle gently onto the line of the street.
 if(!want&&Math.abs(b.steer)<.1&&sp>5&&road){const q=Math.round(b.h/(Math.PI/2))*Math.PI/2-b.h;if(Math.abs(q)<.3)b.h+=q*Math.min(1,dt*1.7);}
 b.lean+=(b.steer*Math.min(1,sp/12)*.5-b.lean)*Math.min(1,dt*8);b.slip+=((drift?b.steer*.5*slide:b.steer*.05*Math.min(1,sp/TOP))-b.slip)*Math.min(1,dt*(drift?5:4));
 if(drift){b.drift+=dt;b.energy=Math.min(1,b.energy+dt*.2*slide);}else{if(b.drift>.7)ev.push({type:'drift',time:b.drift});b.drift=0;}
 if(b.fuel!==undefined)b.fuel=Math.max(0,b.fuel-Math.abs(b.v)*dt/1000*KM*(b.use||1)*(b.boosting?2.2:1));
 const ox=b.x,m=b.h-b.slip;b.x+=Math.cos(m)*b.v*dt;b.z+=Math.sin(m)*b.v*dt;
 for(const s of NEAR.props(b.x,b.z)){const n=push(b,s.x-s.hx,s.x+s.hx,s.z-s.hz,s.z+s.hz,.5);if(n)hit(b,n,ev);}
 for(const s of NEAR.posts(b.x,b.z))if(Math.abs(s.x-b.x)<1.2&&push(b,s.x-.15,s.x+.15,s.z-.15,s.z+.15,.5))b.v*=.985;
 for(const s of NEAR.solids(b.x,b.z)){const n=push(b,s.x0,s.x1,s.z0,s.z1);if(n)hit(b,n,ev);}
 for(const [k,lo,hi] of [['x',-LIMIT.x,LIMIT.x],['z',LIMIT.z0,LIMIT.z1]])if(b[k]<lo||b[k]>hi){const g=b[k]<lo?-1:1;b[k]=g<0?lo:hi;hit(b,k==='x'?[-g,0]:[0,-g],ev);}
 for(const u of BUMPS)if(Math.abs(b.z-u.z)<u.w/2&&!onMedian(b.x,b.z)&&(ox-u.x)*(b.x-u.x)<=0&&ox!==b.x)ev.push({type:'bump',speed:sp});
 return ev;}
// Pushes the bike circle out of a rectangle; returns the surface normal or null.
export function push(b,x0,x1,z0,z1,r=RADIUS){
 const l=b.x-(x0-r),q=x1+r-b.x,t=b.z-(z0-r),d=z1+r-b.z;if(l<=0||q<=0||t<=0||d<=0)return null;const m=Math.min(l,q,t,d);
 if(m===l){b.x=x0-r;return[-1,0];}if(m===q){b.x=x1+r;return[1,0];}if(m===t){b.z=z0-r;return[0,-1];}b.z=z1+r;return[0,1];}
// Head-on hits stop the bike; glancing ones scrape along and turn it with the wall.
export function hit(b,n,ev,rel=0){
 const into=-(Math.cos(b.h)*b.v*n[0]+Math.sin(b.h)*b.v*n[1])+rel;if(into<=.05)return;
 if(into>7.5){b.v=-Math.min(3,into*.18);b.stun=.38;ev.push({type:'crash',speed:into});}
 else{const tx=-n[1],tz=n[0],along=Math.cos(b.h)*tx+Math.sin(b.h)*tz,g=Math.sign(along*b.v)||1,want=Math.atan2(tz*g,tx*g)+(b.v<0?Math.PI:0);
  // The wall turns the bike only when the rider is not steering the other way, so nobody stays glued to it.
  const turn=Math.atan2(Math.sin(want-b.h),Math.cos(want-b.h));if(Math.abs(b.steer)<.3||turn*b.steer*b.v>0)b.h+=turn*.12;b.v*=.97;}}
