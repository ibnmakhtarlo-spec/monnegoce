// Service worker de l'application Transfert & Crédit
const CACHE='transfert-v5';
const ASSETS=['./','./index.html','./manifest.json','./icon-transfert-192.png','./icon-transfert-512.png','./apple-touch-icon.png',
  'https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js','https://www.gstatic.com/firebasejs/9.23.0/firebase-database-compat.js','https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(ASSETS.map(a=>c.add(a).catch(()=>{})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('transfert-')&&x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=e.request.url;if(u.includes('firebaseio.com')||u.includes('googleapis.com'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r&&r.ok&&(u.startsWith(self.registration.scope)||u.includes('gstatic.com/firebasejs'))){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
