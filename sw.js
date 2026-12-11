// Con internet carga la versión nueva; sin internet usa la guardada.
var CACHE='triadas-v1';
var ARCHIVOS=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ARCHIVOS);}));self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){
if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(function(r){if(r.ok){var copia=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,copia);});}return r;}).catch(function(){return caches.match(e.request);}));
});
