// The map (no DOM, no three.js). World: metres, +x = east, +z = south, (0,0) = El-Sayed El-Badawi square.
// Places, street names and districts are put at 75% of their real distances, measured from OpenStreetMap
// (© OpenStreetMap contributors, ODbL). The streets themselves are straightened into a grid: a game map, not a survey.
// Shubar lies 75% as far north as it really is less 800 m of fields, and is drawn 1.4 km east of its place so that the map stays narrow.
// Not found in OpenStreetMap and placed by eye: stadium, museum, clock square, theatre side, child's park, the office.
export const CW=11,WALK=4,STEP=120,SCALE=.75;
export const XS=Array.from({length:22},(_,i)=>-1260+i*STEP);
export const COLS=['شارع ابن الفارض','شارع جمال عبد الناصر','شارع مساكن سليمان','شارع علي مبارك','شارع حافظ وهبي','شارع الكنيسة','شارع سعد الدين','شارع الحكمة','شارع طه الحكيم','شارع عمر زعفان','شارع أحمد ماهر','شارع الشيخ الشعراوي','شارع سعيد','شارع الحلو','شارع حسن شحاتة','شارع المديرية','شارع السلخانة','شارع الباجوري','شارع شمس الدين','شارع أبو زهرة','شارع الكورنيش','طريق المحلة'];
// The same columns have names of their own in the village.
export const VCOLS={2:'حارة الغيطان',3:'شارع الوحدة الصحية',4:'حارة السوق',5:'شارع المسجد الكبير',6:'شارع المملكة',7:'طريق طنطا شوبر',8:'حارة مركز الشباب',9:'سكة البحر'};
export const SHUBAR={z:-3900,gate:{x:-420,z:-4125}},inShubar=z=>z<SHUBAR.z,colName=(i,z)=>inShubar(z)?VCOLS[i]:COLS[i];
export const ZS=[[-4710,12,'سكة الترعة البحرية'],[-4600,22,'شارع ترعة أم ربيعة'],[-4490,14,'شارع الجامع الكبير'],[-4380,14,'شارع السوق'],[-4270,12,'شارع المدرسة'],[-4160,14,'شارع البوابة'],
 [-3490,14,'شارع مزارع سبرباي'],[-3380,14,'طريق الكليات'],[-3270,14,'شارع مدارس سبرباي'],[-3160,14,'شارع سبرباي'],[-3050,14,'شارع موقف سبرباي'],[-2940,16,'طريق المحلة منوف'],
 [-2112,22,'الطريق الزراعي'],[-1980,14,'شارع قحافة'],[-1870,14,'شارع مساكن قحافة'],[-1760,14,'شارع فخري جعيصة'],[-1650,14,'طريق كفر عصام'],[-1540,14,'شارع أم المؤمنين'],[-1430,14,'شارع الصحة النفسية'],[-1320,14,'شارع الجامعة'],[-1210,14,'شارع التجارة'],[-1100,14,'شارع الأندلس'],
 [-990,16,'شارع النادي'],[-880,14,'شارع أبو فريخة'],[-770,16,'شارع الفاتح'],[-680,14,'شارع حسن رضوان'],[-590,14,'شارع الإمام الشافعي'],[-480,14,'شارع المنشاوي'],[-370,14,'شارع محمد فريد'],[-260,14,'شارع حسن عفيفي'],
 [-150,18,'شارع الجيش'],[-50,22,'شارع البحر'],[50,12,'شارع السيد البدوي'],[150,12,'شارع النحاس'],[281,18,'شارع المحطة'],[391,14,'شارع سيجر'],[501,14,'شارع ترعة الشيتي'],[621,14,'شارع الجلاء'],[741,14,'شارع التحرير'],
 [851,14,'شارع الدفراوية'],[961,14,'شارع الدفراوية الجديدة'],[1071,14,'شارع العجيزي'],[1181,14,'شارع مساكن الشباب'],[1291,14,'سكة صناديد'],[1401,14,'سكة العجيزي']].map(([z,w,name])=>({z,w,name}));
export const rowAt=z=>ZS.findIndex(r=>r.z===z);
export const ROAD=rowAt(-2112),GEISH=rowAt(-150),BAHR=rowAt(-50),SAID=rowAt(50),NAHHAS=rowAt(150),MAHATTA=rowAt(281);
export const LIMIT={x:1420,z0:-4860,z1:1560};
// The railway runs south of the mosque, the Qased canal down the east side. Only these streets get over them.
export const RAIL={z0:196,z1:227,track:212.2,cols:[-900,-540,-180,180,540,900]},CANAL={x0:1183,x1:1217,rows:[-770,-480,-150,281,741,1181]};
const inGap=(a,b,v)=>v>a&&v<b,canalGap=XS.findIndex(x=>x>CANAL.x0)-1;
// Landmark blocks: 'column on the west side, street on the south side' -> kind. wide = takes the next block too, closing the street between them.
const SPECIAL={'-420,281':'station','-60,-50':'market','-60,50':'mosque','-60,-150':'theatre','180,50':'park','60,50':'store','-300,150':'museum',
 '-540,-1320':'university','-660,-1210':'medical','-180,-1210':'stadium','180,-1210':'commerce','-60,-1100':'andalus','-420,-990':'club','300,-990':'shorouk','-180,-880':'mall','-780,-480':'church','60,-370':'manshawy','-420,-3380':'engineering','-660,1401':'buses',
 '300,961':'estate','1020,741':'estate','600,150':'estate','60,-1980':'estate','-780,501':'school','180,-1540':'school',
 '300,-50':'fuel','900,-150':'fuel','-900,-770':'fuel','420,741':'fuel','-780,391':'fuel','300,-990':'shorouk','60,-1430':'fuel','180,-2940':'fuel','-420,1071':'fuel',
 ...Object.fromEntries([-1020,-900,-780,-660,-540,-420,-300].map(x=>[x+',-4600','tiraa'])),'-900,-4490':'clinic','-660,-4490':'jamea','-540,-4490':'store','-780,-4380':'souk','-540,-4380':'royal','-420,-4380':'dawar','-300,-4380':'pitch','-900,-4270':'school','-660,-4270':'pigeons','-540,-4160':'fuel','660,-1320':'fuel','-300,-480':'fuel','540,-770':'fuel','-1020,-150':'fuel','-540,-1430':'fuel','420,-1870':'fuel','-420,-4490':'kobri'},WIDE=new Set(['university','andalus','club']);
// Shift of the garden and the bus station from where their models were first laid out.
export const ANDALUS=-590,BUSES={x:-240,z:825},STATION=-360;
// New Railway Street: the covered market lane between El-Geish and El-Bahr streets. Not on the arrow's routes, so it is a shortcut to discover.
export const ALLEY={x:4.4,z0:-141,z1:-61};
export const AREAS=[['وسط البلد',0,-40],['المحطة',-340,240],['سيجر',-780,320],['السلخانة',680,-40],['العجيزي',-420,1200],['الدفراوية',380,1010],['الجلاء',1000,620],['طه الحكيم',-316,-500],['حسن رضوان',520,-640],['النادي',-160,-1000],['الجامعة',-480,-1360],['قحافة',90,-1960],['كفر عصام',-760,-1600],['سبرباي',620,-3120],['مجمع الكليات',-300,-3400],['مساكن سليمان',-940,-640],['شمس الدين',900,-620],['سعيد',420,-1300],['المملكة شوبر',-600,-4435]].map(([name,x,z])=>({name,x,z}));
export const area=(x,z)=>AREAS.reduce((a,b)=>Math.hypot(b.x-x,b.z-z)<Math.hypot(a.x-x,a.z-z)?b:a).name;
// The built-up city: inside the agricultural road that rings it, plus Kafr Essam and Sebrbay beyond it. The rest is fields.
const RING=[[-1262,-830],[-862,-1153],[-420,-1600],[-295,-1715],[-190,-1990],[-190,-2115],[910,-2115],[1034,-1625],[1164,-908],[1262,-753],[1262,1100],[700,1250],[700,1402],[-910,1402],[-1020,900],[-1262,700]];
const within=(x,z)=>{let c=false;for(let i=0,j=RING.length-1;i<RING.length;j=i++){const [a,b]=RING[i],[p,q]=RING[j];if(b>z!==q>z&&x<(p-a)*(z-b)/(q-b)+a)c=!c;}return c;};
const built=(x,z)=>within(x,z)||x>-960&&x<-540&&z>-1760&&z<-1430||x>-420&&x<780&&z<-2940&&z>-3500||x>-1020&&x<-180&&z>-4710&&z<-4160&&!(z>-4270&&(x<-780||x>-300));
const FORCED={cols:[[-420,-4160,-3490],[-300,-2940,-2112],[420,-2940,-2112]],rows:[[-2112,-300,900],[-1650,-960,-300]]};
// Petrol stations: an open yard on the south side of the block, two pumps under a canopy. PUMPS = where the bike stops.
export const YARD=25,PUMPS=[];
// City blocks between the streets. x0..z1 = pavement slab; solid = what the bike cannot enter. i = column on its west side, j = street on its north side.
const cuts=[],slots=new Set();
export const BLOCKS=(()=>{const out=[],taken=new Set(),h=j=>ZS[j].w/2;
 for(let j=0;j<ZS.length-1;j++){const a=ZS[j].z+h(j),b=ZS[j+1].z-h(j+1),rail=inGap(a,b,RAIL.z0);
  for(const [z0,z1,south] of rail?[[a,RAIL.z0,RAIL.z0],[RAIL.z1,b,ZS[j+1].z]]:[[a,b,ZS[j+1].z]])for(let i=0;i<XS.length-1;i++){
   if(taken.has(i+','+south)||!built(XS[i]+STEP/2,(z0+z1)/2))continue;const kind=SPECIAL[XS[i]+','+south]||(i===canalGap?'bank':'homes'),wide=WIDE.has(kind),east=XS[i+(wide?2:1)]-CW/2;slots.add(i+','+j);if(wide){slots.add(i+1+','+j);taken.add(i+1+','+south);cuts.push([i+1,z0,z1]);}
   for(const [x0,x1,bank] of i===canalGap?[[XS[i]+CW/2,CANAL.x0-4,1],[CANAL.x1+4,east,-1]]:[[XS[i]+CW/2,east,0]]){
    const up=z0===RAIL.z1,down=z1===RAIL.z0,solid=kind==='mosque'?{x0:-31,x1:31,z0:-12,z1:31}:{x0:x0+(bank<0?0:WALK),x1:x1-(bank>0?0:WALK),z0:z0+(up?0:WALK),z1:z1-(down?0:WALK)};
    if(kind==='fuel'){solid.z1=z1-YARD;PUMPS.push({x:(x0+x1)/2,z:z1-9,area:area((x0+x1)/2,(z0+z1)/2),kind:'fuel'});}if(kind==='tiraa'){solid.x0=x0;solid.x1=x1;solid.z0=z0+30;solid.z1=z1-14;}const walk=kind==='bank'&&bank>0;const solids=kind==='market'?[{...solid,x1:-ALLEY.x,z0,z1},{...solid,x0:ALLEY.x,z0,z1}]:kind==='park'||kind==='andalus'||kind==='buses'||kind==='souk'||kind==='royal'||kind==='kobri'||walk?[]:[solid];
    out.push({i,j,x0,x1,z0,z1,kind:kind==='bank'?walk?'corniche':'homes':kind,solid,solids,up,down,bank,area:area((x0+x1)/2,(z0+z1)/2)});}}}return out;})();
// Lookup by 40 m squares, so nothing has to walk the whole city.
const grid=(list,box,m=9)=>{const g=new Map(),C=40;for(const s of list){const [x0,x1,z0,z1]=box(s);for(let i=Math.floor((x0-m)/C);i<=Math.floor((x1+m)/C);i++)for(let j=Math.floor((z0-m)/C);j<=Math.floor((z1+m)/C);j++){const k=i*1000+j;g.has(k)?g.get(k).push(s):g.set(k,[s]);}}return (x,z)=>g.get(Math.floor(x/C)*1000+Math.floor(z/C))||[];};
const around=s=>[s.x-s.hx,s.x+s.hx,s.z-s.hz,s.z+s.hz],rect=s=>[s.x0,s.x1,s.z0,s.z1],blocksNear=grid(BLOCKS,rect,0);
export const blockAt=(x,z)=>blocksNear(x,z).find(b=>x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1);
// Parts of each street that can be ridden: SPANS = [z from, z to] per column, ROWS = [x from, x to] per street.
const merge=(n,has,at,pad)=>{const s=[];for(let k=0;k<n-1;k++)if(has(k)){const a=at(k)-pad(k),b=at(k+1)+pad(k+1),l=s.at(-1);l&&l[1]>=a?l[1]=b:s.push([a,b]);}return s;},carve=(s,a,b)=>s.flatMap(([p,q])=>b<=p||a>=q?[[p,q]]:[[p,a],[b,q]]).filter(([p,q])=>q-p>1);
export const SPANS=XS.map((x,i)=>{let s=merge(ZS.length,j=>slots.has(i-1+','+j)||slots.has(i+','+j)||FORCED.cols.some(([c,a,b])=>c===x&&ZS[j].z>=a&&ZS[j+1].z<=b),j=>ZS[j].z,j=>ZS[j].w/2);
 if(!RAIL.cols.includes(x))s=carve(s,RAIL.z0,RAIL.z1);for(const [c,a,b] of cuts)if(c===i)s=carve(s,a,b);return s;});
export const ROWS=ZS.map((r,j)=>{const s=merge(XS.length,i=>slots.has(i+','+(j-1))||slots.has(i+','+j)||FORCED.rows.some(([z,a,b])=>z===r.z&&XS[i]>=a&&XS[i+1]<=b),i=>XS[i],()=>CW/2);return CANAL.rows.includes(r.z)?s:carve(s,CANAL.x0,CANAL.x1);});
const held=(spans,a,b)=>spans.some(([p,q])=>Math.min(a,b)>=p&&Math.max(a,b)<=q);
export const open=(i,a,b)=>held(SPANS[i],a,b),openRow=(j,a,b)=>held(ROWS[j],a,b);
export const CLOCK={x:-180,z:-50,r:3.1};
const strip=(vs,lo,hi,pad,make)=>{const e=[lo,...vs.flatMap(c=>[c-pad(c),c+pad(c)]),hi],out=[];for(let i=0;i<e.length;i+=2)out.push(make(e[i],e[i+1]));return out;};
export const RAILS=strip(RAIL.cols,-1500,1500,()=>CW/2,(x0,x1)=>({x0,x1,z0:RAIL.z0,z1:RAIL.z1})),BANKS=strip(CANAL.rows,-4900,1600,z=>ZS[rowAt(z)].w/2,(z0,z1)=>({x0:CANAL.x0,x1:CANAL.x1,z0,z1}));
// Rows of shops on the two sides of the Sayed el-Badawi square, behind the fair tents.
export const SQUARE_ROWS=[{x0:-51,x1:-43,z0:12,z1:40},{x0:43,x1:51,z0:12,z1:40}];
export const SOLIDS=[...SQUARE_ROWS,...BLOCKS.flatMap(b=>b.solids),...PUMPS.map(p=>({x0:p.x-9,x1:p.x+9,z0:p.z-4.2,z1:p.z-2.4})),...RAILS,...BANKS,{x0:CLOCK.x-CLOCK.r,x1:CLOCK.x+CLOCK.r,z0:CLOCK.z-CLOCK.r,z1:CLOCK.z+CLOCK.r}];
// Two offices. STORE is the one in use; setBase moves it.
export const BASES=[{x:120,z:-42,name:'مكتب FANDOM',area:'شارع البحر',town:'طنطا'},{x:-480,z:-4592,name:'فرع المملكة شوبر',area:'شارع ترعة أم ربيعة',town:'المملكة شوبر'}],STORE={...BASES[0]},setBase=i=>Object.assign(STORE,BASES[i]||BASES[0]),baseAt=z=>inShubar(z)?1:0;
// Speed bumps on the streets inside the city, none on the agricultural road.
export const BUMPS=ZS.flatMap((r,j)=>j===ROAD?[]:XS.slice(0,-2).flatMap((x,i)=>{const at=x+38+(i*31+j*17)%44;return (i*7+j*5)%4===1&&!BASES.some(s=>Math.abs(at-s.x)<=25&&Math.abs(s.z-r.z)<20)&&j!==rowAt(-4710)&&openRow(j,at-8,at+8)&&blockAt(at,r.z+r.w/2+2)?[{x:at,z:r.z,w:r.w}]:[];}));
const H=(name,x,z,side,clue)=>{const j=rowAt(z);return {name,x,z:z+side*(ZS[j].w/2-1.4),clue,area:area(x,z+side*20)};},V=(name,x,z,side,clue)=>({name,x:x+side*(CW/2-1.3),z,clue,area:area(x,z)});
// Places everybody knows. clue = key of what the customer writes when describing the place instead of naming it.
export const SPOTS=[
 H('محطة القطر',-360,281,-1,'station'),H('ميدان السيد البدوي',-14,-50,1,'badawi'),H('ميدان الساعة',-205,-50,-1,'clock'),H('المركز الثقافي',0,-150,-1,'theatre'),H('حديقة الطفل',240,-50,1,'park'),H('الاستاد',-120,-1320,1,'stadium'),H('متحف طنطا',-240,150,-1,'museum'),
 H('جامعة طنطا',-396,-1320,-1,'university'),H('مستشفى الجامعة',-600,-1210,-1,'medical'),H('نادي طنطا الرياضي',-326,-990,-1,'club'),H('حديقة الأندلس',36,-1100,-1,'andalus'),H('كلية التجارة',240,-1210,-1,'commerce'),H('كلية الهندسة في سبرباي',-360,-3380,-1,'engineering'),
 H('مستشفى الشروق',360,-990,-1,'shorouk'),H('كنيسة القديس بيشوي',-720,-480,-1,'church'),H('دلتا سيتي مول',-120,-880,-1,'mall'),H('مسجد المنشاوي',120,-370,-1,'manshawy'),H('موقف العجيزي',-600,1401,-1,'buses'),V('كوبري القاصد',1140,-185,1,'corniche'),
 H('ترعة أم ربيعة',-564,-4600,-1,'tiraa'),H('المسجد الكبير في شوبر',-600,-4490,-1,'jamea'),H('سوق شوبر',-720,-4380,-1,'souk'),H('ميدان المملكة',-480,-4380,-1,'royal'),H('دوّار العمدة',-360,-4380,-1,'dawar'),H('الوحدة الصحية في شوبر',-840,-4490,-1,'clinic'),H('أبراج الحمام',-600,-4270,-1,'pigeons'),H('مركز شباب شوبر',-240,-4380,-1,'pitch'),H('موقف الكوبري',-334,-4600,1,'kobri'),H('محمصة الكوبري',-388,-4600,1,'mahmasa'),H('سوبر ماركت شوبر',-390,-4490,-1,'tareek'),H('مخبز شوبر',-340,-4490,-1,'forn'),V('بوابة المملكة',-420,-4100,1,'gate')];
export const CROSSING=V('مزلقان سيجر',-540,239,1);
// Where the police may stand: a checkpoint (kameen) or a traffic officer with a radar. axis = direction of the street. Some are used each trip.
export const POSTS_LAW=[[240,-150,'x'],[-480,-150,'x'],[-60+60,281,'x'],[-240,-770,'x'],[480,-680,'x'],[120,-990,'x'],[-840,391,'x'],[600,741,'x'],[0,1071,'x'],[120,-2112,'x'],[-480,-590,'x'],[0,-1430,'x'],[60,-315,'z'],[-60,-630,'z'],[180,-935,'z'],[-300,-720,'z'],[420,-2520,'z'],[-300,-2520,'z'],[420,446,'z'],[-180,796,'z'],[300,-1485,'z'],[540,-425,'z'],[-420,-535,'z'],[60,1015,'z'],[-420,-3720,'z'],[-720,-4600,'x']].map(([x,z,axis])=>({x,z,axis,w:axis==='x'?ZS[rowAt(z)].w:CW}));
// El-Bahr street's planted island (the street was once a canal).
export const MEDIAN=XS.slice(0,canalGap).map((x,i)=>({x0:x+CW/2+5,x1:XS[i+1]-CW/2-5})).filter(m=>openRow(BAHR,m.x0,m.x1)),MW=1.7;
export const onMedian=(x,z)=>Math.abs(z+50)<MW&&MEDIAN.some(m=>x>m.x0&&x<m.x1);

// Kerb-side lamps and trees: light obstacles that nudge the bike without a crash.
const clear=(x,z,d)=>![...BASES,...SPOTS].some(s=>Math.hypot(s.x-x,s.z-z)<d),crossing=(x,d)=>XS.some(c=>Math.abs(c-x)<CW/2+d),core=j=>j>=GEISH&&j<=NAHHAS,kerb=(x,r,side)=>!!blockAt(x,r.z+side*(r.w/2+2));
const mouth=(x,j,side,d)=>Math.abs(x)<d&&(j===GEISH&&side>0||j===BAHR)||side<0&&PUMPS.some(p=>Math.abs(p.x-x)<24&&Math.abs(p.z+9+ZS[j].w/2-ZS[j].z)<3),law=(x,z,d)=>POSTS_LAW.some(s=>Math.abs(s.x-x)<d&&Math.abs(s.z-z)<d),garden=(x,z)=>!(z<-1100&&z>-1120&&Math.abs(x-60)<12)&&!(z<1401&&z>1380&&Math.abs(x+600)<20);
export const POSTS=(()=>{const out=[];ZS.forEach((r,j)=>{const gap=core(j)?17:21;for(let x=XS[0]+10,k=0;x<=XS.at(-1);x+=gap,k++)for(const side of [-1,1]){const z=r.z+side*(r.w/2+1);
 if(crossing(x,3)||!kerb(x,r,side)||!clear(x,z,7)||mouth(x,j,side,9))continue;out.push({x,z,side,lamp:(k+(side>0))%2===0,palm:j===GEISH||j===ROAD||j===MAHATTA});}});
 for(const m of MEDIAN)for(let x=m.x0+3;x<m.x1-2;x+=13)if(Math.abs(x)>5)out.push({x,z:-50,side:0,palm:true});
 for(const [x,z] of [[200,-22],[216,-8],[264,-8],[280,-22],[198,12],[282,12],[222,34],[258,34],[240,22],[204,36],[278,36],[-50,36],[50,36],[-40,40],[40,40]])out.push({x,z,side:0});
 // Trees along the corniche and out on the two roads through the fields.
 for(const s of BANKS)for(let z=s.z0+8;z<s.z1-6;z+=26)if(blockAt(CANAL.x0-6,z))out.push({x:CANAL.x0-2,z,side:0,palm:true});
 for(const c of [-300,420])for(let z=-2900;z<-2140;z+=30)for(const side of [-1,1])out.push({x:c+side*8.5,z:z+side*6,side:0,palm:z%60===0});
 for(let z=-4095;z<-3510;z+=26)for(const side of [-1,1])out.push({x:-420+side*8.5,z:z+side*6,side:0,palm:z%3===0});
 // Andalus garden: trees everywhere but the two paths and the lake.
 for(let i=0;i<74;i++){const x=-46+(i*61.8)%212,z=-606+(i*37.3)%82;if(Math.abs(x-60)>7&&Math.abs(z+565)>6&&Math.hypot(x-118,z+588)>17&&Math.hypot(x-100,z+590)>5)out.push({x,z:z+ANDALUS,side:0,palm:i%4===0});}return out;})();
// Things on the pavements. hx, hz = half size of the box the bike hits.
export const PROPS=(()=>{let s=1907;const rnd=()=>(s=s*16807%2147483647)/2147483647,A=ANDALUS,out=[
 {kind:'swing',x:-45,z:-24,hx:3.4,hz:1.5},{kind:'dolls',x:45,z:-25,hx:3.2,hz:1.4},{kind:'tent',x:45,z:4,hx:4.5,hz:4},{kind:'tent',x:-45,z:6,hx:4.5,hz:4},
 {kind:'fountain',x:240,z:2,hx:3.2,hz:3.2},{kind:'slide',x:208,z:24,hx:2.6,hz:1.1},{kind:'swing',x:272,z:24,hx:3.4,hz:1.5},{kind:'pillar',x:234,z:-35,hx:.7,hz:.7},{kind:'pillar',x:246,z:-35,hx:.7,hz:.7},
 {kind:'pillar',x:54,z:A-518.5,hx:.9,hz:.9},{kind:'pillar',x:66,z:A-518.5,hx:.9,hz:.9},{kind:'fountain',x:118,z:A-588,hx:13,hz:9},{kind:'swing',x:0,z:A-590,hx:3.4,hz:1.5},{kind:'slide',x:14,z:A-540,hx:2.6,hz:1.1},
 ...[-396,-384,-372,-348,-336,-324].map((x,i)=>({kind:'van',x:x+BUSES.x,z:500+BUSES.z+i%2*3,hx:1,hz:2.5,c:i/6})),{kind:'pillar',x:-360+BUSES.x,z:521+BUSES.z,hx:16,hz:1.6},
 // Shubar: stalls of the market, the crown in the square, the towers of the gate.
 ...[0,1].flatMap(r=>[0,1,2,3,4].map(i=>({kind:'tent',x:-760+i*20,z:-4453+r*30,hx:4.5,hz:4}))),{kind:'pillar',x:-480,z:-4435,hx:6.4,hz:6.4},// The Kobri: the roastery, the shelter, the cafe, the shops behind and the microbuses waiting their turn for Tanta.
 ...[0,1,2,3,4,5].map(i=>({kind:'van',x:-353+i*7,z:-4578+i%2*2,hx:1,hz:2.5,c:i/6})),{kind:'pillar',x:-386,z:-4562,hx:13,hz:8},{kind:'pillar',x:-386,z:-4572.6,hx:9.5,hz:1.5},{kind:'pillar',x:-338,z:-4560,hx:14,hz:1.3},{kind:'pillar',x:-313,z:-4555,hx:6.5,hz:6},...[0,1,2,3].map(i=>({kind:'pillar',x:-398+i*26,z:-4511,hx:12.5,hz:7})),...[-8.4,8.4].map(q=>({kind:'pillar',x:-420+q,z:-4125,hx:2.4,hz:2.4}))];
 ZS.forEach((r,j)=>{const in0=core(j),gap=in0?17:21;for(const side of [-1,1])for(let x=XS[0]+10+gap/2;x<XS.at(-1);x+=gap){const z=r.z+side*(r.w/2+.2),q=rnd()/(in0?1:.74),c=rnd();
  if(crossing(x,7)||!kerb(x,r,side)||!clear(x,z,12)||law(x,z,26)||!garden(x,z)||mouth(x,j,side,j===BAHR&&side>0?58:13)||j===BAHR&&side>0&&Math.abs(x-240)<14)continue;
  if(q<.42)out.push({kind:'parked',x,z,hx:2.2,hz:.9,side,c});else if(q<.74){const kind=q<.53?'kiosk':q<.64?'cart':'cafe';out.push({kind,x,z:r.z+side*(r.w/2+3.15),hx:kind==='cafe'?2:1.4,hz:.75,side,c});}}});return out;})();
export const NEAR={props:grid(PROPS,around),posts:grid(POSTS,s=>[s.x,s.x,s.z,s.z]),solids:grid(SOLIDS,rect)};
// Ordinary flats: one door on each side of every stretch of street, where nothing is parked in the way.
export const HOMES=(()=>{const out=[],free=p=>!NEAR.props(p.x,p.z).some(s=>Math.abs(p.x-s.x)<s.hx+1.6&&Math.abs(p.z-s.z)<s.hz+3.4)&&clear(p.x,p.z,30)&&!law(p.x,p.z,24)&&!NEAR.solids(p.x,p.z).some(s=>p.x>s.x0-1&&p.x<s.x1+1&&p.z>s.z0-1&&p.z<s.z1+1),put=(make,tries)=>{for(const t of tries){const p=make(t);if(free(p)){out.push(p);return;}}};
 const plain=(x,z)=>{const b=blockAt(x,z);return b&&!b.bank&&(b.kind==='homes'||b.kind==='estate');};
 ZS.forEach((r,j)=>{for(const side of [-1,1])for(let i=1;i<XS.length;i++){const cx=XS[i]-STEP/2;if(plain(cx,r.z+side*(r.w/2+12)))put(x=>H(`${r.name}، ${inShubar(r.z)?'بيت':'عمارة'} ${i*6+(side>0?2:1)}`,x,r.z,side),[cx-30+i*23%60,cx,cx+18,cx-22,cx+34]);}});
 XS.forEach((x,i)=>{for(let j=1;j<ZS.length;j++){const side=(i+j)%2?1:-1,z=j===MAHATTA?ZS[j].z-32:(ZS[j-1].z+ZS[j].z)/2;if(open(i,z-2,z+2)&&plain(x+side*14,z))put(q=>V(`${colName(i,z)}، ${inShubar(z)?'بيت':'عمارة'} ${j*4+(side>0?2:1)}`,x,q,side),[z,z+16,z-16]);}});return out;})();
// DOM's lost beanies: twelve to find, kept between visits; they unlock paint for the bike.
export const BEANIES=[[0,-100],[240,14],[-52,38],[540,211],[1200,-150],[100,-1180],[420,-2500],[-900,1480],[1300,700],[-750,-1540],[-360,-3560],[-570,1373]].map(([x,z],id)=>({id,x,z}));
export const PAINTS=[{need:0,name:'بنفسجي',c:'#7340b8',d:'#4d2685'},{need:3,name:'أحمر',c:'#c23a47',d:'#7d1f2c'},{need:6,name:'فيروزي',c:'#1f9c94',d:'#12605f'},{need:9,name:'برتقالي',c:'#e07a2c',d:'#94460f'},{need:12,name:'دهبي',c:'#dcae3a',d:'#8f6a14'}];
export const onRoad=(x,z)=>{if(Math.abs(x)<ALLEY.x&&z>ALLEY.z0-1&&z<ALLEY.z1+1)return true;for(let j=0;j<ZS.length;j++)if(Math.abs(z-ZS[j].z)<=ZS[j].w/2&&openRow(j,x,x))return true;const i=Math.round((x-XS[0])/STEP);return !!XS[i]&&Math.abs(x-XS[i])<=CW/2&&open(i,z,z);};

// Nearest point on a street centre line: {x,z,row|col}.
export function snap(p){let best=null;const put=(x,z,k)=>{const d=Math.hypot(x-p.x,z-p.z);if(!best||d<best.d)best={x,z,d,...k};};
 ZS.forEach((r,row)=>{if(best&&Math.abs(r.z-p.z)>best.d)return;for(const [a,b] of ROWS[row])put(Math.max(a,Math.min(b,p.x)),r.z,{row});});
 XS.forEach((x,col)=>{if(best&&Math.abs(x-p.x)>best.d)return;for(const [a,b] of SPANS[col])put(x,Math.max(a,Math.min(b,p.z)),{col});});return best;}
// Street corners and the links between them, built once.
const R=ZS.length,NODES=XS.length*R,POS=XS.flatMap(x=>ZS.map(r=>({x,z:r.z}))),LINKS=POS.map(()=>[]);
XS.forEach((x,i)=>ZS.forEach((r,j)=>{const a=i*R+j,link=(b,d)=>{LINKS[a].push([b,d]);LINKS[b].push([a,d]);};if(i+1<XS.length&&openRow(j,x,XS[i+1]))link(a+R,STEP);if(j+1<R&&open(i,r.z,ZS[j+1].z))link(a+1,ZS[j+1].z-r.z);}));
// Shortest way along the streets from a to b: {points, length}. A* over the street corners plus both ends.
export function route(a,b){
 const S=NODES,T=NODES+1,s=snap(a),t=snap(b),at=k=>k===S?s:k===T?t:POS[k],toT=new Map(),first=[];
 const ends=(q,add)=>{const row=q.row!==undefined,line=row?XS:ZS.map(r=>r.z),v=row?q.x:q.z,hi=line.findIndex(c=>c>=v),set=hi===-1?[line.length-1]:hi===0?[0]:[hi-1,hi];
  for(const c of set)if(row?openRow(q.row,v,line[c]):open(q.col,v,line[c]))add(row?c*R+q.row:q.col*R+c,Math.abs(line[c]-v));return (row?'r'+q.row:'c'+q.col)+':'+hi;};
 if(ends(s,(k,d)=>first.push([k,d]))===ends(t,(k,d)=>toT.set(k,d))&&(s.row!==undefined?openRow(s.row,s.x,t.x):open(s.col,s.z,t.z)))first.push([T,Math.abs(s.x-t.x)+Math.abs(s.z-t.z)]);
 const dist=new Float64Array(NODES+2).fill(Infinity),prev=[],done=new Uint8Array(NODES+2),heap=[],est=k=>Math.abs(at(k).x-t.x)+Math.abs(at(k).z-t.z);
 const add=(k,d,from)=>{if(d>=dist[k])return;dist[k]=d;prev[k]=from;const e=[d+est(k),k];let i=heap.push(e)-1;while(i>0){const p=i-1>>1;if(heap[p][0]<=e[0])break;heap[i]=heap[p];i=p;}heap[i]=e;};
 const pop=()=>{const top=heap[0],e=heap.pop();if(heap.length){let i=0;for(;;){let c=2*i+1;if(c>=heap.length)break;if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++;if(heap[c][0]>=e[0])break;heap[i]=heap[c];i=c;}heap[i]=e;}return top[1];};
 dist[S]=0;for(const [k,d] of first)add(k,d,S);
 while(heap.length){const u=pop();if(u===T)break;if(done[u])continue;done[u]=1;for(const [v,d] of LINKS[u])if(!done[v])add(v,dist[u]+d,u);if(toT.has(u))add(T,dist[u]+toT.get(u),u);}
 const points=[];for(let k=T;k!==undefined;k=prev[k])points.unshift({x:at(k).x,z:at(k).z});points.push({x:b.x,z:b.z});
 return {points,length:dist[T]+Math.hypot(b.x-t.x,b.z-t.z)};}
