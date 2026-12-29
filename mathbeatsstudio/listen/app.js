/* The Listening Room. One home page and one page for each song, all from songs.json.
   To swap a song's sound: put the new file in audio/ and change its name in songs.json. */
{
const $=i=>document.getElementById(i),A=$('a'),PL='M7 4v16l13-8z',PA='M6 4h4.500v16H6zM13.500 4H18v16h-4.500z',FILM='M3 5h13v5l5-3v10l-5-3v5H3z',BACK='M14.500 4 6.500 12l8 8 2-2-6-6 6-6z';
const mm=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const el=(tag,o={},...kids)=>{const e=document.createElement(tag);for(const k in o){if(o[k]==null)continue;if(k==='text')e.textContent=o[k];else if(k==='on')e.onclick=o[k];else e.setAttribute(k,o[k])}e.append(...kids.filter(Boolean));return e};
const icon=d=>{const N='http://www.w3.org/2000/svg',s=document.createElementNS(N,'svg'),p=document.createElementNS(N,'path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');p.setAttribute('d',d);s.append(p);return s};
const colors=(e,s)=>{['g','t','a','k'].forEach((k,i)=>e.style.setProperty('--'+k,s.colors[i]));return e};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let G=[],S=[],X=[],cur=null,want=false,at=null,line=-2,queue=null,drag=false,homeY=0;const wordsOf={};
let keep={};try{keep=JSON.parse(localStorage.getItem('listening-room')||'{}')||{}}catch(e){}
const save=()=>{try{localStorage.setItem('listening-room',JSON.stringify(keep))}catch(e){}};
const V=s=>s.versions[s.n],file=s=>s.hush&&V(s).off||V(s).file,say=t=>{$('msg').textContent=t;if(t&&cur)$('bl').textContent=t};
async function words(s){if(!s.words)return null;if(s.w)wordsOf[s.id]=s.w;if(!wordsOf[s.id]){try{const r=await fetch(s.words);if(!r.ok)throw 0;wordsOf[s.id]=await r.json()}catch(e){return null}}return wordsOf[s.id][s.n]||null}
const flat=s=>{const w=s&&wordsOf[s.id]&&wordsOf[s.id][s.n];return w?w.flatMap(x=>x[1]):null};

/* playing */
function play(s,t=0,quiet){const f=file(s),same=cur===s&&A.dataset.f===f;if(cur!==s)line=-2;cur=s;want=!quiet;
 if(!same){A.dataset.f=f;A.src=f}
 if(!same||A.readyState<1){if(t)A.addEventListener('loadedmetadata',()=>{if(cur===s&&A.dataset.f===f)A.currentTime=t},{once:true})}else A.currentTime=t;
 if(!quiet)start();paint();words(s).then(()=>{if(cur===s)tick()});media()}
function start(){say('');const p=A.play();if(p)p.catch(e=>{if(e.name==='AbortError')return;want=false;paint();if(e.name==='NotAllowedError')say('Tap Play once more to start the sound.')})}
function toggle(){if(!cur)return play(S[0]);if(want){want=false;A.pause()}else{want=true;if(A.error||!A.src){A.dataset.f='';return play(cur,A.currentTime||0)}start()}paint()}
const press=s=>{queue=null;cur===s?toggle():play(s)};
function step(d){if(!cur)return play(S[0]);const here=at===cur;
 if(cur.parts&&cur.versions[cur.n+d]){part(cur,cur.n+d);return}
 const q=queue||S,s=q[(q.indexOf(cur)+d+q.length)%q.length];if(s.parts)s.n=0;play(s);if(here)go(s.id,true)}
function part(s,i){s.n=i;play(s);if(at===s)paint()}
/* who sings, which sound, hums on or off: carry on from the same place */
function change(s,set){const t=cur===s?A.currentTime:0,old=flat(s),was=s.n;set();keep.v=keep.v||{};keep.v[s.id]=s.n;save();
 if(cur===s){let to=t;const gap=Math.abs(s.versions[was].seconds-V(s).seconds);words(s).then(()=>{const b=flat(s);if(gap>.3&&old&&b&&old.length===b.length){let i=-1;while(i+1<old.length&&old[i+1][0]<=t)i++;if(i>=0)to=b[i][0]+Math.min(t-old[i][0],1.5)}play(s,to,!want);if(at===s)view()})}else view()}
A.addEventListener('ended',()=>step(1));A.addEventListener('playing',()=>tick());A.addEventListener('timeupdate',()=>tick());
A.addEventListener('waiting',()=>{if(want)$('bl').textContent='Loading'});
A.addEventListener('pause',()=>{if(!A.ended&&want&&A.readyState>2){want=false;paint()}});
A.addEventListener('play',()=>{if(!want){want=true;paint()}});
A.addEventListener('error',()=>{if(!cur||!A.getAttribute('src'))return;want=false;paint();say('This one didn’t load. Check the internet, then tap Play.')});

/* what is on the screen while a song plays */
function tick(){const s=cur;if(!s)return;const v=V(s),d=isFinite(A.duration)&&A.duration||v.seconds,t=A.currentTime||0,k=$('k1');k.max=d;if(!drag)k.value=t;
 const w=flat(s);let i=-1;if(w)while(i+1<w.length&&w[i+1][0]<=t+.1)i++;
 $('bl').textContent=mm(drag?+k.value:t)+' of '+mm(d)+(s.parts?', '+v.name:s.ask?', '+v.name:'');
 if(at===s){const o=$('tm');if(o)o.textContent=mm(t)+' of '+mm(d);
  if(w&&$('nowl')){const on=i>=0?w[i][1]:w[0][1],nx=w[i+1];$('nowl').textContent=on;$('nxl').textContent=i<0?'Tap Play, or tap any line below':nx?'Next: '+nx[1]:' '}
  if(i!==line){line=i;$('view').querySelectorAll('.ly button').forEach((b,j)=>b.setAttribute('aria-current',String(s.parts?j===s.n:j===i)))}}
 const ms=navigator.mediaSession;if(ms&&ms.setPositionState&&d>0)try{ms.setPositionState({duration:d,position:Math.min(t,d),playbackRate:1})}catch(e){}}
function paint(){const on=want;document.querySelectorAll('[data-p]').forEach(b=>{const s=S.find(x=>x.id===b.dataset.p),y=on&&s===cur;b.querySelector('path').setAttribute('d',y?PA:PL);const t=b.querySelector('span');if(t)t.textContent=y?'Pause':b.dataset.w;b.setAttribute('aria-label',(y?'Pause ':'Play ')+s.title)});
 document.querySelectorAll('[data-s]').forEach(e=>e.classList.toggle('now',!!cur&&e.dataset.s===cur.id));
 document.querySelectorAll('#side .s').forEach(b=>b.setAttribute('aria-current',String(!!at&&b.dataset.s===at.id)));
 if(!cur)return;$('bar').hidden=false;document.body.classList.add('on');$('bt').textContent=cur.title;$('bi').src=cur.art;$('p1').querySelector('path').setAttribute('d',on?PA:PL);$('p1').setAttribute('aria-label',on?'Pause':'Play');line=-2;tick();
 const ms=navigator.mediaSession;if(ms)try{ms.playbackState=on?'playing':'paused'}catch(e){}}
function media(){const ms=navigator.mediaSession;if(!ms||!window.MediaMetadata)return;try{ms.metadata=new MediaMetadata({title:cur.title,artist:cur.group==='hymns'?'Wayne and Cadence':'Wayne',album:'The Listening Room',artwork:[{src:new URL(cur.pic||cur.art,location.href).href}]})}catch(e){}}

/* the videos */
let vs=null,back=false;
function watch(v,s){vs=s;back=want;if(want){want=false;A.pause();paint()}$('vt').textContent=v.t==='Watch it'&&s?s.title:v.t;$('vs').textContent=s&&v.t!=='Watch it'&&v.t!==s.title?s.title:'';$('vm').textContent='';$('vo').hidden=!s||s.group==='hum'||s.group==='sky';
 const x=$('vv');x.poster=v.p;x.src=v.f;$('vd').showModal();const p=x.play();if(p)p.catch(()=>{})}
function shut(){const x=$('vv');x.pause();x.removeAttribute('src');x.load();if(back&&cur){back=false;want=true;start();paint()}}
$('vd').addEventListener('close',shut);$('vx').onclick=()=>$('vd').close();$('vo').onclick=()=>{const s=vs;back=false;$('vd').close();if(at!==s)go(s.id);play(s)};
$('vv').addEventListener('error',()=>{if($('vv').getAttribute('src'))$('vm').textContent='This video didn’t load. Check the internet and try again.'});
const clip=(v,s,name)=>el('button',{class:'vid'+(v.w>v.h*1.2?' wd':''),'aria-label':'Watch '+v.t+(s?', '+s.title:''),on:()=>watch(v,s)},el('span',{class:'im'},el('img',{src:v.p,alt:'',width:v.w,height:v.h,loading:'lazy'}),el('i',{},icon(PL))),el('b',{text:name||v.t}),el('small',{text:mm(v.s)+(name&&name!==v.t&&v.t!=='The style machine'?', '+v.t:'')}));

/* pieces of a page */
const tile=s=>colors(el('article',{class:'tile',id:at?null:'t-'+s.id,'data-s':s.id},el('button',{class:'op','aria-label':'Open '+s.title,on:()=>go(s.id)},el('span',{class:'im'},el('img',{src:s.art,alt:'',width:440,height:440,loading:'lazy'}),s.videos?el('span',{class:'vb'},icon(FILM),'Video'):null),el('span',{class:'pf',text:s.title}),el('span',{class:'ln',text:s.line})),el('div',{class:'sq'},el('button',{class:'pl','data-p':s.id,'aria-label':'Play '+s.title,on:()=>press(s)},icon(PL)))),s);
const pickers=(q,names,n,f)=>el('div',{class:'sw',role:'group','aria-label':q},el('p',{text:q}),el('div',{},...names.map((x,i)=>el('button',{text:x,'aria-pressed':i===n,on:()=>{if(i!==n)f(i)}}))));
function home(q=''){const v=$('view');
 if(!$('list'))v.replaceChildren(el('header',{class:'hero'},el('img',{src:'art/hero.jpg',width:720,height:640,alt:'A warm music room where a piano, a bass and a drum kit play by themselves beside a brass fireplace'}),
  el('div',{class:'hd'},el('h1',{text:'The Listening Room'}),el('p',{},'Made with ',el('a',{href:'https://mathbeatsstudio.com',text:'Math Beats Studio'}),' AI-enhanced programs. Voices by Wayne, and by Cadence, maker and contributor of AI pics and images.'),
   el('div',{class:'go'},el('button',{class:'big',text:'Play everything',on:()=>{queue=null;const s=S[0];play(s)}}),el('button',{class:'big alt',text:'Surprise me',on:()=>{queue=S.filter(s=>s.group!=='hum'&&s.group!=='sky');for(let i=queue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}play(queue[0])}})))),
  el('nav',{'aria-label':'Groups'},el('div',{id:'nav'},el('button',{text:'Videos','data-g':'watch',on:()=>jump('watch')}),...G.map(g=>el('button',{text:g.name,'data-g':g.id,on:()=>jump(g.id)})))),
  el('div',{class:'in'},el('label',{class:'find'},'Find a song',el('input',{type:'search',id:'find',autocomplete:'off'})),el('p',{id:'none',role:'status'}),el('div',{id:'list'}),
   el('footer',{},el('button',{type:'button',text:'Light / Dark',on:theme})))),$('find').oninput=e=>{clearTimeout(ft);ft=setTimeout(()=>home(e.target.value),150)};
 q=q.trim().toLowerCase();const L=$('list');L.replaceChildren();let hits=0;
 if(!q){const c=S.filter(s=>s.videos&&s.group!=='hum'&&s.group!=='sky').map(s=>clip(s.videos[0],s,s.title));c.splice(6,0,...X.map(x=>clip(x)));L.append(el('section',{id:'watch'},el('h2',{text:'Watch'}),el('p',{text:'Short films, set to the songs.'}),el('div',{class:'reel'},...c)))}
 for(const g of G){const l=S.filter(s=>s.group===g.id&&(!q||(s.title+' '+s.line+' '+g.name).toLowerCase().includes(q)));if(!l.length)continue;hits+=l.length;L.append(el('section',{id:g.id},el('h2',{text:g.name}),el('p',{text:g.line}),el('div',{class:'tiles'},...l.map(tile))))}
 $('none').textContent=q&&!hits?'Nothing by that name. Try one word of the title.':''}
let ft=0;
function song(s){const g=G.find(x=>x.id===s.group),vids=s.videos||[],pic=s.pic?el('img',{class:'big-pic',src:s.pic,width:s.ps[0],height:s.ps[1],alt:s.alt||''}):el('img',{class:'big-pic sv',src:s.art,width:440,height:440,alt:''});
 const tot=s.versions.reduce((a,x)=>a+x.seconds,0),info=el('div',{},el('p',{class:'kick',text:s.kick}),el('h1',{text:s.title,tabindex:-1}),el('p',{class:'tx',text:s.line}),s.more?el('p',{class:'tx',text:s.more}):null,
  el('div',{class:'act'},el('button',{class:'play','data-p':s.id,'data-w':s.group==='hum'||s.group==='sky'?'Listen':'Play the song',on:()=>press(s)},icon(PL),el('span')),vids.length?el('button',{class:'play alt',on:()=>vids.length>1?$('vids').scrollIntoView({behavior:calm()?'auto':'smooth',block:'center'}):watch(vids[0],s)},icon(FILM),el('span',{text:vids.length>1?'See the videos':'Watch the video'})):null,
   el('p',{class:'tm',id:'tm',text:s.parts?s.versions.length+' '+s.parts+', '+Math.round(tot/60)+' minutes':mm(V(s).seconds)})),
  s.ask?pickers(s.ask,s.versions.map(v=>v.name),s.n,i=>change(s,()=>{s.n=i})):null,
  V(s).off?pickers('The hums',['Hums on','Hums off'],s.hush?1:0,i=>change(s,()=>{s.hush=!!i})):null);
 const p=colors(el('article',{class:'page'},el('div',{class:'bk'},el('button',{on:()=>go('')},icon(BACK),'All songs'),el('button',{on:()=>go(g.id),text:g.name})),el('div',{class:'top'},pic,info)),s);
 const w=wordsOf[s.id]&&wordsOf[s.id][s.n],lines=w?w.reduce((a,x)=>a+x[1].length,0):0;
 if(w)p.append(el('div',{class:'stage','aria-live':'off'},el('p',{class:'pf',id:'nowl',text:w[0][1][0][1]}),el('p',{id:'nxl',text:'Tap Play, or tap any line below'})));
 const left=s.parts?el('div',{},el('h2',{text:s.parts[0].toUpperCase()+s.parts.slice(1)}),el('p',{class:'hint',text:'Tap one to hear it.'}),el('div',{class:'ly'},el('div',{},...s.versions.map((v,i)=>el('button',{on:()=>part(s,i),'aria-current':cur===s&&i===s.n},el('time',{text:mm(v.seconds)}),el('span',{text:v.name})))))):
  w?el('div',{},el('h2',{text:'The words'}),el('p',{class:'hint',text:'Tap a line to hear it from there.'}),el('div',{class:'ly'+(lines>12?' lg':'')},...w.map(([h,l])=>el('div',{},h?el('h3',{text:h}):null,...l.map(([t,x])=>el('button',{'aria-current':false,on:()=>play(s,Math.max(0,t-.4))},el('time',{text:mm(t)}),el('span',{text:x}))))))):null;
 const right=vids.length?el('div',{id:'vids'},el('h2',{text:vids.length>1?'The videos':'The video'}),el('div',{class:'vids'},...vids.map(v=>clip(v,s,v.t==='Watch it'?s.title:v.t)))):null;
 if(left||right)p.append(el('div',{class:'two'+(left&&right?' v':'')+(vids.some(v=>v.w>v.h*1.2)?' w':'')},left,right));
 if(s.link)p.append(el('p',{class:'made'},el('a',{href:s.link.url,text:s.link.name,target:'_blank',rel:'noopener'})));
 const o=S.filter(x=>x.group===s.group),i=o.indexOf(s),r=[...o.slice(i+1),...o.slice(0,i)];if(r.length)p.append(el('div',{class:'more'},el('h2',{text:'More from '+g.name}),el('div',{class:'reel'},...r.map(tile))));
 p.append(el('p',{class:'made'},'Made with ',el('a',{href:'https://mathbeatsstudio.com',text:'Math Beats Studio'}),' AI-enhanced programs. Voices by Wayne, and by Cadence, maker and contributor of AI pics and images.'));
 $('view').replaceChildren(p);line=-2}
function side(){$('side').replaceChildren(el('button',{class:'hm pf',text:'The Listening Room',on:()=>go('')}),...G.flatMap(g=>[el('h2',{text:g.name}),...S.filter(s=>s.group===g.id).map(s=>colors(el('button',{class:'s','data-s':s.id,on:()=>go(s.id)},el('img',{src:s.art,alt:'',width:44,height:44,loading:'lazy'}),el('span',{text:s.title}),s.videos?icon(FILM):null),s))]))}

/* going from page to page. The address holds the song's name after the #, the same as before */
const jump=(id,now)=>{const e=$(id);if(e)e.scrollIntoView({behavior:now||calm()?'auto':'smooth'})};
function view(){const h=decodeURIComponent(location.hash.slice(1)),s=S.find(x=>x.id===h);if(s){if(!at&&$('list'))homeY=scrollY;const same=at===s,y=scrollY;at=s;document.title=s.title+' · The Listening Room';song(s);if(same)scrollTo(0,y);else{scrollTo(0,0);words(s).then(()=>{if(at===s&&s.words&&!$('nowl')){song(s);paint()}})}}
 else{const from=at;at=null;document.title='The Listening Room';if(!$('list'))home();if(h&&G.some(g=>g.id===h))jump(h,true);else if(from)scrollTo(0,homeY)}
 paint();const b=document.querySelector('#side [aria-current=true]');if(b&&b.scrollIntoView&&b.offsetParent){const q=$('side');if(b.offsetTop<q.scrollTop||b.offsetTop+60>q.scrollTop+q.clientHeight)q.scrollTop=b.offsetTop-q.clientHeight/3}}
function go(id,swap){const u=location.pathname+location.search+(id?'#'+id:'');if(swap)history.replaceState(null,'',u);else history.pushState(null,'',u);view();const f=at?$('view').querySelector('h1'):null;if(f&&!swap)f.focus({preventScroll:true})}
addEventListener('popstate',view);addEventListener('hashchange',view);

$('p1').onclick=toggle;$('n1').onclick=()=>step(1);$('open').onclick=()=>{if(cur&&at!==cur)go(cur.id);else scrollTo({top:0,behavior:calm()?'auto':'smooth'})};
$('k1').oninput=()=>{drag=true;tick()};$('k1').onchange=e=>{drag=false;A.currentTime=+e.target.value;tick()};
function theme(){const r=document.documentElement,d=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=keep.th=d?'light':'dark';save()}
if(keep.th&&!document.documentElement.dataset.theme)document.documentElement.dataset.theme=keep.th;
const ms=navigator.mediaSession;if(ms)for(const[k,f]of[['play',()=>want||toggle()],['pause',()=>want&&toggle()],['nexttrack',()=>step(1)],['previoustrack',()=>step(-1)],['seekto',d=>{A.currentTime=d.seekTime}]])try{ms.setActionHandler(k,f)}catch(e){}
$('up').onclick=()=>scrollTo({top:0,behavior:calm()?'auto':'smooth'});
let tk=0;addEventListener('scroll',()=>{$('up').hidden=scrollY<300;if(tk||!$('nav'))return;tk=1;requestAnimationFrame(()=>{tk=0;const n=$('nav');if(!n)return;let on='';for(const g of['watch',...G.map(g=>g.id)]){const e=$(g);if(e&&e.getBoundingClientRect().top<140)on=g}n.querySelectorAll('button').forEach(a=>{const y=a.dataset.g===on;if(y&&a.getAttribute('aria-current')!=='true')n.scrollLeft=a.offsetLeft-60;a.setAttribute('aria-current',String(y))})})},{passive:true});
/* a drag, or a tap while the page is still rolling, never presses a button. Pause always works */
{let p=null,last=0;const R=$('view');addEventListener('scroll',()=>{last=Date.now()},{passive:true});
 R.addEventListener('pointerdown',e=>{p={x:e.clientX,y:e.clientY,s:scrollY,bad:Date.now()-last<180}},{capture:true,passive:true});
 R.addEventListener('pointercancel',()=>{if(p)p.bad=true},true);
 R.addEventListener('click',e=>{const d=p,t=e.target.closest('button,a');p=null;if(!t||!d||!e.detail||/^Pause /.test(t.getAttribute('aria-label')||''))return;
  if(d.bad||Math.hypot(e.clientX-d.x,e.clientY-d.y)>10||Math.abs(scrollY-d.s)>6){e.preventDefault();e.stopImmediatePropagation()}},true)}
if('scrollRestoration'in history)history.scrollRestoration='manual';

(async()=>{try{const r=await fetch('songs.json');if(!r.ok)throw 0;const d=await r.json();G=d.groups;S=d.songs;X=d.extra||[]}catch(e){$('msg').textContent='The songs didn’t load. Check the internet and open the page again.';return}
 S.forEach(s=>{const n=(keep.v||{})[s.id];s.n=s.ask&&s.versions[n]?n:0});side();view()})();
}
