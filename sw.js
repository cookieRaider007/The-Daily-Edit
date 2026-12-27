const prefix='daily-edit-'+self.registration.scope+'-';
const current=prefix+'90494f334395e836';
const files=["./edit-guide.html", "./edit-update-test.html", "./edit-001.html", "./edit-002.html", "./edit-003.html", "./edit-004.html", "./edit-friday.html", "./icon-192.png", "./icon-512.png", "./index.html", "./manifest.webmanifest", "./edit-005.html", "./edit-006.html"];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(current);
    await cache.addAll(files.map(file=>new Request(new URL(file,self.registration.scope),{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==current)await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return;
  event.respondWith((async()=>{
    const cache=await caches.open(current);
    url.hash='';
    if(url.pathname===new URL(self.registration.scope).pathname)url.pathname+='index.html';
    const saved=await cache.match(url.href,{ignoreSearch:true});
    if(saved)return saved;
    if(event.request.mode==='navigate')return cache.match(new URL('index.html',self.registration.scope).href);
    return fetch(event.request);
  })());
});
