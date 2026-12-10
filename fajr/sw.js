/* قبل الفجر — service worker: the page itself always comes from the network first (so updates arrive at once),
   pictures, icons and libraries are served from the cache. */
const C='fajr-v54';
const CORE=['./','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png',
  './img/hero.webp','./img/hero0.webp','./img/hero1.webp','./img/hero2.webp','./img/hero3.webp','./img/hero4.webp','./img/hero5.webp','./img/hero6.webp','./img/hero7.webp',
  './img/jinn.webp','./img/bigjinn.webp','./img/king.webp','./img/campfire.webp','./img/drum.webp','./img/camel.webp','./img/camel_body.webp','./img/camel_head.webp','./img/camel_tail.webp',
  './img/log.webp','./img/rock.webp','./img/cactus.webp','./img/bush.webp','./img/crate.webp','./img/ground.webp','./img/tent.webp','./img/lamp.webp','./img/bat.webp','./img/lm_cairn.webp','./img/lm_bones.webp','./img/lm_ruins.webp','./img/lm_well.webp','./img/lm_palms.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('fajr-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.protocol!=='https:'&&u.protocol!=='http:')return;
  if(r.mode==='navigate'||(u.origin===location.origin&&u.pathname.endsWith('/fajr/'))){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('./',cp));return res}).catch(()=>caches.match('./')));return}
  const cacheable=u.origin===location.origin||/(?:fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(u.hostname);
  if(!cacheable)return;
  e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>hit);return hit||net}));
});
