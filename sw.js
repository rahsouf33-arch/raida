/* رائدة — cache local seulement. Aucune requête réseau sortante. */
const CACHE = 'raida-v30';
const FILES = [
  './', './index.html', './manifest.json',
  './assets/css/app.css',
  './assets/js/types-core.js', './assets/js/types-more.js', './assets/js/types-arabic.js', './assets/js/types-arrow.js',
  './assets/js/types-math.js', './assets/js/engine.js',
  './assets/vendor/html2pdf.bundle.min.js',
  './data/arabic.data.js', './data/french.data.js', './data/science.data.js',
  './data/islamic.data.js', './data/math.data.js',
  './assets/js/types-sheet.js', './assets/js/types-lesson2.js',
  './papers/raida-p3.html',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png'
];
/* images et police : mises en cache au premier usage */
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => {
    if (hit) return hit;
    return fetch(e.request).then(resp => {
      /* on ne garde que les vraies reponses completes */
      if (resp && resp.ok && resp.status === 200) {
        const copy = resp.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => { });
      }
      return resp;
    }).catch(() => {
      /* hors ligne : la page pour une navigation, sinon l'erreur telle quelle */
      if (e.request.mode === 'navigate') return caches.match('./index.html');
      return Response.error();
    });
  }));
});
