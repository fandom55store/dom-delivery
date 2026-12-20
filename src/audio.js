// Real recordings (sounds/, CC0, bigsoundbank.com) for dogs, horns, tyres and the street; engine, crash and chimes are synthesised and
// also stand in until a recording has loaded. The live Holy Quran radio from Cairo starts only when the player asks: two public relays, the second is the spare.
const STATIONS=['https://radio.xecod.com/station/quran-cairo','https://stream.radiojar.com/8s5u5tpdtwzuv'];let radio=null;
let ac=null,master,engine,street,jam;const buf={},LOUD={horn1:1.5,horn3:.6,horn4:.6,truck:1.4,air:1.1,tuk:1.2,skid:2},BARKS=[.45,1,3,3.5,4,5.5,6.1],FILES=['horn1','horn2','horn3','horn4','tuk','air','growl','dogs','skid','scooter','bus','truck','train','street','jam'];
const fetchAll=async()=>{for(const n of FILES)try{const r=await fetch('sounds/'+n+'.mp3');if(r.ok)buf[n]=await ac.decodeAudioData(await r.arrayBuffer());}catch{}};
const loop=(name,g)=>{if(!buf[name])return null;const s=ac.createBufferSource(),v=ac.createGain();s.buffer=buf[name];s.loop=true;v.gain.value=g;s.connect(v);v.connect(master);s.start();return v;};
export const sound={on:true,tuned:false,
 // Turns the radio on or off; say(state) hears 'wait', 'on', 'off' or 'fail'.
 radio(say){
  if(this.tuned){this.tuned=false;radio.onerror=null;radio.pause();radio.removeAttribute('src');radio.load();say('off');return;}
  this.tuned=true;say('wait');radio||=new Audio();radio.preload='none';radio.volume=.8;radio.muted=!this.on;let i=0;
  const next=()=>{if(!this.tuned)return;if(i>=STATIONS.length){this.tuned=false;say('fail');return;}radio.src=STATIONS[i++];radio.onerror=next;radio.play().then(()=>{if(this.tuned)say('on');}).catch(e=>{if(e.name==='NotAllowedError'){this.tuned=false;say('fail');}});};next();},
 start(){
  if(ac){ac.resume();return;}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  ac=new C();master=ac.createGain();master.gain.value=this.on?.5:0;master.connect(ac.destination);
  const low=ac.createBiquadFilter(),g=ac.createGain();low.type='lowpass';low.frequency.value=420;g.gain.value=0;low.connect(g);g.connect(master);
  const osc=[['sawtooth',1],['square',.5]].map(([type,k])=>{const o=ac.createOscillator();o.type=type;o.connect(low);o.start();return [o,k];});engine={osc,low,g};fetchAll();},
 // Plays a recording: vol 0..1, rate, pan -1..1. False while it is not loaded.
 play(name,vol=.5,{rate=1,pan=0,from=0,dur}={}){if(!ac||!buf[name])return false;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf[name];s.playbackRate.value=rate;g.gain.value=vol*(LOUD[name]||1)*(this.tuned?.45:1);s.connect(g);if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));g.connect(p);p.connect(master);}else g.connect(master);s.start(0,from,dur);return true;},
 // The street around: 0..1 how busy, 0..1 how deep in a jam.
 around(busy,stuck){if(!ac)return;street||=loop('street',0);jam||=loop('jam',0);const k=this.tuned?.3:1,t=ac.currentTime;street?.gain.setTargetAtTime(busy*.5*k,t,.8);jam?.gain.setTargetAtTime(stuck*.34*k,t,.8);},
 // A car somewhere: its kind picks the horn, distance and side place it.
 car(type,d,pan){const v=.55*Math.max(0,1-d/90)**2;if(v<.01)return;const n=type==='tuk'||type==='moto'?'tuk':type==='bus'?'bus':type==='pickup'?'truck':['horn1','horn2','horn3','horn4'][Math.floor(Math.random()*4)];if(!this.play(n,v,{rate:.92+Math.random()*.2,pan}))this.tone(type==='tuk'?610:390,.18,0,v*.16,'square');},
 toggle(){this.on=!this.on;if(radio)radio.muted=!this.on;if(ac)master.gain.setTargetAtTime(this.on?.5:0,ac.currentTime,.05);return this.on;},
 engine(v,gas,live){
  if(!ac)return;const t=ac.currentTime,s=Math.abs(v),gear=s<6?0:s<12?1:s<18?2:3,f=live?46+(s-gear*6+(gear?3:0))*7.5+gas*10:46;
  for(const [o,k] of engine.osc)o.frequency.setTargetAtTime(f*k,t,.07);engine.low.frequency.setTargetAtTime(300+s*22+gas*260,t,.1);engine.g.gain.setTargetAtTime(live?(.085+gas*.06)*(this.tuned?.4:1):0,t,.1);},
 tone(f,d,at=0,vol=.16,type='triangle'){
  if(!ac)return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02);},
 noise(d,f,vol){
  if(!ac)return;const b=ac.createBuffer(1,Math.ceil(ac.sampleRate*d),ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**2;
  const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;q.type='lowpass';q.frequency.value=f;g.gain.value=vol;s.connect(q);q.connect(g);g.connect(master);s.start();},
 // Chat: a soft tick for a new message, three short rings for a new customer.
 message(dom){this.tone(dom?660:520,.07,0,.05,'sine');this.tone(dom?880:700,.09,.06,.05,'sine');},
 ring(){for(const t of [0,.12,.24])this.tone(880,.1,t,.07);},
 horn(id='horn1'){if(!this.play(id,.6)){this.tone(415,.28,0,.12,'square');this.tone(523,.28,0,.1,'square');}},
 crash(p=1){this.noise(.45,900,.5*p);this.tone(70,.3,0,.4,'sine');},
 step(){this.noise(.05,520,.16);},bump(){this.noise(.14,260,.6);},near(){if(!this.play('scooter',.5,{from:1.9,dur:1.2,rate:1.15}))this.noise(.25,1800,.14);},train(d){this.play('train',.6*Math.max(0,1-d/260));},skid(){if(!this.play('skid',.45,{from:1.85}))this.near();},
 siren(d){const v=.1*Math.max(.15,1-d/120);this.tone(720,.26,0,v,'sine');this.tone(540,.26,.27,v,'sine');},
 bark(d,pan=0){const v=.22*Math.max(.1,1-d/28);if(Math.random()<.2?this.play('growl',v*2.6,{pan,from:.5}):this.play('dogs',v*2.8,{rate:.88+Math.random()*.3,pan,from:BARKS[Math.floor(Math.random()*BARKS.length)],dur:.5}))return;this.tone(310,.07,0,v,'sawtooth');this.tone(210,.09,.06,v,'sawtooth');},
 pack(){this.play('dogs',.4);},
 level(){[392,523,659,784,1047,1319].forEach((f,i)=>this.tone(f,.5,i*.08,.15));},coin(n=0){this.tone(880*2**(n/12),.12,0,.09,'sine');},
 splash(){this.noise(.5,1400,.35);},
 deliver(){[523,659,784,1047].forEach((f,i)=>this.tone(f,.35,i*.09));},click(){this.tone(620,.08,0,.08);}};
