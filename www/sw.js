/* رائدة — cache local seulement. Aucune requête réseau sortante. */
const CACHE = 'raida-v1';
const FILES = [
  './', './index.html', './manifest.json',
  './assets/css/app.css',
  './assets/js/types-core.js', './assets/js/types-more.js',
  './assets/js/types-math.js', './assets/js/engine.js',
  './assets/vendor/html2pdf.bundle.min.js',
  './data/arabic.data.js', './data/french.data.js', './data/science.data.js',
  './data/islamic.data.js', './data/math.data.js',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
    const copy = resp.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
    return resp;
  }).catch(() => caches.match('./index.html'))));
});
