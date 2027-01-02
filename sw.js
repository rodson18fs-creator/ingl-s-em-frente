/* Inglês em Frente - PWA 0.6.7
 * Arquivos de código: rede primeiro, cache como alternativa offline.
 * Progresso localStorage não é alterado pelo service worker.
 */
const CACHE_VERSION = 'ief-core-0.8.1';
const SHELL = [
  './', './index.html', './styles.css', './curriculum.js',
  './a11-04.js', './modules.js', './a11-05.js', './pedagogy.js',
  './olhar-visual.js', './engine.js', './pwa.js',
  './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './pratica-extra.js', './recuperacao.js', './concursos.js',
  './concursos-aula02.js', './concursos-aula03.js', './concursos-navegacao.js', './concursos-aula04.js', 
  './concursos-modulo1-extra.js', './concursos-modulo2.js', './tecnologia.js'
];
const SHELL_URLS = new Set(SHELL.map(path => new URL(path, self.registration.scope).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(cache => cache.addAll(SHELL)));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('ief-core-') && k !== CACHE_VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  const isNavigation = request.mode === 'navigate';
  if (!isNavigation && !SHELL_URLS.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    try {
      // Network-first prevents a previous JS file remaining stuck in cache.
      const response = await fetch(request, {cache:'no-store'});
      if (response.ok) {
        await cache.put(isNavigation ? './index.html' : request, response.clone());
      }
      return response;
    } catch (err) {
      const cached = await cache.match(isNavigation ? './index.html' : request);
      if (cached) return cached;
      return Response.error();
    }
  })());
});
