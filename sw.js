const C='calcul-mental-v83';
const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png','politique-confidentialite.html','fonts/atkinson-hyperlegible-latin-700-normal.woff2','fonts/bangers-latin-400-normal.woff2','fonts/baloo-2-latin-600-normal.woff2','fonts/baloo-2-latin-800-normal.woff2','fonts/nunito-latin-400-normal.woff2','fonts/nunito-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();if(r.ok||r.type==='opaque')caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
