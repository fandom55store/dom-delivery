// One name per spoken line, shared by the game and the recording script.
// Roles: d = DOM at the office, r = the rider, m / f = a customer.
export const clean=t=>String(t).replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu,'').replace(/ـ+/g,'').replace(/([اوي])\1{2,}/g,'$1$1').replace(/[«»"]/g,'').replace(/\s+/g,' ').trim();
export const voiceKey=(role,text)=>{let h=0x811c9dc5;for(const ch of role+':'+clean(text)){h^=ch.codePointAt(0);h=Math.imul(h,0x01000193)>>>0;}return role+h.toString(36);};
