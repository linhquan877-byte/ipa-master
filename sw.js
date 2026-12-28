const CACHE='ipa-master-v0270-online';
const scope=self.registration.scope;
const root=new URL('./',scope).href;
const index=new URL('index.html',scope).href;
const extras=['dictation-bank.js','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);const page=await fetch(index+'?build=0270',{cache:'no-store'});if(!page.ok)throw Error('Cannot cache index');const text=await page.clone().text();if(!text.includes('Online Edition V0.2.7'))throw Error('Wrong version');await c.put(index,page.clone());await c.put(root,page);await Promise.allSettled(extras.map(async url=>{const r=await fetch(url,{cache:'reload'});if(r.ok)await c.put(url,r);}));await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();for(const k of await caches.keys()){if(k.startsWith('ipa-master-')&&k!==CACHE)await caches.delete(k);}})()));
self.addEventListener('message',e=>{if(e.data?.type==='IPA_OFFLINE_STATUS'&&e.ports[0])e.waitUntil((async()=>{const c=await caches.open(CACHE);e.ports[0].postMessage({version:'0270',ready:!!(await c.match(index))&&!!(await c.match(root))});})());});
self.addEventListener('fetch',e=>{const r=e.request;const url=new URL(r.url);if(r.method!=='GET'||url.origin!==self.location.origin)return;if(url.pathname.endsWith('/firebase-applet-config.json')||url.pathname.endsWith('/cloud-sync.js')){e.respondWith(fetch(r,{cache:'no-cache'}).catch(()=>caches.match(r)).then(res=>res||Response.error()));return;}if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);const abort=new AbortController();const timer=setTimeout(()=>abort.abort(),1500);try{const fresh=await fetch(r,{signal:abort.signal,cache:'no-cache'});if(fresh.ok)return fresh;}catch{}finally{clearTimeout(timer);}return (await c.match(index))||Response.error();})());}else{e.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(r))||fetch(r).catch(()=>Response.error());})());}});
