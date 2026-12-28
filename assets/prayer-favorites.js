/* Faith and Reflection — save-a-prayer favorites (roadmap round 2,
   batch A, Adam approved Dec 28, 2026; batched local only).
   Prayers were the one kind with no save button; this adds the same
   ♡ Save favorite button every other page has, storing prayer ids in
   localStorage under prayersFavorites (slug array, same format as
   psalmsFavorites etc.) so the Favorites shelf can gather them.
   Private to the visitor's own browser; nothing is sent anywhere. */
(function () {
"use strict";
var KEY = "prayersFavorites";
function load() {
  try {
    var v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch (e) { return []; }
}
function save(favs) {
  try { localStorage.setItem(KEY, JSON.stringify(favs)); } catch (e) {}
}
function init() {
  var favs = load();
  document.querySelectorAll(".prayer-article[id]").forEach(function (card) {
    if (card.querySelector("[data-prayer-fav]")) return;
    var row = document.createElement("p");
    row.className = "card-actions";
    var btn = document.createElement("button");
    btn.className = "chip fav";
    btn.type = "button";
    btn.setAttribute("data-prayer-fav", card.id);
    function paint() {
      var on = favs.indexOf(card.id) > -1;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.textContent = on ? "♥ Saved favorite" : "♡ Save favorite";
    }
    btn.addEventListener("click", function () {
      var i = favs.indexOf(card.id);
      if (i > -1) favs.splice(i, 1); else favs.push(card.id);
      save(favs); paint();
    });
    paint();
    row.appendChild(btn);
    card.appendChild(row);
  });
}
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", init);
else init();
})();
