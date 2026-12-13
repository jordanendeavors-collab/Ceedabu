/* Math Beats Studio: more song beat tunes (added Dec 12, 2026)
   Two kinds of tunes live here.
   1. Public domain: published before 1931 (US public domain as of 2026). Source and year are in each "by" line.
      The notes were written out by hand for this site from the old tunes, not copied from anyone's arrangement
      or recording. Modern words and arrangements (for example the 1936 English "Carol of the Bells") are not used.
      Ma'oz Tzur is a Hanukkah hymn. It is kept gentle, at hymn pace, and labeled as a hymn.
   2. Originals: new tunes written for Math Beats Studio, inspired by a season or a celebration. They are not
      traditional songs of that culture, and no prayer or sacred melody is used.
   Each tune: melody (mel), bass chords one per bar ("G") or two per bar ("G.D"), beats per bar (beat),
   pickup beats (pick). The bass line is made from the chord roots. */
(function(){
"use strict";
var LOW={C:"C3","C#":"C#3",Db:"C#3",D:"D3","D#":"D#3",Eb:"D#3",E:"E2",F:"F2","F#":"F#2",Gb:"F#2",G:"G2","G#":"G#2",Ab:"G#2",A:"A2","A#":"A#2",Bb:"A#2",B:"B2"};
function beats(str){return str.trim().split(/\s+/).reduce(function(s,t){return s+(+t.split(":")[1])},0)}
/* bass from chords: fills exactly `total` beats; the last bar is cut to what is left */
function bass(chords,beat,total){var out=[],left=total;chords.trim().split(/\s+/).forEach(function(c){if(left<=1e-6)return;var p=c.split("."),each=beat/p.length;p.forEach(function(r){if(left<=1e-6)return;var d=Math.min(each,left);out.push(LOW[r]+":"+d);left-=d})});if(left>1e-6)out.push(LOW[chords.trim().split(/\s+/).pop().split(".").pop()]+":"+left);return out.join(" ")}
function rep(s,n){var a=[];for(var i=0;i<n;i++)a.push(s);return a.join(" ")}
function T(o){var len=beats(o.mel);o.parts=[{v:"v1",at:0,n:o.mel},{v:"bass",at:o.pick,n:bass(o.chords,o.beat,len-o.pick)}];return o}

/* ---------- public domain ---------- */
var noelU="D4:1.5 E4:.5 F#4:.5 G4:.5 A4:2 B4:.5 C#5:.5 D5:1 C#5:1 B4:1 A4:2 B4:.5 C#5:.5 D5:1 C#5:1 B4:1 A4:1 B4:1 C#5:1 D5:1 A4:1 G4:1 F#4:2 F#4:.5 E4:.5";
var noelR="D4:1.5 E4:.5 F#4:.5 G4:.5 A4:2 D5:.5 C#5:.5 B4:2 B4:1 A4:2 B4:.5 C#5:.5 D5:1 C#5:1 B4:1 A4:1 B4:1 C#5:1 D5:1 A4:1 G4:1 F#4:3";
var tannA="G4:.75 G4:.25 G4:1.5 A4:.5 B4:.75 B4:.25 B4:1.5 B4:.5 A4:.5 B4:.5 C5:1 F#4:1";
var shOst="A#4:1 A4:.5 A#4:.5 G4:1",shUp="D5:1 C5:.5 D5:.5 A#4:1";
var auldV="G4:1.5 G4:.5 G4:1 B4:1 A4:1.5 G4:.5 A4:1 B4:1 G4:1.5 G4:.5 B4:1 D5:1 E5:3 E5:1 D5:1.5 B4:.5 B4:1 G4:1 A4:1.5 G4:.5 A4:1 B4:.5 A4:.5 G4:1.5 E4:.5 E4:1 D4:1";
var angV="B4:1 B4:1 B4:1 D5:1 D5:1.5 C5:.5 B4:2 B4:1 A4:1 B4:1 D5:1 B4:1.5 A4:.5 G4:2";
var angG="D5:.5 E5:.5 D5:.5 C5:.5 B4:.5 C5:.5 D5:.5 B4:.5 C5:.5 D5:.5 C5:.5 B4:.5 A4:.5 B4:.5 C5:.5 A4:.5 B4:.5 C5:.5 B4:.5 A4:.5 G4:2 G4:1 A4:1 B4:1 C5:1 B4:2 A4:2";
var wenA="G4:1 G4:1 G4:1 A4:1 G4:1 G4:1 D4:2 E4:1 D4:1 E4:1 F#4:1 G4:2 G4:2";
var kingV="B4:2 A4:1 G4:2 E4:1 F#4:1 G4:1 F#4:1 E4:3";
var kingR="G4:2 G4:1 G4:2 D4:1 G4:2 E4:1 G4:3";

var TUNES=[
 T({id:"hark",group:"Christmas",name:"Hark! The Herald Angels Sing",by:"Felix Mendelssohn, 1840, set to these words by W. H. Cummings, 1855. Words Charles Wesley, 1739",bpm:100,beat:4,pick:0,chordBar:true,
  mel:"D4:1 G4:1 G4:1.5 F#4:.5 G4:1 B4:1 B4:1 A4:1 D5:1 D5:1 D5:1.5 C5:.5 B4:1 A4:1 B4:2 D4:1 G4:1 G4:1.5 F#4:.5 G4:1 B4:1 B4:1 A4:1 D5:1 A4:1 A4:1.5 G4:.5 F#4:1 E4:1 D4:2 "+
   "D5:1 D5:1 D5:1 G4:1 C5:1 B4:1 B4:2 D5:1 D5:1 D5:1 G4:1 C5:1 B4:1 B4:1 A4:1 E5:1 E5:1 E5:1 D5:1 C5:1 B4:1 C5:2 A4:1 B4:1 C5:1.5 D5:.5 G4:1 G4:1 A4:1 B4:1 "+
   "E5:1 E5:1 E5:1 D5:1 C5:1 B4:1 C5:2 A4:1 B4:1 C5:1.5 D5:.5 G4:1 A4:1 G4:2",
  chords:"G G.D D G G G.D D A.D G C.G G C.D C C D G C C D D.G"}),
 T({id:"faithful",group:"Christmas",name:"O Come, All Ye Faithful",by:"Adeste Fideles, first printed by John Francis Wade, 1751",bpm:96,beat:4,pick:1,chordBar:true,
  mel:"G4:1 G4:2 D4:1 G4:1 A4:2 D4:2 B4:1 A4:1 B4:1 C5:1 B4:2 A4:1 G4:1 G4:2 F#4:1 E4:1 F#4:1 G4:1 A4:1 B4:1 F#4:2 E4:1.5 D4:.5 D4:3 D5:1 "+
   "D5:2 C5:1 B4:1 C5:2 B4:2 A4:1 B4:1 G4:1 A4:1 F#4:1.5 E4:.5 D4:1 G4:1 G4:1 F#4:1 G4:1 A4:1 G4:2 D4:1 B4:1 B4:1 A4:1 B4:1 C5:1 B4:2 A4:1 B4:1 C5:1 B4:1 A4:1 G4:1 F#4:2 G4:1 C5:1 B4:2 A4:1.5 G4:.5 G4:3",
  chords:"G D G G.D G.E D.G A D G C.G D D G G G G.D C.G D.C G.D G"}),
 T({id:"noel",group:"Christmas",name:"The First Noel",by:"English traditional carol, first printed by William Sandys, 1833",bpm:104,beat:3,pick:1,chordBar:true,
  mel:"F#4:.5 E4:.5 "+noelU+" "+noelU+" "+noelR,
  chords:rep("D D G D G A G.A D",3)}),
 T({id:"kings",group:"Christmas",name:"We Three Kings",by:"John Henry Hopkins Jr., 1857 (in The New Hymnal for American Youth, 1930)",bpm:96,beat:3,pick:0,chordBar:true,
  mel:kingV+" "+kingV+" G4:2 G4:1 A4:2 A4:1 B4:2 B4:1 D5:1 C5:1 B4:1 A4:1 B4:1 A4:1 G4:2 F#4:1 E4:3 F#4:3 "+kingR+" "+kingR+" G4:2 G4:1 A4:2 B4:1 C5:2 B4:1 A4:2 B4:1 "+kingR,
  chords:"E E B E E E B E G D G G D E.B E D G G G G G G G G G D C D G G C G"}),
 T({id:"wenceslas",group:"Christmas",name:"Good King Wenceslas",by:"Tune Tempus adest floridum, Piae Cantiones, 1582. Words John Mason Neale, 1853",bpm:112,beat:4,pick:0,chordBar:true,
  mel:wenA+" "+wenA+" D5:1 C5:1 B4:1 A4:1 B4:1 A4:1 G4:2 E4:1 D4:1 E4:1 F#4:1 G4:2 G4:2 D4:1 D4:1 E4:1 F#4:1 G4:1 G4:1 A4:2 D5:1 C5:1 B4:1 A4:1 G4:2 C5:2 G4:4",
  chords:"G G C.D G G G C.D G G.D G C.D G D G.D G.D G.C G"}),
 T({id:"angels",group:"Christmas",name:"Angels We Have Heard on High",by:"French traditional carol (Les Anges dans nos campagnes), printed 1842. English words James Chadwick, 1862",bpm:104,beat:4,pick:0,chordBar:true,
  mel:angV+" "+angV+" "+angG+" "+angG+" G4:4",
  chords:"G D.G G D.G G D.G G D.G G C.D G G.C G.D G C.D G G.C G.D G"}),
 T({id:"tannenbaum",group:"Christmas",name:"O Christmas Tree",by:"German folk tune (O Tannenbaum), words Ernst Anschütz, 1824",bpm:96,beat:3,pick:1,chordBar:true,
  mel:"D4:1 "+tannA+" A4:1 G4:1 D4:1 "+tannA+" A4:1 G4:1 D5:1 D5:.5 B4:.5 E5:1.5 D5:.5 D5:.5 C5:.5 C5:1.5 C5:.5 C5:.5 A4:.5 D5:1.5 C5:.5 C5:.5 B4:.5 B4:1 D4:1 "+tannA+" A4:1 G4:2",
  chords:"G G D D.G G G D D.G G D D G G G D D.G"}),
 T({id:"auld",group:"New Year",name:"Auld Lang Syne",by:"Scottish traditional tune, printed with Robert Burns's words, 1799",bpm:84,beat:4,pick:1,chordBar:true,
  mel:"D4:1 "+auldV+" G4:3 E5:1 "+auldV.replace("G4:1.5 G4:.5 G4:1 B4:1","D5:1.5 B4:.5 B4:1 G4:1").replace("E5:3 E5:1","E5:3 E5:1")+" G4:3",
  chords:rep("G D G C G D C.D G",2)}),
 T({id:"shchedryk",group:"Around the world",name:"Shchedryk (the Bell Carol)",by:"Mykola Leontovych, Ukrainian, first published 1921. The 1936 English words are not used",bpm:132,beat:3,pick:0,chordBar:true,
  mel:rep(shOst,8)+" "+rep(shUp,4)+" "+rep(shOst,4),
  chords:rep("G G D# D",4)}),

/* ---------- public domain, added Dec 12, 2026 (second batch) ---------- */
 T({id:"godrest",group:"Christmas",name:"God Rest You Merry, Gentlemen",by:"English traditional carol, printed in Christmas Carols New and Old (Bramley and Stainer), 1871",bpm:100,beat:4,pick:1,chordBar:true,
  mel:"E4:1 E4:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 E4:1 F#4:1 G4:1 A4:1 B4:3 E4:1 E4:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 E4:1 F#4:1 G4:1 A4:1 B4:2 r:1 B4:1 "+
   "C5:1 A4:1 B4:1 C5:1 D5:1 E5:1 B4:1 A4:1 G4:1 E4:1 F#4:1 G4:1 A4:2 G4:1 A4:1 B4:2 C5:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:2 G4:.5 F#4:.5 E4:1 A4:2 G4:1 A4:1 B4:1 C5:1 D5:1 E5:1 B4:1 A4:1 G4:1 F#4:1 E4:3",
  chords:"E.B E.C C.A B E.B E.C C.A B.E A.E G E.B D.E G.C G.B E D.B E.C G.B E"}),
 T({id:"manger",group:"Christmas",name:"Away in a Manger",by:"James R. Murray, 1887 (the tune called Mueller)",bpm:84,beat:3,pick:1,chordBar:true,
  mel:"C5:1 C5:1.5 A#4:.5 A4:1 A4:1 G4:1 F4:1 F4:1 E4:1 D4:1 C4:2 C4:1 C4:1.5 D4:.5 C4:1 C4:1 G4:1 E4:1 D4:1 C4:1 F4:1 A4:2 C5:1 "+
   "C5:1.5 A#4:.5 A4:1 A4:1 G4:1 F4:1 F4:1 E4:1 D4:1 C4:2 C4:1 A#4:1.5 A4:.5 G4:1 A4:1 G4:1 F4:1 G4:1 D4:1 E4:1 F4:2",
  chords:"F F A#.C F C C A#.F F F F A#.C F C F A#.C F"}),
 T({id:"jollynick",group:"Christmas",name:"Jolly Old Saint Nicholas",by:"American traditional, words first printed 1874 (Emily Huntington Miller)",bpm:108,beat:4,pick:0,chordBar:true,
  mel:"D5:.5 D5:.5 D5:.5 D5:.5 C5:.5 C5:.5 C5:1 A#4:.5 A#4:.5 A#4:.5 A#4:.5 D5:2 G4:.5 G4:.5 G4:.5 G4:.5 F4:.5 F4:.5 A#4:1 A4:.5 A#4:.5 C5:.5 D5:.5 C5:2 "+
   "D5:.5 D5:.5 D5:.5 D5:.5 C5:.5 C5:.5 C5:1 A#4:.5 A#4:.5 A#4:.5 A#4:.5 D5:2 G4:.5 G4:.5 G4:.5 G4:.5 F4:.5 F4:.5 A#4:1 C5:.5 A#4:.5 C5:.5 D5:.5 A#4:2",
  chords:"Bb.F G.D Eb.Bb F Bb.F G.D Eb.Bb F.Bb"}),
 T({id:"hollyivy",group:"Christmas",name:"The Holly and the Ivy",by:"English traditional carol, tune collected by Cecil Sharp, printed 1911",bpm:96,beat:3,pick:1,chordBar:true,
  mel:"G4:1 G4:.5 G4:.5 G4:1 E5:1 D5:1 B4:1.5 G4:.5 G4:.5 G4:.5 G4:.5 G4:.5 E5:.5 E5:.5 D5:2 D5:.5 C5:.5 B4:.5 A4:.5 G4:1 B4:.5 B4:.5 E4:.5 E4:.5 D4:1 G4:.5 A4:.5 B4:.5 C5:.5 B4:1 A4:.5 A4:.5 G4:2 r:.5 G4:.5 "+
   "G4:.5 G4:.5 G4:1 E5:1 D5:1 B4:1 G4:.5 G4:.5 G4:.5 G4:.5 G4:1 E5:1 D5:2 D5:.5 C5:.5 B4:.5 A4:.5 G4:1 B4:1 E4:.5 E4:.5 D4:1 G4:.5 A4:.5 B4:.5 C5:.5 B4:1 A4:1 G4:2",
  chords:"C G C D G C.G G.D G C G C D G C.G G.D G"}),
 T({id:"housetop",group:"Christmas",name:"Up on the Housetop",by:"Benjamin R. Hanby, 1864",bpm:120,beat:4,pick:0,chordBar:true,
  mel:"G4:1 G4:.5 A4:.5 G4:1 E4:.5 D4:.5 C4:1 E4:1 G4:2 A4:1 A4:1 G4:1 E4:1 D4:1 G4:1 G4:2 G4:1 G4:.5 A4:.5 G4:1 E4:.5 D4:.5 C4:1 E4:1 G4:2 A4:1 A4:.5 A4:.5 G4:.5 G4:.5 E4:1 D4:1 G4:1 C4:2 "+
   "F4:1 F4:1 A4:2 G4:1 G4:.5 G4:.5 E4:2 D4:1 F4:1 F4:2 E4:1 G4:.5 G4:.5 C4:1 E4:1 G4:1 G4:.5 A4:.5 G4:1 E4:1 F4:1 G4:1 A4:2 G4:1 G4:.5 A4:.5 G4:1 E4:.5 E4:.5 D4:1 G4:1 C4:2",
  chords:"C C F.C G C C F.C G.C F C G C C F C G.C"}),
 T({id:"sugarplum",group:"Christmas",name:"Dance of the Sugar Plum Fairy",by:"Pyotr Ilyich Tchaikovsky, The Nutcracker, 1892",bpm:104,beat:4,pick:1,chordBar:true,
  mel:"C5:.5 A4:.5 C5:1 B4:1 G#4:1 A4:1 G4:.5 G4:.5 G4:1 F#4:.5 F#4:.5 F#4:1 F4:.5 F4:.5 F4:1 E4:.5 A4:.5 F4:.5 A4:.5 E4:1 r:1 r:1 C4:.5 A3:.5 C4:1 B3:1 F4:1 E4:1 "+
   "C5:.5 C5:.5 C5:1 B4:.5 B4:.5 B4:1 A4:.5 A4:.5 A4:1 G#4:.5 B4:.5 A4:.5 B4:.5 G#4:1 r:1 r:1 A4:.5 F#4:.5 A4:1 G#4:1 r:1 G4:.5 E4:.5 G4:1 F#4:1 r:1 F4:.5 D4:.5 F4:1 E4:1 r:1 E4:.25 G#4:.25 B4:.25 E5:.25 A4:2",
  chords:"A.E A.D E.A A A B.E B.E E.A A D D.E A"}),
 T({id:"maoztzur",group:"Hanukkah",name:"Ma'oz Tzur (Rock of Ages)",by:"Hanukkah hymn, sung after the candles are lit. Traditional Ashkenazi melody, about the 15th century. Played gently, at hymn pace",bpm:84,beat:4,pick:0,chordBar:true,
  mel:(function(){var A="D4:1 A3:1 D4:1 G4:1 F#4:1 E4:1 D4:2 A4:1 B4:1 E4:1 F#4:.5 G4:.5 F#4:1 E4:1 D4:2",C="F#4:1.5 G4:.5 A4:2 E4:1.5 F#4:.5 G4:2 F#4:1 E4:1 D4:1 G4:1";
   return A+" "+A+" A4:1 A4:1 B4:1 C#5:1 D5:2 A4:2 D5:1 C#5:1 B4:1 A4:1 A4:.5 G4:.5 F#4:.5 G4:.5 E4:2 "+C+" F#4:1 G4:1 A4:2 "+C+" F#4:1 E4:1 D4:2"})(),
  chords:"D.G A.D D.A A.D D.G A.D D.A A.D D.A D D.G A D A D.G A D A D.G A.D"}),
 T({id:"oychanukah",group:"Hanukkah",name:"Oy Chanukah",by:"Yiddish Hanukkah song, words Mordkhe Rivesman, printed 1912 (Kiselgof's song collection)",bpm:132,beat:4,pick:1,chordBar:true,
  mel:(function(){var A="F#4:1 F#4:1 F#4:1 F#4:1 B4:1 F#4:1 F#4:1 F#4:1 F#4:2 E4:1 D4:1 E4:2 D4:2 F#4:2 F#4:1 F#4:1 B4:2 F#4:1 F#4:1 F#4:2 E4:1 D4:1 E4:2 D4:2",
   B="D4:1 E4:1 F#4:1 E4:1 D4:2 D4:1 D4:1 E4:2 D4:1 C#4:1 D4:4 D4:1 E4:1 F#4:1 E4:1 D4:2 D4:1 D4:1 E4:2 D4:1 C#4:1 B3:3 B3:1",
   C="F#4:2 F#4:2 F#4:2 B3:2 F#4:2 F#4:2 F#4:2 B3:2 F#4:2 F#4:1 F#4:1 E4:2 G4:2 F#4:4 F#4:4",
   D="F#4:2 F#4:1 F#4:1 G4:2 F#4:1 E4:1 F#4:2 F#4:1 F#4:1 G4:2 F#4:1 E4:1 D4:2 D4:1 D4:1";
   return "B3:1 "+A+" "+B+" "+C+" "+D+" E4:2 D4:1 E4:1 F#4:4 F#4:4 "+D+" E4:2 D4:1 C#4:1 B3:4"})(),
  chords:"B B E.B F#.B B B E.B F#.B D D A D D B E.F# B B B B B B E B F# B E B E G A D F# B E B E G F# B"}),

/* ---------- more classics for orchestra + beats (added Dec 13, 2026; all published before 1931, written out by hand) ---------- */
 T({id:"mountainking",group:"Classics",name:"In the Hall of the Mountain King",by:"Edvard Grieg, Peer Gynt, 1875 (main theme, written out by hand)",bpm:112,beat:4,pick:0,chordBar:true,
  mel:"A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5:1 D#5:.5 B4:.5 D#5:1 D5:.5 A#4:.5 D5:1 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5:.5 A5:.5 G5:.5 E5:.5 C5:.5 E5:.5 G5:2 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5:1 D#5:.5 B4:.5 D#5:1 D5:.5 A#4:.5 D5:1 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5:.5 A5:.5 G5:.5 E5:.5 C5:.5 E5:.5 G5:2 E4:.5 F#4:.5 G#4:.5 A4:.5 B4:.5 G#4:.5 B4:1 C5:.5 G#4:.5 C5:1 B4:.5 G#4:.5 B4:1 E4:.5 F#4:.5 G#4:.5 A4:.5 B4:.5 G#4:.5 B4:.5 E5:.5 D5:.5 B4:.5 G#4:.5 B4:.5 D5:2 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5:1 D#5:.5 B4:.5 D#5:1 D5:.5 A#4:.5 D5:1 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5:.5 A5:.5 G5:.5 E5:.5 C5:.5 E5:.5 G5:2",chords:"A A A C A A A C E E E E A A A C"}),
 T({id:"nachtmusik",group:"Classics",name:"Eine kleine Nachtmusik",by:"Wolfgang Amadeus Mozart, Serenade No. 13, 1787 (opening, written out by hand)",bpm:120,beat:4,pick:0,chordBar:true,
  mel:"G4:1 r:.5 D4:.5 G4:1 r:.5 D4:.5 G4:.5 D4:.5 G4:.5 B4:.5 D5:2 C5:1 r:.5 A4:.5 C5:1 r:.5 A4:.5 C5:.5 A4:.5 F#4:.5 A4:.5 D4:2 G4:1 r:.5 D4:.5 G4:1 r:.5 D4:.5 G4:.5 D4:.5 G4:.5 B4:.5 D5:2 C5:1 r:.5 A4:.5 C5:1 r:.5 A4:.5 C5:.5 A4:.5 F#4:.5 A4:.5 D4:2",chords:"G G D D G G D D"}),
 T({id:"fifth",group:"Classics",name:"Fifth Symphony opening",by:"Ludwig van Beethoven, Symphony No. 5, 1808 (opening motif, written out by hand)",bpm:108,beat:4,pick:0,chordBar:true,
  mel:"r:.5 G4:.5 G4:.5 G4:.5 D#4:2 r:.5 F4:.5 F4:.5 F4:.5 D4:2 r:.5 G4:.5 G4:.5 G4:.5 D#4:.5 G#4:.5 G#4:.5 G#4:.5 G4:.5 D#5:.5 D#5:.5 D#5:.5 C5:2 r:.5 G4:.5 G4:.5 G4:.5 D4:.5 G#4:.5 G#4:.5 G#4:.5 G4:.5 F5:.5 F5:.5 F5:.5 D5:2 r:.5 G5:.5 G5:.5 F5:.5 D#5:2 r:.5 G4:.5 G4:.5 G4:.5 C4:2",chords:"C G C C G G C C"}),
/* ---------- originals (new tunes, inspired by a season; not traditional songs) ---------- */
 T({id:"reindeer",group:"Originals (inspired by)",name:"Reindeer Run (original)",by:"Original by Math Beats Studio, 2026: a reindeer romp. Not Rudolph the Red-Nosed Reindeer, which is under copyright",bpm:128,beat:4,pick:0,chordBar:true,
  mel:(function(){var A="E5:.5 G5:.5 E5:.5 C5:.5 D5:1 G4:1 A4:.5 C5:.5 E5:.5 D5:.5 C5:2 E5:.5 G5:.5 E5:.5 C5:.5 D5:1 G5:1 F5:.5 E5:.5 D5:.5 B4:.5 G4:2 A4:.5 B4:.5 C5:.5 E5:.5 A5:1 G5:1 F5:.5 E5:.5 D5:.5 F5:.5 E5:2 D5:.5 E5:.5 F5:.5 D5:.5 G5:1 G4:1 C5:3 r:1";
   return A+" G5:1 G5:.5 E5:.5 G5:1 G5:.5 E5:.5 A5:.5 G5:.5 F5:.5 E5:.5 D5:2 F5:1 F5:.5 D5:.5 F5:1 F5:.5 D5:.5 G5:.5 F5:.5 E5:.5 D5:.5 C5:2 E5:.5 E5:.5 E5:.5 G5:.5 C6:1 B5:1 A5:.5 G5:.5 F5:.5 A5:.5 G5:2 G4:.5 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 F5:.5 D5:.5 G5:2 r:2 "+A})(),
  chords:"C.G F.C C.G G A.C F.C G C C F.G D G.C C F G G C.G F.C C.G G A.C F.C G C"}),
 T({id:"sevenlights",group:"Originals (inspired by)",name:"Seven Lights (original)",by:"Original by Math Beats Studio, 2026, inspired by the spirit of Kwanzaa and its seven principles. Not a traditional Kwanzaa song",bpm:100,beat:4,pick:0,chordBar:true,
  mel:(function(){var A="F4:.5 A4:.5 C5:1 D5:.5 C5:.5 A4:1 C5:.5 A4:.5 G4:1 F4:2 G4:.5 A4:.5 C5:1 D5:.5 F5:.5 D5:1 C5:.5 D5:.5 C5:.5 A4:.5 G4:2 F5:1 D5:.5 C5:.5 D5:1 F5:1 C5:.5 A4:.5 C5:1 D5:2 C5:.5 D5:.5 C5:.5 A4:.5 G4:1 A4:1 F4:4";
   return A+" F4:.5 G4:.5 A4:.5 C5:.5 D5:.5 F5:.5 G5:1 F5:.5 D5:.5 C5:1 A4:2 F4:.5 G4:.5 A4:.5 C5:.5 D5:.5 F5:.5 A5:1 G5:.5 F5:.5 D5:1 C5:2 D5:1 F5:1 D5:.5 C5:.5 A4:1 C5:1 D5:1 C5:.5 A4:.5 G4:1 A4:.5 C5:.5 D5:.5 F5:.5 G5:1 A5:1 F5:4 "+A})(),
  chords:"F C.F A# C D A#.C C F F A#.F F A#.C D C A#.C F F C.F A# C D A#.C C F"}),
 T({id:"spinningtop",group:"Originals (inspired by)",name:"Spinning Top (original)",by:"Original by Math Beats Studio, 2026, inspired by the Hanukkah dreidel game. Not a traditional song or prayer melody",bpm:132,beat:3,pick:0,chordBar:true,
  mel:(function(){var A="D5:.5 A4:.5 F4:.5 A4:.5 D5:1 E5:.5 C#5:.5 A4:.5 C#5:.5 E5:1 F5:.5 E5:.5 D5:.5 C#5:.5 D5:.5 E5:.5 A4:3 D5:.5 A4:.5 F4:.5 A4:.5 D5:1 G5:.5 F5:.5 E5:.5 D5:.5 C#5:1 D5:.5 E5:.5 F5:.5 E5:.5 C#5:.5 A4:.5 D5:3";
   return A+" F5:1 F5:.5 G5:.5 A5:1 G5:.5 F5:.5 E5:1 C5:1 E5:1 E5:.5 F5:.5 G5:1 F5:.5 E5:.5 D5:1 A4:1 A#4:.5 D5:.5 F5:.5 D5:.5 A#4:1 A4:.5 C#5:.5 E5:.5 C#5:.5 A4:1 D5:.5 F5:.5 A5:.5 F5:.5 E5:.5 C#5:.5 D5:3 "+A})(),
  chords:"D A D.A A D G.A D.A D F C C D A# A D.A D D A D.A A D G.A D.A D"}),
 T({id:"midwinter",group:"Originals (inspired by)",name:"Midwinter Sun (original)",by:"Original by Math Beats Studio, 2026, inspired by Nordic midwinter folk dances (the polska). Not a traditional tune",bpm:112,beat:3,pick:0,chordBar:true,
  mel:(function(){var A="A4:1 C5:.5 B4:.5 A4:.5 E5:.5 D5:1 B4:.5 G4:.5 E4:1 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 F#5:.5 E5:2 E5:1 G5:1 F#5:.5 E5:.5 D5:.5 B4:.5 C5:1 A4:.5 B4:.5 G4:1 A4:.5 B4:.5 C5:.5 B4:.5 G4:.5 B4:.5 A4:3";
   return A+" E5:.5 A5:.5 A5:1 G5:.5 E5:.5 D5:.5 G5:.5 G5:1 E5:.5 D5:.5 C5:.5 E5:.5 D5:.5 B4:.5 G4:.5 B4:.5 A4:2 E4:1 A4:.5 B4:.5 C5:.5 E5:.5 D5:.5 C5:.5 B4:.5 D5:.5 G5:1 F#5:1 E5:.5 D5:.5 C5:.5 B4:.5 G4:.5 B4:.5 A4:3 "+A})(),
  chords:"A G A.D A G C.G G A A G C.G A A G.D C.G A A G A.D A G C.G G A"}),
 T({id:"lanterns",group:"Originals (inspired by)",name:"Lantern Parade (original)",by:"Original by Math Beats Studio, 2026, inspired by Lunar New Year lantern festivals. Not a traditional tune",bpm:116,beat:4,pick:0,chordBar:true,
  mel:(function(){var A="E5:.5 G5:.5 A5:1 G5:.5 E5:.5 D5:1 E5:.5 D5:.5 C5:1 A4:2 C5:.5 D5:.5 E5:1 G5:.5 A5:.5 G5:1 E5:.5 G5:.5 D5:1 D5:2 E5:.5 G5:.5 A5:1 C6:.5 A5:.5 G5:1 A5:.5 G5:.5 E5:1 D5:2 C5:.5 D5:.5 E5:.5 G5:.5 D5:.5 E5:.5 D5:.5 A4:.5 C5:4";
   return A+" A5:1 A5:.5 G5:.5 A5:1 C6:1 G5:.5 E5:.5 G5:1 D5:2 E5:1 E5:.5 D5:.5 E5:1 G5:1 D5:.5 C5:.5 D5:1 A4:2 C5:.5 C5:.5 D5:.5 E5:.5 G5:1 A5:1 G5:.5 A5:.5 G5:.5 E5:.5 D5:2 E5:.5 G5:.5 D5:.5 E5:.5 C5:.5 D5:.5 A4:.5 G4:.5 C5:4 "+A})(),
  chords:"C A C G F.C A.G C.G C F C.G C G F.C C.G F.G C C A C G F.C A.G C.G C"})
];
window.__mbMoreTunes={tunes:TUNES,
 groups:["Christmas","Hanukkah","New Year","Around the world","Classics","Originals (inspired by)"],
 /* the songs that were already on the card, sorted into the same groups */
 oldGroups:{canon:"Classics",silent:"Christmas",amazing:"Classics",ode:"Classics",joy:"Christmas",green:"Classics",elise:"Classics",jingle:"Christmas",deck:"Christmas"}};
})();
