var C='worker-v1';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.add('worker.html')}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET'||e.request.url.indexOf('worker.html')<0)return;
  e.respondWith(fetch(e.request).then(function(r){if(r.ok){var x=r.clone();caches.open(C).then(function(c){c.put('worker.html',x)})}return r}).catch(function(){return caches.match('worker.html')}))});
