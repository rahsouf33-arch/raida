/* نسخة قديمة : هذا العامل يمسح الكاش القديم، يلغي نفسه، ويرجع الزائر
   للموقع الجديد. لا يخزّن شيئا. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try {
      const ks = await caches.keys();
      await Promise.all(ks.map(function (k) { return caches.delete(k); }));
    } catch (err) { }
    try { await self.registration.unregister(); } catch (err) { }
    try {
      const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const c of cs) { try { await c.navigate('/raida/'); } catch (err) { } }
    } catch (err) { }
  })());
});
self.addEventListener('fetch', function (e) {
  e.respondWith(fetch(e.request).catch(function () { return new Response('', { status: 504 }); }));
});
