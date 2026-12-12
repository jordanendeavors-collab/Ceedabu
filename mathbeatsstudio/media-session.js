/* Math Beats Studio: phone and car controls (added Dec 12, 2026)
   1. Song names on the lock screen and the car radio: title, artist and album for whatever is playing, with
      play, pause, stop, next and previous wired to the phone's and the car's buttons.
   2. Stops when you leave: closing the tab or going to another site stops the beat, the music and any recording.
      Locking the screen does not stop it, so it keeps playing in the car with the screen off.
   Phones only show these controls while a media element plays, so while the studio's own beat plays a silent
   10-second loop runs beside it. It makes no sound. */
(function(){
"use strict";
var MB=window.__mb;if(!MB)return;var ms=navigator.mediaSession||null;
var ART=[{src:"icon-192.png",sizes:"192x192",type:"image/png"},{src:"icon-512.png",sizes:"512x512",type:"image/png"}];
function MM(){return window.__mbMyMusic||null}
function SBA(){return window.__mbSongBeats||null}
function studioOn(){try{return !!MB.playing()}catch(e){return false}}
function musicEl(){var m=MM();try{return m&&m.audio?m.audio():null}catch(e){return null}}
function musicOn(){var a=musicEl();return !!(a&&!a.paused)}

/* silent loop so the phone shows controls for the studio beat */
var keep=null;
function silentUrl(){var sr=8000,n=sr*10,b=new ArrayBuffer(44+n),v=new DataView(b);
 function s(o,t){for(var i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))}
 s(0,"RIFF");v.setUint32(4,36+n,true);s(8,"WAVE");s(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
 v.setUint32(24,sr,true);v.setUint32(28,sr,true);v.setUint16(32,1,true);v.setUint16(34,8,true);s(36,"data");v.setUint32(40,n,true);
 for(var i=0;i<n;i++)v.setUint8(44+i,128);return URL.createObjectURL(new Blob([b],{type:"audio/wav"}))}
function keepOn(){if(!ms)return;try{if(!keep){keep=document.createElement("audio");keep.src=silentUrl();keep.loop=true;keep.setAttribute("playsinline","");keep.setAttribute("x-webkit-airplay","deny")}
 if(keep.paused){var p=keep.play();if(p&&p.catch)p.catch(function(){})}}catch(e){}}
function keepOff(){try{if(keep&&!keep.paused)keep.pause()}catch(e){}}

/* what to show */
var active=null,lastKey="";
function set(key,meta,state){if(!ms)return;try{ms.playbackState=state}catch(e){}if(key===lastKey)return;lastKey=key;
 try{ms.metadata=new MediaMetadata({title:meta.t,artist:meta.a,album:meta.al,artwork:ART})}catch(e){}}
function studioMeta(){var sb=SBA(),st=window.__mbStudio,g=null;
 try{if(sb&&sb.state&&sb.state.on){var s=sb.songs.filter(function(x){return x.id===sb.state.song})[0],G=st&&st.genres[sb.state.genre];
  if(s)return{t:s.name+(G?" ("+G.n+")":""),a:"Math Beats Studio",al:"Song beats"}}}catch(e){}
 try{var k=st&&st.state&&st.state.genre;g=k&&st.genres[k]}catch(e){}
 return{t:g?g.n+" beat":"Studio beat",a:"Math Beats Studio",al:"Math Beats Studio"}}
function musicMeta(){var m=MM(),i=m.cur(),tr=m.tracks[i]||{t:"My music"};return{t:tr.t,a:m.artist||"CeeDaBU",al:m.album||"My music"}}

function songStep(d){var sb=SBA();if(!sb||!sb.state||!sb.state.on)return false;var L=sb.songs,ix=0;
 for(var i=0;i<L.length;i++)if(L[i].id===sb.state.song)ix=i;var n=L[(ix+d+L.length)%L.length];
 try{sb.load(n.id,sb.state.genre,sb.state.speed,false,sb.state.lead)}catch(e){return false}return true}
function handlers(){if(!ms)return;var H={};
 if(active==="music"){var m=MM(),a=musicEl();
  H.play=function(){var p=a.play();if(p&&p.catch)p.catch(function(){})};H.pause=function(){a.pause()};H.stop=function(){a.pause();try{a.currentTime=0}catch(e){}};
  H.nexttrack=function(){var i=m.cur()+1;if(i<m.tracks.length)m.play(i)};
  H.previoustrack=function(){if(a.currentTime>3){a.currentTime=0;return}var i=m.cur()-1;m.play(i<0?0:i)};
  H.seekto=function(d){if(d&&isFinite(d.seekTime)){if(m.seek)m.seek(m.cur(),d.seekTime);else a.currentTime=d.seekTime}};
  H.seekbackward=function(d){m.skip?m.skip(-((d&&d.seekOffset)||10)):(a.currentTime=Math.max(0,a.currentTime-10))};
  H.seekforward=function(d){m.skip?m.skip((d&&d.seekOffset)||10):(a.currentTime+=10)}}
 else{H.play=function(){try{MB.start()}catch(e){}};H.pause=function(){try{MB.stop()}catch(e){}};H.stop=H.pause;
  H.nexttrack=function(){songStep(1)};H.previoustrack=function(){songStep(-1)};
  var SK=window.__mbSeek;if(SK){H.seekto=function(d){if(d&&isFinite(d.seekTime))SK.toSec(d.seekTime)};H.seekbackward=function(d){SK.skip(-((d&&d.seekOffset)||10))};H.seekforward=function(d){SK.skip((d&&d.seekOffset)||10)}}}
 ["play","pause","stop","nexttrack","previoustrack","seekto","seekbackward","seekforward"].forEach(function(k){try{ms.setActionHandler(k,H[k]||null)}catch(e){}})}
function pos(){if(ms&&ms.setPositionState&&active==="studio"&&window.__mbSeek&&studioOn()){var p=window.__mbSeek.where();if(p&&p.dur>0)try{ms.setPositionState({duration:p.dur,position:Math.min(p.at,p.dur),playbackRate:1})}catch(e){}return}
 var a=musicEl();if(!ms||!ms.setPositionState||active!=="music"||!a||!isFinite(a.duration))return;try{ms.setPositionState({duration:a.duration,position:Math.min(a.currentTime,a.duration),playbackRate:a.playbackRate||1})}catch(e){}}

/* follow what is playing: the most recent thing started wins */
var wasStudio=false,wasMusic=false;
function check(){var s=studioOn(),m=musicOn();
 if(s&&!wasStudio)active="studio";if(m&&!wasMusic)active="music";wasStudio=s;wasMusic=m;
 if(active==="studio"&&!s&&m)active="music";if(active==="music"&&!m&&s)active="studio";
 if(active==="studio"){if(s)keepOn();else keepOff();set("s|"+JSON.stringify(studioMeta()),studioMeta(),s?"playing":"paused");pos()}
 else if(active==="music"){keepOff();var mm=musicMeta();set("m|"+mm.t+"|"+MM().cur(),mm,m?"playing":"paused");pos()}
 else keepOff();
 if(active!==handlers.last){handlers.last=active;handlers()}}
setInterval(check,1000);
["click","pointerup","keydown"].forEach(function(t){document.addEventListener(t,function(){setTimeout(check,60)},true)});

/* leaving the page stops everything; a locked screen does not */
function leave(){try{var r=MB.recorder&&MB.recorder();if(r&&r.state==="recording"){r.stop();try{r.stream.getTracks().forEach(function(t){t.stop()})}catch(e){}}}catch(e){}
 try{if(studioOn())MB.stop()}catch(e){}
 try{var a=musicEl();if(a)a.pause()}catch(e){}
 keepOff();
 try{var c=MB.ctx&&MB.ctx();if(c&&c.state==="running")c.suspend()}catch(e){}
 if(ms){try{ms.playbackState="none";ms.metadata=null}catch(e){}lastKey=""}}
window.addEventListener("pagehide",leave);
/* coming back from the back button: wake the audio again so Play works */
window.addEventListener("pageshow",function(e){if(e.persisted)try{var c=MB.ctx&&MB.ctx();if(c&&c.state==="suspended")c.resume()}catch(x){}});
window.__mbMedia={check:check,leave:leave};
})();
