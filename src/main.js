// Game shell: scene, camera, input, HUD and the working day. Rules live in logic.js, orders.js and map.js.
import * as T from 'three';
import {XS,ZS,CW,NEAR,CLOCK,STORE,SPANS,ROWS,BLOCKS,AREAS,LIMIT,RAIL,CANAL,newBike,stepBike,push,hit,route,onRoad,settle,ready,JOBS,BEANIES,PAINTS,CROSSING,TARGETS,newDay,makeBatch,hour,closed,reached,tripSize,pieces,XP,level,title,HOODS,HORNS,MISSIONS,opens,nextOpen,count as countUp,boost,daily,load,dice,pack,unpack,cleanName} from './logic.js';
import {PRODUCTS} from './products.js';
import {makeDrops} from './drops.js';
import {makeCity} from './city.js';
import {makeTraffic} from './traffic.js';
import {figure} from './people.js';
import {makeRider} from './rider.js';
import {Kit} from './mesh.js';
import {sound} from './audio.js';
import {QUICK,MEDALS,PARTS,BIKES,STOCK,quickSeed,grid,finishQuick,today,kitOf,tune as fit,shield,price,buy,buyBike,most,capacity,bars,mend,LITRE,PUMP} from './progress.js';
import {HEROES,cast,HEADS,HATS,INKS,CUSTOM,has,buyHero,heroOf,cleanCustom,isOwner} from './heroes.js';
import {Race,RACES,COURSE,prize,raceXp} from './race.js';
import {makeRaceView} from './raceview.js';
import {makeBoss} from './boss.js';
import {voice} from './voice.js';
import {PUMPS,BASES,setBase,baseAt,snap,area as areaOf} from './map.js';
import {look as lookOf,closet} from './dress.js';
import {Law,HIDE} from './law.js';
import {makePolice} from './police.js';
import {makeRunner} from './foot.js';
import {CAN,LEND} from './bikes.js';
import {stepFoot,kerb} from './logic.js';
import {makeBrawl} from './brawl.js';
import {makeShops} from './shops.js';
import {SIDE,sideJobs,stepJob} from './jobs.js';
import {makeStreet} from './street.js';
const $=s=>document.querySelector(s),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),num=n=>Math.round(n).toLocaleString('en-US'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clock=s=>{const a=Math.max(0,Math.ceil(s));return Math.floor(a/60)+':'+String(a%60).padStart(2,'0');};
import {DESK,MOOD,deskKind,deskLine,Talk,excuse} from './talk.js';
const save=load((()=>{try{return JSON.parse(localStorage.getItem('dom-delivery')||'{}');}catch{return {};}})());
// A friend's challenge arrives in the address (?c=...).
let rival=unpack(new URLSearchParams(location.search).get('c')||'');
const keep=()=>{try{localStorage.setItem('dom-delivery',JSON.stringify(save));}catch{}};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(pointer: coarse)').matches;if(touch)document.body.classList.add('touch');

let renderer;try{renderer=new T.WebGLRenderer({canvas:$('#view'),antialias:!touch,powerPreference:'high-performance'});}catch(e){document.body.classList.add('ready');$('#nogl').hidden=false;throw e;}
const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.2,490);scene.fog=new T.Fog(new T.Color().setRGB(.55,.23,.21),60,400);
// Phones: plain shadow edges, and the shadows are drawn every other frame (see frame()). Both cost little to the eye and a lot to the battery.
renderer.shadowMap.enabled=true;renderer.shadowMap.type=touch?T.PCFShadowMap:T.PCFSoftShadowMap;if(touch)renderer.shadowMap.autoUpdate=false;
const hemi=new T.HemisphereLight();scene.add(hemi);
const sun=new T.DirectionalLight(0xffb27a,2.7);Object.assign(sun.shadow.camera,{near:5,far:190});sun.shadow.bias=-.0012;sun.shadow.normalBias=.14;scene.add(sun,sun.target);
const city=makeCity(scene),traffic=makeTraffic(scene),rider=makeRider(),life=city.life;scene.add(rider.root);dress();life.hats(new Set(save.hats));
function dress(){rider.dress(HOODS[save.hood],lookOf(save.wear.top),lookOf(save.wear.legs));}
const runner=makeRunner(scene);
const boss=makeBoss(scene,rider.skull),bossOut=()=>save.hero!=='dom';// he cannot hand the load to himself
const raceView=makeRaceView(scene,city.mats),police=makePolice(scene,city.mats),street=makeStreet(scene,city.mats,traffic),drops=makeDrops(scene),law=new Law(),brawl=makeBrawl(scene,street.bubbles,3,4,traffic.seat),shops=makeShops(scene,city.mats.plain,city.shopNames,city.shopSlots);
const wedding=traffic.cars.find(c=>c.type==='wedding');

// Soft patch under the bike for the light setting, where the sun casts no shadows.
const patch=new T.Mesh(new T.PlaneGeometry(2.9,1.5).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,4,32,32,32);r.addColorStop(0,'rgba(12,6,18,.75)');r.addColorStop(1,'rgba(12,6,18,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c);})()}));scene.add(patch);

// Destination markers: ring, light column and a waving customer. One per order, then the office and the petrol station.
const HOME='#fff0c8',COLORS=['#b68af6','#ffb46b','#7fe0c0','#ff9ec4','#8fc7ff','#ffe07a',HOME,'#ff8d6b'],HQ=6,GAS=7,nearest=(list,v)=>list.reduce((a,x)=>Math.abs(x-v)<Math.abs(a-v)?x:a);
const ringGeo=new T.RingGeometry(3.1,3.7,40).rotateX(-Math.PI/2),colGeo=new T.CylinderGeometry(3.4,3.4,26,28,1,true).translate(0,13,0);
const fade=(()=>{const c=document.createElement('canvas');c.width=4;c.height=64;const g=c.getContext('2d'),l=g.createLinearGradient(0,0,0,64);l.addColorStop(0,'#000');l.addColorStop(1,'#fff');g.fillStyle=l;g.fillRect(0,0,4,64);return new T.CanvasTexture(c);})();
const marks=COLORS.map(color=>{
 const g=new T.Group(),beam=new T.MeshBasicMaterial({color,alphaMap:fade,transparent:true,opacity:.4,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,fog:false});
 const ring=new T.Mesh(ringGeo,new T.MeshBasicMaterial({color,transparent:true,opacity:.9,depthWrite:false,fog:false})),man=new T.Group();ring.position.y=.24;g.add(ring,new T.Mesh(colGeo,beam),man);scene.add(g);return {g,beam,man,ring};});
const chevGeo=(()=>{const k=new Kit(),n=[0,1,0];k.quad([0,0,1],[.9,0,0],[.2,0,0],[-.7,0,1],n,null,'#fff').quad([.9,0,0],[0,0,-1],[-.7,0,-1],[.2,0,0],n,null,'#fff');return k.build();})();
const CHEV=16,chev=new T.InstancedMesh(chevGeo,new T.MeshBasicMaterial({transparent:true,opacity:.85,depthWrite:false,side:T.DoubleSide,fog:false}),CHEV),tmp=new T.Object3D();chev.frustumCulled=false;scene.add(chev);

// State.
const OFFICE={to:STORE,kind:'office'};
let lastLine=null;// Challenges are ridden on an equal bike: the factory one, or the one the friend had.
const kit=()=>day.kit||kitOf(save);let card=null,banked=0,from='menu',crate=save.crate,detour=null,due=0,lowTold=false,race=null,seeB=save.ride,seeH=null,lostNow=0;
// Fuel and the state of the box belong to the save, except on the equal bike of a challenge.
const mine=()=>!day.kit,cash=()=>Math.floor(save.wallet+money-banked-due),paintOfBike=i=>save.paint?PAINTS[save.paint]:BIKES[i],fresh=()=>({xp:0,drops:0,pieces2:0,fines:0,crashes:0,near:0,stars:[],tips:0,fees:0,bonus:0,hats:0,cod:0,pieces:0,fuel:0,mend:0,lost:0});
function stash(){if(race)return;mount();settleFuel();if(bike.fuel!==undefined){if(mine())save.fuel[save.ride]=bike.fuel;else day.fuel=bike.fuel;}if(mine())save.crate=Math.ceil(crate);}
function equip(){const k=kit();fit(bike,k);bike.fuel=race?undefined:mine()?save.fuel[save.ride]:day.fuel??=bike.litres;wear(k);}
function wear(k=kitOf(save),hero=heroOf(save)){rider.bike(k[0],capacity(k),crate<=0);rider.paint(paintOfBike(k[0]));rider.hero(hero);}
function settleFuel(){if(!due)return 0;const c=Math.round(due);due=0;money-=c;stats.fuel+=c;return c;}
const bank=()=>{save.wallet=Math.max(0,save.wallet+money-banked);banked=money;};
const bubble=(x,c='')=>`<p class="${x.dom?'dom':'cust'}${c}"><b>${esc(x.name)}</b> ${x.typing?'<i class="dots" aria-hidden="true"></i>':esc(x.text)}</p>`;
const talk=new Talk({show(l){const el=$('#talk');el.hidden=!l;if(!l){lastLine=null;return;}if(!l.typing){l.ring?sound.ring():sound.message(l.dom);voice.say(l.text,{role:l.dom?'r':l.name===talk.desk||l.name==='المكتب'?'d':l.female?'f':'m',on:sound.on&&save.talkVoice===true});}el.innerHTML=(lastLine&&lastLine.dom!==l.dom?bubble(lastLine,' old'):'')+bubble(l);if(!l.typing)lastLine=l;}});
let mode='menu',day=newDay(save.target),orders=[],active=-1,bike=newBike(),time=0,money=0,wob=0,hop=0,hopV=0,way=null,wayT=0,camH=bike.h,stats,endIn=0,hint='',turnAt=null,smoke=0,doing=0,skyT=0,gateT=0,wail=0,dark=0,combo=0,roll=Math.random,bannerT=0,fallT=0,fallSide=1,snail=0,back=false,dashT=0,visor=0,trip=null,foot=null,pace=0;const banners=[],FALL=1.55;
const input={gas:0,brake:0,steer:0,boost:0},keys=new Set(),held=new Set(),goal=()=>detour||orders[active]||OFFICE,paintOf=()=>detour?.kind==='pin'?'#7ee0ff':detour?.kind==='side'?SIDE[detour.job.kind].color:COLORS[detour?GAS:active<0?HQ:active],markOf=i=>i===HQ?OFFICE:i===GAS?detour:orders[i],bagged=()=>orders.filter(o=>o.status==='bag');
const clock12=h=>{const m=Math.floor(h*60+.001),H=Math.floor(m/60)%24;return `${H%12||12}:${String(Math.floor(m%60/10)*10).padStart(2,'0')} ${H<12?'ص':'م'}`;};
// A customer who describes the place does not name it.
const label=o=>o.kind==='guess'?'مكان في '+o.to.area:o.to.name;
const count=()=>day.target?`${day.done} من ${day.target}`:`${day.done} أوردر`;
const light=()=>city.sky(hour(day),{hemi,sunLight:sun,fog:scene.fog});

// Screens.
function targets(){garage();drawQuick();$('#hero1').innerHTML=`الشخصية: <b>${esc(heroOf(save).name)}</b>`;graphics();$('#towns').innerHTML=BASES.map((b,i)=>`<button type="button" role="radio" aria-checked="${i===save.base}" data-b="${i}">${b.town}</button>`).join('');$('#targets').innerHTML=TARGETS.map(n=>`<button type="button" role="radio" aria-checked="${n===save.target}" data-t="${n}"><b>${n||'مفتوح'}</b><span>${n?'أوردر':'لحد ما تقفل'}</span></button>`).join('');$('#best').textContent=save.best?`أحسن يوم: ${num(save.best)} ج.م`:'';paints();}
function paints(){const n=save.hats.length;$('#hats').textContent=`${n} من ${BEANIES.length}`;$('#paints').innerHTML=PAINTS.map((p,i)=>`<button type="button" data-p="${i}" style="--p:${i?p.c:BIKES[seeB].c}" aria-pressed="${i===save.paint}" ${n<p.need?'disabled':''} aria-label="${i?p.name:'لون المكنة الأصلي'}${n<p.need?`، محتاج ${p.need} طواقي`:''}">${n<p.need?p.need:''}</button>`).join('');}
const slip=(o,i)=>`<li style="--c:${COLORS[i]}"><div class="who"><b>${esc(o.name)}</b><span>${o.to.moving?'متحرك':num(o.length)+' م'}</span></div><p class="to">${esc(label(o))}<span>${o.kind==='guess'?'':esc(o.to.area)}</span></p><ul>${o.items.map(p=>`<li><span dir="ltr">${p.n>1?p.n+' × ':''}${esc(p.title)}</span><i>${esc(p.kind)}</i><b>${num(p.price*p.n)}</b></li>`).join('')}</ul><div class="sum"><span>يدفع عند الاستلام</span><b>${num(o.total)} ج.م</b></div><div class="sum fee"><span>شحنك</span><b>${o.fee} ج.م</b></div>${o.kind==='plain'?`<p>${esc(o.note)}</p>`:`<p class="job"><b>${esc(JOBS[o.kind].title)}</b> ${esc(JOBS[o.kind].how)}</p>`}</li>`;
// XP: every gain goes through here. A new level opens things and gets its own banner; so does a finished mission.
function gain(n){if(!n)return;const a=level(save.xp).n;save.xp+=Math.round(n);stats&&(stats.xp+=Math.round(n));const b=level(save.xp).n;for(let k=a+1;k<=b;k++){const o=opens(k);banner(`مستوى ${k}`,o.length?'اتفتح: '+o.join(' و'):title(k));bike.energy=1;if(day&&!race)fit(bike,kit());}meterXp();keep();}
function mission(on,n=1){for(const d of countUp(save,on,n)){banner('مهمة خلصت',`${d.text}. +${d.xp} XP`);gain(d.xp);}}
function banner(a,b,bad){banners.push([a,b,bad]);}
function showBanner(dt){if((bannerT-=dt)>0)return;const el=$('#banner');if(!banners.length){el.className='';return;}if(el.className){el.className='';bannerT=.3;return;}const [a,b,bad]=banners.shift();el.innerHTML=`<b>${esc(a)}</b><span>${esc(b)}</span>`;el.className=bad?'show bad':'show';bannerT=2.8;if(!bad)sound.level();if(mode==='ride'&&!bad)life.confetti(bike.x,2.2,bike.z);}
function meterXp(){const l=level(save.xp);$('#xp span').textContent=`مستوى ${l.n}`+(combo>1?` · سلسلة ×${boost(combo).toFixed(1)}`:'');$('#xp i').style.transform=`scaleX(${(l.left/l.need).toFixed(3)})`;}
const tasks=()=>save.missions.map(q=>{const d=MISSIONS[q.id];return `<li><span>${d.text}</span><b>${q.n}/${d.n}</b><div><i style="transform:scaleX(${q.n/d.n})"></i></div></li>`;}).join('');
const swatches=(list,cur,now,key,unit)=>list.map((p,i)=>`<button type="button" data-p="${i}" ${p.c?`style="--p:${p.c}"`:''} aria-pressed="${i===cur}" ${now<p.need?'disabled':''} aria-label="${p.name}${now<p.need?`، محتاج ${unit} ${p.need}`:''}">${p.c?now<p.need?p.need:'':now<p.need?`${p.name} ${p.need}`:p.name}</button>`).join('');
function garage(){const l=level(save.xp),nx=nextOpen(l.n);$('#rank').innerHTML=`<b>مستوى ${l.n}</b><span>${title(l.n)}</span>`;$('#rankbar i').style.transform=`scaleX(${l.left/l.need})`;$('#rankinfo').textContent=`${num(l.left)} من ${num(l.need)} XP`+(nx?`. مستوى ${nx.n} بيفتح ${nx.what}`:'')+(save.streak>1?`. بتلعب ${save.streak} أيام ورا بعض`:'');$('#tasks').innerHTML=tasks();$('#hoods').innerHTML=swatches(HOODS,save.hood,l.n,'hood','مستوى');$('#horns').innerHTML=swatches(HORNS,save.horn,l.n,'horn','مستوى');$('#albumN').textContent=`${save.album.length} من ${PRODUCTS.length}`;
 $('#dare').hidden=!rival;if(rival)$('#dare').innerHTML=`<b>${esc(rival.name)} بيتحداك</b><span>عمل ${num(rival.money)} ج.م في ${rival.done} أوردر. نفس الأوردرات مستنياك.</span><button type="button" id="accept">اقبل التحدي</button>`;}
// The garage: workshop, wardrobe, colours and horn.
function drawGarage(){$('#cash2').textContent=num(save.wallet)+' ج.م';$('#equal').hidden=!day.kit||from!=='office';
 const B=BIKES[seeB],got=save.own.includes(seeB),k=got?[seeB,...save.gear[seeB],0,0]:[seeB,0,0,0,0,0,0,0,0];
 $('#bikes').innerHTML=BIKES.map((b,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===seeB}"><i style="background:${b.c}"></i><span>${b.name}</span><small>${i===save.ride?'معاك دلوقتي':save.own.includes(i)?'بتاعتك':num(b.price)+' ج.م'}</small></button>`).join('');
 $('#spec').innerHTML=`<p>${B.how}</p><dl>${bars(k).map(([n,v])=>`<div><dt>${n}</dt><dd><i style="transform:scaleX(${v.toFixed(2)})"></i></dd></div>`).join('')}</dl><p class="fine">بتشيل ${capacity(k)} أوردرات في الطلعة. تانك ${B.litres} لتر.</p>`;
 $('#takeBike').hidden=seeB===save.ride;$('#takeBike').disabled=!got&&save.wallet<B.price;$('#takeBike').textContent=got?`اركب ${B.name}`:save.wallet<B.price?`ناقصك ${num(B.price-save.wallet)} ج.م`:`اشتري ${B.name} بـ ${num(B.price)} ج.م`;$('#shopName').textContent=`تطوير ${B.name}`;$('#worksBox').hidden=!got;
 $('#works').innerHTML=PARTS.map((p,i)=>{const n=save.gear[seeB][i],c=price(save,i,seeB),top=most(seeB,i);return `<li><div><b>${p.name}</b><span>${p.how}</span><i class="pips" role="img" aria-label="درجة ${n} من ${top}">${Array.from({length:top},(_,k)=>k).map(k=>`<u class="${k<n?'on':''}"></u>`).join('')}</i></div><button type="button" data-i="${i}" ${!c||c>save.wallet?'disabled':''}>${c?num(c)+' ج.م':'كامل'}</button></li>`;}).join('');
 for(const [k,none] of [['top','الهودي'],['legs','البنطلون']]){const own=closet(save.album,k);$(k==='top'?'#tops':'#legss').innerHTML=['',...own].map(h=>{const l=lookOf(h);return `<button type="button" data-h="${h}" aria-pressed="${save.wear[k]===h}"><i style="background:${l?.c||(k==='top'?HOODS[save.hood].c:'#211d28')}"></i><span dir="auto">${l?esc(l.product.title):none}</span></button>`;}).join('');}
 const on=['top','legs'].map(k=>lookOf(save.wear[k])?.product).filter(Boolean);$('#closetTip').textContent=closet(save.album,'top').length+closet(save.album,'legs').length?'الشكل هنا تقريبي. شوف القطعة الحقيقية على الموقع.':'كل قطعة لبس توصّلها لزبون تقدر تلبسها.';$('#wearing').innerHTML=on.map(p=>`<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"><span dir="ltr">${esc(p.title)}</span><b>${num(p.price)} ج.م</b></a>`).join('');}
function drawQuick(){const q=save.quick,on=q.d===today()&&q.marks,n=new Date(),left=Math.ceil((new Date(n.getFullYear(),n.getMonth(),n.getDate()+1)-n)/36e5);$('#quickInfo').innerHTML=on?`<b>${q.medal?'ميدالية '+MEDALS[q.medal].name:'لسه من غير ميدالية'}</b><span class="marks">${grid(q.marks)}</span><span>${num(q.money)} ج.م. التحدي الجديد بعد ${left} ساعة</span>`:`<b>تحدي النهارده</b><span>6 أوردرات، نفسها لكل الناس وبنفس المكنة. سلّمهم كلهم في الميعاد تاخد الدهبية و${MEDALS[3].pay} ج.م.</span>`;$('#quickGo').textContent=on?'العب تاني':'تحدي النهارده';$('#golds').textContent=save.golds?`ميداليات دهبية: ${save.golds}`:'';$('#purse1').textContent=num(save.wallet)+' ج.م';}
const KINDS=[['tee','تيشرتات'],['hoodie','هوديز'],['sweat','سويت شيرت'],['pants','بناطيل'],['jeans','جينز'],['knit','تريكو'],['jacket','جواكت'],['cap','كابات'],['socks','شرابات'],['lamp','إضاءة'],['sticker','ستيكرات'],['key','ميداليات']];
function album(){const own=new Set(save.album);$('#shelf').innerHTML=KINDS.map(([k,name])=>{const all=PRODUCTS.filter(p=>p.type===k);if(!all.length)return '';const got=all.filter(p=>own.has(p.handle));return `<li><h3>${name}<b>${got.length} من ${all.length}</b></h3>${got.map(p=>`<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"><span dir="ltr">${esc(p.title)}</span><b>${num(p.price)} ج.م</b></a>`).join('')}${got.length<all.length?`<p>لسه ${all.length-got.length}</p>`:''}</li>`;}).join('');$('#albumlead').textContent=own.size?`وصّلت ${own.size} قطعة مختلفة من ${PRODUCTS.length}. دوس على أي قطعة تشوفها على الموقع.`:'كل قطعة توصّلها لزبون بتتضاف هنا. دي منتجات حقيقية من محل FANDOM.';show('album');}
// The link carries name, score, target and the seed of the day.
async function share(){const name=cleanName($('#nick').value);save.name=name;keep();const u=new URL(location.href);u.hash='';u.search='?c='+pack({name:name||'صاحبك',money:Math.max(1,Math.round(money)),done:Math.max(1,day.done),target:day.target,seed:day.seed,kit:kit(),base:day.base});const text=day.quick?`تحدي دليفري DOM ${new Date().toLocaleDateString('en-GB',{day:'numeric',month:'numeric'})}\n${grid(day.marks)}\n${num(money)} ج.م. وريني هتعمل كام!`:`عملت ${num(money)} ج.م في دليفري DOM. وريني هتعمل كام بنفس الأوردرات!`;
 try{if(navigator.share&&touch){await navigator.share({text,url:u.href});return;}await navigator.clipboard.writeText(text+' '+u.href);$('#share').textContent='اللينك اتنسخ';}catch(e){if(e.name==='AbortError')return;$('#link').hidden=false;$('#link').value=u.href;$('#link').select();}}
// The office: hand over a load, or close the day. After the target it asks before giving more.
function office(){
 const hit=reached(day)&&!day.extra;stash();detour=null;bike=Object.assign(newBike(),{energy:Math.max(.5,bike.energy)});equip();day.cap=capacity(kit());bank();keep();camH=bike.h;way=null;wayT=0;wob=hop=hopV=0;active=-1;talk.reset();
 if(hit)orders=[];else{orders=makeBatch(day,roll).map(ready);for(const o of orders)if(o.to.moving){o.car=traffic.cars.find(c=>o.kind==='zaffa'?c===wedding:c.type==='tuk'&&c.street===o.to.row&&!c.job);Object.assign(o.car,{job:true,x:clamp(o.car.x,-400,400)});o.to.x=o.car.x;o.to.z=o.car.z;}}
 street.stop();brawl.clear();if(hit){law.clear();drops.clear();}else{const stops=orders.filter(o=>!o.to.moving).map(o=>o.to);drops.set(stops);law.batch(orders.filter(o=>!o.to.moving).map(o=>o.to));police.place(law.sites);}
 place();$('#trip').textContent=hit?'التارجت خلص':`رحلة ${day.batch}`;$('#when').textContent=clock12(hour(day));$('#tasks2').innerHTML=tasks();meterXp();$('#progress').textContent=hit?`سلّمت ${day.done} أوردر. تقفل اليوم، ولا تكمّل شغل؟`:`سلّمت ${count()}. ${bossOut()?'DOM نازلك بـ ':'معاك '}${orders.length===1?'أوردر واحد':orders.length===2?'أوردرين':orders.length+' أوردرات'} في الرحلة دي.`;
 $('#slips').innerHTML=orders.map(slip).join('');$('#plan').hidden=hit;$('#load').textContent=hit?'كمّل شغل':'حمّل واطلع';$('#load').classList.toggle('main',!hit);$('#close').classList.toggle('main',hit);$('#close').hidden=!day.done&&!stats.lost;fixBox();{const t=trip,k=deskKind({crate,hit,first:!t,crashes:t?stats.crashes-t.crashes:0,fines:t?stats.fines-t.fines:0,late:t&&day.marks.slice(t.marks).includes('l'),done:t?day.marks.length-t.marks:0});speak(k,k==='broken'?day.broke||1:1);boss.send(!hit,MOOD[k]);}fallT=0;show('office');if(!hit)plan($('#plan'));light();}
function speak(k,n=1){$('#say').dataset.mood=MOOD[k]||'ok';$('#say b').textContent=bossOut()?'DOM':'المكتب';const line=deskLine(k,n);$('#say p').textContent=line;voice.say(line,{role:'d',on:sound.on&&save.talkVoice===true});}
// The box wears with every knock. Mending is cheap while it is only bruised; a broken one carries nothing.
function fixBox(){const c=mend(crate),bad=crate<=0;$('#box').hidden=crate>90;$('#boxState').textContent=bad?'الصندوق اتكسر. لازم يتصلح قبل ما تشيل أوردرات.':`حالة الصندوق ${Math.round(crate)}%`;$('#fix').textContent=`صلّح بـ ${num(Math.min(c,Math.max(0,cash())))} ج.م`;$('#load').disabled=bad&&!$('#plan').hidden;}
function place(){marks.forEach((m,i)=>{const o=markOf(i);if(!o){m.g.visible=false;return;}const {x,z}=o.to,r=ZS.find(r=>Math.abs(z-r.z)<r.w/2);m.g.position.set(x,0,z);m.man.visible=i<HQ&&!o.to.moving;if(m.man.visible&&m.who!==o){m.who=o;m.fig=figure(o.female,day.batch+i);m.man.clear().add(m.fig.g);}m.man.position.set(r?0:Math.sign(x-nearest(XS,x))*2.6,.16,r?Math.sign(z-r.z)*2.6:0);});}
function show(m){
 mode=m;document.body.dataset.mode=m;if(m==='menu'||m==='done')wake(false);for(const p of ['menu','office','pause','done','album','garage','races','result','heroes'])$('#'+p).hidden=m!==p;$('#chart').hidden=true;$('#hud').hidden=m!=='ride'&&m!=='pause';keys.clear();held.clear();document.querySelectorAll('.pad').forEach(p=>p.classList.remove('on'));
 const f={menu:'#go',pause:'#resume',done:'#again',office:'#office .main',album:'#back',garage:'#leave',races:'#races .main',result:'#rerun',heroes:'#leave2'}[m];if(f){$(f).focus({preventScroll:true});$('#'+m).scrollTop=0;}else document.activeElement?.blur();}
let town=0;
// The nearer office takes over when a load is finished, so nobody rides back over the fields for nothing.
function rebase(){if(day.quick)return;setBase(baseAt(bike.z));place();}
function start(target=save.target,dared=null,quick=0){tips=0;trickKind=null;trip=null;if(TARGETS.includes(target)&&!dared)save.target=target;if(dared?.seed===quickSeed()&&dared.target===QUICK)quick=today();banked=0;const seed=quick?quickSeed(quick):dared?.seed||1+Math.floor(Math.random()*4e9);day=newDay(target,seed);day.rival=dared;day.quick=quick;day.marks='';day.base=quick?0:dared?dared.base:save.base;day.kit=quick?STOCK:dared?.kit||null;setBase(quick?0:dared?dared.base:save.base);town=baseAt(STORE.z);day.side=quick||dared?[]:sideJobs(seed,STORE);roll=dice(seed);money=0;combo=0;law.count=0;stats=fresh();due=0;lowTold=false;bike=newBike();crate=mine()?save.crate:100;talk.me=heroOf(save).name;talk.desk=bossOut()?'DOM':'';endIn=0;city.trainX=null;sound.start();const d=daily(save);if(d){banner(save.streak>1?`يوم ${save.streak} ورا بعض`:'بونص أول مشوار النهارده',`+${d} XP`);gain(d);}keep();office();}
function ride(){
 if(reached(day)&&!day.extra){day.extra=true;office();return;}
 sound.start();trip={crashes:stats.crashes,fines:stats.fines,marks:day.marks.length};show('ride');active=0;orders.forEach(o=>{o.called=o.hot=o.close=false;o.best=Infinity;});talk.hi=hour(day)<12?'صباح الخير':hour(day)<17?'أهلًا':'مساء الخير';drawOrders();talk.office(day.trip||'out');ringUp();}
// Each order opens with its own chat, once.
function ringUp(){const o=orders[active];if(!o)return;o.best=Infinity;if(o.kind==='train'&&!o.go){o.go=true;o.limit=Math.round(route(bike,o.to).length/10+24);o.time=0;}if(o.status==='bag'&&!o.called){o.called=true;talk.call(o);}}
const stars=n=>Array.from({length:5},(_,i)=>`<i class="${i<n?'on':''}">★</i>`).join('');
function finish(){
 if(mode==='done')return;for(const c of traffic.cars)c.job=false;city.trainX=null;street.stop();brawl.clear();law.clear();city.dark=dark=0;talk.reset();sound.engine(0,0,false);sound.around(0,0);stash();detour=null;const n=stats.stars.length,avg=n?stats.stars.reduce((a,b)=>a+b,0)/n:0,record=money>save.best,q=day.quick?finishQuick(save,day.quick,money,day.marks):null;bank();if(q?.paid)gain(q.paid);drops.clear();setBase(save.base);if(record)save.best=money;if(n)save.days++;keep();bike=newBike();camH=bike.h;show('done');
 $('#medal').hidden=!q;if(q)$('#medal').innerHTML=`<b>${q.medal?'ميدالية '+MEDALS[q.medal].name:'المرة دي من غير ميدالية'}</b><span class="marks">${grid(day.marks)}</span>${q.paid?`<span>جايزة ${q.paid} ج.م و${q.paid} XP</span>`:''}${q.better||!save.quick.medal?'':`<span>أحسن نتيجة ليك النهارده: ${num(save.quick.money)} ج.م</span>`}`;
 $('#purse').textContent=num(save.wallet);const can=PARTS.filter((p,i)=>price(save,i)&&price(save,i)<=save.wallet);$('#canbuy').textContent=can.length?`تقدر تطوّر ${can[0].name} دلوقتي`:'';
 $('#sumup').textContent=day.target?reached(day)?`حققت التارجت: ${day.done} ${day.done>10?'أوردر':'أوردرات'}`:`سلّمت ${day.done} من ${day.target} أوردر`:`سلّمت ${day.done} أوردر`;
 $('#earned').textContent=num(money);$('#stars').hidden=!n;$('#stars').innerHTML=stars(Math.round(avg));$('#stars').setAttribute('aria-label',`التقييم ${avg.toFixed(1)} من 5`);$('#record').hidden=!record;
 $('#bill').innerHTML=[['توصيل',num(stats.fees)+' ج.م'],['بقشيش',num(stats.tips)+' ج.م'],['مهام خاصة',num(stats.bonus)+' ج.م'],['حصّلته للمكتب',num(stats.cod)+' ج.م'],['قطع اتسلّمت',num(stats.pieces)],['بنزين','-'+num(stats.fuel)+' ج.م'],['تصليح الصندوق','-'+num(stats.mend)+' ج.م'],['مخالفات','-'+num(stats.fines)+' ج.م'],['أوردرات ضاعت',stats.lost],['ستيكرات',stats.drops],['قطع جديدة في الألبوم',stats.pieces2],['خبطات',stats.crashes],['XP اليوم','+'+num(stats.xp)]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
 const l=level(save.xp);$('#rank2').textContent=`مستوى ${l.n}، ${title(l.n)}. ${num(l.need-l.left)} XP على اللي بعده.`;const v=day.rival;$('#versus').hidden=!v||!n;if(v){const d=money-v.money;$('#versus').textContent=d>0?`كسبت ${v.name} بفرق ${num(d)} ج.م`:d<0?`${v.name} لسه سابقك بـ ${num(-d)} ج.م`:`تعادل مع ${v.name}!`;if(d>0&&n)rival=null;}$('#challenge').hidden=!n;$('#nick').value=save.name;$('#share').textContent=day.quick?'ابعت نتيجتك':'اتحدى صاحبك';$('#link').hidden=true;
 const p=stats.last;$('#shop').hidden=!p;if(p){$('#shop').href=p.url;$('#shop span').textContent=p.title;}}
let toastT;function toast(t,kind=''){const el=$('#toast');el.textContent=t;el.className='show '+kind;clearTimeout(toastT);toastT=setTimeout(()=>el.className='',2600);}

// HUD.
function drawOrders(){
 $('#orders').classList.toggle('many',orders.length>3);$('#orders').innerHTML=orders.map((o,i)=>`<button type="button" data-i="${i}" style="--c:${COLORS[i]}" class="${i===active&&o.status==='bag'?'on ':''}${o.status}" ${o.status==='bag'?'':'disabled'}><span class="row"><b>${esc(o.name)}</b><em></em></span><span class="place">${esc(label(o))}</span><span class="goods" dir="ltr">${o.items.map(p=>(p.n>1?p.n+'× ':'')+esc(p.title)).join(' + ')}</span><span class="bar"><i></i></span><span class="row small"><span class="hp"></span><b>${num(o.total)} ج.م</b></span></button>`).join('');tickOrders();}
function tickOrders(){orders.forEach((o,i)=>{const b=$('#orders').children[i];if(!b)return;const left=o.limit-o.time;b.querySelector('em').textContent=o.status==='done'?'اتسلّم ✓':o.status==='lost'?'ضاع':left>0?clock(left):'متأخر';b.querySelector('.bar i').style.transform=`scaleX(${clamp(left/o.limit,0,1)})`;b.querySelector('.hp').textContent=o.health>=99?'العلبة سليمة':`العلبة ${Math.round(o.health)}%`;b.classList.toggle('late',left<15&&o.status==='bag');});}
function choose(i){if(mode!=='ride'||!orders[i]||orders[i].status!=='bag'||foot||i===active&&!detour)return;active=i;detour=null;way=null;wayT=0;sound.click();drawOrders();if(JOBS[orders[i].kind].how)toast(JOBS[orders[i].kind].title);if(!orders[i].called)talk.scene([],orders[i],{cut:true});ringUp();}
// One drawing of the whole city, used by the round map while riding and by the big plan at the office.
const map=$('#map'),mg=map.getContext('2d'),MS=.5,BOX={x:-LIMIT.x,z:LIMIT.z0,w:LIMIT.x*2,h:LIMIT.z1-LIMIT.z0},base=document.createElement('canvas');base.width=BOX.w*MS;base.height=BOX.h*MS;
// Drawn once: green ground, every block split into building lots (a shadow and a lit edge each), kerbs, roads (wide ones yellow
// with a dashed centre), water, the railway, landmarks outlined in their colour, the mosque with a green dome.
{const g=base.getContext('2d'),box=(c,x0,z0,x1,z1)=>{g.fillStyle=c;g.fillRect(x0,z0,x1-x0,z1-z0);};let sd=7;const rn=()=>(sd=sd*16807%2147483647)/2147483647;g.scale(MS,MS);g.translate(-BOX.x,-BOX.z);
 box('#34472f',BOX.x,BOX.z,-BOX.x,LIMIT.z1);for(const b of BLOCKS)box('#4a3f57',b.x0-8,b.z0-8,b.x1+8,b.z1+8);
 const LOT=['#8a76a0','#9a84ad','#7d6b93','#a48fb4','#b39a8a'];
 for(const b of BLOCKS)if(b.kind==='homes'||b.kind==='market'||b.kind==='estate'){const X0=b.x0-6,X1=b.x1+6,Z0=b.z0-6,Z1=b.z1+6;for(let x=X0;x<X1-4;){const x1=Math.min(X1,x+9+rn()*11);for(let z=Z0;z<Z1-4;){const z1=Math.min(Z1,z+9+rn()*12);
  if(x<X0+16||x1>X1-16||z<Z0+16||z1>Z1-16||b.kind==='market'){box('#2a2133',x+1.8,z+1.8,x1+.4,z1+.4);box(LOT[(rn()*LOT.length)|0],x+.8,z+.8,x1-.8,z1-.8);box('rgba(255,255,255,.18)',x+.8,z+.8,x1-.8,z+2);}else box('#3e5a37',x+1,z+1,x1-1,z1-1);z=z1;}x=x1;}}
 box('#3f7fb0',CANAL.x0,BOX.z,CANAL.x1,LIMIT.z1);box('#7ab4dc',CANAL.x0+1,BOX.z,CANAL.x0+3,LIMIT.z1);box('#2b2433',BOX.x,RAIL.z0,-BOX.x,RAIL.z1);g.strokeStyle='#c9bccb';g.lineWidth=3;g.setLineDash([9,7]);g.beginPath();g.moveTo(BOX.x,RAIL.track);g.lineTo(-BOX.x,RAIL.track);g.stroke();g.setLineDash([]);
 const roads=(c,p,wide)=>{ZS.forEach((r,j)=>{if(wide&&r.w<=20)return;ROWS[j].forEach(([a,b])=>box(c,a-p,r.z-r.w/2-2-p,b+p,r.z+r.w/2+2+p));});if(wide)return;XS.forEach((x,i)=>SPANS[i].forEach(([a,b])=>box(c,x-CW/2-2-p,a-p,x+CW/2+2+p,b+p)));box(c,-5-p,-141-p,5+p,-61+p);};
 roads('#1c1524',2.5);roads('#c9bfd6',0);roads('#e6c25a',0,true);g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1.4;g.setLineDash([8,8]);ZS.forEach((r,j)=>{if(r.w>20)for(const [a,b] of ROWS[j]){g.beginPath();g.moveTo(a,r.z);g.lineTo(b,r.z);g.stroke();}});g.setLineDash([]);
 const C={tiraa:'#43698f',kobri:'#7b6a86',souk:'#d39b52',royal:'#e2b44a',pitch:'#5c9a55',park:'#5c9a55',andalus:'#5c9a55',club:'#5c9a55',stadium:'#5c9a55',university:'#c2a27c',buses:'#8a7a96',store:'#8a5cc4',mosque:'#efe3c8'};for(const b of BLOCKS)if(b.kind!=='homes'&&b.kind!=='market'&&b.kind!=='estate'){const s=b.kind==='theatre'?{x0:-21,x1:21,z0:-190,z1:-163}:b.kind==='museum'?{x0:-256,x1:-224,z0:114,z1:140}:b.kind==='store'?{x0:(b.x0+b.x1)/2-11,x1:(b.x0+b.x1)/2+11,z0:b.z0+4,z1:b.z0+30}:b.solid;if(!s)continue;box('#1c1524',s.x0-2,s.z0-2,s.x1+2,s.z1+2);box(C[b.kind]||'#d8bb90',s.x0,s.z0,s.x1,s.z1);if(b.kind==='mosque'){g.fillStyle='#3f9a5e';g.beginPath();g.arc((s.x0+s.x1)/2,(s.z0+s.z1)/2,Math.min(s.x1-s.x0,s.z1-s.z0)/4,0,7);g.fill();}}}
function drawMap(){
 const W=map.width,c=W/2,z=W/260*.62;mg.setTransform(1,0,0,1,0,0);mg.clearRect(0,0,W,W);mg.save();mg.beginPath();mg.arc(c,c,c,0,7);mg.clip();mg.fillStyle='#1d1526';mg.fillRect(0,0,W,W);
 mg.translate(c,c*1.25);mg.rotate(-camH-Math.PI/2);mg.scale(z,z);mg.translate(-bike.x,-bike.z);mg.drawImage(base,BOX.x,BOX.z,BOX.w,BOX.h);
 if(way){mg.strokeStyle=paintOf();mg.lineWidth=8;mg.lineJoin='round';mg.beginPath();way.points.forEach((p,i)=>i?mg.lineTo(p.x,p.z):mg.moveTo(p.x,p.z));mg.stroke();}
 const R=c*.68/z;for(const b of BEANIES)if(!save.hats.includes(b.id)&&Math.hypot(b.x-bike.x,b.z-bike.z)<95){mg.fillStyle='#ffd27a';mg.beginPath();mg.arc(b.x,b.z,7,0,7);mg.fill();}
 if(race){mg.strokeStyle='#ffb04a';mg.lineWidth=6;mg.beginPath();mg.moveTo(COURSE.x,COURSE.start);mg.lineTo(COURSE.x,race.turn);mg.stroke();}
 const dot=(to,color,on)=>{let dx=to.x-bike.x,dz=to.z-bike.z;const l=Math.hypot(dx,dz);if(l>R){dx*=R/l;dz*=R/l;}mg.fillStyle=color;mg.strokeStyle='#1d1526';mg.lineWidth=3;mg.beginPath();mg.arc(bike.x+dx,bike.z+dz,on?14:10,0,7);mg.fill();mg.stroke();};
 for(const s of law.sites)if(s.told&&s.state==='wait'&&Math.hypot(s.x-bike.x,s.z-bike.z)<R)dot(s,'#5b93ff');if(law.cop)dot(law.cop,Math.floor(time*5)%2?'#ff3a32':'#4f8cff',true);
 if(race)for(const r of race.racers){if(r.kind!=='me')dot(r,r.c);}else{for(const p of PUMPS)if(p===detour?.to||Math.hypot(p.x-bike.x,p.z-bike.z)<R)dot(p,COLORS[GAS],p===detour?.to);if(foot)dot(foot,'#fff',detour?.kind==='bike');orders.forEach((o,i)=>{if(o.status==='bag')dot(o.to,COLORS[i],i===active&&!detour);});for(const j of day.side||[])if(j.state==='open'||j.state==='leg'){const p=j.state==='leg'?j.to:j;if(detour?.job===j||Math.hypot(p.x-bike.x,p.z-bike.z)<R)dot(p,SIDE[j.kind].color,detour?.job===j);}for(const p of save.pins||[])if(Math.hypot(p.x-bike.x,p.z-bike.z)<R)dot(p,'#7ee0ff');if(detour?.kind==='pin')dot(detour.to,'#7ee0ff',true);dot(STORE,HOME,active<0&&!detour);}
 mg.translate(bike.x,bike.z);mg.rotate(bike.h);mg.fillStyle='#fff6e6';mg.beginPath();mg.moveTo(17,0);mg.lineTo(-11,10);mg.lineTo(-5,0);mg.lineTo(-11,-10);mg.fill();mg.restore();}
// The big plan: zooms to the load, the office and the rider instead of showing the whole town small.
function plan(cv,view){
 const W=cv.width=Math.round(cv.clientWidth*Math.min(2,devicePixelRatio||1)),live=[STORE,...orders.filter(o=>o.status==='bag').map(o=>o.to),...(mode==='pause'?[bike]:[])],xs=live.map(p=>p.x),zs=live.map(p=>p.z);
 let w=view?view.w:Math.max(1300,Math.max(...xs)-Math.min(...xs)+420),h=Math.max(w*.72,Math.max(...zs)-Math.min(...zs)+360);const H=view?W*cv.clientHeight/cv.clientWidth:Math.min(W*1.2,W*h/w),U=view?Math.max(W*600/cv.clientWidth,Math.min(W,H*1.35)*.62):W;if(!view||view.fit){w=Math.max(w,h*W/H);if(view)view.w=w=clamp(w*(view.fit?1.12:1),500,9000);}h=w*H/W;
 if(view?.fit){view.x=(Math.min(...xs)+Math.max(...xs))/2;view.z=(Math.min(...zs)+Math.max(...zs))/2;view.fit=false;}
 const x0=view?view.x-w/2:(Math.min(...xs)+Math.max(...xs)-w)/2,z0=view?view.z-h/2:(Math.min(...zs)+Math.max(...zs)-h)/2,k=W/w,g=cv.getContext('2d');cv.height=Math.round(H);g.fillStyle='#2c3a2c';g.fillRect(0,0,W,H);g.drawImage(base,(BOX.x-x0)*k,(BOX.z-z0)*k,BOX.w*k,BOX.h*k);const at=(x,z)=>[(x-x0)*k,(z-z0)*k];
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(view&&way){g.strokeStyle=paintOf();g.lineWidth=U*.014;g.beginPath();way.points.forEach((p,i)=>i?g.lineTo(...at(p.x,p.z)):g.moveTo(...at(p.x,p.z)));g.stroke();}g.font=`700 ${U*.036}px "Segoe UI",Tahoma`;for(const {name,x,z} of AREAS){const p=at(x,z);if(p[0]<W*.08||p[0]>W*.92||p[1]<W*.03||p[1]>H-W*.03)continue;g.strokeStyle='#1d1526';g.lineWidth=U*.011;g.strokeText(name,...p);g.fillStyle='#f6e8d6';g.fillText(name,...p);}
 const pin=(to,color,txt)=>{const p=at(to.x,to.z);g.fillStyle=color;g.strokeStyle='#1d1526';g.lineWidth=U*.006;g.beginPath();g.arc(...p,U*.024*(view?1.25:1),0,7);g.fill();g.stroke();g.fillStyle='#1d1526';g.font=`800 ${U*.03}px Tahoma`;g.fillText(txt,p[0],p[1]+W*.002);};
 for(const p of PUMPS){const [x,y]=at(p.x,p.z);if(x>0&&x<W&&y>0&&y<H)pin(p,COLORS[GAS],'ب');}if(view){const inV=p=>{const [x,y]=at(p.x,p.z);return x>0&&x<W&&y>0&&y<H;},tag=(p,t)=>{const [x,y]=at(p.x,p.z);g.font=`700 ${U*.026}px Tahoma`;g.lineWidth=U*.009;g.strokeStyle='#1d1526';g.strokeText(t,x,y+U*.052);g.fillStyle='#fff';g.fillText(t,x,y+U*.052);};
  for(const b of BEANIES)if(!save.hats.includes(b.id)&&inV(b)){const [x,y]=at(b.x,b.z);g.fillStyle='#ffd27a';g.strokeStyle='#1d1526';g.lineWidth=U*.004;g.beginPath();g.arc(x,y,U*.011,0,7);g.fill();g.stroke();}
  if(mode==='pause'&&wedding&&inV(wedding)){pin(wedding,'#ff7ab8','♥');tag(wedding,'زفة');}
  for(const p of save.pins||[])if(inV(p)){pin(p,'#7ee0ff','⚑');tag(p,p.name);}if(detour?.kind==='pin'&&inV(detour.to)){pin(detour.to,'#7ee0ff','⚑');tag(detour.to,detour.to.area);}
  for(const j of day.side||[]){const k=SIDE[j.kind];if(j.state==='open'&&inV(j)){pin(j,k.color,k.icon);tag(j,`${k.name} · ${j.pay} ج`);}if(j.state==='leg'&&inV(j.to)){pin(j.to,k.color,'↓');tag(j.to,'سلّم الطرد هنا');}}
  if(card&&inV(card))pin(card,'#fff','?');}
 pin(STORE,HOME,'F');orders.forEach((o,i)=>{if(o.status==='bag')pin(o.to,COLORS[i],i+1);});if(foot)pin(foot,'#fff','م');if(mode==='pause'){const p=at(bike.x,bike.z);g.save();g.translate(...p);g.rotate(bike.h);g.scale(U/340,U/340);g.fillStyle='#fff';g.strokeStyle='#1d1526';g.lineWidth=3;g.beginPath();g.moveTo(15,0);g.lineTo(-10,9);g.lineTo(-5,0);g.lineTo(-10,-9);g.closePath();g.stroke();g.fill();g.restore();}}
// The big map: opened from the round one or with Tab. It is a pause, so nothing runs while it is read.
const view={x:0,z:0,w:1300,fit:true},chart=()=>{if(mode!=='ride'||race)return;pause();$('#pause').hidden=true;$('#chart').hidden=false;card=null;$('#pinCard').hidden=true;view.fit=true;plan($('#plan3'),view);$('#unmap').focus({preventScroll:true});},charted=()=>!$('#chart').hidden;
const roam=(dx,dz,f=1)=>{view.w=clamp(view.w*f,350,9000);view.x=clamp(view.x+dx,-LIMIT.x,LIMIT.x);view.z=clamp(view.z+dz,LIMIT.z0,LIMIT.z1);plan($('#plan3'),view);};
$('#mapb').onclick=chart;$('#unmap').onclick=()=>resume();$('#zin').onclick=()=>roam(0,0,.7);$('#zout').onclick=()=>roam(0,0,1.4);$('#seeAll').onclick=()=>{view.fit=true;plan($('#plan3'),view);};$('#seeMe').onclick=()=>{view.w=700;view.x=bike.x;view.z=bike.z;roam(0,0);};
{const cv=$('#plan3'),on=new Map();let moved=0;const m=()=>view.w/cv.clientWidth;
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);if(!on.size)moved=0;on.set(e.pointerId,[e.offsetX,e.offsetY]);};
 cv.onpointermove=e=>{const p=on.get(e.pointerId);if(!p)return;const q=[e.offsetX,e.offsetY],dx=q[0]-p[0],dy=q[1]-p[1];moved+=Math.hypot(dx,dy);if(moved<8&&on.size<2)return;
  const other=[...on].find(([id])=>id!==e.pointerId)?.[1];on.set(e.pointerId,q);if(other){const f=Math.hypot(p[0]-other[0],p[1]-other[1])/Math.max(20,Math.hypot(q[0]-other[0],q[1]-other[1]));moved=99;roam(-dx*m()/2,-dy*m()/2,f);}else roam(-dx*m(),-dy*m());};
 cv.onpointercancel=e=>on.delete(e.pointerId);
 // A tap: an order rides to it; a side job or a saved place opens its card; anywhere else marks a new place on the nearest street.
 const openCard=c=>{card=c;const k=c.job&&SIDE[c.job.kind];$('#pinWhat').textContent=k?`${k.name}: ${k.tell}. ${c.job.pay} ج.م`:c.pin?'مكان محفوظ':'مكان جديد، سمّيه لو عايز';const i=$('#pinName');i.hidden=!!k;i.value=c.name;$('#pinSave').hidden=!!k;$('#pinDel').hidden=!c.pin;$('#pinCard').hidden=false;plan(cv,view);},
  shut=()=>{card=null;$('#pinCard').hidden=true;},named=()=>cleanName($('#pinName').value)||card.name;
 $('#pinGo').onclick=()=>{const c=card;if(!c)return;const nm=named();shut();if(foot){toast('اركب المكنة الأول');plan(cv,view);return;}detour=c.job?{to:c.job,kind:'side',job:c.job}:{to:{x:c.x,z:c.z,area:nm},kind:'pin'};resume();place();way=null;wayT=0;sound.click();toast(c.job?SIDE[c.job.kind].tell:'رايح '+nm);};
 $('#pinSave').onclick=()=>{const c=card;if(!c)return;const nm=named();if(c.pin)c.pin.name=nm;else save.pins=[...(save.pins||[]),{x:Math.round(c.x),z:Math.round(c.z),name:nm}].slice(-8);keep();shut();plan(cv,view);toast('اتحفظ على الخريطة','good');};
 $('#pinDel').onclick=()=>{save.pins=(save.pins||[]).filter(p=>p!==card?.pin);keep();shut();plan(cv,view);};$('#pinX').onclick=()=>{shut();plan(cv,view);};
 cv.onpointerup=e=>{if(!on.delete(e.pointerId)||on.size||moved>=8)return;const x=view.x+(e.offsetX-cv.clientWidth/2)*m(),z=view.z+(e.offsetY-cv.clientHeight/2)*m(),r=30*m(),near=p=>Math.hypot(p.x-x,p.z-z)<r;let best=-1,d=r;orders.forEach((o,i)=>{const q=Math.hypot(o.to.x-x,o.to.z-z);if(o.status==='bag'&&q<d){d=q;best=i;}});if(best>=0&&!foot){shut();resume();choose(best);return;}
  const j=(day.side||[]).find(j=>j.state==='open'&&near(j));if(j)return openCard({x:j.x,z:j.z,name:j.area,job:j});const p=(save.pins||[]).find(near);if(p)return openCard({x:p.x,z:p.z,name:p.name,pin:p});const q=snap({x,z});openCard({x:q.x,z:q.z,name:areaOf(q.x,q.z)});};
 cv.addEventListener('wheel',e=>{e.preventDefault();roam(0,0,e.deltaY>0?1.2:1/1.2);},{passive:false});addEventListener('resize',()=>{if(charted())plan(cv,view);});}
let hudT=0;
function hud(dt){$('#part').hidden=!canPart();$('#spat').hidden=!brawl.ask;
 hudT-=dt;if(turnAt!==null)$('#arrow').style.transform=`rotate(${turnAt-camH}rad)`;if(hudT>0)return;hudT=.1;if(race){raceHud();return;}const o=goal();
 $('#speed').textContent=Math.round(Math.abs(bike.v)*3.6);$('#money').textContent=num(money);$('#dest').textContent=hint||(endIn>0?'اليوم خلص':detour?detour.kind==='bike'?'ارجع للمكنة':detour.kind==='fuel'?'بنزينة '+detour.to.area:detour.kind==='side'&&detour.job.state==='open'?SIDE[detour.job.kind].name+' · '+detour.job.area:detour.to.area:active<0?'ارجع '+STORE.name:label(o));$('#dist').textContent=hint||endIn>0?'':o.kind==='train'?`القطر يوصل بعد ${clock(o.limit-o.time)}`:way?num(way.length)+' م'+(o.to.area&&o.kind!=='guess'&&!detour?' · '+o.to.area:''):'';
 const post=law.cop||foot?null:law.near(bike);$('#limit').hidden=!post;if(post){const halt=post.site.kind==='gate'&&post.site.inspect;$('#limit').textContent=halt?'قف':post.limit;$('#limit').classList.toggle('over',!halt&&Math.abs(bike.v)*3.6>post.limit+6);}$('#nav').classList.toggle('chase',!!law.cop);
 $('#hour').textContent=clock12(hour(day));$('#tally').textContent=count();$('#tank i').style.transform=`scaleX(${bike.energy.toFixed(3)})`;$('#tank').classList.toggle('full',bike.energy>.98);const f=foot?foot.can/Math.min(CAN,bike.litres):bike.fuel/bike.litres;$('#fuel i').style.transform=`scaleX(${f.toFixed(3)})`;$('#fuel').classList.toggle('low',f<.22);$('#crate i').style.transform=`scaleX(${Math.max(0,crate/100).toFixed(2)})`;$('#crate').classList.toggle('low',crate<35);$('#refuel').hidden=f>.4&&!detour;$('#refuel').setAttribute('aria-pressed',String(!!detour));$('#hold').hidden=!doing;$('#hold i').style.transform=`scaleX(${doing})`;tickOrders();drawMap();}

// Input.
// Turbo on Shift and brake on Space is the owner's choice. Five quick presses of Shift open Sticky Keys in Windows; only its settings can stop that, so E is turbo too.
const KEY={ArrowUp:'gas',KeyW:'gas',ArrowDown:'brake',KeyS:'brake',Space:'brake',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ShiftLeft:'boost',ShiftRight:'boost',KeyE:'boost'};
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='INPUT')return;if(KEY[e.code]&&mode==='ride'){keys.add(KEY[e.code]);e.preventDefault();return;}if(e.repeat)return;
 if(mode==='ride'&&brawl.ask&&(e.code==='Digit1'||e.code==='Digit2')){argue(e.code==='Digit1'?'sorry':'fight');return;}
 if(e.code==='Tab'&&(mode==='ride'&&!race||charted())){e.preventDefault();if(charted())resume();else chart();return;}
 if(e.code==='KeyM')mute();else if(e.code==='KeyR')tune();else if(e.code==='Escape'||e.code==='KeyP'){if(mode==='ride')pause();else if(mode==='pause')resume();}
 else if(mode==='ride'){if(e.code==='KeyH')horn();if(e.code==='KeyQ')trick();if(e.code==='KeyG')part();if(e.code==='KeyV')flip();if(e.code==='KeyC')back=true;if(e.code==='KeyF')refuel();const n=/^(?:Digit|Numpad)([1-6])$/.exec(e.code);if(n)choose(n[1]-1);}});
addEventListener('keyup',e=>{if(KEY[e.code])keys.delete(KEY[e.code]);if(e.code==='KeyC')back=false;});
document.querySelectorAll('.pad').forEach(p=>{const k=p.dataset.k,off=()=>{held.delete(k);p.classList.remove('on');};
 // The thumb can slide between left and right without lifting.
 if(k==='left'||k==='right')p.addEventListener('pointermove',e=>{if(!held.has('left')&&!held.has('right'))return;const q=document.elementFromPoint(e.clientX,e.clientY)?.closest('.pad')?.dataset.k;if(q!=='left'&&q!=='right'||held.has(q))return;held.delete(q==='left'?'right':'left');held.add(q);for(const s of ['left','right'])$(`[data-k=${s}]`).classList.toggle('on',s===q);});
 if(k==='left'||k==='right')for(const n of ['pointerup','pointercancel','lostpointercapture'])p.addEventListener(n,()=>{for(const s of ['left','right']){held.delete(s);$(`[data-k=${s}]`).classList.remove('on');}});
 p.addEventListener('pointerdown',e=>{e.preventDefault();try{p.setPointerCapture(e.pointerId);}catch{}held.add(k);p.classList.add('on');});for(const n of ['pointerup','pointercancel','lostpointercapture'])p.addEventListener(n,off);p.addEventListener('contextmenu',e=>e.preventDefault());});
// Two cameras: behind the bike, and from inside the helmet. A tap on the eye changes it, a long press looks behind.
function flip(v=save.view?0:1){save.view=v;keep();first=true;graphics();if(mode==='ride')toast(v?'منظور الشخص الأول':'الكاميرا ورا المكنة');}
{const b=$('#cam');let t=0,long=false;b.addEventListener('pointerdown',()=>{long=false;t=setTimeout(()=>{long=back=true;},320);});for(const n of ['pointerup','pointercancel','pointerleave'])b.addEventListener(n,()=>{clearTimeout(t);back=false;});b.addEventListener('contextmenu',e=>e.preventDefault());b.onclick=()=>{if(!long)flip();long=false;b.blur();};}
function pause(){back=false;show('pause');$('#end').textContent=race?'اخرج من السباق':'اقفل اليوم';graphics();$('#tasks3').innerHTML=tasks();sound.around(0,0);plan($('#plan2'));sound.engine(0,0,false);}
function resume(){show('ride');sound.start();}
function mute(){const on=sound.toggle();if(!on)voice.hush();$('#mute').setAttribute('aria-pressed',String(!on));$('#mute').textContent=on?'الصوت شغال':'الصوت مقفول';}
// The Quran radio: starts only when asked.
function tune(){sound.radio(s=>{for(const b of ['#radio','#radio2'])$(b).setAttribute('aria-pressed',String(s==='on'||s==='wait'));$('#radio2').textContent={on:'اقفل الراديو',wait:'الراديو بيفتح…',fail:'الراديو مش لاقط، جرّب تاني',off:'راديو القرآن الكريم'}[s];if(mode==='ride'&&s!=='wait')toast(s==='on'?'إذاعة القرآن الكريم من القاهرة':s==='fail'?'الراديو مش لاقط دلوقتي':'الراديو اتقفل');});}
// The horn hurries the car right in front.
function horn(){if(!foot&&nearZaffa()&&!orders.some(o=>o.kind==='zaffa'&&o.status==='bag'))tip(10);if(foot){sound.tone(1500,.12,0,.12);sound.tone(1800,.22,.13,.12);}else sound.horn(HORNS[save.horn].id);if(street.horn(bike)){toast('الكلاب خافت من الكلاكس','good');gain(XP.near);mission('dogs');}life.scare(bike.x,bike.z,26);for(const o of orders)if(o.kind==='zaffa'&&o.status==='bag'&&Math.hypot(o.to.x-bike.x,o.to.z-bike.z)<12&&time-(o.beat||-9)>.28){o.beat=time;o.beeps++;life.confetti(o.car.x,2,o.car.z);sound.tone(523+o.beeps*70,.25,.12,.14);}for(const c of traffic.cars){const f=(c.x-bike.x)*Math.cos(bike.h);if(f>0&&f<28&&Math.abs(c.z-bike.z)<2.4)c.v+=2.5;}}
$('#go').onclick=()=>{sideways();start();};$('#dare').onclick=e=>{if(e.target.id==='accept'){sideways();start(rival.target,rival);}};$('#album1').onclick=album;$('#quickGo').onclick=()=>{sideways();start(QUICK,null,today());};
for(const b of ['#garage1','#garage2','#garage3'])$(b).onclick=()=>{from=mode;seeB=save.ride;$('#bikeTip').textContent='';garage();paints();drawGarage();show('garage');};
$('#leave').onclick=()=>{if(save.own.includes(seeB)&&seeB!==save.ride){$('#takeBike').onclick();if(save.ride!==seeB)return;}if(from==='menu')targets();if(from==='office')equip();else wear();if(from==='done'){$('#purse').textContent=num(save.wallet);$('#canbuy').textContent='';}show(from);};
$('#works').onclick=e=>{const b=e.target.closest('button');if(!b||!buy(save,+b.dataset.i,seeB))return;wear([seeB,...save.gear[seeB],0,0]);sound.start();sound.level();keep();drawGarage();($(`#works [data-i="${b.dataset.i}"]:not(:disabled)`)||$('#leave')).focus();};
for(const k of ['top','legs'])$(k==='top'?'#tops':'#legss').onclick=e=>{const b=e.target.closest('button');if(!b)return;save.wear[k]=b.dataset.h;dress();keep();garage();drawGarage();$(`${k==='top'?'#tops':'#legss'} [data-h="${b.dataset.h}"]`).focus();};$('#back').onclick=()=>{targets();show('menu');};$('#share').onclick=share;
for(const [id,key,list,use] of [['#hoods','hood',HOODS,()=>dress()],['#horns','horn',HORNS,p=>{sound.start();sound.horn(p.id);}]])$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;save[key]=+b.dataset.p;if(key==='hood')save.wear.top='';use(list[save[key]]);keep();garage();drawGarage();$(`${id} [data-p="${save[key]}"]`).focus();});
$('#sorry').onclick=e=>{argue('sorry');e.currentTarget.blur();};$('#fight').onclick=e=>{argue('fight');e.currentTarget.blur();};$('#part').onclick=e=>{part();e.currentTarget.blur();};$('#trick').onclick=e=>{trick();e.currentTarget.blur();};$('#stop').onclick=pause;$('#resume').onclick=()=>{sideways();resume();};$('#mute').onclick=mute;const voiceB=()=>{for(const b of document.querySelectorAll('[data-voice]')){b.hidden=!voice.can;b.setAttribute('aria-pressed',String(save.talkVoice===true));b.textContent=save.talkVoice===true?'الكلام بصوت: شغال':'الكلام بصوت: مقفول';}};for(const b of document.querySelectorAll('[data-voice]'))b.onclick=()=>{save.talkVoice=save.talkVoice!==true;if(!save.talkVoice)voice.hush();keep();voiceB();};voiceB();voice.ready.then(voiceB);$('#radio').onclick=e=>{tune();e.currentTarget.blur();};$('#radio2').onclick=tune;$('#horn').onclick=horn;
$('#load').onclick=()=>{sideways();ride();};$('#close').onclick=finish;$('#end').onclick=()=>race?leaveRace():finish();$('#again').onclick=()=>{day=newDay(save.target);orders=[];wear();light();targets();show('menu');};
$('#towns').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;save.base=+b.dataset.b;setBase(save.base);bike=newBike();camH=bike.h;place();keep();targets();$(`#towns [data-b="${save.base}"]`).focus();});
$('#targets').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;save.target=+b.dataset.t;keep();targets();$(`#targets [data-t="${save.target}"]`).focus();});
$('#orders').addEventListener('click',e=>{const b=e.target.closest('button');if(b)choose(+b.dataset.i);});
$('#paints').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;save.paint=+b.dataset.p;rider.paint(paintOfBike(seeB));keep();paints();$(`#paints [data-p="${save.paint}"]`).focus();});
addEventListener('blur',()=>{back=false;keys.clear();held.clear();});document.addEventListener('visibilitychange',()=>{if(document.hidden){awake=null;if(mode==='ride')pause();}});

// A hard knock throws the bike on its side for a moment; a lighter one only rears it. Pieces fly either way.
function knock(e,light=false){const k=Math.min(1,e.speed/20),hard=!light&&e.speed>14.5,c=Math.cos(bike.h),q=Math.sin(bike.h),x=bike.x+c*.7,z=bike.z+q*.7,w=()=>Math.random()-.5;hopV=Math.max(hopV,1.2+k*1.5);visor=Math.min(1,visor+.35+k*.4);
 for(let i=0;i<10+k*16;i++)life.spawn(x,.5+Math.random()*.6,z,-c*3*k+w()*6,1+Math.random()*4,-q*3*k+w()*6,.5+Math.random()*.4,i%3?.1:.16,['#ffd27a','#c99a5c','#e8e0ea'][i%3],-10);for(let i=0;i<5;i++)life.spawn(x,.25,z,w()*2.5,.6,w()*2.5,.9,.7,'#b9a6ae');
 if(e.at)street.shout(e.at.x,e.at.z);if(hard){fallT=.001;fallSide=Math.sign(bike.steer)||(Math.random()<.5?-1:1);bike.stun=Math.max(bike.stun||0,FALL-.35);bike.drift=0;if(!calm)snail=.22;sound.skid();}}
// One simulation step.
function trail(dt){if(foot)return;smoke-=dt;if(smoke<=0&&Math.abs(bike.v)>5){smoke=.035;const c=Math.cos(bike.h),q=Math.sin(bike.h),x=bike.x-c*.8,z=bike.z-q*.8,w=()=>(Math.random()-.5);if(bike.drift>0)life.spawn(x,.15,z,w()*1.5,.7,w()*1.5,.8,.75,'#b9a6ae');else if(bike.boosting)life.spawn(x-c*.4,.45,z-q*.4,-c*3+w(),.4+w(),-q*3+w(),.35,.3,Math.random()<.5?'#ffb04a':'#b68af6');else if(!onRoad(bike.x,bike.z))life.spawn(x,.15,z,w(),.5,w(),.7,.45,'#c9a894');}}
const damage=(n,why='Crash')=>{if(foot)return;const k=n*shield(kit());for(const o of orders)if(o.status==='bag'){o.hurt||={};o.hurt[why]=(o.hurt[why]||0)+k;}for(const o of orders)if(o.status==='bag')o.health=Math.max(0,o.health-k*(o.kind==='steady'?2:1));if(crate>0&&(crate=Math.max(0,crate-k*.5))<=0)breakBox();};
// Too many knocks: the box gives way, the load is lost and with it the shipping of every order in it.
function breakBox(){const gone=bagged(),fee=gone.reduce((s,o)=>s+o.fee,0);for(const o of gone){o.status='lost';if(o.car)o.car.job=false;}stats.lost+=gone.length;day.broke=(day.broke||0)+1;combo=0;active=-1;rebase();detour=null;doing=0;way=null;wayT=0;talk.reset();drawOrders();wear(kit());sound.crash(1);if(gone.length)talk.react('lost',gone[0]);banner('الصندوق اتكسر',gone.length?`ضاع ${gone.length===1?'أوردر':gone.length===2?'أوردرين':gone.length+' أوردرات'}، وشحن ${fee} ج.م راح عليك`:'ارجع المكتب صلّحه',true);if(day.quick)endIn=3.5;}
// Petrol: stop at a pump and it fills while the money lasts. The button or F leads to the nearest station.
const pumpNear=()=>[...PUMPS].sort((a,b)=>Math.hypot(a.x-bike.x,a.z-bike.z)-Math.hypot(b.x-bike.x,b.z-bike.z)).slice(0,3).map(p=>[route(bike,p).length,p]).sort((a,b)=>a[0]-b[0])[0][1];
function refuel(){if(race||mode!=='ride'||foot)return;detour=detour?null:{to:pumpNear(),kind:'fuel'};place();way=null;wayT=0;sound.click();}
// Dry tank: the bike is left by the road, and the rider runs to the nearest station with a jerrycan and back.
// part: getting off to step into a street fight, not because the tank is dry.
// Sorry or fight, it is said standing: the rider gets off, and back on once the other driver has gone.
function argue(k){if(!brawl.choose(k))return;if(!foot&&!race)dismount('brawl');}
function dismount(part=false){const p=kerb(bike);foot={x:p.x,z:p.z,h:bike.h,fx:bike.x,fz:bike.z,t:0,can:0,pour:0};const side=Math.sign((p.x-bike.x)*-Math.sin(bike.h)+(p.z-bike.z)*Math.cos(bike.h))||1;bike.x+=Math.sin(bike.h)*1.1*side;bike.z-=Math.cos(bike.h)*1.1*side;Object.assign(bike,{foot:true,v:0,steer:0,lean:0,slip:0,drift:0,boosting:false,energy:1});
 runner.start(rider);rider.leave(true);if(part){Object.assign(foot,{part:true,brawl:part==='brawl',fuel:bike.fuel,det:detour});onFoot(true);$('#fuel span').textContent='بنزين';if(part!=='brawl')toast('ادخل بينهم في النص وحوّش','good');return;}detour={to:pumpNear(),kind:'fuel'};place();way=null;wayT=0;onFoot(true);banner('البنزين خلص','خد الجيركن واجري على أقرب بنزينة');sound.bump();}
function onFoot(on){document.body.classList.toggle('foot',on);for(const [k,a,b] of [['gas','بنزين','اجري'],['boost','تيربو','أسرع'],['brake','فرامل','ورا']])$(`.pad[data-k=${k}]`).textContent=on?b:a;$('#fuel span').textContent=on?'جيركن':'بنزين';$('#tank span').textContent=on?'نَفَس':'تيربو';}
// Back to the saddle; with fuel the trip goes on, without it (the day is over) only the pictures are put back.
function mount(litres=0){if(!foot)return;runner.first(false);runner.stop();rider.leave(false);Object.assign(bike,{x:foot.x,z:foot.z,h:foot.h,v:0,steer:0,foot:false,sprint:false,energy:Math.max(.5,bike.energy),fuel:Math.max(litres,.5)});foot=null;detour=null;way=null;wayT=0;lowTold=false;place();onFoot(false);first=true;}
function footwork(dt){foot.t+=dt;doing=0;if(Math.abs(bike.v)>2&&(pace-=dt*(5+Math.abs(bike.v)*.85))<0){pace=Math.PI;sound.step();if(!onRoad(bike.x,bike.z))life.spawn(bike.x,.1,bike.z,0,.5,0,.4,.25,'#c9a894');}
 if(foot.part){const c=street.row.cur;if(foot.brawl?brawl.on:c&&!c.peace){if(!foot.brawl){hint=street.tip||'ادخل بينهم في النص';doing=Math.min(1,street.help);}return;}if(Math.hypot(foot.x-bike.x,foot.z-bike.z)<2.8&&Math.abs(bike.v)<4){const d=foot.det;mount(foot.fuel);detour=d;place();return;}hint='ارجع للمكنة';return;}
 if(detour?.kind==='fuel'){if(!PUMPS.some(p=>Math.abs(p.x-bike.x)<9&&Math.abs(p.z-bike.z)<5.5))return;if(Math.abs(bike.v)>2.5){hint='قف عند الطلمبة';return;}const size=Math.min(CAN,bike.litres),add=Math.min(4*dt,size-foot.can,Math.max(0,cash()/LITRE));
  if(add>0){foot.can+=add;due+=add*LITRE;hint=`بتملى الجيركن: ${Math.round(due)} ج.م`;}else if(foot.can<LEND){foot.can=LEND;foot.lent=true;}doing=foot.can/size;
  if(foot.can>=size-.01||cash()<LITRE*.05){const c=settleFuel();detour={to:{x:foot.x,z:foot.z,area:'المكنة'},kind:'bike'};place();way=null;wayT=0;sound.level();toast(foot.lent?'مفيش فلوس؟ البنزينة سلّفتك لتر ونص. ارجع للمكنة':`دفعت ${c} ج.م بنزين. ارجع للمكنة`,'good');}}
 else if(Math.hypot(foot.x-bike.x,foot.z-bike.z)<2.8){if(Math.abs(bike.v)>3){hint='قف جنب المكنة';foot.pour=0;return;}bike.v*=.8;foot.pour+=dt;doing=Math.min(1,foot.pour/1.3);hint='بتموّن المكنة';if(foot.pour>=1.3){const l=foot.can;mount(l);gain(XP.drop);sound.deliver();toast('يلا بينا! كمّل الأوردرات','good');}}else foot.pour=0;}
function petrol(dt){if(foot){footwork(dt);return;}const full=bike.litres,p=PUMPS.find(p=>Math.abs(p.x-bike.x)<9&&Math.abs(p.z-bike.z)<4.5);
 if(!p&&bike.fuel<=0&&Math.abs(bike.v)<7&&!law.cop&&!fallT&&!hop&&endIn<=0&&!closed(day)){dismount();return;}
 if(p&&bike.fuel<full-.02){if(Math.abs(bike.v)>1.2)hint='قف عند الطلمبة';else{const add=Math.min(PUMP*dt,full-bike.fuel,Math.max(0,cash()/LITRE));if(add>0){bike.fuel+=add;due+=add*LITRE;doing=bike.fuel/full;hint=`بتموّن: ${Math.round(due)} ج.م`;if(bike.fuel>=full-.02){bike.fuel=full;toast(`التانك اتملى. دفعت ${settleFuel()} ج.م`,'good');sound.level();if(detour)refuel();}}else if(bike.fuel<1){bike.fuel=1;toast('مفيش فلوس؟ البنزينة سلّفتك لتر');}else hint='الفلوس خلصت';lowTold=false;return;}}else if(due)settleFuel();
 const f=bike.fuel/full;if(bike.fuel<=0){if(lowTold!=='dry'){lowTold='dry';toast('البنزين خلص!','bad');}}else if(f<.22&&!lowTold){lowTold='low';toast(touch?'البنزين قرب يخلص. دوس بنزينة':'البنزين قرب يخلص. دوس F لأقرب بنزينة','bad');}}
// A driver the rider hit has come over: what happens is told here.
// Tricks: dance when standing, a wheelie or standing on the pegs when riding. Near the zaffa they earn a tip (nuqta).
const TRICKS={dance:{dur:3.2,name:'رقصة على المكنة'},wheelie:{dur:2.4,name:'شبطة'},stand:{dur:2.4,name:'واقف على المكنة'}};let trickKind=null,trickT=0,trickK=0,trickN=0,tips=0,tipT=-9,zbeat=0,zag=0;
const canPart=()=>mode==='ride'&&!foot&&!race&&!fallT&&!!street.row.cur?.near&&!street.row.cur.row.push;
function part(){if(canPart())dismount(true);}
function trick(){if(mode!=='ride'||foot||race||fallT||trickKind||brawl.ask)return;const v=Math.abs(bike.v);trickKind=v<2?'dance':v>7?(trickN++%2?'stand':'wheelie'):'dance';trickT=TRICKS[trickKind].dur;if(nearZaffa())tip(15);}
function nearZaffa(){const w=wedding;if(!w||!w.g.visible||race)return false;const a=(w.x-bike.x)*w.dir;return a>3&&a<34&&Math.abs(w.z-bike.z)<6;}
function tip(n){if(tips>=6||time-tipT<1.2)return;tipT=time;tips++;money+=n;gain(3);life.confetti(wedding.x,2,wedding.z);toast(`نقطة من أهل العروسة! +${n} ج.م`,'good');}
function moves(dt){if(trickKind&&(trickT-=dt)<=0){gain(2);toast(TRICKS[trickKind].name+'! يا حلاوة','good');trickKind=null;}trickK+=((trickKind?1:0)-trickK)*Math.min(1,dt*6);if(trickKind)bike.trick=trickKind;bike.tk=trickK;
 // The zaffa itself: its horn tune, confetti and the ululation, louder the closer you are.
 const w=wedding;if(!w||!w.g.visible||race)return;const d=Math.hypot(w.x-bike.x,w.z-bike.z);if(zag>0){zag-=dt;street.bubbles.at(2,w.x,2.7,w.z);}if(d>90)return;
 if((zbeat-=dt)<=0){zbeat=2.4;const v=.11*Math.max(.15,1-d/90);[0,.17,.34].forEach(q=>sound.tone(466,.11,q,v,'square'));sound.tone(587,.32,.52,v,'square');if(d<50)life.confetti(w.x,2,w.z);if(d<60&&Math.random()<.3){zag=2.2;street.bubbles.say(2,'لولولولولي!',2.2,true);}}}
function brawlStep(dt){if(!brawl.on)return;const ev=[];brawl.step(dt,bike,ev);for(const e of ev){
 if(e.type==='pay'){money=Math.max(0,money-e.amount);toast(`دفعت ${e.amount} ج.م للفانوس`,'bad');}
 else if(e.type==='sorry')toast('اعتذرت وخلصت على خير','good');
 else if(e.type==='shove'){wob=1;bike.stun=Math.max(bike.stun||0,.3);sound.bump();navigator.vibrate?.(60);}
 else if(e.type==='won'){gain(15);toast('كسبت الخناقة، بس الوقت راح','good');}
 else if(e.type==='lost'){money=Math.max(0,money-e.amount);toast(`الناس وقفت معاه. دفعت ${e.amount} ج.م`,'bad');}
 else if(e.type==='shoe'){damage(4);sound.bump();toast('اتحدفت بالشبشب!','bad');}
 else if(e.type==='miss')toast('فلت من الشبشب!','good');}}
function step(dt){
 if(race){raceStep(dt);return;}time+=dt;const on=k=>keys.has(k)||held.has(k)?1:0;input.gas=on('gas');input.brake=on('brake');input.steer=on('right')-on('left');input.boost=on('boost');
 const ev=[...(foot?stepFoot:stepBike)(bike,input,dt),...traffic.update(dt,bike,time,1+.03*Math.min(6,day.batch-1))];if(!foot){rails(ev);patrol(dt);}around(dt);brawlStep(dt);moves(dt);if(fallT){fallT+=dt;bike.boosting=false;if(fallT<.55&&Math.random()<dt*60)life.spawn(bike.x+(Math.random()-.5),.15,bike.z+(Math.random()-.5),(Math.random()-.5)*4,1+Math.random()*2,(Math.random()-.5)*4,.4,.09,'#ffd27a',-9);if(fallT>FALL)fallT=0;}
 if(bike.z<-4128&&!town){town=1;banner('المملكة شوبر','نوّرت المملكة');}else if(bike.z>-3480&&town){town=0;banner('طنطا','رجعت المدينة');}
 showBanner(dt);for(const d of drops.step(bike)){stats.drops++;sound.coin(d.n*2);life.confetti(d.x,1,d.z);gain(XP.drop+(d.full?10:0));mission('drop');if(d.full){bike.energy=Math.min(1,bike.energy+.15);money+=2;stats.tips+=2;toast('صف ستيكرات كامل! +2 ج.م وتيربو','good');}}
 for(const e of ev){
  if(e.type==='honk'){const x=e.x-bike.x,z=e.z-bike.z;sound.car(e.car,Math.hypot(x,z),(Math.cos(bike.h)*z-Math.sin(bike.h)*x)/22);}
  else if(foot&&e.type!=='honk'){if(e.type!=='crash'||wob>.5)continue;wob=1;hopV=2;bike.stun=.7;sound.bump();toast('حاسب من العربيات!','bad');if(e.at)street.shout(e.at.x,e.at.z);}
  else if(e.type==='crash'){if(e.ref&&!race&&!law.cop&&!brawl.on&&!foot&&brawl.start(e.ref,bike))setTimeout(()=>brawl.ask||brawl.on&&toast('السواق نازل لك! اعتذر ولا اتخانق؟ ولو مشيت هيحدفك بالشبشب'),900);if(wob>.6||fallT)continue;wob=1;trickKind=null;traffic.scare(bike.x,bike.z);stats.crashes++;knock(e);damage(clamp(e.speed*1.5,8,32));sound.crash(clamp(e.speed/18,.4,1));toast('خبطة! العلبة اتبهدلت','bad');navigator.vibrate?.(120);if(active>=0&&time-(stats.talked??-9)>9){stats.talked=time;talk.react('crash',orders[active]);}}
  else if(e.type==='bump'){if(e.speed>5){hopV=Math.min(3.4,e.speed*.15);sound.bump();}if(e.speed>13){damage((e.speed-11)*1.1,'Bump');toast('هدّي قبل المطب','bad');}}
  else if(e.type==='drift'){sound.skid();gain(XP.drift);mission('drift');toast('تفحيطة! التيربو بيتملي','good');}
  else{gain(XP.near);mission('near');if(Math.random()<.6)sound.car('sedan',12,e.side);stats.near++;bike.energy=Math.min(1,bike.energy+.14);money+=1;stats.tips+=1;sound.near();toast('عدّيت بالمللي! +1','good');}}
 if(hopV||hop){hopV-=13*dt;hop+=hopV*dt;if(hop<=0)hop=hopV=0;}bike.y=hop;wob=Math.max(0,wob-dt*1.5);const post=foot?null:law.near(bike,15);hint=law.cop?law.cop.hide>.4?'مش شايفك! خليك مستخبي':'الظابط وراك! لف في شارع جانبي واستخبى':post?.site.inspect&&post.site.kind==='gate'?'اقف للتفتيش':'';if(!hint&&street.tip)hint=street.tip;
 doing=law.cop?.hide>.4?Math.min(1,law.cop.hide/HIDE):post?.site.hold?Math.min(1,post.site.hold/1.8):Math.min(1,street.help);petrol(dt);orders.forEach((o,i)=>{
  if(o.status!=='bag')return;if(o.kind==='train'&&!o.go)return;o.time+=foot?dt*.5:dt;if(o.car){o.to.x=o.car.x;o.to.z=o.car.z;marks[i].g.position.set(o.car.x,0,o.car.z);}
  if(foot)return;const d=Math.hypot(o.to.x-bike.x,o.to.z-bike.z),slow=Math.abs(bike.v)<2.6;
  if(o.kind==='tuk'){if(d<7.5){o.hold+=dt;if(i===active||o.hold>.4){doing=Math.min(1,o.hold/2.4);hint='خليك جنبه!';}if(o.hold>=2.4)deliver(o,i);}else o.hold=Math.max(0,o.hold-dt);}
  else if(o.kind==='zaffa'){if(d<12){doing=Math.max(.02,o.beeps/5);hint=touch?`زمّر مع الزفة ${o.beeps}/5`:`زمّر مع الزفة (H) ${o.beeps}/5`;if(o.beeps>=5)deliver(o,i);}}
  else if(d<4.6){if(slow)deliver(o,i);else hint='قف هنا للتسليم';}});
 if(active<0&&!foot&&endIn<=0&&Math.hypot(STORE.x-bike.x,STORE.z-bike.z)<5.5){if(Math.abs(bike.v)<3.2&&!law.cop){sound.deliver();office();return;}hint='قف قدام المكتب';}
 for(const b of BEANIES)if(!save.hats.includes(b.id)&&Math.hypot(b.x-bike.x,b.z-bike.z)<1.9){save.hats.push(b.id);stats.hats++;bike.energy=1;gain(XP.hat);mission('hat');life.hats(new Set(save.hats));life.confetti(b.x,1.4,b.z);sound.deliver();const n=save.hats.length,p=PAINTS.find(p=>p.need===n);toast(p?`طاقية ${n} من 12، ولون ${p.name} اتفتح للمكنة!`:`لقيت طاقية DOM! ${n} من 12`,'good');}
 // A place picked on the big map, and the side jobs: they pay a little while the orders in the box keep waiting.
 if(detour?.kind==='pin'&&Math.hypot(detour.to.x-bike.x,detour.to.z-bike.z)<10){toast('وصلت '+detour.to.area,'good');sound.level();detour=null;way=null;wayT=0;}
 if(!foot&&!race)for(const j of day.side||[]){const e=stepJob(j,bike,dt),k=SIDE[j.kind];if(!e)continue;
  if(e==='helping'){hint='بتساعده يدوّر العربية...';doing=Math.min(1,j.hold/2.5);}
  else if(e==='picked'){toast(`خدت الطرد. وصّله ${j.to.area} في ${j.limit} ثانية`,'good');sound.click();if(detour?.job===j){detour={to:j.to,kind:'side',job:j};way=null;wayT=0;}}
  else if(e==='late'){toast(k.name+': اتأخرت وصاحب المحل لغى');if(detour?.job===j){detour=null;way=null;wayT=0;}}
  else{money+=j.pay;gain(20);life.confetti(bike.x,1.4,bike.z);sound.deliver();toast(`${k.name} خلص! +${j.pay} ج.م`,'good');if(detour?.job===j){detour=null;way=null;wayT=0;}}}
 {const l=(day.side||[]).find(j=>j.state==='leg');if(l&&!hint)hint=`الطرد لـ${l.to.area}: ${Math.max(0,Math.ceil(l.limit-l.time))} ث`;}
 // Dust off the road, tyre smoke in a slide, sparks of turbo.
 trail(dt);
 wayT-=dt;if(wayT<=0&&endIn<=0){way=route(bike,goal().to);wayT=.35;if(active>=0&&!detour)gossip(orders[active],way.length);}
 talk.update(dt);
 // The day goes on only while riding. At midnight the office shuts: finish what is in the box, then the day is over.
 day.time+=dt;if((skyT-=dt)<=0){skyT=.5;light();}
 if(closed(day)&&!day.shut){day.shut=true;if(bagged().length){talk.office('close',true);toast('الساعة 12. سلّم اللي معاك وكده اليوم خلص');}}
 if(closed(day)&&!bagged().length&&endIn<=0)endIn=4;
 const t=orders.find(o=>o.kind==='train'&&o.go);if(t){const x=CROSSING.x-23*(t.limit-t.time);city.trainX=t.status==='bag'&&x<1200?x:null;}
 if(endIn>0){endIn-=dt;if(endIn<=0)finish();}}
// Police on the way: signs, checks, the chase and the fine.
function patrol(dt){for(const e of law.step(dt,bike)){const gate=e.site?.kind==='gate';
  if(e.type==='warn')toast(gate?e.site.inspect?'كمين قدامك: اقف عند الظابط':'كمين قدامك: هدّي لـ 60':'رادار قدامك: السرعة 80');
  else if(e.type==='checked'){gain(XP.gate);mission('gate');sound.deliver();toast('الرخص سليمة، اتفضل','good');}else if(e.type==='pass'){gain(XP.gate);mission('gate');toast('عدّيت الكمين بهدوء','good');}
  else if(e.type==='chase'){wail=0;toast(gate?e.stop?'ما وقفتش للتفتيش! الظابط وراك':'عدّيت الكمين بسرعة! الظابط وراك':'الرادار لقطك! الظابط وراك','bad');if(active>=0&&!talk.busy)talk.react('police',orders[active]);}
  else if(e.type==='fine'){const paid=Math.min(Math.max(0,cash()),e.amount);money-=paid;stats.fines+=paid;bike.v=0;bike.stun=e.caught?1.6:.8;sound.bump();toast(e.caught?`الظابط مسكك. المخالفة الضعف: ${e.amount} ج.م`:`ركنت على جنب. مخالفة ${e.amount} ج.م`,'bad');}
  else if(e.type==='lost'){gain(XP.escape);mission('escape');life.confetti(bike.x,2,bike.z);toast('هربت من الظابط!','good');}}
 if(law.cop&&(wail-=dt)<=0){wail=.56;sound.siren(Math.hypot(law.cop.x-bike.x,law.cop.z-bike.z));}}
// Water, dogs, darkness.
function around(dt){const h=hour(day);sound.around(clamp(1.15-Math.hypot(bike.x,bike.z+300)/2400,.25,1)*(h>22?.55:1),traffic.heat);for(const e of street.step(dt,bike,way?.points||[],{night:h>17.5,busy:!!law.cop||!way||endIn>0||!!law.near(bike)||fallT>0||!!foot,life,weak:crate<25})){
  if(e.type==='row')continue;if(e.type==='bang'){sound.crash(.9*Math.max(.12,1-e.d/90)*(e.slow?.5:1));toast(street.row.cur?.row.toast||'');}else if(e.type==='stall'){sound.bump();toast(street.row.cur?.row.toast||'');}else if(e.type==='melon'){sound.bump();wob=Math.max(wob,.4);bike.v*=.82;damage(3);toast('دست على بطيخة!','bad');}
  else if(e.type==='peace'){if(e.by){gain(XP.peace);mission('peace');sound.deliver();life.confetti(street.row.cur.x,1.4,street.row.cur.z);if(e.foot)gain(XP.peace);toast(e.push?`دارت بفضلك! +${XP.peace} XP`:e.foot?`حوّشت بينهم بنفسك! +${XP.peace*2} XP`:`هدّيت النفوس! +${XP.peace} XP`,'good');}}
  else if(e.type==='pipe')toast('ماسورة ضربت قدامك، هدّي');else if(e.type==='dogs'){sound.pack();toast(touch?'كلاب بتجري وراك، زمّر':'كلاب بتجري وراك، زمّر (H)');}else if(e.type==='jam')toast('زحمة قدامك، عدّي من بين العربيات');else if(e.type==='power')toast('النور قطع في المنطقة');else if(e.type==='light')toast('النور رجع','good');
  else if(e.type==='splash'){sound.splash();damage(6,'Water');toast('الميه غرّقت العلبة','bad');}else if(e.type==='bark')sound.bark(e.d,((e.z-bike.z)*Math.cos(bike.h)-(e.x-bike.x)*Math.sin(bike.h))/12);else if(e.type==='bite'){wob=Math.max(wob,.5);damage(3,'Dog');toast('كلب شد العلبة','bad');}}
 const d=street.dark();if(d!==dark){dark=city.dark=d;light();}}
// Closed crossings and the train itself.
function rails(ev){const n=RAIL.cols.some(c=>Math.abs(bike.x-c)<7);if(!n&&Math.abs(bike.z-RAIL.track)>20)return;gateT=Math.max(0,gateT-1/60);
 for(const c of RAIL.cols){if(Math.abs(bike.x-c)>7||!city.shut(c))continue;if(time-(stats.toot??-9)>9&&Math.abs(bike.z-RAIL.track)<90){stats.toot=time;sound.train(Math.abs(city.train.position.x-bike.x));}const q=bike.z>RAIL.z1-.6?push(bike,c-6,c+6,RAIL.z1-2,RAIL.z1+.5):bike.z<RAIL.z0+.6?push(bike,c-6,c+6,RAIL.z0-.5,RAIL.z0+2):null;if(q){hit(bike,q,ev);if(!gateT){gateT=3;toast('المزلقان مقفول، القطر بيعدي');}}}
 const x=city.train.position.x,q=push(bike,x-137,x+10.5,RAIL.track-1.6,RAIL.track+1.6);if(q)hit(bike,q,ev,10);}
// What the customer says about the way you ride: going off, running late, getting close; small talk otherwise.
function gossip(o,len){
 if(!o.to.moving&&o.kind!=='train'&&len<70&&!o.close&&!talk.busy){o.close=true;talk.react('near',o);return;}
 o.best=Math.min(o.best,len);if(!o.to.moving&&len>o.best+75){o.best=len;if(!talk.busy){talk.react('wrong',o);return;}}
 const left=o.limit-o.time;if(o.kind!=='train'&&!o.hot&&left<18&&left>4&&!talk.busy){o.hot=true;talk.react('late',o);return;}
 if(left<-3&&o.hot!=='over'&&!talk.busy){o.hot='over';talk.react('over',o);return;}
 if(!talk.busy&&talk.quiet>14&&len>160&&!o.chatted){o.chatted=true;talk.chat(o);}}
function deliver(o,i){
 const r=settle(o);o.status='done';day.done++;day.marks+=r.late?'l':'g';money+=r.pay;stats.fees+=o.fee;stats.tips+=r.tip;stats.cod+=o.total;stats.pieces+=pieces(o.items);stats.last=o.items[0];stats.stars.push(r.stars);if(o.car)o.car.job=false;sound.deliver();toast(r.late?`${o.first}: وصل متأخر. +${r.pay} ج.م`:`اتسلّم لـ${o.first}. +${r.pay} ج.م`,'good');
 const fresh=o.items.filter(p=>!save.album.includes(p.handle));save.album.push(...fresh.map(p=>p.handle));save.orders++;stats.pieces2+=fresh.length;combo=r.late||o.health<50?0:combo+1;gain((XP.order+r.stars*XP.star+(r.bonus?XP.job:0)+fresh.length*XP.piece)*boost(combo));mission('order');mission('combo',combo);if(o.health>=100)mission('clean');if(r.bonus)mission('job');if(fresh.length)mission('piece',fresh.length);if(day.done===day.target){if(day.quick)endIn=3.5;else gain(XP.target);mission('target');}if(day.rival&&!day.beat&&money>day.rival.money){day.beat=true;gain(XP.beat);banner(`عدّيت ${day.rival.name}!`,`+${XP.beat} XP`);}
 stats.bonus+=r.bonus;bike.energy=Math.min(1,bike.energy+.25);doing=0;life.confetti(o.to.x,1.6,o.to.z);talk.react(o.health<80?excuse(o):r.late?'slow':'good',o);
 const left=orders.map((q,k)=>({k,q})).filter(({q})=>q.status==='bag').map(({k,q})=>({k,d:route(bike,q.to).length})).sort((a,b)=>a.d-b.d);way=null;wayT=0;
 if(left.length){if(orders[active]?.status!=='bag')active=left[0].k;drawOrders();ringUp();}else{active=-1;rebase();drawOrders();if(!closed(day)&&endIn<=0)talk.office(reached(day)&&!day.extra?'target':'back');}}

// Races on the corniche. The street is closed to cars; the rules and the other riders are in race.js.
function drawRaces(){$('#cash3').textContent=num(save.wallet)+' ج.م';const t=save.race.d===today();$('#raceList').innerHTML=RACES.map((r,i)=>{const shut=i>save.race.open,won=save.race.wins[i],paid=t?save.race.paid[i]:0;return `<li class="${shut?'shut':''}"><div><b>${r.name}</b><span>${r.how}، ضد ${r.rivals===2?'اتنين':r.rivals}</span><span class="pay">الأول ${r.pay[0]} ج.م${r.pay[1]?`، التاني ${r.pay[1]}`:''}${r.pay[2]?`، التالت ${r.pay[2]}`:''}</span>${won?`<span>كسبته ${won} مرة</span>`:''}${paid===r.pay[0]?`<span>خدت جايزة النهارده. الفوز تاني بـ ${Math.round(paid/15)*5} ج.م</span>`:''}</div><button type="button" data-i="${i}" ${shut?'disabled':''} class="${i===save.race.open?'main':''}">${shut?'مقفول':'ادخل'}</button></li>`;}).join('');
 $('#raceNote').textContent=save.race.open<RACES.length-1?`اكسب ${RACES[save.race.open].name} عشان تفتح اللي بعده.`:'كل السباقات مفتوحة.';}
function startRace(i){brawl.clear();sound.start();clearRace();stats=fresh();money=banked=due=0;combo=0;endIn=0;orders=[];active=-1;detour=null;way=null;hint='';talk.reset();law.clear();street.stop();brawl.clear();drops.clear();city.dark=dark=0;day=newDay(0);const T=RACES[i];day.time=(T.hour-10)/14*day.seconds;
 race=new Race(i,1+Math.floor(Math.random()*4e9));const {x,z}=race.me;bike=Object.assign(newBike(),{x,z,h:-Math.PI/2,energy:.5});crate=Math.max(1,save.crate);equip();camH=bike.h;wob=hop=hopV=0;traffic.close(COURSE.x);raceView.set(race);document.body.dataset.race=i;drawOrders();light();first=true;show('ride');raceHud();}
function clearRace(){if(!race)return;race=null;raceView.set(null);traffic.close();delete document.body.dataset.race;day=newDay(save.target);bike=newBike();camH=bike.h;crate=save.crate;wear();light();first=true;}
function leaveRace(){clearRace();sound.engine(0,0,false);drawRaces();show('races');}
function raceStep(dt){time+=dt;const on=k=>keys.has(k)||held.has(k)?1:0;input.gas=on('gas');input.brake=on('brake');input.steer=on('right')-on('left');input.boost=on('boost');if(race.me.done)Object.assign(input,{gas:0,boost:0,brake:bike.v>6?1:0});
 const ev=[...(race.live?stepBike(bike,input,dt):[]),...traffic.update(dt,bike,time)];for(const e of race.step(dt,bike)){
  if(e.type==='count'){$('#count').textContent=e.n;$('#count').className='show';sound.tone(440,.2,0,.16);}
  else if(e.type==='go'){$('#count').textContent='اطلع!';$('#count').className='show go';sound.tone(880,.5,0,.2);setTimeout(()=>$('#count').className='',900);}
  else if(e.type==='pad'){bike.energy=Math.min(1,bike.energy+.3);bike.v+=3.5;sound.coin(6);}
  else if(e.type==='cone'){bike.v*=.78;wob=Math.max(wob,.5);sound.bump();life.confetti(e.item.x,.6,e.item.z);}
  else if(e.type==='touch'){wob=Math.max(wob,.35);sound.bump();}
  else if(e.type==='finish'){sound.deliver();life.confetti(bike.x,2.2,bike.z);toast(e.place===1?'وصلت الأول!':`وصلت في المركز ${e.place}`,e.place<4?'good':'');}
  else if(e.type==='end'){endRace(e.place);return;}}
 for(const e of ev){if(e.type==='crash'){if(wob>.6)continue;wob=1;knock(e,true);sound.crash(Math.min(1,Math.max(.4,e.speed/18)));navigator.vibrate?.(120);}else if(e.type==='bump'){if(e.speed>5){hopV=Math.min(3.4,e.speed*.15);sound.bump();}}else if(e.type==='drift'){sound.skid();gain(XP.drift);}}
 if(hopV||hop){hopV-=13*dt;hop+=hopV*dt;if(hop<=0)hop=hopV=0;}bike.y=hop;wob=Math.max(0,wob-dt*1.5);sound.around(.45,0);showBanner(dt);trail(dt);
 const off=Math.abs(bike.x-COURSE.x);hint=!race.live?'استعد':off>16?'ارجع للكورنيش':race.T.back&&!race.turned&&race.T.len-race.me.s<90?'لف حوالين العلامة وارجع':Math.sin(bike.h)*(race.turned?1:-1)<-.5&&bike.v>4?'إنت ماشي بالعكس':'';}
const PLACES=['','الأول','التاني','التالت','الرابع','الخامس','السادس'];
function raceHud(){const r=race.rank(),n=race.racers.length;$('#speed').textContent=Math.round(Math.abs(bike.v)*3.6);$('#dest').textContent=hint||`المركز ${PLACES[r]}`;$('#dist').textContent=`باقي ${num(Math.max(0,race.len-race.me.s))} م`;$('#hour').textContent=`${r} من ${n}`;$('#tally').textContent=clock(Math.max(0,race.t));$('#limit').hidden=true;$('#hold').hidden=true;$('#nav').classList.remove('chase');$('#tank i').style.transform=`scaleX(${bike.energy.toFixed(3)})`;$('#tank').classList.toggle('full',bike.energy>.98);
 $('#orders').innerHTML=race.ranks().map((q,i)=>`<p class="rk${q.kind==='me'?' me':''}" style="--c:${q.c||'#b68af6'}"><b>${i+1}</b><span>${esc(q.name)}</span></p>`).join('');drawMap();}
function endRace(place){const {tier}=race,list=race.ranks(),t=race.me.done,r=prize(save,tier,place,today());if(place>1&&!t)list.sort((a,b)=>(a.kind==='me')-(b.kind==='me'));money=0;gain(raceXp(tier,place));keep();sound.engine(0,0,false);sound.around(0,0);
 $('#resTitle').textContent=place===1?'كسبت السباق':`المركز ${PLACES[place]}`;$('#resLead').textContent=RACES[tier].name+(t?`، وقتك ${t.toFixed(1)} ثانية`:'، السباق خلص قبل ما توصل');$('#resPay').textContent=num(r.pay);$('#resNew').hidden=!r.opened;if(r.opened)$('#resNew').textContent=`اتفتح ${RACES[tier+1].name}`;$('#resList').innerHTML=list.map((q,i)=>`<li class="${q.kind==='me'?'me':''}"><b>${i+1}</b><span>${esc(q.name)}</span><em>${q.done?q.done.toFixed(1)+' ث':''}</em></li>`).join('');$('#rerun').dataset.i=tier;show('result');}
$('#race1').onclick=()=>{drawRaces();show('races');};$('#raceList').onclick=e=>{const b=e.target.closest('button');if(b){sideways();startRace(+b.dataset.i);}};$('#rerun').onclick=e=>{sideways();startRace(+e.currentTarget.dataset.i);};$('#toRaces').onclick=leaveRace;$('#leave3').onclick=()=>{targets();show('menu');};$('#refuel').onclick=e=>{refuel();e.currentTarget.blur();};
$('#fix').onclick=()=>{const c=Math.min(mend(crate),Math.max(0,cash()));money-=c;stats.mend+=c;crate=100;stash();bank();keep();equip();sound.level();fixBox();speak('fixed');boss.forgive();$('#office .main').focus();};

// Choosing a bike.
$('#bikes').onclick=e=>{const b=e.target.closest('button');if(!b)return;seeB=+b.dataset.i;$('#bikeTip').textContent='';wear(save.own.includes(seeB)?[seeB,...save.gear[seeB],0,0]:[seeB,0,0,0,0,0,0,0,0]);drawGarage();paints();if(save.own.includes(seeB)&&seeB!==save.ride)$('#takeBike').onclick();$(`#bikes [data-i="${seeB}"]`).focus();};// a bike you own is yours to ride at a tap
$('#takeBike').onclick=()=>{const old=save.ride;if(save.own.includes(seeB))save.ride=seeB;else if(!buyBike(save,seeB))return;sound.start();sound.level();
 // With a load waiting at the office the bike must be able to carry it.
 const n=from==='office'&&mine()?bagged().length:0;if(capacity(kitOf(save))<n){save.ride=old;$('#bikeTip').textContent=`${BIKES[seeB].name} مش هتشيل الـ ${n} أوردرات اللي مستنيينك. وصّلهم الأول.`;}keep();drawGarage();paints();$('#leave').focus();};

// Choosing who rides.
const pickHero=()=>seeH?seeH==='custom'?{id:'custom',...save.custom,name:save.custom.name||'شخصيتك'}:HEROES.find(h=>h.id===seeH):heroOf(save);
function drawHeroes(){const n=level(save.xp).n,h=pickHero(),id=h.id,ok=has(save,id,n),p=id==='custom'?CUSTOM:h.price;$('#cash4').textContent=num(save.wallet)+' ج.م';
 const card=(id,name,c,d,note)=>`<button type="button" data-h="${id}" aria-pressed="${id===h.id}"><i style="background:linear-gradient(135deg,${c} 55%,${d} 55%)"></i><span>${esc(name)}</span><small>${note}</small></button>`;
 $('#cast').innerHTML=cast(save).map(q=>card(q.id,q.name,q.c,q.d,save.hero===q.id?'معاك دلوقتي':has(save,q.id,n)?'مفتوح':`مستوى ${q.need}`)).join('')+card('custom',save.custom.name||'شخصيتك',save.custom.c,save.custom.d,save.hero==='custom'?'معاك دلوقتي':has(save,'custom',n)?'بتاعتك':num(CUSTOM)+' ج.م');
 $('#heroTip').textContent=ok?id==='custom'?'غيّر فيها براحتك.':id==='dom'?'صاحب المكان بنفسه.':'':id==='custom'?'جرّب الشكل هنا الأول، وبعدين اشتريها.':`بيتفتح لوحده في مستوى ${h.need}، أو تدفع وتاخده دلوقتي.`;
 const b=$('#takeHero');b.hidden=save.hero===id||!ok&&!p;b.disabled=!ok&&save.wallet<p;b.textContent=ok?'العب بيه':save.wallet<p?`ناقصك ${num(p-save.wallet)} ج.م`:`خده بـ ${num(p)} ج.م`;
 $('#maker').hidden=id!=='custom';if(id==='custom'){const q=save.custom,chips=(l,k)=>l.map(([v,t])=>`<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${q[k]===v}">${t}</button>`).join(''),inks=k=>INKS.map((v,i)=>`<button type="button" data-k="${k}" data-v="${v}" style="--p:${v}" aria-pressed="${q[k]===v}" aria-label="لون ${i+1}"></button>`).join('');$('#mkHead').innerHTML=chips(HEADS,'head');$('#mkHat').innerHTML=chips(HATS,'hat');$('#mkC').innerHTML=inks('c');$('#mkD').innerHTML=inks('d');if(document.activeElement!==$('#mkName'))$('#mkName').value=q.name;}
 rider.hero(h);}
$('#hero1').onclick=()=>{seeH=save.hero;drawHeroes();show('heroes');};$('#cast').onclick=e=>{const b=e.target.closest('button');if(!b)return;seeH=b.dataset.h;if(has(save,seeH,level(save.xp).n)){save.hero=seeH;keep();}drawHeroes();$(`#cast [data-h="${seeH}"]`).focus();};
$('#takeHero').onclick=()=>{const n=level(save.xp).n;if(has(save,seeH,n))save.hero=seeH;else if(!buyHero(save,seeH,n))return;keep();sound.start();sound.level();drawHeroes();$('#leave2').focus();};
$('#maker').onclick=e=>{const b=e.target.closest('button');if(!b)return;const {k,v}=b.dataset;save.custom=cleanCustom({...save.custom,[k]:v});keep();drawHeroes();$(`#maker [data-k="${k}"][data-v="${v}"]`).focus();};$('#mkName').oninput=e=>{save.custom=cleanCustom({...save.custom,name:e.target.value});keep();drawHeroes();};
$('#leave2').onclick=()=>{seeH=null;wear();targets();show('menu');};

if(!rival&&new URLSearchParams(location.search).get('c'))setTimeout(()=>toast('لينك التحدي ده من نسخة قديمة. خلّي صاحبك يبعت واحد جديد'),1500);
// The owner's private link: #owner=key. Only the fingerprint of the key is in the code.
{const k=/^#owner=(.+)$/.exec(location.hash);if(k){history.replaceState(null,'',location.pathname+location.search);isOwner(k[1]).then(ok=>{if(!ok)return;save.boss=true;save.hero='dom';keep();wear();targets();toast('أهلًا يا صاحب المكان. DOM معاك','good');});}}

// Camera, light and markers follow the state.
const eye=new T.Vector3(),look=new T.Vector3(),inside=(x,z,r)=>NEAR.solids(x,z).some(s=>x>s.x0-r&&x<s.x1+r&&z>s.z0-r&&z<s.z1+r);let fov=60,first=true,tilt=0,wasBack=false,shown=-1;
// The phone on the bars, and what knocks leave on the visor.
function dash(dt){if((dashT-=dt)>0)return;dashT=.1;const t=rider.screen,g=t.image.getContext('2d'),W=224,H=160,kmh=Math.round(Math.abs(bike.v)*3.6);g.fillStyle='#17111f';g.fillRect(0,0,W,H);g.fillStyle=race?'#f3b13c':paintOf();g.fillRect(0,0,W,7);g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
 if(way&&turnAt!==null&&!race){g.save();g.translate(60,74);g.rotate(turnAt-bike.h);g.beginPath();g.moveTo(0,-44);g.lineTo(34,34);g.lineTo(0,17);g.lineTo(-34,34);g.closePath();g.fill();g.restore();g.fillStyle='#f3e4cc';g.font='700 26px "Readex Pro",Arial';g.fillText(num(Math.round(way.length/10)*10)+' م',60,138);}
 g.fillStyle='#fff';g.font='900 68px "Readex Pro",Arial';g.fillText(String(kmh),way&&!race?162:112,72);g.fillStyle='#bfa9c9';g.font='700 22px "Readex Pro",Arial';g.fillText('كم/س',way&&!race?162:112,118);g.fillStyle=bike.boosting?'#ffb04a':'#8c5bd0';g.fillRect(118,143,90*bike.energy,8);t.needsUpdate=true;}
function pose(dt){
 const on=mode==='ride'||mode==='pause',fp=on&&save.view===1,lie=fallT?Math.min(1,fallT<.3?1-(1-fallT/.3)**2:(FALL-fallT)/.55):0;rider.first(fp&&!foot);runner.first(fp&&!!foot);if(camera.near!==(fp?.1:.2)){camera.near=fp?.1:.2;camera.updateProjectionMatrix();}document.body.classList.toggle('fp',fp);if(foot){const k=Math.min(1,foot.t/.7),e=k*k*(3-2*k);rider.pose({x:foot.fx+(foot.x-foot.fx)*e,z:foot.fz+(foot.z-foot.fz)*e,h:foot.h,v:0,steer:.7*e,lean:-.15*e,boosting:false,y:0},time,dt);runner.pose(bike,time,dt,{pour:foot.pour,wob:calm?0:wob,bare:!!foot.part,hold:foot.part&&street.row.cur?.between?1:0});}else rider.pose(bike,time,dt,calm?0:wob,lie,fallSide);rider.beam.visible=(mode==='ride'||mode==='pause')&&hour(day)>17;const w=VW,h=VH;patch.visible=!sun.castShadow;patch.position.set(bike.x,.06,bike.z);patch.rotation.y=-bike.h;
 if(mode!=='ride'&&mode!=='pause'){// slow swing around the front; the picture shifts so DOM stays clear of the panel
  const a=bike.h-.5+Math.sin(time*.22)*(calm?0:.34),wide=w>h*1.15,two=mode==='office'&&bossOut(),d=(wide?4.3:5.4)+(two?1.1:0),cx=two?(bike.x+boss.at.x)/2:bike.x,cz=two?(bike.z+boss.at.z)/2:bike.z;look.set(cx,wide?1.12:.75,cz);camera.position.set(cx+Math.cos(a)*d,1.75,cz+Math.sin(a)*d);camera.lookAt(look);if(wide)camera.setViewOffset(w,h,w*.2,0,w,h);else camera.setViewOffset(w,h,0,h*.24,w,h);fov=50;first=true;}
 else if(fp){if(camera.view?.enabled)camera.clearViewOffset();
  // From inside the helmet: the head follows the bike, looks into the corner and nods with the road.
  const sp=Math.abs(bike.v),tall=h>w,bob=calm?0:Math.min(1,sp/12),rear=back?Math.PI:0;camH=bike.h;tilt=first?0:tilt+(bike.steer*.2*Math.min(1,sp/8)-tilt)*Math.min(1,dt*7);
  if(foot)eye.set(bike.x+Math.cos(bike.h)*.16,1.72+hop+(calm?0:Math.abs(Math.sin(time*(3+sp*.5)))*.05*Math.min(1,sp/6)),bike.z+Math.sin(bike.h)*.16);else rider.eye(eye.set(back?-.05:-.31,back?1.95:1.53,0));eye.y+=Math.sin(time*11)*.007*bob+Math.sin(time*47)*wob*(calm?0:.03);camera.position.copy(eye);const yaw=bike.h+rear+(back?0:tilt),p=(back?-.1:-.15)+(calm?0:Math.sin(time*5.5)*.003*bob)-lie*.1+(calm?0:(bike.boosting?.05:0));
  look.set(eye.x+Math.cos(yaw),eye.y+Math.tan(p),eye.z+Math.sin(yaw));camera.lookAt(look);camera.rotateZ((back?1:-1)*(bike.lean*(calm?0:.62)+fallSide*lie*.8));
  const want=(tall?84:70)+sp*.6+((bike.boosting||bike.sprint)&&!calm?9:0);fov=first?want:fov+(want-fov)*Math.min(1,dt*4);first=false;dash(dt);}
 else{
  if(camera.view?.enabled)camera.clearViewOffset();const head=bike.h+(back?Math.PI:0);if(back!==wasBack){first=true;wasBack=back;}const diff=Math.atan2(Math.sin(head-camH),Math.cos(head-camH));camH=first?head:camH+diff*Math.min(1,dt*(bike.drift>0?2.6:4.8));tilt+=(bike.lean*(calm?0:.13)-tilt)*Math.min(1,dt*5);
  const sp=Math.abs(bike.v),tall=h>w,fx=Math.cos(camH),fz=Math.sin(camH),shake=calm?0:wob*.1;let d=(tall?5.9:4.6)+sp*.05;while(d>1.8&&inside(bike.x-fx*d,bike.z-fz*d,.5))d-=.3;
  eye.set(bike.x-fx*d,2.3+sp*.012+hop*.4+Math.sin(time*47)*shake,bike.z-fz*d);if(first)camera.position.copy(eye);else camera.position.lerp(eye,Math.min(1,dt*14));const turn=bike.steer*Math.min(1,sp/10)*1.1;look.set(bike.x+fx*7-fz*turn,1.4,bike.z+fz*7+fx*turn);camera.lookAt(look);camera.rotateZ(-tilt);
  const want=(tall?68:60)+sp*.6+(bike.boosting&&!calm?7:0);fov=first?want:fov+(want-fov)*Math.min(1,dt*3);first=false;}
 if(Math.abs(camera.fov-fov)>.02){camera.fov=fov;camera.updateProjectionMatrix();}
 sun.target.position.set(Math.round(bike.x/4)*4,0,Math.round(bike.z/4)*4);sun.position.copy(city.sun).multiplyScalar(95).add(sun.target.position);city.update(time,mode==='office'||mode==='garage'?0:dt,camera.position,G[q].near,G[q].view);
 life.update(time,dt,bike,renderer.domElement.height);drops.pose(time,bike,mode==='ride'||mode==='pause');police.pose(time,law,bike,mode==='ride'||mode==='pause');shops.update(bike,Math.min(130,G[q].near*.9+20));street.pose(time,dt,camera.position);brawl.pose(time,bike);raceView.pose(time,race,bike,camera.position);{const d=Math.hypot(STORE.x-bike.x,STORE.z-bike.z);boss.pose(dt,time,bike,race||!bossOut()||d>140?'off':mode==='office'||mode==='garage'&&from==='office'?'office':mode==='ride'||mode==='pause'?active<0&&endIn<=0&&!closed(day)?'wait':d<60?'ride':'off':'off');}
 const bright=hour(day)<16?.6:1;marks.forEach((m,i)=>{const o=markOf(i);m.g.visible=!race&&['ride','pause','office'].includes(mode)&&(i===HQ?active<0&&!detour&&mode==='ride'&&endIn<=0:i===GAS?!!detour:o?.status==='bag');if(!m.g.visible)return;m.ring.scale.setScalar((o.kind==='zaffa'?2.2:o.car||i>=HQ?1.35:1)+Math.sin(time*4)*.05);m.beam.opacity=(i===active||i>=HQ?.24:.1)*bright;m.man.rotation.y=Math.atan2(m.g.position.z+m.man.position.z-bike.z,bike.x-m.g.position.x-m.man.position.x);m.man.position.y=.16;if(m.fig){m.fig.wave.rotation.x=-2.55+Math.sin(time*7+i)*.28;m.fig.g.rotation.x=Math.sin(time*3.5+i)*.025;}});
 chev.visible=mode==='ride'&&!!way;if(chev.visible)guide();}
// Calls fn(start distance, length, a, b, angle) for each leg of the route until it returns false.
function walk(pts,fn){let acc=0;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],l=Math.hypot(b.x-a.x,b.z-a.z);if(l<.01)continue;if(fn(acc,l,a,b,Math.atan2(b.z-a.z,b.x-a.x))===false)return;acc+=l;}}
function guide(){
 chev.material.color.set(paintOf());let pts=way.points,n=0;
 {const [a,b]=pts,vx=b.x-a.x,vz=b.z-a.z,l=vx*vx+vz*vz;if(l>0){const t=clamp(((bike.x-a.x)*vx+(bike.z-a.z)*vz)/l,0,1);pts=[{x:a.x+vx*t,z:a.z+vz*t},...pts.slice(1)];}}
 const gap=6,off=calm?0:time*5%gap;turnAt=Math.atan2(goal().to.z-bike.z,goal().to.x-bike.x);let turned=false,total=0;walk(pts,(acc,l)=>{total=acc+l;});
 walk(pts,(acc,l,a,b,ang)=>{
  if(!turned&&acc+l>=16){const t=clamp((16-acc)/l,0,1);turnAt=Math.atan2(a.z+(b.z-a.z)*t-bike.z,a.x+(b.x-a.x)*t-bike.x);turned=true;}
  for(let s=Math.max(1,Math.ceil((acc-off)/gap))*gap+off;s<acc+l&&n<CHEV;s+=gap){const t=(s-acc)/l,row=Math.abs(b.x-a.x)>Math.abs(b.z-a.z),side=acc+l>=total-1&&l<14?0:row?(ZS.find(r=>Math.abs(r.z-a.z)<1)?.w||0)*(a.z===-50?.21:.19):2.6,x=a.x+(b.x-a.x)*t-(row?0:Math.sign(b.z-a.z)*side),z=a.z+(b.z-a.z)*t+(row?Math.sign(b.x-a.x)*side:0);if(Math.hypot(x-CLOCK.x,z-CLOCK.z)<4)continue;tmp.position.set(x,.2,z);tmp.rotation.y=-ang;tmp.updateMatrix();chev.setMatrixAt(n++,tmp.matrix);}
  return n<CHEV;});chev.count=n;chev.instanceMatrix.needsUpdate=true;}

// Graphics settings. dpr: sharpness, shadow: map size (0 = none) over reach metres, near: small parts, view: how far the town is drawn.
const G=[
 {name:'خفيفة',dpr:1,shadow:0,reach:0,near:60,view:185,people:18,crowd:45},
 {name:'متوسطة',dpr:1.3,shadow:1024,reach:28,near:100,view:290,people:36,crowd:75},
 {name:'عالية',dpr:1.7,shadow:1024,reach:45,near:150,view:400,people:72,crowd:110},
 {name:'فائقة',dpr:2,shadow:2048,reach:45,near:230,view:490,people:72,crowd:125}];
// Automatic: a first guess from the device, then one step down whenever frames stay slow. What it learns is kept.
const guess=()=>!touch?3:(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=3?0:1;
let q=3,dip=1,ema=16,slow=0,told=false,VW=1,VH=1,half=false,odd=0;
function size(){
 // A phone held upright still gets the sideways game: the page itself is turned.
 document.body.classList.toggle('turn',touch&&innerHeight>innerWidth);VW=document.body.clientWidth||innerWidth;VH=document.body.clientHeight||innerHeight;
 renderer.setPixelRatio(Math.max(.6,Math.min(devicePixelRatio||1,touch?G[q].dpr:Math.min(1.75,G[q].dpr))*dip));renderer.setSize(VW,VH,false);camera.aspect=VW/VH;camera.updateProjectionMatrix();map.width=map.height=Math.round(150*Math.min(q?2:1.3,devicePixelRatio||1));first=true;}
function apply(){
 q=save.gfx<0?save.auto<0?guess():save.auto:save.gfx;const g=G[q],c=sun.shadow.camera;sun.castShadow=!!g.shadow;
 if(g.shadow){Object.assign(c,{left:-g.reach,right:g.reach,top:g.reach,bottom:-g.reach});c.updateProjectionMatrix();if(sun.shadow.mapSize.x!==g.shadow){sun.shadow.mapSize.setScalar(g.shadow);sun.shadow.map?.dispose();sun.shadow.map=null;}}
 camera.far=g.view;city.detail(q>1);scene.fog.near=g.view*.14;scene.fog.far=g.view*.84;slow=0;ema=16;size();}
document.querySelectorAll('.cams').forEach(el=>el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;flip(+b.dataset.v);el.querySelector(`[data-v="${save.view}"]`).focus();if(mode==='pause'){pose(0);renderer.render(scene,camera);}}));
function graphics(){for(const el of document.querySelectorAll('.cams'))el.innerHTML=['ورا المكنة','شخص أول'].map((n,i)=>`<button type="button" role="radio" data-v="${i}" aria-checked="${i===save.view}">${n}</button>`).join('');const on=save.gfx;for(const el of document.querySelectorAll('.gfx'))el.innerHTML=[[-1,'تلقائي'],...G.map((g,i)=>[i,g.name])].map(([i,n])=>`<button type="button" role="radio" data-g="${i}" aria-checked="${i===on}">${n}</button>`).join('');}
document.querySelectorAll('.gfx').forEach(el=>el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;save.gfx=+b.dataset.g;if(save.gfx<0)save.auto=-1;dip=1;told=false;keep();apply();graphics();el.querySelector(`[data-g="${save.gfx}"]`).focus();if(mode==='pause'){pose(0);renderer.render(scene,camera);}}));
addEventListener('resize',size);
function adapt(ms){
 if(ms>250)return;ema+=(ms-ema)*.04;slow=ema>27?slow+ms:0;if(slow<2200)return;slow=0;
 if(save.gfx>=0){if(!told&&save.gfx){told=true;toast('اللعبة تقيلة؟ قلّل الجرافيكس من زرار الإيقاف');}return;}
 if(q){save.auto=q-1;keep();apply();}else if(dip>.7){dip-=.15;ema=16;size();}else if(touch&&!half){half=true;ema=16;}}
// Phones: fill the screen and hold it sideways where the browser allows it (Android). iPhones get the turned page.
let awake=null;const wake=async on=>{try{if(on&&!awake&&!document.hidden)awake=await navigator.wakeLock?.request('screen');else if(!on&&awake){await awake.release();awake=null;}}catch{awake=null;}};
async function sideways(){if(!touch)return;wake(true);try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen?.({navigationUI:'hide'});await screen.orientation?.lock?.('landscape');}catch{}}
if(touch&&/iPhone|iPod/.test(navigator.userAgent)&&!navigator.standalone)$('#ios').hidden=false;
let last=performance.now();
// A phone that heats up slows itself down. Menus and the office don't need 60 frames, and the weakest phones ride at 30 so they stay cool.
const fps=()=>!touch?0:mode==='pause'?12:mode!=='ride'?30:half?30:0;
function frame(now){
 requestAnimationFrame(frame);const cap=fps();if(cap&&now-last<1000/cap-4)return;const ms=Math.max(0,now-last);let dt=Math.min(.05,ms/1000);last=now;if(snail>0&&mode==='ride'){snail-=dt;dt*=.28;}if(mode==='ride'){visor=Math.max(0,visor-dt*.22);const v=Math.round(visor*20)/20;if(v!==shown){shown=v;$('#visor').style.setProperty('--hit',v);}$('#visor').classList.toggle('rush',bike.boosting&&!calm);}
 if(mode==='ride'){const n=Math.max(1,Math.ceil(dt/.0125));for(let i=0;i<n&&mode==='ride';i++)step(dt/n);traffic.crowd(dt,bike,time,G[q],mode==='ride');if(mode==='ride'){sound.engine(foot?0:bike.v,input.gas,!foot);adapt(ms);}}
 else if(mode!=='pause'){time+=dt;traffic.update(dt,bike,time);traffic.crowd(dt,bike,time,G[q]);}
 if(touch&&sun.castShadow)renderer.shadowMap.needsUpdate=(odd^=1)===1||mode!=='ride';
 if(mode!=='pause'){if(mode!=='ride')showBanner(dt);pose(dt);}if(mode==='ride')hud(dt);renderer.render(scene,camera);}
setBase(save.base);bike=newBike();camH=bike.h;wear();targets();light();apply();show('menu');document.body.classList.add('ready');requestAnimationFrame(frame);
// Test hook, only with #debug in the address.
if(location.hash==='#debug')window.game={boss,brawl,refuel,startRace,equip,wear,damage,get fall(){return fallT;},get foot(){return foot;},runner,flip,set back(v){back=v;},get race(){return race;},get crate(){return crate;},set crate(v){crate=v;},get detour(){return detour;},set money(v){money=v;},drops,rider,banners,law,street,sound,life,talk,camera,renderer,scene,city,traffic,hornNow:horn,choose,ride,office,finish,get s(){return {mode,label,line:lastLine,hint,save,town,base:STORE,bike,day,orders,active,money,way,stats,endIn,q,ema,auto:save.gfx<0,calls:renderer.info.render.calls,tris:renderer.info.render.triangles};},keys,start,show,tick(sec,fn){for(let t=0;t<sec&&mode==='ride';t+=1/60){fn?.();step(1/60);traffic.crowd(1/60,bike,time,G[q],true);if(mode==='ride')pose(1/60);}if(mode==='ride'){hudT=0;hud(0);}else pose(0);renderer.render(scene,camera);}};

