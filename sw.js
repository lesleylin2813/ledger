const C="ledger-sync-v1",SDK="https://www.gstatic.com/firebasejs/13.5.1/firebase-";
const FILES=["./","index.html","icon.png",...["app","auth","firestore"].map(n=>SDK+n+".js")];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url),sdk=r.url.startsWith("https://www.gstatic.com/firebasejs/")||/^https:\/\/cdn\.jsdelivr\.net\/npm\/@?tesseract/.test(r.url);
  if(r.method!=="GET"||(!sdk&&u.origin!==location.origin))return;
  const net=()=>fetch(r).then(res=>{if(res.ok){const x=res.clone();caches.open(C).then(c=>c.put(r,x))}return res});
  e.respondWith(sdk?caches.match(r).then(h=>h||net()):net().catch(()=>caches.match(r,{ignoreSearch:true})));
});
