// DOM himself, on foot: he comes down from the office with every load and hands it to the rider. Rules: none, it is a picture.
import * as T from 'three';
import {Kit,paint,skull} from './mesh.js';
import {STORE} from './map.js';
const DOOR={x:STORE.x-.9,z:-35.5},HAND={x:STORE.x-3.55,z:-36.35},CLOTH='#2a2431',CLOTH2='#383040',LEG='#211d28',BLACK='#1b181f',BONE='#efdcc8',WALK=1.5;
export function makeBoss(scene,head){
 const mat=new T.MeshLambertMaterial({vertexColors:true}),root=new T.Group(),mesh=(k,to)=>{const m=new T.Mesh(k.build(),mat);m.castShadow=true;to.add(m);return m;};root.visible=false;scene.add(root);
 const b=new Kit();b.ball(CLOTH,0,1.12,0,.42,.74,.54).ball(CLOTH,.01,1.32,0,.38,.32,.6).ball(CLOTH2,0,.85,0,.42,.22,.5).ball(CLOTH2,-.03,1.47,0,.38,.17,.5).ball(CLOTH2,.16,1,0,.14,.2,.34).ring('#7340b8',0,1.5,0,.18,.055,Math.PI/2);for(const z of [-1,1])b.rod(BONE,[.19,1.4,z*.07],[.215,1.17,z*.075],.011);mesh(b,root);
 const print=new T.Mesh(new T.PlaneGeometry(.24,.24),new T.MeshLambertMaterial({map:paint(128,128,g=>skull(g,64,62,40,{dark:'#1d1a21',knit:false})),transparent:true,alphaTest:.02}));print.position.set(.232,1.2,0);print.rotation.y=Math.PI/2;root.add(print);
 const hat=head.clone();hat.visible=true;const top=new T.Group();top.add(hat);top.position.set(0,1.56,0);top.scale.setScalar(1.06);root.add(top);
 const limb=(y,z,make)=>{const g=new T.Group(),k=new Kit();g.position.set(0,y,z);make(k);mesh(k,g);root.add(g);return g;};
 const legs=[-1,1].map(s=>limb(.84,s*.12,k=>k.rod(LEG,[0,0,0],[.02,-.4,0],.11,.09,true).rod(LEG,[.02,-.4,0],[0,-.72,0],.088,.07,true).ball(BONE,.06,-.75,0,.3,.13,.14).box('#7340b8',.05,-.8,0,.28,.04,.13)));
 const arms=[-1,1].map(s=>limb(1.36,s*.29,k=>k.rod(CLOTH,[0,0,0],[0,-.3,s*.03],.095,.08,true).rod(CLOTH,[0,-.3,s*.03],[.02,-.56,0],.08,.065,true).ball(BLACK,.02,-.62,0,.13,.14,.12)));
 // The load: cartons with the tape of the shop.
 const load=new T.Group(),c=new Kit();c.box('#b98a5a',0,.13,0,.36,.26,.46).box('#efdcc8',0,.262,0,.37,.012,.08).box('#8d5bd0',.182,.13,0,.01,.1,.16).box('#a87a4c',-.01,.36,.02,.3,.2,.36,0,.12).box('#efdcc8',-.01,.462,.02,.31,.012,.07,0,.12);mesh(c,load);load.position.set(.42,.98,0);root.add(load);
 let t=99,hands=false,swing=0;
 return {at:HAND,
  // Starts the walk from the door; full = there is a load to hand over.
  send(full=true){t=0;hands=full;root.visible=true;},hide(){root.visible=false;t=99;},
  // near = the rider is coming back for the next load: DOM waits outside with it.
  pose(dt,time,b,state){
   if(state==='off'){root.visible=false;return;}root.visible=true;t+=dt;const len=Math.hypot(HAND.x-DOOR.x,HAND.z-DOOR.z),away=state==='ride',go=away||state==='wait'?len:Math.min(len,Math.max(0,t-.25)*WALK),k=go/len,moving=k>0&&k<1,at=state==='wait'?.45:k;
   root.position.set(DOOR.x+(HAND.x-DOOR.x)*at,.16,DOOR.z+(HAND.z-DOOR.z)*at);swing+=moving?dt*8:0;
   const look=state==='wait'||away||k>=1?Math.atan2(-(b.z-root.position.z),b.x-root.position.x):Math.atan2(-(HAND.z-DOOR.z),HAND.x-DOOR.x);root.rotation.y+=Math.atan2(Math.sin(look-root.rotation.y),Math.cos(look-root.rotation.y))*Math.min(1,dt*7);
   const a=moving?Math.sin(swing):0,give=state==='office'&&hands?Math.max(0,Math.min(1,(t-.25-len/WALK)/.7)):0,holds=state==='wait'||state==='office'&&hands&&give<1;legs[0].rotation.z=a*.45;legs[1].rotation.z=-a*.45;root.position.y+=moving?Math.abs(Math.cos(swing))*.03:0;
   load.visible=holds;load.position.set(.42+give*.28,.98+Math.sin(give*Math.PI)*.22,0);top.rotation.y=holds?0:Math.sin(time*.7)*.15;top.rotation.z=holds?-.08:0;
   // Carrying, then one hand up to see him off.
   const wave=!holds&&(away||t<8+len);for(const [i,m] of arms.entries()){const want=holds?1.15+give*.2:wave&&i?2.75:.06+(moving?(i?a:-a)*.4:0);m.rotation.z+=(want-m.rotation.z)*Math.min(1,dt*9);m.rotation.x=holds?(i?.12:-.12):wave&&i?Math.sin(time*8)*.25:0;}}};}
