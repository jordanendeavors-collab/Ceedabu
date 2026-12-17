/* Math Beats Studio: Lessons (lesson mode)
   Added Dec 17, 2026.
   Eight short lessons that teach making a song one step at a time. Lesson mode hides every part of the
   studio the lesson isn't about, rings the control to tap in gold, and a coach at the bottom says what to do.
   The learner does the tapping (this is not a demo that plays itself).
     1 Scratch School   2 Drums   3 Bass   4 Piano   5 Scenes (song parts)   6 Put it together and save
     7 Beatbox and scratches (added Dec 17)   8 Orchestra and moving sound (added Dec 17)
   Each lesson keeps what you made, so later lessons build on your own parts.
   Everything runs on this page. Nothing is sent anywhere. Progress stays on this device (localStorage). */
(function(){
"use strict";
var MB=window.__mb;if(!MB||!MB.applySetup||!MB.S)return;
var S=MB.S,d=document;
function $(q,r){return(r||d).querySelector(q)}
function $$(q,r){return Array.prototype.slice.call((r||d).querySelectorAll(q))}
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}
function lsDel(k){try{localStorage.removeItem(k)}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

var KEY="mblessons1",BACK="mblessonback",MIN7="Just minor scale (7 stations)";
var SCR=["baby","chirp","transformer","scribble","tear","flare","record stop","stab"];
var SCR_SHORT=["baby","chirp","trans","scrib","tear","flare","stop","stab"];
var DM=["kick","snare","big sn","hat","open","bell","rim","clap","lo tom","hi tom"];
var BBX=["boots","pf","ts","open","K","click","pssh"];
var ROLE={
 kick:{n:"Kick",v:"dmach",oct:2,vol:.65,def:0,lab:DM},
 snare:{n:"Snare",v:"dmach",oct:2,vol:.5,def:2,lab:DM},
 hats:{n:"Hats",v:"dmach",oct:2,vol:.32,def:3,lab:DM},
 bass:{n:"Bass",v:"b808",oct:1,vol:.55,def:0},
 piano:{n:"Piano",v:"piano",oct:2,vol:.36,def:0},
 scratch:{n:"Scratch",v:"scratch",oct:2,vol:.55,def:0,lab:SCR_SHORT},
 boots:{n:"Boots",v:"beatbox",oct:2,vol:.62,def:0,lab:BBX},
 pf:{n:"Pf",v:"beatbox",oct:2,vol:.55,def:1,lab:BBX},
 ts:{n:"Ts",v:"beatbox",oct:2,vol:.42,def:2,lab:BBX},
 hum:{n:"Hum bass",v:"humbass",oct:1,vol:.6,def:0},
 strings:{n:"Strings",v:"strings",oct:2,vol:.45,def:0},
 brass:{n:"Brass",v:"brass",oct:2,vol:.32,def:0},
 timp:{n:"Timpani",v:"timp",oct:1,vol:.5,def:0},
 choir:{n:"Choir",v:"choir",oct:2,vol:.38,def:0}
};
var DEF={kick:"0.......0.0.....",snare:"....2.......2...",hats:"3.3.3.3.3.3.3.3.",bass:"0.......0.0.....",piano:"0...2...4...2...",scratch:"..............1.",
 boots:"0.......0.......",pf:"....1.......1...",ts:"..2...2...2...2.",hum:"0.......0.......",
 strings:"0.......2.......",brass:"0.........0.....",timp:"............0000",choir:"0.......0......."};
function pat(s){var a=[];for(var i=0;i<16;i++){var c=s.charAt(i);a.push(c>="0"&&c<="9"?+c:-1)}return a}

/* ---------- progress (on this device only) ---------- */
var prog=(function(){try{var o=JSON.parse(lsGet(KEY)||"{}");return o&&typeof o==="object"?o:{}}catch(e){return{}}})();
prog.done=prog.done||{};prog.parts=prog.parts||{};
function keep(){lsSet(KEY,JSON.stringify(prog))}

/* ---------- lesson helpers ---------- */
var L=null,li=-1,si=-1,on=false,tick=0,okAt=0,heard={},heardFx=false,exported=false,wasSM=false,startBpm=86,minimized=false;
function ix(r){return L?L.roles.indexOf(r):-1}
function cur(r){var i=ix(r);if(i<0||!S.tracks[i]||!S.scenes[S.scene])return[];var c=S.scenes[S.scene][i];return S.tracks[i].clips[c?c.c:0]||[]}
function count(r){return cur(r).filter(function(v){return v>=0}).length}
function isOn(r,k){var p=cur(r);return p[k]!==undefined&&p[k]>=0}
function row(r){return $('#tracks .track[data-i="'+ix(r)+'"]')}
function cell(r,k){return $('#tracks .track[data-i="'+ix(r)+'"] .cell[data-k="'+k+'"]')}
function cells(r,ks){return ks.map(function(k){return cell(r,k)})}
function power(r){var t=row(r);return t?t.querySelector("[data-a=power]"):null}
function sceneOn(s,r){var i=ix(r);return!!(S.scenes[s]&&S.scenes[s][i]&&S.scenes[s][i].on)}
function playing(){try{return!!MB.playing()}catch(e){return false}}
function label(q){var e=$(q);return e?(e.closest("label")||e):null}
function songDetails(){var r=$("#songrow");return r?r.closest("details"):null}
function scenesBox(){return $("#scenes")}
function sceneBtn(s){return $('#scenes [data-s="'+s+'"]')}
function playBtn(){return $("#lcPlay")}
function stepsOf(r){var p=cur(r),a=[];for(var k=0;k<16;k++)if(p[k]>=0)a.push(k);return a}
function moveDetails(){return $("#orTracks")}
function moveSel(r){return $('#orList select[data-i="'+ix(r)+'"]')}
function orchPaint(){try{if(window.__mbOrch&&window.__mbOrch.paint)window.__mbOrch.paint()}catch(e){}}

function scenesFor(roles,mode){
 /* mode "lesson": every scene has everything on (scene 2 leaves the scratch out).
    mode "song": scene 1 intro = piano and scratch, scene 2 verse = no scratch, scenes 3 and 4 = everything. */
 return[0,1,2,3].map(function(s){return roles.map(function(r){
  var v=true,sv=prog.scenes&&prog.scenes[r];
  if(mode==="song"&&sv&&sv.length===4)v=!!sv[s];
  else if(mode==="song"&&s===0)v=(r==="piano"||r==="scratch");
  else if(s===1&&r==="scratch")v=false;
  return{c:0,on:v}})})}

function setupFor(les){
 var tracks=les.roles.map(function(r){var R=ROLE[r],fresh=les.fresh.indexOf(r)>=0;
  var p=fresh?pat(""):(prog.parts[r]&&prog.parts[r].length===16?prog.parts[r].slice():pat(DEF[r]));
  return{eq:"wave",voice:R.v,oct:R.oct,vol:R.vol,clips:[p,p.slice(),p.slice(),p.slice()],mo:"still"}});
 var song=[{sc:0,len:2},{sc:1,len:4},{sc:2,len:4},{sc:1,len:4},{sc:0,len:2},{sc:-1,len:4},{sc:-1,len:4},{sc:-1,len:4}];
 return{feel:"straight",rootHz:41.2,tun:MIN7,shiftI:0,prog:[0,6,2,8],bpm:prog.bpm||86,bars:4,song:song,songOn:false,
  scene:les.startScene||0,eightD:false,body:false,tracks:tracks,scenes:scenesFor(les.roles,les.sceneMode||"lesson")}}

function setDefDeg(){if(!L)return;L.roles.forEach(function(r,i){if(S.tracks[i])S.tracks[i].defDeg=ROLE[r].def})}
function setEdit(v){S.edit=v;var e=$("#edit");if(e)e.value=v}

/* ---------- the lessons ---------- */
var ALL=["kick","snare","hats","bass","piano","scratch"];
var LESSONS=[
{id:"scratch",n:"Scratch School",b:"Add record scratches to a beat that's already playing.",roles:["kick","snare","hats","piano","scratch"],fresh:["scratch"],steps:[
 {t:"Here's a beat with drums and piano. The Scratch row at the bottom is empty. Press ▶ Play to start the loop.",hi:function(){return[playBtn()]},ok:playing},
 {t:"Tap step 15 on the Scratch row. That's the spot just before the beat starts over, where DJs like to cut in.",hi:function(){return[cell("scratch",14)]},ok:function(){return isOn("scratch",14)}},
 {t:"That's a baby scratch: the record pushed forward and pulled back. Now set \"Tapping a cell\" to \"raises its pitch\".",show:function(){return[label("#edit")]},hi:function(){return[$("#edit")]},ok:function(){return S.edit==="up"}},
 {t:"Tap your scratch once more. The number goes up, and the baby turns into a chirp.",show:function(){return[label("#edit")]},hi:function(){return[cell("scratch",14)]},ok:function(){return cur("scratch").some(function(v){return v>=1})}},
 {t:"Each number is a different scratch. Keep tapping the cell to try them, or tap the names below to hear each one. Try at least 4.",hold:true,extra:"scr",show:function(){return[label("#edit")]},hi:function(){return[cell("scratch",14)]},ok:function(){return Object.keys(heard).length>=4}},
 {t:"Pick your favorite and add a second scratch somewhere else, like step 7. Two scratches answer each other.",show:function(){return[label("#edit")]},hi:function(){return cells("scratch",[6,10])},ok:function(){return count("scratch")>=2}},
 {done:true,t:"You can scratch. Every sound here is built on this page, nothing is recorded."}]},
{id:"drums",n:"Drums",b:"Build a beat from nothing: kick, snare and hats.",roles:["kick","snare","hats"],fresh:["kick","snare","hats"],steps:[
 {t:"An empty beat. Press ▶ Play. You'll hear nothing yet, just the red box walking across the steps.",hi:function(){return[playBtn()]},ok:playing},
 {t:"The kick is the low boom. Tap steps 1 and 9 on the Kick row.",hi:function(){return cells("kick",[0,8])},ok:function(){return isOn("kick",0)&&isOn("kick",8)}},
 {t:"The snare is the crack on beats 2 and 4. Tap steps 5 and 13 on the Snare row.",hi:function(){return cells("snare",[4,12])},ok:function(){return isOn("snare",4)&&isOn("snare",12)}},
 {t:"Hats keep time. Tap every other step on the Hats row: 1, 3, 5, 7, 9, 11, 13 and 15.",hi:function(){return cells("hats",[0,2,4,6,8,10,12,14])},ok:function(){return[0,2,4,6,8,10,12,14].every(function(k){return isOn("hats",k)})}},
 {t:"Now make it yours. Add one more kick wherever it feels good. Step 11 is a classic.",hi:function(){return cells("kick",[10])},ok:function(){return count("kick")>=3}},
 {t:"Slide Tempo to change the speed. Old school hip hop sits around 85 to 95 BPM.",hold:true,show:function(){return[label("#bpm")]},hi:function(){return[$("#bpm")]},ok:function(){return S.bpm!==startBpm}},
 {done:true,t:"That's a real beat: kick, snare and hats."}]},
{id:"bass",n:"Bass",b:"Lock a bass line to your kick and move its notes.",roles:["kick","snare","hats","bass"],fresh:["bass"],steps:[
 {t:"Your drums are back. Press ▶ Play.",hi:function(){return[playBtn()]},ok:playing},
 {t:"Bass and kick work as a team. Tap the Bass row on every step where the kick plays.",hi:function(){return cells("bass",kickSteps())},ok:function(){var k=kickSteps();return k.length>0&&k.every(function(s){return isOn("bass",s)})}},
 {t:"Set \"Tapping a cell\" to \"raises its pitch\".",show:function(){return[label("#edit")]},hi:function(){return[$("#edit")]},ok:function(){return S.edit==="up"}},
 {t:"Tap one bass note twice so it reads 2. Higher numbers are higher notes. Try a few and keep what sounds good.",hold:true,show:function(){return[label("#edit")]},hi:function(){return cells("bass",kickSteps().slice(-1))},ok:function(){return cur("bass").some(function(v){return v>=2})}},
 {done:true,t:"Your bass line moves with your kick."}]},
{id:"piano",n:"Piano",b:"Play a short piano melody over your beat.",roles:["kick","snare","hats","bass","piano"],fresh:["piano"],steps:[
 {t:"Press ▶ Play to hear your beat and bass.",hi:function(){return[playBtn()]},ok:playing},
 {t:"Tap the Piano row on steps 1, 5, 9 and 13.",hi:function(){return cells("piano",[0,4,8,12])},ok:function(){return[0,4,8,12].every(function(k){return isOn("piano",k)})}},
 {t:"Same notes sound flat. Set \"Tapping a cell\" to \"raises its pitch\", then raise some notes. Try 0, 2, 4, 2.",show:function(){return[label("#edit")]},hi:function(){return[$("#edit")].concat(cells("piano",[4,8,12]))},ok:function(){var u={};cur("piano").forEach(function(v){if(v>=0)u[v]=1});return Object.keys(u).length>=3}},
 {t:"Add two more notes in between to turn it into a melody.",show:function(){return[label("#edit")]},hi:function(){return cells("piano",[2,10])},ok:function(){return count("piano")>=6}},
 {done:true,t:"You wrote a melody."}]},
{id:"scenes",n:"Scenes",b:"Make an intro and let the beat drop in.",roles:ALL,fresh:[],startScene:2,steps:[
 {t:"A song has parts. Each Scene button holds one part. Tap Scene 1: it will be your intro.",show:function(){return[scenesBox()]},hi:function(){return[sceneBtn(0)]},ok:function(){return S.scene===0}},
 {t:"Intros start small. In Scene 1, turn Off the Kick, Snare, Hats and Bass with their On buttons. Keep the Piano and Scratch on.",pow:true,show:function(){return[scenesBox()]},hi:function(){return["kick","snare","hats","bass"].filter(function(r){return sceneOn(0,r)}).map(power)},ok:function(){return S.scene===0&&!sceneOn(0,"kick")&&!sceneOn(0,"snare")&&!sceneOn(0,"hats")&&!sceneOn(0,"bass")&&sceneOn(0,"piano")}},
 {t:"Press ▶ Play to hear your intro.",pow:true,show:function(){return[scenesBox()]},hi:function(){return[playBtn()]},ok:playing},
 {t:"While it plays, tap Scene 2. The beat drops in at the start of the next bar. Scene 3 is the chorus, where everything plays.",pow:true,hold:true,show:function(){return[scenesBox()]},hi:function(){return[sceneBtn(1)]},ok:function(){return playing()&&S.active===1}},
 {done:true,t:"You have an intro, a verse and a chorus."}]},
{id:"song",n:"Make it a song",b:"Play your parts in order and save the song.",roles:ALL,fresh:[],sceneMode:"song",steps:[
 {t:"Turn Song mode on. The studio then plays your scenes in order instead of looping one.",show:function(){return[$("#songBtn")]},hi:function(){return[$("#songBtn")]},ok:function(){return!!S.songOn}},
 {t:"Open Song order to see the plan: intro, verse, chorus, verse, intro again. Each box is one part and how many bars it lasts.",show:function(){return[$("#songBtn"),songDetails()]},hi:function(){var s=songDetails();return[s&&s.querySelector("summary")]},ok:function(){var s=songDetails();return!!(s&&s.open)}},
 {t:"Press ▶ Play and listen from start to finish. It's about 45 seconds.",show:function(){return[$("#songBtn"),songDetails()]},hi:function(){return[playBtn()]},ok:playing},
 {t:"Give your song a name, then save it. MP3 is for your phone and car. WAV is the file music stores ask for.",hold:true,enter:function(){var n=$("#xpName");if(n&&(!n.value||n.value==="My track"))n.value="My first song";var l=$("#xpLen");if(l){l.value="song";try{l.dispatchEvent(new Event("change"))}catch(e){}}},show:function(){return[$("#xpBar")]},hi:function(){return[$("#xpName"),$("#xpMp3")]},ok:function(){return exported}},
 {done:true,t:"You made a song from nothing: drums, bass, piano, scratches and an intro. It's yours."}]},
{id:"beatbox",n:"Beatbox and scratches",b:"Old school hip hop: drums made with your mouth, a hum bass and scratches.",roles:["boots","pf","ts","hum","scratch"],fresh:["boots","pf","ts","hum","scratch"],steps:[
 {t:"Beatbox is drums made with your mouth. Every sound here is built on this page in that style. Press ▶ Play.",hi:function(){return[playBtn()]},ok:playing},
 {t:"Boots is the kick: a hard B pushed through closed lips. Tap steps 1 and 9 on the Boots row.",hi:function(){return cells("boots",[0,8])},ok:function(){return isOn("boots",0)&&isOn("boots",8)}},
 {t:"Pf is the snare: a burst of air through your lips. Tap steps 5 and 13 on the Pf row.",hi:function(){return cells("pf",[4,12])},ok:function(){return isOn("pf",4)&&isOn("pf",12)}},
 {t:"Ts is the hat: your tongue on your teeth. Tap steps 3, 7, 11 and 15 on the Ts row.",hi:function(){return cells("ts",[2,6,10,14])},ok:function(){return[2,6,10,14].every(function(k){return isOn("ts",k)})}},
 {t:"One row can make many mouth sounds. Set \"Tapping a cell\" to \"raises its pitch\", then tap one Ts note once so it turns into open, a long tsss.",show:function(){return[label("#edit")]},hi:function(){return[$("#edit")].concat(cells("ts",[14]))},ok:function(){return cur("ts").some(function(v){return v>=3})}},
 {t:"Beatboxers hum a bass line at the same time. Tap the Hum bass row on the same steps as Boots.",show:function(){return[label("#edit")]},hi:function(){return cells("hum",stepsOf("boots"))},ok:function(){var k=stepsOf("boots");return k.length>0&&k.every(function(s){return isOn("hum",s)})}},
 {t:"Back to the decks. Tap step 15 on the Scratch row, then keep tapping it to pick the scratch you like best.",hold:true,show:function(){return[label("#edit")]},hi:function(){return cells("scratch",[14])},ok:function(){return count("scratch")>=1}},
 {done:true,t:"That's a beatbox beat with a hum bass and scratches. Every sound is made from tones and breath on this page, nothing recorded."}]},
{id:"orch",n:"Orchestra",b:"Add strings, brass, timpani and choir to your drums, and make the strings circle your head.",roles:["kick","snare","hats","strings","brass","timp","choir"],fresh:["strings","brass","timp","choir"],steps:[
 {t:"Your drums are back with four orchestra rows under them, all empty. Press ▶ Play.",enter:orchPaint,hi:function(){return[playBtn()]},ok:playing},
 {t:"Strings hold long notes. Tap steps 1 and 9 on the Strings row.",hi:function(){return cells("strings",[0,8])},ok:function(){return isOn("strings",0)&&isOn("strings",8)}},
 {t:"Timpani is the orchestra's big drum. Tap steps 13, 14, 15 and 16 on the Timpani row. Fast hits make a roll into the next bar.",hi:function(){return cells("timp",[12,13,14,15])},ok:function(){return[12,13,14,15].every(function(k){return isOn("timp",k)})}},
 {t:"Brass punches. Tap steps 1 and 11 on the Brass row.",hi:function(){return cells("brass",[0,10])},ok:function(){return isOn("brass",0)&&isOn("brass",10)}},
 {t:"The choir sings on top. Tap steps 1 and 9 on the Choir row.",hi:function(){return cells("choir",[0,8])},ok:function(){return isOn("choir",0)&&isOn("choir",8)}},
 {t:"Now make the strings move. Open \"Motion for each track\", then set Strings to \"Circle around your head\". It's best on headphones.",enter:orchPaint,show:function(){return[moveDetails()]},hi:function(){var m=moveDetails();if(m&&!m.open)return[m.querySelector("summary")];return[moveSel("strings")]},ok:function(){var t=S.tracks[ix("strings")];return!!(t&&t.mo==="circle")}},
 {t:"Big orchestra songs build up with risers before the drop. Pick \"Riser (2 bars)\" in \"Hear an effect\" to hear one.",hold:true,show:function(){return[label("#orHear")]},hi:function(){return[$("#orHear")]},ok:function(){return heardFx}},
 {done:true,t:"You added an orchestra to your beat, with strings circling your head. In the full studio, + Add orchestra puts one on any beat."}]}
];
function kickSteps(){return stepsOf("kick")}

/* ---------- styles (light and dark use the studio's own colours) ---------- */
function css(){if($("#lsnCss"))return;var st=d.createElement("style");st.id="lsnCss";st.textContent=[
"body.lsn>:not(.lsnPath):not(.lsnShow):not(#lsnCoach):not(canvas):not([role=status]){display:none!important}",
"body.lsn .lsnPath>:not(.lsnPath):not(.lsnShow){display:none!important}",
"body.lsn{padding-bottom:var(--lsnPad,240px)}",
"body.lsn .track{grid-template-columns:96px 1fr;align-items:center}",
"body.lsn canvas.mini{display:none!important}",
"body.lsn .track .th>*{display:none}",
"body.lsn .track .th>.lsnName{display:block;font:700 16px Cambria,Georgia,serif;color:var(--gold)}",
"body.lsn.lsnPow .track .th>.tb.lsnPw{display:flex}",
"body.lsn .track .th>.tb.lsnPw>:not([data-a=power]){display:none}",
"body.lsn .cell:not(.on)::after{content:attr(data-st);color:var(--mute);font-size:11px}",
"body.lsn .cell.on[data-sn] .hz,body.lsn .cell.on[data-sn] .nt{display:none}",
"body.lsn .cell.on[data-sn]::after{content:attr(data-sn);font-size:10px;font-weight:700}",
".lsnHi{box-shadow:0 0 0 3px var(--gold),0 0 14px var(--gold)!important;position:relative;z-index:1;animation:lsnPulse 1.2s ease-in-out infinite}",
".lsnFlash{animation:lsnFlash .5s ease-in-out 3!important}",
"@keyframes lsnPulse{50%{box-shadow:0 0 0 5px var(--gold),0 0 22px var(--gold)}}",
"@keyframes lsnFlash{50%{transform:scale(1.12)}}",
"@media(prefers-reduced-motion:reduce){.lsnHi,.lsnFlash{animation:none!important}}",
"#lsnCoach{position:fixed;left:10px;right:10px;bottom:10px;max-width:560px;margin:0 auto;z-index:9000;background:var(--card);color:var(--ink);border:2px solid var(--gold);border-radius:14px;padding:10px 12px;box-shadow:0 8px 28px rgba(0,0,0,.28);font:16px/1.4 Calibri,Arial,sans-serif;display:none}",
"body.lsn #lsnCoach{display:block}",
"#lsnCoach .lcTop{display:flex;gap:8px;align-items:baseline}",
"#lsnCoach .lcTop b{font:700 17px Cambria,Georgia,serif;color:var(--gold);flex:1}",
"#lsnCoach .lcTop span{color:var(--mute);font-size:13px;white-space:nowrap}",
"#lsnCoach p{margin:6px 0}",
"#lcStat{min-height:1.4em;color:var(--gold);font-weight:700}",
"#lsnCoach .lcBtns,#lcExtra{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}",
"#lsnCoach button{min-height:40px}",
"#lcExtra button{min-height:34px;font-size:14px}",
"#lcExtra button.heard{border-color:var(--gold);color:var(--gold)}",
"#lcNext.go{box-shadow:0 0 0 3px var(--gold)}",
"#lsnCoach.mini #lcBody{display:none}",
"#lsnCard .lsnDone{color:var(--gold);font-weight:700}"
].join("\n");d.head.appendChild(st)}

/* ---------- show only what the step needs ---------- */
function clearMarks(){["lsnShow","lsnPath","lsnHi"].forEach(function(c){$$("."+c).forEach(function(e){e.classList.remove(c)})})}
function markShow(list){
 $$(".lsnShow").forEach(function(e){e.classList.remove("lsnShow")});$$(".lsnPath").forEach(function(e){e.classList.remove("lsnPath")});
 list.forEach(function(el){if(!el||!el.classList)return;el.classList.add("lsnShow");var p=el.parentElement;while(p&&p!==d.body){p.classList.add("lsnPath");p=p.parentElement}})}
function decorate(){
 if(!L)return;
 $$("#tracks .track").forEach(function(t){
  var i=+t.dataset.i,r=L.roles[i],R=ROLE[r];if(!R)return;
  var th=t.querySelector(".th");if(th&&!th.querySelector(".lsnName")){var s=d.createElement("span");s.className="lsnName";th.insertBefore(s,th.firstChild)}
  var nm=th&&th.querySelector(".lsnName");if(nm&&nm.textContent!==R.n)nm.textContent=R.n;
  var pw=t.querySelector("[data-a=power]");if(pw&&pw.parentElement&&!pw.parentElement.classList.contains("lsnPw"))pw.parentElement.classList.add("lsnPw");
  var p=cur(r);
  t.querySelectorAll(".cell").forEach(function(c){var k=+c.dataset.k;if(c.dataset.st!==String(k+1))c.dataset.st=String(k+1);
   var v=p[k];if(R.lab&&v>=0){var sn=R.lab[v]||String(v);if(c.dataset.sn!==sn)c.dataset.sn=sn}else if(c.hasAttribute("data-sn"))c.removeAttribute("data-sn")})})}
function highlight(){
 var st=L&&L.steps[si],want=[];
 if(st&&st.hi){try{want=(st.hi()||[]).filter(Boolean)}catch(e){want=[]}}
 $$(".lsnHi").forEach(function(e){if(want.indexOf(e)<0)e.classList.remove("lsnHi")});
 want.forEach(function(e){if(!e.classList.contains("lsnHi"))e.classList.add("lsnHi")});return want}
function layout(){
 var st=L&&L.steps[si],list=[$("#tracks"),$("#msg")];
 if(st&&st.show){try{list=list.concat(st.show()||[])}catch(e){}}
 markShow(list);d.body.classList.toggle("lsnPow",!!(st&&st.pow))}

/* ---------- coach ---------- */
function coach(){
 if($("#lsnCoach"))return;
 var c=d.createElement("div");c.id="lsnCoach";c.setAttribute("role","region");c.setAttribute("aria-label","Lesson coach");
 c.innerHTML='<div class="lcTop"><b id="lcTitle"></b><span id="lcStep"></span><button id="lcMin" type="button" aria-label="Make the coach smaller" title="Smaller">–</button></div>'+
  '<div id="lcBody"><p id="lcSay"></p><div id="lcExtra"></div><p id="lcStat" aria-live="polite"></p>'+
  '<div class="lcBtns"><button id="lcPlay" class="pri" type="button">▶ Play</button><button id="lcShow" type="button">Show me</button><button id="lcBack" type="button">◀ Back</button><button id="lcNext" type="button">Next ▶</button><button id="lcMenu" type="button">Lessons</button><button id="lcExit" type="button">Exit</button></div></div>';
 d.body.appendChild(c);
 $("#lcPlay").onclick=function(){var p=$("#play");if(p)p.click()};
 $("#lcShow").onclick=showMe;
 $("#lcBack").onclick=function(){if(si>0)go(si-1);else if(li>0)startLesson(li-1)};
 $("#lcNext").onclick=next;
 $("#lcMenu").onclick=menu;
 $("#lcExit").onclick=askExit;
 $("#lcMin").onclick=function(){minimized=!minimized;c.classList.toggle("mini",minimized);this.textContent=minimized?"+":"–";this.setAttribute("aria-label",minimized?"Show the coach":"Make the coach smaller")}}
function say(t){var s=$("#lcStat");if(s&&s.textContent!==t)s.textContent=t}
function showMe(){var w=highlight(),e=w[0];if(!e){say("Nothing to tap here. Read the step and press Next.");return}
 try{e.scrollIntoView({block:"center",behavior:"smooth"})}catch(x){e.scrollIntoView()}
 w.forEach(function(x){x.classList.remove("lsnFlash");void x.offsetWidth;x.classList.add("lsnFlash");setTimeout(function(){x.classList.remove("lsnFlash")},1600)})}
function extra(st){
 var box=$("#lcExtra");box.innerHTML="";
 if(st.extra==="scr"){var i=ix("scratch");
  SCR.forEach(function(n,dg){var b=d.createElement("button");b.type="button";b.textContent=dg+" "+n;if(heard[dg])b.classList.add("heard");
   b.onclick=function(){try{MB.audition(i,dg)}catch(e){}heard[dg]=1;b.classList.add("heard")};box.appendChild(b)})}
 if(st.done){
  var nx=LESSONS[li+1];
  if(nx){var b2=d.createElement("button");b2.type="button";b2.className="pri";b2.textContent="Next lesson: "+nx.n+" ▶";b2.onclick=function(){startLesson(li+1)};box.appendChild(b2)}
  else{var b3=d.createElement("button");b3.type="button";b3.className="pri";b3.textContent="Finish and keep this beat";b3.onclick=function(){exitLessons(false)};box.appendChild(b3)}
  var b4=d.createElement("button");b4.type="button";b4.textContent="Do this lesson again";b4.onclick=function(){startLesson(li)};box.appendChild(b4)}}
function paintCoach(){
 var st=L.steps[si],n=L.steps.length;
 $("#lcTitle").textContent=(li+1)+". "+L.n;
 $("#lcStep").textContent=st.done?"done":"step "+(si+1)+" of "+(n-1);
 $("#lcSay").textContent=st.t;
 $("#lcBack").disabled=(si===0&&li===0);
 $("#lcNext").textContent=st.done?(LESSONS[li+1]?"Next lesson ▶":"Finish"):"Next ▶";
 $("#lcNext").classList.remove("go");$("#lcShow").style.display=st.done?"none":"";
 extra(st);say(st.done?"":"")}

/* ---------- moving through lessons ---------- */
function capture(){
 if(!L)return;
 L.roles.forEach(function(r,i){var t=S.tracks[i];if(t&&t.clips&&t.clips[0]&&t.clips[0].some(function(v){return v>=0}))prog.parts[r]=t.clips[0].slice()});
 if(L.id==="scenes"||L.id==="song"){prog.scenes={};L.roles.forEach(function(r){prog.scenes[r]=[0,1,2,3].map(function(s){return sceneOn(s,r)?1:0})})}
 if(L.id==="drums")prog.bpm=S.bpm;
 keep()}
function go(n){
 si=Math.max(0,Math.min(n,L.steps.length-1));okAt=0;
 var st=L.steps[si];
 if(st.enter)try{st.enter()}catch(e){}
 if(st.done){capture();prog.done[L.id]=1;keep();paintCard();
  try{if(window.__mbConfetti)window.__mbConfetti.burst({size:L.id==="song"?"huge":"big",label:L.id==="song"?"You made a song":L.n+" done"})}catch(e){}}
 st._pre=!st.done&&safeOk(st);
 paintCoach();layout();highlight();
 var e=highlight()[0];if(e&&!isVisible(e))try{e.scrollIntoView({block:"center",behavior:"smooth"})}catch(x){}}
function isVisible(e){var r=e.getBoundingClientRect(),c=$("#lsnCoach"),bot=c?c.getBoundingClientRect().top:innerHeight;return r.bottom>0&&r.top<bot}
function safeOk(st){try{return!!(st.ok&&st.ok())}catch(e){return false}}
function next(){var st=L.steps[si];if(st.done){if(LESSONS[li+1])startLesson(li+1);else exitLessons(false);return}go(si+1)}
function startLesson(n){
 css();coach();
 var first=!on;
 if(first){
  if(!lsGet(BACK)){try{MB.save()}catch(e){}lsSet(BACK,lsGet("mbstudio2")||"none")}
  wasSM=d.body.classList.contains("sm");if(wasSM){var tg=$("#smToggle");if(tg)tg.click()}}
 if(!first&&L&&L.steps[si]&&!L.steps[si].done)capture();
 li=n;L=LESSONS[n];heard={};heardFx=false;exported=false;
 var keepBR=window.__mbBeforeReplace;if(!first)window.__mbBeforeReplace=null;
 try{MB.applySetup(setupFor(L))}catch(e){}finally{window.__mbBeforeReplace=keepBR}
 startBpm=S.bpm;setEdit("draw");setDefDeg();
 on=true;d.body.classList.add("lsn");prog.at={l:n};keep();
 if(!tick)tick=setInterval(loop,250);
 try{scrollTo({top:0,behavior:"smooth"})}catch(e){scrollTo(0,0)}
 go(0)}
function loop(){
 if(!on||!L)return;
 setDefDeg();decorate();highlight();
 var c=$("#lsnCoach");if(c)d.body.style.setProperty("--lsnPad",(c.offsetHeight+28)+"px");
 var pb=$("#lcPlay");if(pb){var t=playing()?"■ Stop":"▶ Play";if(pb.textContent!==t)pb.textContent=t}
 var st=L.steps[si];if(!st||st.done)return;
 if(st.extra==="scr"){var p=cur("scratch");p.forEach(function(v){if(v>=0)heard[v]=1});$$("#lcExtra button").forEach(function(b,k){b.classList.toggle("heard",!!heard[k])})}
 var ok=safeOk(st),nb=$("#lcNext");
 if(!ok){okAt=0;nb.classList.remove("go");if(st.extra==="scr")say("Heard "+Object.keys(heard).length+" of 4.");else say("");return}
 nb.classList.add("go");
 if(st.hold||st._pre){say(st._pre?"✓ Already done. Tap Next when you're ready.":"✓ Nice. Tap Next when you're ready.");return}
 if(!okAt){okAt=Date.now();say("✓ Nice.")}
 else if(Date.now()-okAt>1200)go(si+1)}

/* ---------- lesson picker, exit ---------- */
function menu(){
 var box=$("#lcExtra");box.innerHTML="";$("#lcSay").textContent="Pick a lesson. Each one keeps what you made in the ones before it.";
 LESSONS.forEach(function(x,n){var b=d.createElement("button");b.type="button";b.textContent=(n+1)+" "+x.n+(prog.done[x.id]?" ✓":"");if(n===li)b.className="pri";b.onclick=function(){startLesson(n)};box.appendChild(b)});
 var c=d.createElement("button");c.type="button";c.textContent="Back to the step";c.onclick=function(){go(si)};box.appendChild(c);say("")}
function askExit(){
 var box=$("#lcExtra"),bk=lsGet(BACK);box.innerHTML="";
 $("#lcSay").textContent=bk&&bk!=="none"?"Leave the lessons. Keep the beat you made here, or bring back the beat you had before the lessons?":"Leave the lessons and keep the beat you made here?";
 var a=d.createElement("button");a.type="button";a.className="pri";a.textContent="Keep this beat";a.onclick=function(){exitLessons(false)};box.appendChild(a);
 if(bk&&bk!=="none"){var b=d.createElement("button");b.type="button";b.textContent="Bring back my beat";b.onclick=function(){exitLessons(true)};box.appendChild(b)}
 var c=d.createElement("button");c.type="button";c.textContent="Stay in the lesson";c.onclick=function(){go(si)};box.appendChild(c);say("")}
function exitLessons(restore){
 if(L&&L.steps[si]&&!L.steps[si].done)capture();
 var bk=lsGet(BACK);lsDel(BACK);
 if(restore&&bk&&bk!=="none"){try{if(playing())MB.stop()}catch(e){}lsSet("mbstudio2",bk);try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}location.reload();return}
 on=false;clearInterval(tick);tick=0;L=null;si=-1;
 d.body.classList.remove("lsn","lsnPow");d.body.style.removeProperty("--lsnPad");clearMarks();
 $$(".lsnName").forEach(function(e){e.remove()});
 setEdit("draw");try{MB.refresh();MB.save()}catch(e){}
 if(wasSM){var tg=$("#smToggle");if(tg&&!d.body.classList.contains("sm"))tg.click()}
 paintCard();try{MB.msg("Lessons closed. Your beat is still here. Lessons are at the top any time.")}catch(e){}}

/* ---------- the card at the top of the studio ---------- */
function nextUp(){for(var n=0;n<LESSONS.length;n++)if(!prog.done[LESSONS[n].id])return n;return 0}
function paintCard(){
 var sel=$("#lsnSel");if(!sel)return;var pick=nextUp();
 sel.innerHTML=LESSONS.map(function(x,n){return'<option value="'+n+'"'+(n===pick?" selected":"")+'>'+(n+1)+". "+esc(x.n)+(prog.done[x.id]?" ✓":"")+'</option>'}).join("");
 var dn=LESSONS.filter(function(x){return prog.done[x.id]}).length,info=$("#lsnInfo");
 if(info)info.innerHTML=dn?'<span class="lsnDone">'+dn+" of "+LESSONS.length+" done.</span> "+esc(LESSONS[+sel.value].b):esc("Eight short lessons, Scratch School first. Each one shows only the part it teaches, and you do the tapping. Your beat is kept first.")}
function card(){
 if($("#lsnCard"))return;
 var c=d.createElement("div");c.className="demo";c.id="lsnCard";
 c.innerHTML='<div class="dtxt"><b>Lessons: make a song one step at a time</b><span class="d" id="lsnInfo"></span></div><label class="k">Lesson<select id="lsnSel"></select></label><button class="pri" id="lsnGo" type="button">▶ Start the lesson</button>';
 var anchor=$("#smTop")||$("#demoCard");if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(c,anchor);else d.body.insertBefore(c,d.body.firstChild);
 $("#lsnGo").onclick=function(){startLesson(+$("#lsnSel").value||0)};
 $("#lsnSel").onchange=function(){var i=$("#lsnInfo"),dn=LESSONS.filter(function(x){return prog.done[x.id]}).length;if(i)i.innerHTML=(dn?'<span class="lsnDone">'+dn+" of "+LESSONS.length+" done.</span> ":"")+esc(LESSONS[+this.value].b)};
 paintCard()}

/* export buttons tell the last lesson the song was saved */
/* hearing an effect in the orchestra card counts for the riser step (capture: the card clears the menu after) */
d.addEventListener("change",function(e){if(on&&e.target&&e.target.id==="orHear"&&e.target.value)heardFx=true},true);
["#xpMp3","#xpWav"].forEach(function(q){var b=$(q);if(b)b.addEventListener("click",function(){if(on)exported=true})});

css();card();
function fromHash(){var h=(location.hash||"").slice(1);if(h!=="lesson"&&h!=="lessons")return;var c=$("#lsnCard");if(!c)return;
 setTimeout(function(){try{c.scrollIntoView({block:"start",behavior:"smooth"})}catch(e){}c.classList.add("lsnHi");setTimeout(function(){c.classList.remove("lsnHi")},4000)},300)}
fromHash();window.addEventListener("hashchange",fromHash);
window.__mbLessons={lessons:LESSONS,start:startLesson,exit:exitLessons,state:function(){return{on:on,lesson:li,step:si,prog:prog}}};
})();
