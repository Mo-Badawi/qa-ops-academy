/* Offline copy of the course. The pages, styles and scripts of the shell are saved on the first visit, lessons as they are opened,
   and everything at once from the passport. Network first, so an update shows up at once; the saved copy is the fallback. */
const CACHE = "qa-ops-v2";
const SHELL = ["./", "manifest.webmanifest", "icon.svg", "css/app.css", "css/packs.css", ...["core", "replica", "build", "catalog", "index.data", "widgets", "labs-live", "labs-code", "labs-bughunt", "labs-coding", "lesson", "views", "app", "bank.data"].map((x) => `js/${x}.js`)];
const fresh = (url) => fetch(url, { cache: "no-cache" }); // always ask the server, so a page never mixes files from two releases
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => Promise.all(SHELL.map((u) => fresh(u).then((r) => r.ok && c.put(u, r)).catch(() => {}))))); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("qa-ops-") && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url), own = u.origin === location.origin; if (e.request.method !== "GET" || (!own && !/^fonts\.g/.test(u.host))) return;
  e.respondWith((own ? fresh(e.request.url) : fetch(e.request)).then((r) => { if (r.ok || r.type === "opaque") { const c = r.clone(); e.waitUntil(caches.open(CACHE).then((x) => x.put(e.request, c)).catch(() => {})); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || (e.request.mode === "navigate" ? caches.match("./") : undefined) || Response.error())));
});
