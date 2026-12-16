/* ไข่หวานบ้านซูชิ · เก็บไฟล์ไว้ในเครื่อง v1 · รูป/ฟอนต์ = ใช้ของในเครื่องก่อนแล้วอัปเดตเบื้องหลัง · หน้าแอป = เอาตัวใหม่จากเน็ตก่อน ถ้าไม่มีเน็ตใช้ของในเครื่อง */
const C='kw-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const asset=(u.origin===location.origin&&/\.(jpe?g|png|webp|svg|gif)$/i.test(u.pathname))||/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(u.host);
  if(asset){e.respondWith(caches.open(C).then(c=>c.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>hit);return hit||net})));return}
  if(u.origin===location.origin&&(r.mode==='navigate'||/\.html?$/.test(u.pathname))){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r)))}
});