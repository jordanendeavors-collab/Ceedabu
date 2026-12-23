/* Math Beats Studio: mixes, your own drops, your own beats on top (added Dec 22, 2026)
   1. Mix buttons reshape whatever is open: slow start, hard drop, big beats, long build, breakdown, straight in.
      A mix never rewrites your tracks or the song map. It sits on top while the song plays, so the tune, the key and
      every edit stay, mixes stack, and one tap takes them all off again.
   2. Your own drops: pick a bar (or tap Drop it while it plays) and the song builds into a drop there.
   3. Your own beats: tap pads in time and the hits land on tracks of your own, which you can edit like any other.
   What it keeps: S.mix, saved with the beat. A beat saved before this has no S.mix and plays exactly as it did.
   Runs on top of studio.html through window.__mb, after studio-songs.js. studio.html asks __mbMix which scene a bar
   plays and which tracks rest. Every sound is made here from tones and noise. Offline, no outside files.
   Nothing here is held: each drum layer is a short hit, and nothing sounds until a mix, a drop or a pad is tapped. */
(function(){
"use strict";
var MB=window.__mb,X=MB&&MB.ext,ST=window.__mbStudio;if(!MB||!X||!ST||!MB.S)return;
var S=MB.S;
function $(q){return document.querySelector(q)}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function copy(o){return JSON.parse(JSON.stringify(o))}
function fmt(s){var m=Math.floor(s/60),x=Math.round(s%60);if(x===60){m++;x=0}return m+":"+(x<10?"0":"")+x}

var MIX={
 slow:{n:"Slow start",d:"Opens slow and bare, then climbs to full speed"},
 hard:{n:"Hard drop",d:"Drum roll, a beat of silence, then it slams in"},
 big:{n:"Big beats",d:"Heavier kick and snare in the full parts"},
 "long":{n:"Long build",d:"Up to 16 bars of rising drums before each drop"},
 brk:{n:"Breakdown",d:"The drums fall away mid-song, then come back"},
 full:{n:"Straight in",d:"The whole band from the very first bar"}};
var ORDER=["slow","hard","big","long","brk","full"];
var DROPS={hard:{n:"Hard drop"},big:{n:"Big beats drop"},bass:{n:"Drums and bass first"},fake:{n:"Fake-out, then drop"}};
var DORD=["hard","big","bass","fake"],MAXD=8;

/* ================= what each track is ================= */
var KICK={kick:1,hkick:1},HATS={hat:1,traphat:1},KIT={clap:1,brk:1,jazzkit:1,dmach:1,beatbox:1,dubsnare:1,perc:1,timp:1,ohit:1,sticks:1,bell:1,scratch:1,siren:1,vinyl:1},
 LOW={sub:1,bass:1,ebass:1,slap:1,rgbass:1,b808:1,upright:1,humbass:1},KIT0={brk:1,dmach:1,beatbox:1,jazzkit:1};
var K=1,B=2,D=4,H=8,M=16;
function kindOf(tr){var v=tr.voice;return KICK[v]?K:LOW[v]?B:HATS[v]?H:KIT[v]?D:M}
/* a snare-like hit in this track's pattern: where the backbeat sits */
function snareAt(tr,v){return tr.voice==="clap"||tr.voice==="dubsnare"||(tr.voice==="dmach"&&(v===1||v===2||v===6||v===7))||(tr.voice==="brk"&&v===2)||(tr.voice==="beatbox"&&v===2)}
function sb(){var q=window.__mbSongBeats;return q&&q.state&&q.state.on&&window.__mbSongActive&&window.__mbSongActive()?q.state:null}
function heard(i){var t=S.tracks[i];return S.tracks.some(function(q){return q.solo})?!!t.solo:!t.mute&&!t.quiet}
function notes(p){return!!p&&p.some(function(v){return v>=0})}
function clipOf(tr,sc,g){if(sc.rel&&MB.clipAt)return MB.clipAt(tr,sc,g);if(sc.seq&&sc.seq.length){var c=sc.seq[g%sc.seq.length];return c<0?null:tr.clips[c]||null}return tr.clips[sc.c]}
/* does this scene have anything of these kinds to play? */
function has(s,mask){var row=S.scenes[s],q=sb();if(!row)return false;return S.tracks.some(function(t,i){var r=row[i];if(!r||!r.on||!heard(i)||!(kindOf(t)&mask)||mine(t))return false;
 if(q&&q.idx&&(i===q.idx.mel||i===q.idx.chord||i===q.idx.bass))return true;
 return r.seq?r.seq.some(function(c){return c>=0&&notes(t.clips[c])}):notes(t.clips[r.c])})}
function mine(t){return t.ro==="mine"}

/* ================= the plan: what every bar of the song does ================= */
function live(){return S.song.filter(function(e){return e.sc>=0})}
function total(){return live().reduce(function(a,e){return a+e.len},0)}
function on(k){return!!(S.mix&&S.mix.on&&S.mix.on[k])}
function drops(){return S.mix&&S.mix.dr||[]}
function needsSong(){return drops().length>0||ORDER.some(function(k){return k!=="big"&&on(k)})}
function active(){return!!S.mix&&(drops().length>0||ORDER.some(on))}
function twelve(){return S.feel==="tri"||S.feel==="three"}
function steps(){return twelve()?12:16}
function beat(){return S.feel==="tri"?3:4}
/* the full-band scene: scene 3 of every starter and song here; the busiest one if that is empty */
function fullScene(){if(has(2,K|B|D|H|M))return 2;var best=2,n=0;S.scenes.forEach(function(r,s){var c=0;r.forEach(function(q,i){if(q&&q.on&&S.tracks[i]&&heard(i))c++});if(c>n){n=c;best=s}});return best}
var pk="",pv=null;
function planKey(){return JSON.stringify([S.mix.on,S.mix.dr,S.song,S.feel,S.scenes.map(function(r){return r.map(function(q){return q&&q.on?1:0}).join("")}),S.tracks.map(function(t,i){return t.voice+(heard(i)?1:0)}),!!sb()])}
function plan(){if(!active()||!S.songOn)return null;var k=planKey();if(k!==pk){pk=k;pv=make()}return pv}
function make(){
 var L=live(),F=fullScene(),bars=[],q=sb();
 L.forEach(function(e,i){for(var b=0;b<e.len;b++)bars.push({sc:e.sc,s0:e.sc,sec:i,mask:0,roll:0,lvl:0,cut:0,hit:0,rise:0,big:0,slam:0,fill:0,own:0})});
 var N=bars.length;if(!N)return{bars:bars,drops:[],F:F,at:{}};var at={};
 if(on("full")){var s0=bars[0].sec;bars.forEach(function(b){if(b.sec===s0){b.sc=F;b.own=1}else if(b.sec===s0+1)b.own=b.own||(bars.filter(function(x){return x.sec===s0+1})[0]===b?1:0)});bars[0].hit=1;at.full=[0]}
 /* where the song's own drops are: the full band coming in after something smaller */
 var nat=[];for(var b=1;b<N;b++)if(bars[b].sc===F&&bars[b-1].sc!==F)nat.push(b);
 if(!nat.length&&(on("hard")||on("long"))){var mid=Math.max(1,Math.min(N-1,Math.round(N/2/4)*4));nat.push(mid);for(b=mid;b<Math.min(N,mid+8);b++)bars[b].sc=F}
 function avail(d){var n=0;while(d-1-n>=0&&bars[d-1-n].sc!==F)n++;return n||Math.min(2,d)}
 /* slow start: bare and slow, the band comes in a layer at a time */
 var first=nat.length&&bars[0].sc!==F?nat[0]:Math.max(1,Math.min(8,Math.floor(N/4)||1));
 if(on("slow")){at.slow=[0];var tuneSc=!q&&has(3,M)?3:-1;
  for(b=0;b<first;b++){var f=b/first,x=bars[b];if(f<1/3){if(tuneSc>=0)x.sc=tuneSc;x.mask|=K|B|D}else if(f<2/3){if(tuneSc>=0)x.sc=tuneSc;x.mask|=K|B}}}
 if(on("long")){at["long"]=[];nat.forEach(function(d){var W=Math.min(16,avail(d));if(on("slow")&&d===first)W=Math.min(W,Math.max(2,Math.floor(d/2)));if(W<2)return;at["long"].push(d);
   var from=d-W,sc=bars[d-1].s0;if(sc===F)sc=has(1,M|H)?1:bars[from].sc;
   for(var b=from;b<d;b++){var f=(b-from)/W,x=bars[b],rem=d-b;x.sc=sc;x.own=1;x.lvl=.3+.7*f;
    if(rem<=Math.max(1,Math.min(2,W/4))){x.mask=K|B;x.roll=3}else if(f<.25)x.mask=K|B|D;else if(f<.5){x.mask=K|B;x.roll=1}else if(f<.75){x.mask=B;x.roll=2}else{x.mask=B;x.roll=3}}
   var R=Math.min(8,Math.max(2,Math.floor(W/2)));bars[d-R].rise=R;bars[d-1].cut=Math.max(bars[d-1].cut,2);bars[d].hit=1;bars[d].own=1})}
 if(on("hard")){at.hard=[];nat.forEach(function(d){at.hard.push(d);var a=avail(d),n=Math.min(2,a);
   for(var j=1;j<=n;j++){var x=bars[d-j];x.mask|=K|B;x.roll=j===1?3:2;x.lvl=Math.max(x.lvl,j===1?.95:.65);x.own=1}
   if(!on("long")){var R=Math.min(4,a);bars[d-R].rise=R;for(j=1;j<=R;j++)bars[d-j].own=1}
   bars[d-1].cut=beat();bars[d].hit=1;bars[d].own=1;for(j=0;j<8&&d+j<N&&bars[d+j].sc===F;j++)bars[d+j].slam=1})}
 if(on("brk")){var runs=[],r=null;bars.forEach(function(x,b){if(x.sc===F){if(!r)runs.push(r={b:b,n:0});r.n++}else r=null});
   var best=null;runs.forEach(function(q){if(q.n>=4&&(!best||q.n>=best.n))best=q});at.brk=[];
   if(best){var n=best.n>=16?8:best.n>=8?4:2,g=best.n>=8?4:1,st=best.b+Math.floor((best.n-n)/2/g)*g;if(st===best.b)st+=Math.min(g,best.n-n-1);at.brk.push(st);
    for(b=st;b<st+n;b++){x=bars[b];x.mask=K|B|D|H;x.slam=0;x.own=1}
    var y=bars[st+n-1];y.roll=3;y.lvl=.8;y.cut=2;bars[st+n-Math.min(2,n)].rise=Math.min(2,n);if(st+n<N){bars[st+n].hit=1;bars[st+n].own=1}}}
 if(on("big")){at.big=[];var run=0;bars.forEach(function(x,b){if(x.sc!==F){run=0;return}if(!run)at.big.push(b);run++;if(x.mask&K)return;x.big=1;if(run%8===0&&!x.cut)x.fill=1})}
 /* your own drops go on last, so they always win */
 drops().slice().sort(function(a,b){return a.b-b.b}).forEach(function(q){var d=Math.min(N-1,q.b),P=Math.min(2,d),n=Math.min(q.n||8,N-d),j,x;
   for(j=1;j<=P;j++){x=bars[d-j];x.mask|=K|B;x.roll=j===1?3:2;x.lvl=j===1?.95:.65;x.rise=0;x.hit=j===P?x.hit:0;x.big=x.slam=x.fill=0;x.own=1;x.cut=0}
   if(P){bars[d-P].rise=P;bars[d-1].cut=q.k==="fake"?steps()-beat():beat()}
   for(j=0;j<n;j++){x=bars[d+j];x.sc=F;x.mask=q.k==="bass"&&j<Math.max(1,Math.min(4,n>>1))?M:0;x.roll=x.cut=x.rise=x.hit=0;x.own=1;x.slam=q.k==="big"?0:1;if(q.k==="big"){x.big=1;x.fill=j%8===7?1:0}}
   bars[d].hit=1});
 /* never leave a bar with nothing at all: if resting the band would empty it, the hats stay, then the drums */
 bars.forEach(function(x){if(!x.mask)return;if(has(x.sc,31&~x.mask))return;if(x.mask&H&&has(x.sc,H))x.mask&=~H;else if(x.mask&D&&has(x.sc,D))x.mask&=~D;else if(!x.roll)x.mask=0});
 return{bars:bars,drops:nat,F:F,at:at}}
function barOf(g){var P=plan();if(!P||!P.bars.length)return null;return P.bars[g%P.bars.length]}
/* studio.html asks these two for every bar and every note. cur is worked out once a bar. */
var cur=null;
function scene(g,sc){cur=barOf(g);return cur?cur.sc:sc}
function rests(tr,i,pat,s16){if(!cur)return false;if(cur.cut&&s16>=steps()-cur.cut)return true;if(tr.ro==="mine")return false;var k=kindOf(tr);
 /* the heavy kick stands in for the beat's own, so two low sounds never fight each other */
 if((cur.big||cur.slam)&&weight()>0&&(k===K||KIT0[tr.voice]&&pat[s16]===0)&&!tr.tri)return true;
 if(!cur.mask)return false;
 if(k&cur.mask)return!(k===D&&KIT0[tr.voice]&&!(cur.mask&D));
 return!!(cur.mask&K&&KIT0[tr.voice]&&pat[s16]===0)}

/* ================= the sounds ================= */
function busTo(lvl,wet){var a=X.ac(),m=X.master();if(!a||!m)return null;var g=a.createGain();g.gain.value=lvl;g.connect(m);if(wet&&X.rv&&X.rv.any())X.rv.tap(g,wet);return g}
function hiss(a,t,dur,type,f,q,peak,dst){var n=a.createBufferSource();n.buffer=X.noise();var fl=a.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;var g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+.002);g.gain.exponentialRampToValueAtTime(.001,t+dur);n.connect(fl);fl.connect(g);g.connect(dst);n.start(t);n.stop(t+dur+.03)}
/* heavy kick: a fast fall from 190 to 50 Hz, driven hard so a phone speaker shows it, gone in under half a second */
function boom(t,v){var o0=busTo(v,0);if(!o0)return;var a=X.ac(),o=a.createOscillator(),pre=a.createGain(),ws=a.createWaveShaper(),g=a.createGain();o.type="sine";o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(50,t+.075);pre.gain.value=2.4;ws.curve=X.sat();
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.95,t+.002);g.gain.setValueAtTime(.95,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+.42);o.connect(pre);pre.connect(ws);ws.connect(g);g.connect(o0);o.start(t);o.stop(t+.45);hiss(a,t,.02,"highpass",2600,.7,.5,o0);duck(t)}
/* the band steps back behind each heavy kick (songs opened in parts have a place for this) */
function duck(t){var d=Math.max(.6,S.duck||0);S.tracks.forEach(function(tr){if(!tr.dk||tr.ro==="mine")return;var a=kindOf(tr)===B?1:tr.ro==="chord"?.72:tr.ro==="tune"?.3:tr.ro==="drum"?.25:.5;tr.dk.gain.setTargetAtTime(1-Math.min(.8,d*a),t,.004);tr.dk.gain.setTargetAtTime(1,t+.1,.091)})}
/* wide snare: a short wooden knock under a bright burst */
function crack(t,v){var o0=busTo(v,.18);if(!o0)return;var a=X.ac(),o=a.createOscillator(),g=a.createGain();o.type="triangle";o.frequency.setValueAtTime(235,t);o.frequency.exponentialRampToValueAtTime(165,t+.06);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(g);g.connect(o0);o.start(t);o.stop(t+.15);
 hiss(a,t,.2,"bandpass",2300,.6,.75,o0);hiss(a,t+.004,.09,"highpass",5200,.7,.3,o0)}
/* one stroke of the roll: it gets brighter as the build goes on */
function stroke(t,v,up){var o0=busTo(v,.12);if(!o0)return;var a=X.ac(),o=a.createOscillator(),g=a.createGain();o.type="triangle";o.frequency.value=190+110*up;g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.06);o.connect(g);g.connect(o0);o.start(t);o.stop(t+.08);
 hiss(a,t,.085,"bandpass",1700+2600*up,.8,.7,o0)}
function tom(t,v,f){var o0=busTo(v,.15);if(!o0)return;var a=X.ac(),o=a.createOscillator(),g=a.createGain();o.type="sine";o.frequency.setValueAtTime(f*1.6,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.8,t+.003);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g);g.connect(o0);o.start(t);o.stop(t+.25);hiss(a,t,.03,"bandpass",f*6,2,.25,o0)}

/* where the open beat's own kick and backbeat fall in this bar, so the heavy layer lands on them */
function hitsIn(sc,g){var kk={},ss={},nk=0,ns=0,N=steps(),b=beat();
 S.tracks.forEach(function(t,i){var r=S.scenes[sc]&&S.scenes[sc][i];if(!r||!r.on||!heard(i)||t.tri||mine(t))return;var p=clipOf(t,r,g);if(!p)return;
  for(var s=0;s<N;s++){if(p[s]<0)continue;if(KICK[t.voice]||(KIT0[t.voice]&&p[s]===0)){kk[s]=1;nk++}else if(snareAt(t,p[s])){ss[s]=1;ns++}}});
 if(!nk){kk[0]=1;if(S.feel!=="three")kk[N/2]=1}
 if(!ns||ns>4){ss={};if(S.feel==="three"){ss[4]=1;ss[8]=1}else{ss[b]=1;ss[3*b]=1}}
 return{k:kk,s:ss,four:kk[0]&&kk[b]&&kk[2*b]&&kk[3*b]}}
var hc={g:-1,sc:-1,h:null};
function weight(){return S.mix&&typeof S.mix.w==="number"?S.mix.w:.7}
/* seconds from this step to n bars later, at whatever speed the song is going there */
function span(step,n,less){var t=0,N=steps(),end=step+n*16;for(var q=step;q<end;q++){if(q%16>=N)continue;if(less&&q>=end-16+N-less)continue;t+=MB.stepDur(q)}return t}
var fxWas=window.__mbFx;
window.__mbFx=function(step,t,sc,g,s16,sd){
 var x=S.songOn?cur:null,OR=window.__mbOrch&&window.__mbOrch.state,lv=OR?OR.fxLvl:.7;
 if(fxWas){if(x&&x.own&&OR&&OR.auto){OR.auto=false;try{fxWas.apply(this,arguments)}finally{OR.auto=true}}else fxWas.apply(this,arguments)}
 if(MB.playing()){ring.push([step,t]);if(ring.length>64)ring.shift()}
 var big=x?x.big:(!S.songOn&&on("big")?1:0),slam=x&&x.slam&&!big?1:0;if(!x&&!big)return;
 var N=steps(),b=beat(),cutAt=x&&x.cut?N-x.cut:99,E=window.__mbOrch&&window.__mbOrch.fx;
 if(x&&s16===0&&E&&lv>0){if(x.hit)E.hit(t,lv*.95);if(x.rise){var last=barOf(g+x.rise-1);E.rise(t,span(step,x.rise,last&&last.cut||0),lv)}}
 if(s16>=cutAt)return;
 if(x&&x.roll){var up=Math.min(1,x.lvl+.06*s16/N),v=.16+.62*up*up,go=x.roll===1?s16%b===0:x.roll===2?s16%2===0:true;
  if(go)stroke(t,v*(s16%b===0?1.15:.82),up);
  if(x.roll===3&&x.cut&&s16>=N-x.cut-b){stroke(t+sd/2,v*.8,up)}}
 if(!big&&!slam)return;var w=weight();if(w<=0)return;
 if(hc.g!==g||hc.sc!==sc||s16===0)hc={g:g,sc:sc,h:hitsIn(sc,g)};
 var h=hc.h,fill=big&&x&&x.fill&&s16>=N-b;
 if(h.k[s16])boom(t,(slam?1.45:1.75)*w);
 if(!big)return;
 if(fill){tom(t,.95*w,[196,165,131,98][Math.min(3,Math.floor((s16-(N-b))*4/b))]);return}
 if(h.s[s16])crack(t,1.4*w);
 /* extra kicks that push into the next bar: one every other bar, two every fourth. Nothing gets busier on a steady kick than this */
 var p1=N-(b===3?1:2),p2=N-(b===3?2:5);if(!h.k[s16]&&(s16===p1&&g%2===1||s16===p2&&g%4===3))boom(t,1.3*w)};
/* song beats play their tune through this: rest the same parts here */
var songWas=window.__mbSong;
if(songWas)window.__mbSong=function(step,t,sc,g,s16){var q=S.songOn&&cur&&sb();if(!q||!q.idx||!(cur.cut||cur.mask))return songWas.apply(this,arguments);
 if(cur.cut&&s16>=steps()-cur.cut)return null;var ids=[];if(cur.mask&B)ids.push(q.idx.bass);if(cur.mask&M)ids.push(q.idx.mel,q.idx.chord);
 var had=ids.map(function(i){return S.tracks[i]&&S.tracks[i].mute});ids.forEach(function(i){if(S.tracks[i])S.tracks[i].mute=true});
 try{return songWas.apply(this,arguments)}finally{ids.forEach(function(i,n){if(S.tracks[i])S.tracks[i].mute=had[n]})}};

/* ================= turning mixes on and off ================= */
function climbFor(){var P=plan(),d=0;if(P){while(d<P.bars.length&&P.bars[d].s0!==P.F)d++;if(d===0||d>=P.bars.length)d=Math.min(8,P.bars.length)}d=Math.min(24,Math.max(2,d));return{r:.72,a:Math.floor(d/3),b:d}}
function slowOn(){var x=S.mix;x.c0=S.climb?copy(S.climb):0;if(S.climb&&S.climb.r<.9)return;S.climb=climbFor();x.c1=JSON.stringify(S.climb)}
function slowOff(){var x=S.mix;if(x.c1&&S.climb&&JSON.stringify(S.climb)===x.c1){if(x.c0)S.climb=x.c0;else{S.climb=null;delete S.climb}}delete x.c0;delete x.c1}
function begin(){if(!S.mix)S.mix={on:{},dr:[],w:.7};if(!S.mix.on)S.mix.on={};if(!S.mix.dr)S.mix.dr=[]}
function songMode(){if(!needsSong())return;if(!S.songOn){S.songOn=true;S.mix.s0=1;MB.paintScenes()}}
function tidy(){if(!S.mix)return;pk="";if(!needsSong()&&S.mix.s0){delete S.mix.s0;if(!(ST.state&&ST.state.on)){S.songOn=false;cur=null;MB.paintScenes()}}
 if(!active()){delete S.mix;cur=null}}
function done(){pk="";try{MB.save()}catch(e){}try{ST.paint()}catch(e){}try{window.__mbBand.paint()}catch(e){}try{window.__mbOrch.paint()}catch(e){}paint()}
function hear(b){b=Math.max(0,b);MB.seekBar(b,true);if(!MB.playing())try{MB.start()}catch(e){}}
function clock(b){try{var t=0,N=steps();for(var q=0;q<b*16;q++)if(q%16<N)t+=MB.stepDur(q);return fmt(t)}catch(e){return""}}
function where(L){return L.slice(0,4).map(function(b){return"bar "+(b+1)+" ("+clock(b)+")"}).join(", ")}
function toggle(k,quiet){if(!MIX[k])return false;if(k!=="big"&&!total()){say("Add a part to the song first.");return false}
 begin();var x=S.mix;
 if(x.on[k]){if(k==="slow")slowOff();delete x.on[k];tidy();done();say(MIX[k].n+" is off."+(active()?"":" The song is back how it was."));return true}
 if(k==="slow"&&x.on.full)delete x.on.full;if(k==="full"&&x.on.slow){slowOff();delete x.on.slow}
 x.on[k]=1;songMode();pk="";if(k==="slow")slowOn();pk="";var P=plan(),at=P&&P.at[k]||[];
 if(k==="brk"&&!at.length){delete x.on[k];tidy();done();say("This song's full parts are too short for a breakdown. Make one at least 4 bars long first.");return false}
 if(k==="long"&&!at.length){delete x.on[k];tidy();done();say("There's no room before the drop for a build. Add a part before it first.");return false}
 done();
 var go=k==="slow"||k==="full"?0:k==="hard"?at[0]-4:k==="brk"?at[0]-2:k==="long"?at[0]-Math.min(16,at[0]):-1;
 if(k==="big"&&P){var here=MB.playing()?Math.floor(MB.step()/16)%P.bars.length:-1;if(here<0||!P.bars[here].big)go=at.length?at[0]:-1}
 if(!quiet){if(go>=0)hear(go);else if(!MB.playing())try{MB.start()}catch(e){}}
 say(k==="slow"?"Slow start: from "+Math.round(S.bpm*(S.climb?S.climb.r:1))+" up to "+S.bpm+" beats a minute by "+where([S.climb?S.climb.b:0])+"."
  :k==="full"?"Straight in: the whole band plays from the first bar."
  :k==="big"?"Big beats: heavier drums"+(at.length?" from "+where(at):"")+"."
  :MIX[k].n+" at "+where(at)+".");
 return true}
function clear(quiet){if(!S.mix)return false;if(S.mix.on&&S.mix.on.slow)slowOff();S.mix.on={};S.mix.dr=[];tidy();if(S.mix){delete S.mix;cur=null}done();if(!quiet)say("Every mix and drop is off. The song is back how it was"+(S.tracks.some(mine)?", and your own beats are still on top.":"."));return true}

/* ================= your own drops ================= */
function addDrop(b,k,n,quiet){var N=total();if(!N){say("Add a part to the song first.");return false}
 b=Math.max(1,Math.min(N-1,b|0));begin();var L=S.mix.dr.filter(function(q){return q.b!==b});if(L.length>=MAXD){tidy();say("That's "+MAXD+" drops already. Take one out first.");return false}
 L.push({b:b,k:DROPS[k]?k:"hard",n:n||8});L.sort(function(p,q){return p.b-q.b});S.mix.dr=L;songMode();done();
 if(!quiet)say(DROPS[k]?DROPS[k].n+" is in at "+where([b])+".":"Drop is in.");return true}
function cutDrop(b){if(!S.mix)return;S.mix.dr=drops().filter(function(q){return q.b!==b});tidy();done();say("Drop at bar "+(b+1)+" is out.")}
/* while it plays: the next 4-bar line that leaves two bars to build */
function dropNext(){var k=$("#mxKind").value,n=+$("#mxLen").value,N=total();if(!MB.playing()||!S.songOn){addDrop(+$("#mxAt").value,k,n);var b0=+$("#mxAt").value;hear(b0-2);return}
 var now=Math.floor(MB.step()/16)%N,b=Math.ceil((now+3)/4)*4;if(b>=N){say("The song is about to end. Pick a bar for it instead.");return}
 if(addDrop(b,k,n,true)){$("#mxAt").value=b;label();say("Here it comes: "+DROPS[k].n.toLowerCase()+" at bar "+(b+1)+".")}}

/* ================= your own beats on top ================= */
var PADS=[["kick","Kick","kick",0,.8,0],["snare","Snare","clap",2,.5,2],["clap","Clap","clap",2,.5,0],["hat","Hat","hat",4,.32,1],
 ["open","Open hat","hat",4,.3,2],["tom","Tom","perc",2,.55,2],["cow","Cowbell","dmach",2,.4,5],["scr","Scratch","scratch",2,.45,1]];
var ring=[],undo=[],HUE=[8,38,160,200,265,320,95,230];
function padTrack(i){var q=PADS[i];for(var n=0;n<S.tracks.length;n++)if(S.tracks[n].tid==="my-"+q[0]&&mine(S.tracks[n]))return n;return-1}
function rest(){var a=[];for(var i=0;i<16;i++)a.push(-1);return a}
function rowOn(s){return $("#mxWhere").value==="full"?s===fullScene():true}
function put(o,rows){var tr={eq:o.eq||"wave",voice:o.voice,oct:o.oct,vol:o.vol,mute:!!o.mute,solo:!!o.solo,defDeg:o.defDeg||0,clips:o.clips,lvl:0,flash:0,gain:null,dry:null,wet:null,pn:null,an:null,cells:[],cv:null,el:null,hue:o.hue||38,station:-1,si:0,
  rv:o.rv!==undefined?o.rv:X.rv.any()?X.rv.forVoice(o.voice,"wave"):0,send:null,ro:"mine",tid:o.tid,nm:o.nm};if(o.mo)tr.mo=o.mo;
 S.tracks.push(tr);S.scenes.forEach(function(r,s){r.push(rows?rows[s]:{c:0,on:rowOn(s)})});X.wire(tr);return S.tracks.length-1}
function newPad(i){var q=PADS[i],n=put({voice:q[2],oct:q[3],vol:q[4],defDeg:q[5],clips:[rest(),rest(),rest(),rest()],hue:HUE[i],tid:"my-"+q[0],nm:"My "+q[1].toLowerCase()});MB.build();return n}
function strike(i){var a=MB.ensureAudio(),q=PADS[i],n=padTrack(i),tr;
 if(n>=0)tr=S.tracks[n];else{if(!strike.g||strike.g.c!==a){strike.g={c:a,n:a.createGain()};strike.g.n.connect(X.master())}strike.g.n.gain.value=q[4];tr={gain:strike.g.n,oct:q[3],eq:"wave",voice:q[2],vol:q[4]}}
 try{X.SMV[q[2]](tr,a.currentTime+.005,220,.5,q[5],60/S.bpm/4)}catch(e){}}
/* the step you meant: the one sounding closest to your tap, allowing for the delay before a phone's speaker speaks */
function nearest(){var a=X.ac();if(!a||!ring.length)return-1;var late=a.outputLatency||a.baseLatency||0;late=Math.min(.3,late>0?late:0);var t=a.currentTime-late,best=-1,d=9;ring.forEach(function(q){var e=Math.abs(q[1]-t);if(e<d){d=e;best=q[0]}});return d<.4?best:-1}
function pad(i){strike(i);if(!MB.playing()){say("Press Play, then tap in time and your beat stays in the song.");return}
 var st=nearest();if(st<0)return;var s=st%16,n=padTrack(i);if(n<0)n=newPad(i);var tr=S.tracks[n],r=S.scenes[S.active]&&S.scenes[S.active][n],c=r?r.c:0,p=tr.clips[c]||tr.clips[0];
 if(p[s]<0){p[s]=PADS[i][5];undo.push([PADS[i][0],c,s]);if(undo.length>200)undo.shift();MB.refresh();MB.save()}
 say(PADS[i][1]+" on step "+(s+1)+", every bar.");paintPads()}
function undoPad(){var q=undo.pop();if(!q){say("Nothing to undo.");return}for(var n=0;n<S.tracks.length;n++){var t=S.tracks[n];if(t.tid==="my-"+q[0]&&mine(t)&&t.clips[q[1]]){t.clips[q[1]][q[2]]=-1;break}}MB.refresh();MB.save();paintPads();say("Last hit is out.")}
function clearPads(){var any=false;for(var n=S.tracks.length-1;n>=0;n--)if(mine(S.tracks[n])&&S.tracks.length>1){var t=S.tracks[n];try{if(t.gain){t.gain.disconnect();t.dry.disconnect();t.pn.disconnect();t.wet.disconnect()}}catch(e){}S.tracks.splice(n,1);S.scenes.forEach(function(r){r.splice(n,1)});any=true}
 undo=[];if(any){MB.build();MB.save()}paint();say(any?"Your beats are out.":"No beats of yours yet. Tap a pad while it plays.")}
function whereSet(){var F=fullScene(),full=$("#mxWhere").value==="full";S.tracks.forEach(function(t,i){if(mine(t))S.scenes.forEach(function(r,s){if(r[i])r[i].on=full?s===F:true})});MB.refresh();MB.save()}

/* ================= keep mixes and your beats when a song beat reloads in another genre ================= */
function stash(){return{mix:S.mix?copy(S.mix):null,mine:S.tracks.map(function(t,i){return mine(t)?{o:MB.tkCopy(t,{eq:t.eq,voice:t.voice,oct:t.oct,vol:t.vol,clips:copy(t.clips),mute:t.mute,solo:t.solo,mo:t.mo,rv:t.rv,hue:t.hue,defDeg:t.defDeg}),r:S.scenes.map(function(r){return copy(r[i])})}:null}).filter(Boolean)}}
function unstash(q){if(q.mix&&!S.mix){S.mix=q.mix;delete S.mix.c0;delete S.mix.c1;S.mix.dr=(S.mix.dr||[]).filter(function(d){return d.b<total()});pk="";if(on("slow"))slowOn()}
 if(q.mine.length&&!S.tracks.some(mine)){q.mine.forEach(function(m){put(m.o,m.r)});MB.build()}done()}
var SQ=window.__mbSongBeats;
if(SQ){var loadWas=SQ.load;SQ.load=function(id){var q=sb()&&SQ.state.song===id&&(S.mix||S.tracks.some(mine))?stash():null,r=loadWas.apply(this,arguments);if(q)unstash(q);else done();return r};
 document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#sbLoad");if(!b)return;var s=$("#sbSong"),q=sb()&&s&&SQ.state.song===s.value&&(S.mix||S.tracks.some(mine))?stash():null;setTimeout(function(){if(q)unstash(q);else done()},0)},true)}
/* a genre switch keeps the mix; opening something new starts without one */
var apWas=MB.applySetup;
MB.applySetup=function(o){if(o&&o.band&&o.band===S.band&&S.mix&&!o.mix)o.mix=S.mix;var r=apWas.apply(this,arguments);pk="";cur=null;hc.g=-1;try{paint()}catch(e){}return r};

/* ================= the card ================= */
var css=document.createElement("style");css.textContent=
 '.mxCard,.mxCard *,#mxRail,#mxRail *,#mxTab{box-sizing:border-box}.mxCard{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;margin:0 0 8px}'+
 '.mxBrand{font:700 17px Cambria,Georgia,serif;color:var(--gold,#9a6b00);display:block;margin:0 0 4px}.mxBrand.two{margin-top:14px}'+
 '.mxInfo{font-size:13px;color:var(--ink);line-height:1.4;margin:0 0 8px}'+
 '.mxBtns{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}'+
 '.mxBtns button{min-width:0;text-align:left;min-height:62px;padding:8px 10px;line-height:1.25}.mxBtns button b{display:block;font-size:16px}.mxBtns button span{display:block;line-height:1.3;font-size:12px;color:var(--mute)}'+
 '.mxCard button.act,#mxRail button.act{background:var(--on);color:var(--onink);border-color:var(--on)}.mxBtns button.act span{color:var(--onink);opacity:.85}'+
 '.mxRow{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;margin:8px 0 0}.mxRow button,.mxRow select{min-height:44px;font-size:16px}'+
 '.mxk{display:flex;flex-direction:column;font-size:12px;color:var(--mute);gap:2px;min-width:0}.mxk input[type=range]{min-height:44px;width:150px;accent-color:var(--gold,#9a6b00)}'+
 '.mxMsg{font-size:14px;color:var(--gold,#9a6b00);min-height:20px;margin:8px 0 0}'+
 '.mxMap{position:relative;display:flex;gap:2px;height:44px;margin-top:20px}.mxMap>div{min-width:0;overflow:hidden;border-radius:6px;background:hsl(var(--sh) 45% 50%/.28);border:1px solid var(--line);font-size:11px;line-height:1.2;padding:4px;color:var(--ink);white-space:nowrap;text-overflow:ellipsis}'+
 '.mxMap>i{position:absolute;top:-18px;bottom:0;width:0;border-left:2px solid var(--red,#c62828);pointer-events:none;font-style:normal}.mxMap>i::before{content:"\\25BC";position:absolute;left:-8px;top:-3px;font-size:13px;line-height:1;color:var(--red,#c62828)}'+
 '.mxMap>i.song{border-left:2px dotted var(--gold,#9a6b00)}.mxMap>i.song::before{color:var(--gold,#9a6b00)}.mxMap>i.now{border-left:2px solid var(--ink)}.mxMap>i.now::before{content:none}'+
 '#mxAt{display:block;width:100%;min-height:44px;margin:0;accent-color:var(--red,#c62828)}'+
 '.mxList{display:flex;flex-direction:column;gap:6px;margin-top:8px}.mxList>div{display:flex;gap:8px;align-items:center;border:1px solid var(--line);border-radius:10px;padding:4px 4px 4px 10px;font-size:14px}.mxList span{flex:1;min-width:0}.mxList button{min-height:44px;min-width:44px}'+
 '.mxPads{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;touch-action:manipulation}.mxPads button{min-width:0;min-height:58px;padding:4px;font-weight:700;font-size:14px;border-bottom:4px solid hsl(var(--h) 65% 50%);user-select:none;-webkit-user-select:none;touch-action:manipulation}.mxPads button small{display:block;font-weight:400;font-size:12px;color:var(--mute)}.mxPads button:active{background:hsl(var(--h) 65% 50%/.35)}'+
 '#mxTab{position:fixed;right:0;top:34%;z-index:8990;writing-mode:vertical-rl;min-height:84px;width:34px;padding:8px 4px;border-radius:12px 0 0 12px;border-right:0;font-weight:700;font-size:14px;background:var(--card);color:var(--gold,#9a6b00);box-shadow:-2px 2px 10px rgba(0,0,0,.2)}'+
 '#mxRail{position:fixed;right:0;top:12%;z-index:8991;width:132px;max-height:74%;overflow-y:auto;display:flex;flex-direction:column;gap:6px;padding:8px;background:var(--card);border:1px solid var(--line);border-right:0;border-radius:14px 0 0 14px;box-shadow:-4px 4px 18px rgba(0,0,0,.25)}#mxRail[hidden],#mxTab[hidden]{display:none}'+
 '#mxRail button{min-height:44px;font-size:14px;padding:4px 8px;text-align:left}#mxRail .go{background:var(--red,#c62828);border-color:var(--red,#c62828);color:#fff;font-weight:700}body.dark #mxRail .go,body.dark #mxGo{color:#1a0505}'+
 '#mxGo{background:var(--red,#c62828);border-color:var(--red,#c62828);color:#fff;font-weight:700}';
document.head.appendChild(css);
var SHU=[210,38,0,275];
var card=document.createElement("section");card.id="mxCard";card.className="mxCard";card.setAttribute("aria-label","Mixes, drops and your own beats");
card.innerHTML='<b class="mxBrand">Mixes: change how it plays</b><p class="mxInfo">Tap one to reshape the song that\'s open. Tap it again to take it out. They stack, and your tune, key and edits stay.</p>'+
 '<div class="mxBtns">'+ORDER.map(function(k){return'<button type="button" data-mix="'+k+'" aria-pressed="false"><b>'+esc(MIX[k].n)+"</b><span>"+esc(MIX[k].d)+"</span></button>"}).join("")+"</div>"+
 '<div class="mxRow"><button type="button" id="mxClear">Put it back how it was</button><label class="mxk" id="mxWl">How heavy the drums hit<input type="range" id="mxW" min="0" max="100" value="70"></label></div>'+
 '<div class="mxMsg" id="mxMsg" role="status" aria-live="polite"></div>'+
 '<b class="mxBrand two">Put in your own drop</b><p class="mxInfo">Slide to the spot, then put it there. Or press Drop it next while the song plays and it builds into the next line.</p>'+
 '<div class="mxMap" id="mxMap" aria-hidden="true"></div><input type="range" id="mxAt" min="1" max="8" step="1" value="4" aria-label="Bar for your drop">'+
 '<div class="mxRow" style="margin-top:0"><label class="mxk">Kind of drop<select id="mxKind">'+DORD.map(function(k){return'<option value="'+k+'">'+esc(DROPS[k].n)+"</option>"}).join("")+'</select></label><label class="mxk">Lasts<select id="mxLen"><option value="4">4 bars</option><option value="8" selected>8 bars</option><option value="16">16 bars</option></select></label></div>'+
 '<div class="mxRow"><button type="button" id="mxPut">Put it at bar 5</button><button type="button" id="mxGo">▼ Drop it next</button></div><div class="mxList" id="mxList"></div>'+
 '<b class="mxBrand two">Add your own beats</b><p class="mxInfo">Press Play and tap in time. Each tap lands on the nearest step and comes round every bar, on a track of your own you can change below.</p>'+
 '<div class="mxPads" id="mxPads">'+PADS.map(function(q,i){return'<button type="button" data-pad="'+i+'" style="--h:'+HUE[i]+'">'+esc(q[1])+"<small></small></button>"}).join("")+"</div>"+
 '<div class="mxRow"><label class="mxk">Where they play<select id="mxWhere"><option value="all">The whole song</option><option value="full">Only the full parts</option></select></label><button type="button" id="mxUndo">Undo last hit</button><button type="button" id="mxOut">Take my beats out</button></div>';
var anc=$("#sgCard")||$("#smTop");if(anc)anc.parentNode.insertBefore(card,anc.id==="sgCard"?anc:anc.nextSibling);else{var dc=$("#demoCard");if(dc)dc.parentNode.insertBefore(card,dc);else document.body.appendChild(card)}
/* the same buttons at the side, for when the card is scrolled away */
var tab=document.createElement("button");tab.id="mxTab";tab.type="button";tab.textContent="Mixes";tab.setAttribute("aria-expanded","false");tab.setAttribute("aria-controls","mxRail");tab.hidden=true;
var rail=document.createElement("div");rail.id="mxRail";rail.hidden=true;rail.setAttribute("role","group");rail.setAttribute("aria-label","Quick mixes");
rail.innerHTML='<button type="button" id="mxHide" aria-label="Close quick mixes">Close ✕</button><button type="button" class="go" id="mxGo2">▼ Drop it next</button>'+ORDER.map(function(k){return'<button type="button" data-mix="'+k+'" aria-pressed="false">'+esc(MIX[k].n)+"</button>"}).join("")+'<button type="button" id="mxClear2">Put it back</button>';
document.body.appendChild(tab);document.body.appendChild(rail);
function side(open){rail.hidden=!open;tab.setAttribute("aria-expanded",open?"true":"false");tab.hidden=open||!away;if(open)$("#mxHide").focus();else if(!tab.hidden)tab.focus()}
var away=false;
if(window.IntersectionObserver)try{new IntersectionObserver(function(L){away=!L[L.length-1].isIntersecting;if(!away)rail.hidden=true;tab.hidden=!away||!rail.hidden}).observe(card)}catch(e){}

function say(t){var m=$("#mxMsg");if(m)m.textContent=t;try{MB.msg(t)}catch(e){}}
function label(){var r=$("#mxAt"),b=+r.value,t="Put it at bar "+(b+1)+" ("+clock(b)+")";if($("#mxPut").textContent!==t)$("#mxPut").textContent=t}
function secName(i){var Q=ST.state&&ST.state.secs,L=live();if(Q&&Q.length===L.length&&Q[i]&&Q[i].sc===L[i].sc)return Q[i].n;return(ST.state&&ST.state.names||[])[L[i].sc]||"Scene "+(L[i].sc+1)}
function paintPads(){card.querySelectorAll("[data-pad]").forEach(function(b){var n=padTrack(+b.dataset.pad),c=0;if(n>=0)S.tracks[n].clips[0].forEach(function(v){if(v>=0)c++});var t=c?c+" a bar":"",s=b.querySelector("small");if(s.textContent!==t)s.textContent=t})}
var sg="";
function sigUI(){return JSON.stringify([S.mix,S.song,S.songOn,S.bpm,S.feel,S.climb,ST.state&&ST.state.secs&&ST.state.secs.map(function(q){return q.n}),S.tracks.map(function(t){return t.voice+(t.mute?1:0)}).join()])}
function paint(){sg=sigUI();var N=total(),P=plan(),L=live();
 document.querySelectorAll("[data-mix]").forEach(function(b){var a=on(b.dataset.mix);b.classList.toggle("act",a);b.setAttribute("aria-pressed",a?"true":"false")});
 $("#mxClear").disabled=$("#mxClear2").disabled=!active();$("#mxWl").hidden=!(on("big")||on("hard")||drops().length);$("#mxW").value=Math.round(weight()*100);
 var r=$("#mxAt"),v=+r.value;r.max=Math.max(1,N-1);r.step=1;if(v>N-1)r.value=Math.max(1,N>>1);
 var h=L.map(function(e,i){return'<div style="flex:'+e.len+' 1 0;--sh:'+SHU[e.sc]+'">'+esc(secName(i))+"</div>"}).join(""),own={};
 drops().forEach(function(q){own[q.b]=1;h+='<i style="left:'+(q.b/N*100)+'%"></i>'});if(P)P.drops.forEach(function(b){if(!own[b]&&(on("hard")||on("long")))h+='<i class="song" style="left:'+(b/N*100)+'%"></i>'});
 $("#mxMap").innerHTML=h+'<i class="now" id="mxNow" hidden></i>';
 $("#mxList").innerHTML=drops().map(function(q){return"<div><span><b>Bar "+(q.b+1)+"</b> ("+clock(q.b)+"): "+esc(DROPS[q.k]?DROPS[q.k].n:"Drop")+", "+q.n+' bars</span><button type="button" data-hear="'+q.b+'">▶ Hear it</button><button type="button" data-cut="'+q.b+'" aria-label="Take out the drop at bar '+(q.b+1)+'">✕</button></div>'}).join("");
 paintPads();label()}
function press(e){var b=e.target.closest&&e.target.closest("button");if(!b)return;if(b.dataset.mix)toggle(b.dataset.mix);else if(b.dataset.hear)hear(+b.dataset.hear-2);else if(b.dataset.cut)cutDrop(+b.dataset.cut)}
card.addEventListener("click",press);rail.addEventListener("click",press);
/* pads answer the moment a finger lands, not when it lifts; the keyboard uses a click */
$("#mxPads").addEventListener("pointerdown",function(e){var b=e.target.closest("[data-pad]");if(!b||e.button)return;pad(+b.dataset.pad)});
$("#mxPads").addEventListener("click",function(e){var b=e.target.closest("[data-pad]");if(b&&e.detail===0)pad(+b.dataset.pad)});
$("#mxClear").onclick=$("#mxClear2").onclick=function(){clear()};
$("#mxAt").addEventListener("input",label);
$("#mxPut").onclick=function(){var b=+$("#mxAt").value;if(addDrop(b,$("#mxKind").value,+$("#mxLen").value))hear(b-2)};
$("#mxGo").onclick=$("#mxGo2").onclick=dropNext;
$("#mxW").oninput=function(){if(S.mix)S.mix.w=this.value/100};$("#mxW").onchange=function(){MB.save()};
$("#mxUndo").onclick=undoPad;$("#mxOut").onclick=clearPads;$("#mxWhere").onchange=whereSet;
tab.onclick=function(){side(true)};$("#mxHide").onclick=function(){side(false)};
rail.addEventListener("keydown",function(e){if(e.key==="Escape")side(false)});
/* follow changes made anywhere else on the page, and move the playhead */
setInterval(function(){if(sg!==sigUI())paint();var i=$("#mxNow"),N=total();if(!i)return;var p=MB.playing()&&S.songOn&&N>0;i.hidden=!p;if(p)i.style.left=(MB.step()/16%N/N*100)+"%"},250);

/* a beat that was saved with a mix opens with it on */
function wake(){if(S.mix&&needsSong()&&!S.songOn){S.songOn=true;MB.paintScenes()}var w=S.tracks.filter(mine);if(w.length){var F=fullScene(),i=S.tracks.indexOf(w[0]);$("#mxWhere").value=S.scenes.every(function(r,s){return!r[i]||r[i].on===(s===F)})?"full":"all"}
 w.forEach(function(t){PADS.forEach(function(q){if(t.tid==="my-"+q[0])t.defDeg=q[5]})});paint();
 /* the page map at the top gets a way here */
 var m=document.querySelectorAll("#nowCard .nowBtns")[1];if(m&&!m.querySelector('[data-go="mxCard"]')){var b=document.createElement("button");b.type="button";b.dataset.go="mxCard";b.textContent="Mixes, drops, your beats";m.insertBefore(b,m.firstChild)}}
if(document.readyState==="complete")wake();else window.addEventListener("load",wake);
window.__mbMix={scene:scene,rests:rests,toggle:toggle,clear:clear,addDrop:addDrop,cutDrop:cutDrop,plan:plan,mixes:MIX,order:ORDER,pad:pad,active:active,paint:paint};
paint();
})();
