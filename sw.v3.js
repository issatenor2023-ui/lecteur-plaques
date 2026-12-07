const CACHE = 'plaques-v3';
const ASSETS = ['./app.html', './manifest.v3.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(
    ASSETS.map(u => c.add(new Request(u, {cache: 'reload'})).catch(() => null))
  )).catch(() => null));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./app.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).catch(() => hit)));
});
