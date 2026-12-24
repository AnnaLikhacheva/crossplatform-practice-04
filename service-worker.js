const CACHE_NAME = 'pwa-note-v2';
const ASSETS = ['./', './index.html', './style.css',
  './app.js', './manifest.json', './icon.png',
  './icon-512.png', './function.wasm'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('pwa-note-') && key !== CACHE_NAME)
        await caches.delete(key);
    }
    await self.clients.claim();
    const tabs = await self.clients.matchAll();
    for (const tab of tabs) tab.postMessage(CACHE_NAME);
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request)
    .then(hit => hit || fetch(event.request)));
});
