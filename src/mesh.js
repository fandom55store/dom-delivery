// Small geometry kit: merges many coloured primitives into one BufferGeometry, plus canvas-texture helpers.
import * as T from 'three';
const cache=new Map(),prim=(k,f)=>{if(!cache.has(k))cache.set(k,f());return cache.get(k);};
const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),C=new T.Color(),V=new T.Vector3(),N=new T.Matrix3(),UP=new T.Vector3(0,1,0);
export class Kit{
 constructor(){this.ox=this.oz=0;this.p=[];this.n=[];this.c=[];this.u=[];this.i=[];}
 quad(a,b,c,d,n,uv,color){const k=this.p.length/3;C.set(color);for(const v of [a,b,c,d]){this.p.push(v[0]+this.ox,v[1],v[2]+this.oz);this.n.push(...n);this.c.push(C.r,C.g,C.b);}
  const [u0,v0,u1,v1]=uv||[0,0,1,1];this.u.push(u0,v0,u1,v0,u1,v1,u0,v1);this.i.push(k,k+1,k+2,k,k+2,k+3);return this;}
 flat(x0,x1,z0,z1,y,color,uv){return this.quad([x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],[0,1,0],uv,color);}
 geo(g,m,color){const k=this.p.length/3,p=g.attributes.position,n=g.attributes.normal,t=g.attributes.uv;C.set(color);N.getNormalMatrix(m);
  for(let i=0;i<p.count;i++){V.fromBufferAttribute(p,i).applyMatrix4(m);this.p.push(V.x+this.ox,V.y,V.z+this.oz);V.fromBufferAttribute(n,i).applyMatrix3(N).normalize();this.n.push(V.x,V.y,V.z);this.c.push(C.r,C.g,C.b);this.u.push(t?t.getX(i):0,t?t.getY(i):0);}
  if(g.index)for(const i of g.index.array)this.i.push(k+i);else for(let i=0;i<p.count;i++)this.i.push(k+i);return this;}
 at(g,color,x,y,z,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0){M.compose(new T.Vector3(x,y,z),Q.setFromEuler(E.set(rx,ry,rz)),new T.Vector3(sx,sy,sz));return this.geo(g,M,color);}
 box(color,x,y,z,w,h,d,rx,ry,rz){return this.at(prim('box',()=>new T.BoxGeometry(1,1,1)),color,x,y,z,w,h,d,rx,ry,rz);}
 ball(color,x,y,z,w,h=w,d=w,rx,ry,rz){const n=this.lite||w<.36?0:w<1.2?1:2;return this.at(prim('ball'+n,()=>new T.SphereGeometry(.5,[6,10,14][n],[4,7,10][n])),color,x,y,z,w,h,d,rx,ry,rz);}
 cyl(color,x,y,z,r,h,top=1,seg=10,rx,ry,rz){return this.at(prim('cyl'+top+'/'+seg,()=>new T.CylinderGeometry(top,1,1,seg)),color,x,y,z,r,h,r,rx,ry,rz);}
 // lite: for the many small rings of a railing.
 ring(color,x,y,z,r,tube,rx,ry,rz,lite=!!this.lite){return this.at(prim('ring'+(tube/r).toFixed(2)+lite,()=>new T.TorusGeometry(1,tube/r,lite?3:8,lite?12:22)),color,x,y,z,r,r,r,rx,ry,rz);}
 // Rod between two points (limbs, forks, frames), rounded with balls at both ends when cap is set.
 rod(color,a,b,r,r2=r,cap=false){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),l=d.length();Q.setFromUnitVectors(UP,d.normalize());M.compose(A.add(B).multiplyScalar(.5),Q,new T.Vector3(r,l,r));
  this.geo(prim('cyl'+(r2/r).toFixed(2)+'/9',()=>new T.CylinderGeometry(r2/r,1,1,9)),M,color);if(cap){this.ball(color,...a,r*2);this.ball(color,...b,r2*2);}return this;}
 // Cuts a city-wide kit into squares that share vertices, so squares behind the camera are skipped.
 slices(step=240){const g=this.build();let a=Infinity,b=-Infinity;for(let i=0;i<this.p.length;i+=3){a=Math.min(a,this.p[i]);b=Math.max(b,this.p[i]);}if(b-a<400||this.i.length<3000)return [g];
  const bins=new Map();for(let i=0;i<this.i.length;i+=3){const mid=o=>(this.p[this.i[i]*3+o]+this.p[this.i[i+1]*3+o]+this.p[this.i[i+2]*3+o])/3,k=Math.floor(mid(0)/step)*1000+Math.floor(mid(2)/step);if(!bins.has(k))bins.set(k,[]);bins.get(k).push(this.i[i],this.i[i+1],this.i[i+2]);}
  return [...bins.values()].map(list=>{const q=new T.BufferGeometry(),box=new T.Box3();for(const n of ['position','normal','color','uv'])q.setAttribute(n,g.attributes[n]);q.setIndex(new T.BufferAttribute(new Uint32Array(list),1));for(const i of list)box.expandByPoint(V.set(this.p[i*3],this.p[i*3+1],this.p[i*3+2]));q.boundingSphere=box.getBoundingSphere(new T.Sphere());return q;});}
 get empty(){return !this.i.length;}
 build(){const g=new T.BufferGeometry(),f=(a,n)=>new T.BufferAttribute(new Float32Array(a),n);g.setAttribute('position',f(this.p,3));g.setAttribute('normal',f(this.n,3));g.setAttribute('color',f(this.c,3));g.setAttribute('uv',f(this.u,2));
  g.setIndex(this.p.length/3>65535?new T.BufferAttribute(new Uint32Array(this.i),1):new T.BufferAttribute(new Uint16Array(this.i),1));g.computeBoundingSphere();return g;}
}
export function paint(w,h,draw,{repeat=false,color=true}={}){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(color)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;return t;}
export const seeded=s=>()=>(s=s*16807%2147483647)/2147483647;
// DOM's knitted skull mask: ivory face with two dark eyes, a nose and six hanging teeth.
export function skull(g,cx,cy,s,{bone='#efdcc8',dark='#17131b',knit=true}={}){
 g.save();g.translate(cx,cy);g.scale(s,s);g.fillStyle=bone;g.beginPath();g.moveTo(-1,-.42);g.bezierCurveTo(-.98,-.72,-.5,-.8,0,-.8);g.bezierCurveTo(.5,-.8,.98,-.72,1,-.42);g.bezierCurveTo(1.02,.05,.82,.26,.52,.3);g.lineTo(-.52,.3);g.bezierCurveTo(-.82,.26,-1.02,.05,-1,-.42);g.fill();
 g.lineCap='round';g.strokeStyle=bone;g.lineWidth=.135;for(let i=0;i<6;i++){const x=-.5+i*.2;g.beginPath();g.moveTo(x,.2);g.lineTo(x,i===0||i===5?.56:.7);g.stroke();}
 g.fillStyle=dark;for(const e of [-1,1]){g.beginPath();g.ellipse(e*.46,-.28,.29,.185,e*.1,0,7);g.fill();}g.beginPath();g.moveTo(0,-.12);g.lineTo(.14,.12);g.lineTo(-.14,.12);g.fill();
 if(knit){g.globalAlpha=.16;g.strokeStyle='#5b3b4d';g.lineWidth=.022;for(let y=-.78;y<.7;y+=.1)for(let x=-1;x<1;x+=.09){g.beginPath();g.moveTo(x,y);g.lineTo(x+.04,y+.06);g.lineTo(x+.08,y);g.stroke();}}g.restore();}
const DISPLAY='"Rakkas","Readex Pro",Tahoma';
export function sign(text,w,h,{bg='#241630',fg='#ffe2ae',edge='#c99a5c',size=.62,font=DISPLAY,glow=.75}={}){
 const t=paint(Math.round(w/h*128),128,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.strokeStyle=edge;g.lineWidth=7;g.strokeRect(5,5,W-10,H-10);g.fillStyle=fg;g.font=Math.round(H*size)+'px '+font;g.textAlign='center';g.textBaseline='middle';g.fillText(text,W/2,H*.54,W-30);});
 return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:glow}));}
// Wall with arched openings: holes = [centre x, width, top height]. Stands on y, front towards -z, d thick.
export function arcade(k,color,x,y,z,w,h,d,holes){
 const s=new T.Shape([[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]].map(p=>new T.Vector2(...p)));
 for(const [cx,hw,top] of holes){const p=new T.Path(),q=hw/2;p.moveTo(cx-q,.02);p.lineTo(cx+q,.02);p.lineTo(cx+q,top-q);p.absarc(cx,top-q,q,0,Math.PI,false);p.lineTo(cx-q,.02);s.holes.push(p);}
 return k.at(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:8}),color,x,y,z);}
// Ring of wedge stones around an arch; r = inner radius, t = height of the stones.
export function arch(k,c1,c2,x,y,z,r,t,d,n=9){for(let i=0;i<n;i++){const a=(i+.5)/n*Math.PI;k.box(i%2?c1:c2,x+Math.cos(a)*(r+t/2),y+Math.sin(a)*(r+t/2),z,t,Math.PI*(r+t/2)/n*1.06,d,0,0,a);}return k;}
// Ribbed, slightly pointed dome of radius 1.
export function dome(ribs=24,amp=.03){const pts=[];for(let i=0;i<=12;i++){const t=i/12*Math.PI/2;pts.push(new T.Vector2(Math.max(.001,Math.cos(t)*(1+.06*Math.sin(t*2))),Math.sin(t)+(i===12?.05:0)));}
 const g=new T.LatheGeometry(pts,ribs*3),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),q=1+amp*Math.cos(Math.atan2(z,x)*ribs);p.setX(i,x*q);p.setZ(i,z*q);}g.computeVertexNormals();return g;}
