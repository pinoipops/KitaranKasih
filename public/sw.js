/* KitaranKasih service worker: offline after the first visit.
 * - Page navigations: network first, cached shell as the offline fallback.
 * - Same-origin assets (hashed by Vite): cache first, filled as they are requested.
 * - Google Fonts: stale-while-revalidate, so the fonts also work offline after one online visit.
 * Bump VERSION to drop old caches. User data lives in localStorage and is never touched here. */
const VERSION = 'kk-v1';
const SHELL = `${VERSION}-shell`;
const ASSETS = `${VERSION}-assets`;
const FONTS = `${VERSION}-fonts`;
const SHELL_URLS = ['./', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(SHELL).then((c) => c.addAll(SHELL_URLS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function networkFirstNavigation(request) {
  const cache = await caches.open(SHELL);
  try {
    const fresh = await fetch(request);
    if (fresh.ok) cache.put('./', fresh.clone());
    return fresh;
  } catch {
    return (await cache.match('./')) || Response.error();
  }
}

async function cacheFirst(request, cacheName) {
  const hit = await caches.match(request); // any cache: the shell files are precached there
  if (hit) return hit;
  const cache = await caches.open(cacheName);
  const fresh = await fetch(request);
  if (fresh.ok) cache.put(request, fresh.clone());
  return fresh;
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request);
  const refresh = fetch(request)
    .then((res) => {
      if (res.ok || res.type === 'opaque') cache.put(request, res.clone());
      return res;
    })
    .catch(() => null);
  return hit || (await refresh) || Response.error();
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (request.mode === 'navigate') {
    event.respondWith(networkFirstNavigation(request));
  } else if (url.origin === self.location.origin) {
    event.respondWith(cacheFirst(request, ASSETS).catch(() => Response.error()));
  } else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(staleWhileRevalidate(request, FONTS));
  }
});
