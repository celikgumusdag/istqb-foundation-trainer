// Keeps the app usable without a connection. With one, the newest files always win.
const CACHE = 'foundation-exam-trainer';
// tests/files.test.js checks that this list matches the folder.
const FILES = [
  './',
  'css/app.css',
  'fonts/red-hat-LICENSE.txt',
  'fonts/red-hat-display.woff2',
  'fonts/red-hat-text.woff2',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable.png',
  'icons/icon.svg',
  'index.html',
  'js/art.js',
  'js/data/exam-plus.js',
  'js/data/examples.js',
  'js/data/glossary.js',
  'js/data/lessons.js',
  'js/data/practice-1.js',
  'js/data/practice-2.js',
  'js/data/practice-3.js',
  'js/data/practice-4.js',
  'js/data/practice-5.js',
  'js/data/practice-6.js',
  'js/data/practice-7.js',
  'js/data/q.js',
  'js/data/questions-1.js',
  'js/data/questions-2.js',
  'js/data/questions-3.js',
  'js/data/questions-4.js',
  'js/data/questions-5.js',
  'js/data/questions-6.js',
  'js/data/questions-7.js',
  'js/data/questions.js',
  'js/data/syllabus.js',
  'js/data/table.js',
  'js/data/why-1.js',
  'js/data/why-2.js',
  'js/engine.js',
  'js/figures.js',
  'js/generators.js',
  'js/main.js',
  'js/store.js',
  'js/ui.js',
  'js/views/cards.js',
  'js/views/exam.js',
  'js/views/home.js',
  'js/views/learn.js',
  'js/views/practice.js',
  'manifest.webmanifest',
];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const fresh = await fetch(e.request, { cache: 'no-cache' });
      if (fresh.ok) cache.put(e.request, fresh.clone());
      return fresh;
    } catch {
      return (await cache.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? cache.match('./') : Response.error());
    }
  })());
});
