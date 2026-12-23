/* Math Beats Studio: "Playing now" strip (added Dec 14, 2026)
   One line at the top of the studio that says which beat is playing and what was added on top of it, and a
   short map of the page: pick ONE thing to start from (a genre, a song beat or a saved beat; each replaces
   what's playing), then ADD things on top (orchestra, intro, moving sound, effects, length, lyrics).
   Each start and add card also gets a small tag that says which kind it is. Saves on this device only
   (localStorage, every call wrapped in try/catch). No outside files. */
(function(){
"use strict";
var MB=window.__mb,ST=window.__mbStudio;if(!MB||!MB.S||document.getElementById("nowCard"))return;
var S=MB.S,KEY="mbnow1";
function $(q){return document.querySelector(q)}
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function now(){try{return JSON.parse(lsGet(KEY)||"null")}catch(e){return null}}
function mark(o){o.t=Date.now();lsSet(KEY,JSON.stringify(o));paint()}
window.__mbNow={mark:mark,get:now};

/* what started the beat */
var ld=$("#smLoad");if(ld)ld.addEventListener("click",function(){var k=ST&&ST.state.genre;mark({src:"genre",k:k})});
var rawBR=window.__mbBeforeReplace;
window.__mbBeforeReplace=function(kind){if(kind==="song")setTimeout(function(){mark({src:"starlight"})},0);if(rawBR)return rawBR.apply(this,arguments)};

function gName(k){var G=ST&&ST.genres;return G&&G[k]?G[k].n:""}
function sbState(){var sb=window.__mbSongBeats;return sb&&sb.state}
function songName(id){var sb=window.__mbSongBeats;if(!sb||!sb.songs)return"";for(var i=0;i<sb.songs.length;i++)if(sb.songs[i].id===id)return sb.songs[i].name;return""}
function fmt(s){var m=Math.floor(s/60),x=Math.round(s%60);if(x===60){m++;x=0}return m+":"+(x<10?"0":"")+x}
function songLen(){if(!S.songOn)return"";var b=0;S.song.forEach(function(e){if(e.sc>=0)b+=e.len});if(!b)return"";try{return fmt(MB.barsToSec(b))}catch(e){return""}}
function what(){var B=S.band;if(B&&B.id)return{h:B.n,d:B.g==="own"?"our song, in parts":"our song, played as "+(gName(B.g)||"another genre")};
 var r=what0();if(B&&B.g!=="own"&&gName(B.g))r.d+=", played as "+gName(B.g);return r}
function what0(){var n=now()||{},sb=sbState(),on=!!(sb&&sb.on);
 if(n.src==="song"||(!n.src&&on)){if(on)return{h:songName(sb.song)+" song beat",d:"over "+(gName(sb.genre)||"a genre")};return{h:"Your own beat",d:"changed from a song beat"}}
 if(n.src==="genre"&&gName(n.k))return{h:gName(n.k),d:"genre starter"};
 if(n.src==="album"&&n.name)return{h:n.name,d:n.d||"album song"};
 if(n.src==="slot"&&n.name)return{h:n.name,d:"saved beat"};
 if(n.src==="starlight")return{h:"Starlight Equation",d:"the demo song"};
 return{h:"Your own beat",d:"built by hand"}}
var ORCH={strings:1,brass:1,timp:1,choir:1,ohit:1};
function extras(){var out=[],o=window.__mbOrch;
 if(S.tracks.some(function(t){return ORCH[t.voice]}))out.push("orchestra");
 var mv=S.tracks.filter(function(t){return t.mo&&t.mo!=="still"}).length;if(mv)out.push(mv+" moving "+(mv===1?"track":"tracks"));
 var E=window.MBReverb;if(E&&S.rvLvl>0&&S.tracks.some(function(t){return t.rv>0}))out.push("reverb: "+E.rooms[S.rvRoom].n.toLowerCase());
 if(o&&o.state){var b=o.introBase&&o.introBase();if(b&&b.last&&b.last!=="classic"&&b.key===S.tracks.map(function(t){return t.voice}).join(",")&&o.introStyles[b.last])out.push("intro: "+o.introStyles[b.last].toLowerCase())}
 return out}

/* the strip */
var card=document.createElement("section");card.id="nowCard";card.className="nowCard";card.setAttribute("aria-label","Playing now");
card.innerHTML='<div class="nowLine"><span class="nowDot" aria-hidden="true"></span><span><span class="nowK">Playing now</span> <b id="nowName"></b> <span id="nowFrom" class="nowDim"></span></span></div>'+
 '<div class="nowLine nowDim" id="nowOn"></div>'+
 '<div class="nowLine nowHeld" id="nowHeld" hidden><span class="nowDim" id="nowHeldTx"></span><button type="button" id="nowHeldB" aria-pressed="false"></button></div>'+
 '<div class="nowMap"><div class="nowStep"><b>1. Start from one</b> <span class="nowDim">Each one replaces what\'s playing. Your last beat is kept in My beats.</span>'+
 '<div class="nowBtns"><button type="button" data-go="smTop">Genre starter</button><button type="button" data-go="sbCard">Song beat</button><button type="button" data-go="mbCard">Saved beat</button><button type="button" data-go="sgCard">Our songs, in parts</button></div></div>'+
 '<div class="nowStep"><b>2. Add on top</b> <span class="nowDim">These keep your beat and stack together.</span>'+
 '<div class="nowBtns"><button type="button" data-go="sgCard">Change the genre</button><button type="button" data-go="orCard">Orchestra, intro, motion, length</button><button type="button" data-go="rvCard">Reverb</button><button type="button" data-go="lyrBox">Lyrics</button><button type="button" data-go="tracks">Tracks</button></div></div>'+
 '<div class="nowStep"><b>3. Save it</b> <span class="nowDim">Each save gets its own name with the date and time.</span>'+
 '<div class="nowBtns"><button type="button" data-go="mbCard">Save beat</button><button type="button" data-go="xpBar">WAV or MP3</button></div></div></div>';
var anchor=$("#smTop")||$("#sbCard");if(!anchor)return;anchor.parentNode.insertBefore(card,anchor);
card.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button[data-go]");if(!b)return;var id=b.dataset.go,t=document.getElementById(id);if(!t)return;
 if(id==="smTop"&&!document.body.classList.contains("sm")){var tg=$("#smToggle");if(tg)tg.click()}
 if(t.tagName==="DETAILS")t.open=true;
 setTimeout(function(){try{t.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})}catch(x){t.scrollIntoView()}},30)});

/* tags on each card: start or add */
function tag(sel,kind,txt){var c=$(sel);if(!c||c.querySelector(":scope > .nowTag"))return;var d=document.createElement("div");d.className="nowTag "+kind;d.textContent=txt;c.insertBefore(d,c.firstChild)}
function tags(){tag("#smTop","st","Start from one: genre starter. Replaces what's playing.");
 tag("#sbCard","st","Start from one: song beat. Replaces what's playing.");
 tag("#mbCard","st","Save here, or start from a saved beat. Opening one replaces what's playing.");
 tag("#orCard","add","Add on top: keeps your beat.");
 tag("#rvCard","add","Add on top: keeps your beat.")}
tags();setTimeout(tags,0);

/* held sounds: pads, drones, low hums and long bass from a starter stay off until this is pressed */
function heldPaint(){var r=$("#nowHeld");if(!r||!MB.heldState)return;var h=MB.heldState();r.hidden=!h.n;if(!h.n)return;var on=!h.off;
 var pads=h.pads.length;$("#nowHeldTx").textContent=pads?(on?"Held background is on: long pads, drones and bass notes under the beat.":"Held background is off, so nothing hums under your beat."):(on?"Long bass notes are on.":"Bass notes are kept short, so they don't hum.");
 var b=$("#nowHeldB");b.textContent=on?"Turn it off":pads?"Turn on held background":"Turn on long bass";b.setAttribute("aria-pressed",on?"true":"false")}
$("#nowHeldB").onclick=function(){MB.heldSet(!!MB.heldState().off);heldPaint()};
var last="";
function paint(){heldPaint();var w=what(),x=extras(),l=songLen(),key=w.h+"|"+w.d+"|"+x.join(",")+"|"+l+"|"+MB.playing();if(key===last)return;last=key;
 $("#nowName").textContent=w.h;$("#nowFrom").textContent="· "+w.d+(l?" · "+l:"");
 $("#nowOn").textContent=x.length?"Added on top: "+x.join(", ")+".":"Nothing added on top yet.";
 card.classList.toggle("on",!!MB.playing())}
paint();setInterval(paint,1200);
document.addEventListener("click",function(){setTimeout(paint,60)},true);

var css=document.createElement("style");
css.textContent='.nowCard{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin:0 0 10px}'+
 '.nowLine{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;line-height:1.35}.nowLine+.nowLine{margin-top:2px}'+
 '.nowK{font-size:12px;text-transform:uppercase;letter-spacing:.06em;opacity:.75}.nowDim{color:var(--mute);font-size:14px}'+
 '.nowHeld[hidden]{display:none}.nowHeld{align-items:center;margin-top:6px}.nowHeld button{min-height:40px}'+
 '.nowDot{width:10px;height:10px;border-radius:50%;background:var(--line);flex:0 0 10px;align-self:center}.nowCard.on .nowDot{background:var(--gold,#C8A951);box-shadow:0 0 0 4px rgba(200,169,81,.25)}'+
 '.nowMap{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-top:10px}'+
 '.nowStep{border:1px solid var(--line);border-radius:10px;padding:8px}.nowStep b{display:block}'+
 '.nowBtns{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.nowBtns button{min-height:40px}'+
 '.nowTag{font-size:13px;font-weight:600;border-radius:8px;padding:5px 9px;margin:0 0 8px;border:1px solid var(--line)}'+
 '.nowTag.st{border-left:5px solid var(--gold,#C8A951)}.nowTag.add{border-left:5px solid #2E8B57}';
document.head.appendChild(css);
})();
