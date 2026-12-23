/* Math Beats Studio: Studio mode v1
   A studio look for making full tracks: an arrangement strip of section boxes across the top
   (split a box in the middle, join it with one or more boxes on either side), dance-genre
   templates (tempo, drum pattern, song map), a bottom transport dock, and joined or split views.
   Runs on top of studio.html through window.__mb. Offline, no outside files.
   Saves on this device only (localStorage, every call wrapped in try/catch). */
(function(){
"use strict";
var MB=window.__mb;if(!MB||!MB.S)return;
var S=MB.S,KEY="mbstudiomode1";
function $(q){return document.querySelector(q)}
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* ---------- pattern helper: x = hit, o = accent / open / hard (note 2), digits = note, anything else = rest ---------- */
function p(str){var a=[];for(var i=0;i<16;i++){var ch=str.charAt(i);a.push(ch==="x"?0:ch==="o"?2:/[0-9]/.test(ch)?+ch:-1)}return a}
var ROLL="x.x.x.x.xxxxxxxx",H16="xxxxxxxxxxxxxxxx",H8="x.x.x.x.x.x.x.x.",OFF="..o...o...o...o.",FOUR="x...x...x...x...",BACK="....x.......x...";

/* ---------- genre templates ----------
   Lined up Dec 11, 2026 with the EDM Genre Table (26 genres): typical tempo, usual range, kick, snare/clap and hat
   patterns and the 7-part song map (intro, build, drop, breakdown, build 2, drop 2, outro) come from that table.
   Bass, lead and percussion lines are starting points to change, not rules.
   Track order: kick, clap or snare, hats, percussion, bass, lead, pad, vocal (your lyrics). */
var SCN=["Intro","Build","Drop","Breakdown"];
function M(a,b,c,d,e,f,g,v){var n=v?["Intro","Verse","Chorus","Bridge","Verse 2","Chorus 2","Outro"]:["Intro","Build","Drop","Breakdown","Build 2","Drop 2","Outro"];
 return[[n[0],0,a],[n[1],1,b],[n[2],2,c],[n[3],3,d],[n[4],1,e],[n[5],2,f],[n[6],0,g]]}
var MAP_SONG=[["Intro",0,8],["Verse",3,16],["Build",1,8],["Drop",2,16],["Verse",3,16],["Build",1,8],["Drop",2,16],["Outro",0,8]];
var MIN7="Just minor scale (7 stations)",MAJ7="Just major scale (7 stations)",MINP="Just minor pentatonic",MAJP="Just major pentatonic",TETP="12-TET minor pentatonic",HARM="Harmonics 8 to 15 (string modes)";
var PMIN=[0,6,2,8],PMAJ=[0,5,7,4],PONE=[0,0,4,5],PDRONE=[0,0,0,0];
var SN="....o.......o...",HALF="........o.......";
var W="World rhythms (inspired by)",SCN_W=["Opening","Groove","Full","Quiet"];
var MAP_W=[["Opening",0,8],["Groove",1,16],["Full",2,16],["Quiet",3,8],["Full 2",2,16],["Closing",0,8]];
function K(n,v,eq,oct,vol,a,b,c){return{n:n,v:v,eq:eq||"wave",oct:oct,vol:vol,a:a,b:b,c:c}}
function V(a,b){return K("vocal","lyrics","wave",3,.5,a,b)}
var G={
 house:{f:"House",n:"Classic house",bpm:124,lo:118,hi:128,tun:MIN7,prog:PMIN,d:"Four on the floor, claps on 2 and 4, open hats on the off-beats, a bass that bounces between kicks.",
  kick:[FOUR],clap:[BACK],hat:["..o...o...o...o.",H8],bass:["sub","..0...0...2...0."],lead:["pluck","0..2..4...2..0.."],map:M(16,8,32,16,8,32,16)},
 deep:{f:"House",n:"Deep house",bpm:122,lo:118,hi:124,tun:MIN7,prog:PMIN,d:"Warm and smooth: light swing, jazzy pad chords, a round bass. Plays with a light swing.",feel:"swing",
  kick:[FOUR],clap:[BACK],hat:["..x...x...x.x.x.",H8],perc:["......2.......2."],bass:["sub","x..0..0...2..0.."],lead:["pluck","..0..2....0..4.."],map:M(16,8,32,16,8,32,16)},
 tech:{f:"House",n:"Tech house",bpm:125,lo:124,hi:128,tun:MINP,prog:PONE,d:"Groove first: busy off-beat hats and a short bass riff that is the hook. Spoken one-liners fit.",
  kick:[FOUR],clap:[BACK],hat:["x.o.x.o.x.o.x.o.",H16],perc:["...1....2..1...."],bass:["sub","..00..0...00..0."],lead:["pluck","0.......0..2...."],map:M(32,8,32,16,8,32,32)},
 tribal:{f:"House",n:"Tribal house",bpm:125,lo:122,hi:128,tun:MINP,prog:[0,0,4,0],d:"House beat with toms and congas carrying the groove, light bass, chants over a pad.",
  kick:[FOUR],clap:[BACK],hat:["..o...o...o...o.",H8],perc:[".0..2.1...0..2.1","0.20.21.0.20.213"],bass:["sub","..0.....0.0....."],lead:["pluck","0.....2.....0..."],map:M(32,8,32,16,8,32,32)},
 afro:{f:"House",n:"Afro house",bpm:122,lo:118,hi:124,tun:MINP,prog:PONE,d:"Rolling conga line, kalimba-like plucks, a deep bass under the kick, choir-style hooks.",
  kick:[FOUR],clap:[BACK],hat:["..x...x...x...x.",H8],perc:["0..1..2...0.1...","0.11..2.0.0.1.2."],bass:["sub","...0..0....0..0."],lead:["pluck","0.2...4.2...0..."],map:M(32,16,32,32,16,32,32)},
 prog:{f:"House",n:"Progressive house",bpm:126,lo:124,hi:128,tun:MAJ7,prog:PMAJ,d:"Long builds, wide lead, rolling arps that change slowly, big emotional breakdowns.",
  kick:[FOUR],clap:[BACK],hat:["..o...o...o...o.",H8],bass:["sub","..0...0...0...0."],lead:["eq","0.2.4.0.2.4.0.2.","schr"],map:M(32,16,32,32,16,32,32)},
 bigroom:{f:"House",n:"Big room / electro house",bpm:128,lo:126,hi:130,tun:MIN7,prog:PMIN,d:"Festival style: huge kick, snare-roll builds, a simple brass-stab lead drop.",
  kick:["o...o...o...o..."],clap:[BACK],hat:["..o...o...o...o.",H16],bass:["sub","..0...0...0...0."],lead:["trom","0...0...0..0.0.."],map:M(16,16,16,16,16,16,16)},
 techno:{f:"Techno",n:"Techno",bpm:130,lo:125,hi:140,tun:TETP,prog:PDRONE,d:"Driving and hypnotic: steady kick, pulsing bass locked to it, 8th hats, percussion that slowly changes.",
  kick:[FOUR],clap:[BACK],hat:["x.x.x.x.x.x.x.x.",H16],perc:["..1..1....1..1..","..1.21..1.1.21.1"],bass:["sub",".00.0.00.00.0.00"],lead:["pluck","0.......0......."],map:M(32,16,32,16,16,32,32)},
 melotech:{f:"Techno",n:"Melodic techno",bpm:124,lo:120,hi:126,tun:MIN7,prog:PMIN,d:"Arpeggiated bass, slow filter moves, string arps and a dark pad.",
  kick:[FOUR],clap:[BACK],hat:["..o...o...o...o.",H8],bass:["sub","0.0.2.0.0.0.4.0."],lead:["eq","0.2.4.2.0.2.4.2.","wave"],map:M(32,16,32,32,16,32,32)},
 trance:{f:"Trance",n:"Trance / uplifting",bpm:138,lo:135,hi:140,tun:MAJ7,prog:PMAJ,d:"Short off-beat bass notes, supersaw-style lead, long breakdowns that lift into the drop.",
  kick:[FOUR],clap:[BACK],hat:["..o...o...o...o.",H16],bass:["sub","..0...0...0...0."],lead:["lead","0.2.4.2.0.2.5.4."],map:M(32,16,32,32,16,32,32)},
 psy:{f:"Trance",n:"Psytrance",bpm:142,lo:138,hi:145,tun:MINP,prog:PDRONE,d:"Rolling bass on the three 16ths after each kick, acid reed lead, one clap per bar.",
  kick:[FOUR],clap:["........x......."],hat:["..o...o...o...o.",H16],bass:["sub",".000.000.000.000"],lead:["eq","0..1..2.0..3..2.","burg"],map:M(32,16,32,16,16,32,32)},
 jungle:{f:"Drum and bass",n:"Jungle",bpm:165,lo:160,hi:175,tun:MINP,prog:PONE,d:"Chopped break with ghost snares, heavy reggae-style sub at half speed. The Break kit track plays the chopped break from synth sounds, so there is no sample to clear. Don't drop in a sampled Amen break for release without clearing it.",
  kick:["x.........x.x..."],clap:["....o..x.x..o..x"],hat:["x.x.x.x.x.x.x.x.",H16],perc:["...1.....1...1.."],brk:["x.3.o.3.1x3.o.31","x.1.o.x.1.x.o.4."],bass:["sub","0.......0...2..."],lead:["pluck","..0.....0..2...."],map:M(32,8,32,16,8,32,16)},
 dnb:{f:"Drum and bass",n:"Drum and bass",bpm:174,lo:160,hi:180,tun:MIN7,prog:PMIN,d:"Fast two-step: kick on 1, snares on 2 and 4, rolling hats, long reese-style bass notes. The Break kit track carries the drums in the build and drop.",
  kick:["x.........x....."],clap:[SN],hat:["x.x.x.x.x.x.x.x.",H16],brk:["x.3.o.3.3.x.o.31","x.3.o.31..x3o.4."],bass:["sub","0.......2......."],lead:["lead","0...2...4...2..."],map:M(32,8,32,16,8,32,32)},
 liquid:{f:"Drum and bass",n:"Liquid drum and bass",bpm:174,lo:170,hi:176,tun:MAJ7,prog:PMAJ,d:"Smooth and melodic: busy soft hats, warm pads, a singing sub.",
  kick:["x.........x....."],clap:[SN],hat:["x.xxx.x.x.xxx.x.",H16],bass:["sub","0.......4.....2."],lead:["eq","0...2...4.2.0...","wave"],map:M(32,16,32,16,16,32,32)},
 dubstep:{f:"Bass music",n:"Dubstep",bpm:140,lo:138,hi:142,tun:MIN7,prog:PONE,d:"Half-time: kick on 1, big snare on 3, growling wobble bass in the drop.",
  kick:["x.........x....."],clap:[HALF],hat:["x.x.x.x.x.x.x.x.",H16],bass:["bass","0.0.000.0.0.0.00","burg"],lead:["lead","0.......3...2..."],map:M(16,16,16,16,8,16,16)},
 riddim:{f:"Bass music",n:"Riddim / brostep",bpm:140,lo:140,hi:150,tun:MINP,prog:PDRONE,d:"Sparse and heavy: a repeating, distorted bass figure carries the whole drop.",
  kick:["x.........x....."],clap:[HALF],hat:["x...x...x...x...",H8],bass:["bass","0..0..0.0..0..0.","burg"],lead:["pluck","0..............."],map:M(16,16,16,16,8,16,16)},
 melodub:{f:"Bass music",n:"Melodic dubstep",bpm:140,lo:140,hi:150,tun:MAJ7,prog:PMAJ,d:"Half-time drop with big chords over the sub; emotional, singable.",
  kick:["x.........x....."],clap:[HALF],hat:["x.x.x.x.x.x.x.x.",H16],bass:["sub","0.......0...2..."],lead:["eq","0..2..4...4.2...","schr"],map:M(16,16,16,16,8,16,16)},
 future:{f:"Bass music",n:"Future bass",bpm:150,lo:140,hi:160,tun:MAJ7,prog:PMAJ,d:"Half-time beat, wide bright chords that swell, sweet chopped vocal hooks.",
  kick:["x......x..x....."],clap:[HALF],hat:["x.x.x.x.xxx.x.x.",H16],bass:["sub","0.........0.2..."],lead:["lead","0..0..0...0.0..."],map:M(16,16,16,16,8,16,16)},
 trap:{f:"Bass music",n:"EDM trap",bpm:140,lo:130,hi:150,tun:MINP,prog:PONE,d:"Booming 808-style sub, fast hat rolls, a bell melody. Real 32nd-note rolls need a finer grid.",
  kick:["x......x..x....."],clap:[HALF],hat:["xxx.x.x.xxx.x.xx",H16],bass:["sub","0......0..0....."],lead:["eq","0...2...0..3....","gs"],map:M(16,16,16,16,8,16,16)},
 hardstyle:{f:"Hard dance",n:"Hardstyle",bpm:150,lo:145,hi:155,tun:MINP,prog:[0,6,5,4],d:"Hard kick on every beat is the bass, reverse bass on the off-beats, screeching lead, big melodic breaks.",
  kick:["o...o...o...o..."],clap:[BACK],hat:["..o...o...o...o.",H16],bass:["sub","..0...0...0...0."],lead:["lead","0.0.2.0.4.2.0.0."],map:M(32,16,32,32,16,32,16)},
 happy:{f:"Hard dance",n:"Happy hardcore",bpm:170,lo:165,hi:180,tun:MAJP,prog:PMAJ,d:"Very fast, bright and bouncy: off-beat bass stabs, piano-style hooks. A good fit for the kids version.",
  kick:[FOUR],clap:[BACK],hat:["..o...o...o...o.",H16],bass:["sub","..0...0...0...0."],lead:["pluck","0.2.4.2.0.2.4.3."],map:M(16,16,32,16,16,32,16)},
 garage:{f:"UK and breaks",n:"UK garage / 2-step",bpm:132,lo:130,hi:138,tun:MIN7,prog:PMIN,d:"Skippy 2-step kick, shuffled hats, bouncy bass, chopped vocal phrases. Plays with a light swing.",feel:"swing",
  kick:["x.........x....."],clap:[BACK],hat:["x.xx.x.xx.xx.x.x",H8],bass:["sub","0......0..2....."],lead:["pluck","..0..2..0...4..."],map:M(16,8,32,16,8,32,16)},
 breaks:{f:"UK and breaks",n:"Breakbeat",bpm:130,lo:125,hi:135,tun:MINP,prog:PONE,d:"Broken kick pattern instead of four on the floor, reese-style bass, analog pads.",
  kick:["x.....x...x....."],clap:[SN],hat:["x.x.x.x.x.x.x.x.",H16],brk:["x..1o..x..x.o.1.","x.3.o.3x.3x.o.4."],bass:["sub","0.....0...2....."],lead:["pluck","0...2.....0.4..."],map:M(16,8,32,16,8,32,16)},
 moomba:{f:"Downtempo",n:"Moombahton",bpm:108,lo:105,hi:112,tun:MINP,prog:PONE,d:"Reggaeton-style snare pattern at a slow tempo, electro bass, brass stabs.",
  kick:[FOUR],clap:["...o..o....o..o."],hat:["..o...o...o...o.",H8],bass:["sub","0..0..0.0..0..0."],lead:["trom","0.....2...0....."],map:M(16,8,16,16,8,16,8)},
 synthwave:{f:"Downtempo",n:"Synthwave",bpm:100,lo:80,hi:118,tun:MIN7,prog:PMIN,d:"80s feel: big snare on 2 and 4, arpeggiated bass, guitar and string arps. Built as verse and chorus.",
  kick:["x.......x......."],clap:[SN],hat:["x.x.x.x.x.x.x.x.",H16],bass:["sub","0.0.0.0.2.2.2.2."],lead:["guitar","0...2...4..2...."],map:M(8,16,16,16,8,16,16,true)},
 chill:{f:"Downtempo",n:"Downtempo / chillout",bpm:95,lo:70,hi:110,tun:HARM,prog:PDRONE,d:"Lots of space: soft sub, slow pads, twinkling stars and a gentle hum.",
  kick:["x.......x......."],clap:[BACK],hat:["..x...x...x...x.",H8],bass:["sub","0.......0......."],lead:["eq","0.......2...4...","wave"],map:M(16,16,16,16,8,16,16)},
 worship:{f:"Christian EDM",n:"Worship anthem",bpm:128,lo:124,hi:132,tun:MAJ7,prog:PMAJ,d:"Progressive-house worship feel: uplifting major key, a big singable hook, verses and a breakdown built for your lyrics. Any genre here can carry worship lyrics.",
  kick:[FOUR],clap:[BACK],hat:["..o...o...o...o.",H8],bass:["sub","..0...0...0...0."],lead:["lead","0.2.4...2.0.1.2."],map:MAP_SONG,lyr:"Lift your eyes, the light is rising. Every heart is called to sing."},
 /* ---------- World rhythms (inspired by), added Dec 11, 2026 ----------
    New patterns built from how each tradition's rhythm is described in published sources (see the World Rhythms
    Research doc). Nothing here is a recording, a sample, a traditional song, a sacred or ceremonial piece, or a
    chant text. Track lists and scenes are set per style; feel "tri" = 12 pulses a bar (12/8), "three" = 3/4. */
 sticks:{f:W,n:"Clapsticks and drone",from:"Aboriginal Australian song (wangga, northwest Australia)",bpm:120,lo:46,hi:146,feel:"straight",tun:HARM,prog:PDRONE,scn:SCN_W,
  d:"Even clapstick beating over a low drone, then an uneven mode of three beats and a rest, then doubled beating. Beat modes and tempo bands follow published wangga research. No didjeridu sample, no song or ceremony is copied.",
  kit:[K("sticks","sticks","",3,.55,"x...x...x...x...","x...x...x.......","x.x.x.x.x.x.x.x."),K("drone","eq","heat",1,.55,"0...............","0.......0......."),
   K("over","eq","flow",2,.22,"........2.......","2..............."),V("0...2...0.......","0.2.0...........")],
  want:[{drone:0},{drone:0,sticks:0},{drone:0,sticks:2,over:0,vocal:0},{drone:1,sticks:1}],map:MAP_W},
 poi:{f:W,n:"Poi pulse",from:"Māori poi (Aotearoa New Zealand)",bpm:104,lo:80,hi:130,feel:"straight",tun:MAJP,prog:PONE,scn:SCN_W,
  d:"Soft poi strikes on the beat with quick doubles, a low pulse and a strummed part. Inspired by the rhythmic thrum of poi. No haka, chant, words or Ka Mate material.",
  kit:[K("poi","hat","heat",3,.3,"x...x.x.x...x.x.","x.x.x.x.x.x.x.xx"),K("low","perc","",2,.5,"0.......0.......","0...0...0...0..."),
   K("strum","guitar","",3,.4,"0.2.4.2.0.2.4.2.","0...2...4...2..."),K("pad","eq","heat",2,.4,"0.......0......."),V("0.2.4...2.0.....","4.2.0...2.......")],
  want:[{poi:0,pad:0},{poi:0,low:0,pad:0},{poi:1,low:1,strum:0,pad:0,vocal:0},{poi:0,strum:1}],map:MAP_W},
 gnawa:{f:W,n:"Iron castanet trance",from:"Gnawa music (Morocco)",bpm:100,lo:80,hi:140,feel:"tri",tun:MINP,prog:PDRONE,scn:SCN_W,
  d:"Iron castanets in a long-short triplet pattern, a low plucked bass phrase that repeats and repeats, a deep drum and hand claps. Inspired by Gnawa's mix of triple and duple feel. Not a lila ritual piece.",
  kit:[K("krakeb","bell","",3,.3,"x.xx.xx.xx.x","o.xo.xo.xo.x"),K("bass","bass","",1,.65,"0..0.20..2.0","0.20..0.24.2"),
   K("drum","perc","",2,.5,"0.....0..2..","0..0..0..2.."),K("clap","clap","burg",2,.35,"...x.....x..","...x..x..x.x"),V("0..2..4..2..","4..2..0.....")],
  want:[{krakeb:0},{krakeb:0,bass:0},{krakeb:1,bass:1,drum:0,clap:0,vocal:0},{krakeb:0,bass:0,drum:1}],map:MAP_W},
 bell12:{f:W,n:"12-pulse bell groove",from:"West African bell pattern (Ewe music of Ghana and Togo, and others)",bpm:112,lo:90,hi:140,feel:"tri",tun:MAJP,prog:PONE,scn:SCN_W,
  d:"The widely taught 12-pulse bell pattern (x.x.xx.x.x.x) over a shaker, a low drum on the four main beats and tuned toms that answer.",
  kit:[K("bell","bell","",3,.32,"x.x.xx.x.x.x","o.x.xo.x.x.x"),K("shaker","hat","gs",4,.2,"xxxxxxxxxxxx","o.xo.xo.xo.x"),
   K("low","kick","kdv",0,.7,"x..x..x..x..","x.....x....."),K("toms","perc","",2,.45,"0..1..2..1..","..0.10..21.0"),V("0..2..4.2...","2..0........")],
  want:[{bell:0},{bell:0,shaker:0,low:1},{bell:1,shaker:1,low:0,toms:1,vocal:0},{bell:0,toms:0}],map:MAP_W},
 mbira:{f:W,n:"Interlocking plucks",from:"Shona mbira music (Zimbabwe)",bpm:112,lo:90,hi:140,feel:"tri",tun:MAJ7,prog:PONE,scn:SCN_W,
  d:"Two plucked parts that interlock one pulse apart, a shaker playing two hits and a rest in each group of three, and a low part that pulls three against four. Inspired by published mbira analysis. No traditional mbira song is copied.",
  kit:[K("lead","pluck","gs",3,.4,"0.2.4.2.0.4.","0.2.4.5.4.2."),K("answer","pluck","gs",3,.32,".4.2.0.4.2.0",".2.4.5.4.2.0"),
   K("hosho","hat","gs",4,.26,"xx.xx.xx.xx.","ox.ox.ox.ox."),K("low","bass","",1,.55,"0...2...4...","0...0...2..."),V("0..2..4..2..","2..4..2..0..")],
  want:[{lead:0},{lead:0,answer:0,hosho:0},{lead:1,answer:1,hosho:1,low:0,vocal:0},{lead:0,answer:0}],map:MAP_W},
 landler:{f:W,n:"Ländler and slap dance",from:"Alpine Austrian and Bavarian folk dance (Ländler, Schuhplattler)",bpm:120,lo:90,hi:150,feel:"three",tun:MAJ7,prog:[0,5,0,4],scn:SCN_W,
  d:"Three-beat dance: bass on one, chords on two and three, a lilting melody, then Schuhplattler-style shoe and thigh slaps and stamps.",
  kit:[K("oom","bass","",1,.6,"0...........","0.......4..."),K("pah","pluck","wave",2,.36,"....2...2...","....2.4.2..."),
   K("melody","eq","flow",3,.4,"0...2...4...","4.2.0...2..."),K("slap","clap","burg",2,.45,"x.x.x...x.x.","x.xxx.x.x.x."),K("stamp","kick","kdv",0,.6,"x.......x...","x...x...x..."),V("0...2...4...","4...2...0...")],
  want:[{oom:0,pah:0},{oom:0,pah:0,melody:0},{oom:1,pah:1,melody:1,slap:0,stamp:0,vocal:0},{melody:0,oom:0}],map:MAP_W},
 polska:{f:W,n:"Polska and springar lilt",from:"Swedish polska and Norwegian springar (Nordic fiddle dance)",bpm:108,lo:90,hi:130,feel:"three",tun:MIN7,prog:[0,0,5,0],scn:SCN_W,
  d:"Three beats with an uneven lilt: a short first beat and a longer second, as described for the springar. A fiddle-like lead in running notes, a held drone and foot stamps.",
  kit:[K("stamp","kick","kdv",0,.55,"x..x....x...","x..x....x..."),K("fiddle","eq","wave",3,.4,"0.2.4.2.4.2.","4.2.0.2.1.0."),
   K("drone","eq","heat",1,.4,"0...........","0.......4..."),K("pluck","pluck","wave",2,.3,"...2....2...","...2.4..2..."),V("0.2.4...2...","4.2.0...2...")],
  want:[{drone:0,fiddle:0},{drone:0,fiddle:0,stamp:0},{drone:0,fiddle:1,stamp:0,pluck:0,vocal:0},{fiddle:0,drone:1}],map:MAP_W},
 rimur:{f:W,n:"Chant in fifths",from:"Icelandic rímur chant and tvísöngur (two-voice singing)",bpm:66,lo:50,hi:90,feel:"straight",tun:MAJ7,prog:PDRONE,scn:SCN_W,
  d:"Slow chanted melody in long-short pairs, a second voice moving in parallel fifths, and a held bowed-string drone like a langspil. No drums. The melodies are new, not taken from any folk song collection.",
  kit:[K("chant","hum","",2,.55,"0...0.1.2...1.0.","2...2.3.4...2.1."),K("fifth","hum","",2,.4,"4...4.5.6...5.4.","6...6.7.8...6.5."),
   K("drone","eq","wave",1,.4,"0...............","0.......4......."),V("0...0.1.2...1.0.","2...2.3.4...2.1.")],
  want:[{drone:0},{drone:0,chant:0},{drone:0,chant:0,fifth:0,vocal:0},{chant:1,fifth:1}],map:MAP_W},
 joik:{f:W,n:"Circling pentatonic hum",from:"Sámi joik (Sápmi: northern Norway, Sweden, Finland and Russia)",bpm:84,lo:60,hi:110,feel:"straight",tun:MAJP,prog:PDRONE,scn:SCN_W,
  d:"One voice circling short pentatonic phrases that repeat with no clear ending, a cappella. Inspired only by how joik is described in general. It is not a joik, which belongs to Sámi tradition. No drum, because the Sámi drum is a sacred object.",
  kit:[K("voice","hum","",2,.6,"0.2.4...4.2.0...","2.4...4.2.0.2..."),K("low","hum","",1,.25,"0...............","0.......2......."),V("0.2.4...4.2.0...","2.4...4.2.0.2...")],
  want:[{voice:0},{voice:0,low:0},{voice:1,low:1,vocal:0},{voice:0}],map:MAP_W},
 amish:{f:W,n:"Slow unison hymn hum",from:"Amish congregational singing (Ausbund tradition)",bpm:52,lo:40,hi:70,feel:"straight",tun:MAJ7,prog:PDRONE,scn:SCN_W,
  d:"Very slow and unaccompanied, everyone on one line with no harmony. A leader holds the first note of each line, then the group joins on long drawn-out notes. No drums, and no Ausbund text or tune is copied.",
  kit:[K("leader","hum","",2,.5,"0...............","2..............."),K("group","hum","",2,.55,"....0...1...2...","....2...1...0..."),
   K("low","hum","",1,.32,"....0...1...2...","....2...1...0..."),V("....0...1...2...","....2...1...0...")],
  want:[{leader:0},{leader:0,group:0},{leader:1,group:1,low:1,vocal:0},{leader:0,group:0,low:0}],map:MAP_W}
};
var GK=Object.keys(G);

function track(voice,eq,oct,vol,clips){return{eq:eq,voice:voice,oct:oct,vol:vol,clips:clips}}
function four(a,b){var A=p(a),B=b?p(b):A.slice(),C=A.map(function(v,i){return i===0?(v>=0?v:0):-1});return[A,B,C,p("")]}
/* a starter's pads, drones and long bass start asleep (see held sounds in studio.html) */
function setupFor(k){return MB.hush(setupRaw(k))}
function setupRaw(k){
 var g=G[k],T=[],ix={};
 function add(name,t){ix[name]=T.length;T.push(t)}
 if(g.kit){g.kit.forEach(function(q){var cl=four(q.a,q.b);if(q.c)cl[2]=p(q.c);add(q.n,track(q.v,q.eq,q.oct,q.vol,cl))});
  var ws=g.want.map(function(w){var row=T.map(function(){return{c:0,on:false}});Object.keys(w).forEach(function(n){if(ix[n]!==undefined)row[ix[n]]={c:w[n],on:true}});return row});
  return{feel:g.feel||"straight",rootHz:55,tun:g.tun,shiftI:0,prog:g.prog.slice(),bpm:g.bpm,bars:8,song:g.map.map(function(s){return{sc:s[1],len:s[2]}}),songOn:true,scene:0,eightD:false,body:false,tracks:T,scenes:ws,rv:g.room?{room:g.room,lvl:g.rvl||.6,fx:.25}:undefined}}
 add("kick",track("kick","kdv",0,.9,four(g.kick[0],g.kick[1]||g.kick[0])));
 add("clap",track("clap","burg",2,.55,four(g.clap[0],ROLL)));
 add("hat",track("hat","gs",4,.32,four(g.hat[0],g.hat[1]||H16)));
 if(g.brk)add("break",track("brk","wave",2,.6,four(g.brk[0],g.brk[1]||g.brk[0])));
 if(g.perc)add("perc",track("perc","wave",2,.42,four(g.perc[0],g.perc[1]||g.perc[0])));
 if(g.bass)add("bass",track(g.bass[0],g.bass[2]||"kdv",g.bass[0]==="sub"?0:1,g.bass[0]==="sub"?.7:.55,four(g.bass[1])));
 var lv=g.lead[0]==="lead"?.34:.45;
 add("lead",track(g.lead[0],g.lead[2]||"wave",g.lead[0]==="trom"||g.lead[0]==="guitar"?2:3,lv,four(g.lead[1],g.lead[1].replace(/[0-9]/g,function(d,i){return i%4===0?d:"."}))));
 add("pad",track("eq","heat",2,.5,four("0.......0.......")));
 add("vocal",track("lyrics","wave",3,.6,four("0.2.4.2.0...2.4.")));
 /* scenes: which clip each track plays (-1 = off). 0 intro/outro, 1 build, 2 drop, 3 breakdown */
 var want=[
  {kick:0,hat:2,perc:0,pad:0},
  {kick:0,clap:1,hat:1,pad:0,lead:1},
  {kick:0,clap:0,hat:0,perc:0,bass:0,lead:0,pad:0},
  {hat:2,pad:0,lead:1,vocal:0}];
 /* break genres: the Break kit carries the drums in the build and drop; kick and clap stay on their tracks to switch on if you want them */
 if(g.brk){want[1]={"break":1,pad:0,lead:1};want[2]={"break":0,hat:0,perc:0,bass:0,lead:0,pad:0}}
 var scenes=want.map(function(w){var row=T.map(function(){return{c:0,on:false}});Object.keys(w).forEach(function(n){if(ix[n]!==undefined)row[ix[n]]={c:w[n],on:true}});return row});
 var song=g.map.map(function(s){return{sc:s[1],len:s[2]}});
 var o={feel:g.feel||"straight",rootHz:55,tun:g.tun,shiftI:0,prog:g.prog.slice(),bpm:g.bpm,bars:8,song:song,songOn:true,scene:0,eightD:false,body:false,tracks:T,scenes:scenes};
 var def="Every star is a note, every line is a path. Look up!";
 if(g.lyr&&(!S.lyrText||S.lyrText===def))o.lyrText=g.lyr;
 return o}

/* ---------- arrangement state ---------- */
var SM={on:false,view:"join",genre:"house",secs:null,names:SCN.slice(),sel:[],multi:false};
(function(){var j=lsGet(KEY);if(!j)return;try{var o=JSON.parse(j);if(o&&typeof o==="object"){SM.on=!!o.on;if(o.view)SM.view=o.view;if(G[o.genre])SM.genre=o.genre;else if(typeof o.genre==="string")SM.laterGenre=o.genre;if(Array.isArray(o.secs))SM.secs=o.secs;if(Array.isArray(o.names)&&o.names.length===4)SM.names=o.names}}catch(e){}})();
function persist(){lsSet(KEY,JSON.stringify({on:SM.on,view:SM.view,genre:SM.genre,secs:SM.secs,names:SM.names}))}
function fromSong(){var old=SM.secs||[],out=[];S.song.forEach(function(e){if(e.sc>=0){var o=old[out.length];out.push({n:(o&&o.sc===e.sc&&o.n)?o.n:SM.names[e.sc]||("Scene "+(e.sc+1)),sc:e.sc,len:e.len})}});
 if(!out.length)out=[{n:SM.names[0],sc:0,len:8}];SM.secs=out}
function inSync(){if(!SM.secs)return false;var live=S.song.filter(function(e){return e.sc>=0});if(live.length!==SM.secs.length)return false;
 for(var i=0;i<live.length;i++)if(live[i].sc!==SM.secs[i].sc||live[i].len!==SM.secs[i].len)return false;return true}
function commit(note){S.song=SM.secs.map(function(s){return{sc:s.sc,len:s.len}});S.songOn=true;
 try{MB.buildSong();MB.paintScenes();MB.save()}catch(e){}persist();paint();if(note)say(note)}
function total(){return SM.secs.reduce(function(a,s){return a+s.len},0)}
function say(t){var m=$("#smMsg");if(m)m.textContent=t}

/* ---------- edits ---------- */
function selRange(){if(!SM.sel.length)return null;var a=Math.min.apply(null,SM.sel),b=Math.max.apply(null,SM.sel);return[a,b]}
function merge(a,b){if(a<0||b>=SM.secs.length||a>=b)return false;var keep=SM.secs[a],len=0;for(var i=a;i<=b;i++)len+=SM.secs[i].len;
 SM.secs.splice(a,b-a+1,{n:keep.n,sc:keep.sc,len:len});SM.sel=[a];return true}
function act(t){
 var r=selRange();
 if(t==="add"){var at=r?r[1]+1:SM.secs.length,base=r?SM.secs[r[1]]:{sc:0};SM.secs.splice(at,0,{n:SM.names[base.sc],sc:base.sc,len:8});SM.sel=[at];commit("Added a section.");return}
 if(!r){say("Tap a section box first.");return}
 var i=r[0],s=SM.secs[i];
 if(t==="split"){if(r[0]!==r[1]){say("Split works on one box. Tap just one.");return}if(s.len<2){say("A 1-bar box can't split.");return}
  var h=Math.floor(s.len/2);SM.secs.splice(i,1,{n:s.n,sc:s.sc,len:s.len-h},{n:s.n+" 2",sc:s.sc,len:h});SM.sel=[i];commit("Split "+s.n+" down the middle: "+(s.len-h)+" + "+h+" bars.");return}
 if(t==="jl"){if(merge(r[0]-1,r[1]))commit("Joined with the box on the left.");else say("Nothing on the left to join.");return}
 if(t==="jr"){if(merge(r[0],r[1]+1))commit("Joined with the box on the right.");else say("Nothing on the right to join.");return}
 if(t==="jb"){var a=Math.max(0,r[0]-1),b=Math.min(SM.secs.length-1,r[1]+1);if(b>a&&merge(a,b))commit("Joined with both sides.");else say("Nothing beside it to join.");return}
 if(t==="js"){if(r[0]===r[1]){say("Turn on Select more, then tap two or more boxes.");return}merge(r[0],r[1]);commit("Joined the selected boxes into one.");return}
 if(t==="lm"||t==="lp"){var steps=[1,2,4,8,12,16,24,32,48,64],k=steps.indexOf(s.len);if(k<0){k=0;while(k<steps.length-1&&steps[k]<s.len)k++}
  k=Math.max(0,Math.min(steps.length-1,k+(t==="lp"?1:-1)));SM.secs.forEach(function(x,q){if(SM.sel.indexOf(q)>=0)x.len=steps[k]});commit();return}
 if(t==="del"){if(SM.secs.length-(r[1]-r[0]+1)<1){say("Keep at least one section.");return}SM.secs.splice(r[0],r[1]-r[0]+1);SM.sel=[Math.min(r[0],SM.secs.length-1)];commit("Removed.");return}
 if(t==="dup"){var cp=SM.secs.slice(r[0],r[1]+1).map(function(x){return{n:x.n,sc:x.sc,len:x.len}});Array.prototype.splice.apply(SM.secs,[r[1]+1,0].concat(cp));SM.sel=cp.map(function(_,q){return r[1]+1+q});commit("Copied after itself.");return}
}

/* ---------- UI ---------- */
function build(){
 var top=document.createElement("section");top.id="smTop";top.className="smOnly";top.setAttribute("aria-label","Studio mode: song arrangement");
 top.innerHTML='<div class="smHead"><b class="smBrand">Studio</b>'+
  '<label class="smk">Genre<select id="smGenre">'+(function(){var h='',f='';GK.forEach(function(k){if(G[k].f!==f){if(f)h+='</optgroup>';f=G[k].f;h+='<optgroup label="'+esc(f)+'">'}h+='<option value="'+k+'">'+esc(G[k].n)+' · '+G[k].bpm+'</option>'});return h+'</optgroup>'})()+'</select></label>'+
  '<button id="smLoad" class="pri" type="button">Load genre</button>'+
  '<label class="smk">Feel<select id="smFeel"><option value="straight">Straight 4/4</option><option value="swing">Swing</option><option value="late">Late swing (2 to 1)</option><option value="tri">12/8 triplets</option><option value="three">3/4 waltz</option></select></label><button id="smRestore" type="button">Restore my setup</button>'+
  '<label class="smk">View<select id="smView"><option value="join">Stage and brain joined</option><option value="split">Stage and brain split</option><option value="stage">Stage only</option></select></label></div>'+
  '<div class="smInfo" id="smInfo"></div>'+
  '<div class="smArrWrap"><div class="smRuler" id="smRuler"></div><div class="smArr" id="smArr" role="listbox" aria-multiselectable="true" aria-label="Song sections"></div></div>'+
  '<div class="smTools" id="smTools">'+
   '<button data-t="split" type="button">✂ Split middle</button><button data-t="jl" type="button">⇤ Join left</button><button data-t="jr" type="button">Join right ⇥</button><button data-t="jb" type="button">⇤ Join both sides ⇥</button>'+
   '<button data-t="multi" id="smMulti" type="button" aria-pressed="false">Select more: off</button><button data-t="js" type="button">Join selected</button>'+
  '</div><div class="smTools">'+
   '<span class="smGrp" id="smScn" aria-label="Which scene this section plays"></span>'+
   '<span class="smGrp"><button data-t="lm" type="button" aria-label="Fewer bars">−</button><span id="smLen" class="smLen"></span><button data-t="lp" type="button" aria-label="More bars">+</button></span>'+
   '<label class="smk">Name<select id="smName"></select></label>'+
   '<button data-t="dup" type="button">Copy</button><button data-t="add" type="button">+ Section</button><button data-t="del" type="button">✕ Remove</button>'+
  '</div><div class="smMsg" id="smMsg" aria-live="polite">Tap a box to pick it. Tap a seam between two boxes to join them, or ✂ inside a picked box to split it in the middle.</div>';
 var anchor=$("#demoCard");anchor.parentNode.insertBefore(top,anchor);
 /* toggle button in the title row and the play bar */
 var tg=document.createElement("button");tg.id="smToggle";tg.type="button";tg.className="smToggle";tg.setAttribute("aria-pressed","false");
 var h1=document.querySelector("h1");h1.parentNode.insertBefore(tg,h1.nextSibling);
 /* bottom dock */
 var dock=document.createElement("div");dock.id="smDock";dock.className="smOnly";
 dock.innerHTML='<button id="smPlay" class="pri" type="button">▶ Play</button><div class="smPos"><b id="smSec">Ready</b><span id="smBar"></span></div><button id="smRec" type="button">● Rec</button><button id="smTop2" type="button" aria-label="Back to the arrangement">▲</button>';
 document.body.appendChild(dock);
 /* stage overlay: section name */
 var ov=document.createElement("div");ov.id="smOv";ov.className="smOnly";$("#stagebox").appendChild(ov);
 /* wrap stage + brain so they can be joined side by side */
 var sb=$("#stagebox"),bb=$("#brainBox"),wrap=document.createElement("div");wrap.id="smStageRow";sb.parentNode.insertBefore(wrap,sb);wrap.appendChild(sb);wrap.appendChild(bb);
 /* names */
 var nm=["Intro","Verse","Pre-chorus","Build","Drop","Chorus","Breakdown","Bridge","Drop 2","Outro"];
 $("#smName").innerHTML=nm.map(function(n){return'<option>'+n+'</option>'}).join("")+'<option value="__">Type a name…</option>';

 tg.onclick=function(){setOn(!SM.on)};
 $("#smGenre").value=SM.genre;$("#smView").value=SM.view;
 $("#smFeel").value=S.feel||"straight";
 $("#smFeel").onchange=function(){S.feel=this.value;try{MB.save()}catch(e){}say(FEELS[S.feel])};
 $("#smGenre").onchange=function(){SM.genre=this.value;persist();info()};
 $("#smView").onchange=function(){SM.view=this.value;persist();view()};
 $("#smLoad").onclick=loadGenre;
 $("#smRestore").onclick=function(){var b=$("#songBack");if(b)b.click()};
 $("#smPlay").onclick=function(){$("#play").click()};
 $("#smRec").onclick=function(){$("#rec").click()};
 $("#smTop2").onclick=function(){try{$("#smTop").scrollIntoView({behavior:"smooth",block:"start"})}catch(e){}};
 $("#smTools").parentNode.addEventListener("click",function(e){var b=e.target.closest("button[data-t]");if(!b)return;var t=b.dataset.t;
  if(t==="multi"){SM.multi=!SM.multi;b.textContent="Select more: "+(SM.multi?"on":"off");b.setAttribute("aria-pressed",SM.multi?"true":"false");b.classList.toggle("act",SM.multi);if(!SM.multi&&SM.sel.length>1)SM.sel=[SM.sel[SM.sel.length-1]];paint();return}
  act(t)});
 $("#smScn").addEventListener("click",function(e){var b=e.target.closest("button[data-sc]");if(!b)return;var sc=+b.dataset.sc;if(!SM.sel.length){say("Tap a section box first.");return}
  SM.sel.forEach(function(q){var s=SM.secs[q];if(s.n===SM.names[s.sc])s.n=SM.names[sc];s.sc=sc});S.scene=sc;try{MB.refresh()}catch(e){}commit("Now plays scene "+(sc+1)+" ("+SM.names[sc]+").")});
 $("#smName").onchange=function(){var v=this.value;if(!SM.sel.length){say("Tap a section box first.");return}
  if(v==="__"){var t=null;try{t=window.prompt("Name this section","")}catch(e){}if(!t){paint();return}v=String(t).slice(0,24)}
  SM.sel.forEach(function(q){SM.secs[q].n=v});commit()};
 $("#smArr").addEventListener("click",function(e){
  var j=e.target.closest("button.smSeam");if(j){var a=+j.dataset.a;merge(a,a+1);commit("Joined across the middle.");return}
  var x=e.target.closest("button.smCut");if(x){SM.sel=[+x.dataset.i];act("split");return}
  var b=e.target.closest(".smSec");if(!b)return;var i=+b.dataset.i;
  if(SM.multi){var k=SM.sel.indexOf(i);if(k>=0)SM.sel.splice(k,1);else SM.sel.push(i)}else SM.sel=[i];
  var s=SM.secs[i];S.scene=s.sc;try{MB.refresh();MB.paintScenes()}catch(e2){}
  if(MB.playing()&&!SM.multi){var bar=0;for(var q=0;q<i;q++)bar+=SM.secs[q].len;MB.seekBar(bar)}
  paint()});
 $("#songrow").addEventListener("change",function(){setTimeout(function(){if(!inSync()){fromSong();persist();paint()}},0)});
}
function setOn(v){SM.on=v;document.body.classList.toggle("sm",v);var tg=$("#smToggle");tg.textContent=v?"Studio mode: on":"🎛 Studio mode";tg.setAttribute("aria-pressed",v?"true":"false");tg.classList.toggle("act",v);
 if(v){if(!inSync())fromSong();if(!S.songOn){S.songOn=true;try{MB.paintScenes();MB.save()}catch(e){}}}
 persist();view();info();paint()}
function view(){document.body.classList.remove("smJoin","smSplit","smStage");document.body.classList.add(SM.view==="split"?"smSplit":SM.view==="stage"?"smStage":"smJoin")}
function info(){var g=G[SM.genre];$("#smInfo").innerHTML='<b>'+esc(g.n)+'</b> · '+g.bpm+' BPM (usual '+g.lo+' to '+g.hi+')'+(g.from?' · Inspired by '+esc(g.from):'')+(g.feel&&g.feel!=="straight"?' · '+esc(FEELS[g.feel].split(":")[0]):'')+' · '+esc(g.d)+' <span class="smDim">Load genre swaps in its drums, bass, lead, pad and vocal tracks and a full song map. Your current setup is kept, and Restore my setup brings it back.</span>'}
var FEELS={straight:"Straight: 16 even steps a bar.",swing:"Swing: every second 16th lands a little late.",late:"Late swing: steps come in pairs, and the first of each pair lasts twice as long as the second.",tri:"12/8 triplets: each beat splits in three, so a bar uses the first 12 steps.",three:"3/4 waltz: three beats a bar, so a bar uses the first 12 steps."};
var SH=[210,38,0,275];
function paint(){
 if(!SM.secs)fromSong();
 var tot=total(),arr=$("#smArr"),h="",ruler="",acc=0;
 SM.sel=SM.sel.filter(function(q){return q<SM.secs.length});
 SM.secs.forEach(function(s,i){var on=SM.sel.indexOf(i)>=0;
  h+='<div class="smSec'+(on?" on":"")+'" data-i="'+i+'" role="option" aria-selected="'+on+'" style="flex:'+s.len+' 0 0;--sh:'+SH[s.sc]+'" title="'+esc(s.n)+': '+s.len+' bars, scene '+(s.sc+1)+'">'+
   '<b>'+esc(s.n)+'</b><span>'+s.len+' bars · '+esc(SM.names[s.sc])+'</span>'+(on&&!SM.multi&&s.len>1?'<button type="button" class="smCut" data-i="'+i+'" aria-label="Split '+esc(s.n)+' in the middle">✂</button>':'')+'</div>';
  if(i<SM.secs.length-1)h+='<button type="button" class="smSeam" data-a="'+i+'" aria-label="Join '+esc(s.n)+' with '+esc(SM.secs[i+1].n)+'">⋈</button>';
  ruler+='<span style="flex:'+s.len+' 0 0">'+(acc+1)+'</span>';acc+=s.len});
 arr.innerHTML=h+'<i class="smHeadLine" id="smHeadLine"></i>';$("#smRuler").innerHTML=ruler;
 var r=selRange(),cur=r?SM.secs[r[0]]:null;
 $("#smLen").textContent=cur?(SM.sel.length>1?SM.sel.length+" boxes · ":"")+cur.len+" bars":"– bars";
 $("#smScn").innerHTML='Scene '+[0,1,2,3].map(function(k){return'<button type="button" data-sc="'+k+'" class="'+(cur&&cur.sc===k?"act":"")+'" style="--sh:'+SH[k]+'">'+(k+1)+' '+esc(SM.names[k])+'</button>'}).join("");
 if(cur){var o=[].slice.call($("#smName").options).some(function(x){return x.value===cur.n});if(!o){var op=document.createElement("option");op.textContent=cur.n;$("#smName").insertBefore(op,$("#smName").lastChild)}$("#smName").value=cur.n}
 var mins=S.climb?MB.barsToSec(tot):tot*16*60/S.bpm/4,mm=Math.floor(mins/60),ss=Math.round(mins%60);
 $("#smBar").textContent=tot+" bars · about "+mm+":"+(ss<10?"0":"")+ss+(S.climb?" · climbs from "+Math.round(S.bpm*S.climb.r)+" to ":" at ")+S.bpm+" BPM";
 /* scene buttons in the old bar show the scene names too */
 var sb=document.querySelectorAll("#scenes button");for(var k=0;k<sb.length;k++)sb[k].textContent=SM.on?(k+1)+" "+SM.names[k]:"Scene "+(k+1);
}
function loadGenre(){var k=$("#smGenre").value;SM.genre=k;
 try{MB.backup()}catch(e){}
 var o=setupFor(k);MB.applySetup(o);
 SM.names=(G[k].scn||SCN).slice();SM.secs=G[k].map.map(function(s){return{n:s[0],sc:s[1],len:s[2]}});SM.sel=[0];
 try{$("#smFeel").value=S.feel}catch(e){}persist();paint();say(G[k].n+" loaded: "+SM.secs.length+" sections, "+total()+" bars. Press Play. Every pattern is yours to change below.");
 try{$("#play").click()}catch(e){}}

/* ---------- playhead ---------- */
var lastSec=-2;
function loop(){
 if(SM.on&&SM.secs){
  var playing=MB.playing(),pt=$("#play")?$("#play").textContent:"";var sp=$("#smPlay");if(sp&&sp.textContent!==pt)sp.textContent=pt;
  var rec=$("#rec"),sr=$("#smRec");if(rec&&sr){var live=rec.classList.contains("live");sr.classList.toggle("live",live);sr.textContent=live?"■ Stop rec":"● Rec"}
  var hl=$("#smHeadLine"),tot=total(),sec=-1,inBar=0,bar=0;
  if(playing&&S.songOn&&tot>0){bar=Math.floor(MB.step()/16)%tot;var acc=0;for(var i=0;i<SM.secs.length;i++){if(bar<acc+SM.secs[i].len){sec=i;inBar=bar-acc;break}acc+=SM.secs[i].len}
   var frac=(MB.step()%16)/((S.feel==="tri"||S.feel==="three")?12:16);if(hl){hl.style.display="block";hl.style.left=((bar+frac)/tot*100)+"%"}}
  else if(hl)hl.style.display="none";
  if(sec!==lastSec){lastSec=sec;var els=document.querySelectorAll("#smArr .smSec");for(var q=0;q<els.length;q++)els[q].classList.toggle("live",q===sec)}
  var ov=$("#smOv"),name=sec>=0?SM.secs[sec].n:"";
  if(sec>=0){$("#smSec").textContent=name+" · bar "+(inBar+1)+" of "+SM.secs[sec].len;if(ov){ov.textContent=name.toUpperCase()+"  "+(inBar+1)+"/"+SM.secs[sec].len;ov.style.display="block"}}
  else{$("#smSec").textContent=playing?(S.songOn?"Playing":"Looping one scene"):"Ready";if(ov)ov.style.display="none"}
 }
 document.body.classList.toggle("feel12",S.feel==="tri"||S.feel==="three");
 requestAnimationFrame(loop)}

build();setOn(SM.on||/[?&#]studio\b|#studio-mode/.test(location.search+location.hash));info();loop();
window.__mbStudio={genres:G,setupFor:setupFor,state:SM,act:act,paint:paint,commit:commit,persist:persist,total:total,say:say,info:info};
})();
