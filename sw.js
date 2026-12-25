const VERSION = 'kedy-v5';
const BASE = 'https://res.cloudinary.com/zurqqtid/image/upload/v1797954151/';
const IMAGES = [BASE + 'kedy-beauty-banner.webp', BASE + 'kedy-beauty-logo.png'];
const PRECACHE = ['/index.html', '/services.html', '/gallery.html', '/contact.html', '/about.html',
  '/offline.html', '/style.css', '/app.js', '/i18n.js', '/manifest.json'];

// Cloudflare may redirect /page.html to /page; redirected responses can't answer navigations.
async function clean(res) {
  if (!res.redirected) return res;
  return new Response(await res.blob(), { status: res.status, headers: res.headers });
}

// "/", "/services" and "/services.html" share one cache key
function pageKey(path) {
  if (path.endsWith('/')) return path + 'index.html';
  return path.split('/').pop().includes('.') ? path : path + '.html';
}

self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(VERSION);
  await Promise.allSettled(PRECACHE.map(async p => {
    const res = await fetch(p, { cache: 'reload' });
    if (res.ok) await cache.put(p, await clean(res));
  }));
  await Promise.allSettled(IMAGES.map(async u => cache.put(u, await fetch(u, { mode: 'no-cors' }))));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)));
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return; // network only
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;

  if (same && url.pathname === '/api/data') e.respondWith(apiData(req));
  else if (same && url.pathname.startsWith('/api/')) return; // never cache admin data
  else if (url.hostname === 'res.cloudinary.com') e.respondWith(cacheFirst(req));
  else if (req.mode === 'navigate') e.respondWith(page(req, pageKey(url.pathname)));
  else if (['style', 'script', 'font'].includes(req.destination) || url.hostname.startsWith('fonts.'))
    e.respondWith(cacheFirst(req));
});

async function apiData(req) {
  const cache = await caches.open(VERSION);
  try {
    const res = await fetch(req);
    if (!res.ok) throw new Error('Bad response');
    await cache.put('/api/data', res.clone());
    return res;
  } catch {
    return (await cache.match('/api/data')) ||
      new Response('{"services":[],"gallery":[]}', { headers: { 'Content-Type': 'application/json' } });
  }
}

async function page(req, key) {
  const cache = await caches.open(VERSION);
  try {
    const res = await fetch(req);
    if (res.ok) await cache.put(key, await clean(res.clone()));
    return res;
  } catch {
    return (await cache.match(key)) || (await cache.match('/offline.html')) || Response.error();
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') await cache.put(req, res.clone());
  return res;
}
