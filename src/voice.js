// Recorded lines (ElevenLabs), fetched one at a time when they are said, so the first load stays light.
// A line with no recording stays silent: no robot voice.
import {voiceKey} from './voicekey.js';
let have=null,now=null;
const list=fetch('voice/index.json').then(r=>r.ok?r.json():[]).then(a=>{have=new Set(a);}).catch(()=>{have=new Set();});
export const voice={
 get can(){return !!have?.size;},
 ready:list,
 say(text,{role='m',on=true}={}){if(!on||!have)return;let k=voiceKey(role,text);if(!have.has(k)&&role==='f')return;if(!have.has(k))return;
  now?.pause();const a=now=new Audio(`voice/${k}.mp3`);a.volume=1;a.play().catch(()=>{});},
 hush(){now?.pause();now=null;}};
