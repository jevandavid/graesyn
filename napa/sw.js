// Napa weekend app: network-first for its own files, cached copy offline.
// Scoped to /napa/ so the Cosmic Scribe worker at the site root never handles these pages.
// Cross-origin requests (fonts, the Firebase sync stream) are left to the browser.
const V='napa-v11', FILES=['./','index.html','help.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('napa-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{
    if(res&&res.ok){const copy=res.clone();caches.open(V).then(c=>c.put(r,copy));}
    return res;}).catch(()=>caches.match(r).then(h=>h||caches.match('index.html'))));
});
