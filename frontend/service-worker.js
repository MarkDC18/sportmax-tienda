const CACHE_NAME = 'sportmax-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/admin.html',
  '/css/styles.css',
  '/css/admin.css',
  '/js/app.js',
  '/js/config.js',
  '/js/firebase-init.js',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

// Instalación del Service Worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Abriendo caché');
        return cache.addAll(urlsToCache);
      })
  );
});

// Interceptar peticiones (Modo Offline)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Si el archivo está en caché, lo devuelve. Si no, lo busca en internet.
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});

// Actualizar el Service Worker
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
