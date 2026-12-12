const CACHE_NAME = 'ccse-2027-v7';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './data/questions.js',
  './data/cheatsheets.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './assets/fluent/home.svg',
  './assets/fluent/book-open.svg',
  './assets/fluent/clock-alarm.svg',
  './assets/fluent/library.svg',
  './assets/fluent/settings.svg',
  './assets/fluent/phone.svg',
  './assets/fluent/clipboard-task.svg',
  './assets/fluent/book-open-lightbulb.svg',
  './assets/fluent/book-star.svg',
  './assets/fluent/ribbon-star.svg',
  './assets/fluent/calendar.svg',
  './assets/fluent/dismiss-circle.svg',
  './assets/fluent/star.svg',
  './assets/fluent/slide-text-sparkle.svg',
  './assets/fluent/arrow-sync.svg',
  './assets/fluent/number-symbol-square.svg',
  './assets/fluent/history.svg',
  './assets/fluent/checkmark-circle.svg',
  './assets/fluent/document-edit.svg',
  './assets/fluent/clock.svg',
  './assets/fluent/headphones.svg',
  './assets/fluent/flag.svg',
  './assets/fluent/lightbulb.svg',
  './assets/fluent/arrow-clockwise-dashes.svg',
  './assets/fluent/search-sparkle.svg',
  './assets/fluent/building-government.svg',
  './assets/fluent/chat-multiple.svg',
  './assets/fluent/globe.svg',
  './assets/fluent/shield-checkmark.svg',
  './assets/fluent/paint-brush.svg',
  './assets/fluent/people-community.svg',
  './assets/fluent/arrow-square-down.svg',
  './assets/fluent/document-folder.svg',
  './assets/fluent/clipboard.svg',
  './assets/fluent/document-add.svg',
  './assets/fluent/warning.svg',
  './assets/fluent/gauge.svg',
  './assets/fluent/share-ios.svg',
  './assets/fluent/trophy.svg',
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
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isCodeOrDoc =
    event.request.mode === 'navigate' ||
    /\.(html|js|css|webmanifest)$/i.test(url.pathname) ||
    url.pathname.endsWith('/');

  if (isCodeOrDoc) {
    // Network-first for app shell/code so updates arrive immediately; fallback to cache offline
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first for static icons and SVGs
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
