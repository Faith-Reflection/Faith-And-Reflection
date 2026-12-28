/* Read-aloud — hear any of the 150 psalms spoken in full, and any
   Beatitudes / Fruit of the Spirit / Armor of God / Holy Week entry
   (title, body, meaning, verse, reflection, prayer) spoken whole,
   calmly, on the visitor's own device. The voice choice
   matches Verse Finder: a natural / neural / premium / enhanced
   English voice wins where the device offers one, spoken a little
   slower and softer (rate 0.92, pitch 0.95). Long psalms (Psalm 119
   has 176 verses) are spoken one sensible chunk at a time — whole
   verses grouped together, a long verse split at its own pauses —
   so no single utterance is long enough for a browser to cut off.
   Only one reading speaks at a time; searching, filtering, or
   leaving the page stops it. Nothing is uploaded or recorded.
   Psalm cards opt in with data-read-psalm, entry cards with
   data-read-entry; today's button is #todayReadAloud either way,
   its idle words taken from data-today-label when present. */
(function (root) {
"use strict";

var RATE = 0.92, PITCH = 0.95, MAX_CHARS = 200;

/* Same scoring as Verse Finder (verse-finder-engine.js). */
function voiceScore(voice) {
  var name = String((voice && voice.name) || "").toLowerCase();
  var lang = String((voice && voice.lang) || "").toLowerCase().replace("_", "-");
  if (lang.indexOf("en") !== 0) return -Infinity;
  var score = 0;
  if (/natural|neural|premium|enhanced/.test(name)) score += 100;
  if (name.indexOf("google") !== -1)
    score += lang === "en-us" ? 80 : 50;
  if (name.indexOf("microsoft") !== -1 &&
      /aria|jenny|guy/.test(name)) score += 70;
  if (/samantha|alex/.test(name)) score += 60;
  score += lang === "en-us" ? 40 : 20;
  if (voice.localService) score += 2;
  return score;
}
function pickVoice(voices) {
  var best = null, bestScore = -Infinity;
  (voices || []).forEach(function (voice) {
    var score = voiceScore(voice);
    if (score > bestScore) { bestScore = score; best = voice; }
  });
  return best;
}

/* Split one long verse at sentence ends, then commas/semicolons,
   then plain word boundaries, so every piece stays speakable. */
function splitLong(text, maxChars) {
  var pieces = [], rest = String(text || "").trim();
  while (rest.length > maxChars) {
    var windowText = rest.slice(0, maxChars + 1), cut = -1;
    [". ", "! ", "? ", "; ", ": ", ", "].some(function (mark) {
      var at = windowText.lastIndexOf(mark);
      if (at > maxChars * 0.4) { cut = at + 1; return true; }
      return false;
    });
    if (cut < 0) cut = windowText.lastIndexOf(" ");
    if (cut <= 0) cut = maxChars;
    pieces.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) pieces.push(rest);
  return pieces;
}

/* Group whole verses into chunks of at most maxChars. The psalm's
   title rides with the first chunk so the listener knows where
   they are. Every verse is kept, in order, exactly once. */
function chunkVerses(title, verses, maxChars) {
  var limit = maxChars || MAX_CHARS, chunks = [], current = "";
  function push(text) {
    splitLong(text, limit).forEach(function (piece) {
      if (current && (current + " " + piece).length > limit) {
        chunks.push(current); current = piece;
      } else {
        current = current ? current + " " + piece : piece;
      }
    });
  }
  if (title) push(String(title).trim().replace(/[.\s]+$/, "") + ".");
  (verses || []).forEach(function (verse) {
    var text = String(verse || "").trim();
    if (text) push(text);
  });
  if (current) chunks.push(current);
  return chunks;
}

/* A speaker with injectable speech pieces, so the one-at-a-time,
   chunk-by-chunk behaviour is testable outside a browser. */
function createSpeaker(env) {
  env = env || {};
  var synth = env.speechSynthesis ||
    (typeof root !== "undefined" ? root.speechSynthesis : null);
  var Utterance = env.SpeechSynthesisUtterance ||
    (typeof root !== "undefined" ? root.SpeechSynthesisUtterance : null);
  var setTimer = env.setInterval || (typeof setInterval !== "undefined" ? setInterval : null);
  var clearTimer = env.clearInterval || (typeof clearInterval !== "undefined" ? clearInterval : null);
  var current = null, generation = 0, timer = null;

  function supported() { return !!(synth && Utterance); }
  function isSpeaking() { return !!current; }
  function currentId() { return current ? current.id : null; }

  function stop(reason) {
    generation++;
    if (timer && clearTimer) { clearTimer(timer); timer = null; }
    var was = current;
    current = null;
    if (synth) {
      try {
        if (synth.speaking || synth.pending || synth.paused) synth.cancel();
      } catch (e) {}
    }
    if (was && was.onState) was.onState(false, reason || "stopped");
    return !!was;
  }

  function speak(id, title, verses, onState) {
    if (!supported()) return false;
    var chunks = chunkVerses(title, verses, MAX_CHARS);
    if (!chunks.length) return false;
    stop("replaced"); /* only one psalm speaking at a time */
    var gen = generation;
    var voice = null;
    try { voice = pickVoice(synth.getVoices()); } catch (e) {}
    var index = 0;
    current = {id: id, onState: onState || null, chunks: chunks.length};

    function finish(reason) {
      if (gen !== generation || !current || current.id !== id) return;
      stop(reason);
    }
    function speakNext() {
      if (gen !== generation || !current) return;
      if (index >= chunks.length) { finish("ended"); return; }
      var utter = new Utterance(chunks[index++]);
      if (voice) {
        utter.voice = voice;
        try { utter.lang = voice.lang || "en-US"; } catch (e) {}
      } else {
        try { utter.lang = "en-US"; } catch (e) {}
      }
      utter.rate = RATE;
      utter.pitch = PITCH;
      utter.onend = function () {
        if (gen === generation && current) speakNext();
      };
      utter.onerror = function (event) {
        /* A cancel we asked for arrives here too; the generation
           guard in finish() keeps it from touching a new reading. */
        if (event && (event.error === "interrupted" ||
                      event.error === "canceled")) return;
        finish("error");
      };
      try { synth.resume(); } catch (e) {}
      try { synth.speak(utter); }
      catch (e) { finish("error"); }
    }
    if (onState) onState(true, "started");
    speakNext();
    /* Some phones stall a long reading; a gentle resume keeps a
       long psalm going, as in Verse Finder. */
    if (setTimer) {
      timer = setTimer(function () {
        if (!current) {
          if (timer && clearTimer) { clearTimer(timer); timer = null; }
          return;
        }
        try { if (synth.speaking) synth.resume(); } catch (e) {}
      }, 4000);
    }
    return true;
  }

  return {supported: supported, speak: speak, stop: stop,
          isSpeaking: isSpeaking, currentId: currentId};
}

/* The full text of one psalm card, verse by verse, without the
   little verse numbers. */
function versesFromCard(card) {
  var verses = [];
  card.querySelectorAll(".fulltext .verse").forEach(function (p) {
    var text = "";
    p.childNodes.forEach(function (node) {
      if (node.nodeType === 3) text += node.textContent;
    });
    text = text.trim();
    if (text) verses.push(text);
  });
  return verses;
}

/* The spoken parts of one entry card (Beatitudes, Fruit, Armor,
   Holy Week), in page order: body, meaning, verse with its
   reference, reflection, prayer. The category label and the
   button row are not spoken; the title rides separately, as with
   a psalm. Whitespace is tidied so the verse and its reference
   do not run together. */
function partsFromCard(card) {
  var parts = [];
  [].slice.call(card.querySelectorAll("p, blockquote")).forEach(
    function (el) {
      var cls = String(el.className || "");
      if (/(^|\s)(label|card-actions)(\s|$)/.test(cls)) return;
      var text = String(el.textContent || "")
        .replace(/\s+/g, " ").trim()
        .replace(/\s*—\s*/g, " — ");
      if (text) parts.push(text);
    });
  return parts;
}

function init(doc, win) {
  doc = doc || root.document;
  win = win || root;
  if (!doc || !doc.querySelectorAll) return null;
  var speaker = createSpeaker({
    speechSynthesis: win.speechSynthesis,
    SpeechSynthesisUtterance: win.SpeechSynthesisUtterance
  });
  var status = doc.getElementById("readAloudStatus");
  var buttons = [].slice.call(
    doc.querySelectorAll("[data-read-psalm], [data-read-entry]"));
  var todayBtn = doc.getElementById("todayReadAloud");
  var todayLabel = (todayBtn &&
    todayBtn.getAttribute("data-today-label")) ||
    "▶ Hear today's psalm";
  function slugOf(btn) {
    return btn.getAttribute("data-read-psalm") ||
           btn.getAttribute("data-read-entry");
  }

  function say(text) { if (status) status.textContent = text; }
  function paint() {
    var active = speaker.currentId();
    buttons.forEach(function (btn) {
      var on = slugOf(btn) === active;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.textContent = on ? "■ Stop reading" : "▶ Read aloud";
    });
    if (todayBtn) {
      var link = doc.getElementById("todayLink");
      var slug = link ? String(link.getAttribute("href") || "").replace(/^#/, "") : "";
      var onToday = !!active && active === slug;
      todayBtn.setAttribute("aria-pressed", onToday ? "true" : "false");
      todayBtn.textContent = onToday ? "■ Stop reading" : todayLabel;
    }
  }

  if (!speaker.supported()) {
    buttons.concat(todayBtn ? [todayBtn] : []).forEach(function (btn) {
      btn.disabled = true;
      btn.title = "Read-aloud is not available in this browser";
    });
    say((status && status.getAttribute("data-unsupported-text")) ||
        "Read-aloud is not available in this browser; every psalm " +
        "is written out in full below to read.");
    return speaker;
  }
  /* Warm the voice list so a natural voice is ready on first tap;
     speak() still picks fresh each time in case it loaded late. */
  try { win.speechSynthesis.getVoices(); } catch (e) {}
  if (win.speechSynthesis &&
      typeof win.speechSynthesis.addEventListener === "function") {
    try {
      win.speechSynthesis.addEventListener("voiceschanged", function () {
        try { win.speechSynthesis.getVoices(); } catch (e) {}
      });
    } catch (e) {}
  }

  function toggleCard(card) {
    if (!card) return;
    if (speaker.currentId() === card.id) { speaker.stop(); return; }
    var heading = card.querySelector("h3");
    var title = heading ? heading.textContent.trim() : card.id;
    var isPsalm = !!card.querySelector(".fulltext .verse");
    speaker.speak(card.id, title,
      isPsalm ? versesFromCard(card) : partsFromCard(card),
      function (on, reason) {
        paint();
        if (on) say("Reading " + title + " aloud…");
        else if (reason === "ended") say(title + " finished.");
        else if (reason === "error")
          say("Sorry — read-aloud stopped in this browser.");
        else if (reason === "stopped") say("Reading stopped.");
      });
    paint();
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      toggleCard(doc.getElementById(slugOf(btn)));
    });
  });
  if (todayBtn) {
    todayBtn.addEventListener("click", function () {
      var link = doc.getElementById("todayLink");
      var slug = link ? String(link.getAttribute("href") || "").replace(/^#/, "") : "";
      toggleCard(doc.getElementById(slug));
    });
  }

  /* Stop on search / filter, and when leaving the page. */
  var q = doc.getElementById("q");
  if (q) q.addEventListener("input", function () { speaker.stop(); paint(); });
  doc.querySelectorAll(".cat, #favOnly").forEach(function (btn) {
    btn.addEventListener("click", function () { speaker.stop(); paint(); });
  });
  if (win.addEventListener) {
    win.addEventListener("pagehide", function () { speaker.stop(); });
    win.addEventListener("beforeunload", function () { speaker.stop(); });
  }
  paint();
  return speaker;
}

var api = {
  RATE: RATE, PITCH: PITCH, MAX_CHARS: MAX_CHARS,
  voiceScore: voiceScore, pickVoice: pickVoice,
  splitLong: splitLong, chunkVerses: chunkVerses,
  createSpeaker: createSpeaker, versesFromCard: versesFromCard,
  partsFromCard: partsFromCard, init: init
};
root.PsalmsReadAloud = api;
root.EntryReadAloud = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
if (root.document && root.document.querySelectorAll &&
    root.document.querySelector("[data-read-psalm], [data-read-entry]")) {
  if (root.document.readyState === "loading")
    root.document.addEventListener("DOMContentLoaded", function () { init(); });
  else init();
}
})(typeof window !== "undefined" ? window : globalThis);
