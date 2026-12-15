const CACHE_NAME = 'cpns-master-2026-v25';
const ASSETS = [
  './',
  './index.html',
  './icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png',
  './manifest.json',
  './src/assets/town_map_3d.jpg',
  './src/assets/room_lv1.jpg',
  './src/assets/room_lv2.jpg',
  './src/assets/room_lv3.jpg',
  './src/assets/room_lv4.jpg',
  './src/assets/room_lv5.jpg',
  './src/assets/house_1.png',
  './src/assets/house_2.png',
  './src/assets/house_3.png',
  './src/assets/house_4.png',
  './src/assets/house_5.png',
  './src/assets/prop_fence_white.png',
  './src/assets/prop_lamp_warm.png',
  './src/assets/prop_mailbox_asn.png',
  './src/assets/prop_fountain_mini.png',
  './src/assets/prop_gazebo_wood.png',
  './src/assets/prop_scooter_cute.png',
  './src/assets/prop_sakura_tree.png',
  './src/assets/prop_flowers_cluster.png',
  './src/assets/item_bed.png',
  './src/assets/item_pc_cat.png',
  './src/assets/item_bookshelf.png',
  './src/assets/item_aquarium.png',
  './src/assets/item_sofa.png',
  './src/assets/item_gem_case.png',
  './src/assets/item_trophy_rack.png',
  './src/assets/item_indoor_plants.png',
  './src/assets/item_coffee_bar.png',
  './src/assets/item_poster_nip.png',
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
  './src/js/expansion.js',
  './src/js/town.js',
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
