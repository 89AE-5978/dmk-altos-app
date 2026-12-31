// Abre na hora pela copia guardada e atualiza por tras (a versao nova vale na proxima abertura).
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
 const copia=caches.open('altos-2').then(async c=>[c,await c.match(e.request,{ignoreSearch:true})]);
 const rede=copia.then(async([c])=>{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)await c.put(e.request,r.clone());return r});
 e.respondWith(copia.then(([,g])=>g||rede));
 e.waitUntil(rede.catch(()=>{}));
});