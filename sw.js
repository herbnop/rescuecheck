const C='rc-1',F=["./", "index.html", "jspdf.umd.min.js", "manifest.webmanifest", "icon-192.png", "f/b400.woff2", "f/b500.woff2", "f/b600.woff2", "f/b700.woff2", "f/s600.woff2", "f/s700.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rc-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Netz zuerst, ohne Netz aus dem Speicher
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
