// FANDOM stickers on the way: rows of five on the rider's side of the street, laid out along the route of the load.
import * as T from 'three';
import {paint,skull} from './mesh.js';
import {layout,MAX} from './progress.js';
export function makeDrops(scene){
 const art=paint(256,256,g=>{g.fillStyle='#f6e8d6';g.beginPath();g.arc(128,128,126,0,7);g.fill();g.fillStyle='#7340b8';g.beginPath();g.arc(128,128,112,0,7);g.fill();skull(g,128,120,62,{dark:'#1d1a21'});g.fillStyle='#f6e8d6';g.textAlign='center';g.font='900 30px Arial';g.fillText('FANDOM',128,220);});
 const face=new T.MeshBasicMaterial({map:art}),geo=new T.CylinderGeometry(.42,.42,.07,24).rotateX(Math.PI/2).rotateY(Math.PI/2),side=new T.MeshBasicMaterial({color:'#f6e8d6'}),m=new T.InstancedMesh(geo,[side,face,face],MAX),o=new T.Object3D();m.count=0;m.frustumCulled=false;scene.add(m);let list=[];
 return {get left(){return list.filter(d=>!d.got).length;},set(stops){list=layout(stops);},clear(){list=[];},
  // Collects what the bike touches; returns [{x,z,n,full}] where n is the count in the row.
  step(b){const hit=[];for(const d of list)if(!d.got&&Math.abs(d.x-b.x)<1.35&&Math.abs(d.z-b.z)<1.35){d.got=true;const n=list.filter(q=>q.row===d.row&&q.got).length;hit.push({x:d.x,z:d.z,n,full:n===5});}return hit;},
  pose(t,b,show){let n=0;if(show)for(const d of list){if(d.got||Math.abs(d.x-b.x)>170||Math.abs(d.z-b.z)>170)continue;o.position.set(d.x,.95+Math.sin(t*3+d.x+d.z)*.09,d.z);o.rotation.y=t*2.4+(d.x+d.z)*.1;o.updateMatrix();m.setMatrixAt(n++,o.matrix);}m.count=n;m.instanceMatrix.needsUpdate=true;}};}
