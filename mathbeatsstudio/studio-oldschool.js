/* Math Beats Studio: old school hip hop and R&B (added Dec 17, 2026)
   1. Record scratches: a "record" made here from tones (a sung "ahh" and a horn chord), then moved back and forth
      the way a DJ's hand moves vinyl, with the crossfader cutting the sound in and out. Eight scratches:
      baby, chirp, transformer, scribble, tear, flare, record stop, and the stab played straight.
   2. Beatbox: mouth drums built from tones and breath noise (boots kick, pf snare, ts hats, inward K snare,
      tongue click, crash) and a hummed beatbox bass that follows the notes.
   3. Drum machine (80s style): boom kick, snare, big snare, metal hats, cowbell, rim, clap and toms.
   4. Rock guitar power chords for rap rock, and a vinyl crackle bed.
   5. Eight starters in the Studio genre menu, all in E minor with piano: boom bap, beatbox jam, rap rock,
      electro, slow jam, new jack swing, 90s R&B and Scratch school.
   Artists are named for style only: no recordings, samples, beats, words or voices of any artist are used.
   Every sound is built here from tones and noise. Runs on top of studio.html through window.__mb.ext, after
   studio-orchestra.js. Offline, no outside files. Saves on this device only (every call wrapped in try/catch). */
(function(){
"use strict";
var MB=window.__mb,ST=window.__mbStudio;if(!MB||!MB.ext||!MB.S)return;
var X=MB.ext,S=MB.S;
function $(q){return document.querySelector(q)}
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function A(){return X.ac()}
function out(tr,n,pan){X.out(tr,n,pan)}
function pan2(a,v,dst){if(a.createStereoPanner){var p=a.createStereoPanner();p.pan.value=v;p.connect(dst);return p}return dst}
function vel01(v){return Math.max(.05,Math.min(1,v||.6))}
var crunchC=null;function crunch(){if(crunchC)return crunchC;var n=2048,c=new Float32Array(n);for(var i=0;i<n;i++){var x=i/(n-1)*2-1;c[i]=Math.tanh(5*x)*.85}crunchC=c;return c}
/* buffers made here are kept per audio engine (a save makes its own engine) */
var cache={ac:null,m:{}};function memo(k,mk){var a=A();if(cache.ac!==a){cache.ac=a;cache.m={}}if(!cache.m[k])cache.m[k]=mk(a);return cache.m[k]}
function buf(a,d){var b=a.createBuffer(1,d.length,a.sampleRate);b.getChannelData(0).set(d);return b}
function noiseSrc(a){var s=a.createBufferSource();s.buffer=X.noise();return s}
function burst(tr,t,type,fq,q,lv,att,len,pan,f2){var a=A(),s=noiseSrc(a),bp=a.createBiquadFilter();bp.type=type;bp.frequency.setValueAtTime(fq,t);if(f2)bp.frequency.linearRampToValueAtTime(f2,t+len);bp.Q.value=q;
 var g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(lv,t+att);g.gain.exponentialRampToValueAtTime(.001,t+att+len);s.connect(bp);bp.connect(g);out(tr,g,pan||0);s.start(t,Math.random()*1.5);s.stop(t+att+len+.05);return g}
function tone(tr,t,type,f1,f2,glide,lv,len,pan){var a=A(),o=a.createOscillator();o.type=type;o.frequency.setValueAtTime(f1,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+glide);
 var g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(lv,t+.002);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g);out(tr,g,pan||0);o.start(t);o.stop(t+len+.05);return g}

/* ================= record scratches ================= */
/* the "record": a sung ahh (harmonics shaped by the mouth's vowel peaks, a little vibrato) or a horn chord.
   Made once per pitch, sample by sample. Nothing recorded. */
function recMaterial(a,kind,f0){return memo("rec"+kind+":"+Math.round(f0),function(){
 var sr=a.sampleRate,n=Math.floor(sr*.9),d=new Float32Array(n),pk=0,i,h;
 if(kind===0){var F=[[730,80,1],[1090,100,.5],[2440,140,.22],[3400,220,.08]],H=[],ph=[];
  for(h=1;h*f0<6000;h++){var fr=h*f0,w=0;F.forEach(function(q){w+=q[2]/(1+Math.pow((fr-q[0])/q[1],2))});H.push(w/Math.sqrt(h));ph.push(Math.random()*6.28)}
  var acc=0;for(i=0;i<n;i++){var t=i/sr,env=Math.min(1,t/.012)*(t>.62?Math.max(0,1-(t-.62)/.28):1),fi=f0*(1+.012*Math.sin(6.28*5.6*t))*(1-.03*Math.max(0,t-.5));
   acc+=6.2831853*fi/sr;var s=0;for(h=0;h<H.length;h++)s+=H[h]*Math.sin((h+1)*acc+ph[h]);s+=.04*(Math.random()*2-1);d[i]=s*env;if(Math.abs(d[i])>pk)pk=Math.abs(d[i])}}
 else{var R=[1,1.4983,2,2.5198],ac2=[0,0,0,0];
  for(i=0;i<n;i++){var t2=i/sr,e2=Math.min(1,t2/.008)*Math.exp(-t2*3.2),s2=0;
   for(var r=0;r<4;r++){ac2[r]+=6.2831853*f0*R[r]/sr;for(h=1;h*f0*R[r]<5000;h++)s2+=Math.sin(h*ac2[r])/h*(h<4?1:.6)}d[i]=s2*e2;if(Math.abs(d[i])>pk)pk=Math.abs(d[i])}}
 for(i=0;i<n;i++)d[i]=d[i]/(pk||1)*.9;return d})}
/* hand moves: speed of the record (1 = normal) and the crossfader (1 open, 0 shut) at u = 0..1 through the scratch */
var SCR=[
 {n:"baby",hold:2,v:function(u,V){return V*Math.sin(6.2832*u)},g:function(){return 1}},
 {n:"chirp",hold:2,v:function(u,V){return V*Math.sin(6.2832*u)},g:function(u){return u<.3||(u>.62&&u<.86)?1:0}},
 {n:"transformer",hold:4,v:function(u,V){return V*.8*Math.sin(6.2832*u)},g:function(u){return Math.floor(u*14)%2===0?1:0}},
 {n:"scribble",hold:2,v:function(u,V){return V*.55*Math.sin(6.2832*9*u)+.15},g:function(){return 1}},
 {n:"tear",hold:2,v:function(u,V){return u<.5?V*Math.abs(Math.sin(12.566*u)):-V*1.1*Math.sin(6.2832*(u-.5))},g:function(){return 1}},
 {n:"flare",hold:4,v:function(u,V){return V*.8*Math.sin(6.2832*u)},g:function(u){return(u>.16&&u<.21)||(u>.3&&u<.35)||(u>.66&&u<.71)?0:1}},
 {n:"record stop",hold:4,v:function(u){return Math.max(0,1-u*1.05)},g:function(){return 1}},
 {n:"stab",hold:2,v:function(){return 1},g:function(u){return u<.92?1:0}}];
function scratchBuf(a,type,f0,T){return memo("scr"+type+":"+Math.round(f0)+":"+Math.round(T*1000),function(){
 var sr=a.sampleRate,n=Math.ceil(T*sr),o=new Float32Array(n),src=recMaterial(a,type===7||type===4?1:0,f0),L=src.length,q=SCR[type];
 var V=Math.min(3,.22*Math.PI/T),p=.015*sr,g=0,k=1-Math.exp(-1/(.0015*sr)),lpz=0;
 for(var i=0;i<n;i++){var u=i/n,v=q.v(u,V);p+=v;g+=(q.g(u)-g)*k;
  var j=Math.floor(p),fr=p-j,s=j>=0&&j+1<L?src[j]*(1-fr)+src[j+1]*fr:0;
  var y=s*Math.tanh(1.6*Math.abs(v))+.012*(Math.random()*2-1)*Math.min(1,Math.abs(v));
  lpz+=(y-lpz)*.55;o[i]=lpz*g}
 var fadeN=Math.min(n,Math.floor(.004*sr));for(var z=0;z<fadeN;z++)o[n-1-z]*=z/fadeN;
 return buf(a,o)})}
function vScratch(tr,t,f,m,deg,sd){var a=A(),type=((deg%8)+8)%8,f0=f||200;while(f0>280)f0/=2;while(f0<140)f0*=2;
 var T=(sd||.17)*SCR[type].hold,s=a.createBufferSource();s.buffer=scratchBuf(a,type,f0,T);
 var hp=a.createBiquadFilter();hp.type="highpass";hp.frequency.value=220;var pk=a.createBiquadFilter();pk.type="peaking";pk.frequency.value=2600;pk.gain.value=4;
 var g=a.createGain();g.gain.value=.75*(.6+.4*m);s.connect(hp);hp.connect(pk);pk.connect(g);out(tr,g,.12);s.start(t);return f0}

/* ================= beatbox ================= */
/* mouth sounds through a mouth-shaped filter: 0 boots kick, 1 pf snare, 2 ts hat, 3 open tsss, 4 inward K snare,
   5 tongue click, 6 pssh crash. A little random in every hit, like a person. */
function mouth(tr,pan){var a=A(),m=a.createBiquadFilter();m.type="peaking";m.frequency.value=1150;m.gain.value=4;m.Q.value=.9;var lp=a.createBiquadFilter();lp.type="lowpass";lp.frequency.value=9500;
 m.connect(lp);var g=a.createGain();g.gain.value=1;lp.connect(g);out(tr,g,pan||0);return{n:m,tr:{gain:m}}}
function vBeatbox(tr,t,f,m,deg,sd){var a=A(),d=((deg%7)+7)%7,h=.88+.24*Math.random(),M=mouth(tr,d===2||d===3?.1:0).tr;t+=Math.random()*.006;
 if(d===0){tone(M,t,"sine",105,52,.07,.95*h,.17+.08*m);burst(M,t,"lowpass",900,.7,.5*h,.001,.018);burst(M,t,"bandpass",320,1.2,.25*h,.002,.03)}
 else if(d===1){burst(M,t,"lowpass",700,.6,.35*h,.001,.012);burst(M,t+.008,"bandpass",1900,.8,.62*h,.003,.1+.05*m);tone(M,t+.004,"triangle",230,160,.04,.22*h,.05)}
 else if(d===2){burst(M,t,"highpass",5200,.7,.3*h,.001,.03+.015*m);burst(M,t,"bandpass",7200,1.5,.15*h,.001,.025)}
 else if(d===3){burst(M,t,"highpass",5600,.7,.26*h,.006,.22+.12*m);burst(M,t,"peaking",8200,1,.1*h,.006,.2)}
 else if(d===4){burst(M,t,"bandpass",2600,2.2,.55*h,.012,.1+.04*m,0,4300);burst(M,t,"highpass",3000,.7,.2*h,.001,.01)}
 else if(d===5){tone(M,t,"sine",1500,1100,.012,.35*h,.025);burst(M,t,"bandpass",3500,3,.2*h,.001,.008)}
 else{burst(M,t,"bandpass",5200,.5,.3*h,.004,.45+.2*m)}
 return 180}
/* hummed beatbox bass: a low hum with a nasal "mmm" peak, a small scoop up into each note and a soft vibrato */
function vHum(tr,t,f,vel,dur,pan){var a=A();vel=vel01(vel);while(f>200)f/=2;while(f<55)f*=2;dur=Math.max(.06,dur||.3);var end=t+.02+dur+.09,pk=.2*(.5+vel);
 var lp=a.createBiquadFilter();lp.type="lowpass";lp.frequency.value=700;var ns=a.createBiquadFilter();ns.type="peaking";ns.frequency.value=260;ns.Q.value=3;ns.gain.value=7;
 var g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+.02);g.gain.setValueAtTime(pk*.85,t+.02+dur);g.gain.linearRampToValueAtTime(0,end);
 var vib=a.createOscillator();vib.frequency.value=5;var vg=a.createGain();vg.gain.value=6;vib.connect(vg);
 [["sawtooth",.5],["sine",.9]].forEach(function(q){var o=a.createOscillator();o.type=q[0];o.frequency.setValueAtTime(f*.97,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);vg.connect(o.detune);var og=a.createGain();og.gain.value=q[1];o.connect(og);og.connect(lp);o.start(t);o.stop(end+.05)});
 lp.connect(ns);ns.connect(g);out(tr,g,pan||0);vib.start(t);vib.stop(end+.05);return f}

/* ================= 80s style drum machine ================= */
/* 0 boom kick, 1 snare, 2 big snare, 3 closed hat, 4 open hat, 5 cowbell, 6 rim, 7 clap, 8 low tom, 9 high tom */
var METAL=[205.3,304.4,369.6,522.7,540,800];
function metal(tr,t,len,lv,pan){var a=A(),bp=a.createBiquadFilter();bp.type="bandpass";bp.frequency.value=10000;bp.Q.value=.9;var hp=a.createBiquadFilter();hp.type="highpass";hp.frequency.value=7000;
 var g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(lv,t+.001);g.gain.exponentialRampToValueAtTime(.001,t+len);bp.connect(hp);hp.connect(g);out(tr,g,pan);
 METAL.forEach(function(fq){var o=a.createOscillator();o.type="square";o.frequency.value=fq*1.6;o.connect(bp);o.start(t);o.stop(t+len+.05)})}
function vDrumMachine(tr,t,f,m,deg,sd){var a=A(),d=((deg%10)+10)%10;
 if(d===0){var o=a.createOscillator();o.type="sine";o.frequency.setValueAtTime(118,t);o.frequency.exponentialRampToValueAtTime(48,t+.09);var pre=a.createGain();pre.gain.value=1.5;var ws=a.createWaveShaper();ws.curve=crunch();
  var g=a.createGain(),len=.42+.38*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.62,t+.002);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(pre);pre.connect(ws);ws.connect(g);out(tr,g,0);o.start(t);o.stop(t+len+.05);
  tone(tr,t,"square",900,200,.004,.12,.008);return 48}
 if(d===1||d===2){var big=d===2;tone(tr,t,"triangle",190,170,.05,big?.42:.34,.1);tone(tr,t,"triangle",330,300,.05,.18,.06);
  var sn=burst(tr,t,"highpass",1300,.7,big?.62:.48,.001,big?.2+.1*m:.15+.08*m);
  if(big){[0,.011,.022].forEach(function(dt){burst(tr,t+dt,"bandpass",1250,1.4,.38,.001,dt<.02?.012:.25)});burst(tr,t+.03,"bandpass",2600,.5,.12,.02,.45)}return 190}
 if(d===3||d===4){metal(tr,t,d===4?.32+.2*m:.045+.02*m,d===4?.26:.3,d===4?.22:-.18);return 8000}
 if(d===5){var bp=a.createBiquadFilter();bp.type="bandpass";bp.frequency.value=1700;bp.Q.value=.8;var cg=a.createGain();cg.gain.setValueAtTime(0,t);cg.gain.linearRampToValueAtTime(.3,t+.001);cg.gain.exponentialRampToValueAtTime(.08,t+.025);cg.gain.exponentialRampToValueAtTime(.001,t+.3);
  [540,800].forEach(function(fq){var q=a.createOscillator();q.type="square";q.frequency.value=fq;q.connect(bp);q.start(t);q.stop(t+.35)});bp.connect(cg);out(tr,cg,.3);return 540}
 if(d===6){tone(tr,t,"triangle",1700,1600,.02,.32,.03,.1);burst(tr,t,"highpass",2500,.7,.25,.001,.02,.1);return 1700}
 if(d===7){[0,.01,.021].forEach(function(dt,k){burst(tr,t+dt,"bandpass",1200,1.5,.5,.001,k<2?.01:.16+.08*m,0)});return 1200}
 var hi=d===9;tone(tr,t,"sine",hi?230:145,hi?165:98,.12,.6,.32+.15*m,hi?.25:-.25);return hi?165:98}

/* ================= rock guitar and vinyl ================= */
/* power chord: root, fifth and octave on two strings each, pushed hard into distortion, then a speaker-cabinet filter */
function vRockGtr(tr,t,f,vel,dur,pan){var a=A();vel=vel01(vel);while(f>170)f/=2;while(f<80)f*=2;dur=Math.max(.05,dur||.25);var end=t+.003+dur+.14;
 var pre=a.createGain();pre.gain.value=7;var ws=a.createWaveShaper();ws.curve=crunch();var hp=a.createBiquadFilter();hp.type="highpass";hp.frequency.value=90;
 var mid=a.createBiquadFilter();mid.type="peaking";mid.frequency.value=750;mid.gain.value=3;var lp=a.createBiquadFilter();lp.type="lowpass";lp.frequency.value=3800;lp.Q.value=.8;
 var g=a.createGain(),pk=.1*(.6+vel);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+.003);g.gain.setValueAtTime(pk*.8,t+.003+dur);g.gain.linearRampToValueAtTime(0,end);
 [1,1.4983,2].forEach(function(r,k){[-7,7].forEach(function(dc,j){var o=a.createOscillator();o.type="sawtooth";o.frequency.value=f*r;o.detune.value=dc;var og=a.createGain();og.gain.value=.3;o.connect(og);og.connect(pre);o.start(t+k*.004);o.stop(end+.05)})});
 pre.connect(ws);ws.connect(hp);hp.connect(mid);mid.connect(lp);lp.connect(g);out(tr,g,pan||0);return f}
/* vinyl crackle: soft hiss with random pops, one bar long */
function vVinyl(tr,t,f,m,deg,sd){var a=A(),T=(sd||.17)*16;var b=memo("vinyl:"+Math.round(T*100),function(a){var sr=a.sampleRate,n=Math.ceil(T*sr),d=new Float32Array(n),lp=0;
  for(var i=0;i<n;i++){lp+=((Math.random()*2-1)-lp)*.25;d[i]=lp*.05}
  var pops=Math.floor(T*7);for(var k=0;k<pops;k++){var at=Math.floor(Math.random()*(n-200)),big=Math.random()<.15?1:.35,sg=Math.random()<.5?-1:1;for(var j=0;j<40;j++)d[at+j]+=sg*big*.6*Math.exp(-j/6)*(j%2?-.4:1)}
  return buf(a,d)});
 var s=a.createBufferSource();s.buffer=b;var g=a.createGain();g.gain.value=.5*(.5+.5*m);s.connect(g);out(tr,g,0);s.start(t);return 1000}

/* ---------- register the sounds with the studio ---------- */
function grid(fn,hold){return function(tr,t,f,m,deg,sd){return fn(tr,t,f,.42+.45*m,sd*hold,0,deg)}}
var NEW={
 scratch:{n:"Record scratch",fn:vScratch,oct:2,vol:.55,A:[[8,12,14],[1,0,2]],d:"a DJ scratch on a record made here (a sung ahh or a horn chord, nothing recorded): step note 0 baby, 1 chirp, 2 transformer, 3 scribble, 4 tear, 5 flare, 6 record stop, 7 the stab played straight; the equation sets how loud each scratch is"},
 beatbox:{n:"Beatbox",fn:vBeatbox,oct:2,vol:.6,A:[[0,4,6,8,10,12,14],[0,1,2,0,2,1,3]],d:"mouth drums built from tones and breath: step note 0 boots kick, 1 pf snare, 2 ts hat, 3 open tsss, 4 inward K snare, 5 tongue click, 6 pssh crash"},
 humbass:{n:"Beatbox bass (hum)",fn:grid(vHum,2.5),oct:1,vol:.6,A:[[0,3,6,10],[0,0,2,4]],d:"a hummed beatbox bass: a low mmm with a nasal peak, a small scoop up into each note and a soft vibrato; the step note sets the pitch"},
 dmach:{n:"Drum machine (80s)",fn:vDrumMachine,oct:2,vol:.6,A:[[0,4,7,8,10,12],[0,1,3,0,0,1]],d:"an 80s-style drum machine built from tones: step note 0 boom kick, 1 snare, 2 big snare, 3 closed hat, 4 open hat, 5 cowbell, 6 rim, 7 clap, 8 low tom, 9 high tom; the equation sets how long each hit rings"},
 rockgtr:{n:"Rock guitar (power chord)",fn:grid(vRockGtr,2),oct:1,vol:.5,A:[[0,6,12,14],[0,0,3,4]],d:"a distorted power chord (root, fifth and octave on doubled strings) through a speaker-cabinet filter, for rap rock"},
 vinyl:{n:"Vinyl crackle",fn:vVinyl,oct:2,vol:.4,A:[[0],[0]],d:"soft record hiss with random pops, one bar per hit, for that old record feel"}
};
Object.keys(NEW).forEach(function(k){var v=NEW[k];X.SMV[k]=v.fn;X.VOICES[k]=v.n;X.VDESC[k]=v.d;X.VPAT[k]={oct:v.oct,vol:v.vol,A:X.P(v.A[0],v.A[1])}});
if(X.KEEP){X.KEEP.rockgtr={n:"Rock guitar",f:vRockGtr,roll:.01};X.KEEP.humbass={n:"Beatbox bass (hum)",f:vHum,roll:.01}}

/* ================= new starters (Studio genre menu) ================= */
function K(n,v,oct,vol,a,b,c,eq){return{n:n,v:v,eq:eq||"wave",oct:oct,vol:vol,a:a,b:b,c:c}}
function MAP(a,b,c,d,e,f,g){var n=["Intro","Verse","Chorus","Bridge","Verse 2","Chorus 2","Outro"];return[[n[0],0,a],[n[1],1,b],[n[2],2,c],[n[3],3,d],[n[4],1,e],[n[5],2,f],[n[6],0,g]]}
var MIN7="Just minor scale (7 stations)",F="Old school hip hop and R&B",SV=["Intro","Verse","Chorus","Bridge"],EM=41.2;
var NG={
 oldschool:{f:F,n:"Old school boom bap",bpm:86,lo:80,hi:96,hz:EM,feel:"swing",tun:MIN7,prog:[0,6,2,8],scn:SV,
  d:"A head-nod beat in E minor: a booming drum-machine kick, a big snare on 2 and 4, swung hats, a moody piano loop, an 808 bass, vinyl crackle and record scratches at the end of each line. Every sound is built here.",
  kit:[K("kick","dmach",2,.7,"0......0..0.....","0......0..0...0."),K("snare","dmach",2,.55,"....2.......2...","....2.......2.1."),K("hats","dmach",2,.4,"3.3.3.3.3.3.3.3.","3.3.3.3.3.3.4.3."),
   K("piano","piano",2,.42,"0..2..4...2..0..","4..2..0...2..4.."),K("bass","b808",1,.55,"0......0..0.....","0......0..0...4."),K("scratch","scratch",2,.5,"..............0.","........1...2...","0...3...1.1.4..."),K("vinyl","vinyl",2,.35,"0...............","0...............")],
  want:[{piano:0,vinyl:0,scratch:0},{kick:0,snare:0,hats:0,piano:0,bass:0,vinyl:0},{kick:1,snare:1,hats:1,piano:1,bass:1,scratch:1,vinyl:0},{kick:0,piano:1,scratch:2,vinyl:0}],map:MAP(4,16,16,8,16,16,4),mo:{scratch:"sweep"}},
 bbjam:{f:F,n:"Beatbox jam",bpm:86,lo:76,hi:100,hz:EM,tun:MIN7,prog:[0,6,2,8],scn:SV,
  d:"A whole beat from a mouth: boots kick, pf and inward K snares, ts hats and a hummed bass, with record scratches and a piano. The street-corner feel of mid-80s beatboxing, in style only.",
  kit:[K("boots","beatbox",2,.62,"0...1...0.0.1...","0...4...0.0.1.0."),K("hats","beatbox",2,.4,"..2...2...2...2.","2.2.2.2.2.2.2.3."),K("clicks","beatbox",2,.35,"......5.......5.","......5...5...6."),
   K("hum","humbass",1,.6,"0..0..2...0..4..","0..0..2...4..2.."),K("piano","piano",2,.36,"0.......4.......","4...2...0......."),K("scratch","scratch",2,.48,"............0.1.","0...2.......4...","3.......5.......")],
  want:[{boots:0,piano:0},{boots:0,hats:0,hum:0},{boots:1,hats:1,clicks:0,hum:1,piano:1,scratch:0},{hats:0,scratch:1,clicks:1,piano:0}],map:MAP(4,16,16,8,16,16,4)},
 raprock:{f:F,n:"Rap rock (mid-80s style)",bpm:86,lo:80,hi:112,hz:EM,tun:MIN7,prog:[0,0,6,4],scn:SV,
  d:"Hard drum-machine drums with power-chord guitar stabs, scratches and a piano. The loud, stripped-down feel of mid-80s rap rock (the era Run DMC is known for), in style only: no recordings, beats, words or voices of any artist.",
  kit:[K("kick","dmach",2,.75,"0.......0.0.....","0.....0.0.0....."),K("snare","dmach",2,.6,"....2.......2...","....2.......2.22"),K("hats","dmach",2,.36,"3.3.3.3.3.3.3.3.","3.3.3.3.3.3.3.4."),
   K("guitar","rockgtr",1,.5,"0.....0.....3.4.","0..0..2.0...4.3."),K("bass","b808",1,.5,"0.......0.0.....","0.....0.0.0....."),K("scratch","scratch",2,.5,"............0.1.","0...2.......4...","5.......6......."),K("piano","piano",2,.34,"0...........4...","4.......2.......")],
  want:[{guitar:0,piano:0},{kick:0,snare:0,hats:0,bass:0,scratch:0},{kick:1,snare:1,hats:1,guitar:1,bass:1,scratch:1,piano:0},{kick:0,scratch:2,piano:1}],map:MAP(4,16,16,8,16,16,4),mo:{guitar:"sweep"}},
 electro:{f:F,n:"Electro bounce (early 80s style)",bpm:108,lo:100,hi:128,hz:EM,tun:MIN7,prog:[0,6,2,8],scn:SV,
  d:"Early-80s electro: a drum machine with cowbell and handclaps, an 808 bass, a synth line, orchestra hits, a piano part and scratches. Style only.",
  kit:[K("kick","dmach",2,.7,"0.....0...0.0...","0.....0.0...0..."),K("clap","dmach",2,.5,"....7.......7...","....7.......7.77"),K("hats","dmach",2,.32,"3.33.3.33.3.33.3","3333333333333334"),K("bell","dmach",2,.3,"..5...5.5...5...","..5...5.5...5.5."),
   K("bass","b808",1,.55,"0..0..0.2..0..4.","0..0..0.2..4..2."),K("synth","lead",3,.26,"0.2.4.2.0.2.4.7.","7.4.2.0.2.4.2.0."),K("hit","ohit",2,.35,"0...............","0.........0....."),K("piano","piano",3,.32,"4.......2.......","0...2...4......."),K("scratch","scratch",2,.45,"........3.......","3.......3...1.1.")],
  want:[{kick:0,hats:0,bell:0},{kick:0,clap:0,hats:0,bell:0,bass:0,piano:0},{kick:1,clap:1,hats:1,bell:1,bass:1,synth:0,hit:0,piano:0,scratch:0},{synth:1,hit:1,scratch:1}],map:MAP(4,16,16,8,16,16,4),mo:{synth:"pingpong"}},
 slowjam:{f:F,n:"Slow jam R&B",bpm:70,lo:60,hi:80,hz:EM,tun:MIN7,prog:[0,6,2,8],scn:SV,
  d:"A late-night slow jam: soft kick, rimshots, light hats, warm electric piano chords, a piano answering on top, a pad and a round bass. Style only.",
  kit:[K("kick","dmach",2,.6,"0.......0..0....","0.......0..0..0."),K("rim","dmach",2,.38,"....6.......6...","....6.......6.6."),K("hats","dmach",2,.26,"3.3.3.3.3.3.3.3.","3.333.3.3.333.4."),
   K("keys","epiano",2,.42,"0.....2.....4...","4.....2...0....."),K("piano","piano",3,.32,"..4...2...0...2.","..7...4...2...0."),K("pad","pad",2,.4,"0...............","2..............."),K("bass","b808",1,.5,"0.......4.....2.","0.......4...2...")],
  want:[{keys:0,pad:0},{kick:0,rim:0,hats:0,keys:0,bass:0},{kick:1,rim:1,hats:1,keys:1,piano:0,pad:0,bass:1},{keys:0,piano:1,pad:0}],map:MAP(4,16,16,8,16,16,4),mo:{pad:"circle"}},
 newjack:{f:F,n:"New jack swing (late 80s style)",bpm:100,lo:94,hi:112,hz:EM,feel:"swing",tun:MIN7,prog:[0,6,2,8],scn:SV,
  d:"Swung drum-machine drums with a big snare and handclaps, organ and piano stabs, orchestra hits, a bouncing bass and a scratch at the turn. Style only.",
  kit:[K("kick","dmach",2,.7,"0..0..0...0.0...","0..0..0...0...0."),K("snare","dmach",2,.55,"....2.......2...","....2.......2..2"),K("clap","dmach",2,.4,"....7.......7...","....7.......7.77"),K("hats","dmach",2,.32,"3.3.3.3.3.3.3.3.","3.3.3.3.3.3.4.3."),
   K("organ","organ",2,.34,"0.0...0.2.2...2.","4.4...2.0.0...0."),K("piano","piano",3,.34,"..4...4...2...0.","..2...2...4...7."),K("hit","ohit",2,.32,"0.........0.....","0..............."),K("bass","b808",1,.52,"0..0..0...4.2...","0..0..0...2.4..."),K("scratch","scratch",2,.42,"............1...","....0.......2...")],
  want:[{organ:0,hit:0},{kick:0,snare:0,hats:0,bass:0,piano:0},{kick:1,snare:1,clap:1,hats:1,organ:0,piano:1,hit:1,bass:1,scratch:0},{organ:1,scratch:1,clap:0}],map:MAP(4,16,16,8,16,16,4)},
 rnb90:{f:F,n:"90s R&B groove",bpm:86,lo:80,hi:96,hz:EM,tun:MIN7,prog:[0,6,2,8],scn:SV,
  d:"A smooth 90s-style R&B groove in the 86 BPM pocket: a punchy kick, a crisp snare with rim ghosts, busy hats, electric piano, piano, strings and an 808 bass. Style only.",
  kit:[K("kick","dmach",2,.7,"0.....0.0.......","0.....0.0..0...."),K("snare","dmach",2,.5,"....1.......1...","....1.......1..."),K("rim","dmach",2,.28,"..6.....6.....6.","..6..6..6.....6."),K("hats","dmach",2,.3,"3.333.3.3.333.3.","3.333.3.3.333.4."),
   K("keys","epiano",2,.4,"0...2...4...2...","4...2...0......."),K("piano","piano",3,.32,"0.2.4.....2.0...","4.2.0.....2.4..."),K("strings","strings",2,.36,"0.......2.......","4.......2......."),K("bass","b808",1,.55,"0.....0.4.......","0.....0.2...4..."),K("vinyl","vinyl",2,.25,"0...............","0...............")],
  want:[{keys:0,strings:0,vinyl:0},{kick:0,snare:0,rim:0,hats:0,keys:0,bass:0},{kick:1,snare:1,rim:1,hats:1,keys:1,piano:0,strings:0,bass:1},{keys:0,piano:1,strings:1,vinyl:0}],map:MAP(4,16,16,8,16,16,4),mo:{strings:"circle"}},
 scratchschool:{f:F,n:"Scratch school (learn the scratches)",bpm:86,lo:70,hi:100,hz:EM,tun:MIN7,prog:[0,6,2,8],scn:["Baby","Chirp","Transformer","Tear, flare and stop"],
  d:"A simple beat with piano where each part teaches one scratch, twice per bar: baby, then chirp, then transformer, then tear, flare and a record stop. Change the step notes on the scratch tracks to try the others.",
  kit:[K("kick","dmach",2,.65,"0.......0.0.....","0.......0.0....."),K("snare","dmach",2,.5,"....2.......2...","....2.......2..."),K("hats","dmach",2,.32,"3.3.3.3.3.3.3.3.","3.3.3.3.3.3.3.3."),K("piano","piano",2,.34,"0.......4.......","2.......0......."),
   K("scratch","scratch",2,.55,"0.......0.......","1.......1.......","2.......2......."),K("scratch 2","scratch",2,.5,"4.......5...6...","3...3...3...3...")],
  want:[{kick:0,snare:0,hats:0,piano:0,scratch:0},{kick:0,snare:0,hats:0,piano:0,scratch:1},{kick:0,snare:0,hats:0,piano:1,scratch:2},{kick:0,snare:0,hats:0,piano:1,"scratch 2":0}],
  map:[["Baby",0,4],["Chirp",1,4],["Transformer",2,4],["Tear, flare and stop",3,4]]}
};

var G=ST&&ST.genres;
if(G){Object.keys(NG).forEach(function(k){G[k]=NG[k]});
 var sel=$("#smGenre");if(sel){var h='',f='';Object.keys(G).forEach(function(k){if(G[k].f!==f){if(f)h+='</optgroup>';f=G[k].f;h+='<optgroup label="'+esc(f)+'">'}h+='<option value="'+k+'">'+esc(G[k].n)+' · '+G[k].bpm+'</option>'});sel.innerHTML=h+'</optgroup>';
  /* a saved pick of one of these starters comes back (the studio forgot it because it loaded before this file) */
  try{var j=lsGet("mbstudiomode1"),o=j&&JSON.parse(j);if(o&&NG[o.genre]&&ST.state.genre!==o.genre){ST.state.genre=o.genre;try{ST.persist()}catch(e){}}}catch(e){}
  sel.value=ST.state.genre;try{ST.info()}catch(e){}}
 /* these starters sit in E minor: set the key as the starter loads, before it starts to play */
 var pend=0,ap=MB.applySetup;
 if(ap)MB.applySetup=function(o){if(pend&&o){o.rootHz=pend}pend=0;return ap.apply(this,arguments)};
 var ld=$("#smLoad");if(ld){ld.addEventListener("click",function(){var g=G[$("#smGenre").value];pend=g&&g.hz?g.hz:0},true);
  ld.addEventListener("click",function(){pend=0;var k=ST.state.genre,g=G[k];if(!g||!NG[k])return;try{$("#rootHz").value=S.rootHz}catch(e){}
   if(g.mo&&g.kit)g.kit.forEach(function(q,i){var tr=S.tracks[i];if(tr&&g.mo[q.n]&&X.apply8d){tr.mo=g.mo[q.n];X.apply8d(tr)}});try{MB.save()}catch(e){}})}}

/* rebuild the menus that list voices */
var av=$("#addVoice");if(av){var cur=av.value;av.innerHTML=Object.keys(X.VOICES).filter(function(k){return k!=="eq"}).map(function(k){return'<option value="'+k+'">'+esc(X.VOICES[k])+'</option>'}).join("")+'<option value="eq">Equation voice</option>';av.value=cur||av.options[0].value}
try{MB.build()}catch(e){}
window.__mbOldSchool={voices:Object.keys(NEW),starters:Object.keys(NG),scratches:SCR.map(function(q){return q.n})};
})();
