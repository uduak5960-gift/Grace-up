// KILL OLD CACHE - FORCE UPDATE
self.addEventListener('install', e => {
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(keys.map(k => caches.delete(k)));
    }).then(() => {
      return self.registration.unregister();
    }).then(() => {
      return self.clients.matchAll().then(clients => {
        clients.forEach(c => c.navigate(c.url));
      });
    })
  );
});
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request));
});
