self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = e.request.url;
  if (u.includes('open.er-api') || u.includes('frankfurter')) return; // always live
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
