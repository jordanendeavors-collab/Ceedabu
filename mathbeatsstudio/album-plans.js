/* Math Beats Studio: Album plans (added Dec 12, 2026)
   The five album plans from the EDM Genre Guide (Dec 11, 2026), built into studio mode.
   Each track loads its genre template from studio mode at the plan's tempo, tuning and key,
   with a short hook in the lyric lab. Hooks are original lines, or King James Bible lines
   (public domain), marked "KJV". Everything is a starting point to change.
   Runs on top of studio.html and studio-mode.js. Offline, no outside files. */
(function(){
"use strict";
var MB=window.__mb,ST=window.__mbStudio;if(!MB||!MB.applySetup||!ST||!ST.setupFor)return;
function $(q){return document.querySelector(q)}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var MIN7="Just minor scale (7 stations)",MAJ7="Just major scale (7 stations)",MINP="Just minor pentatonic",TETP="12-TET minor pentatonic",HARM="Harmonics 8 to 15 (string modes)";
/* t: title, g: genre key in studio mode, bpm, tun, hz: root (sets the key), hook: lyric lab line, a: lyric angle, eq: lead equation (Equations of Light) */
function T(t,g,bpm,tun,hz,hook,a,eq){return{t:t,g:g,bpm:bpm,tun:tun,hz:hz,hook:hook,a:a,eq:eq}}
var PLANS=[
 {n:"Five Doors (Starter EP)",d:"Make this one first. Five tracks, 95 to 140 BPM, quiet to loud. All fit the studio as it is.",tr:[
  T("Still Water","chill",95,HARM,55,"He leadeth me beside the still waters. (Psalm 23:2, KJV)","Psalm 23 line as a whispered hook"),
  T("Neon Shepherd","synthwave",100,MAJ7,49,"City lights are calling, but I know the Shepherd's voice.","Story song, verse and chorus"),
  T("Fuego Santo","moomba",108,MINP,58.27,"Fuego santo, light it up. Holy fire, fill my cup.","Bilingual chant hook"),
  T("Open Door","deep",122,MIN7,46.25,"The door is open, come on in.","Breathy repeated phrase"),
  T("Breakthrough at 140","dubstep",140,MIN7,43.65,"Every wall comes down tonight.","Hook before the drop, instrumental drop")]},
 {n:"Psalm 150 Sessions (worship house)",d:"House built for movement and singing along. 118 to 128 BPM, deep to big room.",tr:[
  T("Timbrel","afro",120,MINP,55,"Praise him with the timbrel and dance. (Psalm 150:4, KJV)","Call and response chant"),
  T("Every Drum","tribal",124,MINP,49,"Every drum, every voice.","Chant, minimal words"),
  T("Morning Song","deep",122,MIN7,51.91,"They are new every morning. (Lamentations 3:23, KJV)","Soft repeated prayer"),
  T("Upper Room","house",124,MIN7,46.25,"Meet me in the upper room.","Gospel verse and chorus"),
  T("One Line","tech",125,MINP,43.65,"Be still, and know. (Psalm 46:10, KJV)","Spoken scripture one-liner"),
  T("Rise","prog",126,MAJ7,49,"Rise up, the night is over.","Anthem chorus in the breakdown"),
  T("Everything That Has Breath","bigroom",128,MIN7,55,"Let every thing that hath breath praise the Lord. (Psalm 150:6, KJV)","Shout hook before the drop")]},
 {n:"Equations of Light (trance and techno)",d:"One track per studio equation: each lead is played by its own equation. 124 to 138 BPM.",tr:[
  T("Heat","melotech",124,MIN7,55,"And God said, Let there be light. (Genesis 1:3, KJV)","Spoken: let there be light","heat"),
  T("Wave","melotech",124,MIN7,49,"","Instrumental","wave"),
  T("Swirl","techno",130,TETP,46.25,"Round and round, the light comes down.","One looped phrase","flow"),
  T("Burgers","techno",130,TETP,43.65,"","Instrumental","burg"),
  T("Chemical","trance",136,MIN7,51.91,"Light from light.","Breathy vocal in the breakdown","gs"),
  T("Soliton","trance",138,MAJ7,55,"","Instrumental","kdv"),
  T("Quantum","trance",138,MAJ7,58.27,"Every star was spoken into place.","Full sung breakdown","schr")]},
 {n:"Bass Testimony (dubstep and future bass)",d:"Half-time bass music at 140 BPM throughout, light to heavy. Room for full sung hooks.",tr:[
  T("Valley","melodub",140,MAJ7,49,"Through the valley I was carried.","Testimony verse, big chorus"),
  T("Chains Off","dubstep",140,MIN7,43.65,"Chains off, I'm free.","Hook before the drop"),
  T("Lightning","future",140,MAJ7,55,"Like lightning, light it up.","Chopped hook as the drop lead"),
  T("Holy Ground","trap",140,MINP,46.25,"This is holy ground.","Rap verse plus chant"),
  T("Weight","riddim",140,MIN7,41.2,"Lay it down.","Shouted one-liner"),
  T("Home","melodub",140,MAJ7,51.91,"Bring me home.","Worship chorus to close")]},
 {n:"Breakbeat Revival (jungle, drum and bass, garage)",d:"The fast lane, 130 to 174 BPM. Uses the Break kit and the 180 BPM range.",tr:[
  T("Two Step","garage",132,MIN7,49,"Step by step, I'm walking in the light.","R&B verse, chopped hook"),
  T("Breaks of Dawn","breaks",130,MIN7,55,"Joy cometh in the morning. (Psalm 30:5, KJV)","Spoken scripture"),
  T("Jericho","jungle",165,MINP,43.65,"Walls fall down.","MC chant"),
  T("Living Water","liquid",174,MAJ7,46.25,"Living water, flow through me.","Soulful sung worship"),
  T("Run the Race","dnb",174,MIN7,51.91,"Run with patience the race. (Hebrews 12:1, KJV)","Hebrews 12 hook")]}
];
/* build a studio setup for one plan track */
/* struck: opened from the Music Catalog, the equation leads play on piano so no note is held; the voice menu brings the equation back */
function setupOf(tr,struck){
 var o=ST.setupFor(tr.g);
 o.bpm=tr.bpm;o.rootHz=tr.hz;o.tun=tr.tun;
 var n=o.tracks.length,lead=o.tracks[n-3],voc=o.tracks[n-1];
 /* Equations of Light: the lead is played by the track's own equation */
 if(tr.eq&&lead){lead.voice="eq";lead.eq=tr.eq;lead.vol=Math.max(lead.vol,.45);if(struck){lead.voice="piano";lead.vol=.42}}
 if(voc&&voc.voice==="lyrics"){if(tr.hook)o.lyrText=tr.hook.replace(/\s*\([^)]*KJV\)\s*$/,"");else voc.vol=0}
 return o}
function load(pi,ti,noPlay){
 var pl=PLANS[pi],tr=pl.tr[ti],g=ST.genres[tr.g];
 try{MB.backup()}catch(e){}
 MB.applySetup(setupOf(tr,noPlay));
 var SM=ST.state;SM.genre=tr.g;SM.names=(g.scn||["Intro","Build","Drop","Breakdown"]).slice();
 SM.secs=g.map.map(function(s){return{n:s[0],sc:s[1],len:s[2]}});SM.sel=[0];
 try{localStorage.setItem("mbstudiomode1",JSON.stringify({on:SM.on,view:SM.view,genre:SM.genre,secs:SM.secs,names:SM.names}))}catch(e){}
 try{ST.paint()}catch(e){}
 try{var gs=$("#smGenre");if(gs)gs.value=tr.g}catch(e){}
 var m=$("#apMsg");if(m)m.textContent=tr.t+" loaded: "+g.n+", "+tr.bpm+" BPM. "+(tr.hook?"The hook is in the lyric lab; type your own words there.":"Instrumental: the lyric track is muted.")+" Press Play.";
 if(!noPlay)try{$("#play").click()}catch(e){}}
function info(){var v=$("#apPick").value.split("."),pl=PLANS[+v[0]],tr=pl.tr[+v[1]],g=ST.genres[tr.g];
 $("#apInfo").innerHTML='<b>'+esc(pl.n)+'</b>: '+esc(pl.d)+'<br><b>'+(+v[1]+1)+'. '+esc(tr.t)+'</b> · '+esc(g.n)+' · '+tr.bpm+' BPM · '+esc(tr.tun.replace(/ \(.*\)/,""))+(tr.eq?' · lead played by its own equation':'')+'<br>Lyric angle: '+esc(tr.a)+(tr.hook?'. Starter hook: “'+esc(tr.hook)+'”':'')}
function build(){
 var top=$("#smTop");if(!top)return;
 var box=document.createElement("div");box.id="apBox";box.className="apBox";
 var opts=PLANS.map(function(pl,pi){return'<optgroup label="'+esc(pl.n)+'">'+pl.tr.map(function(tr,ti){return'<option value="'+pi+'.'+ti+'">'+(ti+1)+'. '+esc(tr.t)+' · '+esc(ST.genres[tr.g].n)+' · '+tr.bpm+'</option>'}).join("")+'</optgroup>'}).join("");
 box.innerHTML='<div class="smHead"><b class="smBrand">Album plans</b><label class="smk">Track<select id="apPick">'+opts+'</select></label><button id="apLoad" class="pri" type="button">Load track</button><button id="apNext" type="button">Next track ▸</button></div>'+
  '<div class="smInfo" id="apInfo"></div><div class="smMsg" id="apMsg" aria-live="polite">Five album plans from the EDM guide, 30 tracks. Pick one and press Load track. Restore my setup brings your own setup back.</div>';
 var inf=$("#smInfo");if(inf&&inf.parentNode===top)top.insertBefore(box,inf.nextSibling);else top.appendChild(box);
 $("#apPick").onchange=info;
 $("#apLoad").onclick=function(){var v=$("#apPick").value.split(".");load(+v[0],+v[1])};
 $("#apNext").onclick=function(){var s=$("#apPick"),i=s.selectedIndex;if(i<s.options.length-1){s.selectedIndex=i+1;info();var v=s.value.split(".");load(+v[0],+v[1])}};
 info()}
var st=document.createElement("style");st.textContent=".apBox{margin:10px 0 6px;padding:8px 10px;border:1px solid var(--line,#ccc);border-radius:12px}.apBox .smInfo{margin-top:6px}";
document.head.appendChild(st);
build();
window.__mbAlbumPlans={plans:PLANS,setupOf:setupOf,load:load};
})();
