/* pedahp — service worker (installation mobile, hors connexion) */
const CACHE = 'pedahp-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', function(event){
  event.waitUntil(
    caches.open(CACHE)
      .then(function(cache){ return cache.addAll(SHELL); })
      .catch(function(){})
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(event){
  event.waitUntil(
    caches.keys()
      .then(function(keys){ return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); })); })
      .then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(event){
  const request = event.request;
  if(request.method !== 'GET') return;
  let url;
  try{ url = new URL(request.url); }catch(e){ return; }
  if(url.origin !== location.origin) return;
  if(url.pathname.endsWith('/data.json')){ event.respondWith(networkFirst(request)); return; }
  if(request.mode === 'navigate'){ event.respondWith(networkFirst(request)); return; }
  event.respondWith(cacheFirst(request));
});

async function networkFirst(request){
  const cache = await caches.open(CACHE);
  try{
    const response = await fetch(request);
    if(response && response.ok) cache.put(request, response.clone());
    return response;
  }catch(error){
    const hit = await cache.match(request, {ignoreSearch:true});
    if(hit) return hit;
    if(request.mode === 'navigate'){
      const shell = await cache.match('./index.html');
      if(shell) return shell;
    }
    throw error;
  }
}

async function cacheFirst(request){
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request, {ignoreSearch:true});
  if(hit){
    fetch(request).then(function(response){ if(response && response.ok) cache.put(request, response.clone()); }).catch(function(){});
    return hit;
  }
  const response = await fetch(request);
  if(response && response.ok) cache.put(request, response.clone());
  return response;
}
