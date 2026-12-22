/* Math Beats Studio: reggae, dub and ska (added Dec 22, 2026)
   Eight starters inspired by Jamaican styles, and the sounds they need: a chopped guitar skank, an organ bubble,
   a round deep bass, a melodica, and dub versions whose hits come back as fading tape-style echoes in time with
   the beat. Every part is new and every sound is worked out here from tones and noise. No song, riddim or
   recording is copied, and Nyabinghi drumming, which is Rastafari worship music, is left out on purpose.
   Runs on top of studio.html through window.__mb.ext, after studio-instruments.js. Offline, no outside files. */
(function(){
"use strict";
var MB=window.__mb,X=MB&&MB.ext,ST=window.__mbStudio;if(!X||!ST)return;var S=MB.S,G=ST.genres;
function A(){return X.ac()}
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
/* the chord above a step note, in whatever tuning is picked: how far notes two and four steps up are */
function chord(tr,deg){var b=MB.hz(tr,deg,0);return[1,MB.hz(tr,deg+2,0)/b,MB.hz(tr,deg+4,0)/b]}

/* ---------- sounds ---------- */
/* skank: three guitar strings chopped short by the left hand; bright and dry, no ring */
function skank(tr,t,f,m,deg,sd){var a=A(),len=.085+.03*m;while(f>420)f/=2;while(f<200)f*=2;
 var hp=a.createBiquadFilter();hp.type="highpass";hp.frequency.value=320;var pk=a.createBiquadFilter();pk.type="peaking";pk.frequency.value=1900;pk.gain.value=5;pk.Q.value=.8;
 var g=a.createGain();g.gain.setValueAtTime(.62,t);g.gain.setValueAtTime(.62,t+len);g.gain.linearRampToValueAtTime(0,t+len+.035);hp.connect(pk);pk.connect(g);X.out(tr,g,0);
 chord(tr,deg).forEach(function(r,k){var s=a.createBufferSource();s.buffer=X.ksBuf(f*r);s.connect(hp);s.start(t+k*.005);s.stop(t+len+.06)});return f}
/* organ bubble: a short organ chord, three drawbars per note, that pops between the beats */
function bubble(tr,t,f,m,deg,sd){var a=A(),len=Math.min(.13,sd*.75);while(f>400)f/=2;while(f<170)f*=2;
 var lp=a.createBiquadFilter();lp.type="lowpass";lp.frequency.value=1500+900*m;var g=a.createGain();X.env(g,t,.006,.13,len,.035);lp.connect(g);X.out(tr,g,0);
 chord(tr,deg).forEach(function(r){[[1,.6],[2,.35],[3,.16]].forEach(function(q){var o=a.createOscillator();o.frequency.value=f*r*q[0];var og=a.createGain();og.gain.value=q[1];o.connect(og);og.connect(lp);o.start(t);o.stop(t+len+.08)})});return f}
/* reggae bass: deep and round, with just enough overtone that a phone speaker still shows the line */
function rgbass(tr,t,f,m,deg,sd){var a=A(),len=sd*2.1;while(f>110)f/=2;while(f<41)f*=2;
 var pre=a.createGain();pre.gain.value=1.3;var ws=a.createWaveShaper();ws.curve=X.sat();var lp=a.createBiquadFilter();lp.type="lowpass";lp.frequency.setValueAtTime(620+300*m,t);lp.frequency.exponentialRampToValueAtTime(260,t+.22);
 var g=a.createGain();X.env(g,t,.012,.5,len*.75,.12);[["sine",1,1],["triangle",2,.22]].forEach(function(q){var o=a.createOscillator();o.type=q[0];o.frequency.value=f*q[1];var og=a.createGain();og.gain.value=q[2];o.connect(og);og.connect(pre);o.start(t);o.stop(t+len+.3)});
 pre.connect(ws);ws.connect(lp);lp.connect(g);X.out(tr,g,0);return f}
/* melodica: two reeds a hair apart, a breath at the start and a slow waver */
function melodica(tr,t,f,m,deg,sd){var a=A(),len=sd*2.4;while(f>900)f/=2;while(f<260)f*=2;
 var bp=a.createBiquadFilter();bp.type="peaking";bp.frequency.value=1250;bp.gain.value=6;var lp=a.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2600+800*m;var g=a.createGain();X.env(g,t,.035,.085,len*.8,.12);
 var v=a.createOscillator();v.frequency.value=5.1;var vg=a.createGain();vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(7,t+len*.7);v.connect(vg);
 [["square",-4,.5],["sawtooth",5,.4]].forEach(function(q){var o=a.createOscillator();o.type=q[0];o.frequency.value=f;o.detune.value=q[1];vg.connect(o.detune);var og=a.createGain();og.gain.value=q[2];o.connect(og);og.connect(bp);o.start(t);o.stop(t+len+.25)});
 v.start(t);v.stop(t+len+.25);bp.connect(lp);lp.connect(g);X.out(tr,g,0);return f}
/* dub echo: play the sound, then play it again every three steps, each time quieter, darker and thinner, side to side */
function echo(tr,t,sd,reps,play){play(tr,t);var a=A(),gap=sd*3,lv=.55;
 for(var k=1;k<=reps;k++){var hp=a.createBiquadFilter();hp.type="highpass";hp.frequency.value=300+60*k;var lp=a.createBiquadFilter();lp.type="lowpass";lp.frequency.value=Math.max(900,3400*Math.pow(.72,k));
  var g=a.createGain();g.gain.value=Math.pow(lv,k);hp.connect(lp);lp.connect(g);X.out(tr,g,(k%2?-.55:.55));play({gain:hp,oct:tr.oct,eq:tr.eq,voice:tr.voice},t+k*gap)}}
function dubskank(tr,t,f,m,deg,sd){echo(tr,t,sd,4,function(q,tt){skank(q,tt,f,m,deg,sd)});return f}
function dubsnare(tr,t,f,m,deg,sd){var d=deg===1?2:deg===2?6:1;echo(tr,t,sd,4,function(q,tt){X.SMV.dmach(q,tt,f,m,d,sd)});return 190}
/* dub siren: one tone swept up and down by a slow wave, with echoes */
function siren(tr,t,f,m,deg,sd){var len=sd*3.2,rate=deg>=4?9:deg>=2?6:3.5;echo(tr,t,sd,3,function(q,tt){var a=A(),o=a.createOscillator();o.type="triangle";o.frequency.value=620;var l=a.createOscillator();l.type="sine";l.frequency.value=rate;var lg=a.createGain();lg.gain.value=230;l.connect(lg);lg.connect(o.frequency);
  var g=a.createGain();X.env(g,tt,.01,.12,len*.7,.15);o.connect(g);X.out(q,g,0);o.start(tt);l.start(tt);o.stop(tt+len+.3);l.stop(tt+len+.3)});return 620}

var NEW={
 skank:{n:"Reggae skank (guitar chop)",fn:skank,oct:2,vol:.5,A:[[4,12],[0,0]],d:"three guitar strings chopped short on the off-beat; the step note picks the chord"},
 dubskank:{n:"Dub skank (with echo)",fn:dubskank,oct:2,vol:.46,A:[[4],[0]],d:"the guitar chop with four fading echoes in time with the beat"},
 bubble:{n:"Organ bubble",fn:bubble,oct:2,vol:.42,A:[[2,6,10,14],[0,0,0,0]],d:"short organ chords that pop between the beats"},
 rgbass:{n:"Reggae bass (deep and round)",fn:rgbass,oct:0,vol:.72,A:[[0,6,8,12],[0,2,4,2]],d:"a deep round bass with a soft start"},
 melodica:{n:"Melodica",fn:melodica,oct:3,vol:.44,A:[[0,4,6,10],[0,2,4,2]],d:"a small blown keyboard with reeds, breathy and a little sad"},
 dubsnare:{n:"Dub snare and rim (with echo)",fn:dubsnare,oct:2,vol:.45,A:[[8],[0]],d:"step note 0 snare, 1 big snare, 2 rim, each with four fading echoes"},
 siren:{n:"Dub siren",fn:siren,oct:3,vol:.34,A:[[0],[0]],d:"a swooping siren tone with echoes; higher step notes swoop faster"}
};
Object.keys(NEW).forEach(function(k){var v=NEW[k];X.SMV[k]=v.fn;X.VOICES[k]=v.n;X.VDESC[k]=v.d;X.VPAT[k]={oct:v.oct,vol:v.vol,A:X.P(v.A[0],v.A[1])}});

/* ---------- starters ---------- */
function K(n,v,oct,vol,a,b,c){return{n:n,v:v,eq:"wave",oct:oct,vol:vol,a:a,b:b,c:c}}
function MAP(a,b,c,d,e,f,g){return[["Intro",0,a],["Verse",1,b],["Chorus",2,c],["Bridge",3,d],["Verse 2",1,e],["Chorus 2",2,f],["Outro",0,g]]}
var F="Reggae, dub and ska",MIN7="Just minor scale (7 stations)",MAJ7="Just major scale (7 stations)",SV=["Intro","Verse","Chorus","Bridge"],FROM="Jamaican music";
var NG={
 roots:{f:F,n:"Roots reggae",from:FROM,bpm:74,lo:64,hi:84,tun:MIN7,prog:[0,4,0,5],scn:SV,room:"plate",
  d:"Heavy and unhurried: kick and rim together on beat 3, a chopped guitar on 2 and 4, an organ bubble between the beats, a deep bass that leaves space, trumpets and a melodica.",
  kit:[K("kick","dmach",2,.62,"........0.......","0.......0......."),K("rim","dmach",2,.4,"........6.......","......6.6.....6."),K("hats","dmach",2,.22,"3.3.3.3.3.3.3.3.","3.333.3.3.3.3.4."),
   K("skank","skank",2,.5,"....0.......0...","....0.......0.0."),K("bubble","bubble",2,.4,"..0..00...0..00.","..0..00...0..00."),K("bass","rgbass",0,.72,"0..0..2...4.....","0.....4.2..0...."),
   K("horns","tpt",2,.34,"0.....2.4.......","4..2..0.........","0..............."),K("lead","melodica",3,.44,"0...2.4.....2...","4.2.0.....0.2...","7.....4.2.......")],
  want:[{skank:0,bubble:0,hats:0},{kick:0,rim:0,hats:0,skank:0,bubble:0,bass:0},{kick:1,rim:0,hats:1,skank:1,bubble:1,bass:1,horns:0,lead:0},{bass:1,rim:0,skank:0,lead:2}],map:MAP(4,16,16,8,16,16,4)},
 steppers:{f:F,n:"Steppers",from:FROM,bpm:72,lo:64,hi:80,tun:MIN7,prog:[0,0,4,0],scn:SV,room:"live",
  d:"A marching reggae: the kick lands on every beat, the bass rolls under it and the hats run in double time. Made for walking.",
  kit:[K("kick","dmach",2,.62,"0...0...0...0...","0...0...0...0.0."),K("rim","dmach",2,.4,"........1.......","....6...1...6.6."),K("hats","dmach",2,.22,"3.333.333.333.33","3.333.333.333.43"),
   K("skank","skank",2,.48,"....0.......0...","....0.......0..."),K("bubble","bubble",2,.36,"..0...0...0...0.","..00..00..00..00"),K("bass","rgbass",0,.72,"0.0.2.0.4...2...","0.0.4.2.0...0.2."),K("lead","melodica",3,.42,"....0.2.4...2.0.","4...4.2.0.......")],
  want:[{kick:0,skank:0},{kick:0,rim:0,hats:0,skank:0,bass:0},{kick:1,rim:1,hats:1,skank:1,bubble:1,bass:1,lead:0},{skank:0,bubble:0,lead:1,rim:0}],map:MAP(4,16,16,8,16,16,4)},
 dub:{f:F,n:"Dub (echo and space)",from:FROM,bpm:70,lo:62,hi:78,tun:MIN7,prog:[0,0,0,4],scn:["Intro","Bass and drums","Full mix","Drop out"],room:"hall",
  d:"Reggae taken apart at the mixing desk: bass and drums stay up front while the guitar, rim and melodica drop in, then bounce away in fading echoes. The hall and the echoes do half the playing.",
  kit:[K("kick","dmach",2,.64,"........0.......","0.......0......."),K("rim","dubsnare",2,.42,"........2.......","........0......."),K("hats","dmach",2,.2,"3.3.3.3.3.3.3.3.","3.3.3.3.3.3.3.4."),
   K("skank","dubskank",2,.46,"............0...","....0..........."),K("bubble","bubble",2,.32,"..0...0...0...0.","..0..00...0..00."),K("bass","rgbass",0,.76,"0..0..2.....4...","0.....0.2.4....."),
   K("lead","melodica",3,.4,"0.....2.4.......","4...2...........","........0.2....."),K("siren","siren",3,.3,"............0...","0...............")],
  want:[{skank:0,rim:0,siren:0},{kick:0,rim:0,hats:0,bass:0},{kick:1,rim:1,hats:1,bass:1,skank:1,bubble:0,lead:0},{bass:0,skank:0,lead:2}],map:[["Intro",0,4],["Bass and drums",1,16],["Full mix",2,8],["Drop out",3,8],["Bass and drums 2",1,8],["Full mix 2",2,16],["Outro",0,8]],mo:{lead:"sweep"}},
 rocksteady:{f:F,n:"Rocksteady",from:FROM,bpm:84,lo:76,hi:96,tun:MAJ7,prog:[0,4,5,4],scn:SV,room:"live",
  d:"Sweet and slower than ska: a tuneful bass line leads, the guitar and piano chop on the off-beat, and a tenor sax takes the melody.",
  kit:[K("kick","dmach",2,.56,"........0.......","........0.....0."),K("rim","dmach",2,.38,"....6...6...6...","....6...6...6.6."),K("hats","dmach",2,.2,"3.3.3.3.3.3.3.3.","3.3.3.3.3.3.3.33"),
   K("skank","skank",2,.46,"....0.......0...","....0.......0..."),K("piano","piano",2,.28,"....4.......4...","....2.......4..."),K("bass","rgbass",0,.7,"0...2.4...2.0...","0.2.4...7.4.2..."),K("sax","tsax",2,.46,"0...2.4.....2...","4.....2.0.......","7...4...2.......")],
  want:[{bass:0,skank:0},{kick:0,rim:0,hats:0,skank:0,piano:0,bass:0},{kick:1,rim:1,hats:1,skank:1,piano:1,bass:1,sax:0},{skank:0,bass:0,sax:2}],map:MAP(4,16,16,8,16,16,4)},
 ska:{f:F,n:"Ska (up-tempo)",from:FROM,bpm:126,lo:112,hi:160,feel:"swing",tun:MAJ7,prog:[0,0,4,5],scn:SV,room:"small",
  d:"The fast one that came first: guitar and piano on every up-beat, a walking bass, a snare on 2 and 4 and a horn line you can dance to.",
  kit:[K("kick","dmach",2,.58,"....0.......0...","0...0...0...0..."),K("snare","dmach",2,.44,"....1.......1...","....1.......1.11"),K("hats","dmach",2,.22,"3...3...3...3...","3.3.3.3.3.3.3.3."),
   K("skank","skank",2,.46,"..0...0...0...0.","..0...0...0...0."),K("piano","piano",2,.24,"..4...4...4...4.","..2...4...2...4."),K("bass","rgbass",0,.66,"0...2...4...5...","0...4...2...1..."),
   K("horns","tpt",2,.4,"0.0...2.4...2...","4...2.0.......0.","0..............."),K("sax","tsax",2,.38,"....4.......4...","0.2.4.2.0...2...")],
  want:[{skank:0,bass:0},{kick:0,snare:0,hats:0,skank:0,bass:0,piano:0},{kick:1,snare:1,hats:1,skank:1,bass:1,piano:1,horns:0},{bass:1,skank:0,sax:1}],map:MAP(8,16,16,8,16,16,8)},
 lovers:{f:F,n:"Lovers rock",from:"Jamaican music and Black British reggae in London",bpm:78,lo:70,hi:88,tun:MAJ7,prog:[0,4,0,5],scn:SV,room:"plate",
  d:"Smooth romantic reggae: warm electric piano, a soft one drop, a singing bass and a flute on top.",
  kit:[K("kick","dmach",2,.52,"........0.......","........0......."),K("rim","dmach",2,.34,"........6.......","........6...6..."),K("hats","dmach",2,.18,"3.3.3.3.3.3.3.3.","3.333.333.333.3."),
   K("skank","skank",2,.38,"....0.......0...","....0.......0..."),K("keys","epiano",2,.36,"0.....4.....2...","4.....2...0....."),K("bass","rgbass",0,.68,"0.....2.4.......","0...4.2...0....."),K("flute","flute",3,.36,"4...2.0.....2...","0.2.4.....2.....","7.....4.2.......")],
  want:[{keys:0,skank:0},{kick:0,rim:0,hats:0,skank:0,keys:0,bass:0},{kick:1,rim:1,hats:1,skank:1,keys:1,bass:1,flute:0},{keys:0,bass:0,flute:2}],map:MAP(4,16,16,8,16,16,4)},
 dancehall:{f:F,n:"Dancehall",from:FROM,bpm:98,lo:88,hi:110,tun:MIN7,prog:[0,0,6,0],scn:["Intro","Verse","Hook","Breakdown"],room:"small",
  d:"Drum machine reggae for the dance floor: a long-long-short kick and snare pattern, a digital bass, organ stabs and a siren into the hook.",
  kit:[K("kick","dmach",2,.7,"0.......0.......","0..0....0..0...."),K("snare","dmach",2,.5,"...1..1....1..1.","...1..1....1..12"),K("hats","dmach",2,.22,"3.3.3.3.3.3.3.3.","3.333.3.3.333.4."),K("clap","dmach",2,.3,"......7.......7.","......7.......7."),
   K("bass","rgbass",0,.72,"0..0..2...0.....","0..0..4..2..0..."),K("stab","bubble",2,.42,"..0...0...0...0.","0..0..0...0..0.."),K("lead","pluck",3,.38,"0.2.4...2.0.....","4.4.2...0...2..."),K("siren","siren",3,.28,"............4...","0...............")],
  want:[{hats:0,stab:0,siren:0},{kick:0,snare:0,hats:0,bass:0,stab:0},{kick:1,snare:1,hats:1,clap:0,bass:1,stab:1,lead:0},{snare:0,stab:0,lead:1}],map:MAP(8,16,16,8,16,16,8)}
};
/* the one drop starter that was in the Live band list moves in with its family */
if(G){var one=G.reggae;if(one){delete G.reggae;one.f=F;one.from=FROM;one.n="One drop reggae";G.reggae=one}
 Object.keys(NG).forEach(function(k){G[k]=NG[k]});
 var sel=document.querySelector("#smGenre");if(sel){var h="",f="";Object.keys(G).forEach(function(k){if(G[k].f!==f){if(f)h+="</optgroup>";f=G[k].f;h+='<optgroup label="'+esc(f)+'">'}h+='<option value="'+k+'">'+esc(G[k].n)+" · "+G[k].bpm+"</option>"});sel.innerHTML=h+"</optgroup>";
  /* a saved pick of one of these starters comes back (the studio forgot it because it loaded before this file) */
  try{var o=JSON.parse(lsGet("mbstudiomode1")||"null");if(o&&NG[o.genre]&&ST.state.genre!==o.genre){ST.state.genre=o.genre;try{ST.persist()}catch(e){}}}catch(e){}
  sel.value=ST.state.genre;try{ST.info()}catch(e){}}}

/* list the reggae sounds right after the real instruments in every instrument menu */
var av=document.querySelector("#addVoice");if(av){var cur=av.value;av.innerHTML=Object.keys(X.VOICES).filter(function(k){return k!=="eq"}).map(function(k){return'<option value="'+k+'">'+esc(X.VOICES[k])+"</option>"}).join("")+'<option value="eq">Equation voice</option>';av.value=cur||av.options[0].value}
try{MB.build()}catch(e){}
window.__mbReggae={voices:Object.keys(NEW),starters:["reggae"].concat(Object.keys(NG))};
})();
