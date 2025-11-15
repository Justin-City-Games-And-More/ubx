// service-worker.js

const CACHE_NAME = 'ubx-cache-v1';
const DATA_CACHE_NAME = 'ubx-data-cache-v1';

// List of static assets to pre-cache on installation
const urlsToCache = [
  '/', // The root document
  '/index.html', // Your main HTML file
  // Add other static assets like CSS, JS, images, fonts here
  // For example:
  // '/style.css',
  // '/script.js',
  // '/images/logo.png',
  'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap',
  'https://fonts.gstatic.com', // Needed for font preconnect
  // If you had separate CSS/JS files:
  // '/your-app.css',
  // '/your-app.js',
];

self.addEventListener('install', (event) => {
  console.log('[Service Worker] Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[Service Worker] Pre-caching static assets');
        return cache.addAll(urlsToCache);
      })
      .then(() => self.skipWaiting()) // Activates the new service worker immediately
  );
});

self.addEventListener('activate', (event) => {
  console.log('[Service Worker] Activating...');
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME && key !== DATA_CACHE_NAME) {
          console.log('[Service Worker] Removing old cache', key);
          return caches.delete(key);
        }
        return null; // Keep current caches
      }));
    }).then(() => self.clients.claim()) // Takes control of pages immediately
  );
});

self.addEventListener('fetch', (event) => {
  // Strategy for HTML navigation requests (e.g., when the user types a URL)
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => {
        // If network fails, serve the cached index.html
        return caches.match('/index.html');
      })
    );
    return;
  }

  // Strategy for API calls (e.g., weather data) - Network First, then Cache
  if (event.request.url.includes('api.open-meteo.com')) {
    event.respondWith(
      caches.open(DATA_CACHE_NAME).then((cache) => {
        return fetch(event.request)
          .then((response) => {
            // If the network request is successful, clone and store it in cache
            if (response.status === 200) {
              cache.put(event.request.url, response.clone());
            }
            return response;
          })
          .catch(() => {
            // If network fails, try to get it from cache
            return cache.match(event.request);
          });
      })
    );
    return;
  }

  // Strategy for all other static assets (CSS, JS, images, fonts, favicons) - Cache First, then Network
  event.respondWith(
    caches.match(event.request).then((response) => {
      // If asset is in cache, return it
      if (response) {
        return response;
      }
      // Otherwise, fetch from network
      return fetch(event.request)
        .then((networkResponse) => {
          // If network fetch is successful and valid, add to cache for future use
          if (networkResponse.status === 200 && networkResponse.type === 'basic') {
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, networkResponse.clone());
            });
          }
          return networkResponse;
        })
        .catch((error) => {
          console.error('[Service Worker] Fetch failed:', event.request.url, error);
          // You could return an offline page or placeholder here for other assets
          // e.g., if (event.request.destination === 'image') return caches.match('/images/offline.png');
          throw error;
        });
    })
  );
});