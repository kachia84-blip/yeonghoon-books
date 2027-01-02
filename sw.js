const V='yh-1798882334',S='yh-static';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['./','manifest.webmanifest','icon.svg'])))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('yh-')&&k!==V&&k!==S).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
if(/\/(covers|fonts)\/.*\?v=/.test(r.url)&&r.url.startsWith(self.registration.scope)){e.respondWith(caches.open(S).then(async c=>{const h=await c.match(r);if(h)return h;const res=await fetch(r);if(res.ok){const k=res.clone();e.waitUntil(c.delete(r,{ignoreSearch:true}).then(()=>c.put(r,k)).catch(()=>{}))}return res}));return}
e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c)).catch(()=>{});return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./'))))});
