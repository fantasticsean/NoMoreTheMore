const CACHE_NAME='nmtm-cache-flat-v1';
const ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./title.jpg','./shinhan.png','./kakao.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))})