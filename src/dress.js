// What DOM wears: any piece he has already delivered. The shape is a stand-in; the colour comes from the product's name or colour option, black when unknown.
import {PRODUCTS} from './products.js';
const TOPS=new Set(['hoodie','sweat','tee','jacket','knit']),LEGS=new Set(['pants','jeans']),BY=new Map(PRODUCTS.map(p=>[p.handle,p]));
const WORDS=[[/baby blue|pale blue|light blue/,'#8fb2cf'],[/indigo/,'#3d4a6e'],[/navy/,'#223a63'],[/mint/,'#8fc7ac'],[/olive/,'#6b6d46'],[/purple/,'#5b3f86'],[/pink/,'#d48fa6'],[/crimson|scarlet|\bred\b/,'#8f2530'],[/yellow|golden/,'#d3a23a'],[/beige|baige/,'#cdb99b'],[/brown/,'#5e4232'],[/silver/,'#a9a8b0'],[/gr[ae]y/,'#77757e'],[/green/,'#3f5f42'],[/white/,'#e6e1da'],[/black/,'#242028']];
// Colours the store lists as an option but not in the name.
const KNOWN={'naruto-t-shirt':'yellow','zenitsu-t-shirt':'yellow','gara-t-shirt':'beige','midoriya-t-shirt':'grey','zoro-exclusive-t-shirt':'green','kurapika-t-shirt':'red','gyomei-red-t-shirt':'red'};
export const slotOf=h=>{const t=BY.get(h)?.type;return TOPS.has(t)?'top':LEGS.has(t)?'legs':null;};
const mix=(c,to,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*(1-t)+to*t).toString(16).padStart(2,'0')).join('');
const bright=c=>(parseInt(c.slice(1,3),16)*.3+parseInt(c.slice(3,5),16)*.59+parseInt(c.slice(5,7),16)*.11);
export function look(h){const p=BY.get(h),slot=slotOf(h);if(!slot)return null;const n=((KNOWN[h]||'')+' '+p.title).toLowerCase(),c=(WORDS.find(([q])=>q.test(n))||[0,p.type==='jeans'?'#4a5f86':'#242028'])[1],light=bright(c)>130;
 return {slot,product:p,c,d:light?mix(c,0,.1):mix(c,255,.09),ink:light?'#1d1a21':'#efdcc8',short:p.type==='tee'&&!/long sleeve/.test(n),print:/basic/.test(n)?'':p.title.replace(/["”“]/g,'').split(/ *(?:\/\/|—|–| - |:) */)[0].replace(/\b(hoodie|tee|t-shirt|knit|zip|jacket)\b/gi,'').trim()};}
// Everything he may put on now, newest first.
export const closet=(album,slot)=>album.filter(h=>slotOf(h)===slot).reverse();
