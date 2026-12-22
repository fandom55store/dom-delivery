// Lines read aloud with the device's own Arabic voice: nothing to download, nothing sent anywhere.
// A new line cuts the old one, so the voice never falls behind the chat.
const S=globalThis.speechSynthesis;let pick=null;
const find=()=>{if(!S)return null;const v=S.getVoices().filter(v=>/^ar/i.test(v.lang));return v.find(v=>/EG/i.test(v.lang))||v.find(v=>/SA|AE|XA/i.test(v.lang))||v[0]||null;};
if(S){pick=find();S.addEventListener?.('voiceschanged',()=>{pick=find();});}
// Emoji and stray marks read badly; the elongated letters and repeats are for the eye only.
const clean=t=>String(t).replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu,'').replace(/ـ+/g,'').replace(/([اوي])\1{2,}/g,'$1$1').replace(/[«»"]/g,'').trim();
export const voice={
 get can(){return !!(S&&pick);},
 say(text,{dom=false,on=true}={}){if(!on||!S||!pick)return;const t=clean(text);if(!t)return;try{S.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=pick.lang;try{u.voice=pick;}catch{}u.rate=dom?1:1.08;u.pitch=dom?.8:1.2;u.volume=.95;S.speak(u);}catch{}},
 hush(){S?.cancel();}};
