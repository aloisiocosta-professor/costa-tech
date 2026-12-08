const base = self.registration.scope;
const prefix = 'costa-tech:' + base + ':';
const versao = prefix + '0.2.0';
const locais = new Set(['./','./estilo.css','./site.js','./orcamento.js','./metricas.js','./marca.svg',
  './app.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png'].map((p) => new URL(p, base).href));
self.addEventListener('install', (event) => event.waitUntil(caches.open(versao).then((cache) =>
  cache.addAll([...locais].map((url) => new Request(url, {cache:'reload'}))))));
self.addEventListener('activate', (event) => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== versao) await caches.delete(key);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (!url.href.startsWith(base)) return;
  if (event.request.mode === 'navigate') {
    if (![base, new URL('./index.html', base).href].includes(url.origin + url.pathname)) return;
    event.respondWith(fetch(event.request).catch(async () => {
      const cache = await caches.open(versao);
      return (await cache.match(base)) || Response.error();
    }));
    return;
  }
  if (locais.has(url.href)) {
    event.respondWith(fetch(event.request).catch(async () => {
      const cache = await caches.open(versao);
      return (await cache.match(url.href)) || Response.error();
    }));
  }
});
