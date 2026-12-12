/* Math Beats Studio: My music (added Dec 11, 2026)
   CeeDaBU's own song beats, made in this studio from public domain tunes (published before 1931).
   Each track plays from a small web copy in /my-music. "Make this beat" loads the same song and genre
   into the studio through song beats, so anyone can change the speed or the genre and make their own. */
(function(){
"use strict";
var DIR="my-music/";
var TRACKS=[
 {f:"01-canon-in-d-progressive-house.m4a",t:"Canon in D",g:"Progressive house",song:"canon",genre:"prog",speed:"auto",len:"3:54"},
 {f:"02-silent-night-deep-house-waltz.m4a",t:"Silent Night",g:"Deep house waltz",song:"silent",genre:"deep",speed:"auto",len:"1:59"},
 {f:"03-amazing-grace-worship-anthem.m4a",t:"Amazing Grace",g:"Worship anthem",song:"amazing",genre:"worship",speed:"auto",len:"2:18"},
 {f:"04-ode-to-joy-trance.m4a",t:"Ode to Joy",g:"Trance",song:"ode",genre:"trance",speed:"auto",len:"1:38"},
 {f:"05-joy-to-the-world-big-room.m4a",t:"Joy to the World",g:"Big room",song:"joy",genre:"bigroom",speed:"auto",len:"2:02"},
 {f:"06-greensleeves-melodic-techno.m4a",t:"Greensleeves",g:"Melodic techno",song:"green",genre:"melotech",speed:"auto",len:"2:23"},
 {f:"07-fur-elise-drum-and-bass.m4a",t:"Für Elise",g:"Drum and bass",song:"elise",genre:"dnb",speed:"auto",len:"1:15"},
 {f:"08-jingle-bells-uk-garage.m4a",t:"Jingle Bells",g:"UK garage",song:"jingle",genre:"garage",speed:"auto",len:"1:42"},
 {f:"09-deck-the-halls-future-bass.m4a",t:"Deck the Halls",g:"Future bass",song:"deck",genre:"future",speed:"auto",len:"1:35"},
 {f:"10-silent-night-chillout-slow.m4a",t:"Silent Night",g:"Chillout, slow",song:"silent",genre:"chill",speed:"slow",len:"4:48"}
];
function $(q){return document.querySelector(q)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var audio=null,cur=-1;
function stopStudio(){try{var MB=window.__mb;if(MB&&MB.stop)MB.stop()}catch(e){}}
function paint(){
 TRACKS.forEach(function(tr,i){var b=document.getElementById("mmPlay"+i);if(!b)return;
  var on=(i===cur&&audio&&!audio.paused);b.textContent=on?"❚❚":"▶";b.setAttribute("aria-label",(on?"Pause ":"Play ")+tr.t+", "+tr.g);
  var r=document.getElementById("mmRow"+i);if(r)r.classList.toggle("mmOn",i===cur)})}
function play(i){
 if(!audio){audio=new Audio();audio.preload="none";
  audio.addEventListener("ended",function(){var n=cur+1;if(n<TRACKS.length)play(n);else{cur=-1;paint()}});
  audio.addEventListener("pause",paint);audio.addEventListener("play",paint);
  audio.addEventListener("timeupdate",function(){var p=document.getElementById("mmBar"+cur);if(p&&audio.duration)p.style.width=(100*audio.currentTime/audio.duration).toFixed(1)+"%"});
  audio.addEventListener("error",function(){var el=$("#mmMsg");if(el)el.textContent="That track didn't load. Check the connection and tap play again."})}
 if(i===cur&&!audio.paused){audio.pause();return}
 if(i!==cur){var old=document.getElementById("mmBar"+cur);if(old)old.style.width="0";cur=i;audio.src=DIR+TRACKS[i].f}
 stopStudio();
 var p=audio.play();if(p&&p.catch)p.catch(function(){});
 var el=$("#mmMsg");if(el)el.textContent="";paint()}
function make(i){
 var tr=TRACKS[i],SB=window.__mbSongBeats;if(audio)audio.pause();
 if(!SB||!SB.load){var el=$("#mmMsg");if(el)el.textContent="Song beats isn't ready on this page yet. Reload and try again.";return}
 try{var ss=$("#sbSong"),sg=$("#sbGenre"),sp=$("#sbSpeed");if(ss)ss.value=tr.song;if(sg)sg.value=tr.genre;if(sp)sp.value=tr.speed}catch(e){}
 SB.load(tr.song,tr.genre,tr.speed,false,"piano");
 var c=$("#sbCard");if(c&&c.scrollIntoView)try{c.scrollIntoView({behavior:"smooth",block:"start"})}catch(e){c.scrollIntoView()}}
function card(){
 var d=document.createElement("section");d.id="mmCard";d.className="mmCard";d.setAttribute("aria-label","CeeDaBU's Christmas Album Vol. 1");
 var rows=TRACKS.map(function(tr,i){return'<li class="mmRow" id="mmRow'+i+'">'+
  '<button type="button" class="mmPlay" id="mmPlay'+i+'" data-i="'+i+'" aria-label="Play '+esc(tr.t)+', '+esc(tr.g)+'">▶</button>'+
  '<span class="mmTxt"><b>'+esc(tr.t)+'</b><span class="mmSub">'+esc(tr.g)+' · '+tr.len+'</span><span class="mmTrack"><span class="mmBar" id="mmBar'+i+'"></span></span></span>'+
  '<button type="button" class="mmMake" data-i="'+i+'">Make this beat</button></li>'}).join("");
 d.innerHTML='<details id="mmDet" open><summary><b class="mmBrand">CeeDaBU&#39;s Christmas Album Vol. 1</b> <span class="mmBy">10 song beats made in this studio</span></summary>'+
  '<ol class="mmList">'+rows+'</ol>'+
  '<p class="mmNote">Tap play to listen; the next track plays after it. <b>Make this beat</b> loads the same song and genre into the studio so you can change it and make your own. Every tune here is public domain, published before 1931, and arranged from scratch in Math Beats Studio.</p>'+
  '<p class="mmNote" id="mmMsg" role="status"></p></details>';
 var anchor=$("#sbCard")||$("#smTop")||$("#demoCard");if(!anchor)return;
 anchor.parentNode.insertBefore(d,anchor.nextSibling);
 d.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button");if(!b)return;var i=+b.getAttribute("data-i");
  if(b.classList.contains("mmPlay"))play(i);else if(b.classList.contains("mmMake"))make(i)});
 /* pressing the studio's own Play stops the track */
 var sp=$("#play");if(sp)sp.addEventListener("click",function(){if(audio&&!audio.paused)audio.pause()},true)}
var css=document.createElement("style");
css.textContent='.mmCard{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;margin:0 0 8px}'+
 '.mmCard summary{cursor:pointer;list-style-position:inside;min-height:32px}'+
 '.mmBrand{font:700 17px Cambria,Georgia,serif;color:var(--gold,#9a6b00);margin-right:4px}'+
 '.mmBy{font-size:13px;color:var(--mute)}'+
 '.mmList{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px}'+
 '.mmRow{display:flex;align-items:center;gap:8px;padding:6px;border:1px solid var(--line);border-radius:10px}'+
 '.mmRow.mmOn{border-color:var(--gold,#9a6b00)}'+
 '.mmPlay{min-width:44px;min-height:44px;border-radius:50%;font-size:16px;flex:none}'+
 '.mmTxt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;font-size:14px;color:var(--ink)}'+
 '.mmSub{font-size:12px;color:var(--mute)}'+
 '.mmTrack{display:block;height:3px;background:var(--line);border-radius:2px;overflow:hidden}'+
 '.mmBar{display:block;height:100%;width:0;background:var(--gold,#9a6b00)}'+
 '.mmMake{min-height:44px;font-size:13px;flex:none}'+
 '.mmNote{font-size:13px;color:var(--mute);margin:8px 0 0;line-height:1.35}'+
 '@media (max-width:420px){.mmMake{font-size:12px;padding:4px 8px}}';
document.head.appendChild(css);
card();
window.__mbMyMusic={tracks:TRACKS,play:play,make:make,album:"CeeDaBU's Christmas Album Vol. 1",artist:"CeeDaBU",audio:function(){return audio},cur:function(){return cur}};
})();
