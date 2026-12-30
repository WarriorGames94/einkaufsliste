self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('liste').then(c => c.addAll(['./', 'index.html']))
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(r => {
        const copy = r.clone();
        caches.open('liste').then(c => c.put(e.request, copy));
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
