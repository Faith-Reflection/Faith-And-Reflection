/* Verse Finder verse image — turn a found verse into a quiet
   cream/brown/gold picture to share. Drawn entirely on the
   visitor's own device with canvas; nothing is uploaded and no
   account is needed. Two sizes: wide 1200x630 (Facebook) and
   square 1080x1080. Shared by verse-finder.html and the side
   panel; each loads this file only when "Make image" is tapped,
   so ordinary page loads are not slowed down. */
(function (root) {
"use strict";

var LAYOUTS = {
  wide:   {name: "wide",   width: 1200, height: 630,
           margin: 56, padX: 110, verseTop: 168, verseBottom: 438,
           startSize: 52, minSize: 26, refSize: 34},
  square: {name: "square", width: 1080, height: 1080,
           margin: 56, padX: 110, verseTop: 300, verseBottom: 820,
           startSize: 58, minSize: 28, refSize: 38}
};
var COLORS = {
  cream: "#fcfaf6", card: "#fffdf8", ink: "#3b2d1e",
  brown: "#5a4632", gold: "#b8862b", deepGold: "#7a5c14",
  line: "#e3d5bd", tan: "#f0e4cf"
};
var SERIF = "Georgia, 'Times New Roman', serif";

function layoutFor(name) { return LAYOUTS[name] || LAYOUTS.wide; }

/* Greedy word wrap against a canvas-like measure function, so the
   same code is testable outside a browser. A single word wider
   than the line is left whole on its own line rather than cut. */
function wrapText(measure, text, maxWidth) {
  var words = String(text == null ? "" : text).trim().split(/\s+/).filter(Boolean);
  var lines = [], line = "";
  words.forEach(function (word) {
    var trial = line ? line + " " + word : word;
    if (line && measure(trial) > maxWidth) { lines.push(line); line = word; }
    else line = trial;
  });
  if (line) lines.push(line);
  return lines;
}

/* Largest size (down to minSize) whose wrapped lines fit the box.
   If even minSize overflows — a very long verse — the lines are
   trimmed to the box and the last one ends with an ellipsis, so
   the picture never spills past its border. */
function fitVerse(measureAt, text, maxWidth, maxHeight, startSize, minSize) {
  var size, lines, lineHeight;
  for (size = startSize; size >= minSize; size -= 2) {
    lineHeight = Math.round(size * 1.42);
    lines = wrapText(function (t) { return measureAt(t, size); }, text, maxWidth);
    if (lines.length * lineHeight <= maxHeight)
      return {fontSize: size, lineHeight: lineHeight, lines: lines, truncated: false};
  }
  size = minSize;
  lineHeight = Math.round(size * 1.42);
  lines = wrapText(function (t) { return measureAt(t, size); }, text, maxWidth);
  var maxLines = Math.max(1, Math.floor(maxHeight / lineHeight));
  var truncated = lines.length > maxLines;
  if (truncated) {
    lines = lines.slice(0, maxLines);
    var last = lines[maxLines - 1];
    while (last && measureAt(last + "…", size) > maxWidth)
      last = last.replace(/\s*\S+$/, "");
    lines[maxLines - 1] = last + "…";
  }
  return {fontSize: size, lineHeight: lineHeight, lines: lines, truncated: truncated};
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/* Draw the verse picture onto a canvas (real or mock). Returns the
   layout facts, including whether the verse had to be trimmed. */
function drawVerseImage(canvas, ref, text, layoutName) {
  var L = layoutFor(layoutName);
  canvas.width = L.width;
  canvas.height = L.height;
  var ctx = canvas.getContext("2d");
  var cx = L.width / 2;

  ctx.fillStyle = COLORS.cream;
  ctx.fillRect(0, 0, L.width, L.height);
  /* quiet sunrise glow behind the card, echoing the site hero */
  var glow = ctx.createRadialGradient(cx, L.height * 1.05, 60, cx, L.height * 1.05, L.width * 0.75);
  glow.addColorStop(0, "rgba(184,134,43,0.28)");
  glow.addColorStop(1, "rgba(184,134,43,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, L.width, L.height);

  ctx.fillStyle = COLORS.card;
  roundRect(ctx, L.margin, L.margin, L.width - L.margin * 2, L.height - L.margin * 2, 28);
  ctx.fill();
  ctx.strokeStyle = COLORS.line;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 1.5;
  roundRect(ctx, L.margin + 14, L.margin + 14,
            L.width - (L.margin + 14) * 2, L.height - (L.margin + 14) * 2, 20);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  var headY = L.margin + (L.name === "square" ? 96 : 62);
  /* small cross drawn with lines, so it never depends on a font
     having the ✝ character */
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, headY - 16); ctx.lineTo(cx, headY + 16);
  ctx.moveTo(cx - 10, headY - 5); ctx.lineTo(cx + 10, headY - 5);
  ctx.stroke();
  ctx.fillStyle = COLORS.brown;
  ctx.font = "700 " + (L.name === "square" ? 27 : 24) + "px " + SERIF;
  try { ctx.letterSpacing = "6px"; } catch (e) {}
  ctx.fillText("FAITH AND REFLECTION", cx, headY + (L.name === "square" ? 58 : 48));
  try { ctx.letterSpacing = "0px"; } catch (e) {}

  var maxWidth = L.width - L.padX * 2;
  var fit = fitVerse(function (t, size) {
    ctx.font = "italic " + size + "px " + SERIF;
    return ctx.measureText(t).width;
  }, "“" + String(text || "").trim() + "”",
     maxWidth, L.verseBottom - L.verseTop, L.startSize, L.minSize);

  ctx.fillStyle = COLORS.ink;
  ctx.font = "italic " + fit.fontSize + "px " + SERIF;
  var blockH = fit.lines.length * fit.lineHeight;
  var y = L.verseTop + (L.verseBottom - L.verseTop - blockH) / 2 + fit.lineHeight / 2;
  fit.lines.forEach(function (line) { ctx.fillText(line, cx, y); y += fit.lineHeight; });

  var refY = L.verseBottom + (L.name === "square" ? 78 : 52);
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 70, refY - (L.name === "square" ? 44 : 36));
  ctx.lineTo(cx + 70, refY - (L.name === "square" ? 44 : 36));
  ctx.stroke();
  ctx.fillStyle = COLORS.deepGold;
  ctx.font = "700 " + L.refSize + "px " + SERIF;
  ctx.fillText("— " + String(ref || "").trim(), cx, refY);

  ctx.fillStyle = COLORS.brown;
  ctx.font = (L.name === "square" ? 26 : 23) + "px " + SERIF;
  ctx.fillText("faithandreflection.com", cx, L.height - L.margin - (L.name === "square" ? 52 : 40));

  return {layout: L.name, width: L.width, height: L.height,
          fontSize: fit.fontSize, lines: fit.lines.length,
          truncated: fit.truncated};
}

function fileName(ref, layoutName) {
  var slug = String(ref || "verse").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "verse";
  return slug + "-" + layoutFor(layoutName).name + ".png";
}

function canvasBlob(canvas) {
  return new Promise(function (resolve, reject) {
    if (canvas.toBlob) {
      canvas.toBlob(function (blob) {
        if (blob) resolve(blob); else reject(new Error("no blob"));
      }, "image/png");
    } else if (canvas.toDataURL) {
      try {
        var parts = canvas.toDataURL("image/png").split(",");
        var bin = atob(parts[1]), bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        resolve(new Blob([bytes], {type: "image/png"}));
      } catch (e) { reject(e); }
    } else reject(new Error("canvas unsupported"));
  });
}

function makeFile(ref, text, layoutName, doc) {
  var canvas = (doc || root.document).createElement("canvas");
  var info = drawVerseImage(canvas, ref, text, layoutName);
  return canvasBlob(canvas).then(function (blob) {
    var name = fileName(ref, layoutName);
    var file = null;
    try { file = new File([blob], name, {type: "image/png"}); } catch (e) {}
    return {blob: blob, file: file, name: name, info: info};
  });
}

function downloadBlob(blob, name, doc) {
  var d = doc || root.document;
  var url = URL.createObjectURL(blob);
  var a = d.createElement("a");
  a.href = url;
  a.download = name;
  d.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
}

/* Share sheet with the PNG file where the browser supports it;
   otherwise download. Cancelling the share sheet downloads
   nothing. Returns "shared" | "downloaded" | "cancelled". */
function shareOrDownload(ref, text, layoutName, env) {
  env = env || {};
  var nav = env.navigator || root.navigator;
  return makeFile(ref, text, layoutName, env.document).then(function (made) {
    var canShare = !!(made.file && nav && nav.share && nav.canShare &&
                      nav.canShare({files: [made.file]}));
    if (!canShare) {
      (env.download || downloadBlob)(made.blob, made.name, env.document);
      return "downloaded";
    }
    return nav.share({
      files: [made.file],
      title: ref + " — Faith and Reflection",
      text: "“" + text + "” — " + ref +
            "\nFaith and Reflection · https://faithandreflection.com/verse-finder.html"
    }).then(function () { return "shared"; }, function (err) {
      if (err && err.name === "AbortError") return "cancelled";
      (env.download || downloadBlob)(made.blob, made.name, env.document);
      return "downloaded";
    });
  });
}

function canShareFiles(nav) {
  nav = nav || root.navigator;
  if (!nav || !nav.share || !nav.canShare) return false;
  try {
    return nav.canShare({files: [new File(["x"], "verse.png", {type: "image/png"})]});
  } catch (e) { return false; }
}

/* --- preview controls, shared by page and panel --- */
var styleInjected = false;
function injectStyle(doc) {
  if (styleInjected) return;
  styleInjected = true;
  var style = doc.createElement("style");
  style.textContent =
    ".vf-img-box{box-sizing:border-box;max-width:100%;margin-top:12px;padding:14px;" +
    "border:1px solid var(--line,#e3d5bd);" +
    "border-radius:12px;background:var(--tan,#f0e4cf);color:var(--ink,#3b2d1e)}" +
    ".vf-img-box img{display:block;width:100%;max-width:100%;height:auto;margin:0 auto;" +
    "border-radius:8px;" +
    "border:1px solid var(--line,#e3d5bd);background:#fcfaf6}" +
    ".vf-img-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}" +
    ".vf-img-btn{min-height:44px;border-radius:999px;border:1px solid var(--line,#e3d5bd);" +
    "background:transparent;color:#7a5c14;font-family:inherit;font-size:13.5px;" +
    "font-weight:700;padding:8px 16px;cursor:pointer}" +
    ".vf-img-btn[aria-pressed=\"true\"]{background:#7a5c14;color:#fff;border-color:#7a5c14}" +
    ".vf-img-btn:hover,.vf-img-btn:focus-visible{outline:2px solid var(--gold2,#b8862b);outline-offset:2px}" +
    ".vf-img-status{font-size:13px;font-weight:600}" +
    "@media (prefers-color-scheme: dark){.vf-img-btn{color:#e8c87a}" +
    ".vf-img-btn[aria-pressed=\"true\"]{background:#e8c87a;color:#2a2113;border-color:#e8c87a}}";
  doc.head.appendChild(style);
}

/* Toggle the preview box under the result actions. `verse` is
   {ref, text}; `button` is the Make image button that owns the
   box (aria-expanded is kept in step). */
function toggle(box, button, verse) {
  var doc = box.ownerDocument || root.document;
  if (!box.hidden && box.getAttribute("data-ref") === verse.ref) {
    box.hidden = true;
    button.setAttribute("aria-expanded", "false");
    button.textContent = "Make image";
    return Promise.resolve("closed");
  }
  injectStyle(doc);
  /* The preview styles key off this class; add it here so a caller
     that forgets it cannot show the full-size PNG overflowing a
     phone screen (Daily Verse Card, Dec 28, 2026). */
  if (box.classList) box.classList.add("vf-img-box");
  box.hidden = false;
  box.setAttribute("data-ref", verse.ref);
  button.setAttribute("aria-expanded", "true");
  button.textContent = "Hide image";
  var layout = box.getAttribute("data-layout") || "wide";
  var shareBtn = canShareFiles()
    ? '<button type="button" class="vf-img-btn" data-img-share>Share image</button>' : "";
  box.innerHTML =
    '<img data-img-preview alt="">' +
    '<div class="vf-img-row" role="group" aria-label="Image size">' +
    '<button type="button" class="vf-img-btn" data-img-layout="wide" aria-pressed="' +
      (layout === "wide") + '">Wide — Facebook</button>' +
    '<button type="button" class="vf-img-btn" data-img-layout="square" aria-pressed="' +
      (layout === "square") + '">Square</button>' +
    '<button type="button" class="vf-img-btn" data-img-download>Download PNG</button>' +
    shareBtn +
    '<span class="vf-img-status" data-img-status aria-live="polite"></span></div>';
  var img = box.querySelector("[data-img-preview]");
  var status = box.querySelector("[data-img-status]");
  img.alt = "Verse image: “" + verse.text + "” — " + verse.ref;
  var objectUrl = null;

  function render() {
    status.textContent = "Making your image…";
    return makeFile(verse.ref, verse.text, layout, doc).then(function (made) {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl = URL.createObjectURL(made.blob);
      img.src = objectUrl;
      box._made = made;
      status.textContent = made.info.truncated
        ? "Image ready — this long verse was trimmed to fit."
        : "Image ready.";
      return made;
    }).catch(function () {
      status.textContent = "Sorry — the image could not be made in this browser.";
    });
  }
  box.querySelectorAll("[data-img-layout]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      layout = btn.getAttribute("data-img-layout");
      box.setAttribute("data-layout", layout);
      box.querySelectorAll("[data-img-layout]").forEach(function (b) {
        b.setAttribute("aria-pressed",
          b.getAttribute("data-img-layout") === layout ? "true" : "false");
      });
      render();
    });
  });
  box.querySelector("[data-img-download]").addEventListener("click", function () {
    var ready = box._made && box._made.info.layout === layout
      ? Promise.resolve(box._made) : render();
    ready.then(function (made) {
      if (!made) return;
      downloadBlob(made.blob, made.name, doc);
      status.textContent = "Downloaded — ready to post.";
    });
  });
  var share = box.querySelector("[data-img-share]");
  if (share) share.addEventListener("click", function () {
    shareOrDownload(verse.ref, verse.text, layout).then(function (how) {
      status.textContent = how === "shared" ? "Shared."
        : how === "cancelled" ? "" : "Downloaded — ready to post.";
    }).catch(function () {
      status.textContent = "Sorry — sharing did not work in this browser.";
    });
  });
  return render().then(function () { return "open"; });
}

var api = {
  LAYOUTS: LAYOUTS,
  layoutFor: layoutFor,
  wrapText: wrapText,
  fitVerse: fitVerse,
  drawVerseImage: drawVerseImage,
  fileName: fileName,
  makeFile: makeFile,
  downloadBlob: downloadBlob,
  shareOrDownload: shareOrDownload,
  canShareFiles: canShareFiles,
  toggle: toggle
};
root.VerseFinderImage = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
