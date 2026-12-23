// What the police look like: checkpoints, the officer with the radar, the chase bike. Rules are in law.js.
import * as T from 'three';
import {Kit,sign} from './mesh.js';
import {officer,astride} from './people.js';
const WHITE='#f1eee9',NAVY='#23355f',DARK='#1b181f';
function motorbike(k,L){for(const x of [-.66,.7])k.ring(DARK,x,.36,0,.3,.08).ring('#b9b4c6',x,.36,0,.2,.02);k.ball(WHITE,.12,.88,0,.66,.34,.38).ball(NAVY,.1,.8,0,.5,.2,.4).box('#6f6a7c',0,.46,0,.42,.3,.28).ball(DARK,-.36,.88,0,.7,.16,.34).box(WHITE,-.72,.84,.24,.42,.36,.16).box(WHITE,-.72,.84,-.24,.42,.36,.16).rod('#b9b4c6',[.68,.4,0],[.46,1.06,0],.04).rod(DARK,[.42,1.12,-.34],[.42,1.12,.34],.03).ball(WHITE,.6,1.02,0,.3,.4,.42);
 L.ball('#fff3cf',.75,.98,0,.1,.2,.2).box('#ff4a40',-.96,.86,0,.05,.1,.22);}
export function makePolice(scene,{plain,glow}){
 const red=new T.MeshBasicMaterial({color:0xff3a32}),blue=new T.MeshBasicMaterial({color:0x3f7dff}),bulb=new T.SphereGeometry(.17,10,8);
 const lamps=(g,y,z,x=0)=>[red,blue].forEach((m,i)=>{const q=new T.Mesh(bulb,m);q.position.set(x,y,z+(i?-.22:.22));g.add(q);});
 // Parts of a checkpoint. The group's +x is the direction of the street; side pieces are moved to the kerb of each street.
 const man=new Kit(),bike=new Kit(),bikeL=new Kit(),gun=new Kit(),drum=new Kit(),cone=new Kit(),van=new Kit(),vanL=new Kit();officer(man,true);motorbike(bike,bikeL);astride(bike,{top:WHITE,legs:'#e4ded4',hat:WHITE,shoe:DARK,dy:.06});
 gun.rod(DARK,[0,1.2,0],[.35,0,.25],.03).rod(DARK,[0,1.2,0],[-.3,0,.3],.03).rod(DARK,[0,1.2,0],[0,0,-.35],.03).box('#3a3344',0,1.35,0,.4,.28,.24);
 drum.cyl('#c43f4a',0,.5,0,.36,1,1,14).cyl(WHITE,0,.5,0,.37,.26,1,14);cone.cyl('#e0622c',0,.38,0,.24,.76,.15,10).cyl(WHITE,0,.42,0,.18,.16,.8,10).box(DARK,0,.03,0,.56,.06,.56);
 van.box(NAVY,0,.95,0,4.7,.9,1.85).box(NAVY,.75,1.75,0,1.5,.8,1.7).box('#3b3350',.8,1.8,0,1.54,.5,1.72).box(WHITE,0,.95,0,4.74,.22,1.88).box(NAVY,-1.2,1.75,0,2.1,.75,1.8).box('#8d8798',.75,2.2,0,.4,.1,1.2);for(const x of [-1.5,1.5])for(const z of [-.85,.85])van.cyl(DARK,x,.4,z,.4,.24,1,12,Math.PI/2);vanL.box('#fff3cf',2.38,1,.6,.05,.2,.3).box('#fff3cf',2.38,1,-.6,.05,.2,.3);
 const G=Object.fromEntries(Object.entries({man,bike,gun,drum,cone,van}).map(([k,v])=>[k,v.build()])),GL={bike:bikeL.build(),van:vanL.build()},mesh=(geo,mat)=>{const q=new T.Mesh(geo,mat||plain);q.castShadow=!mat;return q;};
 const board=(t,bg)=>{const g=new T.Group(),k=new Kit();for(const z of [-.9,.9])k.rod('#54465a',[0,0,z],[0,3.3,z],.05);g.add(mesh(k.build()));for(const s of [-1,1]){const q=sign(t,2.6,1.1,{bg,fg:'#fff',edge:'#fff'});q.position.set(s*.06,2.9,0);q.rotation.y=s*Math.PI/2;g.add(q);}return g;};
 const rider=()=>{const b=new T.Group();b.add(mesh(G.bike),mesh(GL.bike,glow));lamps(b,1.25,0,-.9);return b;};
 const make=kind=>{const g=new T.Group(),edge=[],side=(q,s,out,x)=>{edge.push({q,s,out});q.position.x=x;g.add(q);return q;};
  if(kind==='gate'){for(const s of [-1,1]){side(board('كمين 60',NAVY),s,1.1,s*26);side(mesh(G.man),s,-1.3,s*1.5).rotation.y=s>0?0:Math.PI;for(const x of [-9,-4.5,4.5,9])side(mesh(G.drum),s,-.55,x);}for(let x=-12;x<=12;x+=3)if(x){const q=mesh(G.cone);q.position.x=x;g.add(q);}
   const v=new T.Group();v.add(mesh(G.van),mesh(GL.van,glow));lamps(v,2.35,0,.75);side(v,1,2.2,-5);}
  else{for(const s of [-1,1])side(board('رادار 80','#a33445'),s,1.1,s*34);side(mesh(G.gun),1,.9,2.4);g.userData.bike=side(rider(),1,.9,0);}
  g.userData.edge=edge;g.visible=false;scene.add(g);return g;};
 const pools={gate:[],radar:[]};let used=[];const cop=rider();cop.visible=false;scene.add(cop);
 return {
  place(sites){for(const p of Object.values(pools))p.forEach(g=>g.visible=false);const n={gate:0,radar:0};used=sites.map(s=>{const i=n[s.kind]++,g=pools[s.kind][i]||=make(s.kind);g.position.set(s.x,.02,s.z);g.rotation.y=s.axis==='x'?0:-Math.PI/2;for(const {q,s:e,out} of g.userData.edge)q.position.z=e*(s.w/2+out);return {g,s};});},
  pose(t,law,b,show){const f=Math.floor(t*5)%2;red.color.set(f?'#ff3a32':'#4a1210');blue.color.set(f?'#122a66':'#4f8cff');for(const {g,s} of used){g.visible=show&&Math.hypot(s.x-b.x,s.z-b.z)<240;if(g.userData.bike)g.userData.bike.visible=s.state==='wait';}
   const c=law.cop;cop.visible=show&&!!c;if(c){cop.position.set(c.x,0,c.z);cop.rotation.y=-c.h;}}};}
