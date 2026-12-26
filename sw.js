// Keeps the app working offline: newest version when online, saved copy otherwise.
const NAME='reel-15',FILES=['./', 'index.html', 'limelight.woff2', 'outfit.woff2', 'archivo.woff2', 'manifest.json', 'manifest-theater.json', 'manifest-big.json', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-theater-180.png', 'icon-theater-192.png', 'icon-theater-512.png', 'icon-big-180.png', 'icon-big-192.png', 'icon-big-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('reel-')&&x!==NAME).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(NAME).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
