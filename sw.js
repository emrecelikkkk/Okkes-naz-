/* Ökkeş Naz – çevrimdışı önbellek. Sürüm değişince CACHE adını artır. */
const CACHE = 'okkes-naz-v1';
const ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/core.js',
  './js/face.js',
  './js/weather.js',
  './js/app.js',
  './manifest.webmanifest',
  './icon.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // Sadece aynı kaynaktaki GET istekleri önbelleğe alınır; hava API'si her zaman ağdan gelir.
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }))
  );
});
