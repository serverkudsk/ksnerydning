/* K Snerydning Mobil – service worker.
 * Hent altid den nyeste udgave fra nettet; den gemte bruges kun uden forbindelse.
 * Kald til licens-arket (script.google.com) går altid direkte på nettet. */
const CACHE = 'ksw-v1';
const FILER = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILER)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const kopi = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, kopi));
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
