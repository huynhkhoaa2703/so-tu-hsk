const CACHE='sotuhsk-3084d371';
const FILES=["./", "index.html", "hanzi-writer.min.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "hz/s0.json", "hz/s1.json", "hz/s2.json", "hz/s3.json", "hz/s4.json", "hz/s5.json", "hz/s6.json", "hz/s7.json", "hz/s8.json", "hz/s9.json", "hz/s10.json", "hz/s11.json", "hz/s12.json", "hz/s13.json", "hz/s14.json", "hz/s15.json", "hz/s16.json", "hz/s17.json", "hz/s18.json", "hz/s19.json", "hz/s20.json", "hz/s21.json", "hz/s22.json", "hz/s23.json", "hz/s24.json", "hz/s25.json", "hz/s26.json", "hz/s27.json", "hz/s28.json", "hz/s29.json", "hz/s30.json", "hz/s31.json", "hz/s32.json", "hz/s33.json", "hz/s34.json", "hz/s35.json", "hz/s36.json", "hz/s37.json", "hz/s38.json", "hz/s39.json", "hz/s40.json", "hz/s41.json", "hz/s42.json", "hz/s43.json", "hz/s44.json", "hz/s45.json", "hz/s46.json", "hz/s47.json"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>{
    const net=fetch(req).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return res}).catch(()=>hit||(req.mode==='navigate'?caches.match('index.html'):undefined));
    return hit||net}))});
