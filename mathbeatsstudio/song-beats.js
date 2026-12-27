/* Math Beats Studio: Song beats v1
   Pick a public domain tune and a genre. The genre's drums play, a piano plays the tune, a sub bass follows the
   tune's bass line on the genre's bass rhythm, and piano chords hold the harmony. Change the genre, the speed or
   the studio tempo and the tune follows.
   Only tunes published long ago (US public domain: published before 1931). The notes below were written by hand
   for this site from the original tunes, not copied from anyone's arrangement or recording.
   Chords are root, fifth and octave only; the lead carries the rest of the harmony.
   Lead: the main tempo keeper can be piano, guitar, electric piano, harp, marimba, synth pluck
   or music box. "Mix it up" keeps the piano for the intro, the last drop (and every second drop before it) and the outro and hands the tune to
   guitar, electric piano or harp in between, easing each new lead in over two bars so nothing jumps. */
(function(){
"use strict";
var MB=window.__mb,ST=window.__mbStudio;if(!MB||!MB.S||!MB.xmas||!ST)return;
var S=MB.S,X=MB.xmas,KEY="mbsongbeat1";
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function $(q){return document.querySelector(q)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* ---------- tunes ----------
   beat: beats in a bar. bpm: a natural speed. pick: pickup beats before the first full bar.
   chordBar: the bass line moves inside a bar (root, fifth), so chords change once per bar. */
var OWN={
 amazing:{id:"amazing",name:"Amazing Grace",by:"Tune New Britain, American, early 1800s (Southern Harmony, 1835). Words John Newton",bpm:84,beat:3,pick:1,
  parts:[{v:"v1",at:0,n:"D4:1 G4:2 B4:.5 G4:.5 B4:2 A4:1 G4:2 E4:1 D4:2 D4:1 G4:2 B4:.5 G4:.5 B4:2 A4:1 D5:3 D5:2 B4:1 D5:2 B4:.5 G4:.5 B4:2 A4:1 G4:2 E4:1 D4:2 D4:1 G4:2 B4:.5 G4:.5 B4:2 A4:1 G4:2"},
   {v:"bass",at:1,n:"G2:3 G2:3 C3:3 G2:3 G2:3 D3:3 D3:3 D3:3 G2:3 G2:3 C3:3 G2:3 G2:3 D3:3 G2:2"}]},
 ode:{id:"ode",name:"Ode to Joy",by:"Ludwig van Beethoven, Symphony No. 9, 1824",bpm:120,beat:4,pick:0,
  parts:[{v:"v1",at:0,n:"F#4:1 F#4:1 G4:1 A4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 D4:1 E4:1 F#4:1 F#4:1.5 E4:.5 E4:2 F#4:1 F#4:1 G4:1 A4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 D4:1 E4:1 F#4:1 E4:1.5 D4:.5 D4:2 E4:1 E4:1 F#4:1 D4:1 E4:1 F#4:.5 G4:.5 F#4:1 D4:1 E4:1 F#4:.5 G4:.5 F#4:1 E4:1 D4:1 E4:1 A3:2 F#4:1 F#4:1 G4:1 A4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 D4:1 E4:1 F#4:1 E4:1.5 D4:.5 D4:2"},
   {v:"bass",at:0,n:"D3:4 A2:4 D3:4 D3:2 A2:2 D3:4 A2:4 D3:4 A2:2 D3:2 A2:2 D3:2 A2:2 D3:2 A2:4 D3:2 A2:2 D3:4 A2:4 D3:4 A2:2 D3:2"}]},
 green:{id:"green",name:"Greensleeves",by:"English traditional tune, registered in London in 1580",bpm:96,beat:3,pick:1,
  parts:[{v:"v1",at:0,n:"A4:1 C5:2 D5:1 E5:1.5 F5:.5 E5:1 D5:2 B4:1 G4:1.5 A4:.5 B4:1 C5:2 A4:1 A4:1.5 G#4:.5 A4:1 B4:2 G#4:1 E4:2 A4:1 C5:2 D5:1 E5:1.5 F5:.5 E5:1 D5:2 B4:1 G4:1.5 A4:.5 B4:1 C5:1.5 B4:.5 A4:1 G#4:1.5 F#4:.5 G#4:1 A4:3 G5:3 G5:1.5 F#5:.5 E5:1 D5:2 B4:1 G4:1.5 A4:.5 B4:1 C5:2 A4:1 A4:1.5 G#4:.5 A4:1 B4:2 G#4:1 E4:3 G5:3 G5:1.5 F#5:.5 E5:1 D5:2 B4:1 G4:1.5 A4:.5 B4:1 C5:1.5 B4:.5 A4:1 G#4:1.5 F#4:.5 G#4:1 A4:2"},
   {v:"bass",at:1,n:"A2:3 C3:3 G2:3 E2:3 A2:3 E2:3 E2:3 E2:3 A2:3 C3:3 G2:3 E2:3 A2:3 E2:3 A2:3 C3:3 C3:3 G2:3 E2:3 A2:3 E2:3 E2:3 E2:3 C3:3 C3:3 G2:3 E2:3 A2:3 E2:3 A2:2"}]},
 elise:{id:"elise",name:"Für Elise (opening)",by:"Ludwig van Beethoven, 1810, first printed 1867",bpm:132,beat:3,pick:1,unit:"eighth",
  parts:[{v:"v1",at:0,n:"E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1 r:.5 C4:.5 E4:.5 A4:.5 B4:1 r:.5 E4:.5 G#4:.5 B4:.5 C5:1 r:.5 E4:.5 E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1 r:.5 C4:.5 E4:.5 A4:.5 B4:1 r:.5 E4:.5 C5:.5 B4:.5 A4:2"},
   {v:"bass",at:1,n:"E2:3 A2:3 E2:3 A2:3 E2:3 A2:3 E2:3 A2:2"}]}
};
var LIST=[
 {id:"canon",x:"canon",pick:0,chordBar:false},
 {id:"silent",x:"silent",pick:0,chordBar:false},
 {id:"amazing"},
 {id:"ode",chordBar:false},
 {id:"joy",x:"joy",pick:0,chordBar:true},
 {id:"green"},
 {id:"elise"},
 {id:"jingle",x:"jingle",pick:0,chordBar:true},
 {id:"deck",x:"deck",pick:0,chordBar:true}
];
/* more tunes come from song-beats-tunes.js, sorted into groups for the menu */
var MORE=window.__mbMoreTunes||{tunes:[],groups:[],oldGroups:{}};
MORE.tunes.forEach(function(t){OWN[t.id]=t;LIST.push({id:t.id,pick:t.pick,chordBar:!!t.chordBar,group:t.group})});
var SONGS=LIST.map(function(e){var s=e.x?X.byId(e.x):OWN[e.id];
 return{id:e.id,src:s,name:s.name,by:s.by,bpm:s.bpm,beat:s.beat,pick:e.pick!==undefined?e.pick:(s.pick||0),chordBar:e.chordBar!==undefined?!!e.chordBar:false,group:e.group||(MORE.oldGroups||{})[e.id]||""}});
function songOptions(){var gs=(MORE.groups||[]).slice(),h="";SONGS.forEach(function(s){if(s.group&&gs.indexOf(s.group)<0)gs.push(s.group)});
 if(!gs.length)return SONGS.map(function(s){return'<option value="'+s.id+'">'+esc(s.name)+"</option>"}).join("");
 gs.forEach(function(g){var a=SONGS.filter(function(s){return s.group===g});if(!a.length)return;h+='<optgroup label="'+esc(g)+'">'+a.map(function(s){return'<option value="'+s.id+'">'+esc(s.name)+"</option>"}).join("")+"</optgroup>"});
 SONGS.forEach(function(s){if(!s.group)h+='<option value="'+s.id+'">'+esc(s.name)+"</option>"});return h}
function songById(id){for(var i=0;i<SONGS.length;i++)if(SONGS[i].id===id)return SONGS[i];return SONGS[0]}

/* ---------- state ---------- */
var SB={on:false,song:"canon",genre:"house",speed:"auto",idx:null,k:1,form:null,lead:"mix",plan:null};
(function(){var j=lsGet(KEY);if(!j)return;try{var o=JSON.parse(j);if(o&&typeof o==="object"){SB.on=!!o.on;if(o.song)SB.song=o.song;if(o.genre&&ST.genres[o.genre])SB.genre=o.genre;if(o.speed)SB.speed=o.speed;if(o.idx)SB.idx=o.idx;if(o.k)SB.k=o.k;if(o.form)SB.form=o.form;if(o.lead)SB.lead=o.lead;SB.four=!!o.four;if(Array.isArray(o.plan))SB.plan=o.plan}}catch(e){}})();
function persist(){lsSet(KEY,JSON.stringify({on:SB.on,song:SB.song,genre:SB.genre,speed:SB.speed,idx:SB.idx,k:SB.k,form:SB.form,lead:SB.lead,plan:SB.plan,four:SB.four?1:0}))}

/* ---------- lead (the main tempo keeper) ---------- */
var K=MB.keepers||{piano:{n:"Piano",f:MB.voices.piano,roll:.004}};
if(SB.lead!=="mix"&&!K[SB.lead])SB.lead="mix";
/* mix: piano opens, carries the last drop and closes; neighbours in between are soft plucked or struck sounds */
var MIXV=["guitar","epiano","harp","epiano","guitar"],MIXSC={0:"piano",3:"guitar",1:"epiano",2:"piano"};
/* a starter can bring its own set of leads for "Mix it up" (harmonica, fiddle, banjo...) and one part of its own that follows the tune's chords */
function own(g){var q=ST.genres[g];return q&&q.sbLead&&K[q.sbLead[0]]?q.sbLead.filter(function(v){return K[v]}):null}
function colorOf(g){var q=ST.genres[g];return q&&q.sbColor||null}
function planFor(secs,g){var L=own(g===undefined?SB.genre:g);if(L)return secs.map(function(q,i){return i===0||i===secs.length-1?L[0]:L[(i-1)%L.length]});
 var n=secs.length,last=-1,k=0,drops=[];secs.forEach(function(q,i){if(q[1]===2){last=i;drops.push(i)}});
 /* the last drop and every second drop before it go back to the piano, so a long song hears it every few minutes */
 var pd={};drops.forEach(function(i,j){if((drops.length-1-j)%2===0)pd[i]=1});
 var pl=secs.map(function(q,i){return(i===0||i===n-1||pd[i])?"piano":MIXV[(k++)%MIXV.length]});
 if(k===0&&last>0&&last<n-1)pl[last]="guitar";return pl.map(function(v){return K[v]?v:"piano"})}
function leadName(v){return v==="mix"?"Mix it up":K[v]?K[v].n:"Piano"}
/* where the beat is: song section number, bar inside it, its length */
function where(scene,gbar){if(!S.songOn)return{k:-1,sc:scene,b:0,len:0};
 var L=S.song.filter(function(e){return e.sc>=0}),tot=0;L.forEach(function(e){tot+=e.len});if(tot<=0)return{k:-1,sc:scene,b:0,len:0};
 var gb=gbar%tot,acc=0;for(var i=0;i<L.length;i++){if(gb<acc+L[i].len)return{k:i,n:L.length,sc:L[i].sc,b:gb-acc,len:L[i].len};acc+=L[i].len}
 return{k:-1,sc:scene,b:0,len:0}}
function voiceAt(w,ti){if(SB.lead!=="mix"){var v=S.tracks[ti].voice;return K[v]?v:"piano"}
 if(SB.plan&&w.k>=0&&SB.plan.length===w.n)return SB.plan[w.k];var L=own(SB.genre),m=L?L[w.sc%L.length]:MIXSC[w.sc];return K[m]?m:"piano"}
/* ease a new lead in: first bar softer, second nearly full; the last bar of a long section dips a little */
function ease(w,v){if(SB.lead!=="mix"||w.k<0)return 1;var prev=w.k>0&&SB.plan?SB.plan[w.k-1]:null,next=SB.plan&&w.k+1<w.n?SB.plan[w.k+1]:null;
 var f=1;if(prev!==v){if(w.b===0)f=.78;else if(w.b===1)f=.9}if(next&&next!==v&&w.len>=4&&w.b===w.len-1)f=Math.min(f,.9);return f}

/* timing of the current feel: steps per beat and beats per bar */
function spb(){return S.feel==="tri"?3:4}
function bpbar(){return S.feel==="three"?3:4}

/* tune prepared for one speed: every note placed in drum beats (dp), measured from the first full bar */
/* four: a waltz played in four, the first beat of each bar held twice as long, the way the reggae, EDM, hip hop and grunge versions play it */
function F4(x){var b=Math.floor(x/3+1e-9),y=x-3*b;return 4*b+(y<1?2*y:y+1)}
function U4(x){var b=Math.floor(x/4+1e-9),y=x-4*b;return 3*b+(y<2?y/2:y-1)}
function four(sg){return SB.four&&sg.beat===3}
var cache={key:"",mel:[],bass:[],len:0,Lb:1};
function prep(){
 var sg=songById(SB.song),k=SB.k||1,bp=bpbar(),q4=four(sg),key=sg.id+"|"+k+"|"+bp+"|"+(q4?4:0);if(cache.key===key)return cache;
 var ev=X.events(sg.src),L=X.len(sg.src),mel=[],bass=[];
 ev.forEach(function(e){var a=e.t-sg.pick,o={dp:(q4?F4(a):a)*k,dd:(q4?F4(a+e.d)-F4(a):e.d)*k,m:e.m,t:e.t};if(e.v==="bass")bass.push(o);else mel.push(o)});
 bass.sort(function(a,b){return a.t-b.t});
 cache={key:key,sg:sg,mel:mel,bass:bass,len:L,Lb:Math.max(1,Math.ceil((L-sg.pick)*(q4?4/3:1)*k/bp-1e-6)),k:k,bp:bp,q4:q4};return cache}
function bassAtSongBeat(c,sb){var r=c.bass.length?c.bass[0].m:null;for(var i=0;i<c.bass.length;i++){if(c.bass[i].t<=sb+1e-6)r=c.bass[i].m;else break}return r}
function chordRoot(c,rel){var sg=c.sg,sb=(c.q4?U4(rel/c.k):rel/c.k)+sg.pick;if(sg.chordBar)sb=sg.pick+Math.floor((sb-sg.pick)/sg.beat+1e-6)*sg.beat;return bassAtSongBeat(c,sb)}
function hz(m){return 440*Math.pow(2,(m-69)/12)}

/* song tracks still where we put them? */
/* Song beats on: the studio holds equation swells flat and softens timpani */
window.__mbSongActive=function(){try{return valid()}catch(e){return false}};
function valid(){var ix=SB.idx;if(!SB.on||!ix)return false;var T=S.tracks;
 return T[ix.mel]&&K[T[ix.mel].voice]&&T[ix.chord]&&K[T[ix.chord].voice]&&T[ix.bass]&&T[ix.bass].voice==="sub"}
function audible(i){var any=S.tracks.some(function(t){return t.solo});var t=S.tracks[i];return any?t.solo:!t.mute&&!t.quiet}
function row(scene,i){var r=S.scenes[scene]&&S.scenes[scene][i];return r&&r.on?r:null}

/* ---------- the hook: called by the studio for every step, live and when saving audio ---------- */
window.__mbSong=function(step,t,scene,gbar,s16){
 if(!valid())return null;
 var V=MB.voices,c=prep(),sp=spb(),bp=c.bp,beatSec=60/S.bpm,w=1/sp,ix=SB.idx,out=[];
 if(bp!==bpbar())return null;
 var intro=0,passes=1e9,gb=gbar;
 if(S.songOn){var tot=0;S.song.forEach(function(e){if(e.sc>=0)tot+=e.len});if(tot<=0)return null;gb=gbar%tot;var f=SB.form||{intro:4,passes:3};intro=f.intro;passes=f.passes}
 else gb=gbar%c.Lb;
 var X0=(gb-intro)*bp+s16/sp,pass=c.Lb*bp,W=where(scene,gbar);
 /* melody */
 var mr=row(scene,ix.mel);
 if(mr&&audible(ix.mel)&&S.tracks[ix.mel].gain){var j0=Math.floor(X0/pass),lv=voiceAt(W,ix.mel),lf=K[lv].f,le=ease(W,lv);
  [j0,j0+1].forEach(function(j){if(j<0||j>=passes)return;var rel=X0-j*pass;
   c.mel.forEach(function(e){if(e.dp>=rel-1e-6&&e.dp<rel+w-1e-6){var tt=t+(e.dp-rel)*beatSec,dur=Math.max(.12,e.dd*beatSec*.96),v=.5+(Math.abs(e.dp%bp)<1e-6?.12:0)+(mr.c===1?-.1:0);
    lf(S.tracks[ix.mel],tt,hz(e.m),v*le,dur);out.push({i:ix.mel,f:hz(e.m)})}})})}
 /* bass and chords need a place in the tune */
 var jb=Math.floor(X0/pass),relb;
 if(X0<0)relb=0;else if(jb>=passes)relb=pass-1e-3;else relb=X0-jb*pass;
 var root=chordRoot(c,relb);if(root===null)return out;
 var br=row(scene,ix.bass);
 if(br&&audible(ix.bass)&&S.tracks[ix.bass].gain){var bm=root;while(bm>40)bm-=12;while(bm<28)bm+=12;
  var hit=false;if(br.c===1)hit=(s16===0);else{var rh=SB.rhythm||[0,-1,-1,-1,-1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,-1];hit=rh[s16]>=0}
  if(hit){V.sub(S.tracks[ix.bass],t,hz(bm),.4,0,br.c===1?beatSec*.9:beatSec/2);out.push({i:ix.bass,f:hz(bm)})}}
 /* the starter's own part: a banjo roll, wah chops, a train. Root, fifth and octaves only, so it fits every tune */
 var cq=colorOf(SB.genre),kr=ix.col!==undefined&&cq&&S.tracks[ix.col]&&S.tracks[ix.col].voice===cq[0]?row(scene,ix.col):null;
 if(kr&&audible(ix.col)&&S.tracks[ix.col].gain){var cd="0123456789".indexOf(cq[1].charAt(s16));
  if(cd>=0&&cq[1].charAt(s16)){var kt=S.tracks[ix.col],km=root;while(km>59)km-=12;while(km<48)km+=12;km+={0:0,2:7,4:12,7:19}[cd]||0;
   if(K[cq[0]])K[cq[0]].f(kt,t,hz(km),s16%sp===0?.62:.5,beatSec*(cq[0]==="wahgtr"?.9:.5));else MB.ext.SMV[cq[0]]({gain:kt.gain,oct:2,eq:kt.eq,voice:kt.voice,rx:[1,1.5,2]},t,hz(km),.6,0,beatSec/sp);out.push({i:ix.col,f:hz(km)})}}
 var cr=row(scene,ix.chord);
 if(cr&&audible(ix.chord)&&S.tracks[ix.chord].gain){var cm=root;while(cm>59)cm-=12;while(cm<48)cm+=12;
  var held=cr.c===1,go=held?(s16===0||(bp===4&&s16===2*sp)):(s16%sp===Math.floor(sp/2));
  if(go){var cv=voiceAt(W,ix.chord),ck=K[cv],dur=held?beatSec*(bp===4?2:bp)*.98:beatSec*.32,vv=(held?.34:.3)*ease(W,cv);[cm,cm+7,cm+12].forEach(function(m,q){ck.f(S.tracks[ix.chord],t+q*ck.roll,hz(m),vv,dur)});out.push({i:ix.chord,f:hz(cm)})}}
 return out};

/* ---------- build a setup: the genre's drums + piano tune + sub bass + piano chords ---------- */
var DRUM={kick:1,clap:1,hat:1,perc:1,sticks:1,bell:1,brk:1,jazzkit:1,traphat:1,hkick:1,dmach:1,beatbox:1,dubsnare:1};/* the drum machine, beatbox and dub snare joined Dec 22, 2026: before that, tunes over hip hop, live band and reggae had no drums */
var LOWS={sub:1,bass:1,ebass:1,slap:1,rgbass:1};
function autoK(sg,drumBpm){var best=1,bd=1e9;[.5,1,2].forEach(function(k){var d=Math.abs(Math.log(drumBpm/k/sg.bpm));if(d<bd-1e-9){bd=d;best=k}});return best}
function buildSetup(songId,genre,speed,lead,fit){
 lead=lead==="mix"||K[lead]?lead:"mix";var ol=own(genre),tv=lead==="mix"?ol?ol[0]:"piano":lead;
 var sg=songById(songId),o=ST.setupFor(genre),keep=[],bassRh=null;
 o.tracks.forEach(function(tr,i){if(DRUM[tr.voice])keep.push(i);else if(!bassRh&&LOWS[tr.voice]){var cl=tr.clips[0];if(cl&&cl.some(function(v){return v>=0}))bassRh=cl.slice()}});
 var tracks=keep.map(function(i){return o.tracks[i]}),scenes=o.scenes.map(function(r){return keep.map(function(i){return r[i]})});
 var rest=function(){var a=[];for(var i=0;i<16;i++)a.push(-1);return a},none=function(){return[rest(),rest(),rest(),rest()]};
 /* a three-beat tune on a four-beat genre: the genre's drums were made for 4 beats a bar, and cutting them to 3 left a
    second, off-time beat under the tune. Give them a waltz shape instead: kick on 1, clap on 2 and 3, hats kept, bass on 1. */
 var q4=!!(fit&&fit.four&&sg.beat===3);
 if(sg.beat===3&&!q4&&o.feel!=="three"&&o.feel!=="tri"){
  var hit1=function(c){for(var q=0;q<c.length;q++)if(c[q]>=0)return c[q];return -1};
  tracks.forEach(function(tr){tr.clips=tr.clips.map(function(c){var v=hit1(c),n=rest();if(v<0)return n;
   if(tr.voice==="kick"||tr.voice==="hkick"){n[0]=v}
   else if(tr.voice==="clap"){n[4]=v;n[8]=v}
   else{for(var q=0;q<12;q++)n[q]=c[q]}
   return n})});
  bassRh=rest();bassRh[0]=0}
 var ix={mel:tracks.length,chord:tracks.length+1,bass:tracks.length+2};
 tracks.push({eq:"wave",voice:tv,oct:2,vol:.72,clips:none()});
 tracks.push({eq:"heat",voice:fit&&fit.chords&&K[fit.chords]?fit.chords:tv,oct:2,vol:.5,clips:none()});
 tracks.push({eq:"kdv",voice:"sub",oct:0,vol:.22,clips:none()});
 var clr=colorOf(genre);if(clr){ix.col=tracks.length;tracks.push({eq:"wave",voice:clr[0],oct:clr[2],vol:clr[3],clips:none()})}
 /* scene 0 intro/outro: chords held. 1 build: tune + stabs. 2 drop: tune + stabs + bass on the genre rhythm. 3 breakdown: tune + held chords + one bass note a bar */
 var want=[{chord:1},{mel:0,chord:0},{mel:0,chord:0,bass:0},{mel:1,chord:1,bass:1}];
 scenes.forEach(function(r,sc){["mel","chord","bass"].forEach(function(n){var w=want[sc]&&want[sc][n];r.push(w!==undefined?{c:w,on:true}:{c:0,on:false})});if(clr)r.push({c:0,on:sc!==0})});
 var feel=o.feel||"straight";if(sg.beat===3&&!q4)feel="three";else if(feel==="three")feel="straight";
 if(fit&&fit.bpm)o.bpm=fit.bpm;var drumBpm=o.bpm,k=fit&&fit.k?fit.k:autoK(sg,drumBpm);if(speed==="slow")k*=2;else if(speed==="fast")k/=2;
 var bp=feel==="three"?3:4,Lb=Math.max(1,Math.ceil((X.len(sg.src)-sg.pick)*(q4?4/3:1)*k/bp-1e-6)),passSec=Lb*bp*60/drumBpm;
 /* the tune plays 3 times (verse, build, drop); a long slow tune plays fewer times so a song stays under about 6 minutes */
 var passes=passSec*3<=330?3:passSec*2<=360?2:1;if(passes===3&&passSec*3<75)passes=Math.min(8,Math.ceil(75/passSec));var form={intro:4,passes:passes},secs=[["Intro",0,4]],pl=passes>=3?[["Verse",3],["Build",1],["Drop",2]]:passes===2?[["Verse",3],["Drop",2]]:[["Drop",2]];for(var xi=3;xi<passes;xi++)pl.push(xi%2?["Verse 2",3]:["Drop 2",2]);
 pl.forEach(function(q){secs.push([q[0],q[1],Lb])});secs.push(["Outro",0,4]);
 o.tracks=tracks;o.scenes=scenes;o.feel=feel;delete o.lyrText;
 o.song=secs.map(function(q){return{sc:q[1],len:q[2]}});o.songOn=true;o.scene=0;
 return{o:o,ix:ix,k:k,form:form,rhythm:bassRh,Lb:Lb,sg:sg,secs:secs,lead:lead,plan:lead==="mix"?planFor(secs,genre):null}}

/* other loads switch song beats off */
var rawApply=MB.applySetup;
MB.applySetup=function(o){if(!MB._sbLoading){SB.on=false;persist();paintInfo()}return rawApply.apply(this,arguments)};

/* fit: open it the way a recording plays it: {bpm, k, four, chords} */
function load(songId,genre,speed,noPlay,lead,fit){
 var b=buildSetup(songId,genre,speed,lead===undefined?SB.lead:lead,fit);SB.four=!!(fit&&fit.four);
 SB.lead=b.lead;SB.plan=b.plan;try{$("#sbLead").value=SB.lead}catch(e){}
 SB.song=songId;SB.genre=genre;SB.speed=speed;SB.idx=b.ix;SB.k=b.k;SB.form=b.form;SB.rhythm=b.rhythm;SB.on=true;cache.key="";
 MB._sbLoading=true;try{rawApply(b.o)}finally{MB._sbLoading=false}
 try{var SM=ST.state;SM.genre=genre;SM.secs=b.secs.map(function(q){return{n:q[0],sc:q[1],len:q[2]}});SM.sel=[0];ST.paint()}catch(e){}
 persist();paintInfo();try{if(window.__mbNow)window.__mbNow.mark({src:"song"})}catch(e){}
 if(!noPlay)try{MB.start()}catch(e){}
 return b}

/* change the lead while it plays: no reload, the next note uses the new lead */
function setLead(v){if(v!=="mix"&&!K[v])v="mix";SB.lead=v;var ix=SB.idx;
 if(SB.on&&ix&&S.tracks[ix.mel]&&S.tracks[ix.chord]){var ol=own(SB.genre),tv=v==="mix"?ol?ol[0]:"piano":v;S.tracks[ix.mel].voice=tv;S.tracks[ix.chord].voice=tv;
  try{var SM=ST.state;SB.plan=v==="mix"&&SM.secs?planFor(SM.secs.map(function(q){return[q.n,q.sc,q.len]})):null}catch(e){SB.plan=null}
  try{MB.build()}catch(e){}}
 persist();paintInfo()}

/* ---------- card ---------- */
function speedName(v){return v==="slow"?"slow (half speed)":v==="fast"?"fast (double speed)":"fit to the beat"}
function mixLine(){if(!SB.plan||!S.songOn)return"piano comes back a few times";var SM=ST.state||{},nm=SM.secs||[];
 return SB.plan.map(function(v,i){return(nm[i]&&nm[i].n?nm[i].n:"part "+(i+1))+" "+leadName(v).toLowerCase()}).join(", ")}
function paintInfo(){var el=$("#sbInfo");if(!el)return;var sg=songById(SB.song),G=ST.genres[SB.genre];
 if(SB.on&&valid()){var c=prep(),f=SB.form||{passes:3};el.innerHTML="<b>"+esc(sg.name)+"</b> over <b>"+esc(G?G.n:SB.genre)+"</b>, "+S.bpm+" BPM, tune "+esc(speedName(SB.speed))+". Intro, then the tune "+(f.passes>3?f.passes+" times (verse, build, drops)":f.passes===3?"3 times (verse, build, drop)":f.passes===2?"twice (verse, drop)":"once")+", then an outro: "+(8+f.passes*c.Lb)+" bars. Lead: "+(SB.lead==="mix"?"mix it up ("+mixLine()+")":esc(leadName(SB.lead)))+". <span class='smDim'>"+esc(sg.by)+".</span>"}
 else el.innerHTML="Pick a song and a genre, then press <b>Load song beat</b>. Change the genre or speed any time and load again. The tempo slider slows the whole beat. <span class='smDim'>Songs here are old enough to be public domain, or new originals made for this site, all written out by hand.</span>"}
function card(){
 var d=document.createElement("section");d.id="sbCard";d.className="sbCard";d.setAttribute("aria-label","Song beats");
 var gk=Object.keys(ST.genres),gh="",fam="";gk.forEach(function(k){var g=ST.genres[k];if(g.f!==fam){if(fam)gh+="</optgroup>";fam=g.f;gh+='<optgroup label="'+esc(fam)+'">'}gh+='<option value="'+k+'">'+esc(g.n)+" · "+g.bpm+"</option>"});gh+="</optgroup>";
 d.innerHTML='<div class="sbHead"><b class="sbBrand">Song beats</b>'+
  '<label class="sbk">Song<select id="sbSong">'+songOptions()+'</select></label>'+
  '<label class="sbk">Genre<select id="sbGenre">'+gh+'</select></label>'+
  '<label class="sbk">Tune speed<select id="sbSpeed"><option value="auto">Fit to the beat</option><option value="slow">Slow (half speed)</option><option value="fast">Fast (double speed)</option></select></label>'+
  '<label class="sbk">Lead<select id="sbLead"><option value="mix">Mix it up</option>'+Object.keys(K).map(function(k){return'<option value="'+k+'">'+esc(K[k].n)+"</option>"}).join("")+'</select></label>'+
  '<button id="sbLoad" class="pri" type="button">&#9654; Load song beat</button><button id="sbOff" type="button">Tune off</button></div>'+
  '<div class="sbInfo" id="sbInfo"></div>';
 var anchor=$("#smTop")||$("#demoCard");if(!anchor)return;
 if(anchor.id==="smTop")anchor.parentNode.insertBefore(d,anchor.nextSibling);else anchor.parentNode.insertBefore(d,anchor);
 $("#sbSong").value=SB.song;$("#sbGenre").value=SB.genre;$("#sbSpeed").value=SB.speed;$("#sbLead").value=SB.lead;
 $("#sbLead").onchange=function(){setLead(this.value)};
 $("#sbLoad").onclick=function(){load($("#sbSong").value,$("#sbGenre").value,$("#sbSpeed").value,false,$("#sbLead").value)};
 $("#sbOff").onclick=function(){SB.on=false;persist();paintInfo();try{MB.msg("Tune off. The drums keep going; load a song beat to bring a tune back.")}catch(e){}};
 paintInfo()}
var css=document.createElement("style");
css.textContent='.sbCard{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;margin:0 0 8px}'+
 '.sbHead{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end}'+
 '.sbBrand{font:700 17px Cambria,Georgia,serif;color:var(--gold,#9a6b00);margin-right:6px;align-self:center}'+
 '.sbk{display:flex;flex-direction:column;font-size:12px;color:var(--mute);gap:2px}'+
 '.sbk select{min-height:40px;max-width:100%}'+
 '#sbLoad,#sbOff{min-height:40px}'+
 '.sbInfo{font-size:13px;color:var(--ink);margin-top:8px;line-height:1.35}';
document.head.appendChild(css);
card();
window.__mbSongBeats={songs:SONGS,load:load,buildSetup:buildSetup,state:SB,prep:prep,setLead:setLead,planFor:planFor};
})();
