/* Kerstboom service worker: alles bewaren zodat de app ook zonder bereik werkt */
const VERSIE = "kerstboom-v34";
const FILES = [
  "./",
  "index.html",
  "style.css",
  "app.js",
  "content.js",
  "manifest.webmanifest",
  "icon-180.png",
  "icon-192.png",
  "icon-512.png",
  "titan-one.woff2",
  "fredoka-400.woff2",
  "fredoka-500.woff2",
  "fredoka-600.woff2",
  "fredoka-700.woff2",
];

// Alle foto's uit content.js ook meteen bewaren
try {
  self.window = self;
  importScripts("content.js");
  const C = self.CONTENT || {};
  const fotos = new Set();
  const voeg = (f) => { if (f && !/^commons:|^https?:/.test(f)) fotos.add(f); };
  const stops = C.stops || [];
  const laatste = stops[stops.length - 1] || {};
  const extra = [C.startCadeau, C.eindCadeau, (laatste.toetje || {}).markt].filter(Boolean);
  [...stops, ...extra].forEach((s) => {
    voeg(s.foto);
    (s.fotos || []).forEach(voeg);
    if (s.cadeau) { voeg(s.cadeau.foto); (s.cadeau.fotos || []).forEach(voeg); }
    [...(s.eten || []), ...(s.drinken || [])].forEach((p) => voeg(p.foto));
  });
  FILES.push(...fotos);
} catch (e) {}

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(VERSIE).then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => {}))))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSIE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    const code = req.mode === "navigate" || /\.(html|js|css|webmanifest)$/.test(url.pathname) || url.pathname.endsWith("/");
    if (code) {
      // Code en teksten: eerst netwerk (zodat aanpassingen doorkomen), maar niet langer dan 2,5 s wachten
      e.respondWith(new Promise((resolve) => {
        let klaar = false;
        const uitCache = () => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match("index.html"));
        const timer = setTimeout(() => { uitCache().then((r) => { if (r && !klaar) { klaar = true; resolve(r); } }); }, 2500);
        fetch(req).then((res) => {
          const kopie = res.clone();
          caches.open(VERSIE).then((c) => c.put(req, kopie));
          if (!klaar) { klaar = true; clearTimeout(timer); resolve(res); }
        }).catch(() => { clearTimeout(timer); if (!klaar) { klaar = true; uitCache().then(resolve); } });
      }));
      return;
    }
    // Foto's en lettertypes: meteen uit de cache, op de achtergrond verversen
    e.respondWith(caches.open(VERSIE).then((c) => c.match(req, { ignoreSearch: true }).then((hit) => {
      const vers = fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
      if (hit) { e.waitUntil(vers.catch(() => {})); return hit; }
      return vers;
    })));
    return;
  }
  // Lettertypes en andere externe bestanden: cache eerst
  e.respondWith(
    caches.match(req).then((hit) =>
      hit ||
      fetch(req).then((res) => {
        if (res.ok || res.type === "opaque") {
          const kopie = res.clone();
          caches.open(VERSIE).then((c) => c.put(req, kopie));
        }
        return res;
      })
    )
  );
});
