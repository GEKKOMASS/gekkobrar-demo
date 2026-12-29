/* La lista y la versión se completan al construir. */
const VERSION = '22916cc70a56', ARCHIVOS = ["./","manifest.webmanifest","icono.svg","icono-192.png","assets/browser-DXUb4FQQ.js","assets/index-712oR7KW.js","assets/index-CLAwACqt.css","assets/libreria-DCAgs4J2.js","assets/papaparse.min-Dz2p7Vs6.js","assets/pdf-Dtn7RWci.js","assets/pdf.worker.min-B5Yc7dP4.mjs","assets/pdf.worker.min-KjUCs6t_.js","assets/red-hat-display-extra-wght-normal-B7rkpro4.woff2","assets/red-hat-display-latin-ext-wght-normal-CYxiAvHf.woff2","assets/red-hat-display-latin-wght-normal-7omAvEil.woff2","assets/red-hat-text-extra-wght-normal-Dax0cWOO.woff2","assets/red-hat-text-latin-ext-wght-normal-DsQpbzUn.woff2","assets/red-hat-text-latin-wght-normal-BZZwJ5Oq.woff2","assets/rolldown-runtime-Dl_DZoUm.js"], CAJA = `gekkofolio-${VERSION}`;
self.addEventListener('install', (e) => e.waitUntil(caches.open(CAJA).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('gekkofolio-') && k !== CAJA).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CAJA).then((c) => c.put('./', copia))); } return r; }).catch(() => caches.open(CAJA).then((c) => c.match('./'))));
    return;
  }
  e.respondWith(caches.open(CAJA).then((c) => c.match(e.request, { ignoreVary: true })).then((r) => r ?? fetch(e.request)));
});
