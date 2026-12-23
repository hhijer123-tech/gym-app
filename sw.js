const CACHE='gym-bf1508e6';
const CORE=['./','index.html','app.css','app.js','coach.js','joints.js','well.js','score.js','nutri.js','recipes.js','data.js','exdb.js','body.js','body-mesh.js','zxing.js','food.js','archivo.woff2','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    // always check the server for a newer copy (skipping the browser's own saved files), cache as fallback offline
    e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{if(!res.ok)return res;const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
  }
});
