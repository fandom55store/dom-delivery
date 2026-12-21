// DOM on his delivery bike. Model faces +x, origin on the ground between the wheels.
import * as T from 'three';
import {Kit,paint,skull} from './mesh.js';
import {headKit} from './heads.js';
const matte=(o={})=>new T.MeshLambertMaterial({vertexColors:true,...o}),shiny=()=>new T.MeshPhongMaterial({vertexColors:true,shininess:70,specular:0x8a7a9a});
const PAINT='#7340b8',PAINT2='#4d2685',STEEL='#b9b4c6',BLACK='#1b181f',CLOTH='#2a2431',CLOTH2='#383040',FORE='#302a39',LEG='#211d28',LEG2='#342e40',BONE='#efdcc8';
export function makeRider(){
 const painted=[],dyed=[],F=new T.Color(FORE),G=new T.Color(LEG),H=new T.Color(LEG2),A=new T.Color(PAINT),B=new T.Color(PAINT2),C=new T.Color(CLOTH),D=new T.Color(CLOTH2);
 const root=new T.Group(),body=new T.Group(),front=new T.Group(),head=new T.Group(),dom=new T.Group();root.add(body);body.add(dom);
 const add=(kit,mat,to)=>{const m=new T.Mesh(kit.build(),mat),c=m.geometry.attributes.color;for(let i=0;i<c.count;i++)for(const [q,k,list] of [[A,'c',painted],[B,'d',painted],[C,'c',dyed],[D,'d',dyed],[F,'f',dyed],[G,'g',dyed],[H,'h',dyed]])if(Math.abs(c.getX(i)-q.r)+Math.abs(c.getY(i)-q.g)+Math.abs(c.getZ(i)-q.b)<.002)list.push([c,i,k]);m.castShadow=true;to.add(m);return m;};
 const wheel=()=>{const k=new Kit();k.ring(BLACK,0,0,0,.3,.075);k.ring(STEEL,0,0,0,.225,.018);k.cyl(STEEL,0,0,0,.055,.16,1,10,Math.PI/2);for(let i=0;i<8;i++){const a=i*Math.PI/4;k.rod('#8d889c',[0,0,0],[Math.cos(a)*.22,Math.sin(a)*.22,0],.008);}return k;};
 const rear=add(wheel(),matte(),body);rear.position.set(-.62,.375,0);
 // Frame, engine, tank, seat, exhaust, rack.
 const s=new Kit();s.ball(PAINT,.17,.88,0,.62,.3,.34,0,0,.1);s.ball(PAINT2,.12,.83,0,.5,.22,.36);s.box(BONE,.2,.9,.158,.3,.035,.02,0,0,.1);s.box(BONE,.2,.9,-.158,.3,.035,.02,0,0,.1);
 s.box(PAINT,-.6,.74,0,.46,.1,.2,0,0,-.12);s.cyl(STEEL,.14,1.04,0,.05,.03);
 s.cyl(STEEL,-.35,.36,.17,.05,.95,1.25,12,0,0,Math.PI/2-.06);s.rod(STEEL,[.18,.42,.1],[.06,.33,.17],.028);
 s.box('#6f6a7c',.02,.44,0,.3,.24,.24);for(let i=0;i<5;i++)s.box('#a8a3b5',.1,.52+i*.042,0,.2,.016,.26,0,0,.14);s.cyl('#8d889c',-.02,.4,0,.12,.28,1,12,Math.PI/2);add(s,shiny(),body);
 const f=new Kit();f.box(BLACK,-.36,.9,0,.66,.11,.27);f.ball(BLACK,-.66,.91,0,.2,.12,.27);for(const z of [-.07,.07]){f.rod(BLACK,[.42,.86,0],[-.05,.3,z],.025);f.rod(BLACK,[-.05,.3,z],[-.62,.375,z*1.5],.022);f.rod(STEEL,[-.3,.82,z*1.5],[-.6,.42,z*1.6],.026);}
 f.box(BLACK,-.75,.99,0,.56,.035,.36);f.rod(BLACK,[-.9,.97,.14],[-.6,.5,.12],.014);f.rod(BLACK,[-.9,.97,-.14],[-.6,.5,-.12],.014);f.box(BLACK,-.98,.72,0,.03,.16,.2);f.rod(STEEL,[.02,.34,-.3],[.02,.34,.3],.018);add(f,matte(),body);
 const tail=new T.Mesh(new T.BoxGeometry(.05,.07,.18),new T.MeshBasicMaterial({color:0xff3b3b}));tail.position.set(-.9,.84,0);body.add(tail);
 // Steering assembly.
 front.position.set(.45,.88,0);body.add(front);const fw=add(wheel(),matte(),front);fw.position.set(.23,-.505,0);
 const k=new Kit();for(const z of [-.095,.095])k.rod(STEEL,[0,.06,z],[.23,-.5,z],.026);k.box(PAINT,.2,-.16,0,.4,.025,.15,0,0,-.06);k.rod(BLACK,[-.06,.2,-.36],[-.02,.17,0],.017);k.rod(BLACK,[-.02,.17,0],[-.06,.2,.36],.017);
 for(const z of [-1,1]){k.rod('#38323f',[-.06,.2,z*.24],[-.06,.2,z*.4],.026);k.rod(BLACK,[-.04,.2,z*.24],[.02,.4,z*.36],.009);k.ball('#8f8aa0',.02,.43,z*.37,.04,.1,.16);}k.ball(BLACK,.09,.1,0,.2,.22,.22);add(k,shiny(),front);
 const lamp=new T.Mesh(new T.CircleGeometry(.088,16),new T.MeshBasicMaterial({color:0xfff0c8}));lamp.position.set(.192,.1,0);lamp.rotation.y=Math.PI/2;front.add(lamp);
 const beam=new T.Mesh(new T.PlaneGeometry(9,5),new T.MeshBasicMaterial({map:paint(128,64,(g,w,h)=>{const r=g.createRadialGradient(10,32,2,46,32,64);r.addColorStop(0,'#ffe9b8');r.addColorStop(.4,'#8f6f48');r.addColorStop(1,'#000');g.fillStyle='#000';g.fillRect(0,0,w,h);g.beginPath();g.moveTo(0,28);g.lineTo(w,0);g.lineTo(w,h);g.lineTo(0,36);g.clip();g.filter='blur(3px)';g.fillStyle=r;g.fillRect(0,0,w,h);}),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.75,fog:false}));
 beam.rotation.x=-Math.PI/2;beam.position.set(5.1,.07,0);root.add(beam);
 // What makes the other bikes different: extra parts on the frame (a) and on the steering (b).
 const kinds=[null,
  [k=>{k.ball(PAINT,-.42,.62,0,.95,.5,.42).ball(PAINT2,-.36,.5,0,.8,.34,.45).box(PAINT2,.14,.33,0,.5,.07,.4).box(BLACK,.14,.375,0,.46,.02,.34);},k=>{k.ball(PAINT,-.09,-.2,0,.16,.86,.5,0,0,.28).ball(PAINT,.12,.1,0,.3,.3,.34).box(BONE,-.015,-.2,0,.02,.4,.05,0,0,.28).ball(PAINT2,.2,-.2,0,.5,.12,.2);}],
  [k=>{for(const z of [-1,1]){k.box('#5b4632',-.6,.62,z*.35,.52,.4,.2).box(BLACK,-.6,.83,z*.35,.54,.05,.22).box('#c8c4cf',-.6,.66,z*.455,.08,.12,.02).rod(STEEL,[-.1,.3,z*.2],[.36,.42,z*.22],.022).rod(STEEL,[.36,.42,z*.22],[.3,.74,z*.17],.022);}k.box(PAINT2,-.6,.45,0,.6,.05,.5);},k=>{k.box(BLACK,.24,.22,0,.34,.03,.42);for(const z of [-.2,0,.2])k.rod(BLACK,[.08,.3,z],[.4,.3,z],.012);k.box('#5b4632',.24,.33,0,.28,.18,.34).rod('#c9a95a',[.1,.34,-.18],[.38,.34,.18],.014);}],
  [k=>{k.ball(PAINT,.02,.52,0,.72,.34,.36).rod(PAINT,[-.5,.86,0],[-1.12,.9,0],.1,.04).box(PAINT2,-.3,.66,.16,.6,.12,.03,0,0,.12).box(PAINT2,-.3,.66,-.16,.6,.12,.03,0,0,.12);for(const z of [-.2,.2])k.cyl(STEEL,-.62,.56,z,.05,.62,1.2,12,0,0,Math.PI/2-.3);},k=>{k.ball(PAINT,.12,.1,0,.52,.5,.42,0,0,-.35).ball(PAINT2,.26,-.02,0,.3,.2,.3).box('#26303f',.08,.34,0,.03,.3,.26,0,0,.7).box(BONE,.2,.16,.2,.2,.04,.02,0,0,-.35).box(BONE,.2,.16,-.2,.2,.04,.02,0,0,-.35);}],
  [k=>{k.ball(PAINT,.16,.92,0,.76,.4,.5,0,0,.08).box('#4c4856',.02,.46,0,.46,.36,.34).ball(PAINT2,-.62,.76,0,.6,.26,.34);for(const z of [-1,1]){for(let i=0;i<4;i++)k.box(STEEL,.12,.42+i*.06,z*.18,.22,.02,.05);k.cyl(STEEL,-.4,.34,z*.22,.065,1.05,1.2,14,0,0,Math.PI/2-.03).rod(STEEL,[.2,.44,z*.12],[.05,.32,z*.22],.04);k.box('#f3b13c',.2,.96,z*.245,.3,.05,.02,0,0,.08);}},k=>{for(const z of [-1,1])k.ball(BLACK,.1,.1,z*.12,.2,.2,.2).rod(STEEL,[0,.06,z*.13],[.23,-.5,z*.13],.04);k.box(PAINT,.21,-.13,0,.5,.05,.22,0,0,-.06).box(PAINT2,.1,.27,0,.05,.16,.34,0,0,.5);}]].map(v=>v&&v.map((make,i)=>{const k=new Kit();make(k);const m=add(k,shiny(),i?front:body);m.visible=false;return m;}));
 // Insulated delivery box: rounded hard shell, overlapping lid, latches, hinge, reflective tape and printed panels.
 const slab=(w,h,d,r,bev)=>{const s=new T.Shape(),x=w/2-bev,z=d/2-bev;s.moveTo(-x+r,-z);s.lineTo(x-r,-z);s.quadraticCurveTo(x,-z,x,-z+r);s.lineTo(x,z-r);s.quadraticCurveTo(x,z,x-r,z);s.lineTo(-x+r,z);s.quadraticCurveTo(-x,z,-x,z-r);s.lineTo(-x,-z+r);s.quadraticCurveTo(-x,-z,-x+r,-z);const g=new T.ExtrudeGeometry(s,{depth:h-bev*2,bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:3,curveSegments:5});g.rotateX(-Math.PI/2);g.translate(0,bev,0);return g;};
 const crate=new T.Group();crate.position.set(-.78,1.01,0);body.add(crate);
 const shell=new Kit();shell.at(slab(.54,.45,.58,.05,.014),'#2a2730',0,0,0).at(slab(.585,.115,.625,.06,.022),'#343039',0,.442,0).box('#0f0d12',0,.44,0,.552,.014,.592);
 for(const z of [-1,1])for(const x of [-1,1])shell.rod('#17151b',[x*.262,.03,z*.282],[x*.262,.4,z*.282],.021);// corner guards
 for(const z of [-.17,.17])shell.box('#c8c4cf',-.296,.425,z,.014,.1,.055).box('#77727f',-.306,.405,z,.014,.04,.04).box('#17151b',.29,.44,z,.02,.05,.1);// latches, hinge
 shell.rod('#17151b',[-.09,.565,0],[-.07,.6,0],.012).rod('#17151b',[.09,.565,0],[.07,.6,0],.012).rod('#17151b',[-.075,.6,0],[.075,.6,0],.014);// lid handle
 for(const x of [-.14,.14])shell.box('#0f0d12',x,.561,0,.035,.008,.6).box('#0f0d12',x,.28,.2945,.035,.56,.008).box('#0f0d12',x,.28,-.2945,.035,.56,.008).box('#c8c4cf',x,.36,.3,.05,.045,.01).box('#c8c4cf',x,.36,-.3,.05,.045,.01);// straps to the rack
 add(shell,new T.MeshPhongMaterial({vertexColors:true,shininess:26,specular:0x4a4452}),crate);
 // Printed panels: matte plastic grain, worn ink, a strip of red and white reflective tape.
 const print=(w,h,draw)=>{const m=paint(w,h,g=>{g.fillStyle='#2a2730';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){g.fillStyle=i%2?'rgba(255,255,255,.028)':'rgba(0,0,0,.07)';g.fillRect(Math.random()*w,Math.random()*h,2,2);}draw(g);const t=h*.885;for(let i=0;i<10;i++){g.fillStyle=i%2?'#e9e4e6':'#b92b35';g.beginPath();g.moveTo(i*w/10,t);g.lineTo((i+1)*w/10,t);g.lineTo((i+.72)*w/10,h*.975);g.lineTo((i-.28)*w/10,h*.975);g.fill();}g.lineCap='round';for(let i=0;i<46;i++){const x=Math.random()*w,y=Math.random()*h,l=8+Math.random()*34;g.strokeStyle=i%3?'rgba(42,39,48,.5)':'rgba(255,255,255,.1)';g.lineWidth=1+Math.random()*1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y+(Math.random()-.5)*12);g.stroke();}});return new T.MeshPhongMaterial({map:m,shininess:22,specular:0x3a3542,emissive:0xffffff,emissiveMap:m,emissiveIntensity:.07});};
 const backArt=print(512,384,g=>{skull(g,256,142,104,{dark:'#1d1a21',knit:false});g.fillStyle=BONE;g.textAlign='center';g.font='900 66px "Readex Pro",Arial';g.fillText('FANDOM',256,282);g.fillStyle='#b68af6';g.font='700 34px "Readex Pro",Tahoma';g.fillText('دليفري طنطا',256,324);}),sideArt=print(256,384,g=>{skull(g,128,130,56,{dark:'#1d1a21',knit:false});g.fillStyle=BONE;g.textAlign='center';g.font='900 44px "Readex Pro",Arial';g.fillText('FANDOM',128,236);g.fillStyle='#b68af6';g.font='700 24px "Readex Pro",Tahoma';g.fillText('دليفري طنطا',128,276);});
 const panel=(mat,w,x,z,ry)=>{const m=new T.Mesh(new T.PlaneGeometry(w,.36),mat);m.position.set(x,.215,z);m.rotation.y=ry;crate.add(m);};panel(backArt,.49,-.2715,0,-Math.PI/2);panel(sideArt,.24,0,.2915,0);panel(sideArt,.24,0,-.2915,Math.PI);
 // DOM himself: oversized knitted head, black hoodie, gloves.
 const b=new Kit(),u=new Kit(),v=new Kit();v.ball(CLOTH,-.2,1.2,0,.44,.72,.5,0,0,-.16);v.ball(CLOTH,-.13,1.42,0,.4,.3,.58);v.ball(CLOTH2,-.27,.96,0,.44,.24,.44);v.ball(CLOTH2,-.28,1.5,0,.26,.24,.46,0,0,.3);
 for(const z of [-1,1]){v.rod(CLOTH,[-.12,1.42,z*.24],[.1,1.16,z*.39],.098,.08,true);u.rod(FORE,[.1,1.16,z*.39],[.34,1.09,z*.35],.08,.062,true);u.ball(BLACK,.38,1.09,z*.33,.13,.12,.12);
  b.rod(LEG,[-.26,.94,z*.12],[.12,.8,z*.23],.112,.09,true);b.rod(LEG,[.12,.8,z*.23],[-.02,.42,z*.25],.088,.066,true);b.ball(BONE,.05,.375,z*.26,.3,.12,.13);b.box(PAINT,.04,.335,z*.26,.28,.03,.125);}
 // Hood rolled at the neck, folds at the elbows, ribbed cuffs and hem, front pocket, cords with metal tips.
 v.ball(CLOTH2,-.1,1.53,0,.36,.15,.5,0,0,-.12);for(const z of [-1,1]){v.ball(CLOTH2,-.2,1.5,z*.2,.28,.2,.18,0,0,.2);v.ball(CLOTH2,.09,1.15,z*.4,.19,.17,.17);v.ball(CLOTH2,0,1.28,z*.325,.16,.11,.2,0,0,.7);for(let i=0;i<3;i++)u.ball('#17141b',.27+i*.022,1.1-i*.006,z*(.357-i*.004),.03,.155,.155);v.box('#17141b',-.045,1.09,z*.13,.05,.15,.016,0,0,-.3);
  v.rod(BONE,[.015,1.44,z*.07],[.035,1.2,z*.075],.011).rod('#c8c4cf',[.035,1.2,z*.075],[.036,1.155,z*.076],.014);
  // Trousers: cargo pocket, knee, seam, cuff. Trainers: sole, toe cap, laces, heel tab.
  b.box(LEG2,-.08,.86,z*.285,.2,.13,.035,0,z*-.28,-.35).box('#17141b',-.08,.9,z*.302,.2,.025,.03,0,z*-.28,-.35).ball(LEG2,.11,.8,z*.235,.19,.19,.19).ball('#17141b',-.02,.45,z*.25,.16,.07,.16);
  b.ball('#fff4e4',.145,.365,z*.26,.12,.1,.13).box('#8c5bd0',-.08,.4,z*.26,.03,.09,.07);for(let i=0;i<3;i++)b.box('#4d2685',.045+i*.032,.428-i*.011,z*.26,.012,.012,.085);b.box('#17141b',.04,.315,z*.26,.3,.014,.13);
  // Glove: knuckles and thumb on the grip.
  for(let i=0;i<4;i++)u.ball('#2f2a36',.425,1.105,z*(.29+i*.028),.045,.05,.027);u.ball(BLACK,.35,1.06,z*.28,.1,.06,.05);}
 v.ball(CLOTH2,.005,1.1,0,.1,.2,.32,0,0,-.2).box('#17141b',-.28,.9,0,.4,.05,.4,0,0,-.1);
 v.box('#d9d4dc',-.07,1.37,.335,.1,.03,.012,0,.5,-.6).box('#d9d4dc',-.07,1.37,-.335,.1,.03,.012,0,-.5,-.6);add(b,matte(),dom);
 // Arms turn with the bars in first person, so they hang on the steering axis. The trunk is a part of its own: nobody sees it from inside.
 const arms=new T.Group();arms.position.x=.45;dom.add(arms);add(u,matte(),arms).position.x=-.45;const trunk=add(v,matte(),dom);
 // A phone on the bars: the way, the distance and the speed.
 const phone=new T.Group(),screen=paint(224,160,g=>{g.fillStyle='#17111f';g.fillRect(0,0,224,160);}),case_=new Kit();case_.box('#17141b',0,0,0,.018,.135,.185).rod('#38323f',[.01,-.06,0],[.03,-.13,0],.012);add(case_,matte(),phone);{const m=new T.Mesh(new T.PlaneGeometry(.17,.12),new T.MeshBasicMaterial({map:screen,fog:false}));m.position.x=-.011;m.rotation.y=-Math.PI/2;phone.add(m);}phone.position.set(-.035,.315,0);phone.rotation.z=-.5;phone.visible=false;front.add(phone);
 // Printed skull on the chest and a short scarf that flies with the speed.
 const chest=new T.Mesh(new T.PlaneGeometry(.25,.25),new T.MeshLambertMaterial({map:paint(128,128,g=>skull(g,64,62,40,{dark:'#1d1a21',knit:false})),transparent:true,alphaTest:.02,polygonOffset:true,polygonOffsetFactor:-2}));chest.material.map.needsUpdate=true;chest.position.set(.088,1.3,0);chest.rotation.set(0,Math.PI/2,0);chest.rotation.order='ZYX';chest.rotation.z=.2;dom.add(chest);
 const scarfM=new T.MeshLambertMaterial({color:'#7340b8',side:T.DoubleSide}),scarfM2=new T.MeshLambertMaterial({color:'#4d2685',side:T.DoubleSide}),wrap=new T.Mesh(new T.TorusGeometry(.19,.06,8,22).rotateX(Math.PI/2),scarfM);wrap.position.set(-.1,1.545,0);wrap.scale.set(1.05,1,1.2);wrap.castShadow=true;dom.add(wrap);
 const tails=[];let hang=new T.Group();hang.position.set(-.26,1.56,.13);dom.add(hang);for(let i=0;i<4;i++){const g=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(.12,.11).translate(-.06,0,0),i%2?scarfM2:scarfM);m.rotation.x=Math.PI/2-.35;m.castShadow=true;g.add(m);if(i)g.position.x=-.115;(i?tails[i-1]:hang).add(g);tails.push(g);}
 head.position.set(-.07,1.6,0);dom.add(head);const skullHead=new T.Group(),mask=new T.Group(),maskM=new T.MeshPhongMaterial({vertexColors:true,shininess:45,specular:0x554f60}),maskL=new T.MeshBasicMaterial({vertexColors:true});head.add(skullHead,mask);let worn='';
 const face=paint(1024,512,(g,w,h)=>{g.fillStyle='#241e2a';g.fillRect(0,0,w,h);g.strokeStyle='#352c3d';g.lineWidth=4;for(let y=0;y<h;y+=15)for(let x=(y/15%2)*8;x<w;x+=16){g.beginPath();g.moveTo(x,y);g.lineTo(x+7,y+11);g.lineTo(x+14,y);g.stroke();}skull(g,512,322,150);});
 const ballGeo=new T.SphereGeometry(.3,30,22);const skin=new T.Mesh(ballGeo,new T.MeshLambertMaterial({map:face}));skin.scale.set(.96,1.06,.98);skin.position.y=.2;skin.castShadow=true;skullHead.add(skin);
 // Beanie: a ribbed dome with a folded cuff.
 const rib=(pts,n,amp)=>{const g=new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),n*4);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),a=Math.atan2(z,x),q=1+amp*Math.cos(a*n);p.setX(i,x*q);p.setZ(i,z*q);}g.computeVertexNormals();return g;};
 const wool=new T.MeshLambertMaterial({color:'#2b2532',side:T.DoubleSide});for(const g of [rib([[.318,.2],[.325,.3],[.3,.41],[.23,.51],[.12,.565],[.001,.585]],22,.022),rib([[.318,.2],[.348,.215],[.356,.265],[.348,.315],[.32,.325]],30,.02)]){const m=new T.Mesh(g,wool);m.castShadow=true;m.position.y=.09;m.scale.y=.92;skullHead.add(m);}
 // Woven label on the cuff.
 const tag=new T.Mesh(new T.PlaneGeometry(.17,.062),new T.MeshLambertMaterial({map:paint(256,92,(g,w,h)=>{g.fillStyle='#efdcc8';g.fillRect(0,0,w,h);g.strokeStyle='#7340b8';g.lineWidth=6;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#1d1a21';g.textAlign='center';g.textBaseline='middle';g.font='900 50px Arial';g.fillText('FANDOM',w/2,h/2+3);})}));tag.position.set(-.1,.333,.356);tag.rotation.y=-.28;skullHead.add(tag);const tag2=tag.clone();tag2.position.z=-.356;tag2.rotation.y=Math.PI+.28;skullHead.add(tag2);
 head.scale.setScalar(1.06);
 const flame=new T.Mesh(new T.ConeGeometry(.09,.7,10).rotateZ(Math.PI/2),new T.MeshBasicMaterial({color:0xffb04a,transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}));flame.position.set(-1.15,.42,.17);body.add(flame);
 let spin=0,pitch=0,fp=false,look={c:CLOTH,d:CLOTH2,f:FORE,g:LEG,h:LEG2,scarf:'#7340b8'};const inner=[head,trunk,wrap,hang];
 return {root,beam,skull:skullHead,head,get look(){return look;},
  // Nobody on the bike: it stands by the road.
  leave(off){dom.visible=!off;},
  // First person: what the rider cannot see of himself goes away but still throws its shadow.
  first(on){if(on===fp)return;fp=on;phone.visible=on;chest.visible=!on;for(const q of inner)q.traverse(m=>{for(const k of m.material?[m.material].flat():[]){k.userData.dw??=k.depthWrite;k.colorWrite=!on;k.depthWrite=on?false:k.userData.dw;}});},
  eye(v){body.updateWorldMatrix(true,false);return body.localToWorld(v);},screen,
  // who: a character from heroes.js. DOM keeps his skull and black beanie; the rest wear their own masks.
  hero(who){const key=JSON.stringify([who.head,who.c,who.d,who.hat]);if(key===worn)return;worn=key;const own=who.head==='dom';skullHead.visible=own;for(const m of [...mask.children]){m.geometry.dispose();mask.remove(m);}if(!own){const [a,b]=headKit(who),m=new T.Mesh(a,maskM);m.castShadow=true;mask.add(m);if(b)mask.add(new T.Mesh(b,maskL));}scarfM.color.set(own?'#7340b8':who.d);scarfM2.color.copy(scarfM.color).multiplyScalar(.6);},
  // Which bike, and how many orders its box holds; broken = the lid hangs off.
  bike(i,hold=3,broken=false){kinds.forEach((v,n)=>v?.forEach(m=>m.visible=n===i));rear.scale.z=fw.scale.z=i===4?1.5:i===1?1.2:1;const s=1+(hold-3)*.085;crate.scale.set(Math.min(1.12,s),s,s);crate.rotation.set(broken?.2:0,broken?.25:0,broken?-.16:0);},
  // hood: one of DOM's own hoodies; top and legs: delivered pieces from dress.js, or null.
  dress(hood,top,legs){const t=top||hood,on={c:t.c,d:t.d,f:top?.short?'#1f1b24':t.c,g:legs?.c||LEG,h:legs?.d||LEG2};look={...on,scarf:'#'+scarfM.color.getHexString()};for(const k in on)on[k]=new T.Color(on[k]);for(const [a,i,k] of dyed){const q=on[k];a.setXYZ(i,q.r,q.g,q.b);a.needsUpdate=true;}
   const m=chest.material.map,g=m.image.getContext('2d');g.clearRect(0,0,128,128);const text=top?.print;if(!text)skull(g,64,62,40,{bone:top?.ink||BONE,dark:top?top.c:'#1d1a21',knit:false});
   else{const w=text.split(/\s+/).slice(0,3);g.fillStyle=top.ink;g.textAlign='center';g.textBaseline='middle';w.forEach((s,i)=>{let z=34;do g.font=`900 ${z}px "Readex Pro",Arial`;while(g.measureText(s).width>120&&--z>9);g.fillText(s,64,64+(i-(w.length-1)/2)*34);});}m.needsUpdate=true;},
  paint(p){const c=new T.Color(p.c),d=new T.Color(p.d);for(const [a,i,k] of painted){const q=k==='c'?c:d;a.setXYZ(i,q.r,q.g,q.b);a.needsUpdate=true;}},
  // Pose from the physics state; wob is a short shake after a crash, t is seconds.
  // fall 0..1: how far over the bike lies; side: which way it went.
  pose(b,t,dt,wob=0,fall=0,side=1){root.position.set(b.x,b.y||0,b.z);root.rotation.y=-b.h;pitch+=((b.boosting?.2:0)-pitch)*Math.min(1,dt*6);body.rotation.z=pitch;body.position.y=pitch*.62;flame.visible=b.boosting;flame.scale.set(.7+Math.sin(t*60)*.3,1,1);body.rotation.x=b.lean+Math.sin(t*38)*wob*.16;spin-=b.v*dt/.375;rear.rotation.z=fw.rotation.z=spin;front.rotation.y=-b.steer*.42*(1-Math.min(.7,Math.abs(b.v)/30))+fall*side*.5;arms.rotation.y=fp?front.rotation.y:0;body.rotation.x+=side*1.28*fall;body.position.y+=.13*fall;
   const idle=Math.abs(b.v)<1?Math.sin(t*2)*.012:Math.sin(t*23)*.004;dom.position.y=idle;dom.position.x=-.12*fall;dom.position.z=side*.1*fall;dom.rotation.y=side*.35*fall;const wind=Math.min(1,Math.abs(b.v)/14);hang.rotation.z=(1-wind)*1.25;tails.forEach((g,i)=>{g.rotation.z=Math.sin(t*(4+wind*15)-i*1.1)*(.05+wind*.2);g.rotation.y=Math.sin(t*(3+wind*9)-i*.8)*.12*wind-b.steer*.1;});dom.rotation.z=-Math.min(.1,Math.max(0,b.v)*.004);head.rotation.y=-b.steer*.35+(Math.abs(b.v)<1&&!b.steer?Math.sin(t*.5)*.22:0);head.rotation.x=-b.lean*.55;head.rotation.z=.04+Math.sin(t*31)*wob*.2;
   // Tricks (b.trick, blended in by b.tk): a wheelie, standing on the pegs with arms up, or dancing in the saddle.
   arms.rotation.x=arms.rotation.z=0;dom.rotation.x=0;const k=b.tk||0;if(k>.01){const tr=b.trick,s=Math.sin(t*8);if(tr==='wheelie'){body.rotation.z+=.5*k;body.position.y+=.32*k;}else if(tr==='stand'){dom.position.y+=.3*k;arms.rotation.z=1.7*k;}else if(tr==='dance'){dom.rotation.x=s*.22*k;dom.position.y+=Math.abs(s)*.1*k;arms.rotation.z=(1.5+Math.sin(t*16)*.5)*k;arms.rotation.x=Math.sin(t*4)*.5*k;head.rotation.z+=s*.25*k;}}}};
}
