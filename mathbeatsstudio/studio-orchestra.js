/* Math Beats Studio: orchestra, new feels, moving sound and song length (added Dec 13, 2026)
   1. Orchestra sounds: strings, brass, timpani, choir and an orchestra hit, plus new feel sounds: upright bass,
      a jazz brush kit, an 808 bass, trap hats with rolls, a hardcore kick, a warm pad, a singing bowl, a strummed
      guitar, a fiddle and an organ. Every sound is built here from tones and noise. No recordings or samples.
   2. New starters in the Studio genre menu: jazz, moody trap, hardcore, new age, an old-school ballad, a country
      story-song, and four orchestra + beat starters. Artists are named for style only: no melodies, words,
      samples or voices of any artist are used.
   3. Moving sound: each track can sweep left and right, ping-pong on the beat, or circle around your head.
      Risers, drop hits, fall-aways, swooshes and high sparkles can be placed on any part of the song, or set to
      Auto. All of it plays live and goes into WAV and MP3 saves. Best on headphones.
   4. Song length: fit the song to a length, halve or double a part. Parts are cut or repeated on whole 4-bar
      lines, so the tempo and pitch never change.
   Runs on top of studio.html through window.__mb.ext and the window.__mbFx hook. Offline, no outside files.
   Saves on this device only (localStorage, every call wrapped in try/catch). */
(function(){
"use strict";
var MB=window.__mb,ST=window.__mbStudio;if(!MB||!MB.ext||!MB.S)return;
var X=MB.ext,S=MB.S,KEY="mborch1";
function $(q){return document.querySelector(q)}
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function A(){return X.ac()}
function out(tr,n,pan){X.out(tr,n,pan)}
function pan2(a,v,dst){if(a.createStereoPanner){var p=a.createStereoPanner();p.pan.value=v;p.connect(dst);return p}return dst}
var hardC=null;function hardCurve(){if(hardC)return hardC;var n=2048,c=new Float32Array(n);for(var i=0;i<n;i++){var x=i/(n-1)*2-1;c[i]=Math.tanh(7*x)*.9}hardC=c;return c}
function vel01(v){return Math.max(.05,Math.min(1,v||.6))}

/* ================= orchestra sounds ================= */
/* strings: three bowed-string tones a few cents apart, spread across the stereo field, a slow bow attack,
   vibrato that grows in, and a filter that keeps the bright edge gentle. vel 0..1, dur = how long it is held */
function vStrings(tr,t,f,vel,dur,pan){var a=A();vel=vel01(vel);dur=Math.max(.1,dur||.6);
 var sh=tr&&tr.tight,att=sh?.03:.08+.16*(1-vel),rel=sh?.12:.5,end=t+att+dur+rel,pk=.07*(.55+vel);
 var lp=a.createBiquadFilter();lp.type="lowpass";lp.Q.value=.6;lp.frequency.setValueAtTime(Math.min(11000,f*(2.5+4*vel)+500),t);
 var g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+att);g.gain.setValueAtTime(pk,t+att+dur);g.gain.linearRampToValueAtTime(0,end);
 var vib=a.createOscillator();vib.frequency.value=5.3;var vg=a.createGain();vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(10,t+Math.min(.7,att+dur*.6));vib.connect(vg);
 [-12,0,12].forEach(function(dc,k){var o=a.createOscillator();o.type="sawtooth";o.frequency.value=f;o.detune.value=dc;vg.connect(o.detune);
  var pg=a.createGain();pg.gain.value=k===1?.5:.38;o.connect(pg);pg.connect(pan2(a,(k-1)*.5,lp));o.start(t);o.stop(end+.05)});
 lp.connect(g);out(tr,g,pan||0);vib.start(t);vib.stop(end+.05);return f}
/* brass: two horn tones with a lip "scoop" up into the note and a filter that opens with the breath */
function vBrass(tr,t,f,vel,dur,pan){var a=A();vel=vel01(vel);dur=Math.max(.08,dur||.4);
 var att=.035+.03*(1-vel),rel=.2,end=t+att+dur+rel,pk=.09*(.5+vel);
 var lp=a.createBiquadFilter();lp.type="lowpass";lp.Q.value=1.2;lp.frequency.setValueAtTime(f*1.3,t);lp.frequency.linearRampToValueAtTime(Math.min(10000,f*(3+5*vel)),t+att+.03);lp.frequency.setTargetAtTime(Math.min(8000,f*(2+2.5*vel)),t+att+.05,.15);
 var g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+att);g.gain.setTargetAtTime(pk*.8,t+att,.12);g.gain.setValueAtTime(pk*.8,t+att+dur);g.gain.linearRampToValueAtTime(0,end);
 [[-6,"sawtooth",.55],[6,"square",.25]].forEach(function(q){var o=a.createOscillator();o.type=q[1];o.frequency.value=f;o.detune.setValueAtTime(q[0]-35,t);o.detune.linearRampToValueAtTime(q[0],t+.06);var og=a.createGain();og.gain.value=q[2];o.connect(og);og.connect(lp);o.start(t);o.stop(end+.05)});
 lp.connect(g);out(tr,g,pan||0);return f}
/* timpani: a struck drum skin. A low partial and its nearly-in-tune overtones, a soft felt mallet thump,
   and a pitch that settles a hair after the hit */
function vTimp(tr,t,f,vel,dur,pan){var a=A();vel=vel01(vel);while(f>190)f/=2;while(f<70)f*=2;
 var g=a.createGain();g.gain.value=.5*vel;
 [[1,1],[1.5,.42],[1.98,.3],[2.44,.16]].forEach(function(q){var o=a.createOscillator();o.type="sine";o.frequency.setValueAtTime(f*q[0]*1.02,t);o.frequency.exponentialRampToValueAtTime(f*q[0],t+.12);
  var og=a.createGain();og.gain.setValueAtTime(0,t);og.gain.linearRampToValueAtTime(q[1],t+.004);og.gain.setTargetAtTime(0,t+.01,(.75+.4*vel)/q[0]);o.connect(og);og.connect(g);o.start(t);o.stop(t+3.2)});
 var n=a.createBufferSource();n.buffer=X.noise();var lp=a.createBiquadFilter();lp.type="lowpass";lp.frequency.value=700;var ng=a.createGain();ng.gain.setValueAtTime(.35,t);ng.gain.exponentialRampToValueAtTime(.001,t+.06);n.connect(lp);lp.connect(ng);ng.connect(g);n.start(t);n.stop(t+.08);
 out(tr,g,pan||0);return f}
/* choir: a sung "ah" (or "oo" on odd step notes) made by sending two buzzy tones through three vowel filters */
var VOW={ah:[[730,1],[1090,.5],[2440,.22]],oo:[[300,1],[870,.3],[2240,.08]]};
function vChoir(tr,t,f,vel,dur,pan,deg){var a=A();vel=vel01(vel);dur=Math.max(.15,dur||.8);
 var att=.22+.2*(1-vel),rel=.7,end=t+att+dur+rel,pk=.2*(.55+vel),v=VOW[(deg|0)%2?"oo":"ah"];
 var g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+att);g.gain.setValueAtTime(pk,t+att+dur);g.gain.linearRampToValueAtTime(0,end);
 var mix=a.createGain();mix.gain.value=1;
 v.forEach(function(q){var bp=a.createBiquadFilter();bp.type="bandpass";bp.frequency.value=q[0];bp.Q.value=q[0]/90;var bg=a.createGain();bg.gain.value=q[1]*3;mix.connect(bp);bp.connect(bg);bg.connect(g)});
 var vib=a.createOscillator();vib.frequency.value=4.8;var vg=a.createGain();vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(14,t+att+.3);vib.connect(vg);
 [-8,8].forEach(function(dc,k){var o=a.createOscillator();o.type="sawtooth";o.frequency.value=f;o.detune.value=dc;vg.connect(o.detune);var og=a.createGain();og.gain.value=.5;o.connect(og);og.connect(pan2(a,k?.35:-.35,mix));o.start(t);o.stop(end+.05)});
 out(tr,g,pan||0);vib.start(t);vib.stop(end+.05);return f}
/* orchestra hit: brass and strings together on the note, its fifth and its octave, cut short, with a snap */
function vOhit(tr,t,f,m,deg,sd){var a=A();[1,1.5,2].forEach(function(r,k){vBrass(tr,t,f*r,.85,.12,(k-1)*.3);vStrings(tr,t+.003,f*r,.9,.1,(1-k)*.3)});
 var n=a.createBufferSource();n.buffer=X.noise();var hp=a.createBiquadFilter();hp.type="highpass";hp.frequency.value=2500;var ng=a.createGain();ng.gain.setValueAtTime(.25,t);ng.gain.exponentialRampToValueAtTime(.001,t+.12);n.connect(hp);hp.connect(ng);out(tr,ng,0);n.start(t);n.stop(t+.15);
 vTimp(tr,t,f/2,.8);return f}

/* ================= new feel sounds ================= */
/* upright bass: a plucked low string with a wooden thump, as in jazz and old-school ballads */
function vUpright(tr,t,f,vel,dur,pan){var a=A();vel=vel01(vel);dur=Math.max(.15,dur||.4);var end=t+Math.max(.7,dur)+.4;
 var g=a.createGain(),pk=.5*vel;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+.006);g.gain.setTargetAtTime(pk*.35,t+.01,.12);g.gain.setTargetAtTime(0,t+Math.max(.3,dur),.12);
 var lp=a.createBiquadFilter();lp.type="lowpass";lp.frequency.setValueAtTime(Math.min(2400,f*8),t);lp.frequency.exponentialRampToValueAtTime(Math.max(200,f*3),t+.3);
 var o=a.createOscillator();o.type="triangle";o.frequency.setValueAtTime(f*1.015,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);
 var o2=a.createOscillator();o2.type="sine";o2.frequency.value=f;var g2=a.createGain();g2.gain.value=.8;o2.connect(g2);
 o.connect(lp);g2.connect(lp);lp.connect(g);
 var n=a.createBufferSource();n.buffer=X.noise();var nb=a.createBiquadFilter();nb.type="lowpass";nb.frequency.value=380;var ng=a.createGain();ng.gain.setValueAtTime(.3*vel,t);ng.gain.exponentialRampToValueAtTime(.001,t+.04);n.connect(nb);nb.connect(ng);ng.connect(g);
 out(tr,g,pan||0);o.start(t);o2.start(t);o.stop(end);o2.stop(end);n.start(t);n.stop(t+.05);return f}
/* jazz brush kit, one track: step note 0 soft kick, 1 brush tap, 2 brush swish, 3 ride cymbal, 4 ride bell */
var RIDE=[1,1.483,1.652,2.131,2.718,3.074];
function cymbal(tr,t,base,len,lvl,pan){var a=A(),bp=a.createBiquadFilter();bp.type="bandpass";bp.frequency.value=7200;bp.Q.value=.8;var hp=a.createBiquadFilter();hp.type="highpass";hp.frequency.value=5200;
 var g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(lvl,t+.002);g.gain.setTargetAtTime(0,t+.01,len*.3);
 RIDE.forEach(function(r){var o=a.createOscillator();o.type="square";o.frequency.value=base*r;o.connect(bp);o.start(t);o.stop(t+len*1.6)});bp.connect(hp);hp.connect(g);out(tr,g,pan);
 var n=a.createBufferSource();n.buffer=X.noise();var nh=a.createBiquadFilter();nh.type="highpass";nh.frequency.value=8000;var ng=a.createGain();ng.gain.setValueAtTime(lvl*.6,t);ng.gain.setTargetAtTime(0,t+.005,len*.15);n.connect(nh);nh.connect(ng);out(tr,ng,pan);n.start(t);n.stop(t+len)}
function vJazz(tr,t,f,m,deg){var a=A(),d=((deg%5)+5)%5;
 if(d===0){var o=a.createOscillator(),g=a.createGain();o.type="sine";o.frequency.setValueAtTime(95,t);o.frequency.exponentialRampToValueAtTime(50,t+.09);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.7,t+.004);g.gain.exponentialRampToValueAtTime(.001,t+.25+.1*m);o.connect(g);out(tr,g,0);o.start(t);o.stop(t+.4);return 50}
 if(d===1||d===2){var sw=d===2,n=a.createBufferSource();n.buffer=X.noise();var bp=a.createBiquadFilter();bp.type="bandpass";bp.frequency.value=sw?3200:2600;bp.Q.value=sw?.5:.9;
  var ng=a.createGain(),len=sw?.28+.15*m:.07+.04*m;ng.gain.setValueAtTime(0,t);ng.gain.linearRampToValueAtTime(sw?.22:.42,t+(sw?.07:.002));ng.gain.exponentialRampToValueAtTime(.001,t+len);n.connect(bp);bp.connect(ng);out(tr,ng,sw?-.2:.1);n.start(t);n.stop(t+len+.05);return sw?3200:2600}
 cymbal(tr,t,d===4?410:330,d===4?1.3:.9+.6*m,d===4?.09:.06,.3);
 if(d===4){[1,2.4,3.9].forEach(function(r){var o=a.createOscillator(),og=a.createGain();o.frequency.value=880*r;og.gain.setValueAtTime(.05/r,t);og.gain.exponentialRampToValueAtTime(.0005,t+.9);o.connect(og);out(tr,og,.3);o.start(t);o.stop(t+1)})}
 return d===4?880:330}
/* 808 bass: a long low boom that drops into its note, lightly driven so it shows up on small speakers */
function v808(tr,t,f,vel,dur,pan){var a=A();vel=vel01(vel);dur=Math.max(.2,dur||.8);while(f>110)f/=2;
 var o=a.createOscillator();o.type="sine";o.frequency.setValueAtTime(f*2.2,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);
 var pre=a.createGain();pre.gain.value=1.6;var ws=a.createWaveShaper();ws.curve=X.sat();var lp=a.createBiquadFilter();lp.type="lowpass";lp.frequency.value=900;
 var g=a.createGain(),pk=.62*vel,end=t+dur+(tr&&tr.tight?.12:.35);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+.004);g.gain.setTargetAtTime(pk*.55,t+.02,.3);g.gain.setValueAtTime(pk*.55*Math.exp(-(dur-.02)/.3),t+dur);g.gain.linearRampToValueAtTime(0,end);
 o.connect(pre);pre.connect(ws);ws.connect(lp);lp.connect(g);out(tr,g,pan||0);o.start(t);o.stop(end+.02);return f}
/* trap hats: step note 0 one hit, 1 two fast hits, 2 three (a triplet roll), 3 four (a full roll), 4 open hat */
function vTrapHat(tr,t,f,m,deg,sd){var a=A(),d=((deg%5)+5)%5,n=d===4?1:d+1,gap=(sd||.1)/n;
 for(var k=0;k<n;k++){var tt=t+k*gap,s=a.createBufferSource();s.buffer=X.noise();var hp=a.createBiquadFilter();hp.type="highpass";hp.frequency.value=d===4?6500:8200+m*1500;
  var g=a.createGain(),lv=(k===0?.42:.3)*(d>0&&d<4?.9:1);g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(lv,tt+.001);g.gain.exponentialRampToValueAtTime(.001,tt+(d===4?.32:.035));
  s.connect(hp);hp.connect(g);out(tr,g,n>1?(k%2?.25:-.25):.12);s.start(tt);s.stop(tt+(d===4?.4:.06))}
 return 8200}
/* hardcore kick: a hard distorted kick that starts high and slams down. Step note 2 or higher adds a long
   ringing tail, as in hardcore and gabber */
function vHkick(tr,t,f,m,deg){var a=A(),tail=deg>=2,o=a.createOscillator();o.type="sine";o.frequency.setValueAtTime(420,t);o.frequency.exponentialRampToValueAtTime(130,t+.03);o.frequency.exponentialRampToValueAtTime(48,t+.14);
 var pre=a.createGain();pre.gain.value=6;var ws=a.createWaveShaper();ws.curve=hardCurve();var lp=a.createBiquadFilter();lp.type="lowpass";lp.frequency.value=5200;
 var g=a.createGain(),len=tail?.55+.25*m:.24+.1*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.42,t+.002);g.gain.setValueAtTime(.38,t+len*.55);g.gain.exponentialRampToValueAtTime(.001,t+len);
 o.connect(pre);pre.connect(ws);ws.connect(lp);lp.connect(g);out(tr,g,0);o.start(t);o.stop(t+len+.05);return 48}
/* warm pad: soft tones a few cents apart with an octave below, a slow swell and a long fade (new age, ballads) */
function vPad(tr,t,f,vel,dur,pan){var a=A();vel=vel01(vel);dur=Math.max(.3,dur||1.5);var att=.6+.5*(1-vel),rel=1.6,end=t+att+dur+rel,pk=.08*(.6+vel);
 var lp=a.createBiquadFilter();lp.type="lowpass";lp.Q.value=.7;lp.frequency.value=Math.min(4000,f*4+400);
 var lfo=a.createOscillator();lfo.frequency.value=.18;var lg=a.createGain();lg.gain.value=Math.min(900,f*1.2);lfo.connect(lg);lg.connect(lp.frequency);
 var g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+att);g.gain.setValueAtTime(pk,t+att+dur);g.gain.linearRampToValueAtTime(0,end);
 [[1,-7,"triangle",.5],[1,7,"triangle",.5],[.5,0,"sine",.6]].forEach(function(q,k){var o=a.createOscillator();o.type=q[2];o.frequency.value=f*q[0];o.detune.value=q[1];var og=a.createGain();og.gain.value=q[3];o.connect(og);og.connect(pan2(a,k===2?0:(k?.4:-.4),lp));o.start(t);o.stop(end+.05)});
 lp.connect(g);out(tr,g,pan||0);lfo.start(t);lfo.stop(end+.05);return f}
/* singing bowl: a metal bowl's out-of-tune overtones, each made of two tones a little apart so they beat slowly */
function vBowl(tr,t,f,vel,dur,pan){var a=A();vel=vel01(vel);while(f>700)f/=2;while(f<220)f*=2;var g=a.createGain();g.gain.value=.12*vel;
 [[1,1],[2.76,.45],[5.4,.2],[8.9,.08]].forEach(function(q){[0,1.3].forEach(function(b,k){var o=a.createOscillator();o.type="sine";o.frequency.value=f*q[0]+b;var og=a.createGain();og.gain.setValueAtTime(0,t);og.gain.linearRampToValueAtTime(q[1]*.5,t+.01);og.gain.setTargetAtTime(0,t+.02,2.4/Math.sqrt(q[0]));o.connect(og);og.connect(pan2(a,k?.3:-.3,g));o.start(t);o.stop(t+7)})});
 out(tr,g,pan||0);return f}
/* strummed guitar: the note, its fifth and two octaves picked a moment apart like a down strum */
function vStrum(tr,t,f,vel,dur,pan){var gt=X.KEEP.guitar&&X.KEEP.guitar.f;if(!gt)return f;vel=vel01(vel);
 [1,1.5,2,3].forEach(function(r,k){gt(tr,t+k*.017,f*r,vel*(1-k*.1),dur,(k-1.5)*.15)});return f}
/* fiddle: one bowed string with a quick bow attack and a wide, singing vibrato */
function vFiddle(tr,t,f,vel,dur,pan){var a=A();vel=vel01(vel);dur=Math.max(.08,dur||.4);var att=.04+.05*(1-vel),rel=.22,end=t+att+dur+rel,pk=.1*(.5+vel);
 var bd=a.createBiquadFilter();bd.type="peaking";bd.frequency.value=2900;bd.gain.value=6;bd.Q.value=1.2;var lp=a.createBiquadFilter();lp.type="lowpass";lp.frequency.value=Math.min(9000,f*7);
 var g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+att);g.gain.setValueAtTime(pk*.9,t+att+dur);g.gain.linearRampToValueAtTime(0,end);
 var vib=a.createOscillator();vib.frequency.value=5.9;var vg=a.createGain();vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(16,t+att+Math.min(.35,dur));vib.connect(vg);
 [0,5].forEach(function(dc,k){var o=a.createOscillator();o.type="sawtooth";o.frequency.value=f;o.detune.value=dc;vg.connect(o.detune);var og=a.createGain();og.gain.value=k?.3:.6;o.connect(og);og.connect(bd);o.start(t);o.stop(end+.05)});
 bd.connect(lp);lp.connect(g);out(tr,g,pan||0);vib.start(t);vib.stop(end+.05);return f}
/* organ: drawbar-style tones stacked on the note's overtones, with a slow spinning-speaker shimmer */
function vOrgan(tr,t,f,vel,dur,pan){var a=A();vel=vel01(vel);dur=Math.max(.08,dur||.5);var end=t+dur+.12,pk=.075*(.6+vel);
 var g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+.012);g.gain.setValueAtTime(pk,t+dur);g.gain.linearRampToValueAtTime(0,end);
 var tr2=a.createGain();tr2.gain.value=1;var lfo=a.createOscillator();lfo.frequency.value=5.8;var lg=a.createGain();lg.gain.value=.18;lfo.connect(lg);lg.connect(tr2.gain);
 [[1,.8],[2,.6],[3,.4],[4,.25],[6,.12],[8,.1]].forEach(function(q){if(f*q[0]>9000)return;var o=a.createOscillator();o.type="sine";o.frequency.value=f*q[0];var og=a.createGain();og.gain.value=q[1];o.connect(og);og.connect(tr2);o.start(t);o.stop(end+.02)});
 tr2.connect(g);out(tr,g,pan||0);lfo.start(t);lfo.stop(end+.02);return f}

/* ---------- register the sounds with the studio ---------- */
function grid(fn,hold){return function(tr,t,f,m,deg,sd){return fn(tr,t,f,.42+.45*m,sd*hold,0,deg)}}
var NEW={
 strings:{n:"Strings",fn:function(tr,t,f,m,deg,sd){return grid(vStrings,tr.tight?1.6:7)(tr,t,f,m,deg,sd)},oct:2,vol:.6,A:[[0,8],[0,2]],d:"a string section built from three bowed tones a few cents apart, spread left to right, with a slow bow and growing vibrato; the equation sets how hard the bow digs in"},
 brass:{n:"Brass",fn:grid(vBrass,3),oct:2,vol:.5,A:[[0,6,10,12],[0,0,0,2]],d:"a horn section: two buzzy tones with a lip scoop up into each note and a filter that opens with the breath"},
 timp:{n:"Timpani",fn:function(tr,t,f,m,deg,sd){return vTimp(tr,t,f,(.5+.45*m)*(window.__mbSongActive&&window.__mbSongActive()?.5:1))},oct:1,vol:.7,A:[[0,8],[0,0]],d:"orchestra kettle drum: a tuned skin with its nearly-in-tune overtones and a felt mallet thump; fast steps make a roll"},
 choir:{n:"Choir",fn:grid(vChoir,7),oct:2,vol:.55,A:[[0,8],[0,2]],d:"a sung choir pad made from buzzy tones through vowel filters: even step notes sing ah, odd notes sing oo"},
 ohit:{n:"Orchestra hit",fn:vOhit,oct:2,vol:.45,A:[[0,10],[0,0]],d:"brass and strings together on the note, its fifth and octave, cut short with a timpani under it"},
 upright:{n:"Upright bass",fn:grid(vUpright,2.5),oct:1,vol:.65,A:[[0,4,8,12],[0,1,2,4]],d:"a plucked upright bass: a low string with a wooden thump, for jazz walks and ballads"},
 jazzkit:{n:"Jazz brush kit",fn:vJazz,oct:2,vol:.5,A:[[0,4,6,8,12,14],[3,3,3,3,3,3]],d:"a whole brush kit on one track: step note 0 soft kick, 1 brush tap, 2 brush swish, 3 ride cymbal, 4 ride bell"},
 b808:{n:"808 bass",fn:function(tr,t,f,m,deg,sd){return grid(v808,tr.tight?1.8:6)(tr,t,f,m,deg,sd)},oct:0,vol:.7,A:[[0,6,10],[0,0,0]],d:"a long low boom that drops into its note, for trap; the step note sets the pitch"},
 traphat:{n:"Trap hats",fn:vTrapHat,oct:4,vol:.32,A:[[0,2,4,6,8,10,12,14],[0,0,0,0,0,1,0,2]],d:"trap hi-hats: step note 0 one hit, 1 two fast hits, 2 a triplet roll, 3 a full roll, 4 open hat"},
 hkick:{n:"Hardcore kick",fn:vHkick,oct:0,vol:.75,A:[[0,4,8,12],[0,0,0,2]],d:"a hard distorted kick that starts high and slams down; step note 2 or higher adds the long ringing tail"},
 pad:{n:"Warm pad",fn:grid(vPad,14),oct:2,vol:.55,A:[[0],[0]],d:"a soft, slow-swelling pad with an octave below and a gentle moving filter, for new age and ballads"},
 bowl:{n:"Singing bowl",fn:function(tr,t,f,m,deg,sd){return vBowl(tr,t,f,.5+.4*m)},oct:3,vol:.5,A:[[0],[0]],d:"a metal singing bowl: out-of-tune overtones that beat slowly as they ring for seconds"},
 strum:{n:"Strummed guitar",fn:grid(vStrum,3),oct:2,vol:.5,A:[[0,8],[0,0]],d:"a down strum: the note, its fifth and two octaves picked a moment apart on plucked strings"},
 fiddle:{n:"Fiddle",fn:grid(vFiddle,2.5),oct:3,vol:.45,A:[[0,4,8,12],[0,2,4,2]],d:"one bowed string with a quick bow and a wide, singing vibrato"},
 organ:{n:"Organ",fn:function(tr,t,f,m,deg,sd){return grid(vOrgan,tr.tight?1.4:3.5)(tr,t,f,m,deg,sd)},oct:2,vol:.45,A:[[0,8],[0,2]],d:"a drawbar-style organ built from stacked overtones, with a slow spinning-speaker shimmer"}
};
Object.keys(NEW).forEach(function(k){var v=NEW[k];X.SMV[k]=v.fn;X.VOICES[k]=v.n;X.VDESC[k]=v.d;X.VPAT[k]={oct:v.oct,vol:v.vol,A:X.P(v.A[0],v.A[1])}});
/* Song beats leads (the tempo keeper can now be strings, brass, choir, organ or fiddle) */
X.KEEP.strings={n:"Strings",f:vStrings,roll:.012};X.KEEP.brass={n:"Brass",f:vBrass,roll:.006};X.KEEP.choir={n:"Choir",f:vChoir,roll:.02};
X.KEEP.organ={n:"Organ",f:vOrgan,roll:.004};X.KEEP.fiddle={n:"Fiddle",f:vFiddle,roll:.01};

/* ================= new starters (Studio genre menu) ================= */
function K(n,v,oct,vol,a,b,c,eq){return{n:n,v:v,eq:eq||"wave",oct:oct,vol:vol,a:a,b:b,c:c}}
function V(a,b){return K("vocal","lyrics",3,.5,a,b)}
function MAP(a,b,c,d,e,f,g,verse){var n=verse?["Intro","Verse","Chorus","Bridge","Verse 2","Chorus 2","Outro"]:["Intro","Build","Drop","Breakdown","Build 2","Drop 2","Outro"];
 return[[n[0],0,a],[n[1],1,b],[n[2],2,c],[n[3],3,d],[n[4],1,e],[n[5],2,f],[n[6],0,g]]}
var MIN7="Just minor scale (7 stations)",MAJ7="Just major scale (7 stations)",MAJP="Just major pentatonic",MINP="Just minor pentatonic";
var F1="Jazz, trap, hardcore, new age, old school",F2="Orchestra + beats";
var SV=["Intro","Verse","Chorus","Bridge"],SD=["Intro","Build","Drop","Breakdown"];
var NG={
 jazz:{f:F1,n:"Jazz swing",bpm:120,lo:90,hi:180,feel:"swing",tun:MIN7,prog:[0,6,2,8],scn:SV,
  d:"Brushes and a ride cymbal in the swung spang-a-lang pattern, a walking upright bass, electric piano chords on the off-beats and a horn line. Style only.",
  kit:[K("ride","jazzkit",2,.42,"3...3.3.3...3.3.","3...3.343...3.33"),K("brush","jazzkit",2,.36,"2.......2.......","..1.2..1..1.2.1."),K("kick","jazzkit",2,.45,"0.......0.......","0.....0...0....."),
   K("bass","upright",1,.62,"0...1...2...4...","4...2...1...0..."),K("keys","epiano",2,.4,"..0.....2..0....","0.....2...4....."),K("horns","brass",2,.32,"0.2.4...2.......","4...2.0........."),V("0.2.4...2.0.....","4...2...0.......")],
  want:[{ride:0,bass:0},{ride:0,brush:0,bass:0,keys:0},{ride:1,brush:1,kick:0,bass:1,keys:1,horns:0,vocal:0},{keys:0,bass:2,ride:2}],map:MAP(8,16,16,8,16,16,8,true),mo:{horns:"sweep",ride:"sweep"}},
 moodtrap:{f:F1,n:"Moody trap (dark R&B-rap style)",bpm:140,lo:130,hi:160,tun:MIN7,prog:[0,6,2,8],scn:SD,
  d:"Late-night, spacious trap: a long 808 boom, a snare on beat 3, hats with fast rolls, a sad piano and a warm pad. The kind of mood Drake is known for, in style only: no melodies, words, samples or voice of any artist.",
  kit:[K("808","b808",0,.7,"0.....0...0.....","0.....0.2.0...4."),K("kick","kick",0,.75,"x.....x...x.....","x.....x...x..x.."),K("snare","clap",2,.5,"........o.......","........o.....o."),
   K("hats","traphat",4,.3,"0.0.0.0.0.1.0.2.","0.0.1.0.0.0.3.0."),K("keys","piano",2,.38,"0.....4.....2...","2.....0.....4..."),K("pad","pad",2,.4,"0...............","2..............."),V("0...2...4.2.....","4...2...0.......")],
  want:[{pad:0,keys:0},{pad:0,keys:0,hats:0},{"808":0,kick:0,snare:0,hats:1,keys:0,pad:0,vocal:0},{pad:0,keys:1,"808":2}],map:MAP(8,8,16,8,8,16,8),mo:{hats:"pingpong",pad:"circle"}},
 hardcore:{f:F1,n:"Hardcore (gabber-style)",bpm:175,lo:160,hi:200,tun:MIN7,prog:[0,6,2,8],scn:SD,
  d:"A hard distorted kick on every beat with a ringing tail, off-beat hats, a supersaw lead and a fast rave piano. Style only.",
  kit:[K("kick","hkick",0,.75,"x...x...x...x...","x...x...x...o..."),K("clap","clap",2,.45,"....x.......x...","....x.......x..x"),K("hats","hat",4,.3,"..o...o...o...o.","xxo.xxo.xxo.xxo."),
   K("lead","lead",3,.3,"0..0..2.0..4..2.","4..4..2.0..2..0."),K("piano","piano",3,.38,"0.2.4.2.0.2.4.2.","4.2.0.2.4.2.0.2."),K("strings","strings",2,.42,"0...............","2.......4......."),V("0.0.2...4.2.0...","4.4.2...0.......")],
  want:[{strings:0,piano:0},{kick:0,hats:0,piano:0,strings:0},{kick:1,clap:0,hats:1,lead:0,piano:1,vocal:0},{strings:1,piano:0}],map:MAP(8,8,16,8,8,16,8),mo:{lead:"sweep",strings:"circle"}},
 newage:{f:F1,n:"New age calm",bpm:70,lo:56,hi:84,tun:MAJP,prog:[0,0,4,5],scn:["Opening","Drift","Glow","Still"],
  d:"No drums: a singing bowl, a slow warm pad that circles your head, rolling harp, music-box chimes and a soft choir. Made for calm and focus.",
  kit:[K("bowl","bowl",3,.45,"0...............","4..............."),K("pad","pad",2,.5,"0...............","2..............."),K("harp","harp",2,.42,"0.2.4.7.4.2.....","4.2.0.2.4.7....."),
   K("chime","mbox",3,.3,"........4...2...","4.......2.....0."),K("choir","choir",2,.4,"0...............","2..............."),K("low","upright",0,.4,"0...............","0.......4.......")],
  want:[{bowl:0,pad:0},{bowl:0,pad:0,harp:0,low:0},{pad:1,harp:1,chime:0,choir:0,low:0},{bowl:1,pad:0}],map:[["Opening",0,8],["Drift",1,16],["Glow",2,16],["Still",3,8],["Glow 2",2,16],["Closing",0,8]],mo:{pad:"circle",chime:"spiral",harp:"sweep",choir:"circle"}},
 ballad:{f:F1,n:"Old-school ballad (70s and 80s style)",bpm:76,lo:60,hi:92,tun:MAJ7,prog:[0,5,7,4],scn:SV,
  d:"A big piano ballad: piano chords, a strummed guitar, warm strings that swell in the chorus, an organ under it, bass and brushes. The feel of Neil Diamond and Kenny Rogers era ballads, in style only: no melodies, words or voices of any artist.",
  kit:[K("piano","piano",2,.45,"0...2...4...2...","0.2.4.2.0.2.4.2."),K("strum","strum",2,.38,"0.......0...0...","0...0...0...0.0."),K("strings","strings",2,.45,"0.......2.......","4.......2......."),
   K("organ","organ",2,.3,"0...............","2.......0......."),K("bass","upright",1,.55,"0.......4.......","0...0...4...2..."),K("brush","jazzkit",2,.36,"0...1...0...1...","0..01...0...1.2."),V("0.2.4...2.......","4...2...0.......")],
  want:[{piano:0},{piano:0,strum:0,bass:0,brush:0,vocal:0},{piano:1,strum:1,strings:0,organ:0,bass:1,brush:1,vocal:0},{piano:0,strings:1}],map:MAP(4,16,16,8,16,16,8,true),mo:{strings:"circle",strum:"sweep"}},
 story:{f:F1,n:"Country story-song (old-school style)",bpm:100,lo:84,hi:120,tun:MAJ7,prog:[0,5,7,4],scn:SV,
  d:"A storyteller's groove: a boom-chick strum, a bass walking root to fifth, a brushed train beat and fiddle lines between the words. The feel of Kenny Rogers era country story-songs, in style only.",
  kit:[K("bass","upright",1,.58,"0.......4.......","0...2...4...2..."),K("strum","strum",2,.38,"....0.......0...","..0.0...0.0.0..."),K("train","jazzkit",2,.34,"1.1.2.1.1.1.2.1.","1121112111211121"),
   K("kick","jazzkit",2,.4,"0.......0.......","0.......0...0..."),K("fiddle","fiddle",3,.38,"........0.2.4.2.","4.2.0.2.4...2..."),K("piano","piano",2,.35,"..4...4...4...4.","..4.2.4...4.2.4."),V("0.2.4...2.0.....","4.4.2...0.......")],
  want:[{strum:0,bass:0},{strum:0,bass:0,train:0,kick:0,vocal:0},{strum:1,bass:1,train:1,kick:1,fiddle:0,piano:0,vocal:0},{fiddle:1,strum:0}],map:MAP(4,16,16,8,16,16,8,true),mo:{fiddle:"sweep"}},
 orchedm:{f:F2,n:"Orchestral EDM (epic)",bpm:128,lo:120,hi:132,tun:MIN7,prog:[0,6,2,8],scn:SD,
  d:"Strings and choir carry the intro, timpani roll into the build, then the drop hits with four-on-the-floor kick, brass stabs, the string line and a supersaw lead. Strings circle your head.",
  kit:[K("kick","kick",0,.85,"x...x...x...x...","x...x...x...x..."),K("clap","clap",2,.5,"....x.......x...","x.x.x.x.xxxxxxxx"),K("hats","hat",4,.3,"..o...o...o...o.","xxxxxxxxxxxxxxxx"),
   K("strings","strings",2,.5,"0.......2.......","0.0.2.0.4.0.2.0."),K("brass","brass",2,.38,"0.....0...0.2...","0...0...0...0..."),K("timp","timp",1,.6,"0.......0.......","0.0.0.0.00000000"),
   K("choir","choir",2,.42,"0...............","2.......4......."),K("lead","lead",3,.28,"4.2.0.2.4...2...","0..0..2.4..2..0.")],
  want:[{strings:0,choir:0},{strings:1,timp:1,clap:1,hats:1},{kick:0,clap:0,hats:0,strings:1,brass:0,timp:0,choir:1,lead:0},{choir:0,strings:0}],map:MAP(8,8,16,8,8,16,8),mo:{strings:"circle",choir:"spiral",lead:"sweep"}},
 orchtrap:{f:F2,n:"Orchestral trap (cinematic)",bpm:140,lo:130,hi:150,tun:MIN7,prog:[0,6,2,8],scn:SD,
  d:"A dark string ostinato, an orchestra hit on the one, timpani, choir, then a heavy 808, trap hats with rolls and a half-time snare.",
  kit:[K("strings","strings",2,.42,"0.0.2.0.0.0.4.0.","0.0.2.0.3.0.2.0."),K("hit","ohit",2,.4,"0...............","0.........0....."),K("timp","timp",1,.55,"0.....0.0.......","0.0.0.0.00000000"),
   K("choir","choir",2,.4,"0...............","4.......2......."),K("808","b808",0,.68,"0.....0...0.....","0.....0.2.0...4."),K("snare","clap",2,.5,"........o.......","........o.....o."),K("hats","traphat",4,.28,"0.0.0.0.0.1.0.2.","0.0.1.0.0.0.3.0.")],
  want:[{strings:0,choir:0},{strings:0,timp:1,hit:0,hats:0},{strings:1,hit:1,timp:0,choir:1,"808":0,snare:0,hats:1},{choir:0,strings:2}],map:MAP(8,8,16,8,8,16,8),mo:{strings:"circle",hats:"pingpong",choir:"spiral"}},
 symph:{f:F2,n:"Symphonic beat (Romantic strings)",bpm:90,lo:76,hi:100,tun:MIN7,prog:[0,6,2,8],scn:SV,
  d:"Big sweeping strings and harp like a Romantic-era orchestra (think Tchaikovsky's sweep, no melodies of his), brass swells and timpani over a soft head-nod beat.",
  kit:[K("kick","kick",0,.7,"x.......x..x....","x.......x.x....."),K("clap","clap",2,.42,"....x.......x...","....x.......x..."),K("harp","harp",2,.4,"0.2.4.7.4.2.0.2.","4.2.0.2.4.7.9.7."),
   K("strings","strings",2,.5,"0.......2.......","4.......2...0..."),K("brass","brass",2,.32,"0...............","4.......2......."),K("timp","timp",1,.5,"0...............","0.......0.0.0.00"),K("choir","choir",2,.36,"0...............","2...............")],
  want:[{harp:0,strings:0},{harp:0,strings:0,kick:0,clap:0},{harp:1,strings:1,brass:1,timp:1,kick:0,clap:0,choir:0},{strings:0,choir:0}],map:MAP(8,16,16,8,16,16,8,true),mo:{strings:"circle",harp:"sweep",choir:"spiral"}},
 baroque:{f:F2,n:"Baroque ground (Pachelbel-style bass, 1680s)",bpm:96,lo:80,hi:120,tun:MAJ7,prog:[0,0,0,0],scn:SD,
  d:"The public domain ground bass pattern from Pachelbel's Canon (1680s) played twice as fast, strings a third above it, a harpsichord-like pluck and harp, over a modern beat.",
  kit:[K("ground","upright",1,.6,"0.4.5.2.3.0.3.4.","0.4.5.2.3.0.3.4."),K("strings","strings",2,.45,"2.6.7.4.5.2.5.6.","7...4...2...4..."),K("pluck","pluck",3,.34,"0242464757535464","0.2.4.2.0.2.4.2."),
   K("harp","harp",2,.36,"0.2.4.7.4.2.0...","4.2.0.2.4.7....."),K("kick","kick",0,.75,"x...x...x...x...","x...x...x...x..."),K("clap","clap",2,.45,"....x.......x...","....x.......x..."),K("hats","hat",4,.28,"..o...o...o...o.","xxxxxxxxxxxxxxxx")],
  want:[{ground:0,strings:1},{ground:0,strings:0,harp:0,hats:1},{ground:0,strings:0,pluck:0,kick:0,clap:0,hats:0},{harp:1,strings:1}],map:MAP(8,8,16,8,8,16,8),mo:{strings:"circle",harp:"sweep",pluck:"pingpong"}}
};
var G=ST&&ST.genres;
if(G){Object.keys(NG).forEach(function(k){G[k]=NG[k]});
 /* the Genre menu was built before these existed: build it again with them */
 var sel=$("#smGenre");if(sel){var h='',f='';Object.keys(G).forEach(function(k){if(G[k].f!==f){if(f)h+='</optgroup>';f=G[k].f;h+='<optgroup label="'+esc(f)+'">'}h+='<option value="'+k+'">'+esc(G[k].n)+' · '+G[k].bpm+'</option>'});sel.innerHTML=h+'</optgroup>';
  /* a saved pick of one of the new starters comes back */
  var sg=ST.state.laterGenre;/* left in place for the starter files that load after this one */
  if(sg&&NG[sg]){ST.state.genre=sg;try{ST.persist()}catch(e){}}sel.value=ST.state.genre;try{ST.info()}catch(e){}}
 /* motions that come with a starter */
 var ld=$("#smLoad");if(ld)ld.addEventListener("click",function(){var k=ST.state.genre,g=G[k];if(!g||!g.mo||!g.kit)return;
  g.kit.forEach(function(q,i){var tr=S.tracks[i];if(tr&&g.mo[q.n]){tr.mo=g.mo[q.n];X.apply8d(tr)}});try{MB.save()}catch(e){}paint()})}

/* rebuild the menus that list voices */
function voiceMenus(){var av=$("#addVoice");if(av){var cur=av.value;av.innerHTML=Object.keys(X.VOICES).filter(function(k){return k!=="eq"}).map(function(k){return'<option value="'+k+'">'+esc(X.VOICES[k])+'</option>'}).join("")+'<option value="eq">Equation voice</option>';av.value=cur||av.options[0].value}
 try{MB.build()}catch(e){}}
voiceMenus();

/* ================= moving sound ================= */
var MOS=[["still","Still"],["sweep","Sweep left and right"],["fast","Fast sweep"],["pingpong","Ping-pong on the beat"],["circle","Circle around your head"],["spiral","Spiral up and down"]];
var TAU=Math.PI*2;
function pos(mo,b,i){var th;switch(mo){
 case"sweep":return{x:2.8*Math.sin(TAU*b/8),y:0,z:-1};
 case"fast":return{x:2.8*Math.sin(TAU*b/2),y:0,z:-1};
 case"pingpong":return{x:Math.floor(b)%2?2.8:-2.8,y:0,z:-1,jump:true};
 case"circle":th=TAU*b/16+i*1.3;return{x:2.6*Math.sin(th),y:0,z:-2.6*Math.cos(th)};
 case"spiral":th=TAU*b/8+i*1.3;return{x:2.4*Math.sin(th),y:1.8*Math.sin(TAU*b/32),z:-2.4*Math.cos(th)}}
 return{x:0,y:0,z:-1}}
function motion(step,t,gbar,s16){if(step%2)return;var b=(gbar*16+s16)/4,a=A();
 S.tracks.forEach(function(tr,i){if(!X.moving(tr)||!tr.pn)return;var p=pos(tr.mo,b,i),pn=tr.pn;
  try{if(pn.positionX){var first=tr._moCtx!==a;tr._moCtx=a;
    [["positionX","x"],["positionY","y"],["positionZ","z"]].forEach(function(q){var prm=pn[q[0]];if(first||p.jump)prm.setValueAtTime(p[q[1]],t);else prm.linearRampToValueAtTime(p[q[1]],t)})}
   else if(pn.setPosition&&a.currentTime>t-.2)pn.setPosition(p.x,p.y,p.z)}catch(e){}})}
function autoMove(){var map={strings:"circle",choir:"spiral",pad:"circle",eq:"sweep",lead:"sweep",brass:"sweep",fiddle:"sweep",harp:"sweep",pluck:"pingpong",bell:"spiral",mbox:"spiral",bowl:"spiral",hat:"fast",traphat:"pingpong",perc:"pingpong",organ:"sweep",epiano:"sweep",hum:"circle",lyrics:"sweep"};
 var n=0;S.tracks.forEach(function(tr){var m=map[tr.voice]||"still";tr.mo=m;if(m!=="still")n++;X.apply8d(tr)});try{MB.save()}catch(e){}return n}

/* ================= risers, drops and swooshes ================= */
var IN_KEYS=["own","drums","groove","bass","pad","melody","riser","brk","cold","skip","classic","random"];
var OR={fxLvl:.7,auto:true,undo:null,intro:"own",ilen:0};
(function(){var j=lsGet(KEY);if(!j)return;try{var o=JSON.parse(j);if(o&&typeof o==="object"){if(typeof o.fxLvl==="number")OR.fxLvl=Math.max(0,Math.min(1,o.fxLvl));if(typeof o.auto==="boolean")OR.auto=o.auto;if(typeof o.intro==="string"&&IN_KEYS.indexOf(o.intro)>=0)OR.intro=o.intro;if(typeof o.ilen==="number"&&[0,2,4,8,16].indexOf(o.ilen)>=0)OR.ilen=o.ilen}}catch(e){}})();
function persist(){lsSet(KEY,JSON.stringify({fxLvl:OR.fxLvl,auto:OR.auto,intro:OR.intro,ilen:OR.ilen}))}
function bus(a,t,lvl){var m=X.master();if(!m)return null;var g=a.createGain();g.gain.value=lvl;g.connect(m);if(X.rv)X.rv.tap(g,S.rvFx);return g}
/* riser: white noise through a filter that sweeps from low to very high, a tone gliding up under it, and the
   whole thing moving left and right faster and faster until the drop */
function fxRise(t,dur,lvl){var a=A(),o0=bus(a,t,lvl);if(!o0)return;dur=Math.max(.5,dur);var end=t+dur;
 var dst=o0;if(a.createStereoPanner){var pn=a.createStereoPanner();pn.connect(o0);dst=pn;var lfo=a.createOscillator();lfo.frequency.setValueAtTime(.4,t);lfo.frequency.exponentialRampToValueAtTime(7,end);var lg=a.createGain();lg.gain.value=.8;lfo.connect(lg);lg.connect(pn.pan);lfo.start(t);lfo.stop(end+.1)}
 var n=a.createBufferSource();n.buffer=X.noise();n.loop=true;var bp=a.createBiquadFilter();bp.type="bandpass";bp.Q.value=1.1;bp.frequency.setValueAtTime(300,t);bp.frequency.exponentialRampToValueAtTime(10000,end);
 var g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.34,end-.02);g.gain.linearRampToValueAtTime(0,end+.02);n.connect(bp);bp.connect(g);g.connect(dst);
 var o=a.createOscillator();o.type="sawtooth";o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(1320,end);var lp=a.createBiquadFilter();lp.type="lowpass";lp.frequency.setValueAtTime(500,t);lp.frequency.exponentialRampToValueAtTime(7000,end);
 var og=a.createGain();og.gain.setValueAtTime(.0001,t);og.gain.exponentialRampToValueAtTime(.06,end-.02);og.gain.linearRampToValueAtTime(0,end+.02);o.connect(lp);lp.connect(og);og.connect(dst);
 n.start(t);n.stop(end+.1);o.start(t);o.stop(end+.1)}
/* drop hit: a deep boom that falls away and a wide crash of high noise, one side a moment after the other */
function fxHit(t,lvl){var a=A(),o0=bus(a,t,lvl);if(!o0)return;
 var o=a.createOscillator();o.type="sine";o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(36,t+.9);var g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.85,t+.005);g.gain.setTargetAtTime(0,t+.02,.45);
 var ws=a.createWaveShaper();ws.curve=X.sat();o.connect(ws);ws.connect(g);g.connect(o0);o.start(t);o.stop(t+2.4);
 [[-.7,0],[.7,.012]].forEach(function(q){var n=a.createBufferSource();n.buffer=X.noise();var hp=a.createBiquadFilter();hp.type="highpass";hp.frequency.value=3200;var ng=a.createGain(),tt=t+q[1];
  ng.gain.setValueAtTime(0,tt);ng.gain.linearRampToValueAtTime(.3,tt+.004);ng.gain.setTargetAtTime(0,tt+.01,.6);n.connect(hp);hp.connect(ng);ng.connect(pan2(a,q[0],o0));n.start(tt,q[1]*40);n.stop(tt+2.6)})}
/* fall-away: noise sweeping from high to low while it slides from right to left */
function fxFall(t,dur,lvl){var a=A(),o0=bus(a,t,lvl);if(!o0)return;var end=t+dur,dst=o0;
 if(a.createStereoPanner){var pn=a.createStereoPanner();pn.pan.setValueAtTime(.9,t);pn.pan.linearRampToValueAtTime(-.9,end);pn.connect(o0);dst=pn}
 var n=a.createBufferSource();n.buffer=X.noise();n.loop=true;var bp=a.createBiquadFilter();bp.type="bandpass";bp.Q.value=1.3;bp.frequency.setValueAtTime(9000,t);bp.frequency.exponentialRampToValueAtTime(220,end);
 var g=a.createGain();g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,end);n.connect(bp);bp.connect(g);g.connect(dst);n.start(t);n.stop(end+.05)}
/* swoosh: a breath of noise that rises and falls while it flies from your left ear to your right */
function fxSwoosh(t,dur,lvl){var a=A(),o0=bus(a,t,lvl);if(!o0)return;var end=t+dur,dst=o0;
 if(a.createStereoPanner){var pn=a.createStereoPanner();pn.pan.setValueAtTime(-1,t);pn.pan.linearRampToValueAtTime(1,end);pn.connect(o0);dst=pn}
 var n=a.createBufferSource();n.buffer=X.noise();n.loop=true;var bp=a.createBiquadFilter();bp.type="bandpass";bp.Q.value=2;bp.frequency.setValueAtTime(700,t);bp.frequency.exponentialRampToValueAtTime(3600,t+dur*.5);bp.frequency.exponentialRampToValueAtTime(700,end);
 var g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.32,t+dur*.5);g.gain.linearRampToValueAtTime(0,end);n.connect(bp);bp.connect(g);g.connect(dst);n.start(t);n.stop(end+.05)}
/* sparkle: high bell pings scattered across the left, right and middle */
function fxSparkle(t,dur,lvl){var a=A(),o0=bus(a,t,lvl);if(!o0)return;var base=S.rootHz*16;while(base>1800)base/=2;
 [1,1.5,2,2.5,3,4,3,2,1.5,2.5].forEach(function(r,k){var tt=t+dur*k/10+Math.random()*dur*.04,o=a.createOscillator();o.type="sine";o.frequency.value=base*r;var g=a.createGain();g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(.07,tt+.003);g.gain.exponentialRampToValueAtTime(.0005,tt+.55);
  o.connect(g);g.connect(pan2(a,Math.sin(k*2.1)*.9,o0));o.start(tt);o.stop(tt+.6)})}
/* the parts of the song as they play, with any effects picked for each */
function parts(){var SM=ST&&ST.state,live=S.song.filter(function(e){return e.sc>=0}),secs=SM&&SM.secs,sync=secs&&secs.length===live.length;
 if(sync)for(var i=0;i<live.length;i++)if(live[i].sc!==secs[i].sc||live[i].len!==secs[i].len){sync=false;break}
 return live.map(function(e,i){return{sc:e.sc,len:e.len,n:sync?secs[i].n:"",fx:sync?(secs[i].fx||null):null}})}
function big(p){return p.sc===2||/drop|chorus|hook|climax|finale|full|glow/i.test(p.n||"")}
function fxOf(L,i){var p=L[i],m=p.fx||{},o={rise:m.rise||0,hit:!!m.hit,fall:!!m.fall,swoosh:!!m.swoosh,sparkle:!!m.sparkle};
 if(OR.auto&&i>0){var pb=big(L[i-1]),b=big(p);
  if(b&&!pb){o.rise=Math.max(o.rise,2);o.hit=true}else if(!b&&pb)o.fall=true;else if(p.sc!==L[i-1].sc)o.swoosh=true;
  if(b&&pb)o.sparkle=true}
 return o}
function barSec(n){try{return MB.barsToSec(n)}catch(e){return n*240/S.bpm}}
function sectionFx(gbar,t){if(!S.songOn||OR.fxLvl<=0)return;var L=parts();if(!L.length)return;var tot=0;L.forEach(function(p){tot+=p.len});if(!tot)return;
 var b=gbar%tot,acc=0,i=0;for(;i<L.length;i++){if(b<acc+L[i].len)break;acc+=L[i].len}if(i>=L.length)return;var off=b-acc,lv=OR.fxLvl;
 var f=fxOf(L,i);if(off===0){if(f.hit)fxHit(t,lv);if(f.fall)fxFall(t,barSec(2),lv);if(f.swoosh)fxSwoosh(t,barSec(1),lv);if(f.sparkle)fxSparkle(t,barSec(2),lv)}
 /* a riser fills the last bars before the part it leads into (never wraps from the outro back to the intro) */
 if(i+1<L.length){var nf=fxOf(L,i+1),r=nf.rise;if(r>0){var left=L[i].len-off;if(left===Math.min(r,L[i].len))fxRise(t,barSec(left),lv)}}}
window.__mbFx=function(step,t,scene,gbar,s16,sd){motion(step,t,gbar,s16);if(s16===0)sectionFx(gbar,t)};

/* ================= song length: cut or repeat on the beat ================= */
var LENS=[4,8,12,16,24,32,48,64];
function SMs(){return ST&&ST.state}
function songSec(){var t=0;S.song.forEach(function(e){if(e.sc>=0)t+=e.len});return{bars:t,sec:barSec(t)}}
function fmt(s){var m=Math.floor(s/60),x=Math.round(s%60);if(x===60){m++;x=0}return m+":"+(x<10?"0":"")+x}
function ready(){var SM=SMs();if(!SM)return false;if(!SM.secs){try{ST.paint()}catch(e){}}return !!SM.secs}
function keep(){OR.undo=JSON.stringify(SMs().secs)}
function fitTo(sec){if(!ready())return"The song map is not ready yet.";var SM=SMs(),per=barSec(1),target=Math.max(8,Math.round(sec/per)),secs=SM.secs;keep();
 function tot(){return secs.reduce(function(a,s){return a+s.len},0)}
 var guard=0;
 while(tot()>target+2&&guard++<200){
  /* shorten the longest part to the next shorter 4-bar length that does not undershoot by much */
  var order=secs.map(function(s,i){return i}).sort(function(a,b){return secs[b].len-secs[a].len||(big(secs[a])?1:0)-(big(secs[b])?1:0)}),moved=false;
  for(var k=0;k<order.length&&!moved;k++){var s=secs[order[k]],cands=LENS.filter(function(v){return v<s.len}).reverse();
   for(var c=0;c<cands.length;c++){var nt=tot()-s.len+cands[c];if(nt>=target-4){s.len=cands[c];moved=true;break}}
   if(!moved&&cands.length&&order.length===1){s.len=cands[cands.length-1];moved=true}}
  if(!moved){/* every part is as short as it can go: take out a repeated middle part */
   var rm=-1;for(var q=secs.length-2;q>0;q--){for(var w=0;w<q;w++)if(secs[w].sc===secs[q].sc){rm=q;break}if(rm>=0)break}
   if(rm<0)break;secs.splice(rm,1)}}
 guard=0;
 while(tot()<target-2&&guard++<200){
  var bi=-1;secs.forEach(function(s,i){if(big(s)&&(bi<0||s.len<secs[bi].len))bi=i});if(bi<0)bi=Math.floor(secs.length/2);
  var s2=secs[bi],up=LENS.filter(function(v){return v>s2.len&&tot()-s2.len+v<=target+4});
  if(up.length){s2.len=up[0];continue}
  /* the part can't grow by a whole 4-bar line without overshooting: repeat the biggest part that fits */
  var fit=-1;secs.forEach(function(s,i){if(tot()+s.len<=target+4&&(fit<0||big(s)&&!big(secs[fit])||s.len>secs[fit].len))fit=i});
  if(fit<0)break;var cp=JSON.parse(JSON.stringify(secs[fit]));secs.splice(fit+1,0,cp)}
 SM.sel=[0];ST.commit();var r=songSec();
 return"Fit to "+fmt(sec)+": now "+fmt(r.sec)+" ("+r.bars+" bars). Parts were cut or repeated on whole 4-bar lines, so the tempo and pitch did not change."}
function picked(){var SM=SMs();if(!ready()||!SM.sel||!SM.sel.length)return -1;return SM.sel[0]}
function halve(){var i=picked();if(i<0)return"Turn on Studio mode and tap a part of the song first.";var s=SMs().secs[i],v=LENS.filter(function(x){return x<=s.len/2}).pop();
 if(!v){if(s.len<=2)return s.n+" is already as short as it goes.";v=Math.max(1,Math.floor(s.len/2))}keep();var was=s.len;s.len=v;ST.commit();return s.n+": "+was+" bars to "+v+". Same tempo, same pitch."}
function double(){var i=picked();if(i<0)return"Turn on Studio mode and tap a part of the song first.";var SM=SMs(),s=SM.secs[i];keep();
 if(s.len*2<=64){var was=s.len;s.len=s.len*2;ST.commit();return s.n+" now plays twice as long: "+was+" bars to "+s.len+"."}
 var cp=JSON.parse(JSON.stringify(s));SM.secs.splice(i+1,0,cp);ST.commit();return s.n+" is repeated right after itself."}
function undoLen(){if(!OR.undo||!ready())return"Nothing to undo.";SMs().secs=JSON.parse(OR.undo);OR.undo=null;SMs().sel=[0];ST.commit();return"Length put back."}

/* ================= add the orchestra to whatever is loaded ================= */
function P16(str){var a=[];for(var i=0;i<16;i++){var ch=str.charAt(i);a.push(ch==="x"?0:ch==="o"?2:/[0-9]/.test(ch)?+ch:-1)}return a}
function four(a,b){var A0=P16(a),B=b?P16(b):A0.slice(),C=A0.map(function(v,i){return i===0?(v>=0?v:0):-1});return[A0,B,C,P16("")]}
var ORCH=[{v:"strings",oct:2,vol:.45,cl:four("0.......2.......","0.0.2.0.4.0.2.0."),mo:"circle",sc:[0,1,1,0]},
 {v:"brass",oct:2,vol:.32,cl:four("0.....0...0.2...","0...0...0...0..."),mo:"sweep",sc:[-1,-1,0,-1]},
 {v:"timp",oct:1,vol:.5,cl:four("0.......0.......","0.0.0.0.00000000"),mo:"still",sc:[-1,1,0,-1]},
 {v:"choir",oct:2,vol:.38,cl:four("0...............","2.......4......."),mo:"spiral",sc:[0,-1,1,0]}];
function addOrchestra(){
 if(S.tracks.some(function(t){return t.voice==="strings"||t.voice==="choir"}))return"The orchestra is already in this beat. Each part has its own track below to change or remove.";
 var was=MB.playing();
 var o={feel:S.feel,rootHz:S.rootHz,tun:S.tun,shiftI:S.shiftI,prog:S.prog.slice(),bpm:S.bpm,bars:S.bars,song:S.song,songOn:S.songOn,scene:S.scene,eightD:S.eightD,body:S.body,
  tracks:S.tracks.map(function(t){return{eq:t.eq,voice:t.voice,oct:t.oct,vol:t.vol,clips:t.clips,mo:t.mo}}),scenes:S.scenes.map(function(r){return r.slice()})};
 o.tracks.forEach(function(q,i){MB.tkCopy(S.tracks[i],q)});MB.sgCopy(S,o);
 /* what you had keeps its reverb; the new players get theirs, in a hall if the beat was dry */
 var wet=X.rv&&X.rv.any();o.tracks.forEach(function(t,i){t.rv=S.tracks[i].rv||0});o.rv={room:wet?S.rvRoom:"hall",lvl:S.rvLvl,fx:S.rvFx};
 ORCH.forEach(function(q){o.tracks.push({eq:"wave",voice:q.v,oct:q.oct,vol:q.vol,clips:q.cl,mo:q.mo});o.scenes.forEach(function(row,s){var c=q.sc[s];row.push(c>=0?{c:c,on:true}:{c:0,on:false})})});
 try{MB.backup()}catch(e){}
 MB.applySetup(o);if(was)MB.start();
 return"Added strings, brass, timpani and choir. Strings play from the intro, timpani roll into the build, all four come in on the drop. Press Restore my setup to go back."}

/* ================= intros: how the song starts ================= */
/* Every older starter began the same way (kick, hats and the pad for 8 bars). Now each starter gets its own
   start, and the Intro picker lets you pick one, change the length, skip it, or roll a new one. */
var IN_STY={own:"Starter's own (each one different)",drums:"Drums only",groove:"Hats and shaker, no kick",bass:"Kick and bass",pad:"Pad swell, no drums",melody:"Melody alone",riser:"Build with a riser",brk:"Start on the breakdown",cold:"Cold start on the drop",skip:"Skip the intro",classic:"Classic (kick, hats, pad)",random:"Surprise me (new each time)"};
var IN_ROLL=["drums","groove","bass","pad","melody","riser","brk","cold"];
var DRUMV={kick:1,clap:1,hat:1,perc:1,brk:1,sticks:1,jazzkit:1,traphat:1,hkick:1,timp:1,ohit:1};
var BASSV={sub:1,bass:1,b808:1,upright:1};
var PADV={eq:1,pad:1,strings:1,choir:1,organ:1,bowl:1,hum:1};
function roleOf(tr){var v=tr.voice;if(DRUMV[v])return"drum";if(BASSV[v])return"bass";if(PADV[v])return"pad";if(v==="lyrics")return"vox";return"lead"}
function hasNotes(tr,c){var p=tr.clips&&tr.clips[c];return !!(p&&p.some&&p.some(function(x){return x>=0}))}
function keyOf(){return S.tracks.map(function(t){return t.voice}).join(",")}
function copy(o){return JSON.parse(JSON.stringify(o))}
var IB=null;/* what the beat had before an intro was picked: scene 0, the first part, its key */
function liveSecs(){var SM=SMs();if(!SM)return null;var live=S.song.filter(function(e){return e.sc>=0}),secs=SM.secs,ok=secs&&secs.length===live.length;
 if(ok)for(var i=0;i<live.length;i++)if(live[i].sc!==secs[i].sc||live[i].len!==secs[i].len){ok=false;break}
 if(!ok){var nm=SM.names||["Intro","Build","Drop","Breakdown"];SM.secs=live.map(function(e){return{n:nm[e.sc]||("Scene "+(e.sc+1)),sc:e.sc,len:e.len}})}
 return SM.secs}
function snap(){var secs=liveSecs();if(!secs||!secs.length||!S.scenes[0])return false;IB={s0:copy(S.scenes[0]),first:copy(secs[0]),key:keyOf(),skipped:false,rise:false,genre:ST.state.genre};return true}
function hashPick(k){var h=0;for(var i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))>>>0;return IN_ROLL[h%IN_ROLL.length]}
function rowsFor(sty){var row=S.tracks.map(function(){return{c:0,on:false}}),any=false;
 function on(i,c){var tr=S.tracks[i];if(!hasNotes(tr,c)){c=hasNotes(tr,0)?0:hasNotes(tr,1)?1:-1}if(c<0)return;row[i]={c:c,on:true};var tn=S.scenes[2]&&S.scenes[2][i]&&S.scenes[2][i].seq;if(tn&&c===0)row[i].seq=tn.slice();any=true}
 var R=S.tracks.map(roleOf),firstLead=R.indexOf("lead");
 S.tracks.forEach(function(tr,i){var r=R[i],v=tr.voice;
  if(sty==="drums"){if(r==="drum"&&v!=="timp"&&v!=="ohit")on(i,v==="hat"||v==="traphat"?1:0)}
  else if(sty==="groove"){if(v==="hat"||v==="traphat"||v==="perc"||v==="sticks"||v==="jazzkit"||v==="bell")on(i,v==="perc"?0:1)}
  else if(sty==="bass"){if(v==="kick"||v==="hkick"||r==="bass")on(i,0)}
  else if(sty==="pad"){if(r==="pad")on(i,0);else if(r==="bass")on(i,2)}
  else if(sty==="melody"){if(i===firstLead)on(i,1)}});
 if(!any&&sty==="pad"&&firstLead>=0)on(firstLead,2);
 if(!any&&sty==="melody"){var p=R.indexOf("pad");if(p>=0)on(p,0)}
 return any?row:null}
/* pick → which style really plays */
function resolve(sty){if(sty==="random"){var c=IN_ROLL[Math.floor(Math.random()*IN_ROLL.length)];if(IB&&IB.last===c)c=IN_ROLL[(IN_ROLL.indexOf(c)+1)%IN_ROLL.length];return c}
 if(sty==="own"){var g=G&&G[ST.state.genre];if(!g||g.kit)return"classic";return hashPick(ST.state.genre)}
 return sty}
function introApply(sty,len,fresh){var secs=liveSecs();if(!secs||!secs.length)return"Load a starter first, then pick an intro.";
 if(fresh||!IB||IB.key!==keyOf()){if(!snap())return"Load a starter first, then pick an intro.";secs=SMs().secs}
 /* put back what the beat had */
 S.scenes[0]=copy(IB.s0);
 if(IB.skipped)secs.unshift(copy(IB.first));else secs[0]=copy(IB.first);
 if(IB.rise&&secs[1]&&secs[1].fx){delete secs[1].fx.rise;if(!Object.keys(secs[1].fx).length)delete secs[1].fx}
 IB.skipped=false;IB.rise=false;
 var use=resolve(sty),s=secs[0],note="";IB.last=use;
 if(use==="skip"){if(secs.length>1&&s.sc===0){secs.shift();IB.skipped=true;note="No intro: the song starts on "+secs[0].n+"."}else note="This song has only one part, so the intro stays."}
 else if(use==="classic"){note="The starter's first part plays as it was made."}
 else if(use==="riser"){s.sc=1;if(!len)s.len=4;var nx=secs[1];if(nx){var f=nx.fx||(nx.fx={});if(!f.rise){f.rise=4;IB.rise=true}}note="The song opens on the build with a riser climbing into the next part."}
 else if(use==="brk"){s.sc=3;if(!len)s.len=Math.min(s.len,8);note="The song opens on the breakdown, the soft part."}
 else if(use==="cold"){s.sc=2;if(!len)s.len=4;note="The song opens straight on the drop for "+(len||4)+" bars, then goes on."}
 else{var row=rowsFor(use);if(row){S.scenes[0]=row;note="The intro is now: "+IN_STY[use]+". The outro uses the same sounds, as a bookend."}else note="This beat has no tracks for "+IN_STY[use].toLowerCase()+", so the intro stays as it was."}
 if(len&&!IB.skipped){s.len=len}
 ST.commit();
 var sb=window.__mbSongBeats;if(sb&&sb.state&&sb.state.on&&sb.state.form){sb.state.form.intro=IB.skipped?0:secs[0].len}
 try{MB.save()}catch(e){}
 var lab=(sty==="own"||sty==="random")&&note.indexOf(IN_STY[use])<0?" ("+IN_STY[use]+")":"";
 return note+lab}
function introPaint(){var el=$("#orIntroNow");if(!el)return;var secs=SMs()&&SMs().secs;if(!secs||!secs.length){el.textContent="";return}
 var s=secs[0];el.textContent=IB&&IB.skipped?"Now: no intro":"Now: "+s.n+", "+s.len+" bars"+(IB&&IB.last&&IB.last!=="classic"?" · "+IN_STY[IB.last]:"")}

/* ================= the card ================= */
function trLabel(tr,i){return(i+1)+". "+(X.VOICES[tr.voice]||tr.voice)}
function card(){
 var d=document.createElement("section");d.id="orCard";d.className="orCard";d.setAttribute("aria-label","Orchestra, moving sound and song length");
 d.innerHTML='<div class="orHead"><b class="orBrand">Add to this beat: orchestra, intro, motion, length</b>'+
  '<button id="orAdd" class="pri" type="button">+ Add orchestra to this beat</button>'+
  '<span class="orDim">Jazz, trap, hardcore, new age, old-school and orchestra starters are in the Genre menu.</span></div>'+
  '<div class="orRow orIntro"><b>Intro</b> <span id="orIntroNow" class="orDim"></span>'+
   '<label class="ork">Start every song with<select id="orIntro">'+IN_KEYS.map(function(k){return'<option value="'+k+'">'+esc(IN_STY[k])+'</option>'}).join("")+'</select></label>'+
   '<label class="ork">Intro length<select id="orIntroLen"><option value="0">As the starter has it</option><option value="2">2 bars</option><option value="4">4 bars</option><option value="8">8 bars</option><option value="16">16 bars</option></select></label>'+
   '<button id="orIntroNew" type="button">Try another intro</button></div>'+
  '<div class="orRow"><b>Moving sound</b> <span class="orDim">best on headphones</span><button id="orAuto" type="button">Auto move</button><button id="orStill" type="button">All still</button>'+
   '<label class="orChk"><input type="checkbox" id="orAutoFx"> Auto risers and drops</label><label class="ork orLvl">Effects level<input type="range" id="orFxLvl" min="0" max="100"></label></div>'+
  '<details id="orTracks"><summary>Motion for each track</summary><div id="orList"></div></details>'+
  '<div class="orRow"><b>Picked part</b> <span id="orPart" class="orDim"></span>'+
   '<button type="button" data-fx="rise">Riser into it</button><button type="button" data-fx="hit">Drop hit</button><button type="button" data-fx="fall">Fall away</button><button type="button" data-fx="swoosh">Swoosh</button><button type="button" data-fx="sparkle">Sparkle</button>'+
   '<label class="ork">Hear an effect<select id="orHear"><option value="">Pick one…</option><option value="rise">Riser (2 bars)</option><option value="hit">Drop hit</option><option value="fall">Fall away</option><option value="swoosh">Swoosh</option><option value="sparkle">Sparkle</option></select></label></div>'+
  '<div class="orRow"><b>Song length</b> <span id="orLen" class="orDim"></span>'+
   '<label class="ork">Fit to<select id="orFit"><option value="">Pick a length…</option><option>1:30</option><option>2:00</option><option>2:30</option><option>3:00</option><option>3:30</option><option>4:00</option><option>5:00</option></select></label>'+
   '<button id="orHalf" type="button">½ Halve picked part</button><button id="orDouble" type="button">×2 Repeat picked part</button><button id="orUndo" type="button">Undo length</button></div>'+
  '<div class="orMsg" id="orMsg" aria-live="polite">Length changes cut or repeat whole 4-bar lines, never the speed, so nothing sounds sped up.</div>';
 var anchor=$("#sbCard")||$("#smTop")||$("#demoCard");if(!anchor)return;
 if(anchor.id==="demoCard")anchor.parentNode.insertBefore(d,anchor);else anchor.parentNode.insertBefore(d,anchor.nextSibling);
 $("#orAdd").onclick=function(){say(addOrchestra());paint()};
 $("#orAuto").onclick=function(){var n=autoMove();say(n+" tracks now move. Pads and strings circle your head, leads sweep, hats and plucks ping-pong. Put on headphones.");paint()};
 $("#orStill").onclick=function(){S.tracks.forEach(function(tr){tr.mo="still";X.apply8d(tr)});try{MB.save()}catch(e){}say("Every track is still again.");paint()};
 $("#orAutoFx").onchange=function(){OR.auto=this.checked;persist();say(OR.auto?"Auto: a riser and a hit going into every drop or chorus, a fall-away after it, a swoosh between other parts.":"Auto effects off. Effects you placed on parts still play.")};
 $("#orFxLvl").oninput=function(){OR.fxLvl=this.value/100;persist()};
 $("#orList").addEventListener("change",function(e){var s=e.target;if(!s.dataset.i)return;var tr=S.tracks[+s.dataset.i];if(!tr)return;tr.mo=s.value;X.apply8d(tr);try{MB.save()}catch(x){}});
 d.addEventListener("click",function(e){var b=e.target.closest("button[data-fx]");if(!b)return;var i=picked();if(i<0){say("Turn on Studio mode and tap a part of the song first.");return}
  var s=SMs().secs[i],fx=s.fx||(s.fx={}),k=b.dataset.fx;
  if(k==="rise"){fx.rise=fx.rise===1?2:fx.rise===2?4:fx.rise===4?0:1;say(fx.rise?"A "+fx.rise+"-bar riser leads into "+s.n+".":"No riser into "+s.n+".")}
  else{fx[k]=!fx[k];say((fx[k]?"On: ":"Off: ")+b.textContent+" at the start of "+s.n+".")}
  try{ST.persist()}catch(x){}paint()});
 $("#orHear").onchange=function(){var k=this.value;this.value="";if(!k)return;try{MB.ksBuf(220)}catch(e){}var a=A();if(!a)return;if(a.state==="suspended")a.resume();var t=a.currentTime+.05,lv=Math.max(.3,OR.fxLvl);
  if(k==="rise")fxRise(t,barSec(2),lv);else if(k==="hit")fxHit(t,lv);else if(k==="fall")fxFall(t,barSec(2),lv);else if(k==="swoosh")fxSwoosh(t,barSec(1),lv);else fxSparkle(t,barSec(2),lv)};
 $("#orFit").onchange=function(){var v=this.value;this.value="";if(!v)return;var p=v.split(":");say(fitTo(+p[0]*60+(+p[1]))+sbNote());paint()};
 $("#orHalf").onclick=function(){say(halve()+sbNote());paint()};$("#orDouble").onclick=function(){say(double()+sbNote());paint()};$("#orUndo").onclick=function(){say(undoLen());paint()};
 $("#orIntro").onchange=function(){OR.intro=this.value;persist();say(introApply(OR.intro,OR.ilen)+sbIntro());paint()};
 $("#orIntroLen").onchange=function(){OR.ilen=+this.value||0;persist();say(introApply(OR.intro,OR.ilen)+sbIntro());paint()};
 $("#orIntroNew").onclick=function(){say(introApply("random",OR.ilen)+" Tap again for another. Pick it in the menu to keep it for every song.");paint()};
 $("#orIntro").value=OR.intro;$("#orIntroLen").value=String(OR.ilen);
 $("#orAutoFx").checked=OR.auto;$("#orFxLvl").value=Math.round(OR.fxLvl*100);
 document.addEventListener("click",function(e){if(e.target.closest&&(e.target.closest("#smTop")||e.target.closest("#sbCard")||e.target.closest("#tracks")))setTimeout(paint,30)},true);
 paint()}
function sbNote(){var sb=window.__mbSongBeats;return sb&&sb.state&&sb.state.on?" A song beat tune is on: load it again so the tune lines up with the new lengths.":""}
function say(t){var m=$("#orMsg");if(m)m.textContent=t}
function sbIntro(){var sb=window.__mbSongBeats;return sb&&sb.state&&sb.state.on?" The song beat tune now waits for the new intro.":""}
var lastList="";
function paint(){if(!$("#orCard"))return;introPaint();
 var key=S.tracks.map(function(t){return t.voice+":"+(t.mo||"still")}).join("|");
 if(key!==lastList){lastList=key;$("#orList").innerHTML=S.tracks.map(function(tr,i){return'<label class="orTr"><span>'+esc(trLabel(tr,i))+'</span><select data-i="'+i+'">'+MOS.map(function(m){return'<option value="'+m[0]+'"'+((tr.mo||"still")===m[0]?" selected":"")+'>'+m[1]+'</option>'}).join("")+'</select></label>'}).join("")}
 var i=picked(),SM=SMs(),s=i>=0?SM.secs[i]:null,fx=s&&s.fx||{};
 $("#orPart").textContent=s?s.n+" ("+s.len+" bars)":"tap a part in the song map (Studio mode)";
 var bs=document.querySelectorAll("#orCard button[data-fx]");for(var q=0;q<bs.length;q++){var k=bs[q].dataset.fx,on=!!fx[k];bs[q].classList.toggle("act",on);bs[q].setAttribute("aria-pressed",on?"true":"false");
  if(k==="rise")bs[q].textContent=fx.rise?"Riser into it: "+fx.rise+" bar"+(fx.rise>1?"s":""):"Riser into it"}
 var r=songSec();$("#orLen").textContent=S.songOn?fmt(r.sec)+" · "+r.bars+" bars at "+S.bpm+" BPM":"song mode is off (one scene loops)"}
var css=document.createElement("style");
css.textContent='.orCard{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;margin:0 0 8px}'+
 '.orHead,.orRow{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;margin-top:6px}.orHead{margin-top:0}'+
 '.orRow>b{align-self:center;font:700 14px Cambria,Georgia,serif;color:var(--ink)}'+
 '.orBrand{font:700 17px Cambria,Georgia,serif;color:var(--gold,#9a6b00);margin-right:6px;align-self:center}'+
 '.ork{display:flex;flex-direction:column;font-size:12px;color:var(--mute);gap:2px}.ork select{min-height:40px;max-width:100%}'+
 '.orCard button{min-height:40px}.orCard button.act{outline:2px solid var(--gold,#C8A951)}'+
 '.orDim{font-size:12px;color:var(--mute);align-self:center}.orChk{align-self:center;font-size:13px;display:flex;gap:6px;align-items:center;min-height:40px}'+
 '.orLvl input{min-height:32px}#orTracks{margin-top:6px}#orTracks summary{cursor:pointer;min-height:36px;line-height:36px;font-size:13px}'+
 '#orList{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px}.orTr{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:13px}.orTr select{min-height:36px;max-width:60%}'+
 '.orMsg{font-size:13px;color:var(--ink);margin-top:8px;line-height:1.35}';
document.head.appendChild(css);
/* the card sits under Song beats, which loads a little later */
function place(){if($("#orCard"))return;card()}
/* each time a starter loads, give it its intro */
(function(){var ld=$("#smLoad");if(!ld)return;ld.addEventListener("click",function(){IB=null;var m=introApply(OR.intro,OR.ilen,true);if(OR.intro!=="own"||(IB&&IB.last!=="classic"))say("Intro: "+m);paint()})})();
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",place);else setTimeout(place,0);
window.__mbOrch={intro:introApply,introStyles:IN_STY,introBase:function(){return IB},voices:NEW,genres:NG,fitTo:fitTo,halve:halve,double:double,addOrchestra:addOrchestra,autoMove:autoMove,fx:{rise:fxRise,hit:fxHit,fall:fxFall,swoosh:fxSwoosh,sparkle:fxSparkle},state:OR,paint:paint,pos:pos};
})();
