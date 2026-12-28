/* Verse Finder by voice — say how you feel instead of typing it.
   Uses the browser's own speech recognition (Web Speech API) where
   the browser offers it: tap "Say how you feel", speak, and the
   words fill the feeling box and the search runs, exactly as if
   they had been typed — crisis help included. Where recognition
   is not offered, the button is disabled with a plain note and
   typing works just as before.

   Privacy, plainly: Faith and Reflection never records, receives,
   or uploads your voice. Your browser handles the listening, and
   some browsers send speech to their own service to turn it into
   words. Nothing here sends audio anywhere. */
(function (root) {
"use strict";

var IDLE_LABEL = "🎙 Say how you feel";
var LISTENING_LABEL = "■ Listening… tap to stop";
var UNSUPPORTED_NOTE =
  "Voice search isn't available in this browser — typing works " +
  "just the same.";
var PRIVACY_NOTE =
  "Your browser handles the listening; Faith and Reflection " +
  "doesn't record or upload your voice. Some browsers send " +
  "speech to their own service to turn it into words.";

function recognitionCtor(win) {
  win = win || root;
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}
function supported(win) { return !!recognitionCtor(win); }

/* Friendly words for the errors a browser can hand back. An
   "aborted" error is usually our own stop, so it stays quiet. */
function errorMessage(code) {
  switch (code) {
    case "not-allowed":
    case "service-not-allowed":
      return "The microphone is blocked for this site. You can " +
        "allow it in your browser's site settings, or just type " +
        "how you feel.";
    case "no-speech":
      return "I didn't hear anything that time — tap and try " +
        "again, or type how you feel.";
    case "audio-capture":
      return "No microphone was found. Typing works just the same.";
    case "network":
      return "Voice search couldn't reach your browser's speech " +
        "service. Typing works just the same.";
    case "language-not-supported":
      return "Voice search isn't offered in this language here. " +
        "Typing works just the same.";
    case "aborted":
      return "";
    default:
      return "Voice search stopped just now. Typing works just " +
        "the same.";
  }
}

/* Wire one button + input pair. Options:
     button, input   the elements (required)
     status          element for plain status words (optional)
     onTranscript    called once with the final words; the caller
                     runs its usual search (crisis help included)
     onStart         called when listening begins (e.g. stop TTS)
     window          injectable, for tests
   Returns a controller {supported, isListening, stop}. */
function wire(opts) {
  opts = opts || {};
  var win = opts.window || root;
  var button = opts.button, input = opts.input, status = opts.status;
  var Ctor = recognitionCtor(win);
  var rec = null, listening = false, delivered = false;

  function say(text) { if (status) status.textContent = text; }
  function paint() {
    if (!button) return;
    button.textContent = listening ? LISTENING_LABEL : IDLE_LABEL;
    button.setAttribute("aria-pressed", listening ? "true" : "false");
  }
  function finish(message) {
    listening = false;
    rec = null;
    paint();
    if (message) say(message);
  }
  function stop() {
    if (!rec) { listening = false; paint(); return; }
    var current = rec;
    /* Mark finished first: abort() can fire error/end events
       synchronously in some browsers, and they must not
       overwrite the words we are about to leave standing. */
    finish("");
    try { if (current.abort) current.abort(); else current.stop(); }
    catch (e) {}
  }

  if (!Ctor) {
    if (button) {
      button.disabled = true;
      button.title = UNSUPPORTED_NOTE;
      button.textContent = IDLE_LABEL;
      button.setAttribute("aria-pressed", "false");
    }
    say(UNSUPPORTED_NOTE);
    return {supported: false,
            isListening: function () { return false; },
            stop: function () {}};
  }

  if (button) {
    button.disabled = false;
    button.removeAttribute("title");
    paint();
    button.addEventListener("click", function () {
      if (listening) { stop(); say("Listening stopped."); return; }
      start();
    });
  }

  function start() {
    delivered = false;
    try {
      rec = new Ctor();
    } catch (e) {
      finish(errorMessage(""));
      return;
    }
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    try { rec.maxAlternatives = 1; } catch (e) {}

    rec.onresult = function (event) {
      var interim = "", finalText = "";
      var results = (event && event.results) || [];
      for (var i = 0; i < results.length; i++) {
        var alt = results[i] && results[i][0];
        var text = alt ? String(alt.transcript || "") : "";
        if (results[i] && results[i].isFinal) finalText += text;
        else interim += text;
      }
      var words = (finalText || interim).trim();
      if (words && input) input.value = words;
      if (finalText.trim() && !delivered) {
        delivered = true;
        var spoken = finalText.trim();
        if (input) input.value = spoken;
        say("Heard: “" + spoken + "”");
        if (opts.onTranscript) opts.onTranscript(spoken);
      }
    };
    rec.onerror = function (event) {
      if (!listening) return; /* our own stop already settled it */
      finish(errorMessage(event && event.error));
    };
    rec.onend = function () {
      if (!listening) return;
      finish(delivered ? "" :
        "Listening ended — tap to try again, or type how you feel.");
    };

    listening = true;
    paint();
    say("Listening… say how you feel.");
    if (opts.onStart) opts.onStart();
    try {
      rec.start();
    } catch (e) {
      finish(errorMessage(""));
    }
  }

  if (win.addEventListener)
    win.addEventListener("pagehide", stop);

  return {supported: true,
          isListening: function () { return listening; },
          stop: stop};
}

var api = {
  IDLE_LABEL: IDLE_LABEL, LISTENING_LABEL: LISTENING_LABEL,
  UNSUPPORTED_NOTE: UNSUPPORTED_NOTE, PRIVACY_NOTE: PRIVACY_NOTE,
  recognitionCtor: recognitionCtor, supported: supported,
  errorMessage: errorMessage, wire: wire
};
root.VerseFinderVoice = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
