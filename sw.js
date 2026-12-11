// Offline cache for the YIL Electrical. Bump VERSION when files change.
const VERSION = 'it-check-v38';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png','./photos/p1.webp','./photos/p2.webp','./photos/p3.webp','./photos/p4.webp','./photos/p5.webp','./photos/p6.webp','./photos/p7.webp','./photos/p8.webp','./photos/p9.webp','./photos/p10.webp','./photos/p11.webp','./photos/p12.webp','./photos/p13.webp','./photos/p14.webp','./photos/p15.webp','./photos/p16.webp','./photos/p17.webp','./photos/p18.webp','./photos/p19.webp','./photos/p20.webp','./photos/p21.webp','./photos/p22.webp','./photos/p23.webp','./photos/p24.webp','./photos/p25.webp','./photos/p26.webp','./photos/p27.webp','./photos/p28.webp','./photos/p29.webp','./photos/p30.webp','./photos/p31.webp','./photos/p32.webp','./photos/p33.webp','./photos/p34.webp','./photos/p35.webp','./photos/p36.webp','./photos/p37.webp','./photos/p38.webp'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') { // newest app when online, cached copy when offline
    e.respondWith(fetch(e.request).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match('./index.html'))));
});
