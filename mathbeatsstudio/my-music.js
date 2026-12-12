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
function secs(s){var p=String(s).split(":");return p.length===2?(+p[0])*60+(+p[1]):0}
function fmt(t){t=Math.max(0,Math.floor(t||0));var s=t%60;return Math.floor(t/60)+":"+(s<10?"0":"")+s}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var audio=null,cur=-1,pend=null,drag=-1;
function dur(i){return(i===cur&&audio&&isFinite(audio.duration)&&audio.duration>0)?audio.duration:secs(TRACKS[i].len)}
function showPos(i,t){var r=document.getElementById("mmSeek"+i),l=document.getElementById("mmTime"+i),d=dur(i);if(!r)return;
 r.max=Math.max(1,Math.round(d));if(drag!==i)r.value=Math.round(t);r.style.setProperty("--p",(d?100*Math.min(1,t/d):0).toFixed(1)+"%");if(l)l.textContent=fmt(t)+" / "+fmt(d)}
/* jump to a spot: in the playing track, or start another track at that spot */
function seek(i,t){t=Math.max(0,Math.min(dur(i)-.5,t));
 if(!audio||i!==cur){pend=t;play(i);showPos(i,t);return}
 if(audio.readyState>=1){try{audio.currentTime=t}catch(e){pend=t}}else pend=t;
 showPos(i,t)}
function skip(d){if(cur<0||!audio)return;seek(cur,(pend!=null?pend:audio.currentTime)+d)}
function stopStudio(){try{var MB=window.__mb;if(MB&&MB.stop)MB.stop()}catch(e){}}
function paint(){
 TRACKS.forEach(function(tr,i){var b=document.getElementById("mmPlay"+i);if(!b)return;
  var on=(i===cur&&audio&&!audio.paused);b.textContent=on?"❚❚":"▶";b.setAttribute("aria-label",(on?"Pause ":"Play ")+tr.t+", "+tr.g);
  var r=document.getElementById("mmRow"+i);if(r)r.classList.toggle("mmOn",i===cur)})}
function play(i){
 if(!audio){audio=new Audio();audio.preload="none";
  audio.addEventListener("ended",function(){var n=cur+1;if(n<TRACKS.length)play(n);else{cur=-1;paint()}});
  audio.addEventListener("pause",paint);audio.addEventListener("play",paint);
  audio.addEventListener("loadedmetadata",function(){if(pend!=null){try{audio.currentTime=pend}catch(e){}pend=null}showPos(cur,audio.currentTime)});
  audio.addEventListener("timeupdate",function(){if(pend==null)showPos(cur,audio.currentTime)});
  audio.addEventListener("error",function(){var el=$("#mmMsg");if(el)el.textContent="That track didn't load. Check the connection and tap play again."})}
 if(i===cur&&!audio.paused){audio.pause();return}
 if(i!==cur){var o=cur;cur=i;if(o>=0)showPos(o,0);audio.src=DIR+TRACKS[i].f}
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
  '<span class="mmTxt"><b>'+esc(tr.t)+'</b><span class="mmSub">'+esc(tr.g)+' · '+tr.len+'</span><span class="mmSeekRow"><button type="button" class="mmSkip" data-k="-10" data-i="'+i+'" aria-label="Back 10 seconds">&#8634; 10</button>'+
  '<input type="range" class="mmSeek" id="mmSeek'+i+'" data-i="'+i+'" min="0" max="'+secs(tr.len)+'" step="1" value="0" aria-label="Spot in '+esc(tr.t)+'">'+
  '<button type="button" class="mmSkip" data-k="10" data-i="'+i+'" aria-label="Forward 10 seconds">10 &#8635;</button>'+
  '<span class="mmTime" id="mmTime'+i+'">0:00 / '+tr.len+'</span></span></span>'+
  '<button type="button" class="mmMake" data-i="'+i+'">Make this beat</button></li>'}).join("");
 d.innerHTML='<details id="mmDet" open><summary><b class="mmBrand">CeeDaBU&#39;s Christmas Album Vol. 1</b> <span class="mmBy">10 song beats made in this studio</span></summary>'+
  '<ol class="mmList">'+rows+'</ol>'+
  '<p class="mmNote">Tap play to listen; the next track plays after it. <b>Make this beat</b> loads the same song and genre into the studio so you can change it and make your own. Every tune here is public domain, published before 1931, and arranged from scratch in Math Beats Studio.</p>'+
  '<p class="mmNote" id="mmMsg" role="status"></p></details>';
 var anchor=$("#sbCard")||$("#smTop")||$("#demoCard");if(!anchor)return;
 anchor.parentNode.insertBefore(d,anchor.nextSibling);
 d.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button");if(!b)return;var i=+b.getAttribute("data-i");
  if(b.classList.contains("mmPlay"))play(i);else if(b.classList.contains("mmMake"))make(i);else if(b.classList.contains("mmSkip"))skip(+b.getAttribute("data-k"))});
 d.addEventListener("input",function(e){var r=e.target;if(!r.classList||!r.classList.contains("mmSeek"))return;var i=+r.getAttribute("data-i");drag=i;var l=document.getElementById("mmTime"+i);if(l)l.textContent=fmt(+r.value)+" / "+fmt(dur(i));r.style.setProperty("--p",(100*(+r.value)/Math.max(1,+r.max)).toFixed(1)+"%")});
 d.addEventListener("change",function(e){var r=e.target;if(!r.classList||!r.classList.contains("mmSeek"))return;drag=-1;seek(+r.getAttribute("data-i"),+r.value)});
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
 '.mmSeekRow{display:flex;align-items:center;gap:6px;margin-top:2px}'+
 '.mmSeek{flex:1;min-width:60px;height:28px;margin:0;accent-color:var(--gold,#9a6b00);cursor:pointer}'+
 '.mmSkip{min-width:44px;min-height:36px;padding:2px 6px;font-size:12px;flex:none}'+
 '.mmRow:not(.mmOn) .mmSkip{display:none}'+
 '.mmTime{font-size:11px;color:var(--mute);flex:none;font-variant-numeric:tabular-nums}'+
 '.mmMake{min-height:44px;font-size:13px;flex:none}'+
 '.mmNote{font-size:13px;color:var(--mute);margin:8px 0 0;line-height:1.35}'+
 '@media (max-width:420px){.mmMake{font-size:12px;padding:4px 8px}}';
document.head.appendChild(css);
card();
window.__mbMyMusic={tracks:TRACKS,play:play,make:make,seek:seek,skip:skip,album:"CeeDaBU's Christmas Album Vol. 1",artist:"CeeDaBU",audio:function(){return audio},cur:function(){return cur}};
})();
