/* Math Beats Studio: My beats (added Dec 12, 2026)
   Named save slots for the studio. The studio itself keeps one working beat ("mbstudio2");
   this keeps as many as the device has room for.
   - Save a beat with a name, then Load, Rename or Delete it later.
   - Before anything replaces the working beat (a starter, a song beat, Starlight Equation,
     an album plan, or another saved beat), the current beat is kept as an auto-save.
   - Download a beat as a small file, or open one, to move it to Drive or another device.
   - First open: the beat already on this device (and the "Restore my setup" backup, if any)
     become saved beats, so nothing made before this update is lost.
   Saves on this device and browser only (localStorage, every call wrapped in try/catch).
   No outside services. Runs on top of studio.html through window.__mb. */
(function(){
"use strict";
var KEY="mbbeats1",GUARD="mbbeatsguard",NOTE="mbbeatsnote",MAXAUTO=8,MAXFILE=3*1048576;
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}
function lsDel(k){try{localStorage.removeItem(k)}catch(e){}}
function $(q){return document.querySelector(q)}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* ---------- safety net: if a loaded beat stops the page from starting, put the last good beat back ---------- */
var MB=window.__mb,guard=lsGet(GUARD);
if(guard){
 var okStart=!!(MB&&MB.S&&MB.S.tracks&&MB.S.tracks.length);
 if(okStart)lsDel(GUARD);
 else{try{var g=JSON.parse(guard);lsDel(GUARD);if(g&&g.prev)lsSet("mbstudio2",g.prev);else lsDel("mbstudio2");lsSet(NOTE,JSON.stringify({bad:g&&g.name||"that beat"}));location.reload()}catch(e){lsDel(GUARD)}return}}
if(!MB||!MB.S)return;
var S=MB.S;

/* ---------- storage ---------- */
var memList=null,lastErr="";
function read(){
 var j=lsGet(KEY);if(j===null)return memList||[];
 try{var o=JSON.parse(j);if(o&&Array.isArray(o.list))return o.list.filter(okSlot)}catch(e){}
 return memList||[]}
function write(list){
 memList=list;var j=JSON.stringify({v:1,list:list});
 if(lsSet(KEY,j)){lastErr="";return true}
 lastErr="full";return false}
function okSlot(x){return x&&typeof x==="object"&&typeof x.name==="string"&&x.d&&typeof x.d.studio==="string"}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}

/* a beat is valid when the studio can rebuild it */
function okStudio(str){
 try{var o=JSON.parse(str);if(!o||typeof o!=="object")return false;
  if(!Array.isArray(o.tracks)||!o.tracks.length||o.tracks.length>64)return false;
  if(!Array.isArray(o.scenes)||o.scenes.length!==4)return false;
  for(var s=0;s<4;s++)if(!Array.isArray(o.scenes[s]))return false;
  for(var i=0;i<o.tracks.length;i++){var t=o.tracks[i];
   if(!t||typeof t!=="object"||!Array.isArray(t.clips)||!t.clips.length)return false;
   for(var c=0;c<t.clips.length;c++)if(!Array.isArray(t.clips[c]))return false}
  return true}catch(e){return false}}

/* what one beat is: the studio state, plus the arrangement strip and the song-beat card that go with it */
function snapshot(){
 try{MB.save()}catch(e){}
 return{studio:lsGet("mbstudio2")||"",mode:modePart(lsGet("mbstudiomode1")),sb:lsGet("mbsongbeat1")||""}}
function modePart(j){if(!j)return"";try{var o=JSON.parse(j);return JSON.stringify({genre:o.genre,secs:o.secs,names:o.names})}catch(e){return""}}
function same(a,b){return a.studio===b.studio&&(a.mode||"")===(b.mode||"")}
function dupOf(d,list){for(var i=0;i<list.length;i++)if(same(list[i].d,d))return list[i];return null}

function uniqueName(n,list,skip){
 n=String(n||"").replace(/\s+/g," ").trim().slice(0,60)||"My beat";
 var taken={};list.forEach(function(x){if(x!==skip)taken[x.name.toLowerCase()]=1});
 if(!taken[n.toLowerCase()])return n;
 for(var k=2;k<999;k++){var m=n+" ("+k+")";if(!taken[m.toLowerCase()])return m}return n}
function when(t){try{var d=new Date(t);return d.toLocaleDateString(undefined,{month:"short",day:"numeric"})+", "+d.toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"})}catch(e){return""}}
function kb(n){return n<1024?n+" bytes":n<1048576?Math.round(n/1024)+" KB":(n/1048576).toFixed(1)+" MB"}
function trimAuto(list){var a=list.filter(function(x){return x.auto});if(a.length<=MAXAUTO)return list;
 a.sort(function(p,q){return p.t-q.t});var drop=a.slice(0,a.length-MAXAUTO);return list.filter(function(x){return drop.indexOf(x)<0})}

/* save with room checks: if the device is full, drop the oldest auto-saves and try again */
function commit(list){
 if(write(list))return true;
 var a=list.filter(function(x){return x.auto}).sort(function(p,q){return p.t-q.t});
 while(a.length){var old=a.shift();list=list.filter(function(x){return x!==old});if(write(list))return true}
 return false}

/* ---------- actions ---------- */
function saveNamed(name){
 var d=snapshot();if(!okStudio(d.studio)){say("There's nothing to save yet. Make a change, then save.");return}
 var list=read(),same0=dupOf(d,list);
 if(same0&&!same0.auto){say("This beat is already saved as “"+same0.name+"”.");paint(same0.id);return}
 if(same0&&same0.auto){same0.auto=false;same0.name=uniqueName(name,list,same0);same0.t=Date.now();same0.why="";
  if(!commit(list)){full();return}say("Saved as “"+same0.name+"”.");paint(same0.id);return}
 var x={id:uid(),name:uniqueName(name,list),t:Date.now(),auto:false,d:d};list.unshift(x);
 if(!commit(list)){full();return}
 say("Saved “"+x.name+"” on this device.");paint(x.id)}

function autoKeep(why){
 if(S.lyr)return null; /* Starlight Equation is playing: that is the demo song, not your beat */
 var d=snapshot();if(!okStudio(d.studio))return null;
 var list=read(),hit=dupOf(d,list);if(hit)return hit;
 var x={id:uid(),name:uniqueName("Auto-save, "+when(Date.now()),list),t:Date.now(),auto:true,why:why||"",d:d};
 list.unshift(x);list=trimAuto(list);
 if(!commit(list)){full();return null}
 paint();return x}
window.__mbBeforeReplace=function(kind){
 var why=kind==="song"?"Kept before Starlight Equation played.":kind==="slot"?"Kept before another saved beat opened.":"Kept before something new loaded.";
 var x=autoKeep(why);if(x&&x.auto&&kind!=="slot")note("Your last beat was kept in My beats as “"+x.name+"”.")};

function loadSlot(id){
 var list=read(),x=find(list,id);if(!x)return;
 if(!okStudio(x.d.studio)){say("That beat can't be opened. Its file looks damaged.");return}
 window.__mbBeforeReplace("slot");
 try{if(MB.playing&&MB.playing())MB.stop()}catch(e){}
 var prev=lsGet("mbstudio2");
 lsSet(GUARD,JSON.stringify({name:x.name,prev:prev}));
 lsSet("mbnow1",JSON.stringify({src:"slot",name:x.name,t:Date.now()}));
 if(!lsSet("mbstudio2",x.d.studio)){lsDel(GUARD);full();return}
 /* the arrangement strip: keep your studio-mode on/off and view, take the beat's sections */
 if(x.d.mode){try{var m=JSON.parse(x.d.mode),cur={};try{cur=JSON.parse(lsGet("mbstudiomode1")||"{}")||{}}catch(e){}
  lsSet("mbstudiomode1",JSON.stringify({on:!!cur.on,view:cur.view,genre:m.genre,secs:m.secs,names:m.names}))}catch(e){}}
 if(x.d.sb)lsSet("mbsongbeat1",x.d.sb);
 else{try{var sb=JSON.parse(lsGet("mbsongbeat1")||"null");if(sb){sb.on=false;lsSet("mbsongbeat1",JSON.stringify(sb))}}catch(e){}}
 lsDel("mbbackup");
 lsSet(NOTE,JSON.stringify({loaded:x.name}));
 location.reload()}

function renameSlot(id,name){var list=read(),x=find(list,id);if(!x)return;
 x.name=uniqueName(name,list,x);x.auto=false;x.why="";if(!commit(list)){full();return}say("Renamed to “"+x.name+"”.");paint(id)}
function deleteSlot(id){var list=read(),x=find(list,id);if(!x)return;
 list=list.filter(function(y){return y!==x});if(!write(list)){full();return}say("Deleted “"+x.name+"”.");paint()}
function find(list,id){for(var i=0;i<list.length;i++)if(list[i].id===id)return list[i];return null}

/* ---------- beat files ---------- */
function fileStamp(){var d=new Date(),M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],h=d.getHours(),ap=h<12?"am":"pm";h=h%12||12;var s=M[d.getMonth()]+" "+d.getDate()+" "+h+"-"+("0"+d.getMinutes()).slice(-2)+ap;if(s===fileStamp.last){fileStamp.n=(fileStamp.n||1)+1;return s+" ("+fileStamp.n+")"}fileStamp.last=s;fileStamp.n=1;return s}
function fileName(n){return(String(n).replace(/[\\\/:*?"<>|]+/g," ").replace(/\s+/g," ").trim()||"My beat")+" "+fileStamp()+" - Math Beat.json"}
function fileOf(x){
 var body=JSON.stringify({app:"Math Beats Studio",kind:"math-beat",v:1,name:x.name,saved:new Date(x.t).toISOString(),studio:x.d.studio,mode:x.d.mode||"",sb:x.d.sb||""},null,1);
 return new Blob([body],{type:"application/json"})}
function download(id){var x=find(read(),id);if(!x)return;var b=fileOf(x),url=URL.createObjectURL(b),n=fileName(x.name);
 try{var a=document.createElement("a");a.href=url;a.download=n;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(url)},4000)}catch(e){}
 say("Downloaded “"+n+"” ("+kb(b.size)+"). It goes to Downloads, or the Files app on an iPhone. Drop it in Drive to keep it safe.")}
function canShareFiles(){try{return!!(navigator.canShare&&window.File&&navigator.canShare({files:[new File(["{}"],"t.json",{type:"application/json"})]}))}catch(e){return false}}
function share(id){var x=find(read(),id);if(!x)return;
 try{var f=new File([fileOf(x)],fileName(x.name),{type:"application/json"});
  navigator.share({files:[f],title:x.name}).then(function(){say("Shared “"+x.name+"”.")}).catch(function(e){if(e&&e.name!=="AbortError")say("Sharing didn't work here. Use Download instead.")})}
 catch(e){say("Sharing didn't work here. Use Download instead.")}}
function openFile(f){
 if(!f)return;if(f.size>MAXFILE){say("That file is too big to be a beat file.");return}
 var r=new FileReader();
 r.onload=function(){var o=null;try{o=JSON.parse(String(r.result))}catch(e){}
  var d=null,name=f.name.replace(/\.json$/i,"").replace(/ - Math Beat$/i,"");
  if(o&&o.kind==="math-beat"&&typeof o.studio==="string"){d={studio:o.studio,mode:typeof o.mode==="string"?o.mode:"",sb:typeof o.sb==="string"?o.sb:""};if(typeof o.name==="string")name=o.name}
  else if(o&&Array.isArray(o.tracks)&&Array.isArray(o.scenes)){d={studio:JSON.stringify(o),mode:"",sb:""}}
  if(!d||!okStudio(d.studio)){say("That isn't a Math Beats file, or it's damaged. Nothing was added.");return}
  var list=read(),hit=dupOf(d,list);if(hit){say("You already have this beat: “"+hit.name+"”.");paint(hit.id);return}
  var x={id:uid(),name:uniqueName(name,list),t:Date.now(),auto:false,d:d};list.unshift(x);
  if(!commit(list)){full();return}say("Added “"+x.name+"”. Press Load to open it.");paint(x.id)};
 r.onerror=function(){say("That file couldn't be read.")};
 r.readAsText(f)}

/* ---------- first open: keep what's already on this device ---------- */
(function migrate(){
 if(lsGet(KEY)!==null)return;
 var list=[],now=Date.now();
 var bk=lsGet("mbbackup");
 if(bk&&bk!=="none"&&okStudio(bk))list.push({id:uid(),name:"Earlier beat (from Restore my setup)",t:now-1,auto:false,why:"Found on this device when My beats was added.",d:{studio:bk,mode:"",sb:""}});
 if(MB.hadSaved){var cur=lsGet("mbstudio2");
  if(cur&&okStudio(cur)&&!(bk&&bk===cur))list.unshift({id:uid(),name:"My last beat, "+when(now),t:now,auto:false,why:"Found on this device when My beats was added.",d:{studio:cur,mode:modePart(lsGet("mbstudiomode1")),sb:lsGet("mbsongbeat1")||""}})}
 write(list)})();

/* ---------- card ---------- */
var css=document.createElement("style");
css.textContent=
 '.mbCard{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;margin:0 0 8px}'+
 '.mbHead{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end}'+
 '.mbBrand{font:700 17px Cambria,Georgia,serif;color:var(--gold);margin-right:6px;align-self:center}'+
 '.mbk{display:flex;flex-direction:column;font-size:12px;color:var(--mute);gap:2px;flex:1 1 180px;max-width:320px}'+
 '.mbk input{background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:6px 10px;min-height:40px;font-size:16px}'+
 '.mbHead button{min-height:40px}'+
 '.mbList{list-style:none;margin:8px 0 0;padding:0}'+
 '.mbRow{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;padding:8px 2px;border-top:1px solid var(--line)}'+
 '.mbRow.hi{background:var(--cell);border-radius:8px}'+
 '.mbTx{flex:1 1 180px;min-width:0}'+
 '.mbTx b{display:block;font-size:15px;color:var(--ink);overflow-wrap:anywhere}'+
 '.mbTx span{display:block;font-size:12px;color:var(--mute)}'+
 '.mbTx .mbTag{display:inline-block;font-size:11px;border:1px solid var(--line);border-radius:6px;padding:0 5px;margin-left:6px;color:var(--mute);font-weight:400;vertical-align:middle}'+
 '.mbBtns{display:flex;flex-wrap:wrap;gap:6px}'+
 '.mbBtns button{min-height:38px;padding:6px 10px}'+
 '.mbBtns button.del{color:var(--red)}'+
 '.mbBtns button.sure{background:var(--red);color:#fff;border-color:var(--red);font-weight:700}'+
 '.mbRen{display:flex;gap:6px;flex:1 1 100%}'+
 '.mbRen input{flex:1;min-width:0;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:6px 10px;min-height:38px;font-size:16px}'+
 '.mbNote{font-size:12.5px;color:var(--mute);margin:8px 2px 0;line-height:1.35}'+
 '.mbMsg{font-size:13px;color:var(--ink);margin:6px 2px 0;min-height:18px}'+
 '.mbWarn{color:var(--red);font-weight:700}'+
 '.mbMore{padding:8px 2px;border-top:1px solid var(--line)}'+
 '.mbMore button{width:100%;min-height:40px;font-weight:700}'+
 '.mbEmpty{font-size:13px;color:var(--mute);padding:8px 2px;border-top:1px solid var(--line)}'+
 '#mbQuick{font-weight:700}';
document.head.appendChild(css);

var card=document.createElement("section");card.id="mbCard";card.className="mbCard";card.setAttribute("aria-label","My beats");
card.innerHTML='<div class="mbHead"><b class="mbBrand">My beats</b>'+
 '<label class="mbk">Name this beat<input type="text" id="mbName" maxlength="60" autocomplete="off" placeholder="Beat with my son"></label>'+
 '<button class="pri" id="mbSave" type="button">Save beat</button>'+
 '<button id="mbOpen" type="button">Open beat file</button><input type="file" id="mbFile" accept=".json,application/json" hidden></div>'+
 '<div class="mbMsg" id="mbMsg" role="status" aria-live="polite"></div>'+
 '<ul class="mbList" id="mbList"></ul>'+
 '<p class="mbNote">Saved beats live on <b>this device and this browser only</b>. A private tab, another browser or clearing website data won’t have them. To keep a beat for good or move it to another device, press <b>Download</b> and drop the file in Drive, then use <b>Open beat file</b> on the other device. Before anything new loads, the beat you had is kept here as an auto-save (the newest '+MAXAUTO+' are kept).</p>';
var anchor=$("#sbCard")||$("#smTop")||$("#demoCard");
if(anchor&&anchor.id==="sbCard")anchor.parentNode.insertBefore(card,anchor.nextSibling);
else if(anchor)anchor.parentNode.insertBefore(card,anchor);
else document.body.appendChild(card);

/* a one-tap Save in the play bar and the studio-mode dock */
function quick(){var n=$("#mbName").value.trim()||("Beat, "+when(Date.now()));saveNamed(n);$("#mbName").value=""}
(function(){var rec=$("#rec");if(rec){var b=document.createElement("button");b.id="mbQuick";b.type="button";b.textContent="💾 Save beat";b.title="Save this beat to My beats";b.onclick=function(){quick();try{card.scrollIntoView({block:"nearest"})}catch(e){}};rec.parentNode.insertBefore(b,rec.nextSibling)}
 var dock=$("#smDock"),dr=$("#smRec");if(dock&&dr){var c=document.createElement("button");c.type="button";c.textContent="💾 Save";c.setAttribute("aria-label","Save this beat to My beats");c.onclick=quick;dock.insertBefore(c,dr.nextSibling)}})();

var msgT=0;
function say(t,warn){var m=$("#mbMsg");if(!m)return;m.innerHTML=warn?'<span class="mbWarn">'+esc(t)+"</span>":esc(t);clearTimeout(msgT);if(!warn)msgT=setTimeout(function(){m.textContent=""},9000)}
function full(){say("This device is out of room for saved beats. Download the beats you want to keep, then delete a few here.",true)}
function note(t){say(t);try{MB.msg(t)}catch(e){}}

var sure={},renaming=null,shareOK=canShareFiles(),SHOWN=5,showAll=false;
function paint(hi){
 var list=read(),ul=$("#mbList");if(!ul)return;
 if(!list.length){ul.innerHTML='<li class="mbEmpty">No saved beats yet. Name your beat above and press Save beat.</li>';return}
 var bytes=0;try{bytes=(lsGet(KEY)||"").length*2}catch(e){}
 var all=list,more=Math.max(0,all.length-SHOWN);
 if(more&&!showAll){var hiAt=-1;for(var i=0;i<all.length;i++)if(all[i].id===hi||all[i].id===renaming)hiAt=i;
  list=all.slice(0,SHOWN);if(hiAt>=SHOWN)list.push(all[hiAt])}
 var hidden=all.length-list.length;
 ul.innerHTML=list.map(function(x){
  var meta=x.auto&&x.why?x.why:when(x.t)+(x.why?" · "+x.why:"");
  var main=renaming===x.id?
   '<div class="mbRen"><input type="text" maxlength="60" value="'+esc(x.name)+'" data-ren="'+esc(x.id)+'" aria-label="New name"><button class="pri" data-a="renok" type="button">Save name</button><button data-a="rencancel" type="button">Cancel</button></div>':
   '<div class="mbTx"><b>'+esc(x.name)+(x.auto?'<span class="mbTag">auto</span>':'')+'</b><span>'+esc(meta)+'</span></div>';
  return'<li class="mbRow'+(hi===x.id?" hi":"")+'" data-id="'+esc(x.id)+'">'+main+
   '<div class="mbBtns"><button class="pri" data-a="load" type="button">Load</button><button data-a="ren" type="button">'+(x.auto?"Keep and name":"Rename")+'</button>'+
   '<button data-a="dl" type="button">Download</button>'+(shareOK?'<button data-a="share" type="button">Share</button>':'')+
   '<button class="del'+(sure[x.id]?" sure":"")+'" data-a="del" type="button">'+(sure[x.id]?"Tap again to delete":"Delete")+'</button></div></li>'}).join("")+
  (more?'<li class="mbMore"><button type="button" data-a="more" aria-expanded="'+(showAll?"true":"false")+'">'+(showAll?"Show only the newest "+SHOWN:"Show "+hidden+" older beat"+(hidden===1?"":"s"))+'</button></li>':'')+
  '<li class="mbEmpty">'+all.length+' saved · about '+kb(bytes)+' on this device</li>';
 if(renaming){var inp=ul.querySelector("input[data-ren]");if(inp){try{inp.focus();inp.select()}catch(e){}}}}

card.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest("button");if(!b)return;
 if(b.id==="mbSave"){var n=$("#mbName").value.trim()||("Beat, "+when(Date.now()));saveNamed(n);$("#mbName").value="";return}
 if(b.id==="mbOpen"){$("#mbFile").click();return}
 if(b.getAttribute("data-a")==="more"){showAll=!showAll;sure={};paint();if(!showAll){try{card.scrollIntoView({block:"nearest"})}catch(e){}}return}
 var row=b.closest(".mbRow");if(!row)return;var id=row.getAttribute("data-id"),a=b.getAttribute("data-a");
 if(a!=="del"&&sure[id]){delete sure[id]}
 if(a==="load")loadSlot(id);
 else if(a==="ren"){renaming=id;paint(id)}
 else if(a==="renok"){var v=row.querySelector("input[data-ren]");renaming=null;renameSlot(id,v?v.value:"")}
 else if(a==="rencancel"){renaming=null;paint()}
 else if(a==="dl")download(id);
 else if(a==="share")share(id);
 else if(a==="del"){if(sure[id]){delete sure[id];deleteSlot(id)}else{sure={};sure[id]=1;paint(id);setTimeout(function(){if(sure[id]){delete sure[id];paint()}},8000)}}});
card.addEventListener("keydown",function(e){
 if(e.key==="Escape"&&renaming){renaming=null;paint();return}
 if(e.key!=="Enter")return;
 if(e.target.id==="mbName"){e.preventDefault();$("#mbSave").click()}
 else if(e.target.hasAttribute&&e.target.hasAttribute("data-ren")){e.preventDefault();var id=e.target.getAttribute("data-ren");renaming=null;renameSlot(id,e.target.value)}
});
$("#mbFile").addEventListener("change",function(){var f=this.files&&this.files[0];openFile(f);this.value=""});

/* news from the last page load */
(function(){var n=lsGet(NOTE);if(!n)return;lsDel(NOTE);try{var o=JSON.parse(n);
 if(o.loaded)note("Opened “"+o.loaded+"”. Press Play.");
 else if(o.bad)say("“"+o.bad+"” couldn't be opened, so your last beat was put back.",true)}catch(e){}})();
paint();
if(!lsGet(KEY)&&lastErr)say("This browser won't let the studio save here (a private tab can do that). Use Download to keep beats.",true);
window.__mbBeats={read:read,save:saveNamed,load:loadSlot,keep:autoKeep};
})();
