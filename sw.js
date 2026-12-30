// Offline-Teil der Web-App: Startseite, Symbole und Spiel kommen aus dem Speicher des Browsers. Nur „stand“ und die gepackten Fassungen gehen immer ins Netz
const H = 'hinterhang-huelle-5c5a8f7c64f0', D = ["./","manifest.webmanifest","symbol-180.png","symbol-192.png","symbol-512.png","bild.webp"], ORT = new URL('./', self.location).href, PF = new URL(ORT).pathname;
self.addEventListener('install', e => e.waitUntil(caches.open(H).then(c => c.addAll(D.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(L => Promise.all(L.filter(k => k.startsWith('hinterhang-huelle-') && k !== H).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const klang = async r => { const c = await caches.open('hinterhang-klang'), a = await c.match(r.url); if (a) return a; const n = await fetch(r.url); if (n.ok) { for (const k of await c.keys()) await c.delete(k); await c.put(r.url, n.clone()); } return n; };
self.addEventListener('fetch', e => { const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || !u.href.startsWith(ORT)) return; const n = u.pathname.slice(PF.length);
  if (n === 'spiel.html') e.respondWith(caches.open('hinterhang-spiel').then(c => c.match(ORT + n)).then(a => a || Response.redirect(ORT)));
  else if (/^klang-\w+\.mp3$/.test(n)) e.respondWith(klang(r));
  else if (D.includes(n || './')) e.respondWith(caches.open(H).then(c => c.match(ORT + n)).then(a => a || fetch(r))); });
