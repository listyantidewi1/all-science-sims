// Bumping CACHE invalidates the previous cache on activation.
const CACHE = 'ass-cache-v11';
const ROOT = new URL('./', self.location).href;
const ICONS = [`${ROOT}favicon.svg`, `${ROOT}manifest.webmanifest`];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(Promise.all([
    saveHome(),
    caches.open(CACHE).then((c) => c.addAll(ICONS)),
  ]).catch(() => {}));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(Promise.all([
    self.clients.claim(),
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))
    )),
  ]));
});

function put(req, res) {
  const copy = res.clone();
  caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
}

// The home page can show every page through a `#/` address, so it stands in offline for pages that were never opened.
// It is saved together with the script and styles it asks for.
async function saveHome() {
  const res = await fetch(ROOT, { cache: 'reload' });
  if (!res.ok) return;
  const html = await res.clone().text();
  const files = [...html.matchAll(/(?:src|href)="\.\/(assets\/[^"]+)"/g)].map((m) => ROOT + m[1]);
  const cache = await caches.open(CACHE);
  await cache.addAll(files);
  await cache.put(ROOT, res);
}

// A page from a newer build than the saved home page: save the home page again.
const buildOf = (html) => (html.match(/assets\/index-[\w-]+\.js/) || [])[0];
async function keepHomeCurrent(page) {
  const home = await caches.match(ROOT);
  if (!home || buildOf(await home.text()) !== buildOf(await page.text())) await saveHome();
}

// Offline, for a page: the saved copy (control values in the query are read by the app, so any copy will do), else the
// home page at the matching `#/` address.
async function offlinePage(url) {
  const saved = await caches.match(url.href, { ignoreSearch: true });
  if (saved) return saved;
  const path = url.href.split(/[?#]/)[0].slice(ROOT.length);
  if (!path || !(await caches.match(ROOT))) return Response.error();
  const query = new URLSearchParams(url.search);
  // A page address without a language prefix is the English page; a `#/` address would leave the language open.
  if (!/^[a-z]{2}\//.test(path) && !query.has('lang')) query.set('lang', 'en');
  return Response.redirect(`${ROOT}#/${path}?${query}`);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const accept = req.headers.get('accept') || '';
  const isHTML = req.mode === 'navigate' || accept.includes('text/html');

  if (isHTML) {
    // Network-first for HTML so deploys land; fall back to a saved page when offline.
    event.respondWith(
      fetch(req).then((res) => {
        if (res.ok) {
          put(req, res);
          event.waitUntil(keepHomeCurrent(res.clone()).catch(() => {}));
        }
        return res;
      }).catch(() => offlinePage(url))
    );
    return;
  }

  // Cache-first for the site's own files, whose names change with their content. Anything else (the visitor counter's
  // script) goes to the network.
  if (!req.url.startsWith(`${ROOT}assets/`) && !ICONS.includes(req.url)) return;
  event.respondWith(
    caches.match(req, { ignoreVary: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') put(req, res);
        return res;
      }).catch(() => cached);
    })
  );
});
