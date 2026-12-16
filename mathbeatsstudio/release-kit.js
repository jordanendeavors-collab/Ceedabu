/* Math Beats Studio: one-click release kit (added Dec 12, 2026)
   One button makes a zip with everything a music distributor asks for, for the track in the studio:
   - the WAV (44.1 kHz 16-bit stereo, from the studio's own save)
   - the cover sized to 3000 x 3000 JPG, if a picture is picked
   - track info.csv with the details every upload form asks for
   - upload checklist.txt
   It works with any distributor, so switching is easy. Nothing is uploaded or sent anywhere: the zip is
   saved on this device. Album details are kept on this device for the next track. */
(function(){
"use strict";
var MB=window.__mb;if(!MB||!MB.renderAudio||!MB.wavBlob)return;
if(document.getElementById("rkBar"))return;
function $(q){return document.querySelector(q)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function clean(s){return String(s||"").replace(/[\\\/:*?"<>|]+/g," ").replace(/\s+/g," ").trim()}
function fmtLen(s){var m=Math.floor(s/60),x=Math.round(s%60);if(x===60){m++;x=0}return m+":"+(x<10?"0":"")+x}

/* ---------- tiny zip writer (stored, no compression: WAV and JPG don't shrink anyway) ---------- */
var CRC=(function(){var t=new Uint32Array(256);for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u8){var c=0xFFFFFFFF;for(var i=0;i<u8.length;i++)c=CRC[(c^u8[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
function utf8(s){return new TextEncoder().encode(s)}
function dosTime(d){return{t:(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),d:((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate()}}
function zip(files){/* files: [{name, data:Uint8Array}] */
 var parts=[],cen=[],off=0,now=dosTime(new Date());
 files.forEach(function(f){var nm=utf8(f.name),crc=crc32(f.data),sz=f.data.length,h=new DataView(new ArrayBuffer(30));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);
  h.setUint16(10,now.t,true);h.setUint16(12,now.d,true);h.setUint32(14,crc,true);h.setUint32(18,sz,true);h.setUint32(22,sz,true);
  h.setUint16(26,nm.length,true);h.setUint16(28,0,true);
  parts.push(new Uint8Array(h.buffer),nm,f.data);
  var c=new DataView(new ArrayBuffer(46));
  c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,0,true);
  c.setUint16(12,now.t,true);c.setUint16(14,now.d,true);c.setUint32(16,crc,true);c.setUint32(20,sz,true);c.setUint32(24,sz,true);
  c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
  cen.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+sz});
 var cs=0;cen.forEach(function(p){cs+=p.length});
 var e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);
 e.setUint32(12,cs,true);e.setUint32(16,off,true);
 return new Blob(parts.concat(cen,[new Uint8Array(e.buffer)]),{type:"application/zip"})}
window.__mbZip=zip;

/* ---------- cover: center-cropped to 3000 x 3000 JPG ---------- */
var cover=null;/* {w,h,img} */
function loadCover(file){return new Promise(function(res,rej){
 if(!file){res(null);return}
 if(!/^image\/(jpeg|png|webp|gif)$/.test(file.type)){rej(new Error("Pick a JPG or PNG picture for the cover."));return}
 var fr=new FileReader();fr.onerror=function(){rej(new Error("That picture didn't open."))};
 fr.onload=function(){var im=new Image();im.onload=function(){res({w:im.naturalWidth,h:im.naturalHeight,img:im})};im.onerror=function(){rej(new Error("That picture didn't open."))};im.src=fr.result};
 fr.readAsDataURL(file)})}
function coverJpg(c){return new Promise(function(res,rej){
 var N=3000,cv=document.createElement("canvas");cv.width=N;cv.height=N;var g=cv.getContext("2d");
 if(!g){rej(new Error("This browser can't size the cover."));return}
 var s=Math.min(c.w,c.h),sx=(c.w-s)/2,sy=(c.h-s)/2;g.fillStyle="#000";g.fillRect(0,0,N,N);g.imageSmoothingQuality="high";
 g.drawImage(c.img,sx,sy,s,s,0,0,N,N);
 cv.toBlob(function(b){b?res(b):rej(new Error("The cover didn't save."))},"image/jpeg",.92)})}

/* ---------- words stores don't allow in titles ---------- */
var RISKY=/\b(adhd|autis\w*|therap\w*|cures?|treat\w*|medic\w*|anxiety|insomnia|depress\w*|clinical\w*)\b/i;

/* ---------- the bar ---------- */
var GENRES=["Electronic","Dance","Ambient","Christian & Gospel","Holiday","Instrumental","Hip Hop/Rap","Pop","Classical Crossover","Soundtrack"];
var st={album:lsGet("rkAlbum")||"",artist:lsGet("rkArtist")||"CeeDaBU",num:lsGet("rkNum")||"1",year:lsGet("rkYear")||String(new Date().getFullYear()),genre:lsGet("rkGenre")||"Electronic"};
var bar=document.createElement("div");bar.className="bar";bar.id="rkBar";bar.setAttribute("aria-label","Release kit");
bar.innerHTML='<b class="k">Release kit</b>'+
 '<label class="k">Artist<input type="text" id="rkArtist" maxlength="60" autocomplete="off" style="width:110px" value="'+esc(st.artist)+'"></label>'+
 '<label class="k">Album<input type="text" id="rkAlbum" maxlength="80" autocomplete="off" style="width:150px" placeholder="Album or single name" value="'+esc(st.album)+'"></label>'+
 '<label class="k">Track #<input type="number" id="rkNum" min="1" max="99" style="width:60px" value="'+esc(st.num)+'"></label>'+
 '<label class="k">Year<input type="number" id="rkYear" min="2000" max="2100" style="width:76px" value="'+esc(st.year)+'"></label>'+
 '<label class="k">Genre<select id="rkGenre">'+GENRES.map(function(g){return'<option'+(g===st.genre?" selected":"")+">"+esc(g)+"</option>"}).join("")+'</select></label>'+
 '<label class="k">Cover picture<input type="file" id="rkCover" accept="image/jpeg,image/png,image/webp"></label>'+
 '<button class="pri" id="rkGo" title="Zip with the WAV, a 3000 x 3000 cover, track details and an upload checklist">⬇ Make release kit</button>'+
 '<span class="k" id="rkNote" style="flex-basis:100%;font-size:13px;opacity:.85">Uses the track name and length from Save as audio. Saves one zip on this device. '+
 '<a href="store.html">Open the CeeDaBU Music Catalog</a></span>';
var xp=document.getElementById("xpBar");
if(xp&&xp.parentNode)xp.parentNode.insertBefore(bar,xp.nextSibling);else document.body.appendChild(bar);
["rkArtist","rkAlbum","rkNum","rkYear","rkGenre"].forEach(function(id){var e=document.getElementById(id);e.addEventListener("change",function(){lsSet(id,e.value)})});
$("#rkCover").addEventListener("change",function(){var f=this.files&&this.files[0];cover=null;
 loadCover(f).then(function(c){cover=c;if(!c)return;
  note(c.w<3000||c.h<3000?"Cover picked ("+c.w+" x "+c.h+"). Stores ask for 3000 x 3000, so it will be enlarged and may look soft.":"Cover picked ("+c.w+" x "+c.h+"). It will be cropped to a square at 3000 x 3000.")},
  function(e){note(e.message)})});
function note(t){var n=$("#rkNote");if(n)n.firstChild.textContent=t+" "}
function msg(t){var m=document.getElementById("msg");if(m)m.textContent=t;note(t)}

function csvCell(v){v=String(v==null?"":v);return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
function trackCsv(d){
 var rows=[
  ["Artist",d.artist],["Album or single",d.album],["Track number",d.num],["Track title",d.title],["Version","Original"],
  ["Primary genre",d.genre],["Release year",d.year],["Length",d.len],["Tempo (BPM)",d.bpm],["Tuning",d.tun],
  ["Explicit","No"],["Language","Instrumental (no lyrics)"],["Made with AI help","Yes. Melodies and patterns were written in Math Beats Studio with AI help. Answer yes on every AI question."],
  ["ISRC","Leave blank so your distributor assigns one."],["UPC","Leave blank so your distributor assigns one."],
  ["Songwriter or composer","Your legal name (stores need a real name here, not the artist name)"],
  ["Producer",d.artist],["Sound recording copyright","℗ "+d.year+" "+d.artist],["Composition copyright","© "+d.year+" "+d.artist+" (for a public domain melody, list the composer as Traditional or the original composer)"],
  ["Audio file",d.wav],["Cover file",d.cover||"Not added. Stores need a 3000 x 3000 JPG cover before upload."],["Made in","Math Beats Studio, "+new Date().toISOString().slice(0,10)]];
 return"﻿Field,Value\r\n"+rows.map(function(r){return csvCell(r[0])+","+csvCell(r[1])}).join("\r\n")+"\r\n"}
function checklist(d){return[
 "UPLOAD CHECKLIST: "+d.album+", track "+d.num+": "+d.title,
 "Made in Math Beats Studio on "+new Date().toISOString().slice(0,10)+". Works with any distributor.",
 "",
 "BEFORE YOU UPLOAD",
 "[ ] Play the WAV all the way through on headphones and in the car.",
 "[ ] Cover is 3000 x 3000 JPG with no web addresses, prices, store logos or blurry text.",
 "[ ] Title makes no health or medical claim (no ADHD, therapy, cure). Focus or study is fine.",
 "[ ] Artist name is spelled the same on every track: "+d.artist,
 "[ ] Any melody you didn't write is public domain (published before 1931) or you have a license.",
 "",
 "IN THE DISTRIBUTOR'S UPLOAD FORM",
 "[ ] Copy each answer from track info.csv.",
 "[ ] Upload the WAV, not an MP3.",
 "[ ] Say YES to every question about AI-made or AI-assisted music.",
 "[ ] Leave ISRC and UPC blank so the distributor assigns them.",
 "[ ] If the distributor lets you pick a release date, pick one a few weeks out so the stores can all go live the same day.",
 "[ ] Select every store you want, including Amazon Music.",
 "",
 "AFTER IT'S LIVE",
 "[ ] Paste the Amazon Music, Spotify and Apple Music links into store-catalog.js so they show on your CeeDaBU store page.",
 "[ ] Keep this zip. It is your master copy, so you can move to another distributor any time.",
 "",
 "Music stores set their own rules and change them. Check the distributor's current rules on its own site before you upload."
].join("\r\n")+"\r\n"}

var busy=false;
$("#rkGo").addEventListener("click",function(){
 if(busy)return;
 var title=clean(($("#xpName")||{}).value)||"Untitled",artist=clean($("#rkArtist").value)||"CeeDaBU",album=clean($("#rkAlbum").value)||title,
  num=Math.max(1,Math.min(99,parseInt($("#rkNum").value,10)||1)),year=String(parseInt($("#rkYear").value,10)||new Date().getFullYear()),genre=$("#rkGenre").value;
 var rw=(title+" "+album).match(RISKY);
 if(rw&&!window.confirm('The name has the word "'+rw[0]+'". Stores can turn down health or medical words like ADHD or therapy, and focus or study is safer. Make the kit anyway?'))return;
 var lenV=($("#xpLen")||{}).value||"song",sec;
 try{sec=lenV==="song"?MB.songSeconds():Math.max(5,Math.min(600,+lenV||180))}catch(e){sec=180}
 if(lenV==="song"&&MB.S&&!MB.S.songOn)note("Song mode is off, so this kit has 8 bars of the scene you picked.");
 var nn=(num<10?"0":"")+num,wavName=nn+" "+title+".wav",coverName="cover 3000x3000.jpg",kitName=album+" - "+nn+" "+title+" release kit.zip";
 busy=true;$("#rkGo").disabled=true;var t0=Date.now();
 msg("Building the release kit: rendering "+fmtLen(sec)+" of audio...");
 setTimeout(function(){
  var audio;
  MB.renderAudio(sec,{cut:lenV!=="song"}).then(function(a){audio=a;msg("Building the release kit: packing the WAV"+(cover?" and cover":"")+"...");
   return Promise.all([MB.wavBlob(a).arrayBuffer(),cover?coverJpg(cover).then(function(b){return b.arrayBuffer()}):null])})
  .then(function(r){
   var S=MB.S||{},d={artist:artist,album:album,num:num,title:title,genre:genre,year:year,len:fmtLen(audio.sec),bpm:S.bpm||"",tun:S.tun||"",wav:wavName,cover:r[1]?coverName:""};
   var files=[{name:wavName,data:new Uint8Array(r[0])}];
   if(r[1])files.push({name:coverName,data:new Uint8Array(r[1])});
   files.push({name:"track info.csv",data:utf8(trackCsv(d))},{name:"upload checklist.txt",data:utf8(checklist(d))});
   var z=zip(files),url=URL.createObjectURL(z),a=document.createElement("a");a.href=url;a.download=kitName;document.body.appendChild(a);a.click();
   setTimeout(function(){a.remove();URL.revokeObjectURL(url)},60000);
   $("#rkNum").value=String(Math.min(99,num+1));lsSet("rkNum",$("#rkNum").value);lsSet("rkAlbum",album);lsSet("rkArtist",artist);
   msg("Saved "+kitName+" ("+(z.size/1048576).toFixed(1)+" MB, built in "+((Date.now()-t0)/1000).toFixed(0)+" s). Track number moved to "+(num+1)+" for the next one.")})
  .catch(function(e){msg("The release kit didn't finish: "+(e&&e.message||e))})
  .then(function(){busy=false;$("#rkGo").disabled=false})},30)});

/* store link on the My music card */
function addStoreLink(){var mm=document.getElementById("mmCard");if(!mm||document.getElementById("mmStoreLink"))return!!mm;
 var p=document.createElement("p");p.id="mmStoreLink";p.style.cssText="margin:8px 0 0;font-size:14px";
 p.innerHTML='<a href="store.html">All of CeeDaBU\'s albums in the Music Catalog →</a>';mm.appendChild(p);return true}
if(!addStoreLink()){var tries=0,iv=setInterval(function(){if(addStoreLink()||++tries>20)clearInterval(iv)},500)}

/* small album covers under the Christmas album card: "More from CeeDaBU" (added Dec 12, 2026).
   It lists every album in store-catalog.js marked shelf:true, so adding an album there adds it here too. */
function shelfAlbums(){var c=window.CEEDABU_STORE;return c&&c.albums?c.albums.filter(function(a){return a.shelf&&a.cover}):[]}
function addShelf(){var mm=document.getElementById("mmCard");if(!mm)return false;if(document.getElementById("mbShelf"))return true;
 var list=shelfAlbums();if(!list.length)return true;
 if(!document.getElementById("mbShelfCss")){var css=document.createElement("style");css.id="mbShelfCss";
  css.textContent='#mbShelf{margin:0 0 8px}#mbShelf h3{font:700 15px/1.2 Cambria,Georgia,serif;margin:0 0 6px;color:var(--mute)}'+
  '#mbShelf .row{display:flex;gap:10px;overflow-x:auto;padding:2px 2px 8px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}'+
  '#mbShelf a{flex:0 0 76px;width:76px;text-decoration:none;color:var(--ink);scroll-snap-align:start;font-size:12px;line-height:1.2}'+
  '#mbShelf img{display:block;width:76px;height:76px;border-radius:8px;border:1px solid var(--line);object-fit:cover;margin:0 0 4px;background:#0a1424}'+
  '#mbShelf a:focus-visible img{outline:3px solid var(--gold);outline-offset:2px}';document.head.appendChild(css)}
 var d=document.createElement("section");d.id="mbShelf";d.setAttribute("aria-label","More from CeeDaBU");
 d.innerHTML='<h3>More from CeeDaBU</h3><div class="row">'+list.map(function(a){
  return'<a href="store.html#al-'+esc(a.id)+'" title="'+esc(a.title)+'"><img src="'+esc(a.cover)+'" alt="" loading="lazy" width="76" height="76">'+esc(a.title)+"</a>"}).join("")+"</div>";
 mm.parentNode.insertBefore(d,mm.nextSibling);return true}
function startShelf(){if(addShelf())return;var t=0,iv=setInterval(function(){if(addShelf()||++t>20)clearInterval(iv)},500)}
if(window.CEEDABU_STORE)startShelf();
else{var sc=document.createElement("script");sc.src="store-catalog.js";sc.onload=startShelf;document.head.appendChild(sc)}
window.__mbReleaseKit={zip:zip,trackCsv:trackCsv,checklist:checklist,risky:RISKY,shelf:shelfAlbums};
})();
