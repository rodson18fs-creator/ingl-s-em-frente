/* Inglês em Frente • Service Worker da estrutura PWA.
   Atualize a versao abaixo ao publicar arquivos alterados. */
const CACHE_VERSION = 'ief-core-0.5.0';
const SHELL = ['./', './index.html', './styles.css', './curriculum.js', './engine.js', './pwa.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(cache => cache.addAll(SHELL)));
  // Não ativar à força: a interface convida o estudante a atualizar no momento apropriado.
});
self.addEventListener('activate', event => {
  event.waitUntil(Promise.all([
    caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('ief-core-') && k !== CACHE_VERSION).map(k => caches.delete(k)))),
    self.clients.claim()
  ]));
});
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).then(response => {
      if (response.ok) {
        const clone = response.clone();
        event.waitUntil(caches.open(CACHE_VERSION).then(c => c.put('./index.html', clone)));
      }
      return response;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  const allowed = new Set(SHELL.map(path => new URL(path, self.registration.scope).href));
  if (!allowed.has(url.href)) return;
  event.respondWith(caches.match(req).then(cached => cached || fetch(req).then(response => {
    if (response.ok) {
      const clone = response.clone();
      event.waitUntil(caches.open(CACHE_VERSION).then(c => c.put(req, clone)));
    }
    return response;
  })));
});
