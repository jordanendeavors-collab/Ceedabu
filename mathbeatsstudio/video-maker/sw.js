/* Keeps the whole video maker on the device. Opens from the saved copy first, then looks for a newer one when there is internet. */
const V='video-maker-575d199ea1',ALL=['/video-maker/','/video-maker/manifest.webmanifest','/video-maker/icon-192.png','/video-maker/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ALL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('video-maker-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 const key=e.request.mode==='navigate'?'/video-maker/':e.request;e.respondWith(caches.open(V).then(c=>c.match(key,{ignoreSearch:true}).then(r=>r||fetch(e.request))))});
