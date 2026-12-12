/* Math Beats Studio: album-clips.js (added Dec 12, 2026)
   Moving cover art for CeeDaBU's album (store title "Canon to Silent Night"), made from Wayne's OpenArt clips.
   Any element with data-clip="album-cover" (or album-disc, album-back) gets a looping clip with no sound.
   Light on phones: nothing downloads until the clip is near the screen, clips pause when off screen,
   and people who ask for less motion or save data see a still picture only.
   On the studio page it also adds the album header to the My music card: the cover lights up, and
   while a track plays it turns into the disc. */
(function(){
"use strict";
var DIR="album-art/";
var still=false;
try{still=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
try{if(navigator.connection&&navigator.connection.saveData)still=true}catch(e){}
var io=null,all=[];
function look(v){if(!v.__src)return;
 if(!v.__near||document.hidden||v.__off){try{v.pause()}catch(e){}return}
 if(!v.getAttribute("src")){v.src=v.__src}
 var p;try{p=v.play()}catch(e){}if(p&&p.catch)p.catch(function(){/* phone blocked autoplay: the still picture stays */})}
function watch(v){all.push(v);
 if(!("IntersectionObserver" in window)){v.__near=true;look(v);return}
 if(!io)io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.__near=e.isIntersecting;look(e.target)})},{rootMargin:"200px 0px"});
 io.observe(v)}
document.addEventListener("visibilitychange",function(){all.forEach(look)});
/* one clip: a still picture underneath, the video fades in on top once it really plays */
function mount(box,name,label){
 if(!box||box.__clip)return null;box.__clip=true;
 box.classList.add("acBox");box.setAttribute("role","img");box.setAttribute("aria-label",label||"Moving cover art for CeeDaBU's album");
 var img=document.createElement("img");img.className="acStill";img.alt="";img.decoding="async";img.loading="lazy";img.src=DIR+name+".jpg";box.appendChild(img);
 if(still)return null;
 var v=document.createElement("video");v.className="acVid";v.muted=true;v.defaultMuted=true;v.loop=true;v.preload="none";
 ["muted","playsinline","webkit-playsinline","disablepictureinpicture","disableremoteplayback","aria-hidden"].forEach(function(a){v.setAttribute(a,a==="aria-hidden"?"true":"")});
 v.tabIndex=-1;v.__src=DIR+name+".mp4";
 v.addEventListener("playing",function(){box.classList.add("acOn")});
 box.appendChild(v);watch(v);return v}
var css=document.createElement("style");
css.textContent='.acBox{position:relative;display:block;overflow:hidden;background:#02050e}'+
 '.acBox .acStill,.acBox .acVid{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;border:0}'+
 '.acBox .acVid{opacity:0;transition:opacity .4s}.acBox.acOn .acVid{opacity:1}'+
 '.acBox .acVid::-webkit-media-controls{display:none!important}'+
 '.acBox .acVid::-webkit-media-controls-start-playback-button{display:none!important}'+
 '.acHero{display:grid;grid-template-columns:180px 1fr;gap:12px;align-items:center;margin:10px 0 4px}'+
 '.acArt{position:relative;width:180px;height:180px;border-radius:12px;overflow:hidden;box-shadow:0 4px 14px rgba(0,0,0,.25)}'+
 '.acArt .acBox{position:absolute;inset:0;transition:opacity .5s}'+
 '.acArt .acDisc{opacity:0}.acArt.acSpin .acDisc{opacity:1}.acArt.acSpin .acCover{opacity:0}'+
 '.acTx b{display:block;font:700 19px/1.2 Cambria,Georgia,serif;color:var(--ink)}'+
 '.acTx .acBy{display:block;font-size:14px;color:var(--lkListen,var(--gold,#9a6b00));font-weight:700;margin-top:2px}'+
 '.acTx p{margin:6px 0 8px;font-size:13px;color:var(--mute);line-height:1.35}'+
 '.acBackBtn{min-height:40px;font-size:13px}'+
 '.acBackWrap{margin:8px 0 4px;border-radius:12px;overflow:hidden;max-width:720px}'+
 '.acBackWrap .acBox{aspect-ratio:720/542;width:100%}'+
 '@media (max-width:520px){.acHero{grid-template-columns:120px 1fr;gap:10px}.acArt{width:120px;height:120px}.acTx b{font-size:17px}}';
document.head.appendChild(css);
/* any page: data-clip boxes */
document.querySelectorAll("[data-clip]").forEach(function(b){mount(b,b.getAttribute("data-clip"),b.getAttribute("data-clip-label"))});
/* studio page: album header in the My music card */
var det=document.getElementById("mmDet");
if(det&&!document.getElementById("acHero")){
 var hero=document.createElement("div");hero.className="acHero";hero.id="acHero";
 hero.innerHTML='<div class="acArt" id="acArt"><span class="acCover"></span><span class="acDisc"></span></div>'+
  '<div class="acTx"><b>Canon to Silent Night</b><span class="acBy">CeeDaBU</span>'+
  '<p>Press play on any track below and the cover turns into the disc.</p>'+
  '<button type="button" class="acBackBtn" id="acBackBtn" aria-expanded="false" aria-controls="acBackWrap">See the back of the CD</button></div>';
 var sum=det.querySelector("summary");det.insertBefore(hero,sum?sum.nextSibling:det.firstChild);
 var back=document.createElement("div");back.className="acBackWrap";back.id="acBackWrap";back.hidden=true;hero.parentNode.insertBefore(back,hero.nextSibling);
 var art=document.getElementById("acArt");
 var coverV=mount(art.querySelector(".acCover"),"album-cover","Moving cover art: Canon to Silent Night by CeeDaBU");
 var discBox=art.querySelector(".acDisc"),discOn=false;
 var discV=null;
 function spin(on){if(on===discOn)return;discOn=on;
  if(on&&!discBox.__clip)discV=mount(discBox,"album-disc","The album disc");
  if(discV){discV.__off=!on;look(discV)}
  if(coverV){coverV.__off=on;look(coverV)}
  art.classList.toggle("acSpin",on)}
 /* follow the My music player: it makes its audio on the first play */
 var hooked=null;
 function hook(){var MM=window.__mbMyMusic,a=MM&&MM.audio&&MM.audio();if(!a||a===hooked)return!!a;hooked=a;
  var f=function(){spin(!a.paused&&!a.ended)};["play","playing","pause","ended","emptied"].forEach(function(t){a.addEventListener(t,f)});f();return true}
 if(!hook()){var n=0,t=setInterval(function(){if(hook()||++n>600)clearInterval(t)},1000)}
 document.getElementById("mmCard").addEventListener("click",function(){setTimeout(hook,0)},true);
 var bb=document.getElementById("acBackBtn");
 bb.addEventListener("click",function(){var open=back.hidden;back.hidden=!open;bb.setAttribute("aria-expanded",open?"true":"false");bb.textContent=open?"Hide the back of the CD":"See the back of the CD";
  if(open&&!back.firstChild){var b=document.createElement("span");back.appendChild(b);mount(b,"album-back","The back of the CD: Canon to Silent Night track list, ten public domain tunes arranged by CeeDaBU")}})
}
window.__mbAlbumClips={mount:mount,still:still};
})();
