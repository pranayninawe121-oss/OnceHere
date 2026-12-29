/* Once Here offline support. The page is always fetched fresh when there is a connection;
   the saved copy is only used without one. Stories themselves live in localStorage. */
const SHELL = 'shell-1', PHOTOS = 'photos-1';
const LIB = 'https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.2/dist/maplibre-gl';

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(SHELL);
  await c.addAll(['./', 'manifest.webmanifest', 'icons/icon-192.png']);
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== SHELL && k !== PHOTOS) await caches.delete(k);
  await self.clients.claim();
})()));

async function page(request) {
  const c = await caches.open(SHELL), c1 = new AbortController(), t = setTimeout(() => c1.abort(), 5000);
  try {
    const r = await fetch(request.url, {signal: c1.signal});
    if (r.ok) await c.put('./', r.clone());
    return r;
  } catch { return (await c.match('./')) || Response.error(); } finally { clearTimeout(t); }
}
async function saved(request, name, max) {
  const c = await caches.open(name), hit = await c.match(request);
  if (hit) return hit;
  const r = await fetch(request);
  if (r.ok || r.type === 'opaque') {
    await c.put(request, r.clone());
    if (max) { const keys = await c.keys(); for (const k of keys.slice(0, Math.max(0, keys.length - max))) await c.delete(k); }
  }
  return r;
}
self.addEventListener('fetch', e => {
  const {request} = e, u = request.url;
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') e.respondWith(page(request));
  else if (u.startsWith(LIB) || u.startsWith(self.registration.scope + 'icons/')) e.respondWith(saved(request, SHELL));
  else if (request.destination === 'image' && u.startsWith('https://upload.wikimedia.org/')) e.respondWith(saved(request, PHOTOS, 40));
});
