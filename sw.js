/* Офлайн-доступ: спершу мережа (щоб бачити нові уроки), без мережі — збережена копія. */
const CACHE = 'learn-italian-v3';
const CORE = ['./', 'assets/course.css', 'assets/say.js', 'assets/quiz.js', 'assets/recall.js',
  'assets/earpick.js', 'assets/progress.js', 'lessons/0001-non-ho-capito.html', 'lessons/0002-alla-cassa.html', 'lessons/0003-dove-trovo.html',
  'reference/0001-sos.html', 'reference/0002-connettori.html', 'reference/0003-cassa.html', 'reference/0004-spesa.html'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)));
});
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('learn-italian-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request).then(m => m || Response.error())));
});
