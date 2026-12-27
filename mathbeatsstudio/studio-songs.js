/* Math Beats Studio: Live Band House songs in parts, and the genre switch
   1. Our own songs open here as tracks you can change: drums, bass, piano, saxophone, horns and the rest. The notes are
      ours, typed in by hand. Nothing here is a recording.
   2. Change the genre of whatever is open, to any genre in the Studio menu and back. The tune, the chords, the order of
      the song, your volumes and the tracks you added stay. The drums, the bass and the way the chords are played belong
      to each genre, and each genre remembers what you changed in it.
   Runs on top of studio.html through window.__mb, after song-beats.js. Offline, no outside files. */
(function(){
"use strict";
var MB=window.__mb,X=MB&&MB.ext,ST=window.__mbStudio;if(!MB||!X||!ST||!MB.S||!MB.tkCopy)return;
var S=MB.S,G=ST.genres,KP=X.KEEP;
function $(q){return document.querySelector(q)}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function copy(o){return JSON.parse(JSON.stringify(o))}
/* one bar of steps: 0 to 9 then a, b, c ... are scale steps going up, anything else is a rest */
function p(s){var a=[];for(var i=0;i<16;i++){var v=parseInt(s.charAt(i),36);a.push(isNaN(v)?-1:v)}return a}
var REST=p("");

/* ================= chords =================
   Each of the four bars has a root (the four progression menus) and a kind. A chord track plays the bar's chord:
   step 0 the chord, 1 the next bar's chord a moment early, 2 the chord with its top notes doubled, 3 and up its notes one at a time. */
var KIND={m9:[3,7,10,14],"9":[4,7,10,14],maj9:[4,7,11,14],"7#9":[4,10,15],"7b9":[4,7,10,13],"13":[4,10,14,21],m7:[0,3,7,10],"7":[0,4,7,10],maj7:[0,4,7,11],m:[0,3,7],maj:[0,4,7],sus4:[0,5,7],"5":[0,7],"69":[4,7,9,14],m7b5:[0,3,6,10],"9sus":[5,7,10,14],dim7:[0,3,6,9]};
var KN={m9:"minor 9",m7:"minor 7",m:"minor",maj9:"major 9",maj7:"major 7",maj:"major","9":"9","7":"7","7#9":"7 sharp 9","7b9":"7 flat 9","13":"13",sus4:"sus 4","5":"power (root and fifth)","69":"6/9",m7b5:"minor 7 flat 5","9sus":"9 sus",dim7:"diminished 7"};
var SUF={m9:"m9",m7:"m7",m:"m",maj9:"maj9",maj7:"maj7",maj:"","9":"9","7":"7","7#9":"7#9","7b9":"7b9","13":"13",sus4:"sus4","5":"5","69":"6/9",m7b5:"m7b5","9sus":"9sus",dim7:"dim7"};
var NN=["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];
function hz(m){return 440*Math.pow(2,(m-69)/12)}
function rootM(bar){return 69+12*Math.log2(S.rootHz*MB.SH[S.shiftI][1]*MB.progR(bar)/440)}
function kind(bar){var cq=S.chart&&MB.chordAt?MB.chordAt(bar):null,k=cq?cq.k:S.ch&&S.ch[bar&3];return KIND[k]?k:"m7"}
function into(m,lo){while(m<lo-.01)m+=12;while(m>=lo+11.99)m-=12;return m}
function voicing(bar,win){var r=rootM(bar),k=kind(bar);return KIND[k].map(function(s){var m=into(r+s,win);return k==="7#9"&&s===15?m+12:m}).sort(function(a,b){return a-b})}
var cur=0;
function ratios(){var k=KIND[kind(cur)],th=k.filter(function(s){return s>=3&&s<=5})[0]||7;return[1,Math.pow(2,th/12),Math.pow(2,(th===7?12:7)/12)]}
function chName(bar){return NN[((Math.round(rootM(bar))%12)+12)%12]+SUF[kind(bar)]}
function label(tr,d,bar){if(S.chart)return d===1?"next chord":d>=3?"note "+(d-2):"chord"+(d===2?" +":"");return d===1?"→ "+chName(bar+1):d>=3?"note "+(d-2):chName(bar)+(d===2?" +":"")}

/* ================= how a part plays ================= */
var SELF={skank:1,dubskank:1,bubble:1,chug:1,chop:1,wacka:1};
function is12(){return S.feel==="tri"||S.feel==="three"}
function play(tr,t,cell,bar,sd,deg,pat){cur=bar;var r=tr.ro;if(r==="drum")return 0;
 var tri=tr.tri&&!is12(),n=tri||is12()?12:16,cd=tri||S.feel==="tri"?sd*4/3:sd,gap=4,K=KP[tr.voice];
 if(pat){var j=cell+1;while(j<n&&!(pat[j]>=0||pat[j]===-2))j++;gap=j-cell;if(j>=n&&pat[n-1]<-2)gap+=pat[n-1]===-3?4:8}
 var per=n===12&&S.feel!=="three"?3:4,h=((cell*7+bar*5)%9)/9,v=(cell%per===0?.82:.7)+.08*h;
 if(r==="bass"){if(!K)return 0;var f=MB.hz(tr,deg,bar);K.f(tr,t,f,v,Math.min(gap*.9,tr.hold||2.2)*cd,0);return f}
 if(r==="tune"){var ft=MB.hz(tr,deg,bar),lt=lift(tr,"tune");if(!K){if(!X.SMV[tr.voice])return 0;X.SMV[tr.voice](lt,t,ft,.6,deg,sd);return ft}K.f(lt,t,ft,v,Math.max(.1,Math.min(gap*.96,tr.hold||8)*cd),0);return ft}
 if(r!=="chord")return 0;
 if(SELF[tr.voice])return 0;var to=lift(tr,tr.tid==="horns"?"horn":"chord");
 var L=voicing(deg===1?bar+1:bar,tr.win||55),lh=into(rootM(deg===1?bar+1:bar),40),first=pat?pat.findIndex(function(q){return q>=0})===cell:true,out;
 if(tr.pw)out=[lh,lh+7,lh+12];
 else if(deg>=3){var q=deg-3;v*=.78;out=[L[q%L.length]+12*Math.floor(q/L.length)];if(first&&!tr.noroot)out.unshift(lh)}
 else{out=L.slice();if(deg===2&&L.length>1)out.push(L[L.length-2]+12,L[L.length-1]+12);if(first&&deg!==1&&!tr.noroot)out.unshift(lh)}
 var dur=Math.max(.09,Math.min(gap*.92,tr.hold||2.5)*cd);
 out.forEach(function(m,k){var fm=hz(m);if(K)K.f(to,t+k*Math.min(K.roll||.004,.02),fm,v*(m===lh?.8:k>4?.75:.92),dur,Math.max(-.4,Math.min(.4,(m-62)/45)));
  else if(X.SMV[tr.voice])X.SMV[tr.voice](to,t,fm,.6,0,sd)});
 return hz(out[0])}

/* ================= the songs ================= */
function T(tid,nm,ro,v,oct,vol,clips,rows,x){var o={tid:tid,nm:nm,ro:ro,voice:v,eq:"wave",oct:oct,vol:vol,clips:clips.map(p)};while(o.clips.length<4)o.clips.push(REST.slice());for(var k in x||{})o[k]=x[k];o.rows=rows;return o}
var ALL4=[0,1,2,3],FILL=[0,0,0,0,0,0,0,1];
/* the drums and percussion the songs share; a song can bring its own conga line, open hats and a clave. Rows: intro and outro, rise, full band, quiet part. null = this track rests there */
function band(L){var b=[
 T("kick","Kick","drum","kick",0,.86,["0...0...0...0...","0...0...0......."],[null,0,FILL,null]),
 T("clap","Clap","drum","clap",2,.92,["....0.......0...","....0.......0..0"],[null,null,FILL,null]),
 T("hatop","Open hat","drum","hat",4,.52,[L.hat||"..2...2...2...2."],[null,null,0,null]),
 T("shaker","Shaker","drum","hat",4,.34,["0..00..00..00..0","..0...0...0...0."],[null,1,0,null]),
 T("congas","Congas","drum","perc",2,.3,L.congas?[L.congas,L.congas]:["3...4.13..4..3.1","3...4..3..4..3.."],[1,1,0,null]),
 T("snaps","Finger snaps","drum","dmach",2,.95,["....6.......6..."],[0,null,null,0]),
 T("build","Snare build","drum","clap",2,.3,["2...2...2...2...","2.2.2.2.2.2.2.2.","2222222222222222"],[null,[0,1,2,2],null,null])];
 if(L.clave)b.push(T("clave","Clave","drum","sticks",3,.55,["2.....2.....2...","....2...2......."],[null,null,[0,1],null]));
 return b}
var LIST={
 "two-to-one":{n:"Two to One",key:"A minor",hz:55,tun:"12-TET minor scale",prog:[0,4,6,5],ch:["m9","9","maj9","7#9"],bpm:124,
  say:"The second note of each pair lands late: two to one. In the sax tune, bar 2 is bar 1 upside down and bar 3 is bar 1 one step higher.",
  secs:function(n){return[["Intro",0,n],["Groove",2,8],["Rise",1,4],["Drop",2,16],["Quiet part",3,16],["Rise 2",1,8],["Drop 2",2,16],["Outro",0,8]]},
  parts:function(at){return[
   T("bass","Bass","bass","ebass",0,.62,["0.00..07..04..62","0.00..07..04..61","0.00..07..04..60","0.00..07..04..42"],[null,null,ALL4,null],{low:1}),
   T("keys","Piano","chord","piano",2,.37,["0..0...0..0....1","2..2...2..2....1","3.4.5.6.7.6.5.4."],[0,0,1,2],{win:54,hold:2.4}),
   T("sax","Saxophone","tune","asax",3,.56,["0..2..4...3..2..","6..4..2...3..4..","2..3..6...4..3..","4.........323.1.","467643234.......","2...............","3...............","4.........6....."],[null,[5,6,7,4],[0,1,2,3,0,1,2,4],null],{stay:1,from:at.rise}),
   T("tenor","Tenor sax, one octave down","tune","tsax",2,.36,["0..2..4...3..2.."],[null,null,[0,1,2,3,0,1,2,4],null],{stay:1,fol:"sax",from:at.drop2}),
   T("horns","Horns","chord","tpt",2,.5,["...............1","..............00","......00..0....."],[null,null,[0,1,-1,2],null],{win:67,noroot:1,hold:1.2,from:at.drop2}),
   T("solo","Saxophone (quiet part)","tune","asax",3,.36,["4.........3.2...","3.....4.7.......","6...4...3.2.....","1...........0.23","4.........6.7...","7.....6.4.......","5.4.3.2.........","3.....1.1......."],[null,null,null,[0,1,2,3,4,5,6,7]],{stay:1})]}},
 "three-to-two":{n:"Three to Two",key:"C minor",hz:65.406,tun:"12-TET Dorian scale",prog:[0,4,8,2],ch:["m9","13","maj9","maj9"],bpm:120,climb:92/120,
  say:"Three even notes over two beats, and the first jump in the sax tune is a fifth, 3 to 2 in pitch. It starts slow and climbs.",
  secs:function(n){return[["Intro",0,n],["Groove",2,8],["Rise",1,4],["Drop",2,16],["Quiet part",3,16],["Rise 2",1,8],["Drop 2",2,16],["Outro",0,4]]},
  parts:function(at){return[
   T("bass","Bass","bass","ebass",0,.62,["0..0..4...07..42","0..0..4...07..44","0..0..4...07..44","0..0..4...07..44"],[null,null,ALL4,null],{low:1}),
   T("keys","Piano","chord","piano",2,.37,["0..0..0....0..01","2..2..2....2..21","3.4.5.6.7.6.5.4."],[0,0,1,2],{win:57,hold:2}),
   T("sax","Saxophone","tune","asax",2,.56,["7.b.a.9....7","6.a.9.8....6","8.c.b.a....8","b.a.9.8.....","9.aba.9.b...","7...........","8...........","a..........."],[null,[5,6,7,4],[0,1,2,3,0,1,2,4],null],{stay:1,tri:1,from:at.rise}),
   T("tenor","Tenor sax, one octave down","tune","tsax",1,.36,["7.b.a.9....7"],[null,null,[0,1,2,3,0,1,2,4],null],{stay:1,tri:1,fol:"sax",from:at.drop2}),
   T("horns","Horns","chord","tpt",2,.5,["........0.0.","......0.0.0."],[null,null,[0,0,-1,1],null],{win:63,noroot:1,hold:1.2,tri:1,from:at.drop2}),
   T("solo","Saxophone (asks)","tune","asax",2,.36,["9...7.b.....","a...8.6.....","9...a.b.....","b..a..9..8..","8..........."],[null,null,null,[0,-1,1,-1,2,-1,3,4]],{stay:1,tri:1}),
   T("answers","Piano (answers)","tune","piano",2,.42,["8.a.d.c.....","b.9.8.7.....","a.c.e.c....."],[null,null,null,[-1,0,-1,1,-1,2,-1,-1]],{stay:1,tri:1})]}},
 "four-to-three":{low:2,n:"Four to Three",key:"G minor",hz:97.999,tun:"12-TET minor scale",prog:[0,6,4,5],ch:["m9","maj9","m9","7#9"],bpm:126,feel:"swing",congas:"3..4..3..1..4..5",
  say:"Four even notes over three beats, and each of the first three bars opens with a fourth, 4 to 3 in pitch.",
  secs:function(n){return[["Intro",0,n],["Groove",2,8],["Rise",1,4],["Drop",2,16],["Quiet part",3,16],["Rise 2",1,8],["Drop 2",2,16],["Outro",0,8]]},
  parts:function(at){return[
   T("bass","Bass","bass","ebass",0,.62,["..00..7.4.04..72","..00..7.4.04..75","..00..7.4.04..72","..00..7.4.04..70"],[null,null,ALL4,null],{low:2}),
   T("keys","Piano","chord","piano",2,.37,["0..0..0.0..0..0.","2..2..2.2..2..2.","3..5..6..4..5.7."],[0,0,1,2],{win:54,hold:1.6}),
   T("sax","Trumpet","tune","tpt",2,.64,["4..7..6..4..2...","2..5..4..2..0...","3..6..5..3..4.5.","4.....3.1.......","4..6..8..6......","2...............","4...............","5.......5......."],[null,[5,6,7,4],[0,1,2,3,0,1,2,4],null],{stay:1,from:at.rise}),
   T("tenor","Tenor sax, one octave down","tune","tsax",1,.36,["4..7..6..4..2..."],[null,null,[0,1,2,3,0,1,2,4],null],{stay:1,fol:"sax",from:at.drop2}),
   T("horns","Horns","chord","tpt",2,.50,["..............0.",".............00."],[null,null,[0,0,-1,1],null],{win:67,noroot:1,hold:1.2,from:at.drop2}),
   T("solo","Muted trumpet (quiet part)","tune","mtpt",2,.36,["4.....4.2.......","....1..3..6.....","4.....3.1.......","....2..4..8.....","4.....4.3.......","....1..3..7.....","7...............","4..6..4........."],[null,null,null,[0,1,2,3,4,5,6,7]],{stay:1})]}},
 "five-to-eight":{low:2,n:"Five to Eight",key:"D minor",hz:73.416,tun:"12-TET minor scale",prog:[0,8,6,5],ch:["m9","13","maj9","7b9"],bpm:118,feel:"swing",congas:"..43..3...43.11.",clave:1,
  say:"Five hits spread over eight steps, close to the clave. The tune opens with a minor sixth, about 8 to 5 in pitch.",
  secs:function(n){return[["Intro",0,n],["Groove",2,8],["Rise",1,4],["Drop",2,16],["Quiet part",3,16],["Rise 2",1,8],["Drop 2",2,16],["Outro",0,4]]},
  parts:function(at){return[
   T("bass","Bass","bass","ebass",0,.62,["0..0..4...7.6...","0..0..4...7.6...","0..0..4...7.4...","0..0..4...7.3..."],[null,null,ALL4,null],{low:2}),
   T("keys","Piano","chord","piano",2,.37,["0..00.0.0.0.00.1","2..22.2.2.2.22.1","3.45.67.5.45.64."],[0,0,1,2],{win:53,hold:1.6}),
   T("sax","Clarinet","tune","clar",2,.64,["4.98.76.7.......","1.67.87.6.......","7.cb.a9.7.......","8.98.75.4.......","8.98.75.4.78.a8.","2...............","5...............","6.......6......."],[null,[5,6,7,4],[0,1,2,3,0,1,2,4],null],{stay:1,from:at.rise}),
   T("tenor","Flute, one octave up","tune","flute",3,.36,["4.98.76.7......."],[null,null,[0,1,2,3,0,1,2,4],null],{stay:1,fol:"sax",from:at.drop2}),
   T("horns","Horns","chord","tpt",2,.50,["..............0.",".............00.","...........0...."],[null,null,[0,1,0,2],null],{win:65,noroot:1,hold:1.2,from:at.drop2}),
   T("solo","Clarinet (quiet part)","tune","clar",2,.36,["7.......6.4.....","....4.6.8.......","6.......4.3.....","....2.4.8.......","7.......5.3.....","....4.7.8.......","9...............","8.6.4..........."],[null,null,null,[0,1,2,3,4,5,6,7]],{stay:1})]}},
 "golden-step":{n:"Golden Step",key:"F major",hz:43.654,tun:"12-TET major scale",prog:[4,5,3,7],ch:["maj9","13","m7","m9"],bpm:122,feel:"swing",congas:"554.3..1....4.3.",
  say:"The notes last 1, 1, 2, 3 and 5 steps, the first Fibonacci numbers.",
  secs:function(n){return[["Intro",0,n],["Groove",2,8],["Rise",1,4],["Drop",2,16],["Quiet part",3,8],["Rise 2",1,8],["Drop 2",2,24],["Outro",0,8]]},
  parts:function(at){return[
   T("bass","Bass","bass","ebass",0,.62,["..07..07..07..45","..07..07..07..42","..07..07..07..40","..07..07..07..44"],[null,null,ALL4,null],{low:1}),
   T("keys","Piano","chord","piano",2,.37,["0..0..0.0..0..0.","2..2..2.2..2..2.","345.6..7....5.4."],[0,0,1,2],{win:55,hold:1.6}),
   T("sax","Flute","tune","flute",3,.68,["478.b..9....7...","468.b..8....6...","68b.d..b....8...","b98.7..5........","579.b..c....b.9.","2...............","3...............","4.......4......."],[null,[5,6,7,4],[0,1,2,3,0,1,2,4],null],{stay:1,from:at.rise}),
   T("tenor","Clarinet, one octave down","tune","clar",2,.36,["478.b..9....7..."],[null,null,[0,1,2,3,0,1,2,4],null],{stay:1,fol:"sax",from:at.drop2}),
   T("horns","Harp","chord","harp",2,.50,[".........3456789"],[null,null,[-1,0,-1,0],null],{win:69,noroot:1,from:at.drop2}),
   T("solo","Flute (quiet part)","tune","flute",3,.36,["578.9..a........","....8.6.4.......","579.b..9........","....7.6.4.......","78a.c..a........","....8.b.d.......","c...b...9.......","8..9..b........."],[null,null,null,[0,1,2,3,4,5,6,7]],{stay:1})]}},
 "seven-to-four":{low:2,n:"Seven to Four",key:"E minor",hz:82.407,tun:"12-TET Dorian scale",prog:[0,4,6,5],ch:["m9","13","maj9","7#9"],bpm:110,feel:"late",congas:"3.54...1.3.5..4.",hat:"..2.......2.....",
  say:"The guitar riff is seven steps long over bars of sixteen, so it lands in a new place each time around.",
  secs:function(n){return[["Intro",0,n],["Groove",2,8],["Rise",1,4],["Drop",2,16],["Quiet part",3,12],["Rise 2",1,4],["Drop 2",2,16],["Outro",0,8]]},
  parts:function(at){return[
   T("bass","Bass","bass","ebass",0,.62,["..0...04..7..400","..0...04..7..406","..0...04..7..406","..0...04..7..400"],[null,null,ALL4,null],{low:2}),
   T("keys","Piano","chord","piano",2,.37,["0......0..0....1","0......0..0....1","3..4.5.6..7.6.5."],[0,0,1,2],{win:53,hold:3.6}),
   T("sax","Guitar riff, seven steps long","tune","egtr",1,.92,["7.db.9.7.db.9.7.","ge.c.a.ge.c.a.ge",".9.7.db.9.7.db.9",".7.db.a.7.db.a..","9...............","b...............","d.......d.......","a...d...f......."],[null,[4,5,6,7],ALL4,null],{stay:1,from:at.rise}),
   T("answers","Saxophone (answers)","tune","asax",1,.42,["....b.d.e.......","....e.c.b.......","....b.d.g.....e.","d...d.b.8......."],[null,null,ALL4,null],{stay:1,from:at.drop+8}),
   T("solo","Guitar (quiet part)","tune","egtr",1,.36,["e.....d.b.......","a.c.f...........","d.....b.a.......","9.b.f...........","b.....b.a.......","8.a.c...........","e...............","g.f.d.b........."],[null,null,null,[0,1,2,3,4,5,6,7]],{stay:1})]}},
 "double-up":{n:"Double Up",key:"B minor",hz:61.735,tun:"12-TET minor scale",prog:[0,6,2,8],ch:["m9","maj9","maj9","13"],bpm:130,feel:"swing",intro:4,climb:.5,congas:"3...4...3.1.4.1.",
  say:"The tune plays 2 notes in a bar, then 4, then 8, then 16, and the speed doubles from 65 to 130.",
  secs:function(n){return[["Intro",0,n],["Groove",2,4],["Rise",1,8],["Drop",2,16],["Quiet part",3,16],["Rise 2",1,8],["Drop 2",2,16],["Outro",0,8]]},
  parts:function(at){return[
   T("bass","Bass","bass","ebass",0,.62,["..0.0.0.7.0.4.72","..0.0.0.7.0.4.71","..0.0.0.7.0.4.71","..0.0.0.7.0.4.72"],[null,null,ALL4,null],{low:1}),
   T("keys","Piano","chord","piano",2,.37,["..0..00...0..00.","..0..00...0..00.","3.4.5.6.7.6.5.4."],[0,0,1,2],{win:55,hold:1.6}),
   T("sax","Piano tune","tune","piano",2,.56,["7.......e.......","7...e...d...b...","6.d.b.a.9.8.9.b.","6dba8abdedba878a","8fedbdefgfedbabd","6...............","7...............","8.......8......."],[null,[5,6,7,4],[0,1,2,3,0,1,2,4],null],{stay:1,from:at.rise}),
   T("tenor","Saxophone, same tune","tune","asax",2,.36,["7.......e......."],[null,null,[0,1,2,3,0,1,2,4],null],{stay:1,fol:"sax",from:at.drop2}),
   T("horns","Horns","chord","tpt",2,.50,["....0.......0...","..............0."],[null,null,[0,1,-1,1],null],{win:66,noroot:1,hold:1.2,from:at.drop2}),
   T("solo","Saxophone (quiet part)","tune","asax",2,.36,["b...............","b.......8.......","9...a...b...d...","b...............","a.......7.......","7...8...a...b...","9...............","....8...7......."],[null,null,null,[0,1,2,3,4,5,6,7]],{stay:1})]}}
};
LIST["slow-start"]=Object.assign({},LIST["two-to-one"],{n:"Two to One (Slow Start)",climb:92/124,intro:16,say:"The same song from 92 beats a minute up to 124. Each beat speeds up by the same ratio."});
var ORDER=["two-to-one","slow-start","three-to-two","four-to-three","five-to-eight","golden-step","seven-to-four","double-up"];

function rowsOf(t){return t.rows.map(function(r){return r===null?{c:0,on:false}:Array.isArray(r)?{c:Math.max(0,r[0]),on:true,seq:r.slice()}:{c:r,on:true}})}
function setup(id){var L=LIST[id],n=L.intro||8,secs=L.secs(n),acc=0,at={};secs.forEach(function(q){if(q[0]==="Rise")at.rise=acc;if(q[0]==="Drop")at.drop=acc;if(q[0]==="Drop 2")at.drop2=acc;acc+=q[2]});
 var tr=band(L).concat(L.parts(at)),rows=tr.map(rowsOf),hv={};
 tr.forEach(function(t){delete t.rows;if(t.ro==="tune"||t.tid==="horns"){t.av=t.voice;t.o0=t.oct-off(t.voice);hv[t.tid]=t.voice}});
 return{secs:secs,o:{feel:L.feel||"late",rootHz:L.hz,tun:L.tun,shiftI:0,prog:L.prog.slice(),bpm:L.bpm,bars:8,song:secs.map(function(q){return{sc:q[1],len:q[2]}}),songOn:true,scene:0,eightD:false,body:false,
  tracks:tr,scenes:[0,1,2,3].map(function(s){return rows.map(function(r){return r[s]})}),rv:{room:"live",lvl:.55,fx:.2},
  ch:L.ch.slice(),climb:L.climb?{r:+L.climb.toFixed(5),a:8,b:at.drop}:undefined,duck:.58,band:{id:id,n:L.n,g:"own",hv:hv,st:{}}}}}

/* ================= what each genre brings ================= */
var DRUMS={kick:1,clap:1,hat:1,perc:1,sticks:1,bell:1,brk:1,jazzkit:1,traphat:1,hkick:1,dmach:1,beatbox:1,dubsnare:1,timp:1,ohit:1,scratch:1,siren:1};
var TUNED={timp:1,ohit:1};
var LOWS={sub:1,bass:1,ebass:1,slap:1,rgbass:1,b808:1,upright:1,humbass:1};
/* the way the chords are played: sound, level, steps for intro and rise, full band, quiet part, extras. No held pads on purpose */
var ARP="3.4.5.6.7.6.5.4.";
var COMP={
 own:null,none:null,
 off:["piano",.42,"..0...0...0...0.","..2...2...2...2.",ARP],
 deep:["epiano",.44,"0..0...0..0.....","0..0...0..0...1.","0.......0......."],
 arp:["pluck",.36,ARP,"3.456.765.456.54",ARP],
 half:["piano",.42,"0.......0.......","0.....0...0....1",ARP],
 roll:["epiano",.44,"0.....0...0.....","0.....0...0..0..",ARP],
 soul:["epiano",.46,"0......0..0.....","0......0..0...1.","0..............."],
 boom:["piano",.42,"0.....0...0.....","0..0..0...0....1",ARP],
 skank:["piano",.3,"....0.......0...","....0.......0.0.","....0.......0..."],
 ska:["piano",.3,"..0...0...0...0.","..0...0...0...0.","....0.......0..."],
 jazz:["piano",.4,"0....0.....0....","..0..0....0..0..","0.......0......."],
 swing:["jgtr",.36,"0...0...0...0...","0...0...0...0.0.","0.......0......."],
 strum:["guitar",.34,"0...0.0...0.0.0.","0.0.0.000.0.0.00",ARP],
 nylon:["ngtr",.42,"0..0..0...0..0..","0..0..0...0..0..",ARP],
 funk:["egtr",.3,"..0.0...0.0.0...","0.00..0.0.00..0.","....0.......0...",{hold:.9}],
 rock:["rockgtr",.36,"0.......0...0...","0.0.0.0.0.0.0.0.","0...............",{pw:1,hold:3}],
 banjo:["banjo",.36,ARP,"3456765434567654",ARP],
 pick:["banjo5",.36,"3.4.5.6.5.4.3.4.","3564356435643546","3.4.5.6.5.4.3.4."],
 porch:["banjo5",.3,"3.4.5.6.5.4.5.4.","3.5.6.5.4.5.3.5.","3...5...6...5..."],
 beach:["wahgtr",.4,"..........6.....","..........6.5.4.","5.......6.......",{noroot:1,hold:4}],
 steel:["egtr",.3,"..0...0...0...0.","..0.0...0.0...0.",ARP],
 harp:["harp",.42,ARP,ARP,ARP],
 orch:["strings",.34,"0...0...0...0...","0.0.0.0.0.0.0.0.","0.......0.......",{hold:1.2}],
 ballad:["piano",.46,ARP,"0...4.5.0...5.4.",ARP],
 w12:["pluck",.34,"3.4.5.6.5.4.","3.456.5.4.3.","3.....5....."],
 w34:["pluck",.36,"....0...0...","....0.0.0...","....0...0..."]};
/* genre: lead sound, chord style, how far the band steps back after a kick, sound for the horn part */
var GEN={
 house:"pluck own .58",deep:"epiano deep .5",tech:"pluck own .58",tribal:"marimba own .5",afro:"marimba off .5",prog:"lead off .58",bigroom:"brass off .58 brass",
 techno:"pluck off .5 organ",melotech:"pluck arp .5 organ",trance:"lead arp .58 organ",psy:"lead off .5 organ",jungle:"pluck half .2",dnb:"lead roll .3 organ",liquid:"epiano roll .3",
 dubstep:"lead half .3 organ",riddim:"pluck half .3 organ",melodub:"lead half .35 organ",future:"lead half .4 organ",trap:"mbox half .3 organ",hardstyle:"lead off .5 organ",happy:"piano off .5 organ",
 garage:"pluck deep .4",breaks:"pluck own .3",moomba:"brass own .4 brass",synthwave:"lead arp .3 organ",chill:"guitar soul .15 epiano",worship:"lead off .5 organ",
 sticks:"hum none 0 choir",poi:"guitar strum 0 guitar",gnawa:"ngtr w12 0 ngtr",bell12:"marimba w12 0 marimba",mbira:"pluck w12 0 marimba",landler:"accord w34 0",polska:"fiddle w34 0 harp",rimur:"hum none 0 choir",joik:"hum none 0 choir",amish:"hum none 0 choir",
 jazz:"asax jazz 0",moodtrap:"piano half .25 brass",hardcore:"lead off .5 organ",newage:"flute harp 0 harp",ballad:"asax ballad 0 strings",story:"fiddle strum 0 guitar",
 orchedm:"strings orch .5 brass",orchtrap:"brass orch .25 brass",symph:"strings orch .15 brass",baroque:"strings harp .15 brass",
 oldschool:"tpt boom .15",bbjam:"piano boom .15",raprock:"lgtr rock .15",electro:"lead boom .25 organ",slowjam:"asax soul .1 epiano",newjack:"brass soul .2 brass",rnb90:"epiano soul .15 epiano",scratchschool:"piano boom .15",
 smoothjazz:"asax soul 0",saxhouse:"tsax own .58",funk:"tpt funk 0",blues:"harm jazz 0",bossa:"flute nylon 0 epiano",rock:"lgtr rock 0 organ",bluegrass:"cfiddle pick 0 mando",porch:"cupharp porch 0 banjo5",train:"cupharp strum 0 cfiddle",beachwah:"cupharp beach 0 wahgtr",wahfunk:"plunger soul 0 plunger",hoedown:"cfiddle pick .5 cupharp",calypso:"steel steel 0",swingclar:"clar swing 0 mtpt",cinematic:"cello ballad 0 strings",
 reggae:"accord skank 0",roots:"melodica skank 0",steppers:"melodica skank 0",dub:"melodica skank 0",rocksteady:"tsax skank 0",ska:"tpt ska 0",lovers:"flute skank 0",dancehall:"pluck skank .15"};
function spec(g){var a=(GEN[g]||"pluck off .2").split(" ");return{lead:a[0],comp:a[1],duck:+a[2],horn:a[3]||"tpt"}}
/* sounds that sit better an octave down, */
var DOWN={hum:1,brass:1,cello:1,guitar:1,ngtr:1,lgtr:1,choir:1,harp:0};
function off(v){return DOWN[v]?-1:0}
/* measured level trims in dB, so every sound carries the tune (or the chords, or the horn answers) about as loud as the
   saxophone, piano and horns do in our own versions. Third table: each genre's bass and drums next to them. */
var TRIM={tune:{pluck:6,lead:8,brass:5.5,strings:8,guitar:9,fiddle:3.5,ngtr:2,harm:1.5,accord:3,hum:-2,clar:1.5,tpt:1,lgtr:.5,cfiddle:-2,cupharp:-1,plunger:-2.5},
 chord:{pluck:5,harp:12,banjo:8,egtr:6,guitar:7,strings:6,rockgtr:-1.5,banjo5:4,wahgtr:3},horn:{cfiddle:-2,cupharp:-2,plunger:-1.5,wahgtr:-2,mando:-1,banjo5:-1,brass:7,harp:6,strings:6,guitar:6,banjo:6,choir:-5}};
var LOWTRIM={afro:[-2.6,0],ballad:[0,1.8],baroque:[-0.5,0],bigroom:[-2.6,0],breaks:[-1.4,0],dancehall:[-0.9,0],deep:[-3.5,0],dubstep:[-2.9,0],electro:[-2.7,0],future:[-1.4,0],garage:[-1.4,0],gnawa:[-3.3,0],happy:[-2.7,0],hardcore:[0,-4.1],hardstyle:[-2.7,0],house:[-2.6,0],jungle:[-1.4,0],liquid:[-1.5,0],lovers:[0,0.3],mbira:[0,5.6],melodub:[-1.4,0],melotech:[-5.4,0],moodtrap:[-3.2,0],moomba:[-4.3,0],newjack:[-3.6,0],oldschool:[-1.4,0],orchedm:[0,-1.6],orchtrap:[-3,-1.3],prog:[-2.6,0],psy:[-5.6,0],raprock:[-0.6,0],riddim:[-2.4,0],rnb90:[-1.7,0],rocksteady:[-1.3,0],slowjam:[-0.7,0],steppers:[-2.1,0],sticks:[0,2.5],swingclar:[0,6],symph:[0,-1.7],synthwave:[-5.4,0],tech:[-3.3,0],techno:[-4.6,0],trance:[-2.6,0],trap:[-1.4,0],tribal:[-1.2,0],worship:[-2.6,0]};
/* the track, seen through a small level trim for the sound it is playing */
function lift(tr,kindOf){var db=(TRIM[kindOf]||{})[tr.voice];if(!db||!tr.gain)return tr;var b=tr._b;
 if(!b||b.at!==tr.gain){b=tr._b={at:tr.gain,n:X.ac().createGain()};b.n.connect(tr.gain)}b.n.gain.value=Math.pow(10,db/20);return{gain:b.n,oct:tr.oct,eq:tr.eq,voice:tr.voice,ro:tr.ro}}

/* a genre's bass line keeps its rhythm; its notes become root, fifth and octave, so it fits any chord */
function degNear(semi){var tn=MB.tunings[S.tun],best=0,bd=99,n=MB.degMax();for(var d=0;d<n;d++){var e=Math.abs(12*Math.log2(MB.ratio(d))-semi);if(e<bd-1e-6){bd=e;best=d}}return best}
function fifths(clip,tun){var tn=MB.tunings[tun]||MB.tunings["Just minor pentatonic"];return clip.map(function(d){if(d<0)return d;
 var r=tn.modes?d+1:tn.r[d%tn.r.length]*Math.pow(2,Math.floor(d/tn.r.length)),s=12*Math.log2(r),o=Math.floor(s/12+1e-6),m=s-12*o;return degNear(12*Math.min(1,o)+(m<4.5?0:m<9.5?7:12)*(o>=1?0:1))})}
function make(g,song){var o=ST.setupFor(g),q=spec(g),out=[];
 o.tracks.forEach(function(t,i){var v=t.voice,ro=DRUMS[v]?"drum":LOWS[v]?"bass":song&&SELF[v]?"chord":"";if(!ro)return;
  var c={ro:ro,voice:v,eq:t.eq,oct:t.oct,vol:t.vol,clips:t.clips.map(function(x){return ro==="bass"||TUNED[v]?fifths(x,o.tun):ro==="chord"?x.map(function(d){return d<0?-1:0}):x.slice()}),mo:t.mo};
  if(ro==="bass"&&song)c.low=song;var lt=song&&LOWTRIM[g];if(lt&&ro!=="chord")c.vol=+Math.min(1,t.vol*Math.pow(10,lt[ro==="bass"?0:1]/20)).toFixed(3);c.rows=o.scenes.map(function(r){return copy(r[i])});out.push(c)});
 var bs=out.filter(function(c){return c.ro==="bass"});if(bs.length&&!bs.some(function(c){return c.rows[2].on}))bs[0].rows[2]={c:0,on:true};
 if(song){var C=COMP[q.comp];
  if(q.comp==="own"){var home=S.band.g==="own"?S.tracks.map(function(t,i){return grab(i)}):S.band.st.own?S.band.st.own.T:[];home=home.filter(function(t){return t.tid==="keys"})[0];if(home)out.push(copy(home))}
  else if(C){var k={tid:"keys",nm:"Chords",ro:"chord",voice:C[0],eq:"wave",oct:2,vol:C[1],clips:[p(C[2]),p(C[3]),p(C[4]),REST.slice()],win:S.band.win||55,rows:[{c:0,on:true},{c:0,on:true},{c:1,on:true},{c:2,on:true}]};for(var z in C[5]||{})k[z]=C[5][z];out.push(k)}}
 /* an album song or a beat of your own has no chord track to swap, so the genre's own part (a banjo roll, wah chops) joins as plain notes */
 else if(G[g].sbColor){var cc=G[g].sbColor;out.push({ro:"part",voice:cc[0],eq:"wave",oct:cc[2],vol:Math.min(1,cc[3]*1.2),clips:[p(cc[1]),REST.slice(),REST.slice(),REST.slice()],rows:[{c:0,on:false},{c:0,on:true},{c:0,on:true},{c:0,on:true}]})}
 out.forEach(function(c,i){c.pos=i});
 var gg=G[g];return{T:out,bpm:o.bpm,feel:o.feel||"straight",duck:q.duck,rv:{room:gg.room||X.rv.roomFor({bpm:o.bpm,tracks:out}),lvl:gg.rvl||S.rvLvl||.6,fx:S.rvFx}}}

/* ================= 16 steps to 12 and back ================= */
function map12(feel){var m=[];for(var k=0;k<16;k++)m.push(feel==="tri"?(k>>2)*3+[0,1,1,2][k&3]:Math.floor(k*12/16));return m}
function to12(t,feel){var m=map12(feel);t.c16=t.clips;t.clips=t.clips.map(function(c){var a=REST.slice();for(var k=0;k<16;k++)if(c[k]>=0){var q=m[k];if(a[q]>=0){if(q+1<12&&a[q+1]<0)q++;else continue}a[q]=c[k]}return a});t.c12={feel:feel,clips:copy(t.clips)}}
function to16(t){var m=map12(t.c12.feel),was=t.c12.clips;t.clips.forEach(function(c,i){if(!t.c16[i]){t.c16[i]=REST.slice();was[i]=REST.slice()}
  for(var q=0;q<12;q++)if(c[q]!==was[i][q]){var set=-1;for(var k=0;k<16;k++)if(m[k]===q){if(set<0||t.c16[i][k]>=0&&t.c16[i][set]<0)set=k}
   for(k=0;k<16;k++)if(m[k]===q)t.c16[i][k]=-1;if(set>=0&&c[q]>=0)t.c16[i][set]=c[q]}});
 t.clips=t.c16;delete t.c16;delete t.c12}
function f12(f){return f==="tri"||f==="three"}
function refit(t,a,b){/* a = the feel it was in, b = the feel it goes to */
 if(t.c16&&(!f12(b)||a!==b))to16(t);
 if(f12(b)){if(t.tri0){delete t.tri;delete t.tri0}else if(!t.tri&&!f12(a)&&!t.c16)to12(t,b);else if(!t.tri&&f12(a)&&a!==b&&t.w16){to12(t,b)}}
 else if(f12(a)&&!t.tri&&!t.w16){t.tri=1;t.tri0=1}}

/* ================= the switch ================= */
var sb=function(){var q=window.__mbSongBeats;return q&&q.state&&q.state.on&&window.__mbSongActive&&window.__mbSongActive()?q:null};
function now(){var q=sb();return q?q.state.genre:S.band?S.band.g:"own"}
function grab(i){var t=S.tracks[i],o={eq:t.eq,voice:t.voice,oct:t.oct,vol:t.vol,clips:copy(t.clips),mo:t.mo,rv:t.rv,pos:i,mu:t.mute,so:t.solo,rows:S.scenes.map(function(r){return copy(r[i]||{c:0,on:false})})};MB.tkCopy(t,o);return copy(o)}
/* tracks that belong to the genre: its drums, its bass and the way it plays the chords */
function ofGenre(t){if(t.ro==="tune"||t.tid==="horns")return false;return t.ro==="drum"||t.ro==="bass"||t.ro==="chord"||t.ro==="part"||(!t.ro&&!!(DRUMS[t.voice]&&!TUNED[t.voice]&&t.voice!=="scratch"||LOWS[t.voice]))}
/* a genre bar stretched over two bars of the song, for a tune that runs twice as fast as the genre's beat */
function stretch(N){N.T.forEach(function(t){if(t.tri||t.tri0)return;var c=[],n=t.clips.length;t.clips.forEach(function(x){for(var h=0;h<2;h++){var a=REST.slice();for(var i=0;i<8;i++)a[i*2]=x[h*8+i]<0?-1:x[h*8+i];c.push(a)}});t.clips=c;if(t.hold)t.hold*=2;
  t.rows=t.rows.map(function(r){if(!r||!r.on)return r;var q=(r.seq||[r.c]),s=[];q.forEach(function(i){s.push(i<0?-1:i*2,i<0?-1:i*2+1)});return{c:Math.max(0,s[0]),on:true,seq:s}})});N.feel="straight";return N}
/* genres that bring their own leads (harmonica, fiddle, banjo...) hand them to the tune tracks of an album song or a beat of your own.
   The sounds those tracks had come back with any other genre, unless you picked another sound by hand since. */
function dress(B,stay,g){var L=g!=="own"&&G[g].sbLead,W=B.lv||[],nw=[],n=0;stay.forEach(function(t){if(t.held||t.voice==="lyrics"||DRUMS[t.voice]||t.ro)return;var w=W[n],had=w&&t.voice===w.now?w.was:t.voice;
  if(L)nw.push({was:had,now:t.voice=L[n%L.length]});else if(w)t.voice=had;n++});if(L)B.lv=nw;else delete B.lv}
/* fit: {bpm, k}: the speed a recording of this style runs at, and how many of its beats one beat of the tune lasts */
function switchTo(g,quiet,fit){
 if(g!=="own"&&!G[g])return false;var was=MB.playing(),bar=was?Math.floor(MB.step()/16):0,q=sb();
 if(q){if(g==="own"||q.state.genre===g)return false;q.load(q.state.song,g,q.state.speed,!was);paint();return true}
 var first=!S.band;if(first)S.band={g:"own",st:{}};var B=S.band;if(B.g===g){if(first)delete S.band;return false}
 if(first&&window.__mbBeforeReplace){S.band=null;delete S.band;try{window.__mbBeforeReplace("load")}catch(e){}S.band=B}
 var song=!!B.id,feel0=S.feel,gen=[],stay=[];
 S.tracks.forEach(function(t,i){(ofGenre(t)?gen:stay).push(grab(i))});
 /* a genre you only listened to is not kept: it is built again next time, so saved beats stay small */
 var left={T:gen,bpm:S.bpm,feel:S.feel,duck:S.duck||0,rv:{room:S.rvRoom,lvl:S.rvLvl,fx:S.rvFx}};
 if(B.g==="own"||sig(left)!==B.sig)B.st[B.g]=left;
 if(!song)dress(B,stay,g);
 var N=copy(B.st[g]||make(g,song&&(LIST[B.id]&&LIST[B.id].low||1))),sp=spec(g),dry=!X.rv.any();if(fit){N.bpm=fit.bpm/(fit.k||1);if(fit.k===.5&&!f12(N.feel))N=stretch(N);else if(fit.k===2||fit.k===.5)N.bpm=fit.bpm}
 stay.forEach(function(t){
  t.w16=!!t.c16;refit(t,feel0,N.feel);delete t.w16;
  if(!song||!t.av)return;var want=g==="own"?B.hv[t.tid]||t.av:t.tid==="horns"?sp.horn:t.tid==="answers"?(sp.comp==="none"?"hum":"piano"):sp.lead;
  if(t.voice===t.av){var d=t.oct-(t.o0+off(t.av));t.voice=want;t.oct=t.o0+off(want)+d;t.av=want;delete t.rv}});
 /* put the genre's tracks where they belong, the ones that stay fill the rest in order */
 var all=[],gi=N.T.slice().sort(function(a,b){return a.pos-b.pos}),si=stay.slice();
 while(gi.length||si.length){if(gi.length&&(gi[0].pos<=all.length||!si.length))all.push(gi.shift());else all.push(si.shift())}
 if(dry)all.forEach(function(t){t.rv=0});
 B.g=g;var mus=all.map(function(t){return[t.mu,t.so]});
 var o={feel:N.feel,rootHz:S.rootHz,tun:S.tun,shiftI:S.shiftI,prog:S.prog.slice(),bpm:N.bpm,bars:S.bars,song:copy(S.song),songOn:S.songOn,scene:S.scene,eightD:S.eightD,body:S.body,
  scenes:[0,1,2,3].map(function(s){return all.map(function(t){return t.rows[s]})}),tracks:all,rv:dry?{room:S.rvRoom,lvl:S.rvLvl,fx:0}:N.rv,ch:S.ch,chart:S.chart,climb:S.climb,duck:song?N.duck:undefined,band:B};
 all.forEach(function(t){delete t.pos;delete t.mu;delete t.so});all=null;
 var keepFn=window.__mbBeforeReplace;window.__mbBeforeReplace=null;try{MB.applySetup(o)}finally{window.__mbBeforeReplace=keepFn}
 S.tracks.forEach(function(t,i){t.mute=!!mus[i][0];t.solo=!!mus[i][1]});MB.refresh();
 try{$("#smFeel").value=S.feel;ST.paint()}catch(e){}
 if(g==="own"&&!song&&Object.keys(B.st).length<2)delete S.band;
 if(S.band){if(g==="own"||B.st[g])delete B.sig;else B.sig=sigNow()}
 MB.save();paint();orchPaint();try{if(window.__mbNow)window.__mbNow.mark(window.__mbNow.get()||{src:"mine"})}catch(e){}
 if(was){MB.seekBar(bar,true);MB.start()}
 if(!quiet)say(g==="own"?(song?"Back to live band house, with every change you made there.":"Back to how you had it."):"Now playing as "+G[g].n+", "+S.bpm+" beats a minute.");
 return true}

function sig(q){return JSON.stringify([q.bpm,q.feel,q.duck,q.rv.room,q.T.map(function(t){return[t.voice,t.oct,+t.vol.toFixed(3),t.rv,t.clips,t.rows,!!t.mu,!!t.so,t.mo,t.tri,t.from]})])}
function sigNow(){var gen=[];S.tracks.forEach(function(t,i){if(ofGenre(t))gen.push(grab(i))});return sig({bpm:S.bpm,feel:S.feel,duck:S.duck||0,rv:{room:S.rvRoom},T:gen})}
/* the Song length line in the orchestra card follows what is open */
function orchPaint(){try{window.__mbOrch.paint()}catch(e){}}
/* ================= the Band versions of the carols, classics and Equations of Light songs =================
   studio-band-songs.js holds what each player plays in the recording: the same notes, chords, speed and order. It loads only when one is opened. */
var BC="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
function clipB(s){var a=[];for(var i=0;i<16;i++){var c=s.charAt(i);a.push(c===","?-2:c===";"?-3:c===":"?-4:c==="."||!c?-1:BC.indexOf(c))}return a}
function seqB(s){return s.split("").map(function(c){return c==="-"?-1:BC.indexOf(c)})}
function rowB(s){if(s===null)return{c:0,on:false};var q=seqB(s),f=q.filter(function(x){return x>=0})[0]||0;return q.every(function(x){return x===f})?{c:f,on:true}:{c:f,on:true,seq:q,rel:1}}
var NOROW=[null,null,null,null];
function setupBand(id){var J=(window.__mbBandSongs||{}).songs[id],hv={},K0={kick:["0...0...0...0...","0...0...0......."],clap:["....0.......0...","....0.......0..0"],build:["2...2...2...2...","2.2.2.2.2.2.2.2.","2222222222222222","222222222222...."]},
  tr=band({hat:J.hat,congas:J.congas}).map(function(t){t.rows=J.dr[t.tid]||NOROW;if(K0[t.tid])t.clips=K0[t.tid].map(p);return t});
 J.tr.forEach(function(q){var o={tid:q[0],nm:q[1],ro:q[2],voice:q[3],eq:"wave",oct:q[4],vol:q[5],clips:q[6].map(clipB),rows:q[7]};while(o.clips.length<4)o.clips.push(REST.slice());for(var k in q[8])o[k]=q[8][k];
  if(o.ro==="tune"||o.tid==="horns"){o.av=o.voice;o.o0=o.oct-off(o.voice);hv[o.tid]=o.voice}tr.push(o)});
 var rows=tr.map(function(t){var r=t.rows.map(rowB);delete t.rows;return r});
 var chart=J.ch.map(function(s){return s?s.split(" ").map(function(x){var a=[];for(var i=0;i<x.length;i+=2)a.push(BC.indexOf(x.charAt(i)),J.kinds[BC.indexOf(x.charAt(i+1))]);return a}):[]});
 return{secs:J.secs,o:{feel:J.feel,rootHz:J.hz,tun:"12-TET all twelve notes",shiftI:0,prog:[0,0,0,0],bpm:J.bpm,bars:8,song:J.secs.map(function(q){return{sc:q[1],len:q[2]}}),songOn:true,scene:0,eightD:false,body:false,
  tracks:tr,scenes:[0,1,2,3].map(function(s){return rows.map(function(r){return r[s]})}),rv:{room:"live",lvl:.55,fx:.2},chart:chart,
  climb:{r:J.climb[0],a:J.climb[1],b:J.climb[2],z:J.climb[3]},duck:.58,band:{id:id,n:J.n,g:"own",hv:hv,st:{},rel:1,sw:J.sw,fl:J.feel}}}}
function bandReady(f){if(window.__mbBandSongs)return f();var s=document.createElement("script");s.src="studio-band-songs.js";s.onload=f;s.onerror=function(){say("The Band version didn't load. Check the connection and try again.")};document.head.appendChild(s)}
function openBand(id,done){bandReady(function(){var J=window.__mbBandSongs.songs[id];if(!J)return;LIST[id]={n:J.n+" (Band)",key:J.key,low:2,chart:1,say:"The Band version in parts: every player's notes, the chords, the speed and the order of the song come from the recording. The drums are the same beat, played by the studio."};
  open(id,true);if(done)done()})}
function open(id,noPlay){var L=LIST[id];if(!L)return false;try{MB.backup()}catch(e){}
 var q=L.chart?setupBand(id):setup(id);MB.applySetup(q.o);
 var SM=ST.state;SM.names=["Intro and outro","Rise","Full band","Quiet part"];SM.secs=q.secs.map(function(x){return{n:x[0],sc:x[1],len:x[2]}});SM.sel=[0];
 if(!SM.on){var tg=$("#smToggle");if(tg)tg.click()}
 try{$("#smFeel").value=S.feel;ST.persist();ST.paint()}catch(e){}
 try{if(window.__mbNow)window.__mbNow.mark({src:"band"})}catch(e){}
 paint();orchPaint();say(L.n+" is open, "+S.tracks.length+" tracks. Everything below is yours to change.");
 if(!noPlay)try{MB.start()}catch(e){}
 return true}

/* ================= card ================= */
var css=document.createElement("style");css.textContent=
 '.sgCard{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;margin:0 0 8px}'+
 '.sgBrand{font:700 17px Cambria,Georgia,serif;color:var(--gold,#9a6b00);display:block;margin:0 0 6px}'+
 '.sgRow{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;margin:0 0 8px}.sgRow button{min-height:44px}'+
 '.sgk{display:flex;flex-direction:column;font-size:12px;color:var(--mute);gap:2px;min-width:0}.sgk select{min-height:44px;max-width:100%}'+
 '.sgk.sgG{flex:1 1 200px}.sgk.sgG select{width:100%;font-size:16px}'+
 '.sgCh[hidden]{display:none}.sgCh{display:grid;grid-template-columns:repeat(auto-fit,minmax(148px,1fr));gap:8px;margin:0 0 8px}.sgCh>div{border:1px solid var(--line);border-radius:10px;padding:6px 8px}.sgCh b{display:block;font-size:12px;color:var(--mute)}.sgCh .sgp{display:flex;gap:6px}.sgCh select{min-height:40px;min-width:0;flex:1 1 0;width:50%}'+
 '.sgInfo{font-size:13px;color:var(--ink);line-height:1.4;margin:0}.sgInfo+.sgInfo{margin-top:6px}.sgMsg{font-size:13px;color:var(--gold,#9a6b00);min-height:18px;margin:4px 0 0}'+
 '.sgChk{display:flex;align-items:center;gap:8px;min-height:44px;font-size:14px}.sgChk input[type=checkbox]{width:22px;height:22px}';
document.head.appendChild(css);
var card=document.createElement("section");card.id="sgCard";card.className="sgCard";card.setAttribute("aria-label","Change the genre, and open our songs");
function opts(){var h='<option value="own"></option>',f="";Object.keys(G).forEach(function(k){if(G[k].f!==f){if(f)h+="</optgroup>";f=G[k].f;h+='<optgroup label="'+esc(f)+'">'}h+='<option value="'+k+'">'+esc(G[k].n)+" · "+G[k].bpm+"</option>"});return h+"</optgroup>"}
card.innerHTML='<b class="sgBrand">Change the genre</b>'+
 '<div class="sgRow"><label class="sgk sgG">Play what\'s open as<select id="sgGenre">'+opts()+'</select></label><button type="button" id="sgPrev" aria-label="Previous genre">◀</button><button type="button" id="sgNext" aria-label="Next genre">▶</button></div>'+
 '<p class="sgInfo" id="sgInfo"></p><div class="sgMsg" id="sgMsg" role="status" aria-live="polite"></div>'+
 '<b class="sgBrand" style="margin-top:8px">Our songs, in parts</b><div class="sgRow">'+ORDER.map(function(k){return'<button type="button" data-song="'+k+'">'+esc(LIST[k].n)+"</button>"}).join("")+"</div>"+
 '<div id="sgSong" hidden><p class="sgInfo" id="sgSay" style="margin-bottom:8px"></p><div class="sgCh" id="sgCh"></div>'+
 '<div class="sgRow"><label class="sgChk"><input type="checkbox" id="sgSlow"> Slow start that speeds up</label><label class="sgk">Bounce (how far the band steps back after each kick)<input type="range" id="sgDuck" min="0" max="100"></label></div></div>';
var anc=$("#smTop");if(anc)anc.parentNode.insertBefore(card,anc.nextSibling);else{var dc=$("#demoCard");if(dc)dc.parentNode.insertBefore(card,dc)}
function say(t){var m=$("#sgMsg");if(m)m.textContent=t;try{MB.msg(t)}catch(e){}}
var ROOTS=[0,1,2,3,4,5,6,7,8,9];
function paint(){var s=$("#sgGenre");if(!s)return;var q=sb(),B=S.band,g=now();
 s.options[0].textContent=q?"(pick a genre)":B&&B.id?"Live band house (how the song was made)":B?"How I had it":"As it is now";s.options[0].disabled=!!q;s.value=g;
 $("#sgInfo").textContent=q?"A song beat is open. It loads again in the genre you pick.":B&&B.id?"The tune, the chords, the order of the song and the tracks you add stay with you. Each genre brings its own drums, bass and chord playing, and remembers what you change in them.":"Swaps the drums, the bass and the speed for the genre's own. Every other track stays. Pick the first line to go back.";
 card.querySelectorAll("[data-song]").forEach(function(b){b.classList.toggle("act",!!(B&&B.id===b.dataset.song))});
 var on=!!(B&&B.id&&LIST[B.id]);$("#sgSong").hidden=!on;if(!on)return;$("#sgCh").hidden=!!LIST[B.id].chart;
 $("#sgSay").innerHTML="<b>"+esc(LIST[B.id].n)+"</b>, "+LIST[B.id].key+". "+esc(LIST[B.id].say);
 if(!LIST[B.id].chart)$("#sgCh").innerHTML=[0,1,2,3].map(function(b){var k=kind(b);return'<div><b>Bar '+(b+1)+' chord</b><span class="sgp"><select data-b="'+b+'" data-w="r" aria-label="Root of bar '+(b+1)+'">'+ROOTS.map(function(i){var o=S.prog[b];S.prog[b]=i;var nm=NN[((Math.round(rootM(b))%12)+12)%12];S.prog[b]=o;return'<option value="'+i+'"'+(i===S.prog[b]?" selected":"")+">"+nm+"</option>"}).join("")+
  '</select><select data-b="'+b+'" data-w="k" aria-label="Kind of chord in bar '+(b+1)+'">'+Object.keys(KN).map(function(q){return'<option value="'+q+'"'+(q===k?" selected":"")+">"+KN[q]+"</option>"}).join("")+"</select></span></div>"}).join("");
 $("#sgSlow").checked=!!S.climb;$("#sgDuck").value=Math.round((S.duck||0)*125)}
$("#sgGenre").onchange=function(){switchTo(this.value)};
function step(d){var s=$("#sgGenre"),v=[].slice.call(s.options).filter(function(o){return!o.disabled}).map(function(o){return o.value}),i=v.indexOf(now());switchTo(v[(i+d+v.length)%v.length])}
$("#sgPrev").onclick=function(){step(-1)};$("#sgNext").onclick=function(){step(1)};
card.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-song]");if(b)open(b.dataset.song)});
$("#sgCh").addEventListener("change",function(e){var t=e.target,b=+t.dataset.b;if(t.dataset.w==="r")S.prog[b]=+t.value;else{S.ch=(S.ch||[]).slice();S.ch[b]=t.value}
 MB.syncGlobal();MB.refresh();MB.save();paint();say("Bar "+(b+1)+" is now "+chName(b)+". The bass, the piano and the horns follow it.")});
$("#sgSlow").onchange=function(){if(this.checked){var acc=0,b=0;S.song.forEach(function(q,i){if(q.sc===2&&!b&&acc>=12)b=acc;acc+=q.sc>=0?q.len:0});if(!b)b=Math.min(16,acc);S.climb={r:.742,a:Math.max(0,Math.min(8,b-8)),b:b};say("Slow start on: from "+Math.round(S.bpm*S.climb.r)+" up to "+S.bpm+" beats a minute by bar "+(b+1)+".")}
 else{S.climb=null;delete S.climb;say("Slow start off: "+S.bpm+" beats a minute all the way.")}MB.save();try{ST.paint()}catch(e){}orchPaint()};
$("#sgDuck").oninput=function(){S.duck=this.value/125};$("#sgDuck").onchange=function(){MB.save()};
/* anything else that loads a beat puts the card back in step */
var ap=MB.applySetup;MB.applySetup=function(){var r=ap.apply(this,arguments);try{paint()}catch(e){}return r};
document.querySelectorAll(".pg").forEach(function(s){s.addEventListener("change",function(){paint()})});
window.addEventListener("load",function(){paint()});
window.__mbBand={play:play,label:label,ratios:ratios,open:open,switchTo:switchTo,setup:setup,setupBand:setupBand,openBand:openBand,songs:LIST,order:ORDER,now:now,spec:spec,paint:paint,voicing:voicing,chName:chName};
paint();
/* a link like studio.html#open=two-to-one opens that song once; the link is cleared so a reload keeps your changes */
function fromLink(){var m=/^#open=([a-z-]+)(?:&v=([a-z]+))?$/.exec(location.hash||"");if(!m||!LIST[m[1]])return;if(m[2]&&window.__mbCatalog)return;try{history.replaceState(null,"",location.pathname+location.search)}catch(e){location.hash=""}
 open(m[1],true);say(LIST[m[1]].n+" is open in parts. Press Play, then change anything.");setTimeout(function(){try{card.scrollIntoView({block:"start"})}catch(e){}},300)}
/* wait until My beats is ready, so the beat that was open is kept there first */
if(document.readyState==="complete")fromLink();else window.addEventListener("load",fromLink);
window.addEventListener("hashchange",fromLink);
})();
