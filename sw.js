const C='dores-1',F=['./','index.html','manifest.json','icone-180.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dores-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const n=fetch(r).then(async a=>{if(a.ok){const c=await caches.open(C);await c.put(r,a.clone())}return a});
e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||n));e.waitUntil(n.catch(()=>{}))});
