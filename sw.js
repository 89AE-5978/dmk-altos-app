// Rede primeiro; a copia serve so para abrir o aplicativo sem sinal.
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.open('altos-1').then(async c=>{
  try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}
  catch(x){return await c.match(e.request)||Promise.reject(x)}
 }));
});
