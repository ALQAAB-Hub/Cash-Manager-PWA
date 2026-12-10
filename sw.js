const CACHE_NAME = 'cash-manager-v6.0';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-102.jpg',
  './icons/icon-192.jpg',
  './icons/icon-512.jpg',
  './js/chart.js',
  './js/all.min.js',
  './js/jspdf.umd.min.js'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(urlsToCache)).then(() => self.skipWaiting()).catch(e => console.error(e)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => { if (k !== CACHE_NAME) return caches.delete(k); }))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  event.respondWith(caches.match(event.request).then(r => r || fetch(event.request).then(nr => { if (nr && nr.status === 200) { const c = nr.clone(); caches.open(CACHE_NAME).then(cc => cc.put(event.request, c)); } return nr; })).catch(() => {
    if (event.request.mode === 'navigate') return caches.match('./index.html');
    return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
  }));
});
