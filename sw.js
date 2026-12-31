const CACHE_NAME = "balajee-admin-v1";
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(c => c.addAll(["./admin.html", "./manifest.json", "./file_00000000a58c92118ab19d0891b811f6.png"]).catch(() => {}))
  );
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
