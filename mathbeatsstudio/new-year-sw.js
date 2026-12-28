/* New Year album page: keeps the page itself on the phone so it opens with no internet.
   The music is saved by the page, in the browser's own storage. Only looks after /new-year.html and its few small files. */
const C="ceedabu-new-year-shell-2",F=["/new-year.html","/new-year-show.js","/new-year/beat.bin","/new-year/beat-sung.bin","/new-year/cover.jpg","/new-year.webmanifest","/icon-512.png","/icon-192.png","/favicon.png",2,3,5,6,7].map(x=>x>0?"/party/studio-hello-"+x+".mp3":x);
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("ceedabu-new-year-shell-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||!F.includes(u.pathname))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!r.redirected){const k=r.clone();caches.open(C).then(c=>c.put(u.pathname,k))}return r}).catch(()=>caches.match(u.pathname)))});
