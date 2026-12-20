// Who rides: no DOM, no three.js. Every face is covered. Looks are drawn in heads.js.
// need = level that opens it, price = the other way in. DOM is not for players: he hands out the orders (boss.js), and only the owner of the game rides as him.
export const HEROES=[
 {id:'pilot',name:'الطيار',need:1,price:0,head:'helmet',c:'#2f5488',d:'#efe6d6'},
 {id:'ninja',name:'الملثم',need:5,price:1500,head:'ninja',c:'#27303f',d:'#c43f4a'},
 {id:'fox',name:'التعلب',need:10,price:3000,head:'fox',c:'#d9702e',d:'#f6e6d2'},
 {id:'robot',name:'الروبوت',need:16,price:5000,head:'robot',c:'#8d99ad',d:'#5fe0d0'},
 {id:'astro',name:'رائد الفضاء',need:22,price:7500,head:'astro',c:'#efeef2',d:'#e0a63a'},
 {id:'dom',name:'DOM',need:0,price:0,head:'dom',c:'#2b2532',d:'#7340b8'}];
export const CUSTOM=10000,HEADS=[['helmet','خوذة'],['ninja','ملثم'],['fox','تعلب'],['robot','روبوت'],['astro','فضاء']],HATS=[['none','من غير'],['cap','كاب'],['crown','تاج'],['horns','قرون']];
export const INKS=['#efeef2','#8d99ad','#27232e','#c43f4a','#e07a2c','#e0aa2c','#4f8a52','#1f9c94','#2f6fb0','#7340b8','#d9709f','#7a5436'];
// The characters a player gets to see.
export const cast=s=>HEROES.filter(h=>h.id!=='dom'||s.boss);
export const has=(s,id,n)=>id==='custom'?s.heroes.includes('custom'):id==='dom'?s.boss:HEROES.some(h=>h.id===id&&(h.need<=n||s.heroes.includes(id)));
export function buyHero(s,id,n){const p=id==='custom'?CUSTOM:HEROES.find(h=>h.id===id)?.price;if(!p||has(s,id,n)||s.wallet<p)return false;s.wallet-=p;s.heroes.push(id);s.hero=id;return true;}
export const heroOf=s=>s.hero==='custom'?{id:'custom',...s.custom,name:s.custom.name||'أنا'}:HEROES.find(h=>h.id===s.hero)||HEROES[0];
export function cleanCustom(d){const at=(l,v)=>l.includes(v)?v:l[0];return {head:at(HEADS.map(h=>h[0]),d?.head),hat:at(HATS.map(h=>h[0]),d?.hat),c:at(INKS,d?.c),d:INKS.includes(d?.d)?d.d:INKS[3],name:String(d?.name??'').replace(/[^\p{L}\p{N} _.-]/gu,'').trim().slice(0,12)};}
// The owner's key is never in the code, only its fingerprint. The save lives on the device, so this is a courtesy lock, not security.
export const OWNER='2d694ea1032e4266b7adbd144c927d8efca3c71ee1906865c3b4ef158653211d';
export async function isOwner(key){if(!key||!globalThis.crypto?.subtle)return false;const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')===OWNER;}
