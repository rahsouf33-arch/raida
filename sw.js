/* رائدة — cache local. Le réseau d'abord pour ce qui change à chaque
   version (page, numéro de version, données), le cache d'abord pour les
   images et la police : vite et hors ligne, sans jamais rester coincé
   sur une ancienne version. */
const CACHE = 'raida-v55';
const FILES = [
  './', './index.html', './manifest.json',
  './assets/css/app.css', './assets/css/sheet.css',
  './assets/js/types-core.js', './assets/js/types-more.js',
  './assets/js/types-arabic.js', './assets/js/types-arrow.js', './assets/js/types-l4m.js',
  './assets/js/types-math.js', './assets/js/types-sheet.js',
  './assets/js/types-lesson2.js', './assets/js/types-waraqa.js',
  './assets/js/types-embed.js', './assets/js/engine.js',
  './assets/vendor/html2pdf.bundle.min.js',
  './data/arabic.data.js', './data/french.data.js', './data/science.data.js',
  './data/islamic.data.js', './data/math.data.js', './data/l4.data.js', './data/l4m.data.js', './data/l4a.data.js', './data/l4i.data.js', './data/l4s.data.js', './data/l4sci.data.js',
  './papers/raida-p3.html', './papers/l4-mth.html',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './favicon.ico', './favicon-16.png', './favicon-32.png'
];
/* ce qui doit venir du réseau quand il est là : la page, la version, le
   code et les données. Le cache ne sert plus que hors ligne pour eux. */
function netFirst(req, url) {
  if (req.mode === 'navigate') return true;
  const p = url.pathname;
  if (p.endsWith('/version.json')) return true;
  if (p.endsWith('/index.html')) return true;
  if (p.endsWith('/sw.js')) return true;
  if (/\/assets\/(js|css)\/[^\/]+\.(js|css)$/.test(p)) return true;
  return /\/data\/[^\/]+\.js$/.test(p);
}
/* index.html et version.json sont petits : on casse aussi le cache HTTP
   (10 minutes chez l'hébergeur) pour qu'une nouvelle version se voie
   tout de suite. Les données (1 Mo) sont revalidées, pas rechargées. */
function fresh(u) {
  return u + (u.indexOf('?') < 0 ? '?' : '&') + 'raida=' + Date.now();
}
function store(req, resp) {
  if (!resp || !resp.ok || resp.status !== 200) return resp;
  const copy = resp.clone();
  caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { });
  return resp;
}
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  let url;
  try { url = new URL(e.request.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;
  if (netFirst(e.request, url)) {
    const p = url.pathname;
    const hard = p.endsWith('/version.json') || p.endsWith('/index.html') || e.request.mode === 'navigate';
    const req = hard
      ? fetch(fresh(p + url.search), { cache: 'no-store', credentials: 'same-origin' })
      : fetch(e.request, { cache: 'no-cache' });
    e.respondWith(req.then(resp => store(e.request, resp)).catch(() =>
      caches.match(e.request).then(hit => hit ||
        (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => {
    if (hit) return hit;
    return fetch(e.request).then(resp => store(e.request, resp)).catch(() => {
      if (e.request.mode === 'navigate') return caches.match('./index.html');
      return Response.error();
    });
  }));
});
