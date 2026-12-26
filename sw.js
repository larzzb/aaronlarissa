/* Keeps a copy of the app on the device. The newest version is used whenever there is internet,
   and the kept copy when there isn't. Notebook pages are never touched here. */
const KEEP = 'our-room-app-4';
const FILES = ['./', 'style.css', 'looks.js', 'chibi.js', 'art.js', 'ink.js', 'moves.js', 'food.js', 'scenes.js', 'store.js', 'room.js', 'places.js', 'talk.js', 'play.js', 'hisroom.js', 'shops.js', 'stream.js', 'book.js', 'gif.js', 'studio.js', 'main.js', 'app.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
const FONTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => e.waitUntil(caches.open(KEEP).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('our-room-app-') && k !== KEEP).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  if (FONTS.includes(u.hostname)) {
    e.respondWith(caches.open(KEEP).then(async c => { const old = await c.match(r); if (old) return old; const n = await fetch(r); if (n.ok || n.type === 'opaque') c.put(r, n.clone()); return n; }));
    return;
  }
  if (u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const page = r.mode === 'navigate', key = page ? './' : r;
  e.respondWith(caches.open(KEEP).then(async c => {
    /* a very slow connection counts as no connection once there is a kept copy */
    const old = await c.match(key, { ignoreSearch: true });
    const fresh = fetch(page ? r : new Request(r, { cache: 'no-cache' })).then(n => { if (n.ok && old) c.put(key, n.clone()); return n; });
    if (!old) return fresh;
    return Promise.race([fresh.then(n => (n.ok ? n : old), () => old), new Promise(k => setTimeout(() => k(old), 4000))]);
  }));
});
