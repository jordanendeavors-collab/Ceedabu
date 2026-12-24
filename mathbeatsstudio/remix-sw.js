/* CeeDaBU Party Remix: keeps the page and the song list on the phone so a saved album opens with no internet.
   The songs are saved by the page, in the browser's own storage. Only looks after the files named here. */
const C="ceedabu-remix-shell-1",F=["/ceedabu-party-remix.html","/store-catalog.js","/icon-512.png","/favicon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("ceedabu-remix-shell-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||!F.includes(u.pathname))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!r.redirected){const k=r.clone();caches.open(C).then(c=>c.put(u.pathname,k))}return r}).catch(()=>caches.match(u.pathname)))});
