/* Faith and Reflection — bigger-text comfort mode (batched Dec 28, 2026,
   not live until Adam says push).
   One tap makes the text larger and roomier on every page; the choice is
   remembered in this browser only (localStorage key "fr-comfort-text")
   and never sent anywhere. Loaded in <head> without defer so a saved
   choice applies before first paint — no flash of small text. The toggle
   button itself is added once the body exists. With JavaScript off the
   page is simply its normal self: no button, normal text. */
(function () {
  'use strict';
  var KEY = 'fr-comfort-text';
  var saved = null;
  try { saved = window.localStorage.getItem(KEY); } catch (e) { /* private mode etc. */ }
  var on = saved === 'large';

  var style = document.createElement('style');
  style.id = 'fr-comfort-style';
  style.textContent = [
    /* The toggle: bottom-left, clear of the four side tabs (left/right
       edges, vertically centred) and the back-to-top button (bottom-
       right on the homepage). Brown/tan like the side tabs, so it reads
       in light and dark mode alike. */
    '.fr-comfort-toggle{position:fixed;left:calc(12px + env(safe-area-inset-left,0px));',
    'bottom:calc(12px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));',
    'z-index:66;display:inline-flex;align-items:center;gap:7px;min-height:44px;',
    'padding:9px 15px;border-radius:999px;border:1px solid #c4ab72;',
    'background:#3b2f1e;color:#f7eecb;font-family:inherit;font-size:14px;',
    'font-weight:700;line-height:1;cursor:pointer;',
    'box-shadow:0 8px 24px rgba(60,45,10,.28)}',
    '.fr-comfort-toggle:hover,.fr-comfort-toggle:focus-visible{background:#7a5c14;color:#fff;',
    'outline:2px solid #c5a253;outline-offset:2px}',
    '.fr-comfort-toggle .fr-comfort-aa{font-size:17px;font-weight:800;letter-spacing:.01em}',
    '.fr-comfort-toggle[aria-pressed="true"]{background:#7a5c14;color:#fff;border-color:#c5a253}',
    '@media print{.fr-comfort-toggle{display:none}}',
    /* Comfort mode itself. `zoom` scales the whole layout like a
       slightly narrower window, so px-sized text, buttons and the side
       tabs all grow together and reflow instead of overlapping.
       Browsers without zoom get a root-size + reading-text bump. */
    'html.fr-comfort body{line-height:1.8}',
    'html.fr-comfort p,html.fr-comfort li{line-height:1.85}',
    '@supports (zoom:1){html.fr-comfort body{zoom:1.14}}',
    '@supports not (zoom:1){',
    'html.fr-comfort{font-size:18.5px}',
    'html.fr-comfort p,html.fr-comfort li,html.fr-comfort dd,html.fr-comfort td{font-size:1.14rem}',
    '}'
  ].join('\n');
  (document.head || document.documentElement).appendChild(style);

  function apply() {
    document.documentElement.classList.toggle('fr-comfort', on);
  }
  apply();

  function addToggle() {
    if (!document.body || document.getElementById('frComfortToggle')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'frComfortToggle';
    btn.className = 'fr-comfort-toggle';
    function label() {
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', on
        ? 'Bigger text is on. Tap for normal text size.'
        : 'Bigger text. Tap for larger, roomier text on every page.');
      btn.innerHTML = '<span class="fr-comfort-aa" aria-hidden="true">Aa</span>' +
        '<span aria-hidden="true">' + (on ? 'Normal text' : 'Bigger text') + '</span>';
    }
    label();
    btn.addEventListener('click', function () {
      on = !on;
      apply();
      label();
      try {
        if (on) window.localStorage.setItem(KEY, 'large');
        else window.localStorage.removeItem(KEY);
      } catch (e) { /* choice still applies for this page */ }
    });
    document.body.appendChild(btn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addToggle);
  } else {
    addToggle();
  }
})();
