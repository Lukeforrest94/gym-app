// Opens from the phone's own copy, so no signal is needed. Checks for a newer copy in the background.
const C='overload-42',F=['./','index.html','plan.js','menu.js','engine.js','store.js','scan.js','zxing.js','zxing_reader.wasm','app.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('overload-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:true})||(e.request.mode=='navigate'&&await c.match('index.html'));
  const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
