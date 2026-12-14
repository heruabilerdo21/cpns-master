const CACHE_NAME = 'cpns-master-2026-v10';
const ASSETS = [
  './',
  './index.html',
  './icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png',
  './manifest.json',
  './src/css/styles.css',
  './src/data/twk.js',
  './src/data/tiu.js',
  './src/data/tkp.js',
  './src/data/questions_extra.js',
  './src/data/questions_extra2.js',
  './src/data/questions_tiered.js',
  './src/data/fasttips.js',
  './src/data/materials.js',
  './src/js/storage.js',
  './src/js/cloud.js',
  './src/js/visuals.js',
  './src/js/avatar.js',
  './src/js/rpg_extras.js',
  './src/js/fx.js',
  './src/js/ytplayer.js',
  './src/js/scratchpad.js',
  './src/js/minigames.js',
  './src/js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network-First with Offline Cache Fallback:
// - Online: otomatis ambil versi terbaru & perbarui cache (Auto-Update!)
// - Offline: langsung buka dari cache lokal 100% tanpa internet
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
  );
});
