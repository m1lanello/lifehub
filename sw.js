/* Life Hub service worker: makes the app load offline.
   Bump VERSION whenever you upload a new index.html so phones pick it up. */
const VERSION = 'lifehub-v13';
const SHELL = ['./', './index.html', './manifest.webmanifest?v=12',
  './icons/hub-192.png', './icons/hub-512.png', './icons/hub-maskable-512.png', './icons/hub-apple-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(SHELL.map(async u => {
    try { const r = await fetch(new Request(u, { cache: 'reload' })); if (r.ok) await c.put(u, r); } catch (err) { /* a missing file must not block installing the app */ }
  }))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  // Only handle this site's own files. Live data (prices, FX, AI, Google) always goes straight to the network.
  if (req.method !== 'GET' || url.origin !== location.origin) return;

  // Pages: try the network first so updates arrive, fall back to the saved copy when offline.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put('./index.html', copy));
        return res;
      }).catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }
  // Everything else (icons, manifest): saved copy first.
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(req, copy));
      return res;
    }))
  );
});
