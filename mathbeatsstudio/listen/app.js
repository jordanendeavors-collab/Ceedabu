/* The Listening Room. Every card comes from songs.json.
   To swap a song's sound: replace its file in audio/ and raise that version's "v" by one, so phones fetch the new one. */
{
const $=i=>document.getElementById(i),A=$('a'),PL='M7 4v16l13-8z',PA='M6 4h4.500v16H6zM13.500 4H18v16h-4.500z',FIRST=4;
const mm=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const el=(tag,o={},...kids)=>{const e=document.createElement(tag);for(const k in o){if(k==='text')e.textContent=o[k];else if(k==='on')e.onclick=o[k];else e.setAttribute(k,o[k])}e.append(...kids);return e};
const icon=d=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS('http://www.w3.org/2000/svg','path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');p.setAttribute('d',d);s.append(p);return s};
let G=[],S=[],cur=null,want=false,line=-2,queue=null,drag=false;const wordsOf={};
let keep={};try{keep=JSON.parse(localStorage.getItem('listening-room')||'{}')||{}}catch(e){}
const save=()=>{try{localStorage.setItem('listening-room',JSON.stringify(keep))}catch(e){}};
/* the hymns have a second file for each singer, without the hums */
const V=s=>{const v=s.versions[s.n];return s.hush&&v.off?v.o||(v.o={...v,file:v.off,v:0}):v},src=v=>v.file+(v.v>1?'?v='+v.v:'');

/* the words: one list of lines for each version, fetched when first needed */
async function words(s){if(!s.words)return null;if(!wordsOf[s.id]){try{const r=await fetch(s.words);if(!r.ok)throw 0;wordsOf[s.id]=await r.json()}catch(e){return null}}return wordsOf[s.id][s.n]||null}
const W=()=>cur&&wordsOf[cur.id]?wordsOf[cur.id][cur.n]:null;

/* playing */
function play(s,t=0,quiet){const v=V(s),same=cur===s&&A.dataset.f===v.file;cur=s;want=!quiet;line=-2;
 if(!same){A.dataset.f=v.file;A.src=src(v)}
 if(!same||A.readyState<1){if(t)A.addEventListener('loadedmetadata',()=>{if(cur===s&&V(s)===v&&t)A.currentTime=t},{once:true})}else A.currentTime=t;
 if(!quiet)start();paint();words(s).then(()=>{if(cur===s){sheet();tick()}});media()}
function start(){say('');const p=A.play();if(p)p.catch(e=>{if(e.name==='AbortError')return;want=false;paint();if(e.name==='NotAllowedError')say('Tap play once more to start the sound.')})}
function toggle(){if(!cur)return play(S[0]);if(want){want=false;A.pause()}else{want=true;if(A.error||!A.src){A.dataset.f='';return play(cur,A.currentTime||0)}start()}paint()}
function step(d){if(!cur)return play(S[0]);if(d<0&&A.currentTime>5){A.currentTime=0;return}
 if(cur.parts&&cur.versions[cur.n+d]){pick(cur,cur.n+d,true);return}
 const q=queue||S,i=q.indexOf(cur),s=q[(i+d+q.length)%q.length];if(s.parts)s.n=0;play(s)}
/* another version of the same song: carry on from the same line when the words match */
function pick(s,n,go){const old=s.n,t=cur===s?A.currentTime:0,wl=wordsOf[s.id],a=wl&&wl[old],b=wl&&wl[n];s.n=n;if(!s.parts){(keep.v=keep.v||{})[s.id]=n;save()}
 let to=0;if(cur===s&&!s.parts){const gap=Math.abs(s.versions[old].seconds-s.versions[n].seconds);
  if(gap<.3)to=t;else if(a&&b&&a.length===b.length){let i=-1;while(i+1<a.length&&a[i+1][0]<=t+.05)i++;to=i<0?Math.min(t,b[0][0]):b[i][0]+Math.min(t-a[i][0],1.5)}else if(gap<1.5)to=t}
 if(cur===s||go)play(s,to,!go&&!want);else paint()}
function say(t){$('msg').textContent=t;if(t&&cur)$('bl').textContent=t}
A.addEventListener('ended',()=>{step(1)});
A.addEventListener('playing',()=>{tick()});
A.addEventListener('waiting',()=>{if(want)$('bl').textContent='Loading'});
A.addEventListener('pause',()=>{if(!A.ended&&want&&A.readyState>2){want=false;paint()}});
A.addEventListener('play',()=>{if(!want){want=true;paint()}});
A.addEventListener('error',()=>{if(!cur||!A.getAttribute('src'))return;want=false;paint();say('This one didn’t load. Check the internet, then tap play.')});
A.addEventListener('timeupdate',()=>tick());

/* what is on the screen */
function tick(){if(!cur)return;const v=V(cur),d=isFinite(A.duration)&&A.duration||v.seconds,t=A.currentTime||0;for(const k of[$('k1'),$('k2')]){k.max=d;if(!drag)k.value=t}
 $('tm').textContent=mm(t)+' of '+mm(d);const w=W();let i=-1;if(w)while(i+1<w.length&&w[i+1][0]<=t+.1)i++;
 $('bl').textContent=cur.parts?v.name:w&&i>=0?w[i][1]:cur.versions.length>1?v.name:cur.line;
 if(i!==line){line=i;const b=[...$('lines').querySelectorAll('button')];if(!cur.parts){b.forEach((e,j)=>e.setAttribute('aria-current',String(j===i)));const e=b[i];if(e&&$('sheet').open&&w){const x=$('body');x.scrollTop=e.offsetTop-x.offsetTop-x.clientHeight/3}}}
 const ms=navigator.mediaSession;if(ms&&ms.setPositionState&&d>0)try{ms.setPositionState({duration:d,position:Math.min(t,d),playbackRate:1})}catch(e){}}
function paint(){document.querySelectorAll('.card').forEach(c=>{const s=S.find(x=>x.id===c.id),on=s===cur;c.classList.toggle('now',on);c.querySelector('.pic path').setAttribute('d',on&&want?PA:PL);c.querySelector('.pic').setAttribute('aria-label',(on&&want?'Pause ':'Play ')+s.title);c.querySelectorAll('.vs:not(.hm) button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===s.n)));c.querySelectorAll('.hm button').forEach((b,i)=>b.setAttribute('aria-pressed',String(!!i===!!s.hush)))});
 if(!cur)return;$('bar').hidden=false;document.body.classList.add('on');$('bt').textContent=cur.title;$('bi').src=cur.art;for(const b of[$('p1'),$('p2')]){b.querySelector('path').setAttribute('d',want?PA:PL);b.setAttribute('aria-label',want?'Pause':'Play')}
 sheet();tick();const ms=navigator.mediaSession;if(ms)try{ms.playbackState=want?'playing':'paused'}catch(e){}}
const colors=(e,s)=>['g','t','a','k'].forEach((k,i)=>e.style.setProperty('--'+k,s.colors[i]));
function sheet(){if(!cur)return;const s=cur;colors($('sheet'),s);$('st').textContent=s.title;$('sl').textContent=s.line;
 $('sv').hidden=!!s.parts||s.versions.length<2;$('sv').replaceChildren(...(s.parts?[]:s.versions.map((v,i)=>el('button',{text:v.name,'aria-pressed':i===s.n,on:()=>pick(s,i)}))));
 $('sh').hidden=!s.versions[s.n].off;$('sh').replaceChildren(...(s.versions[s.n].off?humb(s):[]));
 const w=W(),L=s.parts?s.versions.map((v,i)=>[v.seconds,v.name,()=>pick(s,i,true),i===s.n]):w?w.map((l,i)=>[l[0],l[1],()=>play(s,Math.max(0,l[0]-.3)),i===line]):[];
 $('lines').replaceChildren(...L.map(([t,x,f,on])=>el('button',{'aria-current':on,on:f},el('time',{text:mm(t)}),el('span',{text:x}))));
 if(!L.length)$('lines').append(el('p',{text:s.link?'There are no words to follow on this one yet.':'The words for this one aren’t here yet.'}))}
function show(s){if(cur!==s)play(s);else sheet();const d=$('sheet');if(!d.open)d.showModal();line=-2;tick()}
function card(s){const v=s.versions,many=v.length>1,tot=v.reduce((a,x)=>a+x.seconds,0);
 const c=el('article',{class:'card',id:s.id},el('div',{class:'top'},el('button',{class:'pic',on:()=>{queue=null;cur===s?toggle():play(s)}},el('img',{src:s.art,alt:'',width:112,height:112,loading:'lazy'}),el('i',{},icon(PL))),
  el('div',{},el('h3',{text:s.title}),el('p',{class:'ln',text:s.line}),el('p',{class:'len',text:s.parts?v.length+' '+s.parts+', '+Math.round(tot/60)+' minutes':mm(V(s).seconds)}))));
 colors(c,s);if(s.status)c.append(el('p',{class:'st',text:'In the works: '+s.status[0].toLowerCase()+s.status.slice(1)}));
 if(many&&!s.parts)c.append(el('div',{class:'vs',role:'group','aria-label':'Versions of '+s.title},...v.map((x,i)=>el('button',{text:x.name,on:()=>choose(s,i)}))));
 if(v[0].off)c.append(el('div',{class:'vs hm',role:'group','aria-label':'Hums in '+s.title},...humb(s)));
 const ex=el('div',{class:'ex'});if(s.words)ex.append(el('button',{text:'Follow the words',on:()=>show(s)}));if(s.parts)ex.append(el('button',{text:'Pick from the '+v.length+' '+s.parts,on:()=>show(s)}));if(s.link)ex.append(el('a',{href:s.link.url,text:s.link.name,target:'_blank',rel:'noopener'}));if(ex.childNodes.length)c.append(ex);return c}
const wide=new Set();
function room(q=''){const R=$('room');R.replaceChildren();q=q.trim().toLowerCase();let hits=0;
 for(const g of G){const L=S.filter(s=>s.group===g.id&&(!q||(s.title+' '+s.line+' '+g.name).toLowerCase().includes(q)));if(!L.length)continue;hits+=L.length;
  const few=!q&&!wide.has(g.id)&&L.length>FIRST+1,sec=el('section',{id:g.id,'aria-labelledby':'h-'+g.id},el('h2',{id:'h-'+g.id,text:g.name}),el('p',{text:g.line}),el('div',{class:'cards'},...(few?L.slice(0,FIRST):L).map(card)));
  if(few)sec.append(el('button',{class:'all',text:'Show all '+L.length+' in '+g.name,on:()=>{wide.add(g.id);const y=scrollY;room();scrollTo(0,y);const n=$(L[FIRST].id);if(n)n.querySelector('.pic').focus({preventScroll:true})}}));R.append(sec)}
 $('msg').textContent=q&&!hits?'Nothing by that name. Try one word of the title.':'';paint()}
function visit(){const h=decodeURIComponent(location.hash.slice(1)),s=S.find(x=>x.id===h);if(s&&!$(h)){wide.add(s.group);room()}const e=h&&$(h);if(e&&(s||G.some(g=>g.id===h)))e.scrollIntoView()}
function media(){const ms=navigator.mediaSession;if(!ms||!window.MediaMetadata)return;try{ms.metadata=new MediaMetadata({title:cur.title,artist:cur.group==='hymns'?'Wayne and Cadence':'Wayne',album:'The Listening Room',artwork:[{src:new URL(cur.art,location.href).href}]})}catch(e){}}

$('p1').onclick=$('p2').onclick=toggle;$('n1').onclick=$('n2').onclick=()=>step(1);$('b2').onclick=()=>step(-1);$('open').onclick=()=>cur&&show(cur);
$('x').onclick=()=>$('sheet').close();$('sheet').onclick=e=>{if(e.target===$('sheet'))$('sheet').close()};
for(const k of[$('k1'),$('k2')]){k.oninput=()=>{drag=true;$('tm').textContent=mm(+k.value)+' of '+mm(+k.max)};k.onchange=()=>{drag=false;A.currentTime=+k.value;tick()}}
$('all').onclick=()=>{queue=null;const s=S[0];s.parts&&(s.n=0);play(s)};
$('dice').onclick=()=>{queue=S.filter(s=>s.group!=='hum'&&s.group!=='sky');for(let i=queue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}play(queue[0])};
let ft=0;$('find').oninput=e=>{clearTimeout(ft);ft=setTimeout(()=>room(e.target.value),150)};
$('th').onclick=()=>{const r=document.documentElement,d=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=keep.th=d?'light':'dark';save()};
if(keep.th&&!document.documentElement.dataset.theme)document.documentElement.dataset.theme=keep.th;
const ms=navigator.mediaSession;if(ms)for(const[k,f]of[['play',()=>want||toggle()],['pause',()=>want&&toggle()],['nexttrack',()=>step(1)],['previoustrack',()=>step(-1)],['seekto',d=>{A.currentTime=d.seekTime}]])try{ms.setActionHandler(k,f)}catch(e){}
/* back to the top: shows once you scroll down, and leaves the song alone */
addEventListener('scroll',()=>{$('up').hidden=scrollY<300},{passive:true});
$('up').onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
/* a drag, or a tap while the page is still rolling, never presses a button on the cards. Pause always works */
{let p=null,last=0;const R=$('room');addEventListener('scroll',()=>{last=Date.now()},{passive:true});
 R.addEventListener('pointerdown',e=>{p={x:e.clientX,y:e.clientY,s:scrollY,bad:Date.now()-last<180}},{capture:true,passive:true});
 R.addEventListener('pointercancel',()=>{if(p)p.bad=true},true);
 R.addEventListener('click',e=>{const d=p,t=e.target.closest('button,a');p=null;if(!t||!d||!e.detail||/^Pause /.test(t.getAttribute('aria-label')||''))return;
  if(d.bad||Math.hypot(e.clientX-d.x,e.clientY-d.y)>10||Math.abs(scrollY-d.s)>6){e.preventDefault();e.stopImmediatePropagation()}},true)}
/* only Play starts a song: a version button on a card that isn't playing sets the version and says so */
const humb=s=>['Hums on','Hums off'].map((t,i)=>el('button',{text:t,'aria-pressed':!!i===!!s.hush,on:()=>hums(s,!!i)}));
function hums(s,q){if(!!s.hush===q)return;const t=cur===s?A.currentTime:0,go=cur===s&&want;s.hush=q;if(cur===s)play(s,t,!want);else paint();if(go)return;clearTimeout(told);$('told').textContent='Hums '+(q?'off':'on')+'. Press Play to hear it.';told=setTimeout(()=>{$('told').textContent=''},2600)}
let told=0;function choose(s,i){queue=null;const go=cur===s&&want;pick(s,i,go);if(go)return;clearTimeout(told);$('told').textContent=s.versions[i].name+' is set. Press Play to hear it.';told=setTimeout(()=>{$('told').textContent=''},2600)}
addEventListener('hashchange',visit);

(async()=>{try{const r=await fetch('songs.json');if(!r.ok)throw 0;const d=await r.json();G=d.groups;S=d.songs}catch(e){$('msg').textContent='The songs didn’t load. Check the internet and open the page again.';return}
 S.forEach(s=>{const n=(keep.v||{})[s.id];s.n=!s.parts&&s.versions[n]?n:0});
 $('nav').append(...G.map(g=>el('a',{href:'#'+g.id,text:g.name,'data-g':g.id})));room();visit();
 let tk=0;addEventListener('scroll',()=>{if(tk)return;tk=1;requestAnimationFrame(()=>{tk=0;let on='';for(const g of G){const e=$(g.id);if(e&&e.getBoundingClientRect().top<140)on=g.id}document.querySelectorAll('#nav a').forEach(a=>{const y=a.dataset.g===on;if(y&&a.getAttribute('aria-current')!=='true')$('nav').scrollLeft=a.offsetLeft-60;a.setAttribute('aria-current',String(y))})})},{passive:true})})();
}
