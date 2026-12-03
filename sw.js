const CACHE='spark2026-winter-shell-v10.0';
const ROOT=new URL('./',self.location.href), INDEX=new URL('index.html',ROOT).href;
const ASSETS=['index.html','manifest-v2.json','icon-192-v2.png','icon-512-v2.png','apple-touch-icon-v2.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();for(const k of await caches.keys())if(k.startsWith('spark2026-winter-shell-')&&k!==CACHE)await caches.delete(k);})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==ROOT.origin)return;
if(e.request.mode==='navigate'&&[ROOT.pathname,new URL(INDEX).pathname].includes(u.pathname)){e.respondWith((async()=>{const c=await caches.open(CACHE),ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),2000);try{const r=await fetch(e.request,{cache:'no-store',signal:ctl.signal});if(!r.ok)throw Error('HTTP');await c.put(INDEX,r.clone());return r;}catch(err){return await c.match(INDEX)||Response.error();}finally{clearTimeout(timer);}})());return;}
if(ASSETS.includes(u.href)&&u.href!==INDEX)e.respondWith((async()=>await caches.match(e.request)||fetch(e.request))());});
