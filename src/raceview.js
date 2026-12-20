// What a race looks like: gates, cones, turbo pads, the other riders. Rules are in race.js.
import * as T from 'three';
import {Kit,sign} from './mesh.js';
import {astride,figure} from './people.js';
import {headKit} from './heads.js';
import {COURSE} from './race.js';
export function makeRaceView(scene,{plain,glow}){
 const root=new T.Group();root.visible=false;scene.add(root);const mesh=(k,m=plain)=>{const q=new T.Mesh(k.build?k.build():k,m);q.castShadow=m===plain;return q;},wide=6.4,X=COURSE.x;
 const gate=(text,bg)=>{const g=new T.Group(),k=new Kit(),l=new Kit();for(const s of [-1,1])k.cyl('#54465a',s*wide,2.9,0,.14,5.8,1,8).box('#2a2036',s*wide,.4,0,.7,.8,.7);k.box('#2a2036',0,5.2,0,wide*2,1.7,.2);for(let i=0;i<14;i++)for(let j=0;j<2;j++)k.flat(-5.6+i*.8,-4.8+i*.8,-.8+j*.8,j*.8,.09,(i+j)%2?'#f4efe6':'#1d1a21');for(let i=0;i<13;i++)l.ball(i%2?'#ffd27a':'#b68af6',-wide+i*wide/6,6.12,0,.2);g.add(mesh(k),mesh(l,glow));for(const s of [-1,1]){const q=sign(text,10,1.35,{bg,fg:'#fff6e6',edge:'#ffd27a',size:.6,glow:1});q.position.set(0,5.2,s*.13);if(s<0)q.rotation.y=Math.PI;g.add(q);}root.add(g);return g;};
 const start=gate('سباق الكورنيش','#4d2685'),goal=gate('النهاية','#a33445');start.position.set(X,0,COURSE.start);
 const bend=new T.Group();{const k=new Kit();for(let i=0;i<3;i++)k.cyl(i%2?'#f4efe6':'#c43f4a',0,.3+i*.55,0,.62-i*.06,.55,.95,16);bend.add(mesh(k));const q=sign('لف وارجع',3.4,1.1,{bg:'#a33445',fg:'#fff',edge:'#fff'});q.position.set(0,2.6,.1);bend.add(q);root.add(bend);}
 const crowd=Array.from({length:10},(_,i)=>{const f=figure(i%2===0,i);f.g.position.set(X-7.2-(i%2)*.9,.16,COURSE.start+6-i*2.3);f.g.rotation.y=-.2+i%3*.2;root.add(f.g);return f;});
 const coneK=new Kit();for(const z of [-.75,0,.75])coneK.cyl('#e0622c',z,.38,0,.24,.76,.15,10).cyl('#f1eee9',z,.42,0,.18,.16,.8,10).box('#1b181f',z,.03,0,.56,.06,.56);const coneG=coneK.build(),padK=new Kit();for(let i=0;i<3;i++)padK.quad([-1.1,.1,.9-i*.9],[0,.1,.3-i*.9],[0,.1,-.2-i*.9],[-1.1,.1,.4-i*.9],[0,1,0],null,'#ffb04a').quad([0,.1,.3-i*.9],[1.1,.1,.9-i*.9],[1.1,.1,.4-i*.9],[0,.1,-.2-i*.9],[0,1,0],null,'#ffb04a');const padG=padK.build(),padM=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
 let things=[],riders=[];
 const rival=q=>{const k=new Kit(),l=new Kit(),D='#1b181f',S='#a8a0b0',c=q.c,g=new T.Group(),body=new T.Group();for(const x of [-.66,.7])k.ring(D,x,.36,0,.3,.08).ring(S,x,.36,0,.2,.02);k.ball(c,.16,.86,0,.66,.32,.34).ball(c,.5,.92,0,.4,.42,.36,0,0,-.3).ball(D,-.34,.86,0,.66,.14,.28).rod(c,[-.5,.86,0],[-.92,1.04,0],.09,.05).box('#6f6a7c',0,.46,0,.42,.3,.26).rod(S,[.7,.36,0],[.44,1.02,0],.04).rod(D,[.42,1.08,-.32],[.42,1.08,.32],.028).rod(S,[-.1,.34,.17],[-.82,.46,.2],.05);astride(k,{top:c,legs:'#2a2431',hat:c,dy:.02});l.ball('#fff3cf',.72,.92,0,.08,.16,.18).box('#ff4a40',-.95,1.04,0,.05,.07,.18);body.add(mesh(k),mesh(l,glow));g.add(body);
  const tag=sign(q.name,1.7,.46,{bg:'#1d1526',fg:'#fff6e6',edge:c,glow:1});tag.material.fog=false;tag.position.y=2.25;g.add(tag);root.add(g);return {q,g,body,tag};};
 return {
  set(race){for(const t of things)root.remove(t.m);for(const r of riders)root.remove(r.g);things=[];riders=[];root.visible=!!race;if(!race)return;
   const end=race.at(race.len,0);goal.visible=!race.T.back;goal.position.set(X,0,end.z);bend.visible=race.T.back;bend.position.set(X,0,race.turn);
   things=race.items.map(i=>{const m=new T.Mesh(i.kind==='pad'?padG:coneG,i.kind==='pad'?padM:plain);m.position.set(i.x,0,i.z);if(i.h>0)m.rotation.y=Math.PI;root.add(m);return {i,m};});riders=race.racers.filter(q=>q.kind!=='me').map(rival);},
  add(q){riders.push(rival(q));},
  pose(t,race,b,cam){if(!race)return;for(const {i,m} of things)m.visible=!i.got&&Math.abs(i.z-b.z)<300;for(const {q,g,body,tag} of riders){g.position.set(q.x,0,q.z);g.rotation.y=-q.h;body.rotation.x=q.lean||0;body.position.y=q.v>1?Math.sin(t*24+q.id)*.008:0;tag.rotation.y=Math.atan2(cam.x-q.x,cam.z-q.z)+q.h;tag.visible=Math.hypot(q.x-b.x,q.z-b.z)<60;}
   crowd.forEach((f,i)=>{f.wave.rotation.x=-2.5+Math.sin(t*8+i)*.35;f.g.position.y=.16+Math.abs(Math.sin(t*5+i*1.7))*.08;});}};}
