const CACHE_NAME = 'Audio-Technica-HD-Concept-v2';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './fontawesome7/css/all.min.css',
  './app.js',
  './jsmediatags/jsmediatags.min.js',
  './img/AT_gold_1.webp',
  './img/AT_black_1.webp',
  './img/AT_cover.webp',
  './img/chassis_b.webp',
  './img/chassis_w.webp',
  './img/favicon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Caching assets');
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            console.log('Removing old cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(res => {
      return res || fetch(e.request);
    })
  );
});