// The bikes and their parts: no DOM, no three.js. Made-up models. Numbers multiply the physics in logic.js; 1 = the first bike.
// use = petrol per km, litres = tank, box = orders it carries at each level of the box part.
export const BIKES=[
 {name:'دومة',how:'متوازنة، وتنفع في أي مشوار.',price:0,c:'#7340b8',d:'#4d2685',fast:1,pull:1,stop:1,grip:1,slide:1,turbo:1,tank:1,use:1,litres:6,box:[3,4,5]},
 {name:'النحلة',how:'سكوتر بتوفر بنزين ولفها سهل، بس مش سريعة.',price:600,c:'#e0aa2c',d:'#8f6414',fast:.94,pull:1.05,stop:1.1,grip:1.14,slide:.9,turbo:.95,tank:.9,use:.5,litres:5,box:[3,4]},
 {name:'الجمل',how:'أكبر صندوق، وتقيلة في السحب واللف.',price:1200,c:'#4f7a52',d:'#2f4c33',fast:.95,pull:.88,stop:.9,grip:.93,slide:.85,turbo:.95,tank:1,use:1.2,litres:9,box:[4,5,6]},
 {name:'الشبح',how:'تيربو طويل وتفحيط عالي، وبتشرب بنزين.',price:2000,c:'#2f6fb0',d:'#1b3f6b',fast:1.04,pull:1.12,stop:1.05,grip:1.03,slide:1.35,turbo:1.1,tank:1.6,use:1.5,litres:6,box:[2,3,4]},
 {name:'الوحش',how:'أسرع واحدة، وأكتر واحدة بتصرف بنزين.',price:3500,c:'#b5303c',d:'#6d1822',fast:1.14,pull:1.25,stop:1.12,grip:.98,slide:1.1,turbo:1.05,tank:1.2,use:1.85,litres:8,box:[2,3]}];
export const PARTS=[{name:'الموتور',how:'سرعة وسحب أعلى'},{name:'الفرامل',how:'بتقف أسرع'},{name:'الكاوتش',how:'سواقة ولف أسلس'},{name:'الصندوق',how:'أوردر زيادة في كل طلعة'},{name:'الدريفت',how:'تفحيط أوسع بيملا التيربو'},{name:'التيربو',how:'أسرع وبيطوّل أكتر'}],PRICES=[120,300,650];
// A kit travels in challenge links: [bike, the six parts, big turbo tank, strong box]. The last two come with levels.
export const STOCK=[0,0,0,0,0,0,0,0,0];
export const most=(bike,i)=>i===3?BIKES[bike].box.length-1:PRICES.length;
export const capacity=k=>BIKES[k[0]].box[Math.min(k[4],BIKES[k[0]].box.length-1)];
export function spec(k){const B=BIKES[k[0]];return {fast:B.fast*(1+.03*k[1]),pull:B.pull*(1+.1*k[1]),stop:B.stop*(1+.2*k[2]),grip:B.grip*(1+.06*k[3]),slide:B.slide*(1+.15*k[5]),turbo:B.turbo*(1+.025*k[6]),tank:B.tank*(1+.2*k[6])*(k[7]?1.3:1),use:B.use,litres:B.litres};}
export const tune=(bike,k)=>Object.assign(bike,spec(k));
export const shield=k=>(1-.08*k[4])*(k[8]?.75:1);
// What the cards show, 0..1.
export function bars(k){const s=spec(k),n=v=>Math.max(.06,Math.min(1,v));return [['السرعة',n((s.fast-.86)/.4)],['السلاسة',n((s.grip-.8)/.55)],['الدريفت',n((s.slide-.7)/1.3)],['التيربو',n((s.turbo*Math.sqrt(s.tank)-.75)/1)],['توفير البنزين',n(1.1-s.use/2.1)],['الصندوق',capacity(k)/6]];}
// Owning and upgrading. s = the saved game.
export const price=(s,i,bike=s.ride)=>s.gear[bike][i]<most(bike,i)?PRICES[s.gear[bike][i]]:0;
export function buy(s,i,bike=s.ride){const c=price(s,i,bike);if(!c||!s.own.includes(bike)||s.wallet<c)return false;s.wallet-=c;s.gear[bike][i]++;return true;}
export function buyBike(s,i){if(s.own.includes(i)||!BIKES[i]||s.wallet<BIKES[i].price)return false;s.wallet-=BIKES[i].price;s.own.push(i);s.ride=i;return true;}
// Petrol, and mending the box. Prices of the game, not of the street.
// What a jerrycan holds, and what a station lends to somebody with no money.
export const CAN=5,LEND=1.5;
export const LITRE=5,PUMP=2.4,KM=.95,mend=h=>h>=100?0:Math.ceil((100-h)*.3/5)*5+(h<=0?20:0);
