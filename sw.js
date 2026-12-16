// Çevrimdışı çalışma: dosyalar önbelleğe alınır. Sayfanın kendisi önce ağdan
// istenir (güncelleme gelsin diye), ağ yoksa önbellekten açılır.
const SURUM = 'iktidar-bf4e526fe8';
const DOSYALAR = ['./', 'index.html', 'manifest.webmanifest', 'simge/simge-180.png', 'simge/simge-192.png', 'simge/simge-512.png', 'simge/simge-maskable-512.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SURUM).then((c) => c.addAll(DOSYALAR)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== SURUM).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then((y) => { const k = y.clone(); caches.open(SURUM).then((c) => c.put('index.html', k)); return y; })
      .catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(r).then((v) => v || fetch(r)));
});
