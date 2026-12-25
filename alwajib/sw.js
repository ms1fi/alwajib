// الواجب — نقرة رقمية. التطبيق يُحدَّث وحده: الصفحة تُجلب من الإنترنت أولاً، وبدون إنترنت تُفتح المحفوظة.
const V='wajib-v11',SHELL=['./','index.html','app.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png','favicon.png','naqra-mark.png','qr.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='wajib-id').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||u.search||u.pathname.includes('/api/')||u.pathname.endsWith('version.json')||u.pathname.endsWith('.apk'))return;
 if(u.pathname.endsWith('config.json')){e.respondWith(fetch(r).catch(()=>caches.match(r)));return}
 if(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/')){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('app.html'))));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res})))});
