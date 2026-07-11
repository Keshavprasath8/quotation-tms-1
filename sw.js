const CACHE_NAME = 'quotation-app-v2';

const urlsToCache = [
  './',
  './index.html',
  './jspdf.umd.min.js',
  './html2canvas.min.js',
  './assets/tmslogo.png',
  './assets/logoss.png',
  './assets/tmslog1.png'
];

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(names =>
      Promise.all(names.filter(n => n !== CACHE_NAME).map(n => caches.delete(n)))
    )
  );
});

self.addEventListener('install', event => {

  event.waitUntil(

    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))

  );
});

self.addEventListener('fetch', event => {

  event.respondWith(

    caches.match(event.request)
      .then(response => response || fetch(event.request))

  );
});