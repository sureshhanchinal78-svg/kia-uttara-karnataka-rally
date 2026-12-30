const SHELL_CACHE = 'kuk-rally-shell-v1';
const RUNTIME_CACHE = 'kuk-rally-runtime-v1';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-192.svg',
  './assets/icons/icon-512.svg',
  './src/config.js',
  './src/main.js',
  './src/terrain.js',
  './src/roads.js',
  './src/world.js',
  './src/vehicle.js',
  './src/shaders.js',
  './src/effects.js',
  './src/ai.js',
  './src/missions.js',
  './src/ui.js',
  './src/audio.js',
  './src/save.js',
  './src/i18n.js',
  './data/zones.json',
  './data/roads.geojson',
  './data/buildings.geojson',
  './data/water.geojson',
  './data/railways.geojson',
  './data/landmarks.json',
  './data/missions.json',
  './data/i18n.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) =>
      Promise.allSettled(
        APP_SHELL.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
        )
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== SHELL_CACHE && k !== RUNTIME_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isCacheableExternal =
    url.hostname === 'cdn.jsdelivr.net' ||
    url.hostname === 's3.amazonaws.com';
  const isOverpass = url.hostname.includes('overpass-api');

  if (isOverpass) {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(RUNTIME_CACHE).then((c) => c.put(request, clone));
          }
          return res;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  if (isCacheableExternal || url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((res) => {
            if (res && (res.status === 200 || res.type === 'opaque')) {
              const clone = res.clone();
              caches.open(RUNTIME_CACHE).then((c) => c.put(request, clone));
            }
            return res;
          })
          .catch(() => {
            if (request.mode === 'navigate') {
              return caches.match('./index.html');
            }
            return new Response('', { status: 504, statusText: 'Offline' });
          });
      })
    );
  }
});
