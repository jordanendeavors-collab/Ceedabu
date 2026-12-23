/* Math Beats Studio: Seven Rulers, the 33 AD sky, as a tune you can change (added Dec 22, 2026)
   The seven notes are the seven planets of February 14, 33 AD at their real places: the sign sets the pitch, the degree sets the step.
   One bar pair is one day, and each day has its own chord. Opens from sky-33.html with studio.html#open=sky-33.
   Loads after catalog-tunes.js and before song-beats.js. Nothing here is a recording. */
(function(){
"use strict";
var M=window.__mbMoreTunes;if(!M||!M.tunes)return;
var day="r:1 G4:.25 A#4:1 C5:.25 D5:.25 A4:1.25 r:.5 E5:1.5 r:.5 F5:1.5",ch=["C","F","A#","D","C","A","G"],low={C:"C3",F:"F2","A#":"A#2",D:"D3",A:"A2",G:"G2"};
var o={id:"sky33",group:"From the sky (originals)",name:"Seven Rulers (33 AD sky)",by:"CeeDaBU, from the planets of February 14, 33 AD",bpm:126,beat:4,pick:0,chordBar:true,
 mel:ch.map(function(){return day}).join(" "),chords:ch.map(function(c){return c+" "+c}).join(" ")};
o.parts=[{v:"v1",at:0,n:o.mel},{v:"bass",at:0,n:o.chords.split(" ").map(function(c){return low[c]+":4"}).join(" ")}];
M.tunes.push(o);if(M.groups&&M.groups.indexOf(o.group)<0)M.groups.push(o.group);
document.addEventListener("DOMContentLoaded",function(){var C=window.__mbCatalog;if(C&&C.map)C.map["sky-33"]=["s","sky33","prog",126]});
})();
