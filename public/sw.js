/* Keeps the last visited pages and photos on the phone for weak signal. */
const PAGES = "pages-v1";
const FILES = "files-v1";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(PAGES).then((c) => c.addAll(["/offline"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== PAGES && k !== FILES).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
async function trim(name, max) {
  const c = await caches.open(name);
  const keys = await c.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - max)).map((k) => c.delete(k)));
}
self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/contact")) return;
  if (req.mode === "navigate") {
    e.respondWith((async () => {
      const c = await caches.open(PAGES);
      try {
        const res = await fetch(req);
        if (res.ok && !res.redirected) { await c.put(url.pathname, res.clone()); e.waitUntil(trim(PAGES, 30)); }
        return res;
      } catch {
        return (await c.match(url.pathname)) || (await c.match("/offline"));
      }
    })());
    return;
  }
  if (/^\/(_next\/static|_next\/image|media|brand|icons|events|katha\/.*\.jpg)/.test(url.pathname)) {
    e.respondWith((async () => {
      const c = await caches.open(FILES);
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) { await c.put(req, res.clone()); e.waitUntil(trim(FILES, 220)); }
      return res;
    })());
  }
});
