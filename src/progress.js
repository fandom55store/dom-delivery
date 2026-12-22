// The long game: XP, levels and what they open, missions, the daily streak, the album and the friend challenge. No DOM, no three.js.
import {PRODUCTS} from './products.js';
import {BEANIES,PAINTS,STORE,ZS,route,onRoad,onMedian,NEAR} from './map.js';
import {TARGETS} from './orders.js';
import {closet} from './dress.js';
import {BIKES,STOCK,most} from './bikes.js';
import {HEROES,has,cleanCustom} from './heroes.js';

export const XP={order:40,star:6,job:30,near:3,drift:5,drop:2,gate:15,escape:25,hat:50,target:150,piece:8,beat:100,peace:20};
// XP needed to go from level n to n + 1.
export const need=n=>150+n*90;
export function level(xp){let n=1,left=Math.max(0,xp);while(left>=need(n)){left-=need(n);n++;}return {n,left,need:need(n)};}
const TITLES=[[1,'طيار جديد'],[3,'طيار الحتة'],[6,'حافظ السكك'],[9,'أسرع واحد في البحر'],[13,'معلم طنطا'],[18,'أسطورة الدلتا']];
export const title=n=>TITLES.filter(t=>t[0]<=n).at(-1)[1];

// DOM's hoodies and the bike's horns open with levels; perks work on their own.
export const HOODS=[{name:'أسود',c:'#2a2431',d:'#383040',need:1},{name:'بنفسجي',c:'#52308a',d:'#6a44a6',need:2},{name:'نبيتي',c:'#6e2136',d:'#872d45',need:4},{name:'زيتي',c:'#46502f',d:'#5a663e',need:6},{name:'كحلي',c:'#223a63',d:'#2f4c7c',need:9},{name:'كريمي',c:'#cdb99b',d:'#dccbb0',need:12}];
export const HORNS=[{name:'عادي',id:'horn1',need:1},{name:'هوا',id:'air',need:3},{name:'أوتوبيس',id:'bus',need:7},{name:'نقل',id:'truck',need:10}];
export const PERKS=[{need:5,name:'تانك تيربو أكبر'},{need:8,name:'علبة أقوى'}];
export const tank=n=>n>=5?1.3:1;
export const armor=n=>n>=8?.75:1;
// Everything that opens exactly at level n, as text.
export const opens=n=>[...HOODS.filter(h=>h.need===n).map(h=>'هودي '+h.name),...HORNS.filter(h=>h.need===n).map(h=>'كلاكس '+h.name),...PERKS.filter(p=>p.need===n).map(p=>p.name)];
export const nextOpen=n=>{for(let k=n+1;k<40;k++){const o=opens(k);if(o.length)return {n:k,what:o.join(' و')};}return null;};

// The workshop and the bikes are in bikes.js; the two level perks end the kit.
export * from './bikes.js';
export const kitOf=s=>{const n=level(s.xp).n;return [s.ride,...s.gear[s.ride],n>=5?1:0,n>=8?1:0];};

// Challenge of the day: the same six orders and the same factory bike for everyone, new at midnight. The prize is paid once per medal.
export const QUICK=6,MEDALS=[{name:'',pay:0},{name:'برونزية',pay:20},{name:'فضية',pay:50},{name:'دهبية',pay:100}];
export const quickSeed=(d=today())=>20000000+d;
// marks: one letter per delivery, g on time, l late.
export const medal=m=>m.length>=QUICK?/l/.test(m)?2:3:m.length>=3?1:0;
export const grid=m=>[...m.padEnd(QUICK,'x')].map(c=>({g:'🟩',l:'🟨'}[c]||'⬛')).join('');
export function finishQuick(s,d,money,marks){const n=medal(marks),old=s.quick.d===d?s.quick:{d,money:-1,marks:'',medal:0};const paid=Math.max(0,MEDALS[n].pay-MEDALS[old.medal].pay);if(n===3&&old.medal<3)s.golds++;s.wallet+=paid;
 const better=n>old.medal||n===old.medal&&money>old.money;s.quick=better?{d,money,marks,medal:n}:old;return {medal:n,paid,better};}

// Missions: three at a time, each finished one makes room for the next. Counted by event name.
export const MISSIONS=[['order',5,'سلّم 5 أوردرات',80],['near',6,'عدّي بالمللي 6 مرات',60],['drift',4,'اعمل 4 تفحيطات',60],['clean',3,'سلّم 3 علب سليمة 100%',90],['drop',30,'لمّ 30 ستيكر من الشارع',70],['job',2,'خلّص مهمتين خاصين',100],['gate',2,'عدّي كمينين بالأصول',70],['combo',4,'سلّم 4 ورا بعض في الميعاد',110],['hat',1,'لاقي طاقية ضايعة',90],['escape',1,'اهرب من ظابط المرور',100],['target',1,'حقق تارجت اليوم',150],['dogs',2,'خوّف الكلاب مرتين',60],['piece',12,'ضيف 12 قطعة للألبوم',100],['order',15,'سلّم 15 أوردر',200],['near',20,'عدّي بالمللي 20 مرة',160],['drop',120,'لمّ 120 ستيكر',200],['clean',10,'سلّم 10 علب سليمة 100%',240],['job',6,'خلّص 6 مهام خاصة',240],['peace',3,'هدّي الناس 3 مرات في الشارع',90]].map(([on,n,text,xp],id)=>({id,on,n,text,xp}));
const deal=s=>{while(s.missions.length<3){const busy=new Set(s.missions.map(m=>MISSIONS[m.id].on));let k=0;for(;k<MISSIONS.length;k++){const m=MISSIONS[(s.next+k)%MISSIONS.length];if(!busy.has(m.on)&&!(m.on==='hat'&&s.hats.length>=BEANIES.length))break;}const id=(s.next+k)%MISSIONS.length;s.missions.push({id,n:0});s.next=(id+1)%MISSIONS.length;}return s;};
// Adds to the missions that count this event; returns the ones it finished.
export function count(s,on,n=1){const done=[];for(const m of s.missions)if(MISSIONS[m.id].on===on){m.n=on==='combo'?Math.max(m.n,n):m.n+n;if(m.n>=MISSIONS[m.id].n)done.push(MISSIONS[m.id]);}if(done.length){s.missions=s.missions.filter(m=>!done.includes(MISSIONS[m.id]));deal(s);}return done;}

// On time in a row: each one is worth 10% more, up to double.
export const boost=combo=>1+Math.min(10,Math.max(0,combo-1))*.1;

// First ride of the day: 40 XP, 20 more for every day in a row, up to a week.
export const today=(d=new Date())=>Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/864e5);
export function daily(s,now=today()){if(s.seen>=now)return 0;s.streak=s.seen===now-1?s.streak+1:1;s.seen=now;return 40+20*Math.min(6,s.streak-1);}

// What is kept between visits; anything odd in storage falls back to a clean value.
const HANDLES=new Set(PRODUCTS.map(p=>p.handle)),int=(v,max=1e9)=>Number.isFinite(v)&&v>0?Math.min(max,Math.round(v)):0;
export const cleanName=t=>String(t??'').replace(/[^\p{L}\p{N} _.-]/gu,'').trim().slice(0,16);
export function load(d={}){if(!d||typeof d!=='object')d={};
 const s={best:int(d.best),days:int(d.days),target:TARGETS.includes(d.target)?d.target:15,hats:[...new Set(Array.isArray(d.hats)?d.hats:[])].filter(i=>BEANIES[i]),paint:0,xp:int(d.xp),orders:int(d.orders),hood:0,horn:0,next:int(d.next)%MISSIONS.length,missions:[],album:[...new Set(Array.isArray(d.album)?d.album:[])].filter(h=>HANDLES.has(h)),seen:int(d.seen),gfx:[0,1,2,3].includes(d.gfx)?d.gfx:-1,auto:[0,1,2,3].includes(d.auto)?d.auto:-1,streak:int(d.streak,9999),name:cleanName(d.name),wallet:int(d.wallet),own:[0,...[1,2,3,4].filter(i=>Array.isArray(d.own)&&d.own.includes(i))],ride:0,gear:[],fuel:[],crate:d.crate===undefined?100:int(d.crate,100),heroes:[...new Set(Array.isArray(d.heroes)?d.heroes:[])].filter(h=>h==='custom'||HEROES.some(q=>q.id===h&&q.price)),boss:d.boss===true,hero:'pilot',custom:cleanCustom(d.custom),race:{open:int(d.race?.open,3),d:int(d.race?.d),paid:[0,1,2,3].map(i=>int(d.race?.paid?.[i],999)),wins:[0,1,2,3].map(i=>int(d.race?.wins?.[i]))},golds:int(d.golds),quick:{d:int(d.quick?.d),money:int(d.quick?.money),marks:/^[gl]{0,6}$/.test(d.quick?.marks)?d.quick.marks:'',medal:0},wear:{top:'',legs:''}};
 // The first workshop had one bike and four parts.
 const old=Array.isArray(d.gear)?d.gear:[Array.isArray(d.parts)?d.parts:[]];s.gear=BIKES.map((_,b)=>[0,1,2,3,4,5].map(i=>int(old[b]?.[i],most(b,i))));s.fuel=BIKES.map((B,b)=>Number.isFinite(d.fuel?.[b])?Math.max(0,Math.min(B.litres,d.fuel[b])):B.litres);if(s.own.includes(d.ride))s.ride=d.ride;
 s.quick.medal=medal(s.quick.marks);for(const k of ['top','legs'])if(closet(s.album,k).includes(d.wear?.[k]))s.wear[k]=d.wear[k];
 s.base=d.base===1?1:0;s.talkVoice=d.talkVoice===true;s.pins=(Array.isArray(d.pins)?d.pins:[]).filter(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)).slice(-8).map(p=>({x:p.x,z:p.z,name:cleanName(p.name)||'مكاني'}));s.view=d.view===1?1:0;const n=level(s.xp).n;if(PAINTS[d.paint]?.need<=s.hats.length)s.paint=d.paint;if(has(s,d.hero,n))s.hero=d.hero;else if(s.boss)s.hero='dom';if(HOODS[d.hood]?.need<=n)s.hood=d.hood;if(HORNS[d.horn]?.need<=n)s.horn=d.horn;
 for(const m of Array.isArray(d.missions)?d.missions.slice(0,3):[])if(MISSIONS[m?.id]&&!s.missions.some(q=>MISSIONS[q.id].on===MISSIONS[m.id].on))s.missions.push({id:m.id,n:int(m.n,MISSIONS[m.id].n-1)});
 return deal(s);}

// Friend challenge: the same orders (seed) and target for both; the score to beat travels in the link. Friendly, not tamper-proof.
export const dice=seed=>{let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
export const pack=c=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([c.name,c.money,c.done,c.target,c.seed,c.kit||STOCK,3,c.base?1:0])))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
// Links from before the new prices or before Shubar are refused: their scores cannot be compared.
const fairKit=k=>{const b=int(k?.[0],BIKES.length-1);return STOCK.map((_,i)=>!i?b:int(k?.[i],i>6?1:most(b,i-1)));};
export function unpack(t){try{const [name,money,done,target,seed,kit,v,base]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));if(v!==3||!TARGETS.includes(target)&&target!==QUICK||!int(seed,2**32)||!int(money,1e6)||!int(done,999))return null;return {name:cleanName(name)||'صاحبك',money:int(money,1e6),done:int(done,999),target,seed:int(seed,2**32),kit:fairKit(kit),base:base===1?1:0};}catch{return null;}}

// FANDOM stickers on the road; drawn in drops.js.
export const MAX=45;
// Places for the rows. Pure: gives [{x,z,row}] for the round through the stops and back.
export function layout(stops,r=Math.random){const out=[];let at=STORE,row=0;
 for(const s of [...stops,STORE]){const p=route(at,s).points;at=s;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=Math.hypot(b.x-a.x,b.z-a.z);if(l<70)continue;const dx=(b.x-a.x)/l,dz=(b.z-a.z)/l,w=Math.abs(dx)>.5?(ZS.find(q=>Math.abs(q.z-a.z)<1)?.w||12)*.2:2.6;
  for(let d=40+r()*60;d<l-40;d+=200+r()*160){const five=[];for(let k=0;k<5;k++){const x=a.x+dx*(d+k*4.5)-dz*w,z=a.z+dz*(d+k*4.5)+dx*w;if(!onRoad(x,z)||onMedian(x,z)||NEAR.props(x,z).some(q=>Math.abs(q.x-x)<q.hx+1.1&&Math.abs(q.z-z)<q.hz+1.1)||out.some(q=>Math.hypot(q.x-x,q.z-z)<3))break;five.push({x,z,row,got:false});}if(five.length===5&&out.length<=MAX-5){out.push(...five);row++;}}}}
 return out;}
