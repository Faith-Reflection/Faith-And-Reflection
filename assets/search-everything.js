/* Faith and Reflection — Search Everything + Favorites shelf engine.
   Roadmap round 2, batch A (Adam approved Dec 28, 2026; batched local
   only, not live until he says push).

   The index (assets/search-index.js, generated from the program data
   by workspace/proactivity/search-everything/build_search_index.py)
   is lazy-loaded by search.html / favorites.html only, so every other
   page stays light.

   Favorites are private to the visitor's own browser: this file only
   reads/writes the localStorage keys the pages already use, in their
   existing formats (arrays of slugs; verses are {ref, text, feeling,
   date} objects under verseFinderFavorites). Nothing is sent anywhere
   and there is no account or server copy. */
(function (root) {
"use strict";

var VERSE_KEY = "verseFinderFavorites";
var CRISIS = ["suicidal", "suicide", "kill myself", "end my life",
  "want to die", "wanna die", "self harm", "self-harm", "hurt myself",
  "harm myself", "no reason to live", "better off dead"];

function crisisIntent(query) {
  var q = String(query || "").toLowerCase();
  return CRISIS.some(function (c) { return q.indexOf(c) > -1; });
}

function words(query) {
  return String(query || "").toLowerCase()
    .split(/[^a-z0-9']+/).filter(function (w) { return w.length > 2; });
}

/* One search across every kind in the index. Results are grouped by
   kind (in index kind order), best first inside each group, capped per
   group, and de-duplicated by kind+id and by URL so nothing repeats. */
function searchIndex(index, query, perGroup) {
  perGroup = perGroup || 8;
  var ws = words(query);
  var phrase = String(query || "").trim().toLowerCase();
  if (!index || !ws.length) return {groups: [], total: 0};
  var scored = [];
  index.entries.forEach(function (e) {
    var title = e.t.toLowerCase(), score = 0;
    ws.forEach(function (w) {
      if (title.indexOf(w) > -1) score += 6;
      if (e.w.indexOf(w) > -1) score += 2;
    });
    if (phrase.length > 3 && title.indexOf(phrase) > -1) score += 10;
    else if (phrase.length > 3 && e.w.indexOf(phrase) > -1) score += 4;
    /* Every word must land somewhere, so two-word searches stay honest. */
    var allHit = ws.every(function (w) {
      return title.indexOf(w) > -1 || e.w.indexOf(w) > -1;
    });
    if (score && allHit) scored.push({entry: e, score: score});
  });
  scored.sort(function (a, b) { return b.score - a.score; });
  var seenId = {}, seenUrl = {}, byKind = {}, total = 0;
  scored.forEach(function (s) {
    var e = s.entry, idKey = e.k + ":" + e.id;
    if (seenId[idKey] || seenUrl[e.u]) return;
    seenId[idKey] = true; seenUrl[e.u] = true;
    byKind[e.k] = byKind[e.k] || [];
    if (byKind[e.k].length < perGroup) { byKind[e.k].push(e); total++; }
  });
  var groups = [];
  index.kinds.forEach(function (kind) {
    if (byKind[kind.k] && byKind[kind.k].length)
      groups.push({kind: kind, results: byKind[kind.k]});
  });
  return {groups: groups, total: total};
}

function loadArray(storage, key) {
  try {
    var v = JSON.parse(storage.getItem(key) || "[]");
    return Array.isArray(v) ? v : [];
  } catch (e) { return []; }
}

/* Gather every saved favorite, grouped by kind. Verses come first
   (they carry their own text); slug kinds resolve through the index.
   A saved slug the index no longer knows is still shown (titled by
   its slug, linking to its page) so it can be opened or removed --
   never silently dropped. */
function readFavorites(storage, index) {
  var groups = [], total = 0;
  var verses = loadArray(storage, VERSE_KEY).filter(function (v) {
    return v && typeof v === "object" && v.ref && v.text;
  }).map(function (v) {
    return {k: "verses", id: String(v.ref), t: String(v.ref),
      r: v.feeling ? "Saved feeling: " + v.feeling : "",
      s: String(v.text), u: "verse-finder.html?q=" +
        encodeURIComponent(v.ref)};
  });
  if (verses.length) {
    groups.push({kind: {k: "verses", label: "Saved Verses",
      page: "verse-finder.html", favKey: VERSE_KEY}, results: verses});
    total += verses.length;
  }
  (index ? index.kinds : []).forEach(function (kind) {
    if (!kind.favKey) return;
    var byId = {};
    index.entries.forEach(function (e) {
      if (e.k === kind.k) byId[e.id] = e;
    });
    var seen = {}, results = [];
    loadArray(storage, kind.favKey).forEach(function (slug) {
      slug = String(slug);
      if (!slug || seen[slug]) return;
      seen[slug] = true;
      results.push(byId[slug] || {k: kind.k, id: slug, t: slug, r: "",
        s: "Saved on the " + kind.label + " page.", u: kind.page});
    });
    if (results.length) {
      groups.push({kind: kind, results: results});
      total += results.length;
    }
  });
  return {groups: groups, total: total};
}

/* Remove one favorite, writing back in the key's existing format and
   leaving every other entry untouched. Returns true when removed. */
function removeFavorite(storage, index, kindKey, id) {
  var key = kindKey === "verses" ? VERSE_KEY : null;
  if (!key && index) {
    index.kinds.forEach(function (kind) {
      if (kind.k === kindKey) key = kind.favKey;
    });
  }
  if (!key) return false;
  var items = loadArray(storage, key), kept;
  if (kindKey === "verses")
    kept = items.filter(function (v) { return !(v && v.ref === id); });
  else
    kept = items.filter(function (slug) { return String(slug) !== id; });
  if (kept.length === items.length) return false;
  try { storage.setItem(key, JSON.stringify(kept)); return true; }
  catch (e) { return false; }
}

/* Lazy-load the generated index once, then call back with it. */
var indexPromise = null;
function loadIndex() {
  if (root.FAITH_SEARCH_INDEX) return Promise.resolve(root.FAITH_SEARCH_INDEX);
  if (!indexPromise) {
    indexPromise = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "assets/search-index.js";
      s.onload = function () { resolve(root.FAITH_SEARCH_INDEX); };
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  return indexPromise;
}

var api = {VERSE_KEY: VERSE_KEY, crisisIntent: crisisIntent,
  searchIndex: searchIndex, readFavorites: readFavorites,
  removeFavorite: removeFavorite, loadIndex: loadIndex};
root.FaithSearch = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
