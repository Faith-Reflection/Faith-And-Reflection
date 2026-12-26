/* Site flair, Level 3 (Dec 25, 2026, batched — not live until Adam
   says push). Carries the homepage "first light" across the rest of
   the site. Decoration only: with JavaScript off, reduced motion on,
   or no IntersectionObserver, every page is simply itself. The
   homepage section (#home) is skipped — it has its own flair. */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var finePointer = window.matchMedia &&
    window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* Scope: on index.html, every .page except #home; on standalone
     pages, <main> (or the body when a page has no main). */
  var pages = document.querySelectorAll('.page');
  var scopes = [];
  if (pages.length) {
    pages.forEach(function (p) { if (p.id !== 'home') scopes.push(p); });
  } else {
    scopes.push(document.querySelector('main') || document.body);
  }
  if (!scopes.length) return;
  document.body.classList.add('flair-on');

  var WORDS = {
    today: 'Today', prophecies: 'Prophecies', timeline: 'Timeline',
    rapture: 'Rapture', jesus: 'Jesus', scripture: 'Scripture',
    questions: 'Questions', about: 'About'
  };
  var FILE_WORDS = {
    'christmas-at-midnight': 'Christmas', 'new-year': 'New Year',
    'longest-night': 'Longest Night', 'prayers': 'Prayers',
    'verse-finder': 'Verse Finder', 'trivia': 'Trivia',
    'reading-plan': 'Reading Plan', 'verse-trainer': 'Memorize',
    'prayer-journal': 'Journal', 'verse-card': 'Verse Card',
    'easter': 'He Is Risen',
    'names-of-god': 'His Names', 'parables': 'Parables',
    'psalms': 'Psalms', 'family-devotion': 'Family',
    'miracles': 'Miracles', 'beatitudes': 'Blessed',
    'fruit-of-the-spirit': 'Fruit', 'armor-of-god': 'Armor',
    'holy-week': 'Holy Week'
  };
  var fileWord = FILE_WORDS[(location.pathname.split('/').pop() || '')
    .replace(/\.html$/, '')];
  scopes.forEach(function (scope) {
    scope.classList.add('flair-scope', 'flair-js');
    var word = WORDS[scope.id] || fileWord;
    if (!word) {
      var h1 = scope.querySelector('h1') || document.querySelector('h1');
      word = h1 ? h1.textContent.trim().split(/\s+/).slice(0, 2).join(' ') : '';
    }
    if (word) scope.setAttribute('data-flair-word', word);
  });

  /* --- Path of light + dawn wash (body level, once) --- */
  var ambient = document.createElement('div');
  ambient.className = 'flair-ambient';
  ambient.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(ambient, document.body.firstChild);
  ambient.classList.add('flair-live');

  var path = document.createElement('div');
  path.className = 'flair-path-site';
  path.setAttribute('aria-hidden', 'true');
  document.body.appendChild(path);

  function homeIsActive() {
    var active = document.querySelector('.page.active');
    return !!(active && active.id === 'home');
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      path.style.setProperty('--flair-progress', p.toFixed(4));
      /* The homepage has its own path of light; don't double it. */
      path.classList.toggle('is-hidden', homeIsActive());
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
  if (pages.length && 'MutationObserver' in window) {
    var mo = new MutationObserver(onScroll);
    pages.forEach(function (p) {
      mo.observe(p, { attributes: true, attributeFilter: ['class'] });
    });
  }

  /* --- Reveal: sections and cards fade up once as they arrive.
     Only static structure present at load — never anything the page
     scripts re-render (results, entries, answers, plan tables). --- */
  var REVEAL = 'section, .card, article.prayer-article, .verse-card,' +
    ' .tl-item, .faq-item, .rap-arg, .scripture-box, .still-promise,' +
    ' .beatitude-line, h1';
  /* Side panels (Verse/Prayer Finder drawers) are never touched;
     content panels like .theme-panel and .prayers-panel are. */
  var EXCLUDE = 'aside, nav, footer, [role="dialog"],' +
    ' .vf-panel, .prf-panel, .topbar';
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      reveal.unobserve(entry.target);
      (function (el) {
        window.setTimeout(function () {
          el.classList.remove('flair-reveal');
          el.style.removeProperty('--flair-delay');
        }, 1700);
      })(entry.target);
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -6% 0px' });

  scopes.forEach(function (scope) {
    var all = [];
    scope.querySelectorAll(REVEAL).forEach(function (el) {
      if (el.closest(EXCLUDE)) return;
      all.push(el);
    });
    /* Reveal the leaves: a section holding cards lets the cards
       stagger in themselves; a section with no card-like children
       fades up as one piece. Hidden tab panels reveal when their
       tab opens, via the observer, once actually shown. */
    var targets = all.filter(function (el) {
      if (el.tagName === 'H1') return true;
      return !all.some(function (other) {
        return other !== el && other.tagName !== 'H1' && el.contains(other);
      });
    });
    targets.forEach(function (el, i) {
      el.classList.add('flair-reveal');
      el.style.setProperty('--flair-delay', (Math.min(i % 6, 5) * 60) + 'ms');
      var r = el.getBoundingClientRect();
      var visible = r.height > 0 && r.top < window.innerHeight * 0.92 &&
        r.bottom > 0 && el.offsetParent !== null;
      if (visible) {
        el.classList.add('is-in');
        window.setTimeout(function () {
          el.classList.remove('flair-reveal');
          el.style.removeProperty('--flair-delay');
        }, 1700);
      } else {
        reveal.observe(el);
      }
    });
  });

  /* --- Loops pause off screen (performance) --- */
  var loopObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle('flair-live', entry.isIntersecting);
    });
  }, { threshold: 0.02 });
  scopes.forEach(function (scope) { loopObserver.observe(scope); });
  document.querySelectorAll('footer').forEach(function (f) {
    loopObserver.observe(f);
  });

  /* --- Seasonal heroes: stars, aurora, motes, cursor dawn.
     Christmas / New Year header.hero and the Longest Night hero. --- */
  function seeded(seed) {
    return function () {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };
  }
  function addStars(host, count, seedStart) {
    if (host.querySelector('.flair-stars-site')) return;
    var sky = document.createElement('span');
    sky.className = 'flair-stars-site';
    sky.setAttribute('aria-hidden', 'true');
    var rnd = seeded(seedStart);
    for (var i = 0; i < count; i++) {
      var s = document.createElement('i');
      var size = (1.4 + rnd() * 2.2).toFixed(1);
      s.style.left = (rnd() * 98).toFixed(1) + '%';
      s.style.top = (rnd() * 88).toFixed(1) + '%';
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.animationDelay = (rnd() * 3.4).toFixed(2) + 's';
      s.style.animationDuration = (2.6 + rnd() * 2.4).toFixed(2) + 's';
      sky.appendChild(s);
    }
    host.insertBefore(sky, host.firstChild);
  }
  function addMotes(host, count) {
    if (host.querySelector('.flair-motes-site')) return;
    var wrap = document.createElement('span');
    wrap.className = 'flair-motes-site';
    wrap.setAttribute('aria-hidden', 'true');
    var rnd = seeded(20261226);
    for (var i = 0; i < count; i++) {
      var m = document.createElement('i');
      var size = (2 + rnd() * 3).toFixed(1);
      m.style.left = (4 + rnd() * 92).toFixed(1) + '%';
      m.style.width = size + 'px';
      m.style.height = size + 'px';
      m.style.setProperty('--drift', Math.round(rnd() * 70 - 35) + 'px');
      m.style.animationDelay = (rnd() * 11).toFixed(2) + 's';
      m.style.animationDuration = (9 + rnd() * 5).toFixed(2) + 's';
      wrap.appendChild(m);
    }
    host.insertBefore(wrap, host.firstChild);
  }
  document.querySelectorAll('header.hero, .night-hero').forEach(function (hero) {
    hero.classList.add('flair-hero');
    var aurora = document.createElement('span');
    aurora.className = 'flair-aurora-site';
    aurora.setAttribute('aria-hidden', 'true');
    hero.insertBefore(aurora, hero.firstChild);
    addStars(hero, 26, 20261225);
    addMotes(hero, 16);
    loopObserver.observe(hero);
    if (finePointer) {
      var cursor = document.createElement('span');
      cursor.className = 'flair-cursor-site';
      cursor.setAttribute('aria-hidden', 'true');
      hero.insertBefore(cursor, hero.firstChild);
      var pending = null;
      hero.addEventListener('pointermove', function (e) {
        pending = e;
        window.requestAnimationFrame(function () {
          if (!pending) return;
          var r = hero.getBoundingClientRect();
          hero.style.setProperty('--mx',
            ((pending.clientX - r.left) / r.width * 100).toFixed(1) + '%');
          hero.style.setProperty('--my',
            ((pending.clientY - r.top) / r.height * 100).toFixed(1) + '%');
          hero.classList.add('flair-pointer');
          pending = null;
        });
      }, { passive: true });
      hero.addEventListener('pointerleave', function () {
        hero.classList.remove('flair-pointer');
      });
    }
  });

  /* --- Cards tilt toward the cursor, spotlight from inside
     (fine pointers only; touch and keyboard keep lift and glow). --- */
  if (finePointer) {
    var TILT = '.card, article.prayer-article, .verse-card, .tl-card,' +
      ' .scripture-box, .faq-item, .rap-arg, .still-promise';
    scopes.forEach(function (scope) {
      scope.querySelectorAll(TILT).forEach(function (card) {
        if (card.closest(EXCLUDE)) return;
        var pending = null;
        card.addEventListener('pointermove', function (e) {
          pending = e;
          window.requestAnimationFrame(function () {
            if (!pending) return;
            var r = card.getBoundingClientRect();
            var x = (pending.clientX - r.left) / r.width;
            var y = (pending.clientY - r.top) / r.height;
            card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
            card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
            card.style.setProperty('--flair-tilt-y',
              ((x - 0.5) * 5).toFixed(2) + 'deg');
            card.style.setProperty('--flair-tilt-x',
              ((0.5 - y) * 5).toFixed(2) + 'deg');
            pending = null;
          });
        }, { passive: true });
        card.addEventListener('pointerleave', function () {
          card.style.removeProperty('--flair-tilt-x');
          card.style.removeProperty('--flair-tilt-y');
        });
      });
    });
  }
})();
