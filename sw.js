const CACHE_NAME = 'gift-v3'; // 每次更新改這裡的版本號

const FILES_TO_CACHE = [
  '/gift/',
  '/gift/index.html',
  '/gift/cart-list.html',
  '/gift/login.html',
  '/gift/new.html',
  '/gift/no.html',
  '/gift/products.html',
  '/gift/css/style.css',
  '/gift/css/all.css',
  '/gift/css/media.css',
  '/gift/css/reset.css',
  '/gift/js/script.js',
  '/gift/js/plus.js',
  '/gift/images/a3.jpg',
  '/gift/images/icon.svg',
  '/gift/manifest.json',
  
];

// 安裝階段：快取所有檔案
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Service Worker] Caching app shell');
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting(); // 安裝完直接進入啟用
});

// 啟用階段：清除舊快取
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) =>
      Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[Service Worker] Removing old cache', key);
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

// 讀取請求：先從快取拿，沒有就去抓
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
self.addEventListener('fetch', function(event) {
  if (event.request.url.includes('.mp3')) return; // ✅ 不快取 mp3

  event.respondWith(
    caches.match(event.request).then(function(response) {
      return response || fetch(event.request);
    })
  );
});