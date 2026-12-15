/* Math Beats Studio: mixer offline helper (added Dec 14, 2026)
   Keeps the mixer page and its engine on the phone so it opens with no signal.
   Page files: network first, phone copy if offline. Engine files: phone copy first (they never change
   within a version; bump CACHE to replace them). */
const CACHE = "mbs-mixer-v2";
const PAGE = ["./", "./index.html", "./mixer.js", "./mixer-core.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PAGE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("mbs-mixer-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const isEngine = url.pathname.includes("/vendor/");
  if (isEngine) {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone()).catch(() => { });
      return res;
    }));
  } else {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { }); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("./index.html"))));
  }
});
