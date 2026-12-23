/* Math Beats Studio: open any song from the Music Catalog here (added Dec 22, 2026)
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
function openSong(k){var q=MAP[k];if(!q)return false;
 if(!ST.state.on){var tg=$("#smToggle");if(tg)tg.click()}
 if(q[0]==="p"){var tr=AP.plans[q[1]].tr[q[2]];AP.load(q[1],q[2],true);mark(tr.t,"album song, in parts");repaint();
  say(tr.t+" is open with its own drums, bass and "+(tr.eq?"tune, on piano":"leads")+". Press Play, then change anything.")}
 else if(q[0]==="f"){var x=FOCUS[q[1]-1];try{MB.backup()}catch(e){}MB.applySetup(focusSetup(q[1]));
  var SM=ST.state;SM.names=["Intro","Build","Drop","Breakdown"];SM.secs=FMAP.map(function(z){return{n:z[0],sc:z[1],len:z[2]}});SM.sel=[0];
  try{$("#smFeel").value=S.feel}catch(e){}mark(x.n,"album song, in parts");repaint();
  say(x.n+" is open with its own drums, bass and leads. "+x.say+" Press Play, then change anything.")}
 else{var g=ST.genres[q[2]],nm="";SB.songs.forEach(function(s){if(s.id===q[1])nm=s.name.replace(/ \(original\)$/,"")});try{MB.backup()}catch(e){}SB.load(q[1],q[2],"auto",true);if(q[3])tempo(q[3]);
  try{$("#sbSong").value=q[1];$("#sbGenre").value=q[2];$("#sbSpeed").value="auto"}catch(e){}repaint();
  say(nm+" is open: its tune over "+g.n+" drums. Press Play, change the genre, the lead or anything else.")}
 return true}
/* the link is cleared once it opens, so a reload keeps your changes. It waits for My beats, which keeps the beat that was open */
function fromLink(){var m=/^#open=([a-z]+\d?-(?:\d+|silent))$/.exec(location.hash||"");if(!m||!MAP[m[1]])return;
 try{history.replaceState(null,"",location.pathname+location.search)}catch(e){location.hash=""}
 openSong(m[1]);setTimeout(function(){try{var c=$("#nowCard");if(c)c.scrollIntoView({block:"start"})}catch(e){}},300)}
if(document.readyState==="complete")fromLink();else window.addEventListener("load",fromLink);
window.addEventListener("hashchange",fromLink);
window.__mbCatalog={map:MAP,open:openSong,focusSetup:focusSetup};
})();
