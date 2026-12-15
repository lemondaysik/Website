/* Mini Viperr — service worker для офлайн-режима и установки как приложение */
const CACHE = 'mv-shell-v2';
const BASE = new URL('./', self.location.href);
const url = (path) => new URL(path, BASE).href;

const CORE = [
  '',
  'index.html',
  '404.html',
  'style.css',
  'script.js',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'images/3.png',
  'images/image.png',
  'images/image2.png',
  'images/images123.jpg',
  'images/images12333.jpg'
].map(url);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;
  if (requestUrl.pathname.indexOf('/songs/') !== -1) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request, { ignoreSearch: true });
        if (cached) return cached;

        if (request.mode === 'navigate') {
          const index = await caches.match(url('index.html'), { ignoreSearch: true });
          if (index) return index;
          const fallback = await caches.match(url('404.html'), { ignoreSearch: true });
          if (fallback) return fallback;
        }

        return Response.error();
      })
  );
});
