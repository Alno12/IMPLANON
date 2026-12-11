// Rede primeiro (sempre pega a versão mais nova quando há internet); cache como reserva offline.
// Com rede lenta, depois de 4 s usa a cópia salva (se houver) em vez de ficar esperando.
const CACHE = "implante-v1.11.0";
const ESPERA = 4000;
const ARQUIVOS = ["./", "index.html", "termo.pdf", "pdf-lib.min.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const mesmaOrigem = new URL(req.url).origin === location.origin;
  const doCache = () => caches.match(req, { ignoreSearch: true });
  const rede = fetch(req).then(r => {
    if (r.ok && mesmaOrigem) { const c = r.clone(); caches.open(CACHE).then(cc => cc.put(req, c)); }
    return r;
  });
  e.respondWith(new Promise(resolve => {
    let pronto = false;
    const entrega = r => { if (!pronto && r) { pronto = true; resolve(r); } };
    const t = setTimeout(() => doCache().then(entrega), ESPERA);
    rede.then(r => { clearTimeout(t); entrega(r); })
      .catch(() => { clearTimeout(t); doCache().then(c => { if (!pronto) { pronto = true; resolve(c || Response.error()); } }); });
  }));
});
