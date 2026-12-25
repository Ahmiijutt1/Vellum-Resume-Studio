/* Vellum service worker: offline-first for Vellum's own files only. Cross-origin requests (AI) and other apps' files/caches are never touched. */
const PREFIX='vellum-app-',V=PREFIX+'12.1.0',FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const OWN=new Set(FILES.map(f=>new URL(f,self.registration.scope).href));
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PREFIX)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);u.search='';u.hash='';if(r.method!=='GET'||!OWN.has(u.href))return;
 e.respondWith(caches.open(V).then(c=>c.match(u.href).then(hit=>{const net=fetch(r).then(res=>{if(res&&res.ok)c.put(u.href,res.clone());return res}).catch(()=>hit||(r.mode==='navigate'?c.match(new URL('index.html',self.registration.scope).href):Response.error()));return hit||net})))});

