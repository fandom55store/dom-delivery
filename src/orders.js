// The working day: target, batches from the office, orders, scoring. Customers are made up; products and prices are the store's.
import {SHELF} from './products.js';
import {SPOTS,HOMES,STORE,CROSSING,ZS,GEISH,BAHR,SAID,route,baseAt} from './map.js';
export const TARGETS=[10,15,20,0];// 0 = open day
export const HOURS={from:10,to:24};
const BOYS='يوسف عمر كريم زياد مازن أدهم أحمد محمود مصطفى إسلام حسام طارق شريف هشام وليد باسم رامي سيف ياسين حمزة علي عبدالله خالد مروان آدم نادر تامر عمار بلال أنس معاذ فارس مينا بيشوي كيرلس جورج فادي مارك إبراهيم سامح'.split(' ');
const GIRLS='ملك سلمى نور حبيبة جنى فريدة مريم سارة هنا ياسمين آية منة روان بسنت ندى رنا شهد دينا هاجر إسراء أميرة رحمة ليلى تقى ميار لوجين نورهان إيمان مارينا كارولين مونيكا ساندي فرح ريم يارا هدير'.split(' ');
const LAST='الشناوي البنا الديب النجار الخولي شاهين مراد فؤاد الجندي حسن زهران سالم العشري درويش البدري رزق نصار عوض الشافعي حلمي صبري غالي الصاوي منصور جابر العدوي فهمي'.split(' ');
export const NOTES=['كلمني لما توصل تحت العمارة.','الدور التالت، والأسانسير شغال.','لو مردتش كلّم البواب، هو عارف.','هنزل أستلم أنا، متطلعش.','المقاس لارج، راجعه معايا قبل ما تمشي.','معايا المبلغ بالظبط.','ممكن فكة 200؟','الباب اللي جنب الصيدلية.','العمارة اللي تحتها المخبز.','الأوردر هدية، خلّي الفاتورة معاك.','لو وصلت بدري استناني دقيقتين.','الجرس مش شغال، رنّ على الموبايل.','سيب العلبة مقفولة لو سمحت.','في الدور الأرضي على اليمين.','عايز أشوف الخامة قبل الدفع.','أنا في الشغل، أخويا هيستلم مكاني.','العمارة لونها بيج وبلكوناتها خضرا.','ادخل من الشارع الجانبي أسهل.'];
const VNOTES=['البيت اللي جنب دوّار العمدة.','اسأل أي حد في الشارع، كلهم عارفيني.','الباب الأزرق اللي قدامه دكة.','البيت اللي فوقه برج حمام.','لو مفيش حد خبّط على بيت خالتي جنبنا.','خد بالك من البط وانت داخل.','هستناك عند الترعة لو تهت.','البيت اللي جنب المخبز البلدي.','المقاس لارج، راجعه معايا قبل ما تمشي.','معايا المبلغ بالظبط.','ادخل من حارة السوق أسهل.','الأوردر هدية لأخويا، متقولوش.'];
// Special jobs; bonus is paid on top of the fee when the job is done properly.
export const JOBS={
 plain:{title:'',how:'',bonus:0},
 guess:{title:'العنوان بالوصف',how:'الزبون هيوصفلك المكان في الشات. السهم معاك لو تهت.',bonus:20},
 steady:{title:'هدية قابلة للكسر',how:'وصّل العلبة سليمة 90% على الأقل. أي خبطة محسوبة بالضعف.',bonus:25},
 tuk:{title:'الزبون راكب توك توك',how:'الحقه وامشي جنبه لحد ما ياخد العلبة.',bonus:20},
 zaffa:{title:'هدية العريس في الزفة',how:'الحق عربية العروسة في شارع البحر وزمّر معاها 5 مرات.',bonus:25},
 train:{title:'سابق القطر',how:'وصّل المزلقان قبل ما القطر يعدّي. الوقت بيبدأ لما تختار الأوردر.',bonus:30}};
const TURN=['guess','tuk','steady','train','zaffa','steady','tuk'];
const any=(a,r)=>a[Math.floor(r()*a.length)],gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
// What people really put together: one main piece, then a small thing or two. n = how many of it.
const MAIN=[['tee',44],['hoodie',20],['pants',9],['sweat',5],['knit',4],['jacket',3],['jeans',4],['lamp',5],['cap',6]],MORE={tee:['tee','pants','cap','socks','sticker','key'],hoodie:['pants','cap','socks','sticker','tee'],pants:['tee','socks','hoodie'],sweat:['pants','cap','socks'],knit:['jeans','cap'],jacket:['tee','pants','cap'],jeans:['tee','knit','socks'],lamp:['sticker','key','tee'],cap:['cap','tee','socks','key']};
export function basket(r=Math.random,seen=new Set()){
 let q=r()*MAIN.reduce((s,m)=>s+m[1],0),type='tee';for(const [k,w] of MAIN){if((q-=w)<0){type=k;break;}}
 const items=[],add=t=>{const free=SHELF[t].filter(p=>!seen.has(p.handle)&&!items.some(i=>i.handle===p.handle)),p=any(free.length?free:SHELF[t],r);if(items.some(i=>i.handle===p.handle))return;seen.add(p.handle);items.push({...p,n:t==='sticker'?2+Math.floor(r()*5):t==='socks'?1+Math.floor(r()*3):1});};
 add(type);if(r()<.58)add(any(MORE[type],r));if(items.length>1&&r()<.4)add(any(MORE[type],r));return items;}
export const total=items=>items.reduce((s,p)=>s+p.price*p.n,0);
export const pieces=items=>items.reduce((s,p)=>s+p.n,0);

export const newDay=(target,seed=0)=>({target,seed,seconds:target?target*110:2300,time:0,batch:0,done:0,late:0,cash:0,names:new Set(),places:new Set(),goods:new Set()});
export const hour=d=>Math.min(HOURS.to,HOURS.from+(HOURS.to-HOURS.from)*d.time/d.seconds);
export const closed=d=>d.time>=d.seconds;
export const reached=d=>d.target>0&&d.done>=d.target;
// As many orders as the box holds (day.cap, 3 at first); the last trips shrink so the target is met exactly (10 = 3+3+2+2).
export const tripSize=d=>{const cap=d.cap||3,left=d.target?d.target-d.done:cap;return left<=0?cap:left===cap+1&&cap>2?cap-1:Math.min(cap,left);};
// What the office pays DOM for the way: 15 around the corner, 20 to 30 across town, 70 to 80 between Tanta and Shubar.
export const shipping=metres=>Math.min(80,15+Math.floor(metres/420)*5);
export function makeBatch(day,r=Math.random){
 // Orders stay in the town of the office in use; every fourth load goes over to the other one (not in the challenge of the day).
 const k=++day.batch,size=tripSize(day),here=baseAt(STORE.z),far=!day.quick&&k%4===3,town=far?1-here:here,inTown=s=>baseAt(s.z)===town;day.trip=far?town?'shubar':'tanta':'';
 let job=TURN[(k-1)%TURN.length];if(job==='zaffa'&&hour(day)<16)job='steady';if((town||far)&&job!=='guess'&&job!=='steady')job=k%2?'guess':'steady';
 const kinds=Array(size).fill('plain');kinds[size-1]=job;if(size>=3&&k%3===0&&job!=='guess')kinds[0]='guess';
 const fresh=(list,ok)=>{const a=list.filter(s=>!day.places.has(s.name)&&ok(s));return a;},take=s=>{day.places.add(s.name);return {...s};};
 if(day.places.size>HOMES.length*.7)day.places.clear();
 // One side of the city per trip, further away as the day goes on.
 const reach=520+k*170,pool=fresh(HOMES,s=>inTown(s)&&(far||gap(s,STORE)>150&&gap(s,STORE)<reach)),hub=job==='train'?CROSSING:k%5===4&&!town&&!far?any(HOMES.filter(s=>inTown(s)&&s.z<-2900),r):any(pool.length?pool:HOMES.filter(inTown),r);
 const orders=kinds.map(kind=>{let to;
  if(kind==='train')to={...CROSSING};
  else if(kind==='tuk'){const row=r()<.5?GEISH:SAID;to={name:'توك توك في '+ZS[row].name,area:'وسط البلد',x:-200,z:ZS[row].z,row,moving:true};}
  else if(kind==='zaffa')to={name:'زفة شارع البحر',area:'وسط البلد',x:-200,z:ZS[BAHR].z,row:BAHR,moving:true};
  else if(kind==='guess'){let a=fresh(SPOTS,s=>inTown(s)&&gap(s,STORE)>130&&gap(s,hub)<900);if(!a.length)a=SPOTS.filter(s=>inTown(s)&&gap(s,STORE)>130);to=take(any(a.sort((p,q)=>gap(p,hub)-gap(q,hub)).slice(0,3),r));}
  else{let a=fresh(HOMES,s=>inTown(s)&&gap(s,hub)<380&&gap(s,STORE)>130);if(!a.length)a=fresh(HOMES,inTown);if(!a.length)a=HOMES.filter(inTown);to=take(any(a,r));}
  const female=kind!=='zaffa'&&r()<.5;let first,name;do{first=any(female?GIRLS:BOYS,r);name=first+' '+any(LAST,r);}while(day.names.has(name)||[...day.names].slice(-4).some(n=>n.split(' ')[0]===first));day.names.add(name);
  const items=basket(r,day.goods);return {kind,female,first,name,note:any(town?VNOTES:NOTES,r),to,items,total:total(items),length:to.moving?420:route(STORE,to).length};});
 // Nearest first, then the next nearest from there: the times allow for the whole round.
 const out=[];let at=STORE,sum=0;while(orders.length){const way=orders.map(o=>o.to.moving?420:route(at,o.to).length),i=way.indexOf(Math.min(...way)),o=orders.splice(i,1)[0];sum+=way[i];
  const id=out.length;out.push(Object.assign(o,{id,fee:shipping(o.length),limit:Math.round((sum/9+34+id*10+(o.kind==='guess'?15:0))*Math.max(.82,1-.02*(k-1)))}));if(!o.to.moving)at=o.to;}
 return out;}
export const ready=o=>Object.assign(o,{time:0,health:100,status:'bag',hold:0,beeps:0,go:false});
// Delivery result: tip needs time left and an undamaged parcel; a late or battered order still pays the fee.
export function settle(o){const left=Math.max(0,1-o.time/o.limit),late=o.time>o.limit,h=Math.max(0,o.health)/100;
 const tip=late?0:Math.round((4+12*Math.min(1,left*1.6))*h*h/5)*5;
 const bonus=late||o.kind==='steady'&&h<.9?0:JOBS[o.kind]?.bonus||0;
 const stars=Math.max(1,Math.min(5,Math.round((late?2.4:3.6+Math.min(1,left*2.4)*1.4)-(1-h)*3)));return {tip,stars,late,bonus,pay:o.fee+tip+bonus};}
