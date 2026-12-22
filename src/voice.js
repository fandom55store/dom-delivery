// Lines read aloud with the device's own Arabic voice: nothing to download, nothing sent anywhere.
// A new line cuts the old one, so the voice never falls behind the chat.
const S=globalThis.speechSynthesis,U=globalThis.SpeechSynthesisUtterance;let pick=null,all=0,woke=false,wait=0;
const find=()=>{if(!S)return null;const l=S.getVoices();all=l.length;const v=l.filter(v=>/^ar/i.test(v.lang));return v.find(v=>/EG/i.test(v.lang))||v.find(v=>/SA|AE|XA/i.test(v.lang))||v[0]||null;};
if(S&&U){pick=find();S.addEventListener?.('voiceschanged',()=>{pick=find();});
 // Phones only let a page talk after a touch: say nothing once, on the first one.
 const wake=()=>{if(woke)return;woke=true;try{const u=new U(' ');u.volume=0;u.lang='ar-EG';S.speak(u);}catch{}pick=find();};
 for(const e of ['pointerdown','keydown','touchend'])addEventListener(e,wake,{capture:true,passive:true});}
// Emoji and stray marks read badly; the elongated letters and repeats are for the eye only.
const clean=t=>String(t).replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu,'').replace(/ـ+/g,'').replace(/([اوي])\1{2,}/g,'$1$1').replace(/[«»"]/g,'').trim();
// Some phones list no voices at all yet still speak Arabic when asked by language.
const able=()=>!!(S&&U&&(pick||!all));
export const voice={
 get can(){return able();},
 say(text,{dom=false,on=true}={}){if(!on||!able())return;const t=clean(text);if(!t)return;
  const go=()=>{try{const u=new U(t);u.lang=pick?.lang||'ar-EG';if(pick)try{u.voice=pick;}catch{}u.rate=dom?1:1.08;u.pitch=dom?.8:1.2;u.volume=1;S.resume?.();S.speak(u);}catch{}};
  // Chrome drops a line spoken in the same breath as a cancel, so give it a beat.
  clearTimeout(wait);if(S.speaking||S.pending){S.cancel();wait=setTimeout(go,80);}else go();},
 hush(){clearTimeout(wait);S?.cancel();}};
