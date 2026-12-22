// DOM himself, on foot: he comes down from the office with every load and hands it to the rider. Rules: none, it is a picture.
import * as T from 'three';
import {Kit,paint,skull} from './mesh.js';
import {STORE} from './map.js';
// Both follow the office in use.
const spot=(dx,dz)=>({get x(){return STORE.x+dx;},get z(){return STORE.z+dz;}}),DOOR=spot(-.9,6.5),HAND=spot(-3.55,5.65),CLOTH='#2a2431',CLOTH2='#383040',LEG='#211d28',BLACK='#1b181f',BONE='#efdcc8',WALK=1.5;
// The real FANDOM parcel: a black zip bag with the white print. The logo is cut from a photo of it.
function pack(){
 const logo=new Image(),W=384,H=512,map=paint(W,H,g=>{const d=()=>{const s=g.createLinearGradient(0,0,W,H);s.addColorStop(0,'#3c3b49');s.addColorStop(.3,'#22212b');s.addColorStop(.62,'#2f2e3a');s.addColorStop(1,'#1a1920');g.fillStyle=s;g.fillRect(0,0,W,H);
   g.strokeStyle='#ffffff16';g.lineWidth=5;for(let i=0;i<9;i++){g.beginPath();g.moveTo(i*53-40,60+i*17%70);g.quadraticCurveTo(i*47+30,170,i*41+10,250+i*37%160);g.stroke();}
   g.fillStyle='#50505f';g.fillRect(0,0,W,9);g.fillStyle='#0e0d12';g.fillRect(0,14,W,4);
   g.fillStyle='#fff';g.strokeStyle='#fff';g.textAlign='center';if(logo.naturalWidth)g.drawImage(logo,22,112,340,109);const t=(x,y,px,s)=>{g.font='700 '+px+'px "Readex Pro",Arial';g.fillText(s,x,y);};
   t(W/2,246,20,'LIVE IN YOUR OWN WORLD');t(132,292,16,'MODEL NAME :');t(306,292,16,'SIZE :');g.lineWidth=3;for(const [x,w] of [[28,208],[248,108]]){g.beginPath();g.roundRect(x,302,w,34,12);g.stroke();}
   g.fillStyle='#f3dcd6';g.fillRect(282,306,40,26);g.fillStyle='#3a3550';t(302,325,16,'XL');g.fillStyle='#fff';t(W/2,424,22,'Google it !');t(W/2,450,17,'LINKTR.EE/THEFANDOMCO');};
  d();logo.onload=()=>{d();map.needsUpdate=true;};});logo.src='pack-logo.png';
 // Two bulging faces sewn at the edge.
 const geo=new T.PlaneGeometry(.44,.58,8,10),p=geo.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)/.22,v=p.getY(i)/.29,full=Math.sqrt(Math.max(0,1-u**4))*Math.sqrt(Math.max(0,1-Math.abs(v)**3));p.setZ(i,full*(v>.5?.045:.075)+Math.sin(i*2.7)*.004*full);}geo.translate(0,-.28,0);geo.computeVertexNormals();
 const g=new T.Group(),mat=new T.MeshLambertMaterial({map});for(const r of [0,Math.PI]){const m=new T.Mesh(geo,mat);m.rotation.y=r;m.castShadow=true;g.add(m);}return g;}
export function makeBoss(scene,head){
 const mat=new T.MeshLambertMaterial({vertexColors:true}),root=new T.Group(),mesh=(k,to)=>{const m=new T.Mesh(k.build(),mat);m.castShadow=true;to.add(m);return m;};root.visible=false;scene.add(root);
 const b=new Kit();b.ball(CLOTH,0,1.12,0,.42,.74,.54).ball(CLOTH,.01,1.32,0,.38,.32,.6).ball(CLOTH2,0,.85,0,.42,.22,.5).ball(CLOTH2,-.03,1.47,0,.38,.17,.5).ball(CLOTH2,.16,1,0,.14,.2,.34).ring('#7340b8',0,1.5,0,.18,.055,Math.PI/2);for(const z of [-1,1])b.rod(BONE,[.19,1.4,z*.07],[.215,1.17,z*.075],.011);mesh(b,root);
 const print=new T.Mesh(new T.PlaneGeometry(.24,.24),new T.MeshLambertMaterial({map:paint(128,128,g=>skull(g,64,62,40,{dark:'#1d1a21',knit:false})),transparent:true,alphaTest:.02}));print.position.set(.232,1.2,0);print.rotation.y=Math.PI/2;root.add(print);
 const hat=head.clone();hat.visible=true;hat.traverse(m=>{if(m.material)m.material=Array.isArray(m.material)?m.material.map(k=>k.clone()):m.material.clone();});// his own paint, so the rider's first-person hiding leaves his head alone
 const top=new T.Group();top.add(hat);top.position.set(0,1.56,0);top.scale.setScalar(1.06);root.add(top);
 const limb=(y,z,make)=>{const g=new T.Group(),k=new Kit();g.position.set(0,y,z);make(k);mesh(k,g);root.add(g);return g;};
 const legs=[-1,1].map(s=>limb(.84,s*.12,k=>k.rod(LEG,[0,0,0],[.02,-.4,0],.11,.09,true).rod(LEG,[.02,-.4,0],[0,-.72,0],.088,.07,true).ball(BONE,.06,-.75,0,.3,.13,.14).box('#7340b8',.05,-.8,0,.28,.04,.13)));
 const arms=[-1,1].map(s=>limb(1.36,s*.29,k=>k.rod(CLOTH,[0,0,0],[0,-.3,s*.03],.095,.08,true).rod(CLOTH,[0,-.3,s*.03],[.02,-.56,0],.08,.065,true).ball(BLACK,.02,-.62,0,.13,.14,.12)));
 // The load: the shop's own black bag, one in each hand, hanging from the zip.
 const bags=arms.map((arm,i)=>{const g=pack();g.position.set(.03,-.64,0);g.rotation.order='ZYX';arm.add(g);return g;});
 let t=99,hands=false,swing=0,mood='ok',given=0;
 return {at:HAND,
  // Starts the walk from the door; full = there is a load to hand over.
  // mood: scold (keeps the load until the box is mended), worry, proud or ok.
  send(full=true,m='ok'){t=0;given=0;hands=full;mood=m;root.visible=true;},
  // The box is mended: he hands the load over.
  forgive(){if(mood!=='scold')return;mood='ok';t=Math.max(t,.25+Math.hypot(HAND.x-DOOR.x,HAND.z-DOOR.z)/WALK);given=t;},get mood(){return mood;},hide(){root.visible=false;t=99;},
  // near = the rider is coming back for the next load: DOM waits outside with it.
  pose(dt,time,b,state){
   if(state==='off'){root.visible=false;return;}root.visible=true;t+=dt;const len=Math.hypot(HAND.x-DOOR.x,HAND.z-DOOR.z),away=state==='ride',go=away||state==='wait'?len:Math.min(len,Math.max(0,t-.25)*WALK),k=go/len,moving=k>0&&k<1,at=state==='wait'?.45:away?0:k;
   root.position.set(DOOR.x+(HAND.x-DOOR.x)*at,.16,DOOR.z+(HAND.z-DOOR.z)*at);swing+=moving?dt*8:0;if(away&&Math.hypot(b.x-root.position.x,b.z-root.position.z)<3){root.visible=false;return;}
   const look=state==='wait'||away||k>=1?Math.atan2(-(b.z-root.position.z),b.x-root.position.x):Math.atan2(-(HAND.z-DOOR.z),HAND.x-DOOR.x);root.rotation.y+=Math.atan2(Math.sin(look-root.rotation.y),Math.cos(look-root.rotation.y))*Math.min(1,dt*7);
   const a=moving?Math.sin(swing):0,give=state==='office'&&hands&&mood!=='scold'?Math.max(0,Math.min(1,(t-Math.max(given,.25+len/WALK))/.7)):0,angry=mood==='scold'&&state==='office'&&k>=1,holds=state==='wait'||state==='office'&&hands&&give<1;legs[0].rotation.z=a*.45;legs[1].rotation.z=-a*.45;root.position.y+=moving?Math.abs(Math.cos(swing))*.03:0;
   top.rotation.y=holds?0:Math.sin(time*.7)*.15;top.rotation.z=holds?-.08:0;if(angry)top.rotation.y=Math.sin(time*5.5)*.2*(Math.sin(time*.9)>-.2?1:.2);else if(!holds&&mood==='worry'&&state==='office'&&t<9)top.rotation.y=Math.sin(time*3.2)*.22;else if(!holds&&mood==='proud'&&state==='office'&&t<9)top.rotation.z=Math.sin(time*6)*.1;
   // Carrying, then one hand up to see him off.
   const wave=!holds&&(away||t<8+len);for(const [i,m] of arms.entries()){const front=state==='wait'?.55:give,want=holds?(moving?(i?a:-a)*.16+.08:.1)+front*1.15:wave&&i?2.75:.06+(moving?(i?a:-a)*.4:0);m.rotation.z+=(want-m.rotation.z)*Math.min(1,dt*9);if(angry&&i){m.rotation.z+=(1.95+Math.sin(time*9)*.16-want)*Math.min(1,dt*9);}
    const clap=!holds&&mood==='proud'&&state==='office'&&t<len/WALK+6;if(clap)m.rotation.z+=(1.35-want)*Math.min(1,dt*9);
    m.rotation.x=angry&&i?Math.sin(time*9)*.12:clap?(i?1:-1)*-(.12+Math.abs(Math.sin(time*8))*.3):holds?(i?-.2:.2):wave&&i?Math.sin(time*8)*.25:0;
    // The print looks to the street while he walks and to the rider while he waits for him.
    const bag=bags[i];bag.visible=holds&&!(angry&&i);bag.rotation.z=-m.rotation.z+(moving?(i?a:-a)*.07:0);bag.rotation.y=state==='wait'?Math.PI/2:0;bag.rotation.x=-m.rotation.x;}}};}
