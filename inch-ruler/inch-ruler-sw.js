// Offline cache for Inch Ruler.
// Every cache this file creates starts with PREFIX, and it only ever deletes
// its own old caches, so other apps on the same github.io site are left alone.
// Bump VERSION whenever you change any file so phones pick up the new copy.
const PREFIX = "inch-ruler-";
const VERSION = PREFIX + "v2";
const FILES = ["./", "./index.html", "./inch-ruler.webmanifest", "./ruler.png"];
const PAGE = new URL("./index.html", self.registration.scope).href;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith(PREFIX) && k !== VERSION).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// Network first for the page (so updates show up when online), cache for the rest.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || !req.url.startsWith(self.registration.scope)) return;
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(PAGE, copy)); return res; })
        .catch(() => caches.match(PAGE, { cacheName: VERSION }))
    );
    return;
  }
  e.respondWith(caches.match(req, { cacheName: VERSION }).then((hit) => hit || fetch(req)));
});
