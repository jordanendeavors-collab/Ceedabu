/* Math Beats Studio: the Reverb card (added Dec 22, 2026)
   One place to pick the room, set how much of it the whole song gets, and set each track by itself.
   The rooms are made in reverb.js and wired into every track in studio.html, live and in saved audio.
   Runs on top of studio.html through window.__mb.ext. Offline, no outside files. */
(function(){
"use strict";
var MB=window.__mb,X=MB&&MB.ext,RV=X&&X.rv,E=window.MBReverb;if(!RV||!E)return;
var S=MB.S;
function $(q){return document.querySelector(q)}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function save(){try{MB.save()}catch(e){}}
function say(t){var m=$("#rvMsg");if(m)m.textContent=t}
function pc(v){return Math.round(v*100)}

var d=document.createElement("section");d.id="rvCard";d.className="rvCard";d.setAttribute("aria-label","Reverb");
d.innerHTML='<div class="rvHead"><b class="rvBrand">Reverb</b> <span class="rvDim">the sound of the room around your beat</span></div>'+
 '<div class="rvRooms" role="group" aria-label="Pick a room">'+E.order.map(function(k){return'<button type="button" data-room="'+k+'" aria-pressed="false">'+esc(E.rooms[k].n)+'</button>'}).join("")+'</div>'+
 '<div class="rvDim" id="rvDesc"></div>'+
 '<label class="rvLine"><span>Whole song</span><input type="range" id="rvLvl" min="0" max="100"><b id="rvLvlV"></b></label>'+
 '<div class="rvBtns"><button type="button" class="pri" id="rvAll">Add reverb to everything</button><button type="button" id="rvDry">All dry</button><button type="button" id="rvHear">Hear the room</button></div>'+
 '<details id="rvTracks"><summary>Reverb for each track</summary><div id="rvList"></div>'+
 '<label class="rvLine"><span>Risers and drops</span><input type="range" id="rvFx" min="0" max="100"><b id="rvFxV"></b></label></details>'+
 '<div class="rvMsg" id="rvMsg" aria-live="polite"></div>';
var anchor=$("#orCard")||$("#sbCard")||$("#demoCard");if(!anchor)return;
anchor.parentNode.insertBefore(d,anchor.id==="demoCard"?anchor:anchor.nextSibling);

/* a clap and three notes, so you can hear a room without playing the song */
function hear(){var a=null;try{a=MB.ensureAudio()}catch(e){}if(!a)return;var V=X.SMV,t=a.currentTime+.08,g=a.createGain();g.gain.value=.55;g.connect(X.master());RV.tap(g,.4);
 var tr={gain:g,oct:2,eq:"wave",voice:"pluck"};
 try{V.clap(tr,t,220,.5,0,.125)}catch(e){}
 try{[1,1.25,1.5].forEach(function(r,i){MB.voices.piano(tr,t+.5+i*.16,262*r,.6,.3)})}catch(e){}
 setTimeout(function(){try{g.disconnect()}catch(e){}},6000)}
function on(){return S.rvLvl>0&&RV.any()}
function setRoom(k){S.rvRoom=k;RV.apply();save();paint();
 say((on()?"Your beat now plays in: ":"Room picked: ")+E.rooms[k].n.toLowerCase()+(on()?".":". Your tracks are dry right now, so tap Add reverb to everything to hear it on the beat."));
 if(!MB.playing())hear()}
function addAll(){S.tracks.forEach(function(t){t.rv=RV.forVoice(t.voice,t.eq)});if(!(S.rvFx>0))S.rvFx=.25;if(!(S.rvLvl>0))S.rvLvl=.6;
 RV.apply();save();RV.paint();say("Every track now has reverb. Kick and bass get just a touch, so the low end stays clean.")}
function dry(){S.tracks.forEach(function(t){t.rv=0});S.rvFx=0;RV.apply();save();RV.paint();say("All dry. No reverb on anything.")}

d.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button");if(!b)return;
 if(b.dataset.room)setRoom(b.dataset.room);else if(b.id==="rvAll")addAll();else if(b.id==="rvDry")dry();else if(b.id==="rvHear")hear()});
d.addEventListener("input",function(e){var t=e.target,v=t.value/100;
 if(t.id==="rvLvl"){S.rvLvl=v;RV.apply()}else if(t.id==="rvFx")S.rvFx=v;
 else if(t.dataset.i){var tr=S.tracks[+t.dataset.i];if(!tr)return;tr.rv=v;RV.send(tr)}RV.paint()});
d.addEventListener("change",function(e){if(e.target.type==="range")save()});

var last="";
function set(q,v){var e=$(q);if(e&&document.activeElement!==e||e&&+e.value!==v)e.value=v}
function paint(){
 var key=S.tracks.map(function(t){return t.voice+t.eq}).join("|");
 if(key!==last){last=key;$("#rvList").innerHTML=S.tracks.map(function(t,i){var tn=t.el&&t.el.querySelector(".tn"),n=t.voice!=="eq"&&X.VOICES[t.voice]||tn&&tn.textContent||"Equation voice";
  return'<label class="rvLine"><span>'+(i+1)+". "+esc(n)+'</span><input type="range" min="0" max="100" data-i="'+i+'"><b></b></label>'}).join("")}
 [].forEach.call($("#rvList").children,function(l,i){var t=S.tracks[i],r=l.querySelector("input"),v=pc(t.rv);if(+r.value!==v)r.value=v;l.querySelector("b").textContent=v+"%"});
 [].forEach.call(d.querySelectorAll("[data-room]"),function(b){var o=b.dataset.room===S.rvRoom;b.classList.toggle("sel",o);b.setAttribute("aria-pressed",o?"true":"false")});
 $("#rvDesc").textContent=E.rooms[S.rvRoom].d;
 set("#rvLvl",pc(S.rvLvl));$("#rvLvlV").textContent=pc(S.rvLvl)+"%";set("#rvFx",pc(S.rvFx));$("#rvFxV").textContent=pc(S.rvFx)+"%";
 $("#rvAll").classList.toggle("pri",!on())}
/* loads, new tracks and deleted tracks change the list: look again after each redraw */
window.__mbRvPaint=paint;
var rawBuild=MB.applySetup;MB.applySetup=function(){var r=rawBuild.apply(this,arguments);paint();return r};
document.addEventListener("click",function(){setTimeout(paint,60)},true);
document.addEventListener("change",function(){setTimeout(paint,60)},true);

var css=document.createElement("style");
css.textContent='.rvCard{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;margin:0 0 8px}'+
 '.rvBrand{font:700 17px Cambria,Georgia,serif;color:var(--gold,#9a6b00)}.rvDim{font-size:13px;color:var(--mute);line-height:1.35}'+
 '.rvRooms,.rvBtns{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 6px}.rvCard button{min-height:44px}.rvRooms button.sel{outline:2px solid var(--gold,#C8A951);font-weight:700}'+
 '.rvLine{display:grid;grid-template-columns:minmax(96px,34%) 1fr 46px;gap:8px;align-items:center;font-size:14px;margin:4px 0}.rvLine input{width:100%;min-height:36px;min-width:0}.rvLine b{text-align:right;font-size:13px}'+
 '#rvTracks summary{cursor:pointer;min-height:40px;line-height:40px;font-size:14px}.rvMsg{font-size:13px;color:var(--ink);line-height:1.35;margin-top:4px}';
document.head.appendChild(css);
paint();
if(!RV.any())say("This beat was made before reverb, so it plays dry, the way you saved it. Tap Add reverb to everything to hear it in a room.");
window.__mbReverb={paint:paint,addAll:addAll,dry:dry,setRoom:setRoom,hear:hear};
})();
