const CACHE_NAME = 'little-leader-v3';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './spot-diff.js',
  './data.js',
  './app.js',
  './privacy.html',
  './support.html',
  './manifest.webmanifest',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/lion_mascot.webp',
  './assets/story_birthday.webp',
  './assets/story_library.webp',
  './assets/story_supermarket.webp',
  './assets/story_park_sharing.webp',
  './assets/story_rainy_umbrella.webp',
  './assets/describe_picnic.webp',
  './assets/describe_classroom.webp'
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

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
