const IMAGE_CACHE = 'sg-survival-images-v51';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('sg-survival-images-') && key !== IMAGE_CACHE)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isImage =
    request.destination === 'image' ||
    /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(url.pathname);

  if (!isImage) return;

  // Cache-first for static game images; fall back to network & store in cache
  event.respondWith(
    caches.open(IMAGE_CACHE).then(async (cache) => {
      const cached = await cache.match(request);
      if (cached) return cached;

      try {
        const response = await fetch(request);
        if (response && response.ok) {
          cache.put(request, response.clone());
        }
        return response;
      } catch {
        return new Response('', { status: 404, statusText: 'Offline' });
      }
    })
  );
});
