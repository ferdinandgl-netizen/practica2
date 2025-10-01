const CACHE_NAME = 'carnet-pwa-v1';
const STATIC_ASSETS = [
  '.',
  'index.html',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'https://cdn.jsdelivr.net/npm/qrcodejs/qrcode.min.js',
  'https://cdn.jsdelivr.net/npm/jsbarcode@3.11.5/dist/JsBarcode.all.min.js'
];

self.addEventListener('install', evt => {
  evt.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', evt => {
  evt.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', evt => {
  const url = new URL(evt.request.url);
  // Don't cache API/pay endpoints — none in prototype but safe pattern:
  if (url.pathname.startsWith('/api/') || url.pathname.includes('/login') || url.pathname.includes('/pay')) {
    return fetch(evt.request);
  }
  // try cache first
  evt.respondWith(
    caches.match(evt.request).then(res => res || fetch(evt.request))
  );
});
