/* يقين — network-first so every update shows right away; cache only as offline fallback */
const C='yaqeen-v15';
const CORE=['./','index.html','quran.json','adhan.min.js','native.js','app.js','data.js','voices.js','pages.js','manifest.webmanifest','icons/icon-192.png','audio/reminder.mp3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const same=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com/.test(u.host);
  if(!same&&!font)return;
  if(font||/\/audio\//.test(u.pathname)){ // big or never-changing files: cache first
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(r,cp));return n})));return}
  e.respondWith(fetch(r,{cache:'no-cache'}).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(r,cp))}return n}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));
});
