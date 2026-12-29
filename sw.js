/* Офлайн-доступ: спершу мережа (щоб бачити нові уроки), без мережі — збережена копія. */
const CACHE = 'learn-italian-v1';
const CORE = ['./', 'assets/course.css', 'assets/say.js', 'assets/quiz.js', 'assets/recall.js',
  'assets/earpick.js', 'assets/progress.js', 'lessons/0001-non-ho-capito.html',
  'reference/0001-sos.html', 'reference/0002-connettori.html'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request).then(m => m || Response.error())));
});
