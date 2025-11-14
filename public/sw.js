var cacheName = 'TIWcog';
var filesToCache = [
  '/sw.js',
  '/uv/uv.bundle.js',
  '/uv/uv.client.js',
  '/uv/uv.handler.js',
  '/uv/uv.sw.js',
  '/scripts',
  '/cloak.js',





  
];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(cacheName).then(function(cache) {
      return cache.addAll(filesToCache);
    })
  );
  self.skipWaiting();
});

self.addEventListener('fetch', function(e) {
  e.respondWith(
    caches.match(e.request).then(function(response) {
      return response || fetch(e.request);
    })
  );
});
