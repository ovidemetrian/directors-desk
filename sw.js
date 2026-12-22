const C='desk-v101-r1',F=['./','index.html','manifest.json','icon.svg','icon-192.png','icon-512.png','badge.css','badge.js','scenario.js','playbooks.js','radio.html','radio.js','radiolink.js','radiodesk.js','showflow.js','desk.js','rooms.js','video.js','dept.js','preshow.js','theatre.js','grammar.js','sounds.js','showbox-client.js','showcase.js','splash-font.css','clapper.webp?v2'];
/* The desk page is black with the glowing horizon from its very first frame, so nothing of the desk
   flashes before the splash. showcase.js lifts it; a 6 s safety lifts it anyway. */
const VEIL="<script>if(!location.hash){document.documentElement.classList.add('sc-wait');setTimeout(function(){document.documentElement.classList.remove('sc-wait')},6000)}</script><style>html.sc-wait,html.sc-wait body{background:#000}html.sc-wait body>*:not(.sc){visibility:hidden}html.sc-wait::before{content:'';position:fixed;inset:0;z-index:99;background:linear-gradient(180deg,#000 0%,#02040c 58%,#000 100%)}html.sc-wait::after{content:'';position:fixed;left:0;right:0;top:50%;height:2px;z-index:100;background:#8fe9ff;box-shadow:0 0 16px 3px rgba(0,190,255,.6),0 0 60px 12px rgba(0,120,255,.22)}</style>";
const veiled=r=>r&&r.ok?r.text().then(t=>new Response(t.replace('<meta charset="utf-8">','<meta charset="utf-8">'+VEIL),{status:200,headers:{'Content-Type':'text/html; charset=utf-8'}})):r;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x => x.startsWith('desk-v') && x !== C).map(x=>caches.delete(x)))));self.clients.claim();});
/* Network first for the desk's own files, past the browser's own saved copy, so a fresh push shows on the very next open.
   The cache is only the offline fallback. Other sites (fonts) still come from cache when offline. */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const u=new URL(e.request.url),same=u.origin===location.origin;
  if(same&&u.pathname.includes('/box/'))return; // show box live API and event stream: never cache
  if(same&&e.request.mode==='navigate'&&/\/(index\.html)?$/.test(u.pathname)){ // the desk page itself, not Crew Radio
    e.respondWith(fetch(u.href,{cache:'no-store'}).then(veiled).catch(()=>caches.match('index.html').then(veiled)));return;}
  if(!same){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));return;}
  const fresh=['document','script','style','manifest',''].includes(e.request.destination)?fetch(u.href,{cache:'no-store'}):fetch(e.request); // never reuse the phone's saved copy of the desk's own pages and code
  e.respondWith(fresh.then(n=>{if(n&&n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));}return n;})
    .catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));});
