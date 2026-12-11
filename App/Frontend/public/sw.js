// One Window offline worker. Small on purpose: three rules, two caches, two saved pages at install.
//  • Pages: network first (always fresh), saved copy when offline, the offline screen if never visited.
//  • /_next/static: build files never change once named, so cache first.
//  • Images and fonts: saved copy at once, refreshed in the background.
// Forms, /api and other sites are never touched. Bump VERSION to drop every saved copy.
const VERSION = "v2";
const OFFLINE = "/offline.html"; // public/offline.html
const PAGES = `ow-pages-${VERSION}`;
const FILES = `ow-files-${VERSION}`;
const LIMIT = { [PAGES]: 40, [FILES]: 160 };

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(PAGES).then((cache) => cache.addAll(["/", OFFLINE])).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith("ow-") && !key.endsWith(VERSION)).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

async function save(cacheName, request, response) {
  if (!response.ok || response.type !== "basic") return;
  const cache = await caches.open(cacheName);
  await cache.put(request, response);
  const keys = await cache.keys();
  for (const key of keys.slice(0, Math.max(0, keys.length - LIMIT[cacheName]))) await cache.delete(key);
}

// The offline screen (saved at install), with the site's own text font when that is saved too.
// If even the screen isn't saved yet, a plain note with the same words.
const offlinePage = async () => {
  const headers = { "Content-Type": "text/html; charset=utf-8" };
  const saved = await caches.match(OFFLINE, { cacheName: PAGES });
  if (saved) {
    let html = await saved.text();
    const font = (await (await caches.open(FILES)).keys()).find((key) => /\/figtree-latin-wght-normal\.[\w-]+\.woff2$/.test(key.url));
    if (font) html = html.replace("/*OW-FONTS*/", `@font-face{font-family:"Figtree Variable";font-style:normal;font-display:swap;font-weight:300 900;src:url(${new URL(font.url).pathname}) format("woff2")}`);
    return new Response(html, { status: 503, headers });
  }
  return new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>You're offline | One Window</title><style>body{margin:0;min-height:100svh;display:grid;place-items:center;font:17px/1.5 system-ui,sans-serif;background:#fdfefe;color:#143369;text-align:center;padding:24px}h1{font-size:30px;margin:0 0 8px}button{margin-top:20px;font:inherit;font-weight:650;border:0;border-radius:999px;padding:12px 24px;background:#143369;color:#fff;cursor:pointer}</style><main><h1>Looks like new territory!</h1><p>Curiosity needs connection. <b>Get back online!</b><br>Pages you've opened before still work.</p><button onclick="location.reload()">Try again</button></main></html>`,
    { status: 503, headers },
  );
};

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/") || url.pathname.startsWith("/keystatic")) return;

  if (request.mode === "navigate") {
    const page = url.origin + url.pathname; // menus and tabs live in the query string; one copy per page
    event.respondWith(
      fetch(request)
        .then((response) => {
          event.waitUntil(save(PAGES, page, response.clone()));
          return response;
        })
        .catch(async () => (await caches.match(page, { cacheName: PAGES })) ?? offlinePage()),
    );
    return;
  }

  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      caches.match(request, { cacheName: FILES }).then(
        (hit) => hit ?? fetch(request).then((response) => (event.waitUntil(save(FILES, request, response.clone())), response)),
      ),
    );
    return;
  }

  if (/\.(avif|webp|png|jpe?g|svg|gif|ico|woff2?)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(request, { cacheName: FILES }).then((hit) => {
        const refresh = fetch(request).then((response) => (event.waitUntil(save(FILES, request, response.clone())), response));
        if (hit) {
          event.waitUntil(refresh.catch(() => {}));
          return hit;
        }
        return refresh;
      }),
    );
  }
});
