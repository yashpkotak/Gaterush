// Offline support: keep the game files on the phone, refresh them when online.
const C='gate-rush-v1',FILES=['./','index.html','three.min.js','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request);
    const net=fetch(e.request).then(r=>{if(r&&r.status===200&&(r.type==='basic'||r.type==='cors'))c.put(e.request,r.clone());return r}).catch(()=>hit);
    return hit||net}))});
