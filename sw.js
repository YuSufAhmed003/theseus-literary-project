/* Optional PWA service worker: caches the app shell for offline reading. Video is streamed, never cached. */
const CACHE='theseus-v1';
const SHELL=['./','index.html','text.html','vocabulary.html','author.html','context.html','characters.html','events.html','background.html','references.html','video.html','editor.html','css/style.css','js/main.js','js/text.js','js/vocabulary.js','js/editor.js','data/vocabulary.json','data/text.json','assets/images/hero.svg','assets/images/meander.svg','assets/icons/favicon.svg','manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||r.headers.has('range')||/\.mp4$/.test(r.url)||new URL(r.url).origin!==location.origin) return;
  e.respondWith(fetch(r).then(res=>{const cp=res.clone(); caches.open(CACHE).then(c=>c.put(r,cp)); return res;}).catch(()=>caches.match(r)));
});
