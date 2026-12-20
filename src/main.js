// Game shell: scene, camera, input, HUD and the working day. Rules live in logic.js, orders.js and map.js.
import * as T from 'three';
import {XS,ZS,CW,NEAR,CLOCK,STORE,SPANS,ROWS,BLOCKS,AREAS,LIMIT,RAIL,CANAL,newBike,stepBike,push,hit,route,onRoad,settle,ready,JOBS,BEANIES,PAINTS,CROSSING,TARGETS,newDay,makeBatch,hour,closed,reached,tripSize,pieces,XP,level,title,HOODS,HORNS,MISSIONS,tank,armor,opens,nextOpen,count as countUp,boost,daily,load,dice,pack,unpack,cleanName} from './logic.js';
import {PRODUCTS} from './products.js';
import {makeDrops} from './drops.js';
import {makeCity} from './city.js';
import {makeTraffic} from './traffic.js';
import {figure} from './people.js';
import {makeRider} from './rider.js';
import {Kit} from './mesh.js';
import {sound} from './audio.js';
import {Law} from './law.js';
import {makePolice} from './police.js';
import {makeStreet} from './street.js';
const $=s=>document.querySelector(s),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),num=n=>Math.round(n).toLocaleString('en-US'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clock=s=>{const a=Math.max(0,Math.ceil(s));return Math.floor(a/60)+':'+String(a%60).padStart(2,'0');};
import {Talk} from './talk.js';
const save=load((()=>{try{return JSON.parse(localStorage.getItem('dom-delivery')||'{}');}catch{return {};}})());
// A friend's challenge arrives in the address (?c=...).
let rival=unpack(new URLSearchParams(location.search).get('c')||'');
const keep=()=>{try{localStorage.setItem('dom-delivery',JSON.stringify(save));}catch{}};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(pointer: coarse)').matches;if(touch)document.body.classList.add('touch');

let renderer;try{renderer=new T.WebGLRenderer({canvas:$('#view'),antialias:!touch,powerPreference:'high-performance'});}catch(e){document.body.classList.add('ready');$('#nogl').hidden=false;throw e;}
const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.2,490);scene.fog=new T.Fog(new T.Color().setRGB(.55,.23,.21),60,400);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const hemi=new T.HemisphereLight();scene.add(hemi);
const sun=new T.DirectionalLight(0xffb27a,2.7);Object.assign(sun.shadow.camera,{near:5,far:190});sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;scene.add(sun,sun.target);
const city=makeCity(scene),traffic=makeTraffic(scene),rider=makeRider(),life=city.life;scene.add(rider.root);rider.paint(PAINTS[save.paint]);rider.hood(HOODS[save.hood]);life.hats(new Set(save.hats));
const police=makePolice(scene,city.mats),street=makeStreet(scene,city.mats,traffic),drops=makeDrops(scene),law=new Law();
const wedding=traffic.cars.find(c=>c.type==='wedding');

// Soft patch under the bike for the light setting, where the sun casts no shadows.
const patch=new T.Mesh(new T.PlaneGeometry(2.9,1.5).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,4,32,32,32);r.addColorStop(0,'rgba(12,6,18,.75)');r.addColorStop(1,'rgba(12,6,18,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c);})()}));scene.add(patch);

// Destination markers: ring, light column and a waving customer. One per order, the last one is the office.
const HOME='#fff0c8',COLORS=['#b68af6','#ffb46b','#7fe0c0',HOME],nearest=(list,v)=>list.reduce((a,x)=>Math.abs(x-v)<Math.abs(a-v)?x:a);
const ringGeo=new T.RingGeometry(3.1,3.7,40).rotateX(-Math.PI/2),colGeo=new T.CylinderGeometry(3.4,3.4,26,28,1,true).translate(0,13,0);
const fade=(()=>{const c=document.createElement('canvas');c.width=4;c.height=64;const g=c.getContext('2d'),l=g.createLinearGradient(0,0,0,64);l.addColorStop(0,'#000');l.addColorStop(1,'#fff');g.fillStyle=l;g.fillRect(0,0,4,64);return new T.CanvasTexture(c);})();
const marks=COLORS.map(color=>{
 const g=new T.Group(),beam=new T.MeshBasicMaterial({color,alphaMap:fade,transparent:true,opacity:.4,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,fog:false});
 const ring=new T.Mesh(ringGeo,new T.MeshBasicMaterial({color,transparent:true,opacity:.9,depthWrite:false,fog:false})),man=new T.Group();ring.position.y=.24;g.add(ring,new T.Mesh(colGeo,beam),man);scene.add(g);return {g,beam,man,ring};});
const chevGeo=(()=>{const k=new Kit(),n=[0,1,0];k.quad([0,0,1],[.9,0,0],[.2,0,0],[-.7,0,1],n,null,'#fff').quad([.9,0,0],[0,0,-1],[-.7,0,-1],[.2,0,0],n,null,'#fff');return k.build();})();
const CHEV=16,chev=new T.InstancedMesh(chevGeo,new T.MeshBasicMaterial({transparent:true,opacity:.85,depthWrite:false,side:T.DoubleSide,fog:false}),CHEV),tmp=new T.Object3D();chev.frustumCulled=false;scene.add(chev);

// State.
const OFFICE={to:STORE,kind:'office'};
let lastLine=null;const bubble=(x,c='')=>`<p class="${x.dom?'dom':'cust'}${c}"><b>${esc(x.name)}</b> ${x.typing?'<i class="dots" aria-hidden="true"></i>':esc(x.text)}</p>`;
const talk=new Talk({show(l){const el=$('#talk');el.hidden=!l;if(!l){lastLine=null;return;}if(!l.typing)l.ring?sound.ring():sound.message(l.dom);el.innerHTML=(lastLine&&lastLine.dom!==l.dom?bubble(lastLine,' old'):'')+bubble(l);if(!l.typing)lastLine=l;}});
let mode='menu',day=newDay(save.target),orders=[],active=-1,bike=newBike(),time=0,money=0,wob=0,hop=0,hopV=0,way=null,wayT=0,camH=bike.h,stats,endIn=0,hint='',turnAt=null,smoke=0,doing=0,skyT=0,gateT=0,wail=0,dark=0,combo=0,roll=Math.random,bannerT=0;const banners=[];
const input={gas:0,brake:0,steer:0,boost:0},keys=new Set(),held=new Set(),goal=()=>orders[active]||OFFICE,paintOf=()=>COLORS[active<0?3:active],bagged=()=>orders.filter(o=>o.status==='bag');
const clock12=h=>{const m=Math.floor(h*60+.001),H=Math.floor(m/60)%24;return `${H%12||12}:${String(Math.floor(m%60/10)*10).padStart(2,'0')} ${H<12?'ص':'م'}`;};
// A customer who describes the place does not name it.
const label=o=>o.kind==='guess'?'مكان في '+o.to.area:o.to.name;
const count=()=>day.target?`${day.done} من ${day.target}`:`${day.done} أوردر`;
const light=()=>city.sky(hour(day),{hemi,sunLight:sun,fog:scene.fog});

// Screens.
function targets(){garage();graphics();$('#targets').innerHTML=TARGETS.map(n=>`<button type="button" role="radio" aria-checked="${n===save.target}" data-t="${n}"><b>${n||'مفتوح'}</b><span>${n?'أوردر':'لحد ما تقفل'}</span></button>`).join('');$('#best').textContent=save.best?`أحسن يوم: ${num(save.best)} ج.م`:'';paints();}
function paints(){const n=save.hats.length;$('#hats').textContent=`${n} من ${BEANIES.length}`;$('#paints').innerHTML=PAINTS.map((p,i)=>`<button type="button" data-p="${i}" style="--p:${p.c}" aria-pressed="${i===save.paint}" ${n<p.need?'disabled':''} aria-label="${p.name}${n<p.need?`، محتاج ${p.need} طواقي`:''}">${n<p.need?p.need:''}</button>`).join('');}
const slip=(o,i)=>`<li style="--c:${COLORS[i]}"><div class="who"><b>${esc(o.name)}</b><span>${o.to.moving?'متحرك':num(o.length)+' م'}</span></div><p class="to">${esc(label(o))}<span>${o.kind==='guess'?'':esc(o.to.area)}</span></p><ul>${o.items.map(p=>`<li><span dir="ltr">${p.n>1?p.n+' × ':''}${esc(p.title)}</span><i>${esc(p.kind)}</i><b>${num(p.price*p.n)}</b></li>`).join('')}</ul><div class="sum"><span>يدفع عند الاستلام</span><b>${num(o.total)} ج.م</b></div>${o.kind==='plain'?`<p>${esc(o.note)}</p>`:`<p class="job"><b>${esc(JOBS[o.kind].title)}</b> ${esc(JOBS[o.kind].how)}</p>`}</li>`;
// XP: every gain goes through here. A new level opens things and gets its own banner; so does a finished mission.
function gain(n){if(!n)return;const a=level(save.xp).n;save.xp+=Math.round(n);stats&&(stats.xp+=Math.round(n));const b=level(save.xp).n;for(let k=a+1;k<=b;k++){const o=opens(k);banner(`مستوى ${k}`,o.length?'اتفتح: '+o.join(' و'):title(k));bike.energy=1;bike.tank=tank(k);}meterXp();keep();}
function mission(on,n=1){for(const d of countUp(save,on,n)){banner('مهمة خلصت',`${d.text}. +${d.xp} XP`);gain(d.xp);}}
function banner(a,b){banners.push([a,b]);}
function showBanner(dt){if((bannerT-=dt)>0)return;const el=$('#banner');if(!banners.length){el.className='';return;}if(el.className){el.className='';bannerT=.3;return;}const [a,b]=banners.shift();el.innerHTML=`<b>${esc(a)}</b><span>${esc(b)}</span>`;el.className='show';bannerT=2.8;sound.level();if(mode==='ride')life.confetti(bike.x,2.2,bike.z);}
function meterXp(){const l=level(save.xp);$('#xp span').textContent=`مستوى ${l.n}`+(combo>1?` · سلسلة ×${boost(combo).toFixed(1)}`:'');$('#xp i').style.transform=`scaleX(${(l.left/l.need).toFixed(3)})`;}
const tasks=()=>save.missions.map(q=>{const d=MISSIONS[q.id];return `<li><span>${d.text}</span><b>${q.n}/${d.n}</b><div><i style="transform:scaleX(${q.n/d.n})"></i></div></li>`;}).join('');
const swatches=(list,cur,now,key,unit)=>list.map((p,i)=>`<button type="button" data-p="${i}" ${p.c?`style="--p:${p.c}"`:''} aria-pressed="${i===cur}" ${now<p.need?'disabled':''} aria-label="${p.name}${now<p.need?`، محتاج ${unit} ${p.need}`:''}">${p.c?now<p.need?p.need:'':now<p.need?`${p.name} ${p.need}`:p.name}</button>`).join('');
function garage(){const l=level(save.xp),nx=nextOpen(l.n);$('#rank').innerHTML=`<b>مستوى ${l.n}</b><span>${title(l.n)}</span>`;$('#rankbar i').style.transform=`scaleX(${l.left/l.need})`;$('#rankinfo').textContent=`${num(l.left)} من ${num(l.need)} XP`+(nx?`. مستوى ${nx.n} بيفتح ${nx.what}`:'')+(save.streak>1?`. بتلعب ${save.streak} أيام ورا بعض`:'');$('#tasks').innerHTML=tasks();$('#hoods').innerHTML=swatches(HOODS,save.hood,l.n,'hood','مستوى');$('#horns').innerHTML=swatches(HORNS,save.horn,l.n,'horn','مستوى');$('#albumN').textContent=`${save.album.length} من ${PRODUCTS.length}`;
 $('#dare').hidden=!rival;if(rival)$('#dare').innerHTML=`<b>${esc(rival.name)} بيتحداك</b><span>عمل ${num(rival.money)} ج.م في ${rival.done} أوردر. نفس الأوردرات مستنياك.</span><button type="button" id="accept">اقبل التحدي</button>`;}
const KINDS=[['tee','تيشرتات'],['hoodie','هوديز'],['sweat','سويت شيرت'],['pants','بناطيل'],['jeans','جينز'],['knit','تريكو'],['jacket','جواكت'],['cap','كابات'],['socks','شرابات'],['lamp','إضاءة'],['sticker','ستيكرات'],['key','ميداليات']];
function album(){const own=new Set(save.album);$('#shelf').innerHTML=KINDS.map(([k,name])=>{const all=PRODUCTS.filter(p=>p.type===k);if(!all.length)return '';const got=all.filter(p=>own.has(p.handle));return `<li><h3>${name}<b>${got.length} من ${all.length}</b></h3>${got.map(p=>`<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"><span dir="ltr">${esc(p.title)}</span><b>${num(p.price)} ج.م</b></a>`).join('')}${got.length<all.length?`<p>لسه ${all.length-got.length}</p>`:''}</li>`;}).join('');$('#albumlead').textContent=own.size?`وصّلت ${own.size} قطعة مختلفة من ${PRODUCTS.length}. دوس على أي قطعة تشوفها على الموقع.`:'كل قطعة توصّلها لزبون بتتضاف هنا. دي منتجات حقيقية من محل FANDOM.';show('album');}
// The link carries name, score, target and the seed of the day.
async function share(){const name=cleanName($('#nick').value);save.name=name;keep();const u=new URL(location.href);u.hash='';u.search='?c='+pack({name:name||'صاحبك',money,done:day.done,target:day.target,seed:day.seed});const text=`عملت ${num(money)} ج.م في دليفري DOM. وريني هتعمل كام بنفس الأوردرات!`;
 try{if(navigator.share&&touch){await navigator.share({text,url:u.href});return;}await navigator.clipboard.writeText(text+' '+u.href);$('#share').textContent='اللينك اتنسخ';}catch(e){if(e.name==='AbortError')return;$('#link').hidden=false;$('#link').value=u.href;$('#link').select();}}
// The office: hand over a load, or close the day. After the target it asks before giving more.
function office(){
 const hit=reached(day)&&!day.extra;bike=Object.assign(newBike(),{energy:Math.max(.5,bike.energy),tank:tank(level(save.xp).n)});camH=bike.h;way=null;wayT=0;wob=hop=hopV=0;active=-1;talk.reset();
 if(hit)orders=[];else{orders=makeBatch(day,roll).map(ready);for(const o of orders)if(o.to.moving){o.car=traffic.cars.find(c=>o.kind==='zaffa'?c===wedding:c.type==='tuk'&&c.street===o.to.row&&!c.job);Object.assign(o.car,{job:true,x:clamp(o.car.x,-400,400)});o.to.x=o.car.x;o.to.z=o.car.z;}}
 street.stop();if(hit){law.clear();drops.clear();}else{const stops=orders.filter(o=>!o.to.moving).map(o=>o.to);drops.set(stops);law.batch(orders.filter(o=>!o.to.moving).map(o=>o.to));police.place(law.sites);}
 place();$('#trip').textContent=hit?'التارجت خلص':`رحلة ${day.batch}`;$('#when').textContent=clock12(hour(day));$('#tasks2').innerHTML=tasks();meterXp();$('#progress').textContent=hit?`سلّمت ${day.done} أوردر. تقفل اليوم، ولا تكمّل شغل؟`:`سلّمت ${count()}. معاك ${orders.length===1?'أوردر واحد':orders.length===2?'أوردرين':orders.length+' أوردرات'} في الرحلة دي.`;
 $('#slips').innerHTML=orders.map(slip).join('');$('#plan').hidden=hit;$('#load').textContent=hit?'كمّل شغل':'حمّل واطلع';$('#load').classList.toggle('main',!hit);$('#close').classList.toggle('main',hit);$('#close').hidden=!day.done;show('office');if(!hit)plan($('#plan'));light();}
function place(){marks.forEach((m,i)=>{const o=i===3?OFFICE:orders[i];if(!o){m.g.visible=false;return;}const {x,z}=o.to,r=ZS.find(r=>Math.abs(z-r.z)<r.w/2);m.g.position.set(x,0,z);m.man.visible=i<3&&!o.to.moving;if(m.man.visible&&m.who!==o){m.who=o;m.fig=figure(o.female,day.batch+i);m.man.clear().add(m.fig.g);}m.man.position.set(r?0:Math.sign(x-nearest(XS,x))*2.6,.16,r?Math.sign(z-r.z)*2.6:0);});}
function show(m){
 mode=m;document.body.dataset.mode=m;for(const p of ['menu','office','pause','done','album'])$('#'+p).hidden=m!==p;$('#hud').hidden=m!=='ride'&&m!=='pause';keys.clear();held.clear();document.querySelectorAll('.pad').forEach(p=>p.classList.remove('on'));
 const f={menu:'#go',pause:'#resume',done:'#again',office:'#office .main',album:'#back'}[m];if(f){$(f).focus({preventScroll:true});$('#'+m).scrollTop=0;}else document.activeElement?.blur();}
function start(target=save.target,dared=null){save.target=target;const seed=dared?.seed||1+Math.floor(Math.random()*4e9);day=newDay(target,seed);day.rival=dared;roll=dice(seed);money=0;combo=0;law.count=0;stats={xp:0,drops:0,pieces2:0,fines:0,crashes:0,near:0,stars:[],tips:0,fees:0,bonus:0,hats:0,cod:0,pieces:0};endIn=0;city.trainX=null;sound.start();const d=daily(save);if(d){banner(save.streak>1?`يوم ${save.streak} ورا بعض`:'بونص أول مشوار النهارده',`+${d} XP`);gain(d);}keep();office();}
function ride(){
 if(reached(day)&&!day.extra){day.extra=true;office();return;}
 sound.start();show('ride');active=0;orders.forEach(o=>{o.called=o.hot=o.close=false;o.best=Infinity;});talk.hi=hour(day)<12?'صباح الخير':hour(day)<17?'أهلًا':'مساء الخير';drawOrders();talk.office('out');ringUp();}
// Each order opens with its own chat, once.
function ringUp(){const o=orders[active];if(!o)return;o.best=Infinity;if(o.kind==='train'&&!o.go){o.go=true;o.limit=Math.round(route(bike,o.to).length/10+24);o.time=0;}if(o.status==='bag'&&!o.called){o.called=true;talk.call(o);}}
const stars=n=>Array.from({length:5},(_,i)=>`<i class="${i<n?'on':''}">★</i>`).join('');
function finish(){
 if(mode==='done')return;for(const c of traffic.cars)c.job=false;city.trainX=null;street.stop();law.clear();city.dark=dark=0;talk.reset();sound.engine(0,0,false);sound.around(0,0);const n=stats.stars.length,avg=n?stats.stars.reduce((a,b)=>a+b,0)/n:0,record=money>save.best;drops.clear();if(record)save.best=money;if(n)save.days++;keep();bike=newBike();camH=bike.h;show('done');
 $('#sumup').textContent=day.target?reached(day)?`حققت التارجت: ${day.done} أوردر`:`سلّمت ${day.done} من ${day.target} أوردر`:`سلّمت ${day.done} أوردر`;
 $('#earned').textContent=num(money);$('#stars').hidden=!n;$('#stars').innerHTML=stars(Math.round(avg));$('#stars').setAttribute('aria-label',`التقييم ${avg.toFixed(1)} من 5`);$('#record').hidden=!record;
 $('#bill').innerHTML=[['توصيل',num(stats.fees)+' ج.م'],['بقشيش',num(stats.tips)+' ج.م'],['مهام خاصة',num(stats.bonus)+' ج.م'],['حصّلته للمكتب',num(stats.cod)+' ج.م'],['قطع اتسلّمت',num(stats.pieces)],['مخالفات',num(stats.fines)+' ج.م'],['ستيكرات',stats.drops],['قطع جديدة في الألبوم',stats.pieces2],['خبطات',stats.crashes],['XP اليوم','+'+num(stats.xp)]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
 const l=level(save.xp);$('#rank2').textContent=`مستوى ${l.n}، ${title(l.n)}. ${num(l.need-l.left)} XP على اللي بعده.`;const v=day.rival;$('#versus').hidden=!v||!n;if(v){const d=money-v.money;$('#versus').textContent=d>0?`كسبت ${v.name} بفرق ${num(d)} ج.م`:d<0?`${v.name} لسه سابقك بـ ${num(-d)} ج.م`:`تعادل مع ${v.name}!`;if(d>0&&n)rival=null;}$('#challenge').hidden=!n;$('#nick').value=save.name;$('#share').textContent='اتحدى صاحبك';$('#link').hidden=true;
 const p=stats.last;$('#shop').hidden=!p;if(p){$('#shop').href=p.url;$('#shop span').textContent=p.title;}}
let toastT;function toast(t,kind=''){const el=$('#toast');el.textContent=t;el.className='show '+kind;clearTimeout(toastT);toastT=setTimeout(()=>el.className='',2600);}

// HUD.
function drawOrders(){
 $('#orders').innerHTML=orders.map((o,i)=>`<button type="button" data-i="${i}" style="--c:${COLORS[i]}" class="${i===active&&o.status==='bag'?'on ':''}${o.status}" ${o.status==='bag'?'':'disabled'}><span class="row"><b>${esc(o.name)}</b><em></em></span><span class="place">${esc(label(o))}</span><span class="goods" dir="ltr">${o.items.map(p=>(p.n>1?p.n+'× ':'')+esc(p.title)).join(' + ')}</span><span class="bar"><i></i></span><span class="row small"><span class="hp"></span><b>${num(o.total)} ج.م</b></span></button>`).join('');tickOrders();}
function tickOrders(){orders.forEach((o,i)=>{const b=$('#orders').children[i];if(!b)return;const left=o.limit-o.time;b.querySelector('em').textContent=o.status==='done'?'اتسلّم ✓':left>0?clock(left):'متأخر';b.querySelector('.bar i').style.transform=`scaleX(${clamp(left/o.limit,0,1)})`;b.querySelector('.hp').textContent=o.health>=99?'العلبة سليمة':`العلبة ${Math.round(o.health)}%`;b.classList.toggle('late',left<15&&o.status==='bag');});}
function choose(i){if(mode!=='ride'||!orders[i]||orders[i].status!=='bag'||i===active)return;active=i;way=null;wayT=0;sound.click();drawOrders();if(JOBS[orders[i].kind].how)toast(JOBS[orders[i].kind].title);if(!orders[i].called)talk.scene([],orders[i],{cut:true});ringUp();}
// One drawing of the whole city, used by the round map while riding and by the big plan at the office.
const map=$('#map'),mg=map.getContext('2d'),MS=.5,BOX={x:-LIMIT.x,z:LIMIT.z0,w:LIMIT.x*2,h:LIMIT.z1-LIMIT.z0},base=document.createElement('canvas');base.width=BOX.w*MS;base.height=BOX.h*MS;
{const g=base.getContext('2d'),box=(c,x0,z0,x1,z1)=>{g.fillStyle=c;g.fillRect(x0,z0,x1-x0,z1-z0);};g.scale(MS,MS);g.translate(-BOX.x,-BOX.z);box('#2c3a2c',BOX.x,BOX.z,-BOX.x,LIMIT.z1);for(const b of BLOCKS)box('#2a2036',b.x0-8,b.z0-8,b.x1+8,b.z1+8);box('#43698f',CANAL.x0,BOX.z,CANAL.x1,LIMIT.z1);box('#4b3d52',BOX.x,RAIL.z0,-BOX.x,RAIL.z1);g.strokeStyle='#a08f9c';g.lineWidth=3;g.setLineDash([9,7]);g.beginPath();g.moveTo(BOX.x,RAIL.track);g.lineTo(-BOX.x,RAIL.track);g.stroke();
 ZS.forEach((r,j)=>ROWS[j].forEach(([a,b])=>box(r.w>20?'#8a6f9c':'#6d5684',a,r.z-r.w/2-2,b,r.z+r.w/2+2)));XS.forEach((x,i)=>SPANS[i].forEach(([a,b])=>box('#6d5684',x-CW/2-2,a,x+CW/2+2,b)));box('#6d5684',-5,-141,5,-61);
 const C={park:'#4c7a4a',andalus:'#4c7a4a',club:'#4c7a4a',stadium:'#4c7a4a',university:'#a58a6c',buses:'#7b6a86',store:'#6a4b92'};for(const b of BLOCKS)if(b.kind!=='homes'&&b.kind!=='market'&&b.kind!=='estate'){const s=b.kind==='theatre'?{x0:-21,x1:21,z0:-190,z1:-163}:b.kind==='museum'?{x0:-256,x1:-224,z0:114,z1:140}:b.kind==='store'?{x0:109,x1:131,z0:-35,z1:-9}:b.solid;box(C[b.kind]||'#c9a981',s.x0,s.z0,s.x1,s.z1);}}
function drawMap(){
 const W=map.width,c=W/2,z=W/260*.62;mg.setTransform(1,0,0,1,0,0);mg.clearRect(0,0,W,W);mg.save();mg.beginPath();mg.arc(c,c,c,0,7);mg.clip();mg.fillStyle='#1d1526';mg.fillRect(0,0,W,W);
 mg.translate(c,c*1.25);mg.rotate(-camH-Math.PI/2);mg.scale(z,z);mg.translate(-bike.x,-bike.z);mg.drawImage(base,BOX.x,BOX.z,BOX.w,BOX.h);
 if(way){mg.strokeStyle=paintOf();mg.lineWidth=8;mg.lineJoin='round';mg.beginPath();way.points.forEach((p,i)=>i?mg.lineTo(p.x,p.z):mg.moveTo(p.x,p.z));mg.stroke();}
 const R=c*.68/z;for(const b of BEANIES)if(!save.hats.includes(b.id)&&Math.hypot(b.x-bike.x,b.z-bike.z)<95){mg.fillStyle='#ffd27a';mg.beginPath();mg.arc(b.x,b.z,7,0,7);mg.fill();}
 const dot=(to,color,on)=>{let dx=to.x-bike.x,dz=to.z-bike.z;const l=Math.hypot(dx,dz);if(l>R){dx*=R/l;dz*=R/l;}mg.fillStyle=color;mg.strokeStyle='#1d1526';mg.lineWidth=3;mg.beginPath();mg.arc(bike.x+dx,bike.z+dz,on?14:10,0,7);mg.fill();mg.stroke();};
 for(const s of law.sites)if(s.told&&s.state==='wait'&&Math.hypot(s.x-bike.x,s.z-bike.z)<R)dot(s,'#5b93ff');if(law.cop)dot(law.cop,Math.floor(time*5)%2?'#ff3a32':'#4f8cff',true);
 orders.forEach((o,i)=>{if(o.status==='bag')dot(o.to,COLORS[i],i===active);});dot(STORE,HOME,active<0);
 mg.translate(bike.x,bike.z);mg.rotate(bike.h);mg.fillStyle='#fff6e6';mg.beginPath();mg.moveTo(17,0);mg.lineTo(-11,10);mg.lineTo(-5,0);mg.lineTo(-11,-10);mg.fill();mg.restore();}
// The big plan: zooms to the load, the office and the rider instead of showing the whole town small.
function plan(cv){
 const W=cv.width=Math.round(cv.clientWidth*Math.min(2,devicePixelRatio||1)),live=[STORE,...orders.filter(o=>o.status==='bag').map(o=>o.to),...(mode==='pause'?[bike]:[])],xs=live.map(p=>p.x),zs=live.map(p=>p.z);
 let w=Math.max(1300,Math.max(...xs)-Math.min(...xs)+420),h=Math.max(w*.72,Math.max(...zs)-Math.min(...zs)+360);const H=Math.min(W*1.2,W*h/w);w=Math.max(w,h*W/H);h=w*H/W;
 const x0=(Math.min(...xs)+Math.max(...xs)-w)/2,z0=(Math.min(...zs)+Math.max(...zs)-h)/2,k=W/w,g=cv.getContext('2d');cv.height=Math.round(H);g.fillStyle='#2c3a2c';g.fillRect(0,0,W,H);g.drawImage(base,(BOX.x-x0)*k,(BOX.z-z0)*k,BOX.w*k,BOX.h*k);const at=(x,z)=>[(x-x0)*k,(z-z0)*k];
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.font=`700 ${W*.036}px "Segoe UI",Tahoma`;for(const {name,x,z} of AREAS){const p=at(x,z);if(p[0]<W*.08||p[0]>W*.92||p[1]<W*.03||p[1]>H-W*.03)continue;g.strokeStyle='#1d1526';g.lineWidth=W*.011;g.strokeText(name,...p);g.fillStyle='#f6e8d6';g.fillText(name,...p);}
 const pin=(to,color,txt)=>{const p=at(to.x,to.z);g.fillStyle=color;g.strokeStyle='#1d1526';g.lineWidth=W*.006;g.beginPath();g.arc(...p,W*.024,0,7);g.fill();g.stroke();g.fillStyle='#1d1526';g.font=`800 ${W*.03}px Tahoma`;g.fillText(txt,p[0],p[1]+W*.002);};
 pin(STORE,HOME,'F');orders.forEach((o,i)=>{if(o.status==='bag')pin(o.to,COLORS[i],i+1);});if(mode==='pause'){const p=at(bike.x,bike.z);g.save();g.translate(...p);g.rotate(bike.h);g.scale(W/340,W/340);g.fillStyle='#fff';g.strokeStyle='#1d1526';g.lineWidth=3;g.beginPath();g.moveTo(15,0);g.lineTo(-10,9);g.lineTo(-5,0);g.lineTo(-10,-9);g.closePath();g.stroke();g.fill();g.restore();}}
let hudT=0;
function hud(dt){
 hudT-=dt;if(turnAt!==null)$('#arrow').style.transform=`rotate(${turnAt-camH}rad)`;if(hudT>0)return;hudT=.1;const o=goal();
 $('#speed').textContent=Math.round(Math.abs(bike.v)*3.6);$('#money').textContent=num(money);$('#dest').textContent=hint||(endIn>0?'اليوم خلص':active<0?'ارجع مكتب FANDOM':label(o));$('#dist').textContent=hint||endIn>0?'':o.kind==='train'?`القطر يوصل بعد ${clock(o.limit-o.time)}`:way?num(way.length)+' م'+(o.to.area&&o.kind!=='guess'?' · '+o.to.area:''):'';
 const post=law.cop?null:law.near(bike);$('#limit').hidden=!post;if(post){$('#limit').textContent=post.limit;$('#limit').classList.toggle('over',Math.abs(bike.v)*3.6>post.limit+6);}$('#nav').classList.toggle('chase',!!law.cop);
 $('#hour').textContent=clock12(hour(day));$('#tally').textContent=count();$('#tank i').style.transform=`scaleX(${bike.energy.toFixed(3)})`;$('#tank').classList.toggle('full',bike.energy>.98);$('#hold').hidden=!doing;$('#hold i').style.transform=`scaleX(${doing})`;tickOrders();drawMap();}

// Input.
const KEY={ArrowUp:'gas',KeyW:'gas',ArrowDown:'brake',KeyS:'brake',Space:'brake',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ShiftLeft:'boost',ShiftRight:'boost'};
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='INPUT')return;if(KEY[e.code]&&mode==='ride'){keys.add(KEY[e.code]);e.preventDefault();return;}if(e.repeat)return;
 if(e.code==='KeyM')mute();else if(e.code==='KeyR')tune();else if(e.code==='Escape'||e.code==='KeyP'){if(mode==='ride')pause();else if(mode==='pause')resume();}
 else if(mode==='ride'){if(e.code==='KeyH')horn();const n=/^(?:Digit|Numpad)([123])$/.exec(e.code);if(n)choose(n[1]-1);}});
addEventListener('keyup',e=>{if(KEY[e.code])keys.delete(KEY[e.code]);});
document.querySelectorAll('.pad').forEach(p=>{const k=p.dataset.k,off=()=>{held.delete(k);p.classList.remove('on');};
 // The thumb can slide between left and right without lifting.
 if(k==='left'||k==='right')p.addEventListener('pointermove',e=>{if(!held.has('left')&&!held.has('right'))return;const q=document.elementFromPoint(e.clientX,e.clientY)?.closest('.pad')?.dataset.k;if(q!=='left'&&q!=='right'||held.has(q))return;held.delete(q==='left'?'right':'left');held.add(q);for(const s of ['left','right'])$(`[data-k=${s}]`).classList.toggle('on',s===q);});
 if(k==='left'||k==='right')for(const n of ['pointerup','pointercancel','lostpointercapture'])p.addEventListener(n,()=>{for(const s of ['left','right']){held.delete(s);$(`[data-k=${s}]`).classList.remove('on');}});
 p.addEventListener('pointerdown',e=>{e.preventDefault();try{p.setPointerCapture(e.pointerId);}catch{}held.add(k);p.classList.add('on');});for(const n of ['pointerup','pointercancel','lostpointercapture'])p.addEventListener(n,off);p.addEventListener('contextmenu',e=>e.preventDefault());});
function pause(){show('pause');graphics();$('#tasks3').innerHTML=tasks();sound.around(0,0);plan($('#plan2'));sound.engine(0,0,false);}
function resume(){show('ride');sound.start();}
function mute(){const on=sound.toggle();$('#mute').setAttribute('aria-pressed',String(!on));$('#mute').textContent=on?'الصوت شغال':'الصوت مقفول';}
// The Quran radio: starts only when asked.
function tune(){sound.radio(s=>{for(const b of ['#radio','#radio2'])$(b).setAttribute('aria-pressed',String(s==='on'||s==='wait'));$('#radio2').textContent={on:'اقفل الراديو',wait:'الراديو بيفتح…',fail:'الراديو مش لاقط، جرّب تاني',off:'راديو القرآن الكريم'}[s];if(mode==='ride'&&s!=='wait')toast(s==='on'?'إذاعة القرآن الكريم من القاهرة':s==='fail'?'الراديو مش لاقط دلوقتي':'الراديو اتقفل');});}
// The horn hurries the car right in front.
function horn(){sound.horn(HORNS[save.horn].id);if(street.horn(bike)){toast('الكلاب خافت من الكلاكس','good');gain(XP.near);mission('dogs');}life.scare(bike.x,bike.z,26);for(const o of orders)if(o.kind==='zaffa'&&o.status==='bag'&&Math.hypot(o.to.x-bike.x,o.to.z-bike.z)<12&&time-(o.beat||-9)>.28){o.beat=time;o.beeps++;life.confetti(o.car.x,2,o.car.z);sound.tone(523+o.beeps*70,.25,.12,.14);}for(const c of traffic.cars){const f=(c.x-bike.x)*Math.cos(bike.h);if(f>0&&f<28&&Math.abs(c.z-bike.z)<2.4)c.v+=2.5;}}
$('#go').onclick=()=>{sideways();start();};$('#dare').onclick=e=>{if(e.target.id==='accept'){sideways();start(rival.target,rival);}};$('#album1').onclick=album;$('#back').onclick=()=>{targets();show('menu');};$('#share').onclick=share;
for(const [id,key,list,use] of [['#hoods','hood',HOODS,p=>rider.hood(p)],['#horns','horn',HORNS,p=>{sound.start();sound.horn(p.id);}]])$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;save[key]=+b.dataset.p;use(list[save[key]]);keep();garage();$(`${id} [data-p="${save[key]}"]`).focus();});
$('#stop').onclick=pause;$('#resume').onclick=()=>{sideways();resume();};$('#mute').onclick=mute;$('#radio').onclick=e=>{tune();e.currentTarget.blur();};$('#radio2').onclick=tune;$('#horn').onclick=horn;
$('#load').onclick=()=>{sideways();ride();};$('#close').onclick=finish;$('#end').onclick=finish;$('#again').onclick=()=>{day=newDay(save.target);orders=[];light();targets();show('menu');};
$('#targets').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;save.target=+b.dataset.t;keep();targets();$(`#targets [data-t="${save.target}"]`).focus();});
$('#orders').addEventListener('click',e=>{const b=e.target.closest('button');if(b)choose(+b.dataset.i);});
$('#paints').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;save.paint=+b.dataset.p;rider.paint(PAINTS[save.paint]);keep();paints();$(`#paints [data-p="${save.paint}"]`).focus();});
addEventListener('blur',()=>{keys.clear();held.clear();});document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='ride')pause();});

// One simulation step.
const damage=n=>{for(const o of orders)if(o.status==='bag')o.health=Math.max(0,o.health-n*armor(level(save.xp).n)*(o.kind==='steady'?2:1));};
function step(dt){
 time+=dt;const on=k=>keys.has(k)||held.has(k)?1:0;input.gas=on('gas');input.brake=on('brake');input.steer=on('right')-on('left');input.boost=on('boost');
 const ev=[...stepBike(bike,input,dt),...traffic.update(dt,bike,time,1+.03*Math.min(6,day.batch-1))];rails(ev);patrol(dt);around(dt);
 showBanner(dt);for(const d of drops.step(bike)){stats.drops++;money+=1;stats.tips+=1;sound.coin(d.n*2);life.confetti(d.x,1,d.z);gain(XP.drop+(d.full?10:0));mission('drop');if(d.full){bike.energy=Math.min(1,bike.energy+.2);toast('صف ستيكرات كامل! تيربو زيادة','good');}}
 for(const e of ev){
  if(e.type==='honk'){const x=e.x-bike.x,z=e.z-bike.z;sound.car(e.car,Math.hypot(x,z),(Math.cos(bike.h)*z-Math.sin(bike.h)*x)/22);}
  else if(e.type==='crash'){if(wob>.6)continue;wob=1;stats.crashes++;damage(clamp(e.speed*1.5,8,32));sound.crash(clamp(e.speed/18,.4,1));toast('خبطة! العلبة اتبهدلت','bad');navigator.vibrate?.(120);if(active>=0&&time-(stats.talked??-9)>9){stats.talked=time;talk.react('crash',orders[active]);}}
  else if(e.type==='bump'){if(e.speed>5){hopV=Math.min(3.4,e.speed*.15);sound.bump();}if(e.speed>13){damage((e.speed-11)*1.1);toast('هدّي قبل المطب','bad');}}
  else if(e.type==='drift'){sound.skid();gain(XP.drift);mission('drift');toast('تفحيطة! التيربو بيتملي','good');}
  else{gain(XP.near);mission('near');if(Math.random()<.6)sound.car('sedan',12,e.side);stats.near++;bike.energy=Math.min(1,bike.energy+.22);money+=5;stats.tips+=5;sound.near();toast('عدّيت بالمللي! +5','good');}}
 if(hopV||hop){hopV-=13*dt;hop+=hopV*dt;if(hop<=0)hop=hopV=0;}bike.y=hop;wob=Math.max(0,wob-dt*1.5);const post=law.near(bike,15);hint=law.cop?'الظابط وراك! اركن على جنب':post?.site.inspect&&post.site.kind==='gate'?'اقف للتفتيش':'';
 doing=post?.site.hold?Math.min(1,post.site.hold/1.8):0;orders.forEach((o,i)=>{
  if(o.status!=='bag')return;if(o.kind==='train'&&!o.go)return;o.time+=dt;if(o.car){o.to.x=o.car.x;o.to.z=o.car.z;marks[i].g.position.set(o.car.x,0,o.car.z);}
  const d=Math.hypot(o.to.x-bike.x,o.to.z-bike.z),slow=Math.abs(bike.v)<2.6;
  if(o.kind==='tuk'){if(d<7.5){o.hold+=dt;if(i===active||o.hold>.4){doing=Math.min(1,o.hold/2.4);hint='خليك جنبه!';}if(o.hold>=2.4)deliver(o,i);}else o.hold=Math.max(0,o.hold-dt);}
  else if(o.kind==='zaffa'){if(d<12){doing=Math.max(.02,o.beeps/5);hint=touch?`زمّر مع الزفة ${o.beeps}/5`:`زمّر مع الزفة (H) ${o.beeps}/5`;if(o.beeps>=5)deliver(o,i);}}
  else if(d<4.6){if(slow)deliver(o,i);else hint='قف هنا للتسليم';}});
 if(active<0&&endIn<=0&&Math.hypot(STORE.x-bike.x,STORE.z-bike.z)<5.5){if(Math.abs(bike.v)<3.2&&!law.cop){sound.deliver();office();return;}hint='قف قدام المكتب';}
 for(const b of BEANIES)if(!save.hats.includes(b.id)&&Math.hypot(b.x-bike.x,b.z-bike.z)<1.9){save.hats.push(b.id);stats.hats++;bike.energy=1;gain(XP.hat);mission('hat');life.hats(new Set(save.hats));life.confetti(b.x,1.4,b.z);sound.deliver();const n=save.hats.length,p=PAINTS.find(p=>p.need===n);toast(p?`طاقية ${n} من 12، ولون ${p.name} اتفتح للمكنة!`:`لقيت طاقية DOM! ${n} من 12`,'good');}
 // Dust off the road, tyre smoke in a slide, sparks of turbo.
 smoke-=dt;if(smoke<=0&&Math.abs(bike.v)>5){smoke=.035;const c=Math.cos(bike.h),q=Math.sin(bike.h),x=bike.x-c*.8,z=bike.z-q*.8,w=()=>(Math.random()-.5);if(bike.drift>0)life.spawn(x,.15,z,w()*1.5,.7,w()*1.5,.8,.75,'#b9a6ae');else if(bike.boosting)life.spawn(x-c*.4,.45,z-q*.4,-c*3+w(),.4+w(),-q*3+w(),.35,.3,Math.random()<.5?'#ffb04a':'#b68af6');else if(!onRoad(bike.x,bike.z))life.spawn(x,.15,z,w(),.5,w(),.7,.45,'#c9a894');}
 wayT-=dt;if(wayT<=0&&endIn<=0){way=route(bike,goal().to);wayT=.35;if(active>=0)gossip(orders[active],way.length);}
 talk.update(dt);
 // The day goes on only while riding. At midnight the office shuts: finish what is in the box, then the day is over.
 day.time+=dt;if((skyT-=dt)<=0){skyT=.5;light();}
 if(closed(day)&&!day.shut){day.shut=true;if(bagged().length){talk.office('close',true);toast('الساعة 12. سلّم اللي معاك وكده اليوم خلص');}}
 if(closed(day)&&!bagged().length&&endIn<=0)endIn=4;
 const t=orders.find(o=>o.kind==='train'&&o.go);if(t){const x=CROSSING.x-23*(t.limit-t.time);city.trainX=t.status==='bag'&&x<1200?x:null;}
 if(endIn>0){endIn-=dt;if(endIn<=0)finish();}}
// Police on the way: signs, checks, the chase and the fine.
function patrol(dt){for(const e of law.step(dt,bike)){const gate=e.site?.kind==='gate';
  if(e.type==='warn')toast(gate?e.site.inspect?'كمين قدامك: اقف عند الظابط':'كمين قدامك: هدّي لـ 30':'رادار قدامك: السرعة 60');
  else if(e.type==='checked'){gain(XP.gate);mission('gate');sound.deliver();toast('الرخص سليمة، اتفضل','good');}else if(e.type==='pass'){gain(XP.gate);mission('gate');toast('عدّيت الكمين بهدوء','good');}
  else if(e.type==='chase'){wail=0;toast(gate?'عدّيت الكمين! الظابط وراك':'الرادار لقطك! الظابط وراك','bad');if(active>=0&&!talk.busy)talk.react('police',orders[active]);}
  else if(e.type==='fine'){const paid=Math.min(money,e.amount);money-=paid;stats.fines+=paid;bike.v=0;bike.stun=e.caught?1.6:.8;sound.bump();toast(e.caught?`الظابط مسكك. المخالفة الضعف: ${e.amount} ج.م`:`ركنت على جنب. مخالفة ${e.amount} ج.م`,'bad');}
  else if(e.type==='lost'){gain(XP.escape);mission('escape');toast('الظابط رجع مكانه. هدّي بقى');}}
 if(law.cop&&(wail-=dt)<=0){wail=.56;sound.siren(Math.hypot(law.cop.x-bike.x,law.cop.z-bike.z));}}
// Water, dogs, darkness.
function around(dt){const h=hour(day);sound.around(clamp(1.15-Math.hypot(bike.x,bike.z+300)/2400,.25,1)*(h>22?.55:1),traffic.heat);for(const e of street.step(dt,bike,way?.points||[],{night:h>17.5,busy:!!law.cop||!way||endIn>0||!!law.near(bike),life})){
  if(e.type==='pipe')toast('ماسورة ضربت قدامك، هدّي');else if(e.type==='dogs'){sound.pack();toast(touch?'كلاب بتجري وراك، زمّر':'كلاب بتجري وراك، زمّر (H)');}else if(e.type==='jam')toast('زحمة قدامك، عدّي من بين العربيات');else if(e.type==='power')toast('النور قطع في المنطقة');else if(e.type==='light')toast('النور رجع','good');
  else if(e.type==='splash'){sound.splash();damage(6);toast('الميه غرّقت العلبة','bad');}else if(e.type==='bark')sound.bark(e.d,((e.z-bike.z)*Math.cos(bike.h)-(e.x-bike.x)*Math.sin(bike.h))/12);else if(e.type==='bite'){wob=Math.max(wob,.5);damage(3);toast('كلب شد العلبة','bad');}}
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
 const r=settle(o);o.status='done';day.done++;money+=r.pay;stats.fees+=o.fee;stats.tips+=r.tip;stats.cod+=o.total;stats.pieces+=pieces(o.items);stats.last=o.items[0];stats.stars.push(r.stars);if(o.car)o.car.job=false;sound.deliver();toast(r.late?`${o.first}: وصل متأخر. +${r.pay} ج.م`:`اتسلّم لـ${o.first}. +${r.pay} ج.م`,'good');
 const fresh=o.items.filter(p=>!save.album.includes(p.handle));save.album.push(...fresh.map(p=>p.handle));save.orders++;stats.pieces2+=fresh.length;combo=r.late||o.health<50?0:combo+1;gain((XP.order+r.stars*XP.star+(r.bonus?XP.job:0)+fresh.length*XP.piece)*boost(combo));mission('order');mission('combo',combo);if(o.health>=100)mission('clean');if(r.bonus)mission('job');if(fresh.length)mission('piece',fresh.length);if(day.done===day.target){gain(XP.target);mission('target');}if(day.rival&&!day.beat&&money>day.rival.money){day.beat=true;gain(XP.beat);banner(`عدّيت ${day.rival.name}!`,`+${XP.beat} XP`);}
 stats.bonus+=r.bonus;bike.energy=Math.min(1,bike.energy+.35);doing=0;life.confetti(o.to.x,1.6,o.to.z);talk.react(r.late?'slow':o.health<65?'bad':'good',o);
 const left=orders.map((q,k)=>({k,q})).filter(({q})=>q.status==='bag').map(({k,q})=>({k,d:route(bike,q.to).length})).sort((a,b)=>a.d-b.d);way=null;wayT=0;
 if(left.length){if(orders[active]?.status!=='bag')active=left[0].k;drawOrders();ringUp();}else{active=-1;drawOrders();if(!closed(day))talk.office(reached(day)&&!day.extra?'target':'back');}}

// Camera, light and markers follow the state.
const eye=new T.Vector3(),look=new T.Vector3(),inside=(x,z,r)=>NEAR.solids(x,z).some(s=>x>s.x0-r&&x<s.x1+r&&z>s.z0-r&&z<s.z1+r);let fov=60,first=true,tilt=0;
function pose(dt){
 rider.pose(bike,time,dt,calm?0:wob);rider.beam.visible=(mode==='ride'||mode==='pause')&&hour(day)>17;const w=VW,h=VH;patch.visible=!sun.castShadow;patch.position.set(bike.x,.06,bike.z);patch.rotation.y=-bike.h;
 if(mode!=='ride'&&mode!=='pause'){// slow swing around the front; the picture shifts so DOM stays clear of the panel
  const a=bike.h-.5+Math.sin(time*.22)*(calm?0:.34),wide=w>h*1.15,d=wide?4.3:5.4;look.set(bike.x,wide?1.12:.75,bike.z);camera.position.set(bike.x+Math.cos(a)*d,1.75,bike.z+Math.sin(a)*d);camera.lookAt(look);if(wide)camera.setViewOffset(w,h,w*.2,0,w,h);else camera.setViewOffset(w,h,0,h*.24,w,h);fov=50;first=true;}
 else{
  if(camera.view?.enabled)camera.clearViewOffset();const diff=Math.atan2(Math.sin(bike.h-camH),Math.cos(bike.h-camH));camH=first?bike.h:camH+diff*Math.min(1,dt*(bike.drift>0?2.6:4.8));tilt+=(bike.lean*(calm?0:.13)-tilt)*Math.min(1,dt*5);
  const sp=Math.abs(bike.v),tall=h>w,fx=Math.cos(camH),fz=Math.sin(camH),shake=calm?0:wob*.1;let d=(tall?5.9:4.6)+sp*.05;while(d>1.8&&inside(bike.x-fx*d,bike.z-fz*d,.5))d-=.3;
  eye.set(bike.x-fx*d,2.3+sp*.012+hop*.4+Math.sin(time*47)*shake,bike.z-fz*d);if(first)camera.position.copy(eye);else camera.position.lerp(eye,Math.min(1,dt*14));const turn=bike.steer*Math.min(1,sp/10)*1.1;look.set(bike.x+fx*7-fz*turn,1.4,bike.z+fz*7+fx*turn);camera.lookAt(look);camera.rotateZ(-tilt);
  const want=(tall?68:60)+sp*.6+(bike.boosting&&!calm?7:0);fov=first?want:fov+(want-fov)*Math.min(1,dt*3);first=false;}
 if(Math.abs(camera.fov-fov)>.02){camera.fov=fov;camera.updateProjectionMatrix();}
 sun.target.position.set(Math.round(bike.x/4)*4,0,Math.round(bike.z/4)*4);sun.position.copy(city.sun).multiplyScalar(95).add(sun.target.position);city.update(time,mode==='office'?0:dt,camera.position,G[q].near,G[q].view);
 life.update(time,dt,bike,renderer.domElement.height);drops.pose(time,bike,mode==='ride'||mode==='pause');police.pose(time,law,bike,mode==='ride'||mode==='pause');street.pose(time);
 const bright=hour(day)<16?.6:1;marks.forEach((m,i)=>{const o=i===3?OFFICE:orders[i];m.g.visible=mode!=='menu'&&mode!=='done'&&(i===3?active<0&&mode==='ride'&&endIn<=0:o?.status==='bag');if(!m.g.visible)return;m.ring.scale.setScalar((o.kind==='zaffa'?2.2:o.car||i===3?1.35:1)+Math.sin(time*4)*.05);m.beam.opacity=(i===active||i===3?.24:.1)*bright;m.man.rotation.y=Math.atan2(m.g.position.z+m.man.position.z-bike.z,bike.x-m.g.position.x-m.man.position.x);m.man.position.y=.16;if(m.fig){m.fig.wave.rotation.x=-2.55+Math.sin(time*7+i)*.28;m.fig.g.rotation.x=Math.sin(time*3.5+i)*.025;}});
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
let q=3,dip=1,ema=16,slow=0,told=false,VW=1,VH=1;
function size(){
 // A phone held upright still gets the sideways game: the page itself is turned.
 document.body.classList.toggle('turn',touch&&innerHeight>innerWidth);VW=document.body.clientWidth||innerWidth;VH=document.body.clientHeight||innerHeight;
 renderer.setPixelRatio(Math.max(.6,Math.min(devicePixelRatio||1,touch?G[q].dpr:Math.min(1.75,G[q].dpr))*dip));renderer.setSize(VW,VH,false);camera.aspect=VW/VH;camera.updateProjectionMatrix();map.width=map.height=Math.round(150*Math.min(q?2:1.3,devicePixelRatio||1));first=true;}
function apply(){
 q=save.gfx<0?save.auto<0?guess():save.auto:save.gfx;const g=G[q],c=sun.shadow.camera;sun.castShadow=!!g.shadow;
 if(g.shadow){Object.assign(c,{left:-g.reach,right:g.reach,top:g.reach,bottom:-g.reach});c.updateProjectionMatrix();if(sun.shadow.mapSize.x!==g.shadow){sun.shadow.mapSize.setScalar(g.shadow);sun.shadow.map?.dispose();sun.shadow.map=null;}}
 camera.far=g.view;city.detail(q>1);scene.fog.near=g.view*.14;scene.fog.far=g.view*.84;slow=0;ema=16;size();}
function graphics(){const on=save.gfx;for(const el of document.querySelectorAll('.gfx'))el.innerHTML=[[-1,'تلقائي'],...G.map((g,i)=>[i,g.name])].map(([i,n])=>`<button type="button" role="radio" data-g="${i}" aria-checked="${i===on}">${n}</button>`).join('');}
document.querySelectorAll('.gfx').forEach(el=>el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;save.gfx=+b.dataset.g;if(save.gfx<0)save.auto=-1;dip=1;told=false;keep();apply();graphics();el.querySelector(`[data-g="${save.gfx}"]`).focus();if(mode==='pause'){pose(0);renderer.render(scene,camera);}}));
addEventListener('resize',size);
function adapt(ms){
 if(ms>250)return;ema+=(ms-ema)*.04;slow=ema>27?slow+ms:0;if(slow<2200)return;slow=0;
 if(save.gfx>=0){if(!told&&save.gfx){told=true;toast('اللعبة تقيلة؟ قلّل الجرافيكس من زرار الإيقاف');}return;}
 if(q){save.auto=q-1;keep();apply();}else if(dip>.7){dip-=.15;ema=16;size();}}
// Phones: fill the screen and hold it sideways where the browser allows it (Android). iPhones get the turned page.
async function sideways(){if(!touch)return;try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen?.({navigationUI:'hide'});await screen.orientation?.lock?.('landscape');}catch{}}
if(touch&&/iPhone|iPod/.test(navigator.userAgent)&&!navigator.standalone)$('#ios').hidden=false;
let last=performance.now();
function frame(now){
 requestAnimationFrame(frame);const ms=Math.max(0,now-last),dt=Math.min(.05,ms/1000);last=now;
 if(mode==='ride'){const n=Math.max(1,Math.ceil(dt/.0125));for(let i=0;i<n&&mode==='ride';i++)step(dt/n);traffic.crowd(dt,bike,time,G[q],mode==='ride');if(mode==='ride'){sound.engine(bike.v,input.gas,true);adapt(ms);}}
 else if(mode!=='pause'){time+=dt;traffic.update(dt,bike,time);traffic.crowd(dt,bike,time,G[q]);}
 if(mode!=='pause'){if(mode!=='ride')showBanner(dt);pose(dt);}if(mode==='ride')hud(dt);renderer.render(scene,camera);}
targets();light();apply();show('menu');document.body.classList.add('ready');requestAnimationFrame(frame);
// Test hook, only with #debug in the address.
if(location.hash==='#debug')window.game={drops,rider,banners,law,street,sound,life,talk,camera,renderer,scene,city,traffic,hornNow:horn,choose,ride,office,finish,get s(){return {mode,label,line:lastLine,hint,save,bike,day,orders,active,money,way,stats,endIn,q,ema,auto:save.gfx<0,calls:renderer.info.render.calls,tris:renderer.info.render.triangles};},keys,start,show,tick(sec,fn){for(let t=0;t<sec&&mode==='ride';t+=1/60){fn?.();step(1/60);traffic.crowd(1/60,bike,time,G[q],true);if(mode==='ride')pose(1/60);}if(mode==='ride'){hudT=0;hud(0);}else pose(0);renderer.render(scene,camera);}};

