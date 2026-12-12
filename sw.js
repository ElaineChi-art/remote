const C='rm-v5',S=['./','index.html','manifest.webmanifest','icon180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(S)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;
 const net=fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r});
 const slow=new Promise(ok=>setTimeout(ok,3000)).then(()=>caches.match(e.request,{ignoreSearch:true})).then(r=>r||net);
 e.respondWith(Promise.race([net.catch(()=>caches.match(e.request,{ignoreSearch:true})),slow]))});
