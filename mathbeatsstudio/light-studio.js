/* Math Beats Studio: the light studio, inside the Music Catalog (store.html#light)
   Three things only: play a song, switch its style while it plays, and record what you hear. A button opens the
   same song in the full studio (studio.html), which keeps everything it had.

   HOW RECORD WORKS
   It never uses the microphone and never touches the live sound. While you play, it writes down which song file was
   sounding and from which second to which second. When you stop, it cuts those same pieces out of the same files,
   joins them in order with a 12 ms blend so the joins don't click, and makes one MP3. So the file has every switch in
   it, and a paused or loading moment leaves no gap. Jumps in the song are kept as jumps.
   Everything is done on this page. Recordings are kept in this browser (IndexedDB) until they are deleted, and an
   unfinished one is noted in localStorage so a closed tab doesn't lose it. Nothing is sent anywhere.
   Uses window.__ceedabuStore from store.html and lame.min.js (loaded only when a recording is saved). */
(function(){
"use strict";
var M=window.__ceedabuStore;if(!M||!M.rec||document.getElementById("lite"))return;
var C=M.cat,Q=M.queue(),VER=M.vers,SR=44100,FADE=Math.round(SR*.012),MAX=15*60,DRAFT="mblight_draft",LAST="mblight_song";
function $(q){return document.querySelector(q)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
function fmt(s){s=Math.max(0,Math.floor(s||0));var x=s%60;return Math.floor(s/60)+":"+(x<10?"0":"")+x}
function vName(k){for(var i=0;i<VER.length;i++)if(VER[i][0]===k)return VER[i][1];return"Original"}

/* ---------- the recorder ---------- */
/* Record can be turned off in store-catalog.js: rec:false on an album, or on one song. A song's own rec wins over its album's */
/* The same recording is often on two albums, so off in one place is off everywhere it's listed */
var OFF={};Q.forEach(function(q){if(own(q)===false)OFF[q.tr.f]=1});
function own(q){return q.tr.rec==null?q.al.rec:q.tr.rec}
function can(q){var r=own(q);return r==null?!OFF[q.tr.f]:r!==false}
var R={on:false,segs:[],open:null,busy:false};
var files={}; /* compressed song files for this recording, by address */
function getFile(u){if(!files[u])files[u]=fetch(u).then(function(r){if(!r.ok)throw new Error("The song file didn't load.");return r.arrayBuffer()});
 files[u].catch(function(){delete files[u]});return files[u]}
/* which style of the song a file is */
function verFor(q,u){var f=decodeURIComponent(u.split(/[?#]/)[0].split("/").pop()),v=q.tr.v||{};for(var k in v)if(v[k]===f)return k;return"orig"}
function same(v){return v==="orig"||(C.same||[]).indexOf(v)>=0}
function total(){var s=0;R.segs.forEach(function(g){s+=g.b-g.a});if(R.open)s+=Math.max(0,R.open.last-R.open.a);return s}
function draft(){var g=R.segs.slice();if(R.open&&R.open.last-R.open.a>.04)g.push({u:R.open.u,a:R.open.a,b:R.open.last,t:R.open.t,v:R.open.v});lsSet(DRAFT,g.length?JSON.stringify(g):null)}
function go(){
 if(!R.on)return;var a=M.audio();
 if(R.open){if(R.open.el===a&&!a.seeking&&a.currentTime>=R.open.last)R.open.last=a.currentTime;tick();return}
 if(a.paused||a.seeking||a.readyState<2||!a.currentSrc||M.cur()<0)return;
 if(!can(Q[M.cur()])){stop("Recording is off for this song, so it stopped and saved.");return}
 var q=Q[M.cur()],p=a.currentTime,u=a.currentSrc,v=verFor(q,u),g=R.segs[R.segs.length-1];if(p<.12)p=0;
 /* styles that run beat for beat with the original (and a pause) pick up at the exact spot the last piece ended, so the beat stays even */
 if(g&&g.t===q.tr.t&&Math.abs(p-g.b)<.2&&(g.u===u||same(v)&&same(g.v)))p=g.b;
 R.open={el:a,u:u,a:p,last:Math.max(p,a.currentTime),t:q.tr.t,v:v};getFile(u).catch(function(){});draft();tick()}
function cut(){
 var o=R.open;if(!o)return;R.open=null;var b=o.el.currentSrc===o.u&&o.el.currentTime>=o.last?o.el.currentTime:o.last;
 if(b-o.a>.04)R.segs.push({u:o.u,a:o.a,b:b,t:o.t,v:o.v});draft();tick()}
var lastDraft=0;
function tick(){var now=Date.now();if(R.on&&now-lastDraft>3000){lastDraft=now;draft()}
 if(R.on&&total()>=MAX){stop("That's 15 minutes, the longest one file can be, so it stopped and saved.");return}clock()}
function start(){
 if(R.on||R.busy||!can(Q[M.cur()<0?picked():M.cur()]))return;R.segs=[];R.open=null;files={};R.on=true;say("");
 var a=M.audio();if(M.cur()<0)M.play(picked());else if(a.paused)a.play().catch(M.fail);
 hush();go();paint()}
function stop(why){
 if(!R.on)return;cut();R.on=false;var g=R.segs;R.segs=[];try{M.audio().pause()}catch(e){}
 paint();if(sum(g)<.5){lsSet(DRAFT,null);say("Nothing was playing, so there is nothing to save. Tap Record again.");return}
 openLite();finish(g,why)}
function sum(g){return g.reduce(function(s,x){return s+x.b-x.a},0)}
/* a song that ends while recording ends the recording too, so the next song on the album doesn't sneak in */
function ended(){if(!R.on)return false;stop("The song ended, so the recording stopped and saved.");return true}

/* ---------- making the file ---------- */
/* a break that isn't slowed down when the page is in the background */
var mc=window.MessageChannel?new MessageChannel():null,wait=[];if(mc)mc.port1.onmessage=function(){var f=wait.shift();if(f)f()};
function breath(){return new Promise(function(r){if(mc){wait.push(r);mc.port2.postMessage(0)}else setTimeout(r,0)})}
function lame(){return new Promise(function(res,rej){if(window.lamejs){res(window.lamejs);return}
 var s=document.createElement("script");s.src="lame.min.js";s.onload=function(){window.lamejs?res(window.lamejs):rej(new Error("The MP3 maker didn't load."))};s.onerror=function(){s.remove();rej(new Error("The MP3 maker didn't load."))};document.head.appendChild(s)})}
function decode(buf){var X=window.OfflineAudioContext||window.webkitOfflineAudioContext,oc=new X(2,SR,SR);
 return new Promise(function(res,rej){var p=oc.decodeAudioData(buf,res,function(e){rej(e||new Error("A song file couldn't be read."))});if(p&&p.catch)p.catch(rej)})}
/* one song file is unpacked at a time, so a phone never holds more than one in memory */
function build(segs,prog){
 var n=0,at=segs.map(function(g){var s=n;n+=Math.round((g.b-g.a)*SR);return s}),L=new Int16Array(n),Rt=new Int16Array(n);
 var urls=segs.map(function(g){return g.u}).filter(function(u,i,a){return a.indexOf(u)===i}),k=0;
 function next(){if(k>=urls.length)return Promise.resolve();var u=urls[k];
  return getFile(u).then(function(b){return decode(b.slice(0))}).then(function(ab){
   var l=ab.getChannelData(0),r=ab.numberOfChannels>1?ab.getChannelData(1):l,N=ab.length;
   segs.forEach(function(g,j){if(g.u!==u)return;
    var s0=Math.round(g.a*SR),len=Math.round((g.b-g.a)*SR),o=at[j],last=j===segs.length-1,m=last?len:Math.min(len+FADE,n-o),out=last?Math.min(len,Math.round(SR*.03)):FADE,inn=j?FADE:(g.a>0?Math.round(SR*.003):0);
    for(var i=0;i<m;i++){var x=s0+i;if(x>=N)break;var w=1;if(i<inn)w=i/inn;if(last){if(i>len-out)w*=(len-i)/out}else if(i>=len)w*=1-(i-len)/FADE;
     var a=l[x]*w,c=r[x]*w;a=a<-1?-1:a>1?1:a;c=c<-1?-1:c>1?1:c;
     a=L[o+i]+Math.round(a*32767);c=Rt[o+i]+Math.round(c*32767);L[o+i]=a>32767?32767:a<-32768?-32768:a;Rt[o+i]=c>32767?32767:c<-32768?-32768:c}});
   k++;prog(.4*k/urls.length);return breath()}).then(next)}
 return next().then(function(){return{L:L,R:Rt,n:n}})}
/* a small name tag inside the MP3: title and artist */
function tag(title,artist){
 function fr(id,t){var b=[1,255,254];for(var i=0;i<t.length;i++){var c=t.charCodeAt(i);b.push(c&255,c>>8)}var n=b.length;return[id.charCodeAt(0),id.charCodeAt(1),id.charCodeAt(2),id.charCodeAt(3),n>>>24,n>>>16&255,n>>>8&255,n&255,0,0].concat(b)}
 var f=fr("TIT2",title).concat(fr("TPE1",artist)),z=f.length;return new Uint8Array([73,68,51,3,0,0,z>>>21&127,z>>>14&127,z>>>7&127,z&127].concat(f))}
function encode(a,title,prog){
 return lame().then(function(lj){var enc=new lj.Mp3Encoder(2,SR,192),parts=[tag(title,C.artist||"")],i=0,blk=1152*20;
  function step(){var end=Math.min(a.n,i+blk*8);for(;i<end;i+=blk){var b=enc.encodeBuffer(a.L.subarray(i,Math.min(a.n,i+blk)),a.R.subarray(i,Math.min(a.n,i+blk)));if(b.length)parts.push(new Uint8Array(b))}
   prog(.4+.6*Math.min(1,i/a.n));if(i<a.n)return breath().then(step);var e=enc.flush();if(e.length)parts.push(new Uint8Array(e));return new Blob(parts,{type:"audio/mpeg"})}
  return step()})}
/* neighbours in the same style of the same song, played straight through, are one piece in the list */
function story(segs){var o=[],at=0;segs.forEach(function(g){var p=o[o.length-1];if(p&&p.t===g.t&&p.v===g.v)p.n+=g.b-g.a;else o.push({t:g.t,v:g.v,at:at,n:g.b-g.a});at+=g.b-g.a});return o}
function stamp(d){return["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]+" "+d.getDate()}
function clockOf(d,c){var h=d.getHours()%12||12,m=d.getMinutes();return h+c+(m<10?"0":"")+m+(d.getHours()<12?" AM":" PM")}
function finish(segs,why){
 R.busy=true;paint();say((why?why+" ":"")+"Making your file...");var d=new Date(),names=[];
 segs.forEach(function(g){if(names.indexOf(g.t)<0)names.push(g.t)});
 var base=(names.length>2?names[0]+" and "+(names.length-1)+" more":names.join(" and ")).replace(/[()]/g,"")+" My Mix",bar=$("#lxBar");bar.hidden=false;
 function prog(f){bar.value=f}prog(.02);
 return build(segs,prog).then(function(a){return encode(a,base,prog).then(function(b){
   var t={id:"r"+d.getTime(),name:base,file:base.replace(/[\\/:*?"<>|]+/g," ")+" "+stamp(d)+" "+clockOf(d,".")+".mp3",when:stamp(d)+", "+clockOf(d,":"),sec:a.n/SR,segs:segs,blob:b};
   return put(t).then(function(ok){lsSet(DRAFT,null);t.temp=!ok;takes.unshift(t);say((why?why+" ":"")+"Saved. "+fmt(t.sec)+(ok?"":", but this browser can't keep it, so download it before you leave."),"ok");list();
    var c=$("#lxRecs");try{c.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}catch(e){}})})})
 .catch(function(e){R.left=segs;say("Couldn't make the file. "+(e&&e.message&&!/fetch|network|load failed/i.test(e.message)?e.message.replace(/\.?$/,"."):"The connection dropped.")+" Your recording is still here: check the connection and tap Make the file.");lost(segs)})
 .then(function(){files={};bar.hidden=true;R.busy=false;paint()})}

/* ---------- where recordings are kept: this browser only ---------- */
var takes=[],DB=null;
function db(){if(DB)return DB;DB=new Promise(function(res){try{var r=indexedDB.open("mblight",1);r.onupgradeneeded=function(){r.result.createObjectStore("takes",{keyPath:"id"})};r.onsuccess=function(){res(r.result)};r.onerror=r.onblocked=function(){res(null)}}catch(e){res(null)}});return DB}
function store(mode,f){return db().then(function(d){if(!d)return null;return new Promise(function(res){try{var x=d.transaction("takes",mode),q=f(x.objectStore("takes"));x.oncomplete=function(){res(q&&q.result||true)};x.onerror=x.onabort=function(){res(null)}}catch(e){res(null)}})})}
function put(t){return store("readwrite",function(s){return s.put({id:t.id,name:t.name,file:t.file,when:t.when,sec:t.sec,segs:t.segs,blob:t.blob})})}
function drop(t){takes.splice(takes.indexOf(t),1);if(t.url)URL.revokeObjectURL(t.url);list();return store("readwrite",function(s){return s.delete(t.id)})}

/* ---------- the screen ---------- */
var css=document.createElement("style");
css.textContent=
 'body.lite>.top,body.lite>.hero,body.lite>.lxin,body.lite>.find,body.lite>#msg:empty,body.lite>main,body.lite>.note,body.lite>.pl{display:none!important}'+
 '#lite{max-width:560px;margin:0 auto;padding-bottom:112px}'+
 '#lite h1{font-size:28px}#lite .lxsub{margin:2px 0 12px;color:var(--mute)}'+
 '.lxnow{display:grid;grid-template-columns:84px 1fr;gap:12px;align-items:center}'+
 '.lxcov{position:relative;width:84px;height:84px;border-radius:12px;overflow:hidden;background:#0a1424}.lxcov img,.lxcov .mbArt{width:100%;height:100%;object-fit:cover;display:block}'+
 '.lxnow label{display:block;font-size:14px;font-weight:700;color:var(--mute);margin:0 0 3px}'+
 '.lxnow select{width:100%;min-height:48px;font:700 17px/1.2 Calibri,Carlito,Arial,sans-serif;color:var(--ink);background:var(--card);border:2px solid var(--line);border-radius:12px;padding:6px 8px}'+
 '#lite .lxseek{display:flex;align-items:center;gap:8px;margin:10px 0 4px;font-size:14px;color:var(--mute);font-variant-numeric:tabular-nums}#lite .lxseek input{flex:1;min-width:0;height:36px;margin:0;accent-color:var(--gold)}'+
 '#lite h2{font-size:18px;margin:8px 0 6px}'+
 '.lxsty{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:8px}'+
 '.lxsty button{min-height:54px;padding:4px 6px;border-radius:12px;border:1px solid var(--line);background:var(--card);font-weight:700;font-size:16px;line-height:1.15;touch-action:manipulation}'+
 '.lxsty button[aria-pressed="true"]{background:var(--on);color:var(--onink);border-color:var(--on)}.lxsty button.wait{outline:2px dashed var(--gold);outline-offset:-4px}'+
 '#lite button:focus-visible,#lite select:focus-visible,#lite a:focus-visible,#lite input:focus-visible,#lite summary:focus-visible{outline:3px solid var(--gold);outline-offset:2px}'+
 '#lxSay{min-height:1.45em;margin:12px 0 4px;color:var(--ink)}#lxBar{width:100%;height:12px;accent-color:var(--red)}'+
 '.lxtake{border:1px solid var(--line);border-radius:14px;background:var(--card);padding:12px;margin:0 0 10px}.lxtake b{font:700 17px/1.2 Cambria,Georgia,serif}.lxtake p{margin:2px 0 8px;color:var(--mute);font-size:14px}'+
 '.lxtake audio{width:100%;height:44px;display:block}.lxtake .acts{margin-top:8px}.lxtake summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700;color:var(--mute)}'+
 '.lxtake ol{margin:0 0 4px;padding:0;list-style:none;font-variant-numeric:tabular-nums}.lxtake li{display:grid;grid-template-columns:52px 1fr;padding:3px 0}'+
 '.lxfull{margin:18px 0 0;padding:12px 14px;border:1px solid var(--line);border-radius:14px;background:var(--card)}.lxfull p{margin:2px 0 10px;color:var(--mute);font-size:15px}.lxfull .btn{display:inline-flex;align-items:center;text-decoration:none}'+
 '.lxdock{position:fixed;left:0;right:0;bottom:0;z-index:6;background:var(--card);border-top:1px solid var(--line);box-shadow:0 -4px 16px rgba(0,0,0,.12);padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px))}'+
 '.lxdock div{max-width:560px;margin:0 auto;display:grid;grid-template-columns:72px 1fr;gap:10px}'+
 '.lxdock button{min-height:64px;border-radius:16px;font-weight:700;font-size:20px;border:1px solid var(--line);background:var(--soft);touch-action:manipulation}'+
 '#lxRec{background:#c62828;border-color:#c62828;color:#fff;font-variant-numeric:tabular-nums}#lxRec.on{background:var(--card);color:var(--red);border:3px solid var(--red)}#lxRec:disabled{opacity:.6}'+
 '#lxRec .d{display:inline-block;width:14px;height:14px;border-radius:50%;background:currentColor;margin-right:8px;vertical-align:-1px}#lxRec.on .d{border-radius:3px}';
document.head.appendChild(css);
var box=document.createElement("section");box.id="lite";box.hidden=true;box.setAttribute("aria-label","Light studio");
box.innerHTML='<div class="top"><button class="btn" id="lxBack" type="button">← Music Catalog</button><button class="btn" id="lxTheme" type="button">Light / Dark</button></div>'+
 '<h1 tabindex="-1" id="lxH">Light studio</h1><p class="lxsub">Play a song, switch styles while it plays, and record what you hear.</p><div id="lxLost"></div>'+
 '<div class="lxnow"><div class="lxcov" id="lxCov" aria-hidden="true"></div><div><label for="lxSong">Song</label><select id="lxSong"></select></div></div>'+
 '<div class="lxseek"><span id="lxCur">0:00</span><input type="range" id="lxSeek" min="0" max="1000" value="0" aria-label="Position in the song"><span id="lxDur">0:00</span></div>'+
 '<h2 id="lxSH">Style</h2><div class="lxsty" id="lxSty" role="group" aria-labelledby="lxSH"></div>'+
 '<div id="lxSay" role="status" aria-live="polite"></div><progress id="lxBar" max="1" value="0" hidden aria-label="Making your file"></progress>'+
 '<div id="lxRecs"></div>'+
 '<div class="lxfull"><h2 style="margin-top:0">Want more control?</h2><p>The full studio opens this song in parts: drums, bass, tune, effects and all.</p><a class="btn" id="lxFull" href="studio.html">Open the full studio</a></div>'+
 '<div class="lxdock"><div><button type="button" id="lxPP" aria-label="Play">▶</button><button type="button" id="lxRec"><span class="d" aria-hidden="true"></span><span id="lxRecT">Record</span></button></div></div>';
document.body.insertBefore(box,M.bar);

/* songs, with the everyday albums first and the holiday ones last */
(function(){var late=function(al){return/christmas|hanukkah|holiday/i.test(al.genre)||typeof al.shelf==="string"},g=C.albums.map(function(al,ai){return[late(al)?1:0,al.id==="livebandhouse"?-1:ai,al,ai]}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]});
 $("#lxSong").innerHTML=g.map(function(x){return'<optgroup label="'+esc(x[2].title)+'">'+x[2].tracks.map(function(tr,ti){return'<option value="t'+x[3]+"_"+ti+'">'+esc(tr.t)+"</option>"}).join("")+"</optgroup>"}).join("")})();
function qi(id){for(var i=0;i<Q.length;i++)if(Q[i].id===id)return i;return-1}
function bySt(st){for(var i=0;i<Q.length;i++)if(Q[i].tr.st===st)return i;return-1}
function picked(){var i=qi($("#lxSong").value);return i<0?0:i}
(function(){var i=qi(lsGet(LAST)||"");if(i<0)i=bySt("double-up");if(i>=0)$("#lxSong").value=Q[i].id})();
function say(t,k){var s=$("#lxSay");s.textContent=t||"";s.style.fontWeight=k?"700":""}
var shown="";
function song(){var i=M.cur()>=0?M.cur():picked(),q=Q[i];
 if(shown!==q.id){shown=q.id;$("#lxSong").value=q.id;lsSet(LAST,q.id);
  $("#lxCov").innerHTML=q.al.cover?'<img src="'+esc(q.al.cover)+'" alt="">':window.MBArt?window.MBArt.svg("cover",q.al.art||{seed:q.ai}):"";
  var each=q.al.each,vs=q.tr.v?VER.filter(function(v){return v[0]==="orig"||q.tr.v[v[0]]}):[["orig","Original"]];
  $("#lxSty").innerHTML=vs.map(function(v){return'<button type="button" data-k="'+v[0]+'" '+(each?'data-qv="'+q.ai+":"+q.ti+":":'data-ver="'+q.ai+":")+v[0]+'">'+esc(v[1])+"</button>"}).join("")}
 var m=M.verOf(q.al,q.tr);document.querySelectorAll("#lxSty [data-k]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-k")===m))});
 $("#lxFull").href=M.toStudio(q.al,q.tr);$("#lxFull").textContent=q.tr.st?"Open "+q.tr.t.replace(/ \([^)]*\)$/,"")+" in the full studio":"Open the full studio"}
function clock(){var t=fmt(total()),b=$("#recb");
 /* only the words change, and only when they differ: rebuilding the button under a finger could lose the tap */
 function put(e,x){if(e.textContent!==x)e.textContent=x}
 put($("#lxRecT"),(R.busy?"Making your file":R.on?"Stop and save "+t:can(Q[M.cur()<0?picked():M.cur()])?"Record":"Recording is off"));
 put(b,R.busy?"Making your file":R.on?"■ Stop and save "+t:"● Record")}
function paint(){var on=M.cur()>=0&&!M.audio().paused,b=$("#recb");song();
 $("#lxPP").textContent=on?"❚❚":"▶";$("#lxPP").setAttribute("aria-label",on?"Pause":"Play");if(on)hush();
 var no=!R.on&&!can(Q[M.cur()<0?picked():M.cur()]);b.hidden=M.cur()<0||no;b.classList.toggle("on",R.on);$("#lxRec").classList.toggle("on",R.on);b.disabled=R.busy;$("#lxRec").disabled=R.busy||no;clock();
 if(R.on&&!on&&!R.open)say("Paused, so Record is waiting. Press play to go on, or Stop and save.");else if(R.on&&on)say("Recording. Switch styles any time.")}
var drag=false;
setInterval(function(){if(R.on)go();if(box.hidden)return;var a=M.audio(),d=M.cur()>=0?M.dur():0;$("#lxDur").textContent=fmt(d);if(!drag){$("#lxCur").textContent=fmt(d?a.currentTime:0);$("#lxSeek").value=d?Math.round(a.currentTime/d*1000):0}},250);
$("#lxSeek").addEventListener("input",function(){drag=true;$("#lxCur").textContent=fmt(M.dur()*this.value/1000)});
$("#lxSeek").addEventListener("change",function(){drag=false;if(M.cur()>=0)M.seekTo(M.dur()*this.value/1000)});
$("#lxSong").addEventListener("change",function(){var i=picked();if(i!==M.cur())M.play(i)});
$("#lxPP").onclick=function(){M.play(M.cur()<0?picked():M.cur())};
$("#lxRec").onclick=$("#recb").onclick=function(){if(R.on)stop();else start()};
$("#lxSty").addEventListener("click",function(){setTimeout(paint,0)});
$("#lxTheme").onclick=function(){$("#theme").click()};

/* a recording and the live song never sound at once */
function hush(but){box.querySelectorAll("audio").forEach(function(a){if(a!==but&&!a.paused)a.pause()})}
function share(t){try{return!!(navigator.canShare&&navigator.canShare({files:[new File([t.blob],t.file,{type:"audio/mpeg"})]}))}catch(e){return false}}
function save(t){if(window.__lightSave){window.__lightSave(t.blob,t.file,say);return}
 var a=document.createElement("a");a.href=t.url;a.download=t.file;document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500);say("Downloaded as "+t.file+". It's in your Downloads.","ok")}
function list(){var h=$("#lxRecs");h.innerHTML=takes.length?"<h2>My recordings</h2>":"";
 takes.forEach(function(t){if(!t.url)t.url=URL.createObjectURL(t.blob);var st=story(t.segs),many=st.some(function(x){return x.t!==st[0].t}),d=document.createElement("div");d.className="lxtake";
  d.innerHTML="<b>"+esc(t.name)+"</b><p>"+fmt(t.sec)+" · "+esc(t.when)+" · "+(st.length===1?"no switches":(st.length-1)+(st.length===2?" switch":" switches"))+'</p><audio controls preload="metadata" src="'+t.url+'"></audio>'+
   '<div class="acts"><button type="button" class="btn pri" data-a="save">Download MP3</button>'+(share(t)?'<button type="button" class="btn" data-a="share">Share</button>':"")+'<button type="button" class="btn" data-a="del">Delete</button></div>'+
   "<details><summary>What you played</summary><ol>"+st.map(function(x){return"<li><span>"+fmt(x.at)+"</span><span>"+esc((many?x.t+", ":"")+vName(x.v))+"</span></li>"}).join("")+"</ol></details>";
  d.querySelector("audio").addEventListener("play",function(){hush(this);var a=M.audio();if(!a.paused)a.pause()});
  d.addEventListener("click",function(e){var b=e.target.closest("[data-a]");if(!b)return;var k=b.getAttribute("data-a");
   if(k==="save")save(t);
   else if(k==="share")navigator.share({files:[new File([t.blob],t.file,{type:"audio/mpeg"})],title:t.name}).catch(function(){});
   else if(b.dataset.sure){drop(t);say("Deleted.")}else{b.dataset.sure="1";b.textContent="Tap again to delete";setTimeout(function(){delete b.dataset.sure;b.textContent="Delete"},4000)}});
  h.appendChild(d)})}
/* a recording that never became a file: the tab closed, or the connection dropped */
var inTxt=$("#lxIn .lxs").textContent;
function lost(segs){var h=$("#lxLost");h.innerHTML='<div class="lxtake"><b>A recording is waiting</b><p>'+fmt(sum(segs))+' of "'+esc(segs[0].t)+'" was recorded but not saved yet.</p><div class="acts"><button type="button" class="btn pri" data-l="1">Make the file</button><button type="button" class="btn" data-l="0">Throw it away</button></div></div>';
 h.querySelectorAll("[data-l]").forEach(function(b){b.onclick=function(){if(R.busy||R.on)return;h.innerHTML="";if(b.getAttribute("data-l")==="1")finish(segs);else lsSet(DRAFT,null);$("#lxIn .lxs").textContent=inTxt}})}
(function(){var g=null;try{g=JSON.parse(lsGet(DRAFT)||"null")}catch(e){}
 if(Array.isArray(g))g=g.filter(function(x){try{return x&&new URL(x.u).origin===location.origin&&x.b>x.a&&x.a>=0}catch(e){return false}});if(g&&g.length&&sum(g)>=1){lost(g);$("#lxIn .lxs").textContent="A recording from last time is waiting to be saved."}})();
store("readonly",function(s){return s.getAll()}).then(function(a){if(Array.isArray(a)){takes=takes.concat(a.filter(function(x){return x&&x.blob&&!takes.some(function(t){return t.id===x.id})}).sort(function(x,y){return x.id<y.id?1:-1}));list()}});

/* opening and closing: store.html#light, or #light=double-up to start on a song */
function openLite(){if(!box.hidden)return;document.body.classList.add("lite");box.hidden=false;paint();window.scrollTo(0,0);if(!/^#light/.test(location.hash))try{history.pushState(null,"","#light")}catch(e){}}
function closeLite(){if(box.hidden)return;document.body.classList.remove("lite");box.hidden=true;M.fit();var li=M.cur()>=0&&document.getElementById(Q[M.cur()].id);if(li)try{li.scrollIntoView({block:"center"})}catch(e){}}
$("#lxBack").onclick=function(){try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}closeLite()};
$("#lxIn").onclick=function(e){e.preventDefault();openLite();try{$("#lxH").focus({preventScroll:true})}catch(x){}};
function hash(){var m=/^#light(?:=([a-z0-9-]+))?$/.exec(location.hash||"");if(!m){closeLite();return}
 if(m[1]&&M.cur()<0){var i=bySt(m[1]);if(i>=0){$("#lxSong").value=Q[i].id;shown=""}}openLite();paint()}
window.addEventListener("hashchange",hash);window.addEventListener("popstate",hash);
window.addEventListener("pagehide",function(){if(R.on)draft()});

M.rec.go=go;M.rec.cut=cut;M.rec.ended=ended;M.rec.paint=paint;
window.__mbLight={state:R,takes:function(){return takes},start:start,stop:stop,open:openLite,close:closeLite,build:build,total:total};
if(/^#light/.test(location.hash))hash();else paint();
})();
