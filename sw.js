const C='crate-v1';
const FILES=['./','index.html','https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();
 e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Use the internet when there is one, otherwise the saved copy
self.addEventListener('fetch',e=>{const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith('http'))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res})
  .catch(()=>caches.match(r,{ignoreSearch:true})))});
