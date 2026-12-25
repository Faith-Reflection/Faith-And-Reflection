/* Verse Finder favorites — private to the visitor's own browser.
   Stored only in localStorage under the existing key; nothing is
   sent to Faith and Reflection, and there is no account or server
   copy. Shared by verse-finder.html and the side panel so a verse
   saved in one place appears in the other on the same browser. */
(function (root) {
"use strict";
var KEY = "verseFinderFavorites";
var MAX_FAVORITES = 100;

function storageOrDefault(storage) {
  if (storage) return storage;
  try { return root.localStorage || null; } catch (e) { return null; }
}
function cleanText(value, max) {
  return String(value == null ? "" : value).trim().slice(0, max);
}
function cleanFavorite(item) {
  if (!item || typeof item !== "object") return null;
  var ref = cleanText(item.ref, 80);
  var text = cleanText(item.text, 2000);
  if (!ref || !text) return null;
  return {
    ref: ref,
    text: text,
    feeling: cleanText(item.feeling, 200),
    date: /^\d{4}-\d{2}-\d{2}$/.test(item.date || "") ? item.date : ""
  };
}
/* Oldest first, matching the format the Verse Finder page already
   used. Corrupt, duplicate, or over-cap entries are quietly dropped
   on read so one bad record cannot break the whole list. */
function normalize(items) {
  var out = [], seen = {};
  (Array.isArray(items) ? items : []).forEach(function (item) {
    var fav = cleanFavorite(item);
    if (!fav || seen[fav.ref] || out.length >= MAX_FAVORITES) return;
    seen[fav.ref] = true;
    out.push(fav);
  });
  return out;
}
function load(storage) {
  var store = storageOrDefault(storage);
  if (!store) return [];
  try { return normalize(JSON.parse(store.getItem(KEY) || "[]")); }
  catch (e) { return []; }
}
function saveAll(items, storage) {
  var store = storageOrDefault(storage);
  if (!store) return false;
  try {
    store.setItem(KEY, JSON.stringify(normalize(items)));
    return true;
  } catch (e) { return false; }
}
function isSaved(ref, storage) {
  return load(storage).some(function (fav) { return fav.ref === ref; });
}
/* Returns {ok, reason, favorites}. Reasons: saved, duplicate,
   full, invalid, unavailable (browser refused local storage). */
function add(item, storage) {
  var fav = cleanFavorite(item);
  var favorites = load(storage);
  if (!fav) return {ok: false, reason: "invalid", favorites: favorites};
  if (favorites.some(function (f) { return f.ref === fav.ref; }))
    return {ok: false, reason: "duplicate", favorites: favorites};
  if (favorites.length >= MAX_FAVORITES)
    return {ok: false, reason: "full", favorites: favorites};
  favorites.push(fav);
  if (!saveAll(favorites, storage))
    return {ok: false, reason: "unavailable", favorites: load(storage)};
  return {ok: true, reason: "saved", favorites: favorites};
}
function remove(ref, storage) {
  var favorites = load(storage);
  var kept = favorites.filter(function (fav) { return fav.ref !== ref; });
  if (kept.length === favorites.length)
    return {ok: false, reason: "missing", favorites: favorites};
  if (!saveAll(kept, storage))
    return {ok: false, reason: "unavailable", favorites: favorites};
  return {ok: true, reason: "removed", favorites: kept};
}

var api = {
  KEY: KEY,
  MAX_FAVORITES: MAX_FAVORITES,
  normalize: normalize,
  load: load,
  isSaved: isSaved,
  add: add,
  remove: remove
};
root.VerseFinderFavorites = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
