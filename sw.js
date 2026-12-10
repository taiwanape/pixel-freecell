// 離線快取：圖和音效「快取優先」，程式和頁面「網路優先」（有新版馬上拿到，斷線才用舊的）
const CACHE = 'pf-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin || req.headers.has('range')) return;
  const asset = /\/(art|sfx)\//.test(u.pathname);
  const put = (res) => { if (res.ok && res.status === 200) { const c = res.clone(); caches.open(CACHE).then((k) => k.put(req, c)); } return res; };
  e.respondWith(asset
    ? caches.match(req).then((hit) => hit || fetch(req).then(put))
    : fetch(req).then(put).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || Response.error())));
});
