const LISTA = ["./", "app.webmanifest", "icono-180.png", "icono-192.png", "icono-48.png", "icono-512.png", "index.html", "juego.bin", "letras.css"];
// Guarda el juego en el móvil para poder abrirlo sin conexión. Con conexión, siempre usa la última versión.
const C = 'traicion-0e8fdd65';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(LISTA)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('traicion-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => e.request.method === 'GET' && new URL(e.request.url).origin === location.origin && e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))));
