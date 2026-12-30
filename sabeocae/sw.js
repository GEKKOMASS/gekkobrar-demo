const VERSION='b568ea2b6a0a',ARCHIVOS=["./","manifest.webmanifest","icono.svg","icono-192.png","assets/bungee-latin-400-normal-CAXmQsSS.woff2","assets/index-BWdeHCXx.js","assets/index-CdQOqDLW.css","assets/lexend-extra-wght-normal-BzhSOyVz.woff2","assets/lexend-latin-wght-normal-B5S7Tdjm.woff2","assets/libreria-kGHBi_J_.js"],CAJA=`sabeocae-${VERSION}`;
self.addEventListener('install',(e)=>e.waitUntil(caches.open(CAJA).then((c)=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',(e)=>e.waitUntil(caches.keys().then((ks)=>Promise.all(ks.filter((k)=>k.startsWith('sabeocae-')&&k!==CAJA).map((k)=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',(e)=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/api/'))return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.open(CAJA).then((c)=>c.match('./'))));return;}
 e.respondWith(caches.open(CAJA).then((c)=>c.match(e.request,{ignoreVary:true})).then((r)=>r??fetch(e.request)));});
