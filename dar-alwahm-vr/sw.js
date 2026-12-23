// keeps the big files on the headset, so the page opens fast and also with weak internet
const B='12231456', C='dw1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{ const c=await caches.open(C); for(const r of await c.keys()){ const v=new URL(r.url).searchParams.get('v'); if(v&&v!==B) await c.delete(r); } await self.clients.claim(); })()));
self.addEventListener('fetch',e=>{ const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==location.origin) return; const page=e.request.mode==='navigate'; e.respondWith((async()=>{ const c=await caches.open(C); if(page){ try{ const r=await fetch(e.request,{cache:'no-cache'}); if(r.ok) c.put(u.pathname,r.clone()); return r; }catch(x){ const h=await c.match(u.pathname); if(h) return h; throw x; } } const h=await c.match(e.request); if(h) return h; const r=await fetch(e.request); if(r.ok&&r.status===200) c.put(e.request,r.clone()); return r; })()); });
