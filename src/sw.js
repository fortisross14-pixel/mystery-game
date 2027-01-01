// Keeps the game playable offline. The page itself always asks the network first, so an update is never hidden.
const V = 'casefile-halden-app-__VERSION__', ART = 'casefile-halden-art', FILES = __FILES__;
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(['./', ...FILES])).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('casefile-halden-app-') && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('version.json') || u.pathname.endsWith('sw.js')) return;
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then((r) => { const k = r.clone(); caches.open(V).then((c) => c.put('./', k)); return r; }).catch(() => caches.match('./', { ignoreSearch: true, ignoreVary: true }))); return; }
  const art = u.pathname.includes('/art/');
  e.respondWith(caches.match(e.request, { ignoreVary: true }).then((h) => h || fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); caches.open(art ? ART : V).then((c) => c.put(e.request, k)); } return r; })));
});
