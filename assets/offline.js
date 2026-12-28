/* Faith and Reflection — offline registration (batched Dec 28, 2026,
   not live until Adam says push).
   Registers /sw.js so the site keeps working without a connection after
   a first online visit. Registration is deliberately narrow:
   - only on https://faithandreflection.com (and www), plus localhost /
     127.0.0.1 so Adam can test it before pushing;
   - never on file://, never inside a Muse preview or any other origin,
     so previews and the Muse copy can never be served stale by a worker.
   When a newer worker is ready the visitor gets a quiet note with a
   Reload button — never an automatic reload, which could interrupt
   reading, a prayer, or journal typing. */
(function () {
  'use strict';
  if (!('serviceWorker' in navigator)) return;
  var host = window.location.hostname;
  var isSite = host === 'faithandreflection.com' ||
               host === 'www.faithandreflection.com';
  var isLocal = host === 'localhost' || host === '127.0.0.1';
  if (isSite && window.location.protocol !== 'https:') return;
  if (!isSite && !isLocal) return;

  /* sw.js sits at the site root (next to index.html), one level up from
     this file in assets/, so its scope covers every page. */
  var script = document.currentScript;
  var swUrl = script && script.src
    ? script.src.replace(/assets\/offline\.js(?:\?.*)?$/, 'sw.js')
    : '/sw.js';

  function offerReload() {
    if (document.getElementById('frOfflineNote')) return;
    var note = document.createElement('div');
    note.id = 'frOfflineNote';
    note.setAttribute('role', 'status');
    note.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);' +
      'bottom:calc(64px + env(safe-area-inset-bottom,0px));z-index:95;' +
      'max-width:min(420px,calc(100vw - 32px));background:#3b2f1e;color:#f7eecb;' +
      'border:1px solid #c4ab72;border-radius:14px;padding:12px 16px;' +
      'font-size:14px;font-weight:600;line-height:1.45;text-align:center;' +
      'box-shadow:0 10px 26px rgba(60,45,10,.3)';
    note.appendChild(document.createTextNode(
      'A fresh copy of Faith and Reflection is ready. '));
    var reload = document.createElement('button');
    reload.type = 'button';
    reload.textContent = 'Reload';
    reload.style.cssText = 'font:inherit;font-weight:800;cursor:pointer;' +
      'background:#7a5c14;color:#fff;border:1px solid #c5a253;' +
      'border-radius:999px;padding:4px 14px;margin-left:4px;min-height:36px';
    reload.addEventListener('click', function () { window.location.reload(); });
    note.appendChild(reload);
    var later = document.createElement('button');
    later.type = 'button';
    later.textContent = 'Later';
    later.setAttribute('aria-label', 'Dismiss update note');
    later.style.cssText = 'font:inherit;font-weight:700;cursor:pointer;' +
      'background:transparent;color:#f7eecb;border:1px solid #c4ab72;' +
      'border-radius:999px;padding:4px 14px;margin-left:6px;min-height:36px';
    later.addEventListener('click', function () { note.remove(); });
    note.appendChild(later);
    document.body.appendChild(note);
  }

  window.addEventListener('load', function () {
    navigator.serviceWorker.register(swUrl).then(function (reg) {
      reg.addEventListener('updatefound', function () {
        var fresh = reg.installing;
        if (!fresh) return;
        fresh.addEventListener('statechange', function () {
          /* "installed" while an older worker still controls the page
             means an update is waiting — offer, don't force. */
          if (fresh.state === 'installed' && navigator.serviceWorker.controller) {
            offerReload();
          }
        });
      });
    }).catch(function () {
      /* Offline is a bonus; a failed registration must never break
         the page. The site simply stays online-only. */
    });
  });
})();
