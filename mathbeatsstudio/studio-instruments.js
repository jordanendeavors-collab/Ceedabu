/* Math Beats Studio: real instruments (added Dec 19, 2026)
   Saxophone (alto and tenor), clarinet, flute, trumpet, muted trumpet, cello, harmonica, accordion,
   electric bass, slap bass, clean electric guitar, jazz guitar, nylon guitar, lead guitar, banjo and steel drum.
   How they are made (no recordings, no samples, nothing downloaded): each note is worked out here, sample by
   sample, from a model of the real instrument.
   - Winds, brass, bowed strings and reeds: the note's overtones are shaped by the body of the instrument
     (fixed resonance peaks, so a sax keeps sounding like a sax up and down its range), the overtones grow brighter
     the harder you blow, the note scoops into pitch the way a player's lip does, vibrato comes in late, and real
     breath or bow noise rides on top. The clarinet keeps mostly odd overtones in its low register, like the real
     tube does.
   - Guitars, basses and banjo: a plucked-string model (a short burst travels round a string loop and fades),
     with the pick or finger position, the pickup position, the body's wood resonances and finger muting when
     the note is let go. The slap bass adds the thumb pop; the lead guitar runs into an amp and speaker.
   - Steel drum: the pan's tuned ringing partials and a soft mallet.
   Every note is worked out once per pitch, loudness and length, then kept for reuse (on this device only).
   Each instrument stays in its real range: notes outside it move by octaves into the range.
   Runs on top of studio.html through window.__mb.ext, after studio-oldschool.js. Offline, no outside files.
   Saves on this device only (every call wrapped in try/catch). */
(function(root){
"use strict";
var TAU=Math.PI*2,TB=8192,SIN=new Float32Array(TB+1);for(var si=0;si<=TB;si++)SIN[si]=Math.sin(si/TB*TAU);

/* ---------- small sound tools ---------- */
/* RBJ biquad filter, run one sample at a time */
function BQ(type,sr,f,q,db){f=Math.min(f,sr*.45);var w=TAU*f/sr,c=Math.cos(w),s=Math.sin(w),al=s/(2*(q||.707)),A=Math.pow(10,(db||0)/40),b0,b1,b2,a0,a1,a2;
 if(type==="lp"){b0=(1-c)/2;b1=1-c;b2=b0;a0=1+al;a1=-2*c;a2=1-al}
 else if(type==="hp"){b0=(1+c)/2;b1=-(1+c);b2=b0;a0=1+al;a1=-2*c;a2=1-al}
 else if(type==="bp"){b0=al;b1=0;b2=-al;a0=1+al;a1=-2*c;a2=1-al}
 else{b0=1+al*A;b1=-2*c;b2=1-al*A;a0=1+al/A;a1=-2*c;a2=1-al/A}
 return{b0:b0/a0,b1:b1/a0,b2:b2/a0,a1:a1/a0,a2:a2/a0,x1:0,x2:0,y1:0,y2:0}}
function bq(z,x){var y=z.b0*x+z.b1*z.x1+z.b2*z.x2-z.a1*z.y1-z.a2*z.y2;z.x2=z.x1;z.x1=x;z.y2=z.y1;z.y1=y;return y}
function chain(d,sr,list){if(!list)return;list.forEach(function(q){var z=BQ(q[0],sr,q[1],q[2],q[3]);for(var i=0;i<d.length;i++)d[i]=bq(z,d[i])})}
/* sum of resonance peaks: 1 + each peak's height where it sits (x in Hz) */
function peaks(x,F){var s=1;if(F)for(var i=0;i<F.length;i++){var u=(x-F[i][0])/(F[i][1]*.5);s+=F[i][2]/(1+u*u)}return s}
function drive(d,amt){if(!amt)return;var k=Math.tanh(amt);for(var i=0;i<d.length;i++)d[i]=Math.tanh(d[i]*amt)/k}
function fadeEnd(d,sr){var m=Math.min(d.length,Math.floor(sr*.006));for(var i=0;i<m;i++)d[d.length-1-i]*=i/m}

/* ---------- winds, brass, bowed strings and reeds ---------- */
function windNote(sr,f,vel,hold,P){
 var rel=P.rel||.12,att=(P.att||.04)*(1.25-.5*vel),n=Math.ceil((hold+rel+.03)*sr),d=new Float32Array(n);
 var K=Math.max(1,Math.min(P.kmax||26,Math.floor(Math.min(P.fmax||8000,sr*.44)/f)));
 var src=new Float32Array(K+1),ss=0,k,i;
 for(k=1;k<=K;k++){var a=Math.pow(10,P.tilt*Math.log2(k)/20)*peaks(k*f,P.form);
  if(P.even!==undefined&&k%2===0&&k*f<(P.oddCut||1e9))a*=P.even;
  if(P.h)a*=(P.h[k-1]!==undefined?P.h[k-1]:P.h[P.h.length-1]);src[k]=a;ss+=a*a}
 var nm=1/Math.sqrt(ss/2);for(k=1;k<=K;k++)src[k]*=nm;
 var dets=P.det||[0],B=32,blocks=Math.ceil(n/B);
 /* control curves, one value per block */
 var envB=new Float32Array(blocks+1),fB=new Float32Array(blocks+1),vib=Math.random()*TAU,jit=0,jt=0,jtT=0,grow=Math.random()*TAU;
 for(var b=0;b<=blocks;b++){var t=b*B/sr,e;
  if(t<att){var x=t/att;e=(1-Math.exp(-4*x))/(1-Math.exp(-4));if(P.over)e*=1+P.over*x*x}
  else{e=1+(P.over||0)*Math.exp(-(t-att)/(att*1.5));e*=(P.sus||1)+(1-(P.sus||1))*Math.exp(-(t-att)*(P.dec||0))}
  if(P.trem)e*=1+P.trem*Math.sin(TAU*(P.tremR||5)*t)*Math.min(1,t/.4);
  if(t>hold)e*=Math.exp(-(t-hold)*5/rel);
  envB[b]=e;
  var vd=P.vd||.3,vr=P.vr||.3,vdep=(P.vib||0)*Math.max(0,Math.min(1,(t-vd)/vr));vib+=TAU*(P.vibR||5.3)*(1+.04*Math.sin(t*1.7))*B/sr;
  if(t>=jtT){jt=(Math.random()*2-1)*(P.jit||3);jtT=t+.05+Math.random()*.06}jit+=(jt-jit)*.08;
  var cents=vdep*Math.sin(vib)+jit+(P.scoop||0)*Math.exp(-t/(P.scoopT||.06))+(P.fall&&t>hold?P.fall*Math.min(1,(t-hold)/rel):0);
  fB[b]=f*Math.pow(2,cents/1200)}
 var lv0=.3+.7*vel,br=P.bright||0;
 for(var dv=0;dv<dets.length;dv++){var dr=Math.pow(2,dets[dv]/1200),dg=1/Math.sqrt(dets.length);
  for(k=1;k<=K;k++){var ph=Math.random()*TB,lk=Math.log2(k),prev=0;
   for(b=0;b<blocks;b++){var L=Math.max(1e-4,envB[b+1]*lv0),tgt=src[k]*envB[b+1]*Math.pow(L,br*lk)*dg,inc=k*fB[b]*dr/sr*TB,s0=b*B,s1=Math.min(n,s0+B),st=(tgt-prev)/B,am=prev;
    if(k*fB[b]*dr>sr*.46){prev=tgt;continue}
    for(i=s0;i<s1;i++){d[i]+=am*SIN[ph|0];ph+=inc;if(ph>=TB)ph-=TB;am+=st}
    prev=tgt}}}
 /* breath, bow or reed noise, pulsing with the note */
 if(P.breath){var z1=BQ("bp",sr,P.bf||2500,P.bq||.8),z2=P.bf2?BQ("bp",sr,P.bf2,P.bq2||1):null,pp=0;
  for(i=0;i<n;i++){var bb=Math.floor(i/B),r=Math.random()*2-1,y=bq(z1,r)+(z2?bq(z2,r)*.6:0);pp+=fB[bb]/sr;if(pp>=1)pp-=1;
   var tt=i/sr,ch=1+(P.chiff||0)*Math.exp(-tt/.035);d[i]+=y*P.breath*envB[bb]*ch*(1+(P.bmod||.4)*SIN[(pp*TB)|0])}}
 /* a rough growl (tenor sax, harmonica) */
 if(P.growl){var gr=25+Math.random()*10;for(i=0;i<n;i++){grow+=TAU*gr/sr;d[i]*=1+P.growl*vel*Math.sin(grow)*Math.sin(grow*.37+1)}}
 if(P.drive)drive(d,P.drive);
 chain(d,sr,P.post);fadeEnd(d,sr);return d}

/* ---------- plucked strings (Karplus-Strong, extended) ---------- */
function pluckNote(sr,f,vel,hold,P){
 var N=sr/f,ring=Math.min(hold,P.ring||4),n=Math.ceil((ring+(P.relT||.12)+.03)*sr),y=new Float32Array(n),i,len=Math.ceil(N)+2;
 /* the pluck: a short burst, softer for a finger, brighter for a pick or a hard hit */
 var ex=new Float32Array(len),c=Math.min(1,(P.soft||.5)*(.55+.6*vel)),lp=0,m=0;
 for(i=0;i<len;i++){lp+=((Math.random()*2-1)-lp)*c;ex[i]=lp}
 for(i=0;i<len;i++)m+=ex[i];m/=len;for(i=0;i<len;i++)ex[i]-=m;
 var pp=Math.max(1,Math.round(N*(P.pos||.2)));for(i=len-1;i>=pp;i--)ex[i]-=ex[i-pp]*.9;
 var g1=Math.pow(10,-3/((P.t60||3)*Math.pow(110/f,P.tScale===undefined?.35:P.tScale)*f)),g2=Math.pow(10,-3/((P.mute||.06)*f)),s=P.damp||.5,ro=Math.floor(ring*sr);
 for(i=0;i<n;i++){var v=i<len?ex[i]:0,x=i-N+s;if(x>=1){var i0=Math.floor(x),fr=x-i0,a=y[i0]*(1-fr)+y[i0+1]*fr,bb=y[i0-1]*(1-fr)+y[i0]*fr;v+=(i<ro?g1:g2)*((1-s)*a+s*bb)}y[i]=v}
 var o=new Float32Array(n);
 if(P.pu){var pk=Math.max(1,Math.round(N*P.pu));for(i=0;i<n;i++)o[i]=y[i]-(i>=pk?y[i-pk]*.8:0)}else o.set(y);
 /* the body: wood or drum-head resonances added on top */
 if(P.body){var add=new Float32Array(n);P.body.forEach(function(q){var z=BQ("bp",sr,q[0],q[1]);for(var j=0;j<n;j++)add[j]+=bq(z,o[j])*q[2]});for(i=0;i<n;i++)o[i]+=add[i]}
 var pkv=0;for(i=0;i<n;i++){var av=Math.abs(o[i]);if(av>pkv)pkv=av}if(pkv>0)for(i=0;i<n;i++)o[i]/=pkv;
 /* a round low tone under a bass note */
 if(P.sub){for(i=0;i<n;i++){var t=i/sr;o[i]+=P.sub*Math.sin(TAU*f*t)*Math.min(1,t/.004)*Math.exp(-t/(P.subT||1))*(i<ro?1:Math.exp(-(i-ro)/sr/.03))}}
 /* the thumb pop on a slap */
 if(P.pop){var zp=BQ("hp",sr,1800,.7),pl=Math.floor(sr*.012);for(i=0;i<pl&&i<n;i++)o[i]+=bq(zp,Math.random()*2-1)*P.pop*vel*Math.exp(-i/sr/.003)}
 if(P.drive)drive(o,P.drive*(.6+.6*vel));
 var tone=(P.lp||5000)*(.6+.5*vel);chain(o,sr,[["lp",tone,.7]].concat(P.post||[]));fadeEnd(o,sr);return o}

/* ---------- steel drum ---------- */
function panNote(sr,f,vel,hold){var T=Math.max(.5,Math.min(2.2,1.6*Math.sqrt(300/f))),n=Math.ceil((T+.05)*sr),d=new Float32Array(n),i;
 [[1,1,1],[2,.42,.7],[3,.18,.45],[4.01,.08,.3],[5.03,.04,.2]].forEach(function(q){var fq=f*q[0];if(fq>sr*.45)return;var ph=Math.random()*TAU,tau=T*q[2]*.35;
  for(i=0;i<n;i++){var t=i/sr;d[i]+=q[1]*(.6+.4*vel*q[0]/2)*Math.sin(ph+TAU*fq*t*(1+.004*Math.exp(-t/.03)))*Math.exp(-t/tau)*Math.min(1,t/.0025)}});
 var z=BQ("lp",sr,900,.7);for(i=0;i<Math.min(n,sr*.02);i++)d[i]+=bq(z,Math.random()*2-1)*.35*vel*Math.exp(-i/sr/.004);
 var mx=0;for(i=0;i<n;i++)mx=Math.max(mx,Math.abs(d[i]));for(i=0;i<n;i++)d[i]/=mx;fadeEnd(d,sr);return d}

/* ---------- the instruments ---------- */
/* lo, hi: playing range in Hz. lvl: output level (matched by ear to the studio piano). roll: chord spread. */
var INS={
 asax:{n:"Saxophone (alto)",kind:"wind",lo:138,hi:880,lvl:.072,roll:.006,
  p:{tilt:-4.5,form:[[550,250,7],[1500,600,6],[2700,700,3],[3600,900,1.2]],bright:.8,att:.06,rel:.16,scoop:-70,scoopT:.1,fall:-60,vib:22,vibR:5.6,vd:.18,vr:.25,jit:3,breath:.08,bf:2600,bq:.5,bmod:.9,chiff:1.5,growl:.08,drive:1.6,dec:.12,sus:.85,fmax:8000,post:[["pk",3000,1,2]]},
  d:"alto saxophone: a reed and a cone-shaped brass tube, modelled with its body resonances, a lip scoop into each note, breath noise and late vibrato; louder notes get brighter and edgier"},
 tsax:{n:"Saxophone (tenor)",kind:"wind",lo:103,hi:660,lvl:.075,roll:.006,
  p:{tilt:-4.8,form:[[420,200,8],[1200,500,6],[2400,700,3],[3300,800,1.2]],bright:.9,att:.065,rel:.18,scoop:-80,scoopT:.11,fall:-70,vib:22,vibR:5.2,vd:.2,vr:.25,jit:4,breath:.09,bf:2100,bq:.5,bmod:.9,chiff:1.6,growl:.2,drive:1.8,dec:.12,sus:.85,fmax:7000},
  d:"tenor saxophone: deeper and huskier than the alto, with a little throat growl on loud notes, breath noise, a lip scoop and late vibrato"},
 clar:{n:"Clarinet",kind:"wind",lo:147,hi:1400,lvl:0.055,roll:.006,
  p:{tilt:-2.2,even:.07,oddCut:1700,form:[[1500,800,1.5],[3000,900,1]],bright:.7,att:.035,rel:.1,scoop:-12,scoopT:.04,vib:5,vibR:5,vd:.35,vr:.4,jit:2,breath:.025,bf:2600,bq:.7,chiff:1,dec:.08,sus:.9,fmax:7000},
  d:"clarinet: a reed on a straight tube, so the low notes carry mostly odd overtones (the hollow, woody sound); brighter overtones open up as you play louder"},
 flute:{n:"Flute",kind:"wind",lo:262,hi:2100,lvl:0.05,roll:.006,
  p:{tilt:-11,h:[1,.6,.35,.25,.15],bright:.6,att:.06,rel:.12,scoop:-8,scoopT:.04,vib:13,vibR:5,vd:.18,vr:.3,jit:3,breath:.12,bf:3200,bq:.5,bf2:6500,bq2:.7,bmod:.3,chiff:2.2,trem:.04,tremR:5,dec:.05,sus:.92,fmax:9000},
  d:"flute: an airy, pure tone with a puff of breath at the start of each note, breath noise under it and a gentle vibrato"},
 tpt:{n:"Trumpet",kind:"wind",lo:165,hi:1050,lvl:0.055,roll:.006,
  p:{tilt:-2.5,form:[[1250,600,5],[2600,900,2.5]],bright:1.7,att:.03,over:.15,rel:.1,scoop:-60,scoopT:.025,vib:9,vibR:5.6,vd:.4,vr:.35,jit:2.5,breath:.02,bf:3000,bq:.7,dec:.1,sus:.9,fmax:9000,post:[["pk",1600,1.2,2]]},
  d:"trumpet: buzzing lips through a brass tube; the sound blooms brighter the harder it is blown, with a quick pitch blip at the start"},
 mtpt:{n:"Muted trumpet",kind:"wind",lo:165,hi:1050,lvl:0.06,roll:.006,
  p:{tilt:-2.2,form:[[1800,350,14],[3500,600,4]],bright:1.2,att:.03,rel:.1,scoop:-40,scoopT:.03,vib:7,vibR:5.4,vd:.4,vr:.35,jit:2.5,breath:.015,bf:3200,dec:.1,sus:.9,fmax:9000,post:[["hp",600,.7]]},
  d:"muted trumpet: a cup mute in the bell makes it thin, nasal and close, the cool jazz sound"},
 cello:{n:"Cello",kind:"wind",lo:65,hi:700,lvl:0.055,roll:.012,
  p:{tilt:-5,form:[[200,90,3],[400,140,4],[620,180,2],[1000,300,4],[2200,600,3],[3400,900,1.2]],bright:.5,att:.09,rel:.25,scoop:-10,scoopT:.06,vib:15,vibR:5.5,vd:.2,vr:.35,jit:3,breath:.03,bf:1800,bq:.5,bmod:.9,chiff:.8,dec:.05,sus:.92,fmax:7000},
  d:"cello: a bowed low string through a wooden body with its own resonances, bow noise, and warm vibrato"},
 harm:{n:"Harmonica",kind:"wind",lo:196,hi:1400,lvl:0.055,roll:.006,
  p:{tilt:-2.6,form:[[900,400,6],[2200,600,3]],bright:1,att:.03,rel:.08,scoop:-80,scoopT:.09,vib:6,vibR:5,vd:.25,vr:.3,trem:.18,tremR:5.2,jit:4,breath:.05,bf:1500,bq:.6,bmod:.8,growl:.1,dec:.1,sus:.85,fmax:8000},
  d:"blues harmonica: a metal reed cupped in the hands, bending up into each note, with a hand tremolo and breath"},
 accord:{n:"Accordion",kind:"wind",lo:131,hi:1400,lvl:0.055,roll:.004,
  p:{tilt:-2,form:[[1100,700,3],[2600,900,1.5]],bright:.5,att:.03,rel:.08,det:[-8,0,8],jit:1,breath:.015,bf:1800,dec:0,sus:1,fmax:8000},
  d:"accordion: three free reeds a little out of tune with each other (the musette shimmer), pumped by bellows"},
 lgtr:{n:"Lead guitar (overdrive)",kind:"wind",lo:82,hi:1050,lvl:0.05,roll:.012,
  p:{tilt:-5.5,bright:.4,att:.004,rel:.12,scoop:0,vib:26,vibR:5.6,vd:.28,vr:.25,jit:2,breath:.02,bf:3000,chiff:6,dec:.9,sus:.55,fmax:9000,drive:6,post:[["hp",100,.7],["pk",800,1,3],["lp",4300,.9],["pk",2500,2,-3]]},
  d:"lead guitar through an overdriven amp and speaker cabinet: singing sustain and a wide finger vibrato, for rock and blues solos"},
 ebass:{n:"Electric bass",kind:"pluck",lo:41,hi:330,lvl:.3,roll:.01,
  p:{soft:.35,pos:.22,pu:.12,t60:2.6,tScale:.2,mute:.05,damp:.5,lp:1700,sub:.45,subT:1.2,ring:3},
  d:"electric bass played with the fingers: a round low string with a soft attack, muted by the hand when the note ends"},
 slap:{n:"Slap bass",kind:"pluck",lo:41,hi:330,lvl:.28,roll:.01,
  p:{soft:1,pos:.07,pu:.1,t60:1.7,tScale:.2,mute:.04,damp:.35,lp:5200,sub:.5,subT:.6,pop:.9,ring:2.5,post:[["pk",120,1,3],["pk",650,1,-4],["pk",2800,1,4]]},
  d:"slap bass for funk: the thumb snaps the string against the frets for a bright pop with a deep boom under it"},
 egtr:{n:"Clean electric guitar",kind:"pluck",lo:82,hi:1050,lvl:0.36,roll:.014,
  p:{soft:.85,pos:.18,pu:.1,t60:3,mute:.05,damp:.45,lp:5000,ring:3.5,post:[["pk",2200,1,2]]},
  d:"clean electric guitar: a picked steel string through a bridge pickup, bright and bell-like, for funk, reggae, R&B and pop"},
 jgtr:{n:"Jazz guitar",kind:"pluck",lo:82,hi:880,lvl:0.38,roll:.016,
  p:{soft:.4,pos:.25,pu:.24,t60:2.6,mute:.06,damp:.55,lp:2000,body:[[260,2,.6],[520,2.5,.3]],ring:3},
  d:"hollow-body jazz guitar on the neck pickup: warm, round and mellow"},
 ngtr:{n:"Nylon guitar",kind:"pluck",lo:82,hi:880,lvl:0.38,roll:.02,
  p:{soft:.38,pos:.16,t60:2.4,mute:.08,damp:.55,lp:3600,body:[[100,3,.9],[205,4,.7],[400,2,.5],[2600,1,.15]],ring:3},
  d:"nylon-string (classical) guitar: soft finger plucks through a wooden body, for bossa nova, Latin and folk"},
 banjo:{n:"Banjo",kind:"pluck",lo:130,hi:1050,lvl:0.36,roll:.012,
  p:{soft:1,pos:.1,t60:1,mute:.05,damp:.4,lp:7000,body:[[420,2,.9],[1500,1.4,.6],[3000,1,.4]],ring:2},
  d:"5-string banjo: bright metal strings over a drum head, quick to fade, for bluegrass and country"},
 steel:{n:"Steel drum",kind:"pan",lo:196,hi:1400,lvl:0.2,roll:.03,
  d:"Caribbean steel pan: a tuned steel note with its octave and twelfth ringing above it, struck with a soft rubber mallet"}
};

/* one note, worked out sample by sample */
function render(name,sr,f,vel,hold){var I=INS[name];if(!I)return null;vel=Math.max(.05,Math.min(1,vel||.6));hold=Math.max(.05,Math.min(6,hold||.4));
 if(I.kind==="wind")return windNote(sr,f,vel,hold,I.p);if(I.kind==="pluck")return pluckNote(sr,f,vel,hold,I.p);return panNote(sr,f,vel,hold)}
function fold(I,f){if(!(f>0))return f;while(f>I.hi)f/=2;while(f<I.lo)f*=2;return f}
root.__mbInsCore={INS:INS,render:render,fold:fold};

/* ================= hook into the studio ================= */
var MB=root.__mb;if(!MB||!MB.ext||!MB.S)return;
var X=MB.ext,S=MB.S,ST=root.__mbStudio;
function $(q){return document.querySelector(q)}
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
/* worked-out notes are kept per audio engine (a save makes its own engine), newest 220. They are worked out at
   24,000 samples a second (every instrument here stays under 10,000 Hz), which halves the work for the phone. */
var RS=24000;
var cache={ac:null,m:{},ord:[]};
function note(name,a,f,vel,hold){if(cache.ac!==a){cache.ac=a;cache.m={};cache.ord=[]}
 var vb=vel<.62?1:2,hb=Math.round(Math.log(Math.max(.05,hold))/Math.log(1.1)),key=name+":"+Math.round(f*8)+":"+vb+":"+hb,b=cache.m[key];
 if(b)return b;var sr=Math.min(a.sampleRate,RS),d=render(name,sr,f,vb===1?.45:.85,Math.pow(1.1,hb));if(!d)return null;
 b=a.createBuffer(1,d.length,sr);b.getChannelData(0).set(d);cache.m[key]=b;cache.ord.push(key);
 if(cache.ord.length>220)delete cache.m[cache.ord.shift()];return b}
function player(name){var I=INS[name];return function(tr,t,f,vel,dur,pan){var a=X.ac();if(!a||!(f>0))return f;try{
  vel=Math.max(.05,Math.min(1,vel||.6));var ff=fold(I,f),b=note(name,a,ff,vel,dur||.4);if(!b)return f;
  var s=a.createBufferSource();s.buffer=b;var g=a.createGain();g.gain.value=I.lvl*(.45+.55*vel)*1.6;s.connect(g);X.out(tr,g,pan||0);s.start(Math.max(t,a.currentTime));return ff}catch(e){return f}}}
function grid(fn,hold){return function(tr,t,f,m,deg,sd){return fn(tr,t,f,.42+.45*m,sd*hold,0)}}
/* default step patterns when an instrument is added as a new track */
var HOLD={asax:3.6,tsax:3.6,clar:3.6,flute:3.6,tpt:2.6,mtpt:2.6,cello:5,harm:3,accord:2.6,lgtr:3.6,ebass:1.8,slap:1.2,egtr:1.6,jgtr:2.4,ngtr:2.4,banjo:1.2,steel:2};
var PAT={asax:[2,.5,[[0,4,6,10,12],[0,2,4,2,0]]],tsax:[2,.5,[[0,4,6,10,12],[0,2,4,2,0]]],clar:[2,.5,[[0,2,4,8,12],[4,2,0,2,4]]],flute:[3,.45,[[0,4,8,12],[0,2,4,2]]],
 tpt:[2,.45,[[0,3,6,10],[0,0,2,4]]],mtpt:[2,.45,[[0,3,6,10],[0,2,4,2]]],cello:[1,.55,[[0,8],[0,2]]],harm:[2,.45,[[0,6,8,14],[0,2,4,2]]],accord:[2,.45,[[0,4,8,12],[0,2,4,2]]],
 lgtr:[2,.45,[[0,6,8,12,14],[0,2,4,2,0]]],ebass:[1,.62,[[0,6,8,12],[0,0,4,2]]],slap:[1,.6,[[0,3,6,8,11,14],[0,0,4,0,2,4]]],egtr:[2,.45,[[2,6,10,14],[0,2,4,2]]],
 jgtr:[2,.48,[[0,6,10],[0,2,4]]],ngtr:[2,.48,[[0,3,6,8,11,14],[0,2,4,0,2,4]]],banjo:[2,.45,[[0,2,4,6,8,10,12,14],[0,2,4,7,0,2,4,7]]],steel:[3,.45,[[0,3,6,8,10,14],[0,2,4,2,4,7]]]};
Object.keys(INS).forEach(function(k){var I=INS[k],pl=player(k),pt=PAT[k];I.play=pl;
 X.SMV[k]=grid(pl,HOLD[k]||2);X.VOICES[k]=I.n;X.VDESC[k]=I.d+"; the equation sets how hard each note is played";X.VPAT[k]={oct:pt[0],vol:pt[1],A:X.P(pt[2][0],pt[2][1])};
 if(X.KEEP)X.KEEP[k]={n:I.n,f:pl,roll:I.roll}});
/* list these instruments first (saxophone at the very top) in every instrument menu; same objects, new order */
function front(o,keep){if(!o)return;var first=(keep||[]).concat(Object.keys(INS)),rest={},k;for(k in o)if(first.indexOf(k)<0)rest[k]=o[k];var mine={};first.forEach(function(q){if(q in o)mine[q]=o[q]});
 for(k in o)delete o[k];for(k in mine)o[k]=mine[k];for(k in rest)o[k]=rest[k]}
front(X.VOICES);front(X.KEEP,["piano"]);

/* ================= new starters (Studio genre menu) ================= */
function K(n,v,oct,vol,a,b,c,eq){return{n:n,v:v,eq:eq||"wave",oct:oct,vol:vol,a:a,b:b,c:c}}
function MAP(a,b,c,d,e,f,g){var n=["Intro","Verse","Chorus","Bridge","Verse 2","Chorus 2","Outro"];return[[n[0],0,a],[n[1],1,b],[n[2],2,c],[n[3],3,d],[n[4],1,e],[n[5],2,f],[n[6],0,g]]}
var MIN7="Just minor scale (7 stations)",MAJ7="Just major scale (7 stations)",F="Live band (sax, guitar, bass and more)",SV=["Intro","Verse","Chorus","Bridge"];
var NG={
 smoothjazz:{f:F,n:"Smooth jazz sax",bpm:92,lo:80,hi:104,hz:55,tun:MAJ7,prog:[0,5,7,4],scn:SV,
  d:"A laid-back groove with an alto sax singing the melody, clean electric guitar answering it, electric piano chords, a fingered electric bass and soft drums. Style only: every sound is built here.",
  kit:[K("kick","dmach",2,.55,"0.......0.0.....","0.....0.0......."),K("snare","dmach",2,.38,"....6.......6...","....1.......1..."),K("hats","dmach",2,.26,"3.3.3.3.3.3.3.3.","3.333.3.3.333.4."),
   K("keys","epiano",2,.38,"0.....2.....4...","4.....2...0....."),K("bass","ebass",1,.62,"0.....0.4.......","0.....0.2...4..."),K("guitar","egtr",2,.36,"..4...2...4...7.","....4.2.....0..."),K("sax","asax",2,.5,"0...2.4.....2...","4.....2.0.......","7...4...2...0...")],
  want:[{keys:0,bass:0},{kick:0,snare:0,hats:0,keys:0,bass:0,guitar:0},{kick:1,snare:1,hats:1,keys:1,bass:1,guitar:1,sax:0},{keys:0,sax:2,bass:0}],map:MAP(4,16,16,8,16,16,4),mo:{guitar:"sweep"}},
 saxhouse:{f:F,n:"Sax house (EDM with sax)",bpm:122,lo:118,hi:126,hz:55,tun:MIN7,prog:[0,6,2,8],scn:["Intro","Build","Drop","Breakdown"],
  d:"Four-on-the-floor house with a tenor sax hook on top, a piano stab, off-beat bass and claps. The dance-floor sax sound, in style only.",
  kit:[K("kick","kick",0,.85,"x...x...x...x...","x...x...x...x..."),K("clap","clap",2,.5,"....x.......x...","....x.......x..x"),K("hats","hat",4,.3,"..x...x...x...x.","xxo.xxo.xxo.xxo."),
   K("bass","ebass",1,.6,"..0...0...0...0.","..0...0...2...4."),K("piano","piano",2,.36,"0..0..0...2..2..","4..4..2...0..0.."),K("sax","tsax",2,.52,"0.2.4...2.0.....","4...2.0...2.4...","0.......4.......")],
  want:[{kick:0,hats:0,piano:0},{kick:0,clap:0,hats:0,piano:0,sax:2},{kick:1,clap:1,hats:1,bass:1,piano:1,sax:0},{piano:0,sax:1}],map:[["Intro",0,8],["Build",1,8],["Drop",2,16],["Breakdown",3,8],["Build 2",1,8],["Drop 2",2,16],["Outro",0,8]],mo:{sax:"sweep"}},
 funk:{f:F,n:"Funk (slap bass and horns)",bpm:104,lo:96,hi:112,hz:55,tun:MIN7,prog:[0,0,6,4],scn:SV,
  d:"Tight funk: slap bass on the one, a scratchy clean guitar on the sixteenths, trumpet stabs, an organ and a punchy kit. Style only.",
  kit:[K("kick","dmach",2,.7,"0.....0...0.0...","0..0..0...0....."),K("snare","dmach",2,.55,"....2.......2...","....2..1....2.1."),K("hats","dmach",2,.3,"3333333333333333","3333333333334333"),
   K("bass","slap",1,.6,"0..0..4.0..2..4.","0..0..4.0.2...0."),K("guitar","egtr",2,.3,"..4.4...4.4.4...","4.4..4.4..4.4..."),K("horns","tpt",2,.42,"....4.4.........","0.......7.4....."),K("organ","organ",2,.28,"0...............","2.......0.......")],
  want:[{guitar:0,hats:0},{kick:0,snare:0,hats:0,bass:0,guitar:0},{kick:1,snare:1,hats:1,bass:1,guitar:1,horns:0,organ:0},{bass:1,horns:1,organ:0}],map:MAP(4,16,16,8,16,16,4),mo:{guitar:"pingpong"}},
 blues:{f:F,n:"Blues shuffle (harmonica and guitar)",bpm:96,lo:80,hi:120,hz:55,feel:"swing",tun:MIN7,prog:[0,5,0,7],scn:SV,
  d:"A swung shuffle: harmonica bending into the notes, an overdriven lead guitar answering, a walking electric bass and a brushed kit. Style only.",
  kit:[K("kick","jazzkit",2,.45,"0.......0.......","0.......0...0..."),K("snare","jazzkit",2,.38,"....1.......1...","....1...2...1..."),K("ride","jazzkit",2,.34,"3..3..3..3..3..3","3..3..3..3..3.33"),
   K("bass","ebass",1,.6,"0...2...4...5...","4...2...0...4..."),K("harp","harm",2,.48,"4.....2.0.......","2...0...4.2....."),K("guitar","lgtr",2,.32,"........4.2.0...","........7...4.2."),K("piano","piano",2,.3,"..0...0...0...0.","..2...2...2...2.")],
  want:[{bass:0,ride:0},{kick:0,snare:0,ride:0,bass:0,harp:0,piano:0},{kick:1,snare:1,ride:1,bass:1,harp:1,guitar:0,piano:0},{guitar:1,bass:0,ride:0}],map:MAP(4,16,16,8,16,16,4)},
 bossa:{f:F,n:"Bossa nova (nylon guitar and flute)",bpm:132,lo:120,hi:144,hz:55,tun:MAJ7,prog:[0,5,7,4],scn:SV,
  d:"Soft Brazilian bossa: nylon guitar on the syncopated pattern, a flute melody, a round bass on 1 and the and of 2, and a rim and shaker. Style only.",
  kit:[K("rim","dmach",2,.35,"..6..6....6..6..","..6..6...6..6..."),K("shaker","hat",4,.22,"x.xxx.xxx.xxx.xx","x.xxx.xxx.xxx.xx"),K("kick","dmach",2,.45,"0......0........","0......0....0..."),
   K("guitar","ngtr",2,.5,"0..2..4...2..4..","0..2..4..2...4.."),K("bass","ebass",1,.5,"0......4........","0......4....2..."),K("flute","flute",3,.42,"4...2.0.....2...","0.2.4.....7.4...")],
  want:[{guitar:0},{rim:0,shaker:0,kick:0,guitar:0,bass:0},{rim:1,shaker:1,kick:1,guitar:1,bass:1,flute:0},{guitar:0,flute:1}],map:MAP(4,16,16,8,16,16,4)},
 reggae:{f:F,n:"Reggae one drop",bpm:76,lo:66,hi:90,hz:55,tun:MIN7,prog:[0,6,0,6],scn:SV,
  d:"One drop reggae: the kick and rim together on beat 3, the clean guitar skank on the off-beats, a deep electric bass line, an organ bubble and a melodica-style accordion lead. Style only.",
  kit:[K("kick","dmach",2,.6,"........0.......","........0......."),K("rim","dmach",2,.38,"........6.......","........6.....6."),K("hats","dmach",2,.24,"3.3.3.3.3.3.3.3.","3.3.3.3.3.3.3.33"),
   K("skank","egtr",2,.32,"....4.......4...","....4.......4.4."),K("bass","ebass",1,.66,"0...0.2.....4.2.","0.....2.4...2..."),K("organ","organ",2,.24,"..2...2...2...2.","..2.2...2.2...2."),K("lead","accord",3,.36,"0.2.4.......2...","4...2...0.......")],
  want:[{skank:0,bass:0},{kick:0,rim:0,hats:0,skank:0,bass:0,organ:0},{kick:1,rim:1,hats:1,skank:1,bass:1,organ:1,lead:0},{bass:1,skank:0}],map:MAP(4,16,16,8,16,16,4)},
 rock:{f:F,n:"Rock band (lead guitar)",bpm:120,lo:100,hi:140,hz:55,tun:MIN7,prog:[0,0,6,4],scn:SV,
  d:"A straight rock band: power chords, a singing lead guitar solo line, an eighth-note electric bass and a big drum-machine kit. Style only.",
  kit:[K("kick","dmach",2,.75,"0.......0.0.....","0.....0.0.0....."),K("snare","dmach",2,.6,"....2.......2...","....2.......2.22"),K("hats","dmach",2,.32,"3.3.3.3.3.3.3.3.","3.3.3.3.3.3.3.4."),
   K("chords","rockgtr",1,.42,"0.......0...4...","0...0...6...4..."),K("bass","ebass",1,.58,"0.0.0.0.0.0.0.0.","0.0.0.0.6.6.4.4."),K("lead","lgtr",2,.4,"0...2...4.....2.","7.....4.....2...","4.2.0...........")],
  want:[{chords:0},{kick:0,snare:0,hats:0,chords:0,bass:0},{kick:1,snare:1,hats:1,chords:1,bass:1,lead:0},{bass:0,lead:1}],map:MAP(4,16,16,8,16,16,4),mo:{lead:"sweep"}},
 bluegrass:{f:F,n:"Bluegrass (banjo and fiddle)",bpm:120,lo:100,hi:150,hz:55,tun:MAJ7,prog:[0,5,7,0],scn:SV,
  d:"Fast bluegrass: banjo rolls, fiddle lines, a nylon guitar boom-chick, upright bass on 1 and 3 and a brushed train beat. Style only.",
  kit:[K("banjo","banjo",2,.42,"0.2.4.7.0.2.4.7.","4.2.0.2.4.7.4.2."),K("fiddle","fiddle",3,.38,"........0.2.4.2.","4.2.0.2.4...2..."),K("guitar","ngtr",2,.42,"....0.......0...","..0.0...0.0.0..."),
   K("bass","upright",1,.58,"0.......4.......","0...2...4...2..."),K("train","jazzkit",2,.3,"1.1.2.1.1.1.2.1.","1121112111211121")],
  want:[{banjo:0},{banjo:0,guitar:0,bass:0,train:0},{banjo:1,fiddle:0,guitar:1,bass:1,train:1},{fiddle:1,guitar:0,bass:0}],map:MAP(4,16,16,8,16,16,4),mo:{fiddle:"sweep"}},
 calypso:{f:F,n:"Calypso (steel drums)",bpm:108,lo:96,hi:124,hz:55,tun:MAJ7,prog:[0,7,0,7],scn:SV,
  d:"Sunny calypso: steel drum melody and strum-chords, a bouncing electric bass, a clean guitar on the off-beats and a light kit with shaker. Style only.",
  kit:[K("kick","dmach",2,.55,"0..0....0..0....","0..0....0..0..0."),K("snare","dmach",2,.38,"....6.......6...","....6..6....6..."),K("shaker","hat",4,.22,"xxxxxxxxxxxxxxxx","xxxxxxxxxxxxxxxx"),
   K("bass","ebass",1,.58,"0..4..0.4..0..4.","0..4..2.4..0..2."),K("guitar","egtr",2,.28,"..2...2...2...2.","..2.2...2.2...2."),K("steel","steel",3,.48,"0.2.4...2.4.7...","7.4.2.0.2...0...","0.0.2.2.4.4.2.2.")],
  want:[{steel:2,shaker:0},{kick:0,snare:0,shaker:0,bass:0,guitar:0,steel:2},{kick:1,snare:1,shaker:1,bass:1,guitar:1,steel:0},{steel:1,bass:0}],map:MAP(4,16,16,8,16,16,4),mo:{steel:"pingpong"}},
 swingclar:{f:F,n:"Swing band (clarinet and muted trumpet)",bpm:140,lo:110,hi:180,hz:55,feel:"swing",tun:MAJ7,prog:[0,5,7,4],scn:SV,
  d:"A small swing band: clarinet on the melody, muted trumpet answering, jazz guitar on every beat, a walking upright bass and the brush kit. Style only.",
  kit:[K("ride","jazzkit",2,.4,"3...3.3.3...3.3.","3...3.343...3.33"),K("brush","jazzkit",2,.32,"..1...1...1...1.","..1.2..1..1.2.1."),K("bass","upright",1,.6,"0...1...2...4...","4...2...1...0..."),
   K("guitar","jgtr",2,.36,"0...0...0...0...","0...0...0...0..."),K("clarinet","clar",3,.46,"0.2.4...7.4.2...","4.2.0...2.......","7...4...2...0..."),K("trumpet","mtpt",2,.36,"........4...2...","....2.......0...")],
  want:[{bass:0,ride:0},{ride:0,brush:0,bass:0,guitar:0,clarinet:0},{ride:1,brush:1,bass:1,guitar:1,clarinet:1,trumpet:0},{clarinet:2,bass:0,guitar:0}],map:MAP(4,16,16,8,16,16,4)},
 cinematic:{f:F,n:"Cinematic cello",bpm:72,lo:60,hi:90,hz:55,tun:MIN7,prog:[0,6,2,8],scn:SV,
  d:"A slow, moving piece: solo cello on the melody, a piano answering, a warm pad, a soft heartbeat kick and timpani on the big moments. Style only.",
  kit:[K("cello","cello",1,.55,"0.......2...4...","4.......2.......","7.......4...2..."),K("piano","piano",2,.34,"0...2...4...2...","4...2...0...2..."),K("pad","pad",2,.38,"0...............","2..............."),
   K("kick","kick",0,.5,"x.......x.......","x.......x...x..."),K("timp","timp",1,.45,"0...............","0.......0...0...")],
  want:[{piano:0,pad:0},{cello:0,piano:0,pad:0},{cello:1,piano:1,pad:0,kick:0,timp:0},{cello:2,pad:0}],map:MAP(4,16,16,8,16,16,4),mo:{pad:"circle"}}
};
var G=ST&&ST.genres;
if(G){Object.keys(NG).forEach(function(k){G[k]=NG[k]});
 var sel=$("#smGenre");if(sel){var h='',fg='';Object.keys(G).forEach(function(k){if(G[k].f!==fg){if(fg)h+='</optgroup>';fg=G[k].f;h+='<optgroup label="'+esc(fg)+'">'}h+='<option value="'+k+'">'+esc(G[k].n)+' · '+G[k].bpm+'</option>'});sel.innerHTML=h+'</optgroup>';
  /* a saved pick of one of these starters comes back (the studio forgot it because it loaded before this file) */
  try{var j=lsGet("mbstudiomode1"),o=j&&JSON.parse(j);if(o&&NG[o.genre]&&ST.state.genre!==o.genre){ST.state.genre=o.genre;try{ST.persist()}catch(e){}}}catch(e){}
  sel.value=ST.state.genre;try{ST.info()}catch(e){}}
 /* these starters sit in A: set the key as the starter loads, before it starts to play */
 var pend=0,ap=MB.applySetup;
 if(ap)MB.applySetup=function(o){if(pend&&o){o.rootHz=pend}pend=0;return ap.apply(this,arguments)};
 var ld=$("#smLoad");if(ld){ld.addEventListener("click",function(){var g=G[$("#smGenre").value];pend=g&&NG[$("#smGenre").value]&&g.hz?g.hz:0},true);
  ld.addEventListener("click",function(){pend=0;var k=ST.state.genre,g=G[k];if(!g||!NG[k])return;try{$("#rootHz").value=S.rootHz}catch(e){}
   if(g.mo&&g.kit)g.kit.forEach(function(q,i){var tr=S.tracks[i];if(tr&&g.mo[q.n]&&X.apply8d){tr.mo=g.mo[q.n];X.apply8d(tr)}});try{MB.save()}catch(e){}})}}

/* rebuild the menus that list voices */
var av=$("#addVoice");if(av){var cur=av.value;av.innerHTML=Object.keys(X.VOICES).filter(function(k){return k!=="eq"}).map(function(k){return'<option value="'+k+'">'+esc(X.VOICES[k])+'</option>'}).join("")+'<option value="eq">Equation voice</option>';av.value=cur||av.options[0].value}
try{MB.build()}catch(e){}

/* ================= instrument shelf: tap to hear, then add it as a track ================= */
var ORDER=[["Horns and reeds",["asax","tsax","clar","flute","tpt","mtpt","harm","accord"]],["Strings",["cello","egtr","jgtr","ngtr","lgtr","banjo"]],["Bass",["ebass","slap"]],["Percussion",["steel"]]];
/* a short phrase in each instrument's own range: root, third, fifth, octave, back to the fifth */
var PHR=[[0,1,.32],[.36,1.25,.32],[.72,1.5,.32],[1.08,2,.6],[1.8,1.5,.5]];
function hear(k){var I=INS[k],a=null;try{a=MB.ensureAudio?MB.ensureAudio():X.ac()}catch(e){}if(!a)return;var m=X.master&&X.master();if(!m)return;
 var g=a.createGain();g.gain.value=1.6;g.connect(m);if(X.rv)X.rv.tap(g,X.rv.forVoice(k));var tr={gain:g},base=I.lo*Math.pow(2,Math.floor(Math.log2(Math.sqrt(I.lo*I.hi)/I.lo))),t0=a.currentTime+.08,bass=k==="ebass"||k==="slap";
 PHR.forEach(function(q){I.play(tr,t0+q[0],base*q[1],.72,q[2],0)});setTimeout(function(){try{g.disconnect()}catch(e){}},4000)}
var pick=lsGet("mbins1")||"asax";if(!INS[pick])pick="asax";
var box=$("#insShelf");
if(box){box.className="bar";box.style.display="block";
 box.innerHTML='<b style="display:block;margin-bottom:4px">Real instruments</b><div class="msg" style="font-size:14px;margin:0 0 8px">Sax, clarinet, trumpet, guitars, basses and more, each built from a model of the real instrument (no recordings). Tap one to hear it, then add it as a track. They are also in every track\'s instrument menu, as Song beats leads, and in the Live band starters.</div>'+
  ORDER.map(function(gp){return'<div style="font-size:13px;margin:6px 0 4px;opacity:.8">'+esc(gp[0])+'</div><div style="display:flex;flex-wrap:wrap;gap:6px">'+gp[1].map(function(k){return'<button type="button" data-ins="'+k+'" style="min-height:44px">'+esc(INS[k].n)+'</button>'}).join("")+'</div>'}).join("")+
  '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px"><button type="button" class="pri" id="insAdd" style="min-height:44px"></button><span class="msg" id="insSay" style="font-size:14px;margin:0"></span></div>';
 var paint=function(){Array.prototype.forEach.call(box.querySelectorAll("[data-ins]"),function(b){b.classList.toggle("sel",b.getAttribute("data-ins")===pick)});$("#insAdd").textContent="+ Add "+INS[pick].n+" as a track";$("#insSay").textContent=INS[pick].d.charAt(0).toUpperCase()+INS[pick].d.slice(1)+"."};
 box.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-ins]");if(b){pick=b.getAttribute("data-ins");try{localStorage.setItem("mbins1",pick)}catch(x){}paint();hear(pick);return}
  if(e.target.id==="insAdd"){var av=$("#addVoice"),ab=$("#addBtn");if(av&&ab){av.value=pick;ab.click();try{MB.msg(INS[pick].n+" added as the last track. Tap its steps to write a part, or change its notes.")}catch(x){}}}});
 paint()}
root.__mbInstruments={voices:Object.keys(INS),starters:Object.keys(NG)};
})(typeof window!=="undefined"?window:globalThis);
