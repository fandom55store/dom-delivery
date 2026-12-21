// Side jobs scattered on the map, away from the office. The office orders stay the main work: a side job pays a little,
// and the customers in the box keep waiting (and getting angry) while you do it. Picked on the big map, ridden to.
import {AREAS,snap} from './map.js';
import {dice} from './logic.js';
export const SIDE={
 dash:{name:'مشوار مستعجل',icon:'!',color:'#ff8a3d',tell:'صاحب محل عايز طرد يوصل بسرعة'},
 spot:{name:'لفّة على المعلم',icon:'★',color:'#ffd24a',tell:'صورة للمكنة قدام المعلم'},
 help:{name:'عربية عطلانة',icon:'+',color:'#6fd3ff',tell:'واحد عربيته عطلانة، قف جنبه وساعده'}};
const KINDS=['dash','spot','help'];
// n jobs in the town of `home` (Tanta or Shubar), each 250 m to 1.6 km from the office, on a street.
export function sideJobs(seed,home,n=5){
 const r=dice(seed^0x5eed),far=AREAS.filter(a=>{const d=Math.hypot(a.x-home.x,a.z-home.z);return d>250&&d<1600;}).sort(()=>r()-.5);
 return far.slice(0,n).map((a,i)=>{const kind=KINDS[i%3],p=snap({x:a.x+(r()-.5)*160,z:a.z+(r()-.5)*160}),j={id:i,kind,x:p.x,z:p.z,area:a.name,state:'open',time:0,hold:0};
  if(kind==='dash'){const b=far[(i+1+Math.floor(r()*(far.length-1)))%far.length],q=snap({x:b.x+(r()-.5)*120,z:b.z+(r()-.5)*120});j.to={x:q.x,z:q.z,area:b.name};j.pay=Math.min(80,Math.round(25+Math.hypot(q.x-p.x,q.z-p.z)/25));}
  else j.pay=kind==='spot'?25:35;return j;});}
// One step of a job for the bike b. Returns what happened: 'picked', 'helping', 'done', 'late' or ''.
export function stepJob(j,b,dt){
 const slow=Math.abs(b.v)<3,d=Math.hypot(j.x-b.x,j.z-b.z);
 if(j.state==='open'){if(d>9)return(j.hold=0,'');if(j.kind==='help'){if(!slow)return'';j.hold+=dt;if(j.hold<2.5)return'helping';j.state='done';return'done';}
  if(!slow)return'';if(j.kind==='spot'){j.state='done';return'done';}j.state='leg';j.time=0;j.limit=Math.round(Math.hypot(j.to.x-j.x,j.to.z-j.z)/8+20);return'picked';}
 if(j.state==='leg'){j.time+=dt;if(j.time>j.limit){j.state='late';return'late';}if(Math.hypot(j.to.x-b.x,j.to.z-b.z)<7&&slow){j.state='done';return'done';}}
 return'';}
