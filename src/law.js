// Police rules: no DOM, no three.js. Checkpoints (kameen) want you slow, sometimes stopped; traffic officers with a radar chase speeders.
import {POSTS_LAW,STORE,XS,ZS,CW,BUMPS,NEAR,onRoad,onMedian,route} from './map.js';
export const RADAR=80,KMH=3.6,BOX=4.5,CHECK=3.4;// radar sign in km/h, a little over is let go; a checkpoint has no speed: stop in its box, the officer checks you (CHECK s)
const OVER={radar:90/KMH},ZONE={gate:15,radar:22},COP=24.5;
// Can the officer see the rider, or is there a building in between?
export function sees(a,b){const l=Math.hypot(b.x-a.x,b.z-a.z),n=Math.ceil(l/5);for(let i=1;i<n;i++){const x=a.x+(b.x-a.x)*i/n,z=a.z+(b.z-a.z)*i/n;if(NEAR.solids(x,z).some(s=>x>s.x0&&x<s.x1&&z>s.z0&&z<s.z1&&s.x1-s.x0>8&&s.z1-s.z0>8))return false;}return true;}
export const HIDE=2.4;// seconds out of sight before he gives up
// Places for a checkpoint between two junctions of a straight ride: no parked cars, bumps or median in the way.
function clear(a,b){const x=Math.abs(a.z-b.z)<.1,out=[];if(!x&&Math.abs(a.x-b.x)>.1)return out;const p=x?a.x:a.z,q=x?b.x:b.z,lo=Math.min(p,q),hi=Math.max(p,q),cuts=(x?XS:ZS.map(r=>r.z)),c=x?a.z:a.x,w=x?ZS.find(r=>r.z===c)?.w:XS.includes(c)?CW:0;if(!w)return out;
 for(let i=1;i<cuts.length;i++){const m=(cuts[i-1]+cuts[i])/2;if(cuts[i]-cuts[i-1]<70||m<lo+25||m>hi-25)continue;const s=x?{x:m,z:c}:{x:c,z:m},busy=(q,d)=>Math.abs(x?q.x-s.x:q.z-s.z)<d&&Math.abs(x?q.z-s.z:q.x-s.x)<w/2+3.4;
  if(onRoad(s.x,s.z)&&!onMedian(s.x,s.z)&&!BUMPS.some(q=>busy(q,18))&&!NEAR.props(s.x,s.z).some(q=>busy(q,12)))out.push({...s,axis:x?'x':'z',w});}
 return out;}
export class Law{
 constructor(rand=Math.random){this.rand=rand;this.sites=[];this.cop=null;this.calm=0;this.count=0;}
 // Who stands where for this trip: two or three on the way of the load, in clear stretches of street; a few more elsewhere.
 batch(stops=[]){
  const found=[];let at=STORE;for(const s of [...stops,STORE]){const p=route(at,s).points;for(let i=1;i<p.length;i++)found.push(...clear(p[i-1],p[i]));at=s;}
  const mix=l=>l.map(s=>[this.rand(),s]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]),sites=[],take=(list,n,gap)=>{for(const s of mix(list)){if(sites.length>=n)return;if([STORE,...stops,...sites].every(q=>Math.hypot(q.x-s.x,q.z-s.z)>gap))sites.push(s);}};
  take(found,found.length>12?3:2,130);take(POSTS_LAW,sites.length+3,130);const flip=this.rand()<.5?0:1;
  this.sites=sites.map((s,i)=>({...s,kind:(i+flip)%2?'radar':'gate',inspect:(this.rand(),true),state:'wait',hold:0,from:0,told:false}));this.cop=null;}
 clear(){this.cop=null;this.calm=12;}
 get fine(){return 50+25*this.count;}
 // Sign that applies here: {site, limit} or null.
 near(b,range=95){for(const s of this.sites){if(s.state!=='wait')continue;const [a,c]=s.axis==='x'?[b.x-s.x,b.z-s.z]:[b.z-s.z,b.x-s.x];if(Math.abs(c)<s.w/2+2&&Math.abs(a)<range)return {site:s,limit:s.kind==='gate'?0:RADAR,a};}return null;}
 chase(s){s.state='done';this.cop={x:s.x,z:s.z,h:s.axis==='x'?0:Math.PI/2,v:0,t:0,still:0,close:0,far:0,hide:0,seen:{x:s.x,z:s.z},way:0,points:[]};return {type:'chase',site:s};}
 step(dt,b){const ev=[],v=Math.abs(b.v);this.calm=Math.max(0,this.calm-dt);if(this.cop){this.follow(dt,b,v,ev);return ev;}
  for(const s of this.sites){if(s.state!=='wait')continue;const [a,c]=s.axis==='x'?[b.x-s.x,b.z-s.z]:[b.z-s.z,b.x-s.x];
   if(Math.abs(c)>s.w/2+2||Math.abs(a)>95){s.from=0;s.hold=0;continue;}if(!s.told){s.told=true;ev.push({type:'warn',site:s});}
   if(Math.abs(a)>ZONE[s.kind]){// left on the other side: a checkpoint that wanted a stop was run
    if(s.kind==='gate'&&s.from&&Math.sign(a)!==s.from){if(!this.calm)ev.push({...this.chase(s),stop:true});else{s.state='done';ev.push({type:'pass',site:s});}return ev;}s.from=0;s.hold=0;continue;}
   if(!s.from)s.from=Math.sign(a)||1;if(this.calm)continue;if(s.kind==='radar'&&v>OVER.radar){ev.push(this.chase(s));return ev;}
   if(s.kind==='gate'){if(v<.9&&Math.abs(a)<BOX)s.hold+=dt;if(s.hold>CHECK){s.state='done';ev.push({type:'checked',site:s});return ev;}}}
  return ev;}
 // The officer rides along the streets to where he last saw the rider: turn off, stay out of sight and he loses the way. Pull over and the fine is the plain one; make him catch you and it doubles.
 follow(dt,b,v,ev){const c=this.cop;c.t+=dt;let d=Math.hypot(b.x-c.x,b.z-c.z);const spot=d<14||d<150&&sees(c,b);if(spot)c.seen={x:b.x,z:b.z};c.hide=spot?Math.max(0,c.hide-dt*.12):c.hide+dt;
  if((c.way-=dt)<=0){c.way=.4;c.points=d<16?[{x:b.x,z:b.z}]:route(c,c.seen).points.slice(1);}
  // He slows for corners like anybody else.
  const [n0,n1]=c.points,corner=n0&&n1&&d>=14&&Math.hypot(n0.x-c.x,n0.z-c.z)<16&&Math.abs(Math.sin(Math.atan2(n1.z-n0.z,n1.x-n0.x)-c.h))>.5;const want=c.t<.9?0:corner?11:d<14?Math.max(0,Math.min(COP,v+(d-4.5)*1.2)):COP;c.v+=Math.max(-22*dt,Math.min(11*dt,want-c.v));
  let left=c.v*dt;while(left>0&&c.points.length){const p=c.points[0],l=Math.hypot(p.x-c.x,p.z-c.z);if(l<=left){c.x=p.x;c.z=p.z;left-=l;c.points.shift();continue;}const h=Math.atan2(p.z-c.z,p.x-c.x);c.x+=(p.x-c.x)/l*left;c.z+=(p.z-c.z)/l*left;c.h+=Math.atan2(Math.sin(h-c.h),Math.cos(h-c.h))*Math.min(1,dt*9);left=0;}
  d=Math.hypot(b.x-c.x,b.z-c.z);c.still=d<11&&v<1.5?c.still+dt:0;c.close=Math.max(0,c.close+(d<7.5&&v>=1.5?dt:-dt*.6));c.far=d>150?c.far+dt:0;
  const end=(type,k=1)=>{const amount=k*this.fine;if(type==='fine')this.count++;this.cop=null;this.calm=18;ev.push({type,amount,caught:k>1});};
  if(c.still>.8)end('fine');else if(c.close>4.5)end('fine',2);else if(c.hide>HIDE||c.far>2||c.t>60)end('lost');}
}
