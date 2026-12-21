// The rider on foot with a jerrycan, when the tank is dry. He borrows the head he wears on the bike, so every character works.
import * as T from 'three';
import {Kit} from './mesh.js';
export function makeRunner(scene){
 const mat=new T.MeshLambertMaterial({vertexColors:true}),root=new T.Group(),body=new T.Group(),neck=new T.Group();root.visible=false;root.add(body);body.add(neck);neck.position.set(.07,-.06,0);scene.add(root);
 const mesh=(k,to)=>{const m=new T.Mesh(k.build(),mat);m.castShadow=true;to.add(m);return m;},joint=(to,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);to.add(g);return g;};
 const legs=[-1,1].map(s=>{const hip=joint(body,0,.86,s*.12);return {s,hip,knee:joint(hip,.02,-.4,0)};}),arms=[-1,1].map(s=>{const top=joint(body,0,1.36,s*.29);return {s,top,elbow:joint(top,0,-.29,s*.02)};});
 const can=new T.Group(),c=new Kit();c.box('#c8322f',0,-.22,0,.34,.36,.17).box('#8f1f22',0,-.22,.088,.24,.26,.01).box('#8f1f22',0,-.22,-.088,.24,.26,.01).box('#c8322f',0,-.02,0,.2,.035,.05).box('#c8322f',-.09,-.04,0,.03,.07,.05).box('#c8322f',.09,-.04,0,.03,.07,.05).cyl('#f3c94a',.14,-.01,0,.035,.1,1,8).rod('#f3c94a',[.14,.03,0],[.27,.1,0],.022);mesh(c,can);can.position.set(.02,-.33,0);arms[1].elbow.add(can);
 let parts=[],head=null,home=null,key='',step=0,fp=false;const trunk=[];
 const wear=q=>{const k=JSON.stringify(q);if(k===key)return;key=k;for(const m of parts){m.parent.remove(m);m.geometry.dispose();}parts=[];trunk.length=0;const add=(kit,to)=>{const m=mesh(kit,to);parts.push(m);return m;},b=new Kit(),shoe='#efdcc8',black='#1b181f';
  b.ball(q.c,0,1.12,0,.4,.72,.5).ball(q.c,.01,1.33,0,.36,.3,.58).ball(q.d,0,.87,0,.38,.22,.45).ball(q.d,-.04,1.46,0,.36,.18,.48).ball(q.d,.15,1,0,.13,.18,.3).ring(q.scarf,0,1.5,0,.18,.055,Math.PI/2).ball('#efdcc8',.2,1.2,0,.05,.16,.14);trunk.push(add(b,body));
  for(const l of legs){add(new Kit().rod(q.g,[0,0,0],[.02,-.4,0],.11,.088,true),l.hip);add(new Kit().rod(q.g,[0,0,0],[-.02,-.33,0],.086,.066,true).ball(shoe,.05,-.39,0,.3,.13,.14).box('#7340b8',.04,-.435,0,.28,.035,.125),l.knee);}
  for(const a of arms){add(new Kit().rod(q.c,[0,0,0],[0,-.29,a.s*.02],.095,.08,true),a.top);add(new Kit().rod(q.f,[0,0,0],[.01,-.27,0],.078,.062,true).ball(black,.01,-.32,0,.12,.13,.11),a.elbow);}};
 return {get on(){return root.visible;},
  // Gets off the bike: takes the head over and dresses the same.
  start(rider){wear(rider.look);head=rider.head;home=head.parent;neck.add(head);root.visible=true;},
  stop(){if(!root.visible)return;root.visible=false;home.add(head);},
  first(on){if(on===fp)return;fp=on;for(const q of [head,...trunk])q?.traverse(m=>{for(const k of m.material?[m.material].flat():[]){if(k===mat)continue;k.userData.dw??=k.depthWrite;k.colorWrite=!on;k.depthWrite=on?false:k.userData.dw;}});for(const m of trunk)m.visible=!on;},
  // pour 0..1 while the can is emptied into the tank.
  pose(b,t,dt,{pour=0,wob=0,hold=0,bare=false}={}){can.visible=!bare;const v=Math.abs(b.v),go=Math.min(1,v/9);step+=dt*(v<.3?0:5+v*.85)*Math.sign(b.v||1);root.position.set(b.x,(b.y||0)+Math.abs(Math.sin(step))*.07*go+.02,b.z);root.rotation.y=-b.h;body.rotation.z=-.05-.2*go-(b.sprint?.1:0)+Math.sin(t*30)*wob*.2;body.rotation.x=b.steer*.12*go;
   for(const l of legs){const p=step+(l.s>0?Math.PI:0);l.hip.rotation.z=.12*go+Math.sin(p)*.95*go;l.knee.rotation.z=-(.08+(.15+Math.max(0,Math.cos(p)))*1.15*go);}
   for(const a of arms){const p=step+(a.s>0?0:Math.PI),right=a.s>0,up=right&&pour>0;a.top.rotation.z+=((hold?1.4:up?1.25:Math.sin(p)*(right?.35:.95)*go+(fp?.62:.05))-a.top.rotation.z)*Math.min(1,dt*18);a.elbow.rotation.z=hold?.15:up?.2:right?.12+.2*go:.15+1.35*go;a.top.rotation.x=a.s*(hold?-.55:-.1);}
   can.rotation.z=pour>0?-1.1:-arms[1].top.rotation.z-arms[1].elbow.rotation.z+Math.sin(step*2)*.06*go;}};}
