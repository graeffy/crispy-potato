const V = 'bakkie-5e1af3f4d7', ALLES = ["./", "bar.jpg", "bonen.jpg", "croissant.jpg", "dakterras.jpg", "flatwhite.jpg", "gebak.jpg", "icoon-180.png", "icoon-192.png", "icoon-512.png", "kopjes.jpg", "latte.jpg", "letters/archivo-400.woff2", "letters/archivo-600.woff2", "letters/archivo-700.woff2", "letters/archivo-800.woff2", "letters/inter-tight-800.woff2", "letters/unbounded-400.woff2", "letters/unbounded-800.woff2", "letters/unbounded-900.woff2", "manifest.webmanifest", "terras.jpg", "toonbank.jpg", "zwart.jpg"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(ALLES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
/* eerst het net, zodat een nieuwe versie meteen zichtbaar is; zonder internet de bewaarde versie */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(V).then(c => c.put('./', k)); } return r; }).catch(() => caches.match('./')));
  else e.respondWith(caches.match(e.request).then(m => m || fetch(e.request)));
});
