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
    /* Jump-to-bottom (Adam, Dec 28, 2026): pages are long, so a clear
       down-arrow pill sits bottom-right above the back-to-top button,
       shown whenever there is still a good way to scroll. */
    /* Beside the back-to-top arrow on the same bottom line (Adam,
       Dec 28, 2026) — not above it, where it crowded a side tab. */
    '.fr-to-bottom{position:fixed;right:calc(76px + env(safe-area-inset-right,0px));',
    'bottom:calc(18px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));',
    'z-index:66;display:inline-flex;align-items:center;gap:7px;min-height:44px;',
    'padding:9px 15px;border-radius:999px;border:1px solid #c4ab72;',
    'background:#3b2f1e;color:#f7eecb;font-family:inherit;font-size:14px;',
    'font-weight:700;line-height:1;cursor:pointer;',
    'box-shadow:0 8px 24px rgba(60,45,10,.28)}',
    '.fr-to-bottom[hidden]{display:none}',
    '.fr-to-bottom:hover,.fr-to-bottom:focus-visible{background:#7a5c14;color:#fff;',
    'outline:2px solid #c5a253;outline-offset:2px}',
    '@media(max-width:640px){.fr-to-bottom{right:calc(64px + env(safe-area-inset-right,0px));bottom:calc(18px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}}',
    '@media print{.fr-comfort-toggle,.fr-to-bottom{display:none}}',
    /* Keep page text clear of the floating bottom buttons (Adam,
       Dec 28, 2026): reserve room below the footer so the last lines
       can always scroll up past the pills. */
    'body{padding-bottom:calc(92px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))!important}',
    /* Mistake-report line above every footer (Adam, Dec 28, 2026). */
    '.fr-mistake{max-width:760px;margin:28px auto 0;padding:14px 20px;text-align:center;',
    'font-size:14.5px;line-height:1.6;color:var(--ink2,#5c5344)}',
    '.fr-mistake a{color:#7a5c14;font-weight:700}',
    '@media (prefers-color-scheme: dark){.fr-mistake a{color:#e8c87a}}',
    '@media print{.fr-mistake{display:none}}',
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

    if (!document.getElementById('frToBottom')) {
      var down = document.createElement('button');
      down.type = 'button';
      down.id = 'frToBottom';
      down.className = 'fr-to-bottom';
      down.setAttribute('aria-label', 'Go to the bottom of this page');
      down.innerHTML = '<span aria-hidden="true">↓</span><span aria-hidden="true">Bottom</span>';
      down.hidden = true;
      var reduced = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      down.addEventListener('click', function () {
        var doc = document.documentElement;
        window.scrollTo({
          top: Math.max(doc.scrollHeight, document.body.scrollHeight),
          behavior: reduced ? 'auto' : 'smooth'
        });
      });
      document.body.appendChild(down);
      var ticking = false;
      function updateDown() {
        ticking = false;
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        /* Show while more than a screenful remains below. */
        down.hidden = !(max > window.innerHeight && window.scrollY < max - window.innerHeight);
      }
      window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; window.requestAnimationFrame(updateDown); }
      }, { passive: true });
      window.addEventListener('resize', updateDown);
      updateDown();
    }

    /* "Spot a mistake?" line above the footer on every page, so a
       visitor who finds an error can tell Adam in one tap. The email
       opens pre-addressed with the page named in the subject. */
    if (!document.querySelector('.fr-mistake')) {
      var footer = document.querySelector('footer');
      if (footer && footer.parentNode) {
        var note = document.createElement('p');
        note.className = 'fr-mistake';
        var subject = encodeURIComponent(
          'A possible mistake on Faith and Reflection — ' +
          (document.title || location.pathname));
        var body = encodeURIComponent(
          'Hi Adam,\n\nI think I spotted a mistake on this page: ' +
          location.href + '\n\nWhat I noticed:\n');
        note.innerHTML = 'We try to get every word right, but we are not perfect. ' +
          'Spot a mistake — a verse, a date, a broken link? ' +
          '<a href="mailto:contact@faithandreflection.com?subject=' + subject +
          '&body=' + body + '">Please tell us</a> and we will fix it. Thank you.';
        footer.parentNode.insertBefore(note, footer);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addToggle);
  } else {
    addToggle();
  }
})();
