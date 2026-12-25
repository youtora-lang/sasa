// 問題や画面を変えたら番号を1つ上げる。上げないと端末に反映されない
const CACHE='sasa-v11';
const ASSETS=['./','./index.html','./app.js','./panda.js','./figs.js','./notes.js','./jigaku.js','./questions.js','./manifest.json','./icon-192.png','./icon-512.png',...Array.from({length:15},(_,i)=>`./pal/${i+1}.webp`),'./pal/up.webp','./pal/miss.webp','./pal/joy.webp','./pal/cub.webp','./pal/face.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
// キャッシュは同じ github.io の別アプリと共用の置き場なので、sasa- だけを消す
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sasa-')&&x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c)).catch(()=>{});return r}).catch(()=>caches.match(e.request)))});
