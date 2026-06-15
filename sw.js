// ============================
// RESQNET 2.0 — SERVICE WORKER
// ============================

const CACHE_NAME = 'resqnet-v2';
const OFFLINE_PAGE = '/offline.html';

// All files to cache for offline
const FILES_TO_CACHE = [
  '/',
  '/index.html',
  '/map.html',
  '/volunteer.html',
  '/sos.html',
  '/offline.html',
  '/css/style.css',
  '/js/main.js',
  '/js/map.js',
  '/manifest.json',
  // Leaflet offline
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
];

// ── INSTALL — cache everything ──
self.addEventListener('install', event => {
  console.log('[SW] Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[SW] Caching all files...');
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// ── ACTIVATE — clean old caches ──
self.addEventListener('activate', event => {
  console.log('[SW] Activating...');
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => {
            console.log('[SW] Deleting old cache:', key);
            return caches.delete(key);
          })
      )
    )
  );
  self.clients.claim();
});

// ── FETCH — serve from cache if offline ──
self.addEventListener('fetch', event => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        // If online — fetch & update cache
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, clone);
        });
        return response;
      })
      .catch(() => {
        // If offline — serve from cache
        return caches.match(event.request).then(cached => {
          if (cached) return cached;
          // If page not cached — show offline page
          if (event.request.destination === 'document') {
            return caches.match(OFFLINE_PAGE);
          }
        });
      })
  );
});