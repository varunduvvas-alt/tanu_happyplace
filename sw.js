/* Tannu's Happy Place: tiny offline cache. Bump VERSION when you change files. */
const VERSION = 'hp-3.4.0';
const SHELL = ['./', 'index.html', 'style.css', 'content.js', 'script.js', 'extra.js', 'manifest.json', 'tannu.webp', 'tannu2.webp', 'tannu3.webp', 'face1.webp', 'face2.webp', 'face3.webp', 'face5.webp', 'tannu5.webp', 'tannu6.webp', 'icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // network first (so edits show up), cached copy when offline
  e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put(r, cp)); return res; }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
