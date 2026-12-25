/* 車牌掃描 PWA service worker.
   App shell + Tesseract OCR files are cached so the app opens and
   recognizes plates offline after the first online load.
   Google Sheets API (script.google.com) is never cached. */
var CACHE = 'che-pai-pwa-v3';
var SHELL = [
  './', 'index.html', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
  'tesseract/tesseract.min.js', 'tesseract/worker.min.js',
  'tesseract/eng.traineddata.gz',
  'tesseract/tesseract-core-simd-lstm.wasm.js',
  'tesseract/tesseract-core-simd-lstm.wasm',
  'tesseract/tesseract-core-lstm.wasm.js',
  'tesseract/tesseract-core-lstm.wasm'
];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(SHELL); })
    .then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){
      return k === CACHE ? null : caches.delete(k);
    }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.hostname === 'script.google.com') return;
  if (url.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    // Network-first so a new deploy is picked up; cache only as offline fallback.
    e.respondWith(fetch(e.request).then(function(r){
      var copy = r.clone();
      caches.open(CACHE).then(function(c){ c.put('index.html', copy); });
      return r;
    }).catch(function(){ return caches.match('index.html'); }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function(hit){
    return hit || fetch(e.request).then(function(r){
      if (r.ok) {
        var copy = r.clone();
        caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
      }
      return r;
    });
  }));
});
