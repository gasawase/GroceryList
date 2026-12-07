const CACHE = "grocery-list";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(caches.open(CACHE)
  .then((c) => c.keys().then((keys) => Promise.all(keys
    .filter((k) => new URL(k.url).origin !== self.location.origin).map((k) => c.delete(k)))))
  .then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== self.location.origin) return;
  const late = new Promise((_ok, no) => setTimeout(no, 4000));
  e.respondWith(Promise.race([fetch(e.request), late]).then((r) => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })
    .then((r) => r || caches.match("./")).then((r) => r || Response.error())));
});
