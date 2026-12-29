// Cho chơi khi không có mạng: ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu.
const C = 'nem-goi', F = ['./', 'matter.min.js', 'loi-choi.js', 've.js', 'am-thanh.js', 'app.js', 'manifest.json', 'icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return; e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error()))); });
