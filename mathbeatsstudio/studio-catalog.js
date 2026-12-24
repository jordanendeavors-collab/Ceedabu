/* Math Beats Studio: open any song from the Music Catalog here
   A link like studio.html#open=rs-03 opens that song, not playing, ready to change. Three kinds:
   p: the 30 album-plan songs (Five Doors to Breakbeat Revival) open with their own drums, bass and leads
   f: the 8 Steady State songs open with their own patterns (the held heat layer is left out)
   s: carols, classics and the piano albums open as a song beat: the tune over the drums of its own style
   The Live Band House songs have their own links in studio-songs.js. Offline, no outside files. */
(function(){
"use strict";
var MB=window.__mb,ST=window.__mbStudio,SB=window.__mbSongBeats,AP=window.__mbAlbumPlans;if(!MB||!ST||!SB||!AP)return;
var S=MB.S;function $(q){return document.querySelector(q)}
/* key: ["s", tune, genre, its own tempo] | ["p", plan, track] | ["f", song] */
var MAP={"sp-01":["s","sp-01","newage",72],
 "sp-02":["s","sp-02","newage",76],
 "sp-03":["s","sp-03","newage",70],
 "sp-04":["s","sp-04","newage",80],
 "sp-05":["s","sp-05","newage",74],
 "sp-06":["s","sp-06","newage",68],
 "sp-07":["s","sp-07","newage",66],
 "rs-01":["s","rs-01","prog",124],
 "rs-02":["s","rs-02","prog",126],
 "rs-03":["s","rs-03","prog",128],
 "rs-04":["s","rs-04","prog",124],
 "rs-05":["s","rs-05","prog",126],
 "rs-06":["s","rs-06","prog",122],
 "rs-07":["s","rs-07","prog",120],
 "mo-01":["s","mo-01","trance",128],
 "mo-02":["s","mo-02","trance",130],
 "mo-03":["s","mo-03","trance",128],
 "mo-04":["s","mo-04","trance",126],
 "mo-05":["s","mo-05","trance",132],
 "mo-06":["s","mo-06","trance",128],
 "mo-07":["s","mo-07","trance",130],
 "gs-01":["s","gs-01","chill",96],
 "gs-02":["s","gs-02","chill",100],
 "gs-03":["s","gs-03","chill",94],
 "gs-04":["s","gs-04","chill",98],
 "gs-05":["s","gs-05","chill",102],
 "gs-06":["s","gs-06","chill",92],
 "gs-07":["s","gs-07","chill",90],
 "ss-01":["f",1],
 "ss-02":["f",2],
 "ss-03":["f",3],
 "ss-04":["f",4],
 "ss-05":["f",5],
 "ss-06":["f",6],
 "ss-07":["f",7],
 "ss-08":["f",8],
 "cs2-01":["s","canon","synthwave"],
 "cs2-02":["s","ode","trance"],
 "cs2-03":["s","green","landler"],
 "cs2-04":["s","elise","melotech"],
 "cs2-05":["s","amazing","worship"],
 "cs2-06":["s","joy","bigroom"],
 "cs2-07":["s","jingle","happy"],
 "cs2-08":["s","deck","moomba"],
 "cs2-09":["s","reindeer","hardstyle"],
 "cs2-10":["s","spinningtop","happy"],
 "cs2-11":["s","sevenlights","moodtrap"],
 "cs2-12":["s","lanterns","garage"],
 "cs2-13":["s","midwinter","polska"],
 "cs2-14":["s","silent","deep"],
 "cs2-15":["s","silent","newage"],
 "ss-silent":["s","silent","house"],
 "cr-01":["s","amazing","hardcore"],
 "cr-02":["s","silent","hardcore"],
 "cr-03":["s","noel","hardcore"],
 "cr-04":["s","deck","dnb"],
 "cr-05":["s","deck","liquid"],
 "cl-04":["s","nachtmusik","garage"],
 "cl-01":["s","auld","ballad"],
 "cl-05":["s","fifth","melodub"],
 "cl-03":["s","sugarplum","future"],
 "hc-02":["s","angels","tribal"],
 "hc-03":["s","manger","newage"],
 "hc-05":["s","godrest","trap"],
 "hc-06":["s","hark","orchedm"],
 "hc-08":["s","jollynick","house"],
 "hc-10":["s","maoztzur","symph"],
 "hc-11":["s","tannenbaum","bell12"],
 "hc-12":["s","faithful","prog"],
 "hc-13":["s","oychanukah","tech"],
 "hc-14":["s","shchedryk","psy"],
 "hc-16":["s","noel","breaks"],
 "hc-17":["s","hollyivy","afro"],
 "hc-18":["s","housetop","jungle"],
 "hc-19":["s","kings","techno"],
 "no-02":["s","dulci","baroque"],
 "no-10":["s","wenceslas","baroque"],
 "no-01":["s","hosianna","symph"],
 "no-07":["s","polska1814","polska"],
 "no-11":["s","noel","symph"],
 "no-08":["s","lucia","newage"],
 "no-04":["s","jegglad","landler"],
 "no-03":["s","mountainking","orchedm"],
 "no-09":["s","taivas","chill"],
 "no-06":["s","nujul","landler"],
 "fd-01":["p",0,0],
 "fd-02":["p",0,1],
 "fd-03":["p",0,2],
 "fd-04":["p",0,3],
 "fd-05":["p",0,4],
 "ps-01":["p",1,0],
 "ps-02":["p",1,1],
 "ps-03":["p",1,2],
 "ps-04":["p",1,3],
 "ps-05":["p",1,4],
 "ps-06":["p",1,5],
 "ps-07":["p",1,6],
 "eol-01":["p",2,0],
 "eol-02":["p",2,1],
 "eol-03":["p",2,2],
 "eol-04":["p",2,3],
 "eol-05":["p",2,4],
 "eol-06":["p",2,5],
 "eol-07":["p",2,6],
 "bt-01":["p",3,0],
 "bt-02":["p",3,1],
 "bt-03":["p",3,2],
 "bt-04":["p",3,3],
 "bt-05":["p",3,4],
 "bt-06":["p",3,5],
 "br-01":["p",4,0],
 "br-02":["p",4,1],
 "br-03":["p",4,2],
 "br-04":["p",4,3],
 "br-05":["p",4,4]};
var FOCUS=[
 {"n":"Prime Pulse","bpm":120,"hz":55,"tun":"Just minor pentatonic","prog":[0,4,6,5],"say":"The pluck only plays on prime-numbered steps: 2, 3, 5, 7, 11, 13.","tr":[["kick","kdv",0,0.9,"0...0...0...0... 0...0...0...0... 0............... ................"],["clap","burg",2,0.5,"....0.......0... 0.0.0.0.00000000 ....0.......0... ................"],["hat","gs",4,0.3,"..0...0...0...0. 0.0.0.0.0.0.0.0. ..0...0...0...0. ................"],["sub","kdv",0,0.68,"0..0..0...0..2.. 0..0..0...0..2.. 0..0..0...0..2.. ................"],["pluck","wave",3,0.42,"..24.3.5...4.2.. ..24.3.5...7.5.. ..24.3.5...4.2.. ................"],["eq","heat",2,0.42,"0.......2....... 0.......2....... 0.......2....... ................"],["lead","schr",3,0.22,"5.......4...3... 7.......5...4... 5.......4...3... ................"]],"sc":["- - 0 - - 0 -","2 1 1 0 0 0 -","0 0 1 0 1 0 0","- - 0 - 0 0 1"]},
 {"n":"Golden Ratio Drive","bpm":124,"hz":49,"tun":"Just minor scale (7 stations)","prog":[0,8,6,5],"say":"The lead hits on steps 0, 5, 8 and 13, numbers from the Fibonacci run whose ratios close in on the golden ratio.","tr":[["kick","kdv",0,0.9,"0...0...0...0... 0...0...0...0... 0............... ................"],["clap","burg",2,0.48,"....0.......0... 0.0.0.0.00000000 ....0.......0... ................"],["hat","gs",4,0.3,"0.0.0.0.0.0.0.0. 0000000000000000 0.0.0.0.0.0.0.0. ................"],["sub","kdv",0,0.66,"0.0.0.0.0.0.0.0. 0.0.0.0.0.0.0.0. 0.0.0.0.0.0.0.0. ................"],["lead","schr",3,0.24,"0....4..2....3.. 0....4..7....5.. 0....4..2....3.. ................"],["eq","heat",2,0.42,"0.......4....... 0.......4....... 0.......4....... ................"],["pluck","wave",4,0.3,"0.2.4.2.0.2.4.2. 0.2.4.7.4.2.0.2. 0.2.4.2.0.2.4.2. ................"]],"sc":["- - 0 - - 0 0","2 1 1 0 - 0 0","0 0 0 0 0 0 1","- - 0 - 1 0 1"]},
 {"n":"Fourier Lanes","bpm":126,"hz":46.25,"tun":"Just major pentatonic","prog":[0,7,4,5],"say":"Steady 16th-note arpeggio, like the sine waves that add up to any sound. Made for long drives.","tr":[["kick","kdv",0,0.9,"0...0...0...0... 0...0...0...0... 0............... ................"],["clap","burg",2,0.45,"....0.......0... 0.0.0.0.00000000 ....0.......0... ................"],["hat","gs",4,0.28,"..0...0...0...0. 0000000000000000 ..0...0...0...0. ................"],["bass","kdv",1,0.6,"..0...0...0...0. ..0...0...0...2. ..0...0...0...0. ................"],["pluck","wave",3,0.36,"0245024502450245 0245724502457245 0245024502450245 ................"],["eq","heat",2,0.42,"0............... 2............... 0............... ................"],["lead","schr",3,0.2,"4.......2...0... 5.......4...2... 4.......2...0... ................"]],"sc":["- - 0 - 0 0 -","2 1 1 0 0 0 -","0 0 1 0 1 0 0","- - 0 - 0 0 1"]},
 {"n":"Heat Equation","bpm":100,"hz":55,"tun":"Just minor scale (7 stations)","prog":[0,6,4,8],"say":"Half-time groove under a warm pad that spreads out like heat across a metal bar.","tr":[["kick","kdv",0,0.88,"0.....0...0..... 0.....0...0..0.. 0.....0...0..... ................"],["clap","burg",2,0.5,"........0....... ........0.....0. ........0....... ................"],["hat","gs",4,0.26,"0.0.0.0.0.0.0.0. 0.00.0.00.0.0.00 0.0.0.0.0.0.0.0. ................"],["bass","kdv",1,0.6,"0.....0...0..... 0.....0...2..... 0.....0...0..... ................"],["eq","heat",2,0.5,"0.......2....... 0.......4....... 0.......2....... ................"],["lead","schr",3,0.24,"0...2...4...3... 4...3...2...0... 0...2...4...3... ................"],["eq","wave",4,0.22,"0.......4....... 2.......7....... 0.......4....... ................"]],"sc":["- - 0 - 0 - 0","0 - 0 0 0 - -","0 0 1 0 0 0 1","- - - - 1 1 0"]},
 {"n":"Fibonacci Steps","bpm":128,"hz":41.2,"tun":"Just minor pentatonic","prog":[0,6,4,5],"say":"Notes land on steps 1, 2, 3, 5, 8 and 13. Mixed in 8D, so in headphones the parts circle around you.","tr":[["kick","kdv",0,0.9,"0...0...0...0... 0...0...0...0... 0............... ................"],["clap","burg",2,0.45,"....0.......0... 0.0.0.0.00000000 ....0.......0... ................"],["hat","gs",4,0.28,"..0...0...0...0. 0.0.0.0.0.0.0.0. ..0...0...0...0. ................"],["sub","kdv",0,0.66,"0...0...0...0... 0...0...0...2... 0...0...0...0... ................"],["lead","schr",3,0.22,".012.3..4....2.. .012.3..5....4.. .012.3..4....2.. ................"],["eq","heat",2,0.42,"0............... 3............... 0............... ................"],["pluck","wave",4,0.3,".0.2.0.3.0.2.0.4 .0.2.0.3.0.5.0.4 .0.2.0.3.0.2.0.4 ................"]],"sc":["- - 0 - - 0 0","2 1 1 0 0 0 -","0 0 1 0 0 0 1","- - 0 - 1 0 1"]},
 {"n":"Standing Wave","bpm":122,"hz":55,"tun":"Just minor pentatonic","prog":[0,0,4,0],"say":"Minimal and locked in: a string that holds one shape while the drums move around it.","tr":[["kick","kdv",0,0.9,"0...0...0...0... 0...0...0...0... 0............... ................"],["clap","burg",2,0.42,"....0.......0... ....0.......0.0. ....0.......0... ................"],["hat","gs",4,0.3,"..0...0...0...0. 0.00.00.0.00.00. ..0...0...0...0. ................"],["perc","flow",1,0.4,"...0.....0....0. ...0..0..0..0.0. ...0.....0....0. ................"],["sub","kdv",0,0.66,"0..0..0...0..... 0..0..0...0..2.. 0..0..0...0..... ................"],["eq","wave",3,0.42,"0.....3.....2... 0.....3.....4... 0.....3.....2... ................"],["sticks","gs",3,0.26,"..0..0..0..0..0. ..0..0..0..0..00 ..0..0..0..0..0. ................"]],"sc":["- - 0 0 - 0 -","0 - 1 0 0 0 0","0 0 1 1 1 0 1","- - - 0 - 1 0"]},
 {"n":"Euler's Night","bpm":110,"hz":49,"tun":"Just major scale (7 stations)","prog":[0,5,7,4],"say":"Soft bells and a gentle swing for late work. Four chords, the same loop that holds up a lot of pop music.","tr":[["kick","kdv",0,0.85,"0.......0.0..... 0.......0.0...0. 0.......0.0..... ................"],["clap","burg",2,0.45,"....0.......0... ....0.......0..0 ....0.......0... ................"],["hat","gs",4,0.26,"..0...0...0...00 0.0.0.000.0.0.00 ..0...0...0...00 ................"],["bass","kdv",1,0.6,"0.......0.2..... 0.......0.4..... 0.......0.2..... ................"],["eq","wave",3,0.3,"0...4...7...4... 2...4...9...7... 0...4...7...4... ................"],["eq","heat",2,0.48,"0.......2....... 4.......2....... 0.......2....... ................"],["pluck","wave",4,0.24,"..4...2...4...0. ..4...2...7...4. ..4...2...4...0. ................"]],"sc":["- - - - 0 0 -","0 - 0 0 0 0 -","0 0 1 0 1 0 0","- - - - 1 1 1"]},
 {"n":"Steady State","bpm":96,"hz":55,"tun":"Just major pentatonic","prog":[0,4,7,4],"say":"The closer. Everything settles: soft kick, guitar, and a pad that barely moves.","tr":[["kick","kdv",0,0.8,"0.......0....... 0.......0...0... 0.......0....... ................"],["hat","gs",4,0.22,"..0...0...0...0. ..0.0.0...0.0.0. ..0...0...0...0. ................"],["bass","kdv",1,0.55,"0.......0....... 0.......2....... 0.......0....... ................"],["guitar","wave",2,0.4,"0..2..4...2..1.. 0..2..4...5..4.. 0..2..4...2..1.. ................"],["eq","heat",2,0.5,"0............... 2............... 0............... ................"],["eq","wave",4,0.2,"........4....... ........5....... ........4....... ................"]],"sc":["- - - 0 0 -","0 0 0 0 0 -","0 1 1 1 0 0","- - - 1 1 0"]}];
var FMAP=[["Intro",0,8],["Build",1,8],["Drop",2,32],["Breakdown",3,16],["Build 2",1,8],["Drop 2",2,32],["Outro",0,8]];
var BEAT={kick:1,clap:1,hat:1,perc:1,sticks:1,sub:1,bass:1};
function clip(s){var a=[];for(var i=0;i<16;i++){var v=parseInt(s.charAt(i),36);a.push(isNaN(v)?-1:v)}return a}
function focusSetup(n){var x=FOCUS[n-1],main=-1,
 tracks=x.tr.map(function(t){return{voice:t[0],eq:t[1],oct:t[2],vol:t[3],clips:t[4].split(" ").map(clip)}}),
 scenes=x.sc.map(function(r){return r.split(" ").map(function(c){return c==="-"?{c:0,on:false}:{c:+c,on:true}})});
 tracks.forEach(function(t,i){if(main<0&&!BEAT[t.voice]&&!(t.voice==="eq"&&t.eq==="heat"))main=i});
 var o=MB.hush({feel:"straight",bpm:x.bpm,rootHz:x.hz,tun:x.tun,shiftI:0,prog:x.prog.slice(),bars:4,tracks:tracks,scenes:scenes,
  song:FMAP.map(function(q){return{sc:q[1],len:q[2]}}),songOn:true,scene:0});
 /* the held layer sleeps, and a part that only had that layer is opened by the tune instead */
 o.tracks.forEach(function(t){if(t.voice==="eq"&&t.eq==="heat"){t.held=1;t.quiet=1}});
 o.scenes.forEach(function(r){if(main>=0&&!r.some(function(c,i){return c.on&&!BEAT[tracks[i].voice]&&!tracks[i].quiet}))r[main]={c:0,on:true}});
 return o}
function mark(n,d){try{if(window.__mbNow)window.__mbNow.mark({src:"album",name:n,d:d})}catch(e){}}
function repaint(){try{ST.persist();ST.paint()}catch(e){}try{window.__mbBand.paint()}catch(e){}try{window.__mbOrch.paint()}catch(e){}}
function say(t){var m=$("#sgMsg");if(m)m.textContent=t;try{MB.msg(t)}catch(e){}}
function tempo(b){S.bpm=b;try{MB.syncGlobal()}catch(e){}try{MB.refresh()}catch(e){}MB.save()}
/* STY:START */
/* how each style of a song was recorded: studio genre, speed, beats per tune beat, [1 = a waltz played in four], lead, chords. "=" keeps the band and changes the lead */
var STY={"ss-01":{"reg":["steppers",74,0.5],"edm":["house",122,1],"hip":["oldschool",96,1],"orch":["symph",110,1],"classic":["baroque",120,1],"newage":["newage",84,1],"grunge":["rock",120,1]},
 "ss-02":{"reg":["reggae",76,0.5],"edm":["trance",134,1],"hip":["oldschool",96,1],"orch":["symph",114,1],"classic":["baroque",124,1],"newage":["newage",84,1],"grunge":["rock",124,1]},
 "ss-03":{"reg":["lovers",70,0.5],"edm":["trance",134,1],"hip":["oldschool",96,1],"orch":["symph",116,1],"classic":["baroque",126,1],"newage":["newage",84,1],"grunge":["rock",126,1]},
 "ss-04":{"reg":["dub",76,1],"edm":["house",122,1],"hip":["oldschool",96,1],"orch":["symph",92,1],"classic":["baroque",100,1],"newage":["newage",72,1],"grunge":["rock",100,1]},
 "ss-05":{"reg":["rocksteady",98,1],"edm":["house",128,1],"hip":["oldschool",96,1],"orch":["symph",118,1],"classic":["baroque",128,1],"newage":["newage",84,1],"grunge":["rock",126,1]},
 "ss-06":{"reg":["roots",72,0.5],"edm":["trance",134,1],"hip":["oldschool",96,1],"orch":["symph",112,1],"classic":["baroque",122,1],"newage":["newage",84,1],"grunge":["rock",122,1]},
 "ss-07":{"reg":["lovers",70,0.5],"edm":["house",122,1],"hip":["oldschool",96,1],"orch":["symph",101,1],"classic":["baroque",110,1],"newage":["newage",79,1],"grunge":["rock",110,1]},
 "ss-08":{"reg":["roots",82,1],"edm":["trance",134,1],"hip":["oldschool",96,1],"orch":["symph",88,1],"classic":["baroque",96,1],"newage":["newage",69,1],"grunge":["rock",96,1]},
 "cs2-01":{"reg":["lovers",70,1,0,"egtr","piano"],"orch":["symph",72,1,0,"clar","harp"],"classic":["baroque",76,1,0,"piano","harp"],"newage":["newage",60,1,0,"flute","harp"],"grunge":["rock",120,2,0,"lgtr","egtr"],"edm":["trance",134,2,0,"pluck","pluck"],"hip":["oldschool",84,1,0,"marimba","epiano"]},
 "cs2-02":{"reg":["rocksteady",98,1,0,"tpt","piano"],"orch":["symph",110,1,0,"clar","harp"],"classic":["baroque",120,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",120,1,0,"lgtr","egtr"],"edm":["house",122,1,0,"pluck","pluck"],"hip":["trap",68,0.5,0,"marimba","epiano"]},
 "cs2-03":{"reg":["roots",72,0.5,1,"asax","piano"],"orch":["symph",88,1,0,"clar","harp"],"classic":["baroque",96,1,0,"piano","harp"],"newage":["newage",69,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["dnb",172,1,1,"pluck","pluck"],"hip":["oldschool",84,0.5,1,"clar","epiano"]},
 "cs2-04":{"reg":["rocksteady",88,0.5,1,"piano","piano"],"orch":["symph",121,1,0,"flute","harp"],"classic":["baroque",132,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",92,0.5,1,"lgtr","egtr"],"edm":["house",128,1,1,"pluck","pluck"],"hip":["trap",76,0.5,1,"marimba","epiano"]},
 "cs2-05":{"reg":["lovers",70,0.5,1,"accord","piano"],"orch":["symph",77,1,0,"flute","harp"],"classic":["baroque",84,1,0,"piano","harp"],"newage":["newage",60,1,0,"flute","harp"],"grunge":["rock",112,1,1,"lgtr","egtr"],"edm":["house",122,1,1,"pluck","pluck"],"hip":["oldschool",96,1,1,"tpt","epiano"]},
 "cs2-06":{"reg":["reggae",86,1,0,"asax","piano"],"orch":["symph",92,1,0,"tpt","harp"],"classic":["baroque",100,1,0,"piano","harp"],"newage":["newage",72,1,0,"flute","harp"],"grunge":["rock",100,1,0,"lgtr","egtr"],"edm":["trance",134,1,0,"pluck","pluck"],"hip":["trap",76,1,0,"piano","epiano"]},
 "cs2-07":{"reg":["ska",120,1,0,"steel","piano"],"orch":["symph",110,1,0,"tpt","harp"],"classic":["baroque",120,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",120,1,0,"lgtr","egtr"],"edm":["trance",134,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"piano","epiano"]},
 "cs2-08":{"reg":["reggae",76,0.5,0,"tpt","piano"],"orch":["symph",110,1,0,"clar","harp"],"classic":["baroque",120,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",120,1,0,"lgtr","egtr"],"edm":["dnb",176,2,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"tpt","epiano"]},
 "cs2-09":{"reg":["ska",128,1,0,"accord","piano"],"orch":["symph",117,1,0,"clar","harp"],"classic":["baroque",128,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",126,1,0,"lgtr","egtr"],"edm":["trance",134,1,0,"pluck","pluck"],"hip":["oldschool",84,0.5,0,"marimba","epiano"]},
 "cs2-10":{"reg":["rocksteady",88,0.5,1,"steel","piano"],"orch":["symph",121,1,0,"flute","harp"],"classic":["baroque",132,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",92,0.5,1,"lgtr","egtr"],"edm":["trance",140,1,1,"pluck","pluck"],"hip":["oldschool",88,0.5,1,"marimba","epiano"]},
 "cs2-11":{"reg":["reggae",86,1,0,"accord","piano"],"orch":["symph",92,1,0,"flute","harp"],"classic":["baroque",100,1,0,"piano","harp"],"newage":["newage",72,1,0,"flute","harp"],"grunge":["rock",100,1,0,"lgtr","egtr"],"edm":["trance",134,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"piano","epiano"]},
 "cs2-12":{"reg":["roots",72,0.5,0,"steel","piano"],"orch":["symph",106,1,0,"clar","harp"],"classic":["baroque",116,1,0,"piano","harp"],"newage":["newage",83,1,0,"flute","harp"],"grunge":["rock",116,1,0,"lgtr","egtr"],"edm":["trance",134,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"tpt","epiano"]},
 "cs2-13":{"reg":["roots",75,0.5,1,"accord","piano"],"orch":["symph",103,1,0,"flute","harp"],"classic":["baroque",112,1,0,"piano","harp"],"newage":["newage",80,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["house",128,1,1,"pluck","pluck"],"hip":["oldschool",84,0.5,1,"tpt","epiano"]},
 "cs2-14":{"reg":["lovers",70,0.5,1,"accord","piano"],"orch":["symph",88,1,0,"flute","harp"],"classic":["baroque",96,1,0,"piano","harp"],"newage":["newage",69,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["house",128,1,1,"pluck","pluck"],"hip":["trap",68,0.5,1,"clar","epiano"]},
 "cs2-15":{"reg":["dub",68,0.5,1,"egtr","piano"],"orch":["symph",76,1,0,"clar","harp"],"classic":["baroque",96,1,0,"piano","harp"],"newage":["newage",69,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["trance",134,1,1,"pluck","pluck"],"hip":["oldschool",84,0.5,1,"epiano","epiano"]},
 "ss-silent":{"reg":["lovers",70,0.5,1,"accord","piano"],"orch":["symph",88,1,0,"flute","harp"],"classic":["baroque",96,1,0,"piano","harp"],"newage":["newage",69,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["house",128,1,1,"pluck","pluck"],"hip":["trap",68,0.5,1,"clar","epiano"]},
 "cr-01":{"reg":["lovers",70,0.5,1,"accord","piano"],"orch":["symph",77,1,0,"flute","harp"],"classic":["baroque",84,1,0,"piano","harp"],"newage":["newage",60,1,0,"flute","harp"],"grunge":["rock",112,1,1,"lgtr","egtr"],"edm":["house",122,1,1,"pluck","pluck"],"hip":["oldschool",96,1,1,"tpt","epiano"]},
 "cr-02":{"reg":["lovers",70,0.5,1,"accord","piano"],"orch":["symph",88,1,0,"flute","harp"],"classic":["baroque",96,1,0,"piano","harp"],"newage":["newage",69,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["house",128,1,1,"pluck","pluck"],"hip":["trap",68,0.5,1,"clar","epiano"]},
 "cr-03":{"reg":["rocksteady",84,0.5,1,"egtr","piano"],"orch":["symph",95,1,0,"flute","harp"],"classic":["baroque",104,1,0,"piano","harp"],"newage":["newage",74,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["house",128,1,1,"pluck","pluck"],"hip":["oldschool",84,0.5,1,"flute","epiano"]},
 "cr-04":{"reg":["reggae",76,0.5,0,"tpt","piano"],"orch":["symph",110,1,0,"clar","harp"],"classic":["baroque",120,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",120,1,0,"lgtr","egtr"],"edm":["dnb",176,2,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"tpt","epiano"]},
 "cr-05":{"reg":["ska",120,1,0,"accord","piano"],"orch":["symph",96,1,0,"flute","harp"],"classic":["baroque",120,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",120,1,0,"lgtr","egtr"],"edm":["trance",134,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"flute","epiano"]},
 "cl-04":{"reg":["ska",120,1,0,"asax","piano"],"orch":["symph",110,1,0,"flute","harp"],"classic":["baroque",120,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",120,1,0,"lgtr","egtr"],"edm":["dnb",176,2,0,"pluck","pluck"],"hip":["trap",68,0.5,0,"flute","epiano"]},
 "cl-01":{"reg":["lovers",80,1,0,"asax","piano"],"orch":["symph",77,1,0,"flute","harp"],"classic":["baroque",84,1,0,"piano","harp"],"newage":["newage",60,1,0,"flute","harp"],"grunge":["rock",92,1,0,"lgtr","egtr"],"edm":["house",128,2,0,"pluck","pluck"],"hip":["trap",76,1,0,"piano","epiano"]},
 "cl-05":{"reg":["steppers",84,1,0,"accord","piano"],"orch":["symph",99,1,0,"clar","harp"],"classic":["baroque",108,1,0,"piano","harp"],"newage":["newage",77,1,0,"flute","harp"],"grunge":["rock",108,1,0,"lgtr","egtr"],"edm":["trance",134,1,0,"pluck","pluck"],"hip":["trap",68,0.5,0,"epiano","epiano"]},
 "cl-03":{"reg":["dub",68,0.5,0,"steel","piano"],"orch":["symph",95,1,0,"flute","harp"],"classic":["baroque",104,1,0,"piano","harp"],"newage":["newage",74,1,0,"flute","harp"],"grunge":["rock",104,1,0,"lgtr","egtr"],"edm":["house",122,1,0,"pluck","pluck"],"hip":["trap",68,0.5,0,"flute","epiano"]},
 "hc-02":{"reg":["roots",82,1,0,"accord","piano"],"orch":["symph",95,1,0,"clar","harp"],"classic":["baroque",104,1,0,"piano","harp"],"newage":["newage",74,1,0,"flute","harp"],"grunge":["rock",104,1,0,"lgtr","egtr"],"edm":["trance",134,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"piano","epiano"]},
 "hc-03":{"reg":["lovers",70,0.5,1,"piano","piano"],"orch":["symph",77,1,0,"clar","harp"],"classic":["baroque",84,1,0,"piano","harp"],"newage":["newage",60,1,0,"flute","harp"],"grunge":["rock",112,1,1,"lgtr","egtr"],"edm":["trance",134,1,1,"pluck","pluck"],"hip":["oldschool",96,1,1,"marimba","epiano"]},
 "hc-05":{"reg":["steppers",84,1,0,"accord","piano"],"orch":["symph",92,1,0,"tpt","harp"],"classic":["baroque",100,1,0,"piano","harp"],"newage":["newage",72,1,0,"flute","harp"],"grunge":["rock",100,1,0,"lgtr","egtr"],"edm":["house",122,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"clar","epiano"]},
 "hc-06":{"reg":["reggae",86,1,0,"tpt","piano"],"orch":["symph",92,1,0,"tpt","harp"],"classic":["baroque",100,1,0,"piano","harp"],"newage":["newage",72,1,0,"flute","harp"],"grunge":["rock",100,1,0,"lgtr","egtr"],"edm":["house",122,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"epiano","epiano"]},
 "hc-08":{"reg":["rocksteady",98,1,0,"accord","piano"],"orch":["symph",99,1,0,"tpt","harp"],"classic":["baroque",108,1,0,"piano","harp"],"newage":["newage",77,1,0,"flute","harp"],"grunge":["rock",108,1,0,"lgtr","egtr"],"edm":["trance",134,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"flute","epiano"]},
 "hc-10":{"reg":["lovers",80,1,0,"flute","piano"],"orch":["symph",77,1,0,"clar","harp"],"classic":["baroque",84,1,0,"piano","harp"],"newage":["newage",60,1,0,"flute","harp"],"grunge":["rock",92,1,0,"lgtr","egtr"],"edm":["trance",140,2,0,"pluck","pluck"],"hip":["trap",76,1,0,"clar","epiano"]},
 "hc-11":{"reg":["rocksteady",98,1,1,"flute","piano"],"orch":["symph",88,1,0,"tpt","harp"],"classic":["baroque",96,1,0,"piano","harp"],"newage":["newage",69,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["house",128,1,1,"pluck","pluck"],"hip":["oldschool",84,0.5,1,"flute","epiano"]},
 "hc-12":{"reg":["roots",82,1,0,"flute","piano"],"orch":["symph",88,1,0,"clar","harp"],"classic":["baroque",96,1,0,"piano","harp"],"newage":["newage",69,1,0,"flute","harp"],"grunge":["rock",96,1,0,"lgtr","egtr"],"edm":["house",122,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"clar","epiano"]},
 "hc-13":{"reg":["ska",132,1,0,"piano","piano"],"orch":["symph",121,1,0,"clar","harp"],"classic":["baroque",132,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",126,1,0,"lgtr","egtr"],"edm":["dnb",172,1,0,"pluck","pluck"],"hip":["oldschool",84,0.5,0,"clar","epiano"]},
 "hc-14":{"reg":["dub",76,0.5,1,"accord","piano"],"orch":["symph",121,1,0,"tpt","harp"],"classic":["baroque",132,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",92,0.5,1,"lgtr","egtr"],"edm":["trance",140,1,1,"pluck","pluck"],"hip":["oldschool",88,0.5,1,"tpt","epiano"]},
 "hc-16":{"reg":["rocksteady",84,0.5,1,"egtr","piano"],"orch":["symph",95,1,0,"flute","harp"],"classic":["baroque",104,1,0,"piano","harp"],"newage":["newage",74,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["house",128,1,1,"pluck","pluck"],"hip":["oldschool",84,0.5,1,"flute","epiano"]},
 "hc-17":{"reg":["roots",72,0.5,1,"steel","piano"],"orch":["symph",88,1,0,"flute","harp"],"classic":["baroque",96,1,0,"piano","harp"],"newage":["newage",69,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["trance",134,1,1,"pluck","pluck"],"hip":["trap",68,0.5,1,"piano","epiano"]},
 "hc-18":{"reg":["ska",120,1,0,"piano","piano"],"orch":["symph",110,1,0,"clar","harp"],"classic":["baroque",120,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",120,1,0,"lgtr","egtr"],"edm":["house",122,1,0,"pluck","pluck"],"hip":["trap",68,0.5,0,"epiano","epiano"]},
 "hc-19":{"reg":["steppers",74,0.5,1,"egtr","piano"],"orch":["symph",88,1,0,"flute","harp"],"classic":["baroque",96,1,0,"piano","harp"],"newage":["newage",69,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["house",128,1,1,"pluck","pluck"],"hip":["trap",68,0.5,1,"tpt","epiano"]},
 "no-02":{"reg":["lovers",70,0.5,1,"flute","piano"],"orch":["symph",88,1,0,"flute","harp"],"classic":["baroque",96,1,0,"piano","harp"],"newage":["newage",69,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["trance",134,1,1,"pluck","pluck"],"hip":["trap",68,0.5,1,"clar","epiano"]},
 "no-10":{"reg":["reggae",86,1,0,"accord","piano"],"orch":["symph",103,1,0,"flute","harp"],"classic":["baroque",112,1,0,"piano","harp"],"newage":["newage",80,1,0,"flute","harp"],"grunge":["rock",112,1,0,"lgtr","egtr"],"edm":["dnb",176,2,0,"pluck","pluck"],"hip":["trap",68,0.5,0,"epiano","epiano"]},
 "no-01":{"reg":["reggae",86,1,0,"tpt","piano"],"orch":["symph",103,1,0,"clar","harp"],"classic":["baroque",112,1,0,"piano","harp"],"newage":["newage",80,1,0,"flute","harp"],"grunge":["rock",112,1,0,"lgtr","egtr"],"edm":["dnb",176,2,0,"pluck","pluck"],"hip":["trap",68,0.5,0,"flute","epiano"]},
 "no-07":{"reg":["rocksteady",84,0.5,1,"flute","piano"],"orch":["symph",99,1,0,"flute","harp"],"classic":["baroque",108,1,0,"piano","harp"],"newage":["newage",77,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["house",128,1,1,"pluck","pluck"],"hip":["oldschool",84,0.5,1,"piano","epiano"]},
 "no-11":{"reg":["rocksteady",84,0.5,1,"egtr","piano"],"orch":["symph",95,1,0,"flute","harp"],"classic":["baroque",104,1,0,"piano","harp"],"newage":["newage",74,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["house",128,1,1,"pluck","pluck"],"hip":["oldschool",84,0.5,1,"flute","epiano"]},
 "no-08":{"reg":["lovers",70,0.5,1,"flute","piano"],"orch":["symph",80,1,0,"clar","harp"],"classic":["baroque",88,1,0,"piano","harp"],"newage":["newage",63,1,0,"flute","harp"],"grunge":["rock",117,1,1,"lgtr","egtr"],"edm":["trance",134,1,1,"pluck","pluck"],"hip":["oldschool",96,1,1,"clar","epiano"]},
 "no-04":{"reg":["rocksteady",98,1,1,"flute","piano"],"orch":["symph",88,1,0,"flute","harp"],"classic":["baroque",96,1,0,"piano","harp"],"newage":["newage",69,1,0,"flute","harp"],"grunge":["rock",126,1,1,"lgtr","egtr"],"edm":["house",128,1,1,"pluck","pluck"],"hip":["trap",68,0.5,1,"tpt","epiano"]},
 "no-03":{"reg":["steppers",74,0.5,0,"accord","piano"],"orch":["symph",103,1,0,"clar","harp"],"classic":["baroque",112,1,0,"piano","harp"],"newage":["newage",80,1,0,"flute","harp"],"grunge":["rock",112,1,0,"lgtr","egtr"],"edm":["trance",134,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"piano","epiano"]},
 "no-09":{"reg":["roots",82,1,0,"piano","piano"],"orch":["symph",92,1,0,"flute","harp"],"classic":["baroque",100,1,0,"piano","harp"],"newage":["newage",72,1,0,"flute","harp"],"grunge":["rock",100,1,0,"lgtr","egtr"],"edm":["house",122,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"piano","epiano"]},
 "no-06":{"reg":["ska",132,1,1,"steel","piano"],"orch":["symph",115,1,0,"clar","harp"],"classic":["baroque",126,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",92,0.5,1,"lgtr","egtr"],"edm":["dnb",172,1,1,"pluck","pluck"],"hip":["oldschool",84,0.5,1,"flute","epiano"]},
 "fd-01":{"reg":["dub",76,1],"edm":["house",124],"hip":["trap",140],"orch":["symph",87,1],"classic":["baroque",95,1],"newage":["newage",68,1],"grunge":["rock",95,1]},
 "fd-02":{"reg":["lovers",80,1],"edm":["house",128],"hip":["oldschool",86],"orch":["symph",92,1],"classic":["baroque",100,1],"newage":["newage",72,1],"grunge":["rock",100,1]},
 "fd-03":{"reg":["dancehall",98,1],"edm":["house",125],"hip":["newjack",108],"orch":["symph",99,1],"classic":["baroque",108,1],"newage":["newage",77,1],"grunge":["rock",108,1]},
 "fd-04":{"reg":["rocksteady",98,1],"edm":["house",126],"hip":["oldschool",100],"orch":["symph",112,1],"classic":["baroque",122,1],"newage":["newage",84,1],"grunge":["rock",122,1]},
 "fd-05":{"reg":["steppers",74,0.5],"edm":["dnb",174],"hip":["oldschool",86],"classic":["baroque",132,1],"orch":["symph",126,1],"grunge":["rock",126,1],"newage":["newage",84,1]},
 "ps-01":{"reg":["reggae",76,0.5],"edm":["house",128],"hip":["oldschool",86],"classic":["baroque",120,1],"orch":["symph",110,1],"newage":["newage",84,1],"grunge":["rock",120,1]},
 "ps-02":{"reg":["steppers",74,0.5],"edm":["hardcore",165],"hip":["oldschool",86],"classic":["baroque",124,1],"orch":["symph",114,1],"newage":["newage",84,1],"grunge":["rock",124,1]},
 "ps-03":{"reg":["lovers",70,0.5],"edm":["trance",138],"hip":["trap",140],"classic":["baroque",122,1],"orch":["symph",112,1],"newage":["newage",84,1],"grunge":["rock",122,1]},
 "ps-04":{"reg":["roots",72,0.5],"edm":["tech",132],"hip":["oldschool",86],"classic":["baroque",124,1],"orch":["symph",114,1],"newage":["newage",84,1],"grunge":["rock",124,1]},
 "ps-05":{"reg":["dub",68,0.5],"edm":["tech",130],"hip":["newjack",108],"orch":["symph",115,1],"classic":["baroque",125,1],"newage":["newage",84,1],"grunge":["rock",125,1]},
 "ps-06":{"reg":["reggae",76,0.5],"edm":["trance",138],"hip":["oldschool",86],"orch":["symph",115,1],"classic":["baroque",126,1],"grunge":["rock",126,1],"newage":["newage",84,1]},
 "ps-07":{"reg":["roots",72,0.5],"edm":["dnb",174],"hip":["oldschool",100],"orch":["symph",117,1],"classic":["baroque",128,1],"newage":["newage",84,1],"grunge":["rock",126,1]},
 "eol-01":{"reg":["roots",72,0.5],"edm":["trance",138],"hip":["oldschool",86],"classic":["baroque",124,1],"orch":["symph",114,1],"grunge":["rock",124,1],"newage":["newage",84,1]},
 "eol-02":{"reg":["lovers",70,0.5],"edm":["house",126],"hip":["trap",140],"classic":["baroque",124,1],"orch":["symph",114,1],"grunge":["rock",124,1],"newage":["newage",84,1]},
 "eol-03":{"reg":["dub",68,0.5],"edm":["psy",142],"hip":["newjack",108],"classic":["baroque",130,1],"orch":["symph",119,1],"grunge":["rock",126,1],"newage":["newage",84,1]},
 "eol-04":{"reg":["steppers",74,0.5],"edm":["tech",130],"hip":["oldschool",86],"classic":["baroque",130,1],"orch":["symph",119,1],"grunge":["rock",126,1],"newage":["newage",84,1]},
 "eol-05":{"reg":["rocksteady",84,0.5],"edm":["tech",130],"hip":["oldschool",86],"classic":["baroque",132,1],"orch":["symph",125,1],"grunge":["rock",126,1],"newage":["newage",84,1]},
 "eol-06":{"reg":["reggae",76,0.5],"edm":["dnb",174],"hip":["oldschool",86],"classic":["baroque",132,1],"orch":["symph",126,1],"grunge":["rock",126,1],"newage":["newage",84,1]},
 "eol-07":{"reg":["lovers",70,0.5],"edm":["psy",142],"hip":["newjack",108],"classic":["baroque",132,1],"orch":["symph",126,1],"grunge":["rock",126,1],"newage":["newage",84,1]},
 "bt-01":{"reg":["lovers",70,0.5],"edm":["hardstyle",150],"hip":["trap",140],"classic":["baroque",132,1],"orch":["symph",126,1],"grunge":["rock",126,1],"newage":["newage",84,1]},
 "bt-02":{"reg":["dub",70,0.5],"edm":["hardstyle",150],"hip":["oldschool",86],"orch":["symph",126,1],"classic":["baroque",132,1],"grunge":["rock",126,1],"newage":["newage",84,1]},
 "bt-03":{"reg":["dancehall",86,0.5],"edm":["hardcore",165],"hip":["oldschool",100],"classic":["baroque",132,1],"orch":["symph",126,1],"grunge":["rock",126,1],"newage":["newage",84,1]},
 "bt-04":{"reg":["steppers",74,0.5],"edm":["dnb",174],"hip":["oldschool",86],"classic":["baroque",132,1],"orch":["symph",126,1],"newage":["newage",84,1],"grunge":["rock",126,1]},
 "bt-05":{"reg":["dub",70,0.5],"edm":["house",128],"hip":["oldschool",86],"classic":["baroque",132,1],"orch":["symph",126,1],"newage":["newage",84,1],"grunge":["rock",126,1]},
 "bt-06":{"reg":["roots",72,0.5],"edm":["house",122],"hip":["oldschool",86],"orch":["symph",126,1],"classic":["baroque",132,1],"grunge":["rock",126,1],"newage":["newage",84,1]},
 "br-01":{"reg":["rocksteady",84,0.5],"edm":["house",126],"hip":["oldschool",86],"classic":["baroque",132,1],"orch":["symph",121,1],"newage":["newage",84,1],"grunge":["rock",126,1]},
 "br-02":{"reg":["dub",68,0.5],"edm":["trance",138],"hip":["oldschool",86],"orch":["symph",119,1],"classic":["baroque",130,1],"newage":["newage",84,1],"grunge":["rock",126,1]},
 "br-03":{"reg":["dancehall",86,0.5],"edm":["tech",130],"hip":["oldschool",86],"orch":["symph",126,1],"classic":["baroque",132,1],"newage":["newage",84,1],"grunge":["rock",92,0.5]},
 "br-04":{"reg":["lovers",80,0.5],"edm":["house",122],"hip":["trap",140],"classic":["baroque",132,1],"orch":["symph",126,1],"newage":["newage",84,1],"grunge":["rock",92,0.5]},
 "br-05":{"reg":["steppers",84,0.5],"edm":["house",124],"hip":["oldschool",100],"classic":["baroque",132,1],"orch":["symph",126,1],"grunge":["rock",92,0.5],"newage":["newage",84,1]},
 "sp-01":{"reg":["lovers",72,1,0,"tpt","piano"],"edm":["house",118,2,0,"pluck","pluck"],"hip":["oldschool",82,1,0,"epiano","epiano"],"orch":["symph",66,1,0,"clar","harp"],"classic":["baroque",72,1,0,"piano","harp"],"newage":["newage",54,1,0,"flute","harp"],"grunge":["rock",126,2,0,"lgtr","egtr"]},
 "sp-02":{"reg":["dub",76,1,0,"accord","piano"],"edm":["house",118,2,0,"pluck","pluck"],"hip":["oldschool",82,1,0,"epiano","epiano"],"orch":["symph",69,1,0,"tpt","harp"],"classic":["baroque",76,1,0,"piano","harp"],"newage":["newage",54,1,0,"flute","harp"],"grunge":["rock",126,2,0,"lgtr","egtr"]},
 "sp-03":{"reg":["lovers",70,1,0,"egtr","piano"],"edm":["house",118,2,0,"pluck","pluck"],"hip":["oldschool",82,1,0,"epiano","epiano"],"classic":["baroque",70,1,0,"piano","harp"],"orch":["symph",66,1,0,"flute","harp"],"grunge":["rock",126,2,0,"lgtr","egtr"],"newage":["newage",54,1,0,"flute","harp"]},
 "sp-04":{"reg":["roots",80,1,0,"piano","piano"],"edm":["house",118,2,0,"pluck","pluck"],"hip":["oldschool",82,1,0,"epiano","epiano"],"classic":["baroque",80,1,0,"piano","harp"],"orch":["symph",73,1,0,"clar","harp"],"newage":["newage",57,1,0,"flute","harp"],"grunge":["rock",92,1,0,"lgtr","egtr"]},
 "sp-05":{"reg":["lovers",74,1,0,"accord","piano"],"edm":["house",118,2,0,"pluck","pluck"],"hip":["oldschool",82,1,0,"epiano","epiano"],"classic":["baroque",74,1,0,"piano","harp"],"orch":["symph",68,1,0,"clar","harp"],"grunge":["rock",126,2,0,"lgtr","egtr"],"newage":["newage",54,1,0,"flute","harp"]},
 "sp-06":{"reg":["dub",68,1,0,"steel","piano"],"edm":["house",118,2,0,"pluck","pluck"],"hip":["oldschool",82,1,0,"epiano","epiano"],"orch":["symph",66,1,0,"tpt","harp"],"classic":["baroque",68,1,0,"piano","harp"],"newage":["newage",54,1,0,"flute","harp"],"grunge":["rock",126,2,0,"lgtr","egtr"]},
 "sp-07":{"reg":["lovers",70,1,0,"flute","piano"],"edm":["house",118,2,0,"pluck","pluck"],"hip":["oldschool",82,1,0,"epiano","epiano"],"orch":["symph",66,1,0,"flute","harp"],"classic":["baroque",66,1,0,"piano","harp"],"grunge":["rock",126,2,0,"lgtr","egtr"],"newage":["newage",54,1,0,"flute","harp"]},
 "rs-01":{"reg":["roots",72,0.5,0,"flute","piano"],"edm":["dnb",174,1,0,"pluck","pluck"],"hip":["oldschool",92,1,0,"epiano","epiano"],"classic":["baroque",124,1,0,"piano","harp"],"orch":["symph",114,1,0,"flute","harp"],"grunge":["rock",124,1,0,"lgtr","egtr"],"newage":["newage",84,1,0,"flute","harp"]},
 "rs-02":{"reg":["reggae",76,0.5,0,"asax","piano"],"edm":["dnb",172,1,0,"pluck","pluck"],"hip":["oldschool",92,1,0,"epiano","epiano"],"orch":["symph",115,1,0,"clar","harp"],"classic":["baroque",126,1,0,"piano","harp"],"grunge":["rock",126,1,0,"lgtr","egtr"],"newage":["newage",84,1,0,"flute","harp"]},
 "rs-03":{"reg":["steppers",74,0.5,0,"tpt","piano"],"edm":["dnb",172,1,0,"pluck","pluck"],"hip":["oldschool",92,1,0,"epiano","epiano"],"orch":["symph",117,1,0,"clar","harp"],"classic":["baroque",128,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",126,1,0,"lgtr","egtr"]},
 "rs-04":{"reg":["lovers",70,0.5,0,"accord","piano"],"edm":["dnb",174,1,0,"pluck","pluck"],"hip":["oldschool",92,1,0,"epiano","epiano"],"classic":["baroque",124,1,0,"piano","harp"],"orch":["symph",114,1,0,"tpt","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",124,1,0,"lgtr","egtr"]},
 "rs-05":{"reg":["reggae",76,0.5,0,"egtr","piano"],"edm":["dnb",172,1,0,"pluck","pluck"],"hip":["oldschool",92,1,0,"epiano","epiano"],"orch":["symph",115,1,0,"flute","harp"],"classic":["baroque",126,1,0,"piano","harp"],"grunge":["rock",126,1,0,"lgtr","egtr"],"newage":["newage",84,1,0,"flute","harp"]},
 "rs-06":{"reg":["roots",72,0.5,0,"piano","piano"],"edm":["dnb",172,1,0,"pluck","pluck"],"hip":["oldschool",92,1,0,"epiano","epiano"],"classic":["baroque",122,1,0,"piano","harp"],"orch":["symph",112,1,0,"clar","harp"],"grunge":["rock",122,1,0,"lgtr","egtr"],"newage":["newage",84,1,0,"flute","harp"]},
 "rs-07":{"reg":["lovers",70,0.5,0,"accord","piano"],"edm":["dnb",172,2,0,"pluck","pluck"],"hip":["oldschool",92,1,0,"epiano","epiano"],"classic":["baroque",120,1,0,"piano","harp"],"orch":["symph",110,1,0,"clar","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",120,1,0,"lgtr","egtr"]},
 "mo-01":{"reg":["steppers",74,0.5,0,"accord","piano"],"edm":["tech",132,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"epiano","epiano"],"orch":["symph",117,1,0,"tpt","harp"],"classic":["baroque",128,1,0,"piano","harp"],"grunge":["rock",126,1,0,"lgtr","egtr"],"newage":["newage",84,1,0,"flute","harp"]},
 "mo-02":{"reg":["reggae",76,0.5,0,"steel","piano"],"edm":["tech",132,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"epiano","epiano"],"orch":["symph",119,1,0,"clar","harp"],"classic":["baroque",130,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",126,1,0,"lgtr","egtr"]},
 "mo-03":{"reg":["dancehall",98,1,0,"flute","piano"],"edm":["tech",132,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"epiano","epiano"],"orch":["symph",117,1,0,"clar","harp"],"classic":["baroque",128,1,0,"piano","harp"],"grunge":["rock",126,1,0,"lgtr","egtr"],"newage":["newage",84,1,0,"flute","harp"]},
 "mo-04":{"reg":["rocksteady",98,1,0,"asax","piano"],"edm":["tech",132,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"epiano","epiano"],"orch":["symph",115,1,0,"flute","harp"],"classic":["baroque",126,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",126,1,0,"lgtr","egtr"]},
 "mo-05":{"reg":["ska",132,1,0,"tpt","piano"],"edm":["tech",132,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"epiano","epiano"],"classic":["baroque",132,1,0,"piano","harp"],"orch":["symph",121,1,0,"tpt","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",126,1,0,"lgtr","egtr"]},
 "mo-06":{"reg":["reggae",76,0.5,0,"accord","piano"],"edm":["tech",132,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"epiano","epiano"],"orch":["symph",117,1,0,"clar","harp"],"classic":["baroque",128,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",126,1,0,"lgtr","egtr"]},
 "mo-07":{"reg":["steppers",74,0.5,0,"egtr","piano"],"edm":["tech",132,1,0,"pluck","pluck"],"hip":["oldschool",96,1,0,"epiano","epiano"],"orch":["symph",119,1,0,"clar","harp"],"classic":["baroque",130,1,0,"piano","harp"],"newage":["newage",84,1,0,"flute","harp"],"grunge":["rock",126,1,0,"lgtr","egtr"]},
 "gs-01":{"reg":["roots",82,1,0,"egtr","piano"],"edm":["house",122,1,0,"pluck","pluck"],"hip":["oldschool",88,1,0,"epiano","epiano"],"orch":["symph",88,1,0,"clar","harp"],"classic":["baroque",96,1,0,"piano","harp"],"newage":["newage",69,1,0,"flute","harp"],"grunge":["rock",96,1,0,"lgtr","egtr"]},
 "gs-02":{"reg":["rocksteady",98,1,0,"piano","piano"],"edm":["house",122,1,0,"pluck","pluck"],"hip":["oldschool",88,1,0,"epiano","epiano"],"orch":["symph",92,1,0,"flute","harp"],"classic":["baroque",100,1,0,"piano","harp"],"newage":["newage",72,1,0,"flute","harp"],"grunge":["rock",100,1,0,"lgtr","egtr"]},
 "gs-03":{"reg":["lovers",80,1,0,"accord","piano"],"edm":["house",122,1,0,"pluck","pluck"],"hip":["oldschool",88,1,0,"epiano","epiano"],"orch":["symph",86,1,0,"tpt","harp"],"classic":["baroque",94,1,0,"piano","harp"],"newage":["newage",67,1,0,"flute","harp"],"grunge":["rock",94,1,0,"lgtr","egtr"]},
 "gs-04":{"reg":["dub",76,1,0,"steel","piano"],"edm":["house",122,1,0,"pluck","pluck"],"hip":["oldschool",88,1,0,"epiano","epiano"],"orch":["symph",90,1,0,"clar","harp"],"classic":["baroque",98,1,0,"piano","harp"],"newage":["newage",70,1,0,"flute","harp"],"grunge":["rock",98,1,0,"lgtr","egtr"]},
 "gs-05":{"reg":["roots",82,1,0,"flute","piano"],"edm":["house",122,1,0,"pluck","pluck"],"hip":["oldschool",88,1,0,"epiano","epiano"],"orch":["symph",93,1,0,"clar","harp"],"classic":["baroque",102,1,0,"piano","harp"],"newage":["newage",73,1,0,"flute","harp"],"grunge":["rock",102,1,0,"lgtr","egtr"]},
 "gs-06":{"reg":["reggae",86,1,0,"asax","piano"],"edm":["house",122,1,0,"pluck","pluck"],"hip":["oldschool",88,1,0,"epiano","epiano"],"orch":["symph",84,1,0,"flute","harp"],"classic":["baroque",92,1,0,"piano","harp"],"newage":["newage",66,1,0,"flute","harp"],"grunge":["rock",92,1,0,"lgtr","egtr"]},
 "gs-07":{"reg":["lovers",80,1,0,"tpt","piano"],"edm":["house",122,1,0,"pluck","pluck"],"hip":["oldschool",88,1,0,"epiano","epiano"],"classic":["baroque",90,1,0,"piano","harp"],"orch":["symph",82,1,0,"tpt","harp"],"newage":["newage",64,1,0,"flute","harp"],"grunge":["rock",92,1,0,"lgtr","egtr"]},
 "two-to-one":{"edm":["trance",134,1],"hip":["oldschool",96,1],"reg":["rocksteady",98,1],"grunge":["rock",124,1],"sax":["=asax"],"tpt":["=tpt"],"gtr":["=egtr"],"pno":["=piano"],"drums":["=drums"],"tribal":["tribal",124,1],"orch":["symph",114,1],"classic":["baroque",124,1],"newage":["newage",84,1]},
 "slow-start":{"edm":["house",124,1],"hip":["oldschool",96,1],"reg":["lovers",70,0.5],"grunge":["rock",124,1],"sax":["=asax"],"tpt":["=tpt"],"gtr":["=egtr"],"pno":["=piano"],"drums":["=drums"],"tribal":["tribal",124,1],"classic":["baroque",124,1],"orch":["symph",114,1],"newage":["newage",84,1]},
 "three-to-two":{"edm":["trance",134,1],"hip":["oldschool",96,1],"reg":["roots",72,0.5],"grunge":["rock",120,1],"sax":["=asax"],"tpt":["=tpt"],"gtr":["=egtr"],"pno":["=piano"],"drums":["=drums"],"tribal":["tribal",120,1],"classic":["baroque",120,1],"orch":["symph",110,1],"newage":["newage",84,1]},
 "four-to-three":{"edm":["dnb",172,1],"hip":["oldschool",96,1],"reg":["ska",126,1],"grunge":["rock",126,1],"sax":["=asax"],"tpt":["=tpt"],"gtr":["=egtr"],"pno":["=piano"],"drums":["=drums"],"tribal":["tribal",126,1],"orch":["symph",115,1],"classic":["baroque",126,1],"newage":["newage",84,1]},
 "five-to-eight":{"edm":["house",122,1],"hip":["oldschool",96,1],"reg":["dancehall",98,1],"grunge":["rock",118,1],"sax":["=asax"],"tpt":["=tpt"],"gtr":["=egtr"],"pno":["=piano"],"drums":["=drums"],"tribal":["tribal",118,1],"classic":["baroque",118,1],"orch":["symph",108,1],"newage":["newage",84,1]},
 "golden-step":{"edm":["trance",134,1],"hip":["oldschool",96,1],"reg":["steppers",74,0.5],"grunge":["rock",122,1],"sax":["=asax"],"tpt":["=tpt"],"gtr":["=egtr"],"pno":["=piano"],"drums":["=drums"],"tribal":["tribal",122,1],"classic":["baroque",122,1],"orch":["symph",112,1],"newage":["newage",84,1]},
 "seven-to-four":{"edm":["dnb",176,2],"hip":["oldschool",96,1],"reg":["reggae",86,1],"grunge":["rock",110,1],"sax":["=asax"],"tpt":["=tpt"],"gtr":["=egtr"],"pno":["=piano"],"drums":["=drums"],"tribal":["tribal",110,1],"classic":["baroque",110,1],"orch":["symph",101,1],"newage":["newage",79,1]},
 "double-up":{"edm":["trance",134,1],"hip":["oldschool",84,0.5],"reg":["ska",130,1],"grunge":["rock",126,1],"sax":["=asax"],"tpt":["=tpt"],"gtr":["=egtr"],"pno":["=piano"],"drums":["=drums"],"tribal":["tribal",130,1],"orch":["symph",119,1],"classic":["baroque",130,1],"newage":["newage",84,1]}};
/* the Band version of a song, in studio-band-songs.js */
var BAND={"ss-01":"ss-01-prime-pulse","ss-02":"ss-02-golden-ratio-drive","ss-03":"ss-03-fourier-lanes","ss-04":"ss-04-heat-equation","ss-05":"ss-05-fibonacci-steps","ss-06":"ss-06-standing-wave","ss-07":"ss-07-eulers-night","ss-08":"ss-08-steady-state","cs2-01":"tune-canon","cs2-02":"tune-ode","cs2-03":"tune-green","cs2-04":"tune-elise","cs2-05":"tune-amazing","cs2-06":"tune-joy","cs2-07":"tune-jingle","cs2-08":"tune-deck","cs2-09":"tune-reindeer","cs2-10":"tune-spinningtop","cs2-11":"tune-sevenlights","cs2-12":"tune-lanterns","cs2-13":"tune-midwinter","cs2-14":"tune-silent","cs2-15":"tune-silent-2","ss-silent":"tune-silent","cr-01":"tune-amazing","cr-02":"tune-silent","cr-03":"tune-noel","cr-04":"tune-deck","cr-05":"tune-deck-2","cl-04":"tune-nachtmusik","cl-01":"tune-auld","cl-05":"tune-fifth","cl-03":"tune-sugarplum","hc-02":"tune-angels","hc-03":"tune-manger","hc-05":"tune-godrest","hc-06":"tune-hark","hc-08":"tune-jollynick","hc-11":"tune-tannenbaum","hc-12":"tune-faithful","hc-13":"tune-oychanukah","hc-14":"tune-shchedryk","hc-16":"tune-noel","hc-17":"tune-hollyivy","hc-18":"tune-housetop","hc-19":"tune-kings","no-02":"tune-dulci","no-10":"tune-wenceslas","no-01":"tune-hosianna","no-07":"tune-polska1814","no-11":"tune-noel","no-08":"tune-lucia","no-04":"tune-jegglad","no-03":"tune-mountainking","no-09":"tune-taivas","no-06":"tune-nujul","eol-01":"eol-01-heat","eol-02":"eol-02-wave","eol-03":"eol-03-swirl","eol-04":"eol-04-burgers","eol-05":"eol-05-chemical","eol-06":"eol-06-soliton","eol-07":"eol-07-quantum","fd-01":"fd-01-still-water","fd-02":"fd-02-neon-shepherd","fd-03":"fd-03-fuego-santo","fd-04":"fd-04-open-door","fd-05":"fd-05-breakthrough-at-140","ps-01":"ps-01-timbrel","ps-02":"ps-02-every-drum","ps-03":"ps-03-morning-song","ps-04":"ps-04-upper-room","ps-05":"ps-05-one-line","ps-06":"ps-06-rise","ps-07":"ps-07-everything-that-has-breath","bt-01":"bt-01-valley","bt-02":"bt-02-chains-off","bt-03":"bt-03-lightning","bt-04":"bt-04-holy-ground","bt-05":"bt-05-weight","bt-06":"bt-06-home","br-01":"br-01-two-step","br-02":"br-02-breaks-of-dawn","br-03":"br-03-jericho","br-04":"br-04-living-water","br-05":"br-05-run-the-race","sp-01":"sp-01-fixed-point","sp-02":"sp-02-slow-orbit","sp-03":"sp-03-quiet-limit","sp-04":"sp-04-soft-integral","sp-05":"sp-05-harmonic-rest","sp-06":"sp-06-long-exhale","sp-07":"sp-07-still-point","rs-01":"rs-01-origin","rs-02":"rs-02-rising-sequence","rs-03":"rs-03-infinite-sum","rs-04":"rs-04-unbounded","rs-05":"rs-05-lift-coefficient","rs-06":"rs-06-upper-bound","rs-07":"rs-07-higher-order","mo-01":"mo-01-initial-velocity","mo-02":"mo-02-escape-velocity","mo-03":"mo-03-acceleration","mo-04":"mo-04-forward-difference","mo-05":"mo-05-kinetic","mo-06":"mo-06-torque","mo-07":"mo-07-momentum","gs-01":"gs-01-ground-state","gs-02":"gs-02-base-case","gs-03":"gs-03-small-numbers","gs-04":"gs-04-unit-circle","gs-05":"gs-05-common-denominator","gs-06":"gs-06-zero-point","gs-07":"gs-07-rest-mass"};
/* STY:END */
var VN={band:"Band",edm:"EDM",hip:"Hip Hop",reg:"Reggae",orch:"Orchestra",classic:"Classic",newage:"New Age",grunge:"Grunge",sax:"Sax",tpt:"Trumpet",gtr:"Guitar",pno:"Piano",drums:"Drum Beats",tribal:"Tribal"};
/* a song in the style it was playing in: Band opens note for note, the others get that style's drums at the recording's speed */
function openAs(k,v){var y=v&&STY[k]&&STY[k][v],SG=window.__mbBand,own=SG&&SG.songs[k]&&!SG.songs[k].chart;
 if(v==="band"&&BAND[k]&&SG){if(!ST.state.on){var tg=$("#smToggle");if(tg)tg.click()}SG.openBand(BAND[k],function(){repaint()});return true}
 if(own)SG.open(k,true);else if(!openSong(k,y&&y.length>3?y:null))return false;
 if(!y)return true;
 if(y[0]==="=drums")S.tracks.forEach(function(t){if(t.ro==="tune"||t.ro==="chord")t.mute=true});
 else if(y[0].charAt(0)==="=")S.tracks.forEach(function(t){if(t.ro==="tune"&&(t.tid==="sax"||t.tid==="solo")){t.voice=t.av=y[0].slice(1);t.rv=.2;if(S.band&&S.band.hv)S.band.hv[t.tid]=t.voice}});
 else if(y.length<4)SG.switchTo(y[0],true,{bpm:y[1],k:y[2]});
 try{MB.build();MB.refresh()}catch(e){}MB.save();repaint();
 var nm="";try{nm=$("#nowName").textContent}catch(e){}
 say((own?SG.songs[k].n:MAP[k][0]==="s"?tuneName(MAP[k][1]):MAP[k][0]==="f"?FOCUS[MAP[k][1]-1].n:AP.plans[MAP[k][1]].tr[MAP[k][2]].t)+" is open as "+VN[v]+", "+Math.round(S.bpm)+" beats a minute. Press Play, then change anything.");
 return true}
function tuneName(id){var nm="";SB.songs.forEach(function(s){if(s.id===id)nm=s.name.replace(/ \(original\)$/,"")});return nm}
function openSong(k,y){var q=MAP[k];if(!q)return false;
 if(!ST.state.on){var tg=$("#smToggle");if(tg)tg.click()}
 if(q[0]==="p"){var tr=AP.plans[q[1]].tr[q[2]];AP.load(q[1],q[2],true);mark(tr.t,"album song, in parts");repaint();
  say(tr.t+" is open with its own drums, bass and "+(tr.eq?"tune, on piano":"leads")+". Press Play, then change anything.")}
 else if(q[0]==="f"){var x=FOCUS[q[1]-1];try{MB.backup()}catch(e){}MB.applySetup(focusSetup(q[1]));
  var SM=ST.state;SM.names=["Intro","Build","Drop","Breakdown"];SM.secs=FMAP.map(function(z){return{n:z[0],sc:z[1],len:z[2]}});SM.sel=[0];
  try{$("#smFeel").value=S.feel}catch(e){}mark(x.n,"album song, in parts");repaint();
  say(x.n+" is open with its own drums, bass and leads. "+x.say+" Press Play, then change anything.")}
 else if(y){try{MB.backup()}catch(e){}SB.load(q[1],y[0],"auto",true,y[4],{bpm:y[1],k:y[2],four:!!y[3],chords:y[5]});try{$("#sbSong").value=q[1];$("#sbGenre").value=y[0];$("#sbSpeed").value="auto"}catch(e){}repaint()}
 else{var g=ST.genres[q[2]],nm="";SB.songs.forEach(function(s){if(s.id===q[1])nm=s.name.replace(/ \(original\)$/,"")});try{MB.backup()}catch(e){}SB.load(q[1],q[2],"auto",true,"mix");if(q[3])tempo(q[3]);
  try{$("#sbSong").value=q[1];$("#sbGenre").value=q[2];$("#sbSpeed").value="auto"}catch(e){}repaint();
  say(nm+" is open: its tune over "+g.n+" drums. Press Play, change the genre, the lead or anything else.")}
 return true}
/* the link is cleared once it opens, so a reload keeps your changes. It waits for My beats, which keeps the beat that was open */
function fromLink(){var m=/^#open=([a-z]+\d?-(?:\d+|silent)|[a-z-]+)(?:&v=([a-z]+))?$/.exec(location.hash||""),lb=m&&window.__mbBand&&window.__mbBand.songs[m[1]]&&m[2];if(!m||!MAP[m[1]]&&!lb)return;
 try{history.replaceState(null,"",location.pathname+location.search)}catch(e){location.hash=""}
 openAs(m[1],m[2]);setTimeout(function(){try{var c=$("#nowCard");if(c)c.scrollIntoView({block:"start"})}catch(e){}},300)}
if(document.readyState==="complete")fromLink();else window.addEventListener("load",fromLink);
window.addEventListener("hashchange",fromLink);
window.__mbCatalog={map:MAP,open:openSong,openAs:openAs,sty:STY,band:BAND,focusSetup:focusSetup};
})();
