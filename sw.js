const CACHE='base-toolbox-20261214-language-v2';
const PAGES=['./','index.html','field-guides.html','fittings.html','apprenticeship.html','about-project.html'];
const url=p=>new URL(p,self.registration.scope).href;
async function save(){const cache=await caches.open(CACHE);await cache.addAll(PAGES.map(p=>new Request(url(p),{cache:'reload'})));await cache.put(url('offline-ready'),new Response(CACHE));}
self.addEventListener('install',event=>event.waitUntil((async()=>{await save();await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys()){if(k!==CACHE&&(k.startsWith('base-toolbox-')||k.startsWith('bas-field-')))await caches.delete(k)}await self.clients.claim()})()));
self.addEventListener('message',event=>{if(event.data?.action==='save'){event.waitUntil(save().then(()=>event.ports[0]?.postMessage(CACHE),()=>event.ports[0]?.postMessage('error')))}});
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!PAGES.some(p=>new URL(url(p)).pathname===u.pathname))return;event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const res=await fetch(r);if(res.ok){await cache.put(u.origin+u.pathname,res.clone());return res}const cached=await cache.match(u.origin+u.pathname);return cached||res}catch{const cached=await cache.match(u.origin+u.pathname);return cached||new Response('Offline page not saved. Connect to the internet and save again.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}})())});
