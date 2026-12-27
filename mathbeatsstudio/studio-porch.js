/* Math Beats Studio: harmonica, bluegrass and wah
   Nine sounds and seven starters. Harmonica played with cupped hands (they open and close, so it says "wah"), harmonica
   chords that chug like a train, a five-string banjo whose strings ring over each other, a mandolin and its short chop,
   a country fiddle that slides into its notes, a wah pedal guitar, muted wah chops, and a trumpet with a plunger.
   How they are made (no recordings, no samples, nothing downloaded): the note itself comes from the instrument models in
   studio-instruments.js. The wah is a moving filter: one resonance peak that sweeps up and down the way a foot on a pedal,
   or two hands around a harmonica, opens and closes the sound.
   Played by hand, not by a grid: every note is worked out in three slightly different takes that change over, and each
   lands a few thousandths of a second late by its own amount, so a fast part doesn't turn into a machine.
   Runs on top of studio.html through window.__mb.ext, after studio-reggae.js. Offline, no outside files. */
(function(root){
"use strict";
var C=root.__mbInsCore;if(!C)return;
var TAU=Math.PI*2;

/* ---------- the instruments, as settings for the shared models ---------- */
var M={
 _reed:{kind:"wind",p:{tilt:-3.4,form:[[620,420,3],[1500,700,3.4],[2700,800,1.6]],bright:.9,att:.028,rel:.09,scoop:-95,scoopT:.075,fall:-45,vib:5,vibR:4.8,vd:.3,vr:.3,trem:.12,tremR:4.8,det:[0,4],jit:5,breath:.045,bf:1700,bq:.5,bmod:.8,chiff:1.6,growl:.07,drive:1.15,dec:.25,sus:.86,fmax:6800,post:[["lp",5200,.7]]}},
 _reedc:{kind:"wind",p:{tilt:-3.6,form:[[620,420,3],[1500,700,3],[2700,800,1.2]],bright:.8,att:.022,rel:.05,scoop:-30,scoopT:.03,det:[0],jit:4,breath:.1,bf:1500,bq:.5,bmod:.7,chiff:2.2,dec:3,sus:.5,fmax:5200,post:[["lp",4600,.7]]}},
 _bjo:{kind:"pluck",p:{soft:.95,pos:.11,t60:1.35,tScale:.22,mute:.09,damp:.34,lp:6400,body:[[310,2,.5],[760,1.8,.7],[1700,1.4,.7],[2900,1,.35]],ring:1.5,post:[["hp",120,.7]]}},
 _man:{kind:"pluck",p:{soft:.8,pos:.14,t60:1.1,tScale:.3,mute:.05,damp:.45,lp:5600,body:[[280,3,.6],[560,2.5,.6],[1250,1.5,.35]],ring:1.4,post:[["hp",150,.7]]}},
 _fid:{kind:"wind",p:{tilt:-4.6,form:[[290,90,3],[470,130,3.6],[720,220,1.6],[1150,350,2.4],[2300,800,2.6],[3300,900,1]],bright:.55,att:.045,rel:.12,scoop:-55,scoopT:.05,vib:15,vibR:5.5,vd:.2,vr:.3,jit:4,breath:.035,bf:3000,bq:.5,bmod:.9,chiff:1.4,dec:.1,sus:.9,fmax:7000,post:[["lp",6000,.7]]}},
 _wg:{kind:"pluck",p:{soft:.8,pos:.2,pu:.13,t60:3.2,tScale:.25,mute:.06,damp:.4,lp:6500,ring:3.5,drive:2.6}},
 _ws:{kind:"pluck",p:{soft:.95,pos:.16,pu:.12,t60:1,tScale:.2,mute:.025,damp:.4,lp:7000,ring:.6,drive:1.8}},
 _tp:{kind:"wind",p:null}
};
Object.keys(M).forEach(function(k){if(k==="_tp")M[k].p=C.INS.tpt.p;C.INS[k]=Object.assign({n:"",lo:40,hi:4000,lvl:0,hidden:1},M[k])});
/* they are settings, not instruments of their own, so nothing lists them */
Object.keys(M).forEach(function(k){Object.defineProperty(C.INS,k,{value:C.INS[k],enumerable:false})});

/* ---------- the wah: a resonance that moves (state variable filter, worked out per sample) ---------- */
var SHAPE={
 wa:function(u){return Math.pow(Math.sin(Math.PI*Math.min(1,u*.94+.02)),.8)},
 ow:function(u){return Math.exp(-u*2.6)*Math.min(1,u*14)},
 up:function(u){return Math.pow(Math.min(1,u),1.3)},
 cup:function(u){return u<.22?Math.pow(u/.22,1.3):1-.45*Math.max(0,(u-.6)/.4)}};
/* o: lo and hi (where the peak rests and how far it opens), q, shape, waves (how many times it opens in a long note), body (how much of the plain sound stays) */
function wah(d,sr,sec,o){var n=d.length,a=0,b=0,k=1/o.q,r=Math.log(o.hi/o.lo),sh=SHAPE[o.shape]||SHAPE.wa,w=o.waves||1,wig=1+(Math.random()-.5)*.1,g=0,lp=0,lc=1-Math.exp(-TAU*o.lo*1.1/sr);
 for(var i=0;i<n;i++){if(i%16===0){var u=i/sr/sec,v=u>=1?(o.shape==="up"?1:0):w>1?.5-.5*Math.cos(TAU*w*u):sh(u);g=Math.tan(Math.PI*Math.min(sr*.42,o.lo*Math.exp(r*Math.min(1.05,v*wig)))/sr)}
  var x=d[i],h=1/(1+g*(g+k)),v3=x-b,v1=h*(a+g*v3),v2=b+g*v1;a=2*v1-a;b=2*v2-b;lp+=(x-lp)*lc;d[i]=v1*k*1.15+v2*(o.low===undefined?.3:o.low)+lp*(o.body===undefined?.2:o.body)}
 return d}
/* an amp turned up: the quiet tail of a string is lifted and rounded over, so the wah has overtones to open and close on all through the note */
function amp(d,sr,g){var e=0,up=1-Math.exp(-1/(sr*.002)),dn=1-Math.exp(-1/(sr*.05));for(var i=0;i<d.length;i++){var v=Math.abs(d[i]);e+=(v-e)*(v>e?up:dn);d[i]=Math.tanh(g*d[i]/Math.pow(e+.02,.75))}return d}
function norm(d,to){var m=0,i;for(i=0;i<d.length;i++){var v=Math.abs(d[i]);if(v>m)m=v}if(m>0)for(i=0;i<d.length;i++)d[i]*=to/m;return d}
/* loudness of the loudest 80 thousandths of a second, so a sound with a slow opening isn't judged by one spike */
function level(d,sr,to){var w=Math.max(1,Math.floor(sr*.08)),s=0,m=0;for(var i=0;i<d.length;i++){s+=d[i]*d[i];if(i>=w)s-=d[i-w]*d[i-w];if(s>m)m=s}m=Math.sqrt(m/Math.min(w,d.length));if(m>0){var g=to/m;for(i=0;i<d.length;i++)d[i]*=g}return d}
function soft(d,lim){for(var i=0;i<d.length;i++){var x=d[i]/lim;d[i]=lim*Math.tanh(x)}return d}
function mix(a,b,g,at){var n=Math.max(a.length,b.length+at),o=new Float32Array(n);o.set(a);for(var i=0;i<b.length;i++)o[i+at]+=b[i]*g;return o}
function edge(d,sr){var m=Math.min(d.length,Math.floor(sr*.008));for(var i=0;i<m;i++)d[d.length-1-i]*=i/m;return d}

/* ---------- one take of one note ---------- */
var R=C.render;
var MAKE={
 /* hands around the harmonica: closed at the start of the note, opening into it; a long note opens and closes on its own */
 cupharp:function(sr,f,v,h){var d=R("_reed",sr,f,v,h);return wah(d,sr,h+.06,{lo:560,hi:2500,q:1.5,shape:"cup",waves:h>.75?Math.round(h/.3):1,body:.5})},
 chug:function(sr,f,v,h){return wah(R("_reedc",sr,f,v,h),sr,h+.04,{lo:620,hi:1900,q:1.2,shape:"ow",body:.6})},
 banjo5:function(sr,f,v,h){return R("_bjo",sr,f,v,Math.max(.5,h))},
 mando:function(sr,f,v,h){var a=R("_man",sr,f*.9988,v,h),b=R("_man",sr,f*1.0014,v,h);return mix(a,b,.85,Math.floor(sr*.0025))},
 chop:function(sr,f,v,h){return R("_man",sr,f,Math.min(1,v+.1),.055)},
 cfiddle:function(sr,f,v,h){return R("_fid",sr,f,v,h)},
 wahgtr:function(sr,f,v,h){var d=amp(R("_wg",sr,f,v,h),sr,1.7);return wah(d,sr,h+.05,{lo:400,hi:2100,q:2.6,low:.1,shape:h<.2?"ow":"wa",waves:h>.8?Math.round(h/.33):1,body:.12})},
 wacka:function(sr,f,v,h){return R("_ws",sr,f,v,h)},
 plunger:function(sr,f,v,h){var d=R("_tp",sr,f,v,h);return wah(d,sr,h+.05,{lo:480,hi:1900,q:1.9,shape:h<.2?"ow":"wa",waves:h>.8?Math.round(h/.4):1,body:.22})}};
/* target loudness for a full-strength note */
var LV={cupharp:.17,chug:.13,banjo5:.2,mando:.17,chop:.17,cfiddle:.15,wahgtr:.2,wacka:.17,plunger:.17};
function take(k,sr,f,v,h){var d=MAKE[k](sr,f,v,h);return edge(soft(level(d,sr,LV[k]),.62),sr)}
/* a chord struck at once and pushed through one wah together (chops), or three reeds (train) */
function strike(k,sr,fs,v,h,up){var o=null,q=k==="wacka"?.0045:k==="chop"?.004:.006;(up?fs.slice().reverse():fs).forEach(function(f,i){var d=norm(MAKE[k](sr,f,v*(1-.07*i),h),.5);o=o?mix(o,d,1,Math.floor(sr*q*i)):d});
 if(k==="chop"){/* the wooden knock of the pick landing on damped strings */
  for(var i=0,m=Math.floor(sr*.03);i<m&&i<o.length;i++)o[i]+=(.35*Math.sin(TAU*190*i/sr)+.12*(Math.random()*2-1))*Math.exp(-i/sr/.007)}
 if(k==="wacka"){for(i=0,m=Math.floor(sr*.02);i<m&&i<o.length;i++)o[i]+=(Math.random()*2-1)*.35*Math.exp(-i/sr/.006);wah(o,sr,Math.max(.1,h),{lo:up?700:430,hi:up?2600:1900,q:2.8,shape:up?"up":"ow",body:.12})}
 return edge(soft(level(o,sr,LV[k]*1.15),.62),sr)}
root.__mbPorchCore={take:take,strike:strike,wah:wah,LV:LV,voices:Object.keys(MAKE)};

/* ================= hook into the studio ================= */
var MB=root.__mb;if(!MB||!MB.ext||!MB.S)return;
var X=MB.ext,S=MB.S,ST=root.__mbStudio,G=ST&&ST.genres;
function $(q){return document.querySelector(q)}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function chord(tr,deg){if(tr.rx)return tr.rx;var q=tr.ro==="chord"&&root.__mbBand?root.__mbBand.ratios():null;if(q)return q;var b=MB.hz(tr,deg,0);return[1,MB.hz(tr,deg+2,0)/b,MB.hz(tr,deg+4,0)/b]}

/* takes are kept per audio engine, newest 260; three of each note, used in turn */
var RS=24000,cache={ac:null,m:{},ord:[]},turn=0;
function keep(a,key,make){if(cache.ac!==a){cache.ac=a;cache.m={};cache.ord=[]}var b=cache.m[key];if(b)return b;
 var sr=Math.min(a.sampleRate,RS),d=make(sr);b=a.createBuffer(1,d.length,sr);b.getChannelData(0).set(d);cache.m[key]=b;cache.ord.push(key);if(cache.ord.length>260)delete cache.m[cache.ord.shift()];return b}
function start(tr,a,b,t,g,pan){var s=a.createBufferSource();s.buffer=b;var n=a.createGain();n.gain.value=g*(.94+.12*Math.random());s.connect(n);X.out(tr,n,pan||0);s.start(Math.max(t+LATE*Math.random()*Math.random(),a.currentTime))}
var LATE=.011;
var RANGE={cupharp:[196,1250],banjo5:[146,1000],mando:[196,1400],cfiddle:[196,1500],wahgtr:[98,800],plunger:[165,940]};
function into(k,f){var r=RANGE[k];while(f>r[1])f/=2;while(f<r[0])f*=2;return f}
function player(k){return function(tr,t,f,vel,dur,pan){var a=X.ac();if(!a||!(f>0))return f;try{vel=Math.max(.05,Math.min(1,vel||.6));f=into(k,f);
  var vb=vel<.62?1:2,hb=Math.round(Math.log(Math.max(.07,Math.min(4,dur||.4)))/Math.log(1.18)),v=turn++%3;
  start(tr,a,keep(a,k+":"+Math.round(f*8)+":"+vb+":"+hb+":"+v,function(sr){return take(k,sr,f,vb===1?.5:.85,Math.pow(1.18,hb))}),t,.4+.6*vel,pan)}catch(e){}return f}}
/* chord sounds: the step note picks the chord, as the reggae skank does */
function striker(k,lo,hi,len){return function(tr,t,f,m,deg,sd){var a=X.ac();if(!a||!(f>0))return f;try{while(f>hi)f/=2;while(f<lo)f*=2;
  var rs=chord(tr,deg),up=k==="wacka"&&Math.round(t/sd)%2===1,h=Math.round(20*Math.min(len,sd*1.6))/20||.05,v=turn++%3;
  start(tr,a,keep(a,k+":"+Math.round(f*8)+":"+rs.map(function(r){return Math.round(r*100)}).join("/")+":"+(up?1:0)+":"+h+":"+v,function(sr){return strike(k,sr,rs.map(function(r){return f*r}),.8,h,up)}),t,.55+.4*m,0)}catch(e){}return f}}
function grid(fn,hold){return function(tr,t,f,m,deg,sd){return fn(tr,t,f,.42+.45*m,sd*hold,0)}}

var NEW={
 cupharp:{n:"Harmonica (cupped hands, wah)",hold:3.4,roll:.008,oct:2,vol:.55,A:[[0,4,6,12],[4,2,0,2]],d:"harmonica with the hands cupped around it: they open and close, so each note says wah, and it bends up into pitch"},
 chug:{n:"Harmonica chords (train)",fn:striker("chug",175,350,.24),oct:2,vol:.45,A:[[0,3,4,8,11,12],[0,0,0,0,0,0]],d:"three reeds breathed in and out like a train; the step note picks the chord"},
 banjo5:{n:"Bluegrass banjo (rolls)",hold:4,roll:.018,oct:2,vol:.5,A:[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[0,4,7,2,4,7,0,7,2,4,7,0,4,7,2,7]],d:"five-string banjo picked with three fingers; the strings ring over each other, so a fast roll flows"},
 mando:{n:"Mandolin",hold:2,roll:.012,oct:3,vol:.45,A:[[0,2,4,6,8,10,12,14],[4,4,2,2,0,0,2,4]],d:"mandolin: pairs of strings a hair apart in tune, bright and short"},
 chop:{n:"Mandolin chop",fn:striker("chop",290,580,.07),oct:2,vol:.5,A:[[2,6,10,14],[0,0,0,0]],d:"the snare drum of a bluegrass band: a mandolin chord cut short on the off-beat; the step note picks the chord"},
 cfiddle:{n:"Country fiddle",hold:2.4,roll:.01,oct:3,vol:.42,A:[[0,2,4,6,8,12],[0,1,2,4,2,0]],d:"fiddle with bow noise and a wooden body, sliding up into its notes"},
 wahgtr:{n:"Wah guitar",hold:3,roll:.012,oct:2,vol:.5,A:[[0,6,12],[4,2,0]],d:"electric guitar through a wah pedal: a short note says ow, a longer one says wah, a held one goes wah-wah-wah"},
 wacka:{n:"Wah guitar chops (wacka-wacka)",fn:striker("wacka",196,392,.16),oct:2,vol:.42,A:[[0,2,3,6,8,10,11,14],[0,0,0,0,0,0,0,0]],d:"muted guitar strings scratched down and up through a wah pedal, the 70s funk sound; the step note picks the chord"},
 plunger:{n:"Wah-wah trumpet (plunger)",hold:2.6,roll:.004,oct:2,vol:.48,A:[[0,3,8,11],[4,2,4,0]],d:"trumpet with a rubber plunger waved over the bell, so it talks"}};
var KEYS=Object.keys(NEW);
KEYS.forEach(function(k){var q=NEW[k];if(!q.fn){q.play=player(k);q.fn=grid(q.play,q.hold);if(X.KEEP)X.KEEP[k]={n:q.n,f:q.play,roll:q.roll}}
 X.SMV[k]=q.fn;X.VOICES[k]=q.n;X.VDESC[k]=q.d+"; the equation sets how hard each note is played";X.VPAT[k]={oct:q.oct,vol:q.vol,A:X.P(q.A[0],q.A[1])}});
/* list them first in every instrument menu; same objects, new order */
function front(o){if(!o)return;var r={},k;for(k in o)r[k]=o[k];for(k in r)delete o[k];if(r.piano&&o===X.KEEP)o.piano=r.piano;KEYS.concat("harm","banjo").forEach(function(q){if(r[q])o[q]=r[q]});for(k in r)if(!(k in o))o[k]=r[k]}
front(X.VOICES);front(X.KEEP);

/* ================= starters ================= */
function K(n,v,oct,vol,a,b,c){return{n:n,v:v,eq:"wave",oct:oct,vol:vol,a:a,b:b,c:c}}
function MAP(a,b,c,d,e,f,g,n){n=n||["Intro","Verse","Chorus","Bridge","Verse 2","Chorus 2","Outro"];return[[n[0],0,a],[n[1],1,b],[n[2],2,c],[n[3],3,d],[n[4],1,e],[n[5],2,f],[n[6],0,g]]}
var F="Harmonica, bluegrass and wah",MAJ7="Just major scale (7 stations)",MIN7="Just minor scale (7 stations)",SV=["Intro","Verse","Chorus","Bridge"];
var NG={
 bluegrass:{f:F,n:"Bluegrass breakdown (banjo, fiddle, mandolin)",bpm:116,lo:96,hi:150,tun:MAJ7,prog:[0,5,7,0],scn:SV,room:"live",sbLead:["cfiddle","banjo5","mando","cupharp"],sbColor:["banjo5","0472470247247207",2,.34],
  d:"The fast one: a three-finger banjo roll that never stops, bass on the beat, mandolin chop off it, and the fiddle, harmonica and mandolin taking turns with the tune.",
  kit:[K("banjo","banjo5",2,.46,"0472470247247207","2470472470427420"),K("bass","upright",1,.6,"0...4...0...4...","0...4...2...4..."),K("chop","chop",2,.7,"..0...0...0...0.","..0...0...0...00"),K("guitar","guitar",2,.3,"0.4.0.4.0.4.0.4.","0.4204..0.420.4."),
   K("fiddle","cfiddle",3,.42,"4.542.0.2.4.....","7.6.4.2.4.2.0...","0.1.2...4.2.0..."),K("mandolin","mando",3,.34,"0.0.1.2.4.4.2.1.","4.4.4.2.0.0.0.2."),K("harmonica","cupharp",2,.44,"4.....2.0.......","2...4...0......."),K("brush","jazzkit",2,.95,"..1...1...1...1.","..1...1...1..11.")],
  want:[{banjo:0},{banjo:0,bass:0,chop:0,guitar:0,harmonica:0},{banjo:1,bass:1,chop:1,guitar:1,fiddle:0,brush:0},{bass:0,chop:0,mandolin:0,guitar:0}],map:MAP(4,16,16,8,16,16,4),mo:{fiddle:"sweep"}},
 porch:{f:F,n:"Front porch (harmonica and banjo)",bpm:88,lo:74,hi:104,feel:"swing",tun:MAJ7,prog:[0,5,0,7],scn:SV,room:"live",sbLead:["cupharp","banjo5","cfiddle","guitar"],sbColor:["banjo5","0.2.4.7.4.2.4.2.",2,.3],
  d:"Slow and warm: a harmonica with cupped hands tells the story, a soft banjo rolls under it, guitar and bass go boom-chick, and a foot keeps time on the boards.",
  kit:[K("harmonica","cupharp",2,.56,"4.....2.0.......","2...4...0......."),K("banjo","banjo5",2,.42,"0.2.4.7.4.2.4.2.","0.4.7.4.2.4.0.4."),K("guitar","guitar",2,.36,"0...4...0...4...","0..24...0..24..."),K("bass","upright",1,.58,"0.......4.......","0.......4...2..."),
   K("foot","jazzkit",2,.44,"0.......0.......","0.......0......."),K("knee","jazzkit",2,1,"....1.......1...","....1.......1.1."),K("fiddle","cfiddle",3,.34,"0.......2.......","4.......2...0...")],
  want:[{harmonica:0,foot:0},{harmonica:0,banjo:0,bass:0,foot:0,knee:0},{harmonica:1,banjo:1,guitar:1,bass:1,foot:1,knee:1,fiddle:0},{guitar:0,fiddle:1,foot:0}],map:MAP(4,16,16,8,16,16,4)},
 train:{f:F,n:"Harmonica train",bpm:104,lo:80,hi:132,feel:"swing",tun:MAJ7,prog:[0,0,5,0],scn:["Leaving","Rolling","Full steam","Whistle stop"],room:"live",sbLead:["cupharp","guitar","cupharp","mando"],sbColor:["chug","0..00...0..00...",2,.4],
  d:"The harmonica plays the whole train: chords breathed in and out for the wheels, a high bend for the whistle, with brushes, bass and a chopped mandolin riding along.",
  kit:[K("wheels","chug",2,.54,"0..00...0..00...","0.000.000.000.00"),K("whistle","cupharp",3,.46,"4.......4.......","4...2...4......."),K("brush","jazzkit",2,.9,"1.112.111.112.11","1.112.111.112.12"),K("kick","jazzkit",2,.42,"0.......0.......","0...0...0...0..."),
   K("bass","upright",1,.58,"0.......4.......","0...2...4...2..."),K("chop","chop",2,.6,"....0.......0...","....0.......0.0."),K("tune","cupharp",2,.5,"0.2.4...2.......","4.2.0...........")],
  want:[{wheels:0},{wheels:0,brush:0,kick:0,bass:0,tune:0},{wheels:1,brush:1,kick:1,bass:1,chop:1,tune:1},{wheels:0,whistle:0}],map:MAP(4,16,16,4,16,16,4,["Leaving","Rolling","Full steam","Whistle stop","Rolling 2","Full steam 2","Into the distance"])},
 beachwah:{f:F,n:"Beach reggae with wah guitar",bpm:82,lo:70,hi:94,feel:"late",tun:MAJ7,prog:[0,5,0,7],scn:SV,room:"plate",sbLead:["cupharp","wahgtr","guitar","epiano"],sbColor:["wahgtr","..........4...2.",2,.4],
  d:"Feet in the sand: a chopped skank, a round bass, and a wah guitar that answers from the back with a new part in every section. A harmonica takes the tune.",
  kit:[K("kick","dmach",2,.56,"........0.......","........0.....0."),K("rim","dmach",2,.8,"....6.......6...","....6.......6.6."),K("hats","dmach",2,.55,"3.3.3.3.3.3.3.3.","3.3.3.3.3.3.3.33"),K("skank","skank",2,.42,"....0.......0...","....0.......0.0."),K("bubble","bubble",2,.26,"..0...0...0...0.","..0..00...0..00."),
   K("bass","rgbass",0,.44,"0...2.4.....0...","0.....4.2...0..."),K("wah","wahgtr",2,.62,"..........4.....","..........4.2.4.","2.......4......."),K("harmonica","cupharp",2,.44,"4...2.0.........","2...4...........")],
  want:[{skank:0,wah:2},{kick:0,rim:0,hats:0,skank:0,bass:0,wah:0},{kick:1,rim:1,hats:1,skank:1,bubble:0,bass:1,wah:1,harmonica:0},{bass:0,skank:0,wah:2}],map:MAP(4,16,16,8,16,16,4),mo:{wah:"sweep"}},
 wahfunk:{f:F,n:"Wah funk (wacka-wacka)",bpm:102,lo:92,hi:114,tun:MIN7,prog:[0,0,5,0],scn:SV,room:"small",sbLead:["plunger","wahgtr","epiano","cupharp"],sbColor:["wacka","0.0..00.0.0..00.",2,.36],
  d:"Muted guitar scratched through a wah pedal, slap bass on the one, a talking plunger trumpet and a tight kit.",
  kit:[K("kick","dmach",2,.68,"0.....0...0.....","0..0..0...0....."),K("snare","dmach",2,.66,"....1.......1...","....1..1....1..1"),K("hats","dmach",2,.5,"3.3.3.3.3.3.3.3.","3.333.3.3.333.4."),K("wacka","wacka",2,.62,"0.0..00.0.0..00.","0.00.00.0.00.000"),
   K("bass","slap",1,.58,"0.....4.0..2....","0..0..4.0.2..4.."),K("wah","wahgtr",2,.44,"4.......2.......","4...2...0......."),K("trumpet","plunger",2,.46,"0.0.2...4.......","4..2..0........."),K("keys","epiano",2,.28,"0......0........","0......0..0.....")],
  want:[{wacka:0,hats:0},{kick:0,snare:0,hats:0,wacka:0,bass:0,wah:0},{kick:1,snare:1,hats:1,wacka:1,bass:1,trumpet:0,keys:0},{wacka:0,bass:1,wah:1}],map:MAP(4,16,16,8,16,16,4),mo:{wacka:"pingpong"}},
 hoedown:{f:F,n:"Barn dance house (banjo, harmonica and wah)",bpm:124,lo:116,hi:130,tun:MAJ7,prog:[0,5,7,0],scn:["Intro","Build","Drop","Breakdown"],room:"live",sbLead:["cfiddle","banjo5","cupharp","mando"],sbColor:["banjo5","0472470247247207",2,.32],
  d:"All three over a dance beat: a banjo roll and hand claps on four to the floor, a wah guitar pushing the off-beats, and harmonica on the drop.",
  kit:[K("kick","kick",0,.8,"x...x...x...x...","x...x...x...x..."),K("clap","clap",2,.62,"....x.......x...","....x.......x..x"),K("hats","hat",4,.36,"..x...x...x...x.","x.x.x.x.x.x.x.x."),K("bass","ebass",1,.58,"..0...0...0...4.","..0...0...4...2."),
   K("banjo","banjo5",2,.44,"0472470247247207","2470472470427420"),K("wah","wacka",2,.56,"..0...0...0..00.","..0..00...0..00."),K("harmonica","cupharp",2,.5,"4.4.2...0...2...","4...2...0......."),K("fiddle","cfiddle",3,.36,"0.1.2.4.2.1.0...","4.542.0.2.4.....")],
  want:[{banjo:0,clap:0},{kick:0,clap:0,hats:0,banjo:0,wah:0},{kick:1,clap:1,hats:1,bass:1,banjo:1,wah:1,harmonica:0},{banjo:0,harmonica:1,fiddle:0}],map:MAP(8,8,16,8,8,16,8,["Intro","Build","Drop","Breakdown","Build 2","Drop 2","Outro"]),mo:{fiddle:"sweep"}}
};
if(G){var blues=G.blues;delete G.bluegrass;delete G.blues;var old={},k;for(k in G)old[k]=G[k];for(k in old)delete G[k];
 Object.keys(NG).forEach(function(q){G[q]=NG[q]});if(blues){blues.f=F;G.blues=blues}for(k in old)G[k]=old[k];
 var sel=$("#smGenre");if(sel){var h="",f="";Object.keys(G).forEach(function(q){if(G[q].f!==f){if(f)h+="</optgroup>";f=G[q].f;h+='<optgroup label="'+esc(f)+'">'}h+='<option value="'+q+'">'+esc(G[q].n)+" · "+G[q].bpm+"</option>"});sel.innerHTML=h+"</optgroup>";
  try{var j=JSON.parse(localStorage.getItem("mbstudiomode1")||"null");if(j&&NG[j.genre]&&ST.state.genre!==j.genre){ST.state.genre=j.genre;ST.persist()}}catch(e){}
  sel.value=ST.state.genre;try{ST.info()}catch(e){}}
 var ld=$("#smLoad");if(ld)ld.addEventListener("click",function(){var g=G[ST.state.genre];if(!g||!NG[ST.state.genre]||!g.mo)return;g.kit.forEach(function(q,i){var tr=S.tracks[i];if(tr&&g.mo[q.n]&&X.apply8d){tr.mo=g.mo[q.n];X.apply8d(tr)}});try{MB.save()}catch(e){}})}

var av=$("#addVoice");if(av){var cur=av.value;av.innerHTML=Object.keys(X.VOICES).filter(function(q){return q!=="eq"}).map(function(q){return'<option value="'+q+'">'+esc(X.VOICES[q])+"</option>"}).join("")+'<option value="eq">Equation voice</option>';av.value=cur||av.options[0].value}
try{MB.build()}catch(e){}

/* ================= shelf: tap to hear, add as a track, or play what's open this way ================= */
var PH={cupharp:[[0,4,.3],[.34,2,.3],[.68,0,1.1]],chug:[[0,0,.2],[.24,0,.1],[.36,0,.2],[.72,0,.2],[.96,0,.1],[1.08,0,.3]],banjo5:[0,4,7,2,4,7,0,7,2,4,7,0,4,7,2,0].map(function(d,i){return[i*.125,d,.5]}),
 mando:[[0,4,.2],[.18,4,.2],[.36,2,.2],[.54,2,.2],[.72,0,.6]],chop:[[0,0,.1],[.3,0,.1],[.6,0,.1],[.9,0,.1]],cfiddle:[[0,2,.18],[.2,3,.18],[.4,4,.5],[1,2,.2],[1.2,0,.7]],
 wahgtr:[[0,4,.32],[.4,2,.32],[.8,0,1.2]],wacka:[[0,0,.12],[.25,0,.12],[.375,0,.12],[.75,0,.12],[1,0,.12],[1.25,0,.12],[1.375,0,.12]],plunger:[[0,4,.3],[.36,4,.3],[.72,2,.3],[1.08,0,.9]]};
var MAJ=[1,9/8,5/4,4/3,3/2,5/3,15/8,2];
function hear(q){var a=null;try{a=MB.ensureAudio()}catch(e){}if(!a)return;var m=X.master&&X.master();if(!m)return;var g=a.createGain();g.gain.value=.75;g.connect(m);if(X.rv)X.rv.tap(g,X.rv.forVoice(q));
 var tr={gain:g,ro:""},b=q==="cfiddle"||q==="mando"?440:220,t0=a.currentTime+.08;PH[q].forEach(function(p){if(NEW[q].play)NEW[q].play(tr,t0+p[0],b*MAJ[p[1]],.75,p[2],0);else NEW[q].fn({gain:g,ro:"",oct:2},t0+p[0],220,.7,0,.125)});
 setTimeout(function(){try{g.disconnect()}catch(e){}},4500)}
var css=document.createElement("style");css.textContent='.poCard{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;margin:0 0 8px}.poCard h3{font:700 17px Cambria,Georgia,serif;color:var(--gold,#9a6b00);margin:0 0 4px}.poCard p{font-size:14px;line-height:1.4;margin:0 0 8px;color:var(--ink)}.poCard .poK{font-size:13px;color:var(--mute);margin:8px 0 4px}.poRow{display:flex;flex-wrap:wrap;gap:8px}.poRow button{min-height:44px;font-size:15px}.poSay{font-size:14px;color:var(--gold,#9a6b00);min-height:20px;margin:8px 0 0}';document.head.appendChild(css);
var card=document.createElement("section");card.id="poCard";card.className="poCard";card.setAttribute("aria-label","Harmonica, bluegrass and wah");
var pick="cupharp",AS=[["bluegrass","Bluegrass"],["porch","Front porch"],["train","Harmonica train"],["beachwah","Beach wah"],["wahfunk","Wah funk"],["hoedown","Barn dance"]];
card.innerHTML='<h3>Harmonica, bluegrass and wah</h3><p>Tap a style. It plays the song you have open that way and keeps the tune. If nothing is open, it starts a new beat.</p><div class="poRow">'+AS.map(function(q){return'<button type="button" class="pri" data-as="'+q[0]+'">'+q[1]+"</button>"}).join("")+
 '</div><div class="poK">Tap a sound to hear it, then add it to your beat</div><div class="poRow">'+KEYS.map(function(q){return'<button type="button" data-snd="'+q+'">'+esc(NEW[q].n)+"</button>"}).join("")+'</div><div class="poRow" style="margin-top:8px"><button type="button" id="poAdd"></button></div><div class="poSay" id="poSay" role="status" aria-live="polite"></div>';
function say(t){$("#poSay").textContent=t}
function paint(){card.querySelectorAll("[data-snd]").forEach(function(b){b.classList.toggle("sel",b.dataset.snd===pick)});$("#poAdd").textContent="+ Add "+NEW[pick].n+" as a track"}
function songOpen(){if(S.band||root.__mbSongActive&&root.__mbSongActive())return true;var n=root.__mbNow&&root.__mbNow.get();return!!(n&&n.src&&n.src!=="genre")}
function playAs(g){var B=root.__mbBand;if(songOpen()&&B){if(B.now()===g){if(!MB.playing())MB.start();say("Already playing as "+G[g].n+".");return}B.switchTo(g,true);if(!MB.playing())MB.start();say("Your song, played as "+G[g].n+", "+Math.round(S.bpm)+" beats a minute. Change the genre back any time below.");return}
 var s=$("#smGenre"),l=$("#smLoad");if(!s||!l)return;if(!ST.state.on){var tg=$("#smToggle");if(tg)tg.click()}s.value=g;s.dispatchEvent(new Event("change",{bubbles:true}));ST.state.genre=g;l.click();if(!MB.playing())MB.start();say(G[g].n+" is playing. "+G[g].d)}
card.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button");if(!b)return;if(b.dataset.as)playAs(b.dataset.as);else if(b.dataset.snd){pick=b.dataset.snd;paint();hear(pick);say(NEW[pick].d.charAt(0).toUpperCase()+NEW[pick].d.slice(1)+".")}
 else if(b.id==="poAdd"){var v=$("#addVoice"),ab=$("#addBtn");if(v&&ab){v.value=pick;ab.click();say(NEW[pick].n+" is now the last track. Tap its steps to write a part.")}}});
root.__mbPorch={voices:KEYS,starters:Object.keys(NG),card:card,playAs:playAs,mount:function(){var a=$("#sgCard")||$("#smTop");if(a&&!card.parentNode){a.parentNode.insertBefore(card,a);paint()}}};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",root.__mbPorch.mount);else root.__mbPorch.mount();
})(typeof window!=="undefined"?window:globalThis);
