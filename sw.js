const root=self.registration.scope
const prefix='amal:'+root+':'
const cacheName=prefix+'2'
const assets=['./','index.html','manifest.webmanifest','sky.webp','NotoSansBengali-Regular.ttf','NotoSansBengali-Bold.ttf','icon-180.png','icon-192.png','icon-512.png'].map(x=>new URL(x,root).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.search=''
 if(e.request.method!=='GET'||!assets.includes(u.href))return
 e.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  const hit=await cache.match(u.href)
  return hit||fetch(e.request)
 })())
})
