const C='planotreino-v3';
const V='https://www.gstatic.com/firebasejs/13.5.1/';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',V+'firebase-app.js',V+'firebase-auth.js',V+'firebase-firestore.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=e.request.url;
  if(e.request.method!=='GET')return;
  const sdk=u.startsWith(V),own=u.startsWith(self.registration.scope);
  if(!sdk&&!own)return;
  const net=()=>fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r});
  e.respondWith(sdk?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
