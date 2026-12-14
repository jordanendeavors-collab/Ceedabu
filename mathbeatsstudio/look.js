/* Math Beats Studio: look.js (added Dec 12, 2026)
   Adds pictures, color-coded section bands and a jump bar to the studio page so it is easy to
   scan on a phone. Only changes how things look: every button, id and tour step stays the same.
   Needs art.js. Safe to run more than once. */
(function(){
"use strict";
var A=window.MBArt;if(!A)return;
function $(q){return document.querySelector(q)}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
if(document.body.classList.contains("lkDone"))return;document.body.classList.add("lkDone");

/* section bands, in page order */
var SEC=[
 {id:"beats",at:"#nowCard",alt:"#sbCard",icon:"make",c:"--lkMake",n:"Make a beat",p:"Start from one thing, add on top, then save.",j:"Make"},
 {id:"mine",at:"#mbCard",icon:"save",c:"--lkDesk",n:"My beats",p:"Save, name and reopen the beats you make.",j:"My beats"},
 {id:"music",at:"#mmCard",icon:"listen",c:"--lkListen",n:"Listen",p:"Songs made in this studio. Tap a cover to play.",j:"Listen"},
 {id:"learn",at:"#demoCard",icon:"learn",c:"--lkLearn",n:"Watch and learn",p:"A short demo, a finished song, and Christmas songs in the stars.",j:"Learn"},
 {id:"show",at:"#stagebox",icon:"stage",c:"--lkStage",n:"The stage",p:"Lights and a brain map that move with the music.",j:"Stage"},
 {id:"mix",at:"#play",bar:true,icon:"desk",c:"--lkDesk",n:"Mix desk",p:"Play, record, save, tune and switch scenes.",j:"Mix desk"},
 {id:"labs",at:"#conBox",icon:"labs",c:"--lkLabs",n:"Labs",p:"Turn stars, your words and DNA into notes.",j:"Labs"},
 {id:"instruments",at:".prog",icon:"tracks",c:"--lkTracks",n:"Tracks",p:"Each row is one instrument. Tap a box to add a note.",j:"Tracks"}
];
var jump=el("nav","lkJump");jump.setAttribute("aria-label","Jump to a part of the studio");
var first=true;
SEC.forEach(function(s){
 var t=$(s.at)||(s.alt&&$(s.alt));if(!t)return;if(s.bar)t=t.closest(".bar")||t;
 var b=el("section","lkSec"+(first?" first":""),'<span class="lkChip">'+A.icon(s.icon)+'</span><span class="lkTx"><h2>'+esc(s.n)+"</h2><p>"+esc(s.p)+"</p></span>");
 first=false;b.id=s.id;b.style.setProperty("--c","var("+s.c+")");
 t.parentNode.insertBefore(b,t);
 var a=el("a",null,A.icon(s.icon)+"<span>"+esc(s.j)+"</span>");a.href="#"+s.id;a.style.setProperty("--c","var("+s.c+")");
 jump.appendChild(a)});
var sub=$("p.sub");if(sub&&jump.children.length)sub.parentNode.insertBefore(jump,sub.nextSibling);
jump.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(!a)return;var t=document.getElementById(a.getAttribute("href").slice(1));if(!t)return;
 e.preventDefault();try{t.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})}catch(x){t.scrollIntoView()}
 try{history.replaceState(null,"","#"+t.id)}catch(x){}});
/* links from the home page: #beats and #music open those sections */
function hashGo(){var h=(location.hash||"").slice(1);if(h!=="beats"&&h!=="music")return;var t=document.getElementById(h);if(t)setTimeout(function(){t.scrollIntoView({block:"start"})},250)}
hashGo();window.addEventListener("hashchange",hashGo);

/* Song beats: a picture of piano keys turning into a wave */
var sb=$("#sbCard");
if(sb&&!sb.querySelector(".lkBan")){var ban=el("div","lkBan",A.svg("beats"));sb.insertBefore(ban,sb.firstChild);sb.classList.add("lkHas")}

/* Album: every track gets its own cover, drawn from a Lissajous curve */
var HUES=[38,210,350,280,48,150,190,0,130,230,20,320];
function covers(){document.querySelectorAll("#mmCard .mmRow").forEach(function(r,i){if(r.querySelector(".lkCov"))return;
 var c=el("span","lkCov",A.svg("cover",{seed:i,hue:HUES[i%HUES.length]})+'<span class="lkNum" aria-hidden="true">'+(i+1)+"</span>");
 r.insertBefore(c,r.firstChild);var p=r.querySelector(".mmPlay");if(p)c.appendChild(p)})}
covers();
var mm=$("#mmCard .mmList");if(mm&&window.MutationObserver)new MutationObserver(covers).observe(mm,{childList:true});

/* the three intro cards: one picture each */
[["#demoCard","play"],["#songCard","song"],["#xmCard","bell"]].forEach(function(p){var c=$(p[0]);if(!c||c.querySelector(".lkPic"))return;
 c.insertBefore(el("div","lkPic",A.svg(p[1])),c.firstChild);c.classList.add("lkHas")});

/* control bars: a colored tag with an icon */
[["#play","play","Play and record","--lkDesk"],["#xpBar","save","Save as audio","--lkListen"],["#rootHz","tune","Tuning","--lkStage"],["#scenes","scenes","Scenes","--lkLearn"],["#addBtn","add","Add a track","--lkTracks"]].forEach(function(p){
 var t=$(p[0]);if(!t)return;var bar=t.classList.contains("bar")?t:t.closest(".bar");if(!bar||bar.querySelector(".lkTag"))return;
 var tag=el("span","lkTag",A.icon(p[1])+"<span>"+esc(p[2])+"</span>");tag.style.setProperty("--c","var("+p[3]+")");
 bar.style.setProperty("--c","var("+p[3]+")");bar.classList.add("lkBar");bar.insertBefore(tag,bar.firstChild)});
["#conBox","#lyrBox","#dnaBox"].forEach(function(q){var d=$(q);if(d)d.classList.add("lkLab")});

/* "How it fits together": the long paragraph becomes four picture tiles */
var notes=document.querySelectorAll("div.note"),note=null;
for(var i=0;i<notes.length;i++){var fb=notes[i].querySelector("b");if(fb&&/How it fits together/.test(fb.textContent)){note=notes[i];break}}
if(note&&!note.classList.contains("lkDoneNote")){
 var ART={"Frequency":"wave","Clips and scenes":"grid","Equation link":"family","Lights":"strands"};
 var parts=note.innerHTML.split(/<br\s*\/?>/i),tiles=[],foot=[];
 parts.forEach(function(h){var m=h.match(/^\s*<b>([^<:]+):<\/b>\s*([\s\S]*)$/);if(m)tiles.push([m[1].trim(),m[2]]);else if(!/How it fits together/.test(h)&&h.trim())foot.push(h.trim())});
 if(tiles.length>=3){
  var box=el("div","lkHow","<h3>How it fits together</h3>"),g=el("div","lkHowGrid");
  tiles.forEach(function(t){g.appendChild(el("div","lkHowTile",'<div class="lkPic">'+A.svg(ART[t[0]]||"wave")+'</div><div class="lkB"><b>'+esc(t[0])+"</b>"+t[1]+"</div>"))});
  box.appendChild(g);if(foot.length)box.appendChild(el("p","lkHowFoot",foot.join(" ")));
  note.classList.add("lkDoneNote");note.innerHTML="";note.style.background="none";note.style.border="0";note.style.padding="0";note.appendChild(box)}}
})();
