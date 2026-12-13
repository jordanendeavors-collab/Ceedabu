/* Math Beats Studio: page-look.js (added Dec 12, 2026)
   Carries the studio page look (pictures, color-coded sections, a picture jump row) to the
   other pages: Brain Music Maker, Crest and Trough, Math Beats Kids and Word Passport.
   Needs art.js first. Load with <script src="page-look.js" data-page="brain"></script>.
   Only adds classes and small elements; never moves or removes a page's own parts. */
(function(){
"use strict";
var me=document.currentScript,page=(me&&me.getAttribute("data-page"))||"";
/* each section: [element selector, link target id, color, icon, picture, short label] */
var CFG={
 brain:{auto:true,after:"#lede",tiles:true,sec:[
  ["#plate","plate","stage","stage","brain","Play and watch","tileOnly"],
  ["#workout","workout","labs","tracks","beats","Your workout"],
  ["#meaning","meaning","learn","learn","dna","What it means"],
  ["#glossary","glossary","listen","tune","words","Sound words"],
  ["#sites","sites","tracks","more","crest","Our sites"],
  ["#sources","sources","desk","desk","post","The science"]]},
 waves:{after:".spine",tiles:true,sec:[
  ["#h-live","h-live","stage","stage","crest","See it"],
  ["#h-ex","h-ex","stage","listen","post","Four places"],
  ["#h-big","h-big","stage","tune","wave","Size and speed"],
  ["#h-oct","h-oct","stage","tune","string","The octave"],
  ["#h-app","h-app","make","make","play","Match the wave"],
  ["#h-rec","h-rec","learn","learn","grid","Tap the spot"],
  ["#h-reg","h-reg","learn","learn","stars","What do you see"],
  ["#h-ret","h-ret","listen","tracks","bell","Come back"],
  ["#h-emu","h-emu","desk","scenes","strands","New places"],
  ["#h-deep","h-deep","labs","labs","dna","Go deeper"],
  ["#h-faq","h-faq","tracks","more","words","Questions"]]},
 kids:{after:null,tiles:false,sec:[
  ["#hLoops","hLoops","make","play"],
  ["#hBeat","hBeat","stage","scenes"],
  ["#hSaves","hSaves","desk","save"],
  ["#hMath","hMath","learn","learn"],
  ["#hGame","hGame","tracks","more"]]},
 words:{auto:true,banner:".top",sec:[]}
};
var c=CFG[page];
if(!c||!window.MBArt||document.documentElement.classList.contains("plDone"))return;
var A=window.MBArt,H={make:0,listen:42,learn:178,stage:218,desk:262,tracks:320,labs:120};
var root=document.documentElement;
root.classList.add("plDone","pl-"+page);
if(c.auto)root.classList.add("plAuto");
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function q(s){try{return document.querySelector(s)}catch(e){return null}}

/* color each section and give its heading an icon chip */
var tiles=[];
c.sec.forEach(function(s,i){
 var t=q(s[0]);if(!t)return;
 if(s[6]==="tileOnly"){if(s[4])tiles.push(s);return}
 var h=t.tagName==="H2"?t:t.querySelector("h2,h3");
 var box=t.tagName==="H2"?(t.closest("section")||t.parentNode):t;
 box.classList.add("plSec","pl-"+s[2]);
 if(h&&!h.querySelector(".plChip")){h.classList.add("plH");h.insertBefore(el("span","plChip",A.icon(s[3])),h.firstChild)}
 if(s[4])tiles.push(s);
});

/* picture jump row: one picture per section, tap to go there */
if(c.tiles&&tiles.length){
 var nav=el("nav","plTiles");nav.setAttribute("aria-label","Jump to a part of this page");
 tiles.forEach(function(s,i){
  var a=el("a","plTile pl-"+s[2]);a.href="#"+s[1];
  a.innerHTML='<span class="plPic">'+A.svg(s[4],{seed:i+3,hue:H[s[2]]})+'</span><span class="plLab">'+s[5]+"</span>";
  a.addEventListener("click",function(e){var t=document.getElementById(s[1]);if(!t)return;e.preventDefault();
   var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
   try{t.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"})}catch(x){t.scrollIntoView()}
   try{history.replaceState(null,"","#"+s[1])}catch(x){}});
  nav.appendChild(a)});
 var after=c.after&&q(c.after);
 if(after&&after.parentNode)after.parentNode.insertBefore(nav,after.nextSibling);
}

/* Brain Music Maker: each brain area card gets a top edge in its own map color */
if(page==="brain"){[].forEach.call(document.querySelectorAll("#legend .rcard"),function(r){var sw=r.querySelector(".sw");if(sw&&sw.style.background)r.style.setProperty("--rc",sw.style.background)})}

/* Word Passport: one picture strip under the top bar, no change to its own parts */
if(c.banner){var top=q(c.banner);
 if(top&&top.parentNode){var b=el("div","plStrip");b.setAttribute("aria-hidden","true");
  ["words","song","stars","post"].forEach(function(k,i){b.appendChild(el("span","plPic",A.svg(k,{seed:i+1,hue:[0,42,178,262][i]})))});
  top.parentNode.insertBefore(b,top.nextSibling)}}
})();
