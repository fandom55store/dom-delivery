// Heads of the characters, all masked. Faces +x, middle at y .2, about .3 around; they sit where DOM's skull sits.
import {Kit} from './mesh.js';
const DARK='#17141b',GOLD='#e0b84a';
export function headKit(h){
 const k=new Kit(),g=new Kit(),{head,c,d,hat='none'}=h,HP=Math.PI/2;
 k.cyl(DARK,0,-.06,0,.13,.16,1,12);
 if(head==='ninja'){k.ball(c,0,.2,0,.6,.65,.6).ball(DARK,.1,.24,0,.46,.17,.5).ring(d,0,.31,0,.295,.035,HP).box(d,.0,.31,0,.02,.02,.02);for(const z of [-1,1])k.ring(d,.262,.235,z*.1,.072,.02,0,HP-z*.36).ball('#2d2a33',.262,.235,z*.1,.05,.13,.13);
  k.rod(d,[-.27,.31,.02],[-.46,.2,.1],.035,.02).rod(d,[-.27,.31,-.02],[-.44,.15,-.04],.035,.02).ball(d,-.29,.31,0,.09);for(let i=0;i<3;i++)k.box(DARK,.262-i*.012,.1-i*.045,0,.03,.012,.2-i*.03);}
 else if(head==='fox'){k.ball(c,0,.2,0,.6,.6,.62).ball(d,.15,.09,0,.36,.3,.44).cyl(c,.31,.14,0,.12,.26,.32,12,0,0,-HP).ball(DARK,.45,.145,0,.07);for(const z of [-1,1]){k.cyl(c,-.02,.53,z*.19,.11,.26,.08,8,z*.2).cyl(d,.03,.51,z*.19,.07,.18,.08,8,z*.2).box(DARK,.255,.27,z*.125,.05,.05,.13,z*.35,z*-.45);g.box('#ffd27a',.275,.27,z*.125,.03,.022,.07,z*.35,z*-.45);}}
 else if(head==='robot'){k.box(c,0,.2,0,.5,.5,.52).box(d,0,.42,0,.52,.03,.54).box(DARK,.25,.24,0,.03,.22,.42).cyl(c,0,.53,0,.02,.16,1,6);for(const z of [-1,1])k.cyl(d,0,.22,z*.28,.1,.06,1,14,HP).rod(c,[0,.22,z*.29],[0,.22,z*.33],.03);g.ball(d,0,.63,0,.08);for(const z of [-.1,.1])g.box(d,.268,.26,z,.02,.08,.1);for(let i=0;i<5;i++)g.box(d,.268,.16,-.12+i*.06,.02,.02,.035);}
 else if(head==='astro'){k.ball(c,-.02,.22,0,.72,.72,.72).ball(DARK,.1,.23,0,.58,.5,.58).ball('#c98f2e',.13,.24,0,.54,.45,.53).ball('#f7dc9a',.33,.34,.1,.1,.07,.12).ring(d,0,-.08,0,.27,.045,HP).box(d,-.02,.57,0,.34,.03,.1);for(const z of [-1,1]){k.cyl(d,-.02,.22,z*.36,.09,.07,1,14,HP);g.ball('#fff3cf',.12,.46,z*.25,.07);}}
 else{k.ball(c,-.01,.22,0,.64,.66,.6).ball(c,.12,.06,0,.46,.26,.5).ball(DARK,.09,.25,0,.52,.27,.56).ball('#3b4a63',.12,.265,0,.5,.21,.5).box(d,-.04,.53,0,.36,.035,.13).box(DARK,.335,.04,0,.04,.05,.18).box(d,-.06,.16,.297,.28,.05,.02).box(d,-.06,.16,-.297,.28,.05,.02).ball('#cfe0ff',.345,.32,.1,.04,.05,.09);for(const z of [-1,1])k.cyl(d,.02,.27,z*.3,.05,.03,1,12,HP);}
 const top=head==='robot'?.46:head==='astro'?.5:.45;
 if(hat==='cap')k.ball(d,-.02,top,0,.56,.3,.56).box(d,.33,top+.01,0,.28,.03,.36,0,0,-.08).ball(DARK,-.02,top+.15,0,.06);
 else if(hat==='crown'){k.cyl(GOLD,0,top+.11,0,.2,.1,1,16).ball('#c43f4a',.2,top+.11,0,.06);for(let i=0;i<7;i++){const a=i*Math.PI*2/7;k.cyl(GOLD,Math.cos(a)*.18,top+.21,Math.sin(a)*.18,.045,.13,.1,6);}}
 else if(hat==='horns')for(const z of [-1,1])k.rod(d,[0,top-.02,z*.17],[.02,top+.13,z*.29],.06,.045,true).rod(d,[.02,top+.13,z*.29],[.06,top+.3,z*.25],.045,.012,true);
 return [k.build(),g.empty?null:g.build()];}
