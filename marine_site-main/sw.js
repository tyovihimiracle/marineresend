const CACHE_NAME = 'marina-mismo-v19';
const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/signin',
  '/register-type',
  '/verify-id-certificate',
  '/verify-qr-code',
  '/examination-schedules',
  '/done',
  '/static/js/logo-data.js',
  '/static/js/browser-db-auth.js',
  '/static/css/main.3ab323b0.chunk.css',
  '/static/js/main.1db8a6a0.chunk.js',
  '/static/js/14.ae731bf3.chunk.js',
  '/static/css/14.2b41c693.chunk.css',
  '/static/media/ph-coat-of-arms.svg',
  '/static/media/marina-seal.svg',
  '/static/media/marina-logo.png',
  '/static/media/marina-bg.jpg',
  '/static/media/tx-legal.png',
  '/static/media/tx-certificate.png',
  '/static/media/tx-examination.png',
  '/static/media/tx-license.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS).catch((err) => {
        console.warn('Pre-caching assets partial warning:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  if (
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/ste/') ||
    url.pathname.startsWith('/pub/') ||
    url.pathname === '/auth' ||
    event.request.method !== 'GET'
  ) {
    return;
  }

  // Network-first so updated dashboard and auth chunks load immediately
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => caches.match(event.request))
  );
});
