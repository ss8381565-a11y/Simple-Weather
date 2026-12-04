const V="weather-v1",FILES=["./","index.html","manifest.json","icon-192.png","icon-512.png","privacy.html"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
  if(u.origin!==location.origin)return; // weather API calls go straight to network
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
