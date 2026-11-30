// VIAS site cache: images and fonts are served from the visitor's device on repeat visits,
// refreshed in the background (stale-while-revalidate). HTML and video always come from the network.
const CACHE = 'vias-media-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isImage = url.origin === location.origin && /\.(jpe?g|png|webp|svg)$/i.test(url.pathname);
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!isImage && !isFont) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req);
    const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') cache.put(req, res.clone()); return res; })
                          .catch(() => hit);
    if (hit) { e.waitUntil(net); return hit; }
    return net;
  }));
});
