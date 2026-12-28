/* Daily share card — today's name, parable, or miracle as a quiet
   cream/brown/gold picture to share, drawn entirely on the
   visitor's own device with canvas; nothing is uploaded and no
   account is needed. Two sizes: wide 1200x630 (Facebook) and
   square 1080x1080. Every card carries FAITH AND REFLECTION and
   faithandreflection.com, and the share text links back to the
   entry on its own page. The preview always fits the phone whole
   (the Daily Verse Card lesson: a boxed, max-width image). */
(function (root) {
"use strict";

var LAYOUTS = {
  wide:   {name: "wide",   width: 1200, height: 630, margin: 52,
           padX: 120, titleSize: 56, titleMin: 34, subSize: 30,
           verseSize: 38, verseMin: 24, refSize: 30},
  square: {name: "square", width: 1080, height: 1080, margin: 56,
           padX: 110, titleSize: 64, titleMin: 38, subSize: 34,
           verseSize: 44, verseMin: 27, refSize: 34}
};
var COLORS = {
  cream: "#fcfaf6", card: "#fffdf8", ink: "#3b2d1e",
  brown: "#5a4632", gold: "#b8862b", deepGold: "#7a5c14",
  line: "#e3d5bd", tan: "#f0e4cf"
};
var SERIF = "Georgia, 'Times New Roman', serif";
var SITE = "faithandreflection.com";

function layoutFor(name) { return LAYOUTS[name] || LAYOUTS.wide; }

/* Greedy word wrap against a canvas-like measure function, so the
   same code is testable outside a browser. */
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

/* Largest size (down to minSize) whose wrapped lines fit the box;
   a still-too-long text is trimmed with an ellipsis so the card
   never spills past its border. */
function fitText(measureAt, text, maxWidth, maxHeight, startSize, minSize) {
  var size, lines, lineHeight;
  for (size = startSize; size >= minSize; size -= 2) {
    lineHeight = Math.round(size * 1.32);
    lines = wrapText(function (t) { return measureAt(t, size); }, text, maxWidth);
    if (lines.length * lineHeight <= maxHeight)
      return {fontSize: size, lineHeight: lineHeight, lines: lines, truncated: false};
  }
  size = minSize;
  lineHeight = Math.round(size * 1.32);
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

/* entry: {kicker, title, subtitle, verse, ref, pageUrl, slug,
   fileBase, shareText}. Draws onto a canvas (real or mock) and
   returns the layout facts. */
function drawDailyCard(canvas, entry, layoutName) {
  var L = layoutFor(layoutName);
  entry = entry || {};
  canvas.width = L.width;
  canvas.height = L.height;
  var ctx = canvas.getContext("2d");
  var cx = L.width / 2;
  var square = L.name === "square";

  ctx.fillStyle = COLORS.cream;
  ctx.fillRect(0, 0, L.width, L.height);
  /* quiet sunrise glow behind the card, echoing the site hero */
  var glow = ctx.createRadialGradient(cx, L.height * 1.05, 60,
                                      cx, L.height * 1.05, L.width * 0.75);
  glow.addColorStop(0, "rgba(184,134,43,0.28)");
  glow.addColorStop(1, "rgba(184,134,43,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, L.width, L.height);

  ctx.fillStyle = COLORS.card;
  roundRect(ctx, L.margin, L.margin,
            L.width - L.margin * 2, L.height - L.margin * 2, 28);
  ctx.fill();
  ctx.strokeStyle = COLORS.line;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 1.5;
  roundRect(ctx, L.margin + 14, L.margin + 14,
            L.width - (L.margin + 14) * 2,
            L.height - (L.margin + 14) * 2, 20);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  var maxWidth = L.width - L.padX * 2;

  /* brand head: small cross drawn with lines, then the name */
  var headY = L.margin + (square ? 92 : 58);
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, headY - 16); ctx.lineTo(cx, headY + 16);
  ctx.moveTo(cx - 10, headY - 5); ctx.lineTo(cx + 10, headY - 5);
  ctx.stroke();
  ctx.fillStyle = COLORS.brown;
  ctx.font = "700 " + (square ? 27 : 24) + "px " + SERIF;
  try { ctx.letterSpacing = "6px"; } catch (e) {}
  ctx.fillText("FAITH AND REFLECTION", cx, headY + (square ? 56 : 46));
  try { ctx.letterSpacing = "0px"; } catch (e) {}

  var y = headY + (square ? 118 : 92);
  if (entry.kicker) {
    ctx.fillStyle = COLORS.deepGold;
    ctx.font = "700 " + (square ? 25 : 22) + "px " + SERIF;
    try { ctx.letterSpacing = "4px"; } catch (e) {}
    ctx.fillText(String(entry.kicker).toUpperCase(), cx, y);
    try { ctx.letterSpacing = "0px"; } catch (e) {}
    y += square ? 58 : 46;
  }

  /* title, fitted to at most two lines */
  var titleFit = fitText(function (t, size) {
    ctx.font = "700 " + size + "px " + SERIF;
    return ctx.measureText(t).width;
  }, String(entry.title || "").trim(), maxWidth,
     Math.round(L.titleSize * 1.32) * 2, L.titleSize, L.titleMin);
  ctx.fillStyle = COLORS.ink;
  ctx.font = "700 " + titleFit.fontSize + "px " + SERIF;
  titleFit.lines.forEach(function (line) {
    ctx.fillText(line, cx, y + titleFit.lineHeight / 2);
    y += titleFit.lineHeight;
  });
  y += square ? 14 : 8;

  if (entry.subtitle) {
    var subFit = fitText(function (t, size) {
      ctx.font = "italic " + size + "px " + SERIF;
      return ctx.measureText(t).width;
    }, String(entry.subtitle).trim(), maxWidth,
       Math.round(L.subSize * 1.32) * 2, L.subSize, 22);
    ctx.fillStyle = COLORS.brown;
    ctx.font = "italic " + subFit.fontSize + "px " + SERIF;
    subFit.lines.forEach(function (line) {
      ctx.fillText(line, cx, y + subFit.lineHeight / 2);
      y += subFit.lineHeight;
    });
    y += square ? 26 : 16;
  }

  /* gold rule, then the verse in the space that remains */
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 70, y); ctx.lineTo(cx + 70, y);
  ctx.stroke();
  y += square ? 34 : 24;

  var refY = L.height - L.margin - (square ? 118 : 86);
  var verseBottom = refY - (square ? 52 : 40);
  var verseFit = fitText(function (t, size) {
    ctx.font = "italic " + size + "px " + SERIF;
    return ctx.measureText(t).width;
  }, "“" + String(entry.verse || "").trim() + "”",
     maxWidth, Math.max(40, verseBottom - y), L.verseSize, L.verseMin);
  ctx.fillStyle = COLORS.ink;
  ctx.font = "italic " + verseFit.fontSize + "px " + SERIF;
  var blockH = verseFit.lines.length * verseFit.lineHeight;
  var vy = y + Math.max(0, (verseBottom - y - blockH) / 2) +
           verseFit.lineHeight / 2;
  verseFit.lines.forEach(function (line) {
    ctx.fillText(line, cx, vy); vy += verseFit.lineHeight;
  });

  ctx.fillStyle = COLORS.deepGold;
  ctx.font = "700 " + L.refSize + "px " + SERIF;
  ctx.fillText("— " + String(entry.ref || "").trim(), cx, refY);

  ctx.fillStyle = COLORS.brown;
  ctx.font = (square ? 26 : 23) + "px " + SERIF;
  ctx.fillText(SITE, cx, L.height - L.margin - (square ? 52 : 40));

  return {layout: L.name, width: L.width, height: L.height,
          titleLines: titleFit.lines.length,
          verseLines: verseFit.lines.length,
          truncated: titleFit.truncated || verseFit.truncated};
}

function fileName(entry, layoutName) {
  var base = String((entry && (entry.fileBase || entry.slug || entry.title)) ||
                    "daily-card").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "daily-card";
  return base + "-" + layoutFor(layoutName).name + ".png";
}

/* The words that travel with the picture, linking back to the
   entry on its own page. */
function shareText(entry) {
  entry = entry || {};
  if (entry.shareText) return entry.shareText;
  var head = String(entry.title || "").trim();
  if (entry.subtitle) head += " — " + String(entry.subtitle).trim();
  var url = String(entry.pageUrl || "https://" + SITE + "/");
  if (entry.slug) url += "#" + entry.slug;
  return head + "\n“" + String(entry.verse || "").trim() + "” — " +
         String(entry.ref || "").trim() + "\n" + url;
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

function makeFile(entry, layoutName, doc) {
  var canvas = (doc || root.document).createElement("canvas");
  var info = drawDailyCard(canvas, entry, layoutName);
  return canvasBlob(canvas).then(function (blob) {
    var name = fileName(entry, layoutName);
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
   otherwise download. Cancelling downloads nothing.
   Returns "shared" | "downloaded" | "cancelled". */
function shareOrDownload(entry, layoutName, env) {
  env = env || {};
  var nav = env.navigator || root.navigator;
  return makeFile(entry, layoutName, env.document).then(function (made) {
    var canShare = !!(made.file && nav && nav.share && nav.canShare &&
                      nav.canShare({files: [made.file]}));
    if (!canShare) {
      (env.download || downloadBlob)(made.blob, made.name, env.document);
      return "downloaded";
    }
    return nav.share({
      files: [made.file],
      title: String(entry.title || "Faith and Reflection") +
             " — Faith and Reflection",
      text: shareText(entry)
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
    return nav.canShare({files: [new File(["x"], "card.png",
                                           {type: "image/png"})]});
  } catch (e) { return false; }
}

/* --- preview controls --- */
var styleInjected = false;
function injectStyle(doc) {
  if (styleInjected) return;
  styleInjected = true;
  var style = doc.createElement("style");
  /* The preview fits the phone whole: boxed, border-box, and the
     image capped at the box width with its height following. */
  style.textContent =
    ".daily-card-box,.vf-img-box{box-sizing:border-box;max-width:100%;" +
    "margin-top:12px;padding:14px;border:1px solid var(--line,#e3d5bd);" +
    "border-radius:12px;background:var(--tan,#f0e4cf);" +
    "color:var(--ink,#3b2d1e)}" +
    ".daily-card-box img,.vf-img-box img{display:block;width:100%;" +
    "max-width:100%;height:auto;margin:0 auto;border-radius:8px;" +
    "border:1px solid var(--line,#e3d5bd);background:#fcfaf6}" +
    ".daily-card-row{display:flex;flex-wrap:wrap;gap:8px;" +
    "align-items:center;justify-content:center;margin-top:12px}" +
    ".daily-card-status{font-size:13px;font-weight:600}";
  doc.head.appendChild(style);
}

/* Toggle the preview box under today's entry. `button` is the
   Make-card button that owns the box (aria-expanded kept in step,
   its label restored from data-open-label / data-close-label). */
function toggle(box, button, entry) {
  var doc = box.ownerDocument || root.document;
  var key = String(entry.pageUrl || "") + "#" + String(entry.slug || "");
  var openLabel = button.getAttribute("data-open-label") ||
                  "Make today's share card";
  var closeLabel = button.getAttribute("data-close-label") || "Hide card";
  if (!box.hidden && box.getAttribute("data-card-key") === key) {
    box.hidden = true;
    button.setAttribute("aria-expanded", "false");
    button.textContent = openLabel;
    return Promise.resolve("closed");
  }
  injectStyle(doc);
  if (box.classList) {
    box.classList.add("daily-card-box");
    box.classList.add("vf-img-box");
  }
  box.hidden = false;
  box.setAttribute("data-card-key", key);
  button.setAttribute("aria-expanded", "true");
  button.textContent = closeLabel;
  var layout = box.getAttribute("data-layout") || "wide";
  var shareBtn = canShareFiles()
    ? '<button type="button" class="chip daily-card-btn" data-card-share>Share card</button>' : "";
  box.innerHTML =
    '<img data-card-preview alt="">' +
    '<div class="daily-card-row" role="group" aria-label="Card size">' +
    '<button type="button" class="chip daily-card-btn" data-card-layout="wide" aria-pressed="' +
      (layout === "wide") + '">Wide — Facebook</button>' +
    '<button type="button" class="chip daily-card-btn" data-card-layout="square" aria-pressed="' +
      (layout === "square") + '">Square</button>' +
    '<button type="button" class="chip daily-card-btn" data-card-download>Download PNG</button>' +
    shareBtn +
    '<span class="daily-card-status" data-card-status aria-live="polite"></span></div>';
  var img = box.querySelector("[data-card-preview]");
  var status = box.querySelector("[data-card-status]");
  img.alt = "Share card: " + entry.title + " — “" + entry.verse +
            "” " + entry.ref + ", Faith and Reflection";
  var objectUrl = null;

  function render() {
    status.textContent = "Making your card…";
    return makeFile(entry, layout, doc).then(function (made) {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl = URL.createObjectURL(made.blob);
      img.src = objectUrl;
      box._made = made;
      status.textContent = made.info.truncated
        ? "Card ready — the verse was trimmed a little to fit."
        : "Card ready.";
      return made;
    }).catch(function () {
      status.textContent = "Sorry — the card could not be made in this browser.";
    });
  }
  box.querySelectorAll("[data-card-layout]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      layout = btn.getAttribute("data-card-layout");
      box.setAttribute("data-layout", layout);
      box.querySelectorAll("[data-card-layout]").forEach(function (b) {
        b.setAttribute("aria-pressed",
          b.getAttribute("data-card-layout") === layout ? "true" : "false");
      });
      render();
    });
  });
  box.querySelector("[data-card-download]").addEventListener("click", function () {
    var ready = box._made && box._made.info.layout === layout
      ? Promise.resolve(box._made) : render();
    ready.then(function (made) {
      if (!made) return;
      downloadBlob(made.blob, made.name, doc);
      status.textContent = "Downloaded — ready to post.";
    });
  });
  var share = box.querySelector("[data-card-share]");
  if (share) share.addEventListener("click", function () {
    shareOrDownload(entry, layout).then(function (how) {
      status.textContent = how === "shared" ? "Shared."
        : how === "cancelled" ? "" : "Downloaded — ready to post.";
    }).catch(function () {
      status.textContent = "Sorry — sharing did not work in this browser.";
    });
  });
  return render().then(function () { return "open"; });
}

var api = {
  LAYOUTS: LAYOUTS, layoutFor: layoutFor,
  wrapText: wrapText, fitText: fitText,
  drawDailyCard: drawDailyCard, fileName: fileName,
  shareText: shareText, makeFile: makeFile,
  downloadBlob: downloadBlob, shareOrDownload: shareOrDownload,
  canShareFiles: canShareFiles, toggle: toggle
};
root.DailyShareCard = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
