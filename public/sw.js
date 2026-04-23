/**
 * Service Worker
 * PWA 离线缓存策略
 */

const CACHE_NAME = 'daily-dark-quotes-v1';
const urlsToCache = [
  '/daily-dark-quotes/',
  '/daily-dark-quotes/index.html',
  '/daily-dark-quotes/manifest.json',
  '/daily-dark-quotes/src/styles/design-tokens.css',
  '/daily-dark-quotes/src/styles/reset.css',
  '/daily-dark-quotes/src/styles/main.css',
  '/daily-dark-quotes/src/data/quotes.json',
  '/daily-dark-quotes/src/scripts/utils/date.js',
  '/daily-dark-quotes/src/scripts/utils/storage.js',
  '/daily-dark-quotes/src/scripts/utils/quotes.js',
  '/daily-dark-quotes/src/scripts/utils/canvas.js',
  '/daily-dark-quotes/src/scripts/utils/share.js',
  '/daily-dark-quotes/src/scripts/components/toast.js',
  '/daily-dark-quotes/src/scripts/router.js',
  '/daily-dark-quotes/src/scripts/app.js',
  '/daily-dark-quotes/src/scripts/pages/today.js',
  '/daily-dark-quotes/src/scripts/pages/calendar.js',
  '/daily-dark-quotes/src/scripts/pages/favorites.js',
];

// 安装事件
self.addEventListener('install', (event) => {
  console.log('[SW] Install');

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Caching app shell');
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        // 强制激活
        return self.skipWaiting();
      })
  );
});

// 激活事件
self.addEventListener('activate', (event) => {
  console.log('[SW] Activate');

  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          // 删除旧版本缓存
          if (cacheName !== CACHE_NAME) {
            console.log('[SW] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
    .then(() => {
      // 立即控制所有客户端
      return self.clients.claim();
    })
  );
});

// 拦截请求
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // 只处理同源请求
  if (url.origin !== location.origin) {
    return;
  }

  event.respondWith(
    caches.match(request).then((response) => {
      // 缓存命中，返回缓存
      if (response) {
        console.log('[SW] Cache hit:', request.url);
        return response;
      }

      // 未命中，发起网络请求
      console.log('[SW] Cache miss, fetching:', request.url);
      return fetch(request).then(
        (response) => {
          // 检查是否是有效响应
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // 克隆响应（响应只能使用一次）
          const responseToCache = response.clone();

          caches.open(CACHE_NAME).then((cache) => {
            // 缓存新资源
            cache.put(request, responseToCache);
          });

          return response;
        }
      ).catch((error) => {
        console.error('[SW] Fetch failed:', error);

        // 如果是 HTML 请求，返回离线页面
        if (request.mode === 'navigate') {
          return caches.match('/daily-dark-quotes/index.html');
        }

        // 其他请求返回错误
        throw error;
      });
    })
  );
});

// 消息监听
self.addEventListener('message', (event) => {
  console.log('[SW] Message received:', event.data);

  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// 推送通知（可选，未来扩展）
self.addEventListener('push', (event) => {
  console.log('[SW] Push received');

  const options = {
    body: event.data ? event.data.text() : '每日黑暗语录已更新',
    icon: '/daily-dark-quotes/src/assets/images/icon-192.svg',
    badge: '/daily-dark-quotes/src/assets/images/icon-192.svg',
    vibrate: [200, 100, 200],
    tag: 'daily-quote',
  };

  event.waitUntil(
    self.registration.showNotification('每日黑暗语录', options)
  );
});

// 通知点击
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow('/daily-dark-quotes/')
  );
});
