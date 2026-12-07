const CACHE = 'arme-v1';
const ASSETS = ['./arme.html', './m5.json', './icon-warn-192.png', './icon-warn-512.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(ASSETS.map(u => c.add(new Request(u, {cache:'reload'})).catch(() => null)))).catch(() => null));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  if (r.mode === 'navigate') { e.respondWith(fetch(r).catch(() => caches.match('./arme.html'))); return; }
  e.respondWith(caches.match(r).then(h => h || fetch(r).catch(() => h)));
});
