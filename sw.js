/* Faith and Reflection — offline service worker (batched Dec 28, 2026,
   not live until Adam says push). Lives at the site root so its scope
   covers every page on GitHub Pages / faithandreflection.com.

   Strategy, in plain terms:
   - Pages (HTML): network-first. Online, the visitor always gets the
     fresh page, so today's devotion and date are never stale. Offline,
     the last copy saved on their device is served instead.
   - Static assets (CSS/JS/images): stale-while-revalidate. The saved
     copy loads instantly (and works offline); a fresh copy is fetched
     in the background for next time, so a push is picked up on the
     following visit even if VERSION below was not bumped.
   - Anything not a GET (the Buttondown signup POST, form posts) and
     anything cross-origin (fonts, GoatCounter, Buttondown) is passed
     straight through and never cached.
   - Podcast MP3s are never cached (large; range requests).
   - The big Verse Finder data (bible-web.txt ~4.3 MB, embeddings
     ~0.7 MB, search index) is NOT precached; it is saved the first
     time a visitor actually uses it, then works offline for them.

   VERSION: bump this string on each push that changes pages/assets.
   New cache names are created and the old ones deleted on activate,
   so visitors move cleanly to the new copy. */
'use strict';

var VERSION = 'fr-2027-01-01-2';
var PAGE_CACHE = 'fr-pages-' + VERSION;
var ASSET_CACHE = 'fr-assets-' + VERSION;
var KEEP = [PAGE_CACHE, ASSET_CACHE];

/* Core set saved on first visit (~3 MB). christmas-at-midnight.html
   (~1.4 MB, seasonal) and easter assets are left to runtime caching:
   saved after a visit, not forced on everyone. */
var PRECACHE_PAGES = [
  './',
  'index.html',
  'prayers.html',
  'verse-finder.html',
  'trivia.html',
  'reading-plan.html',
  'verse-trainer.html',
  'prayer-journal.html',
  'verse-card.html',
  'search.html',
  'favorites.html',
  'psalms.html',
  'names-of-god.html',
  'parables.html',
  'miracles.html',
  'family-devotion.html',
  'beatitudes.html',
  'fruit-of-the-spirit.html',
  'armor-of-god.html',
  'holy-week.html',
  'new-year.html',
  'longest-night.html',
  'times-running-out.html'
];
var PRECACHE_ASSETS = [
  'styles.css',
  'script.js',
  'assets/data.js',
  'assets/flair.css',
  'assets/flair.js',
  'assets/side-tabs.js',
  'assets/comfort.js',
  'assets/offline.js',
  'assets/verse-finder-panel.js',
  'assets/prayer-finder-panel.js',
  'assets/devotion-finder.js',
  'assets/favicon.webp',
  'assets/logo.webp',
  'assets/hero-960.webp'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    Promise.all([
      caches.open(PAGE_CACHE).then(function (cache) { return addAll(cache, PRECACHE_PAGES); }),
      caches.open(ASSET_CACHE).then(function (cache) { return addAll(cache, PRECACHE_ASSETS); })
    ]).then(function () { return self.skipWaiting(); })
  );
});

/* One missing file must not sink the whole install. */
function addAll(cache, urls) {
  return Promise.all(urls.map(function (url) {
    return cache.add(url).catch(function () { /* skip, runtime will catch it */ });
  }));
}

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        return KEEP.indexOf(name) === -1 ? caches.delete(name) : null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;               /* signup POST etc.: untouched */
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; /* fonts/counter/Buttondown */
  if (/\.mp3$/i.test(url.pathname)) return;        /* podcast audio: stream only */
  if (req.headers.get('range')) return;            /* partial content: never cache */

  var isPage = req.mode === 'navigate' ||
    url.pathname === '/' ||
    /\.html$/i.test(url.pathname);
  event.respondWith(isPage ? pageFirst(req) : assetFirst(event, req));
});

/* Network-first for pages: fresh devotion/date online, saved copy offline. */
function pageFirst(req) {
  return fetch(req).then(function (res) {
    if (res && res.status === 200) {
      var copy = res.clone();
      caches.open(PAGE_CACHE).then(function (cache) { cache.put(req, copy); });
    }
    return res;
  }).catch(function () {
    return caches.open(PAGE_CACHE).then(function (cache) {
      return cache.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        return cache.match('index.html', { ignoreSearch: true }).then(function (home) {
          if (home) return home;
          return new Response(
            '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
            '<meta name="viewport" content="width=device-width, initial-scale=1">' +
            '<title>Faith and Reflection — offline</title></head><body ' +
            'style="font-family:Georgia,serif;background:#fcfaf6;color:#3b2d1e;' +
            'text-align:center;padding:48px 20px"><h1>Faith and Reflection</h1>' +
            '<p>You appear to be offline, and this page has not been saved ' +
            'on this device yet. Please reconnect and try again.</p>' +
            '<p>“Be still, and know that I am God.” — Psalm 46:10</p></body></html>',
            { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
        });
      });
    });
  });
}

/* Stale-while-revalidate for static assets, including the big Verse
   Finder data once a visitor has used it. */
function assetFirst(event, req) {
  return caches.open(ASSET_CACHE).then(function (cache) {
    return cache.match(req, { ignoreSearch: true }).then(function (hit) {
      var refresh = fetch(req).then(function (res) {
        if (res && res.status === 200) cache.put(req, res.clone());
        return res;
      }).catch(function () { return hit; });
      if (hit) {
        event.waitUntil(refresh.catch(function () {}));
        return hit;
      }
      return refresh.then(function (res) {
        if (res) return res;
        return new Response('', { status: 504, statusText: 'Offline, not saved yet' });
      });
    });
  });
}
