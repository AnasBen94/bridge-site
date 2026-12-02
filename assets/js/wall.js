/* Mur d'assistant — portage en JavaScript natif, aux couleurs de Bridge, du composant
   « Assistant Wall » de Louis Studios (https://studios.lou15.com/?ref=21st-code).
   Un mur décalé de cartes en verre dépoli : toutes les quelques secondes, le mur passe
   le centre à la carte suivante, avec un flou de mouvement vertical qui se résout en
   texte net quand la carte se pose. Unités : « px de scène » (scène de 864 px de haut),
   mises à l'échelle de la hauteur du composant.
   Utilisation : <div class="aw" data-aw data-placeholder="…" data-badge="…" data-interval="10">
                   <ul class="aw-src" hidden><li>Ligne 1<br>Ligne 2</li>…</ul></div>
   Messages : premier tiers = colonne centrale, deuxième tiers = colonnes de droite, dernier tiers = gauche. */
(function () {
  "use strict"
  if (typeof document === "undefined") return

  // ---------- géométrie mesurée (px de scène) ----------
  var STAGE_H = 864, CW = 379, CH = 433, RAD = 22, COLP = 454, ROWP = 515, ODD = -ROWP / 2
  var BADGE_PX = 13, BADGE_MAX_W = 58, GPAD = 600, CY = 1

  // ---------- mouvement de passage mesuré (images de référence à 30 i/s) ----------
  var A_T = [0, 0.1, 0.2, 0.2, 0.3, 0.5, 0.8, 1, 1.2, 1.5, 1.8, 2, 2.3, 2.7, 3.1, 3.5, 3.9, 4.4, 4.9, 5.4, 5.9, 6.6, 7.3, 8.1, 8.9, 9.9, 10.9, 11.9, 12.8, 13.9, 15, 16.4, 17.7, 19.4, 21, 22.4, 23.8, 24.6, 25.5, 25.8, 26]
  var F_T = [0, -3.8, -8.7, -16.1, -27, -41, -59, -80.6, -106.2, -134.4, -163.8, -193.8, -223, -251.8, -278.2, -302.3, -324, -343.9, -362.5, -379.5, -395, -409.4, -422.5, -434.3, -444.4, -453.2, -460.8, -467.5, -473.2, -478, -482, -485.2, -487.8, -489.7, -490.8, -491.3]
  var S_T = [0, -0.3, -0.5, -0.8, -1, -1.4, -1.8, -2.3, -2.8, -3.4, -3.9, -4.6, -5.2, -5.9, -6.6, -7.4, -8.1, -8.9, -9.7, -10.5, -11.3, -12.1, -12.9, -13.7, -14.5, -15.3, -16.1, -16.8, -17.5, -18.3, -19.1, -19.8, -20.5, -21.3, -22, -22.6, -23.3, -24, -24.6, -25.3, -25.9, -26.5, -27.1, -27.7, -28.3, -28.8, -29.4, -29.9, -30.5, -30.9, -31.5, -31.9, -32.4, -32.8, -33.3, -33.6, -34, -34.4, -34.7, -35.1, -35.4, -35.7, -36.1, -36.4, -36.7, -37, -37.3, -37.6, -37.9, -38.1, -38.4, -38.7, -39, -39.2, -39.5, -39.7, -40, -40.2, -40.4, -40.7, -40.9, -41.1, -41.3, -41.5, -41.8, -42, -42.2, -42.4, -42.5, -42.7, -42.9, -43.1, -43.3, -43.5, -43.6, -43.8, -44, -44.1, -44.3, -44.4, -44.6, -44.8, -44.9, -45, -45.2, -45.3, -45.5, -45.6, -45.7, -45.9, -46, -46.1, -46.2, -46.4, -46.5, -46.6, -46.7, -46.8, -46.9, -47, -47.1, -47.2, -47.3, -47.4, -47.5, -47.6, -47.7, -47.8, -47.9, -48, -48.1, -48.1, -48.2, -48.3, -48.4, -48.5, -48.5, -48.6, -48.7, -48.8, -48.8, -48.9, -49, -49, -49.1, -49.2, -49.2, -49.3, -49.3, -49.4, -49.4, -49.5, -49.5, -49.6, -49.7, -49.7, -49.8, -49.8, -49.8, -49.9, -49.9, -50, -50, -50.1, -50.1, -50.1, -50.2, -50.2, -50.3, -50.3, -50.3, -50.4, -50.4, -50.4, -50.5, -50.5, -50.5, -50.5, -50.6, -50.6, -50.6, -50.6, -50.7, -50.7]
  var F_START = 25, S_START = 60, TOTAL = -516, T_END = S_START + S_T.length - 1, LAG = 12.8, BLUR_K = 0.17

  function lookup(tab, x) {
    if (x <= 0) return tab[0]
    var n = tab.length - 1
    if (x >= n) return tab[n]
    var i = Math.floor(x), f = x - i
    return tab[i] + (tab[i + 1] - tab[i]) * f
  }
  function prog(t, d) {
    if (t <= 0) return 0
    if (t >= T_END && t - F_START - d >= F_T.length) return 1
    return (lookup(A_T, t) + lookup(F_T, t - F_START - d) + lookup(S_T, t - S_START)) / TOTAL
  }
  function ss(a, b, v) { var t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t) }
  function rimL(y) { return 0.08 + 0.92 * ss(-40, 25, y) }
  function rimR(y) { return 0.1 + 0.85 * ss(-5, 30, y) * (1 - ss(115, 150, y)) }
  function rimT(x, y) { var d = x - 140; var bump = Math.exp(-Math.pow(d / (d < 0 ? 45 : 18), 2) / 2); return 0.13 + 0.8 * bump * ss(-60, -160, y) + 0.12 * ss(150, 300, y) }
  function rimB(x, y) { return 0.07 + 0.16 * ss(40, -170, x) * ss(80, 180, y) }
  var H_OFF = [0, 0.03, 0.08, 0.16, 0.26, 0.36, 0.46, 0.56, 0.64, 0.72, 0.8, 0.88, 0.94, 0.97, 1]
  var V_OFF = [0, 0.1, 0.2, 0.3, 0.38, 0.46, 0.54, 0.62, 0.7, 0.78, 0.86, 0.93, 1]

  function isOdd(c) { return Math.abs(c) % 2 === 1 }
  function cellX(c) { return c * COLP }
  function cellY(c, r) { return r * ROWP + (isOdd(c) ? ODD : 0) }
  function mod(a, n) { return ((a % n) + n) % n }
  function pickMessage(n, c, r) {
    if (!n) return -1
    var g = Math.ceil(n / 3)
    var centre = [0, g]
    var right = n > g ? [g, Math.min(n, 2 * g)] : centre
    var left = n > 2 * g ? [2 * g, n] : right
    var ab = !isOdd(c) ? centre : c > 0 ? right : left
    return ab[0] + mod(r + (isOdd(c) ? 0 : Math.trunc(c / 2)), ab[1] - ab[0])
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch] }) }

  function noiseTile() {
    try {
      var cv = document.createElement("canvas"); cv.width = cv.height = 128
      var g = cv.getContext("2d"); if (!g) return ""
      var im = g.createImageData(128, 128)
      for (var i = 0; i < im.data.length; i += 4) { var v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255 }
      g.putImageData(im, 0, 0)
      return cv.toDataURL()
    } catch (e) { return "" }
  }

  var uidSeed = 0

  function mount(root) {
    // ---------- réglages (couleurs de Bridge) ----------
    var o = {
      placeholder: root.getAttribute("data-placeholder") || "Écrivez ou parlez…",
      interval: root.hasAttribute("data-interval") ? +root.getAttribute("data-interval") : 10,
      speed: 1,
      background: "#04141B", // encre profonde, bleu-vert
      glow: "#86FBA6", // menthe du logo
      haze: "#04CBFC", // cyan du logo
      glass: "#5F8E9B", // verre dépoli froid
      accent: "#032A36", // sphère et bouton micro
      text: "#EEFAFB",
      font: "'DM Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif",
      badge: root.getAttribute("data-badge") || "",
    }
    var messages = Array.prototype.map.call(root.querySelectorAll(".aw-src li"), function (li) {
      return li.innerHTML.split(/<br\s*\/?>/i).map(function (h) { var d = document.createElement("div"); d.innerHTML = h; return d.textContent.trim() }).join("\n")
    })
    if (!messages.length) return

    var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null
    var reduced = !!(mq && mq.matches)
    var uid = "aw" + (++uidSeed).toString(36)

    root.style.position = root.style.position || "relative"
    root.style.overflow = "hidden"
    root.style.isolation = "isolate"
    root.style.background = o.background

    var stage = document.createElement("div")
    stage.style.cssText = "position:absolute;left:0;top:0;height:" + STAGE_H + "px;transform-origin:0 0"
    var back = document.createElement("div")
    back.style.cssText = "position:absolute;inset:0"
    stage.appendChild(back)
    root.appendChild(stage)
    var noise = noiseTile()
    if (noise) {
      var nz = document.createElement("div")
      nz.setAttribute("aria-hidden", "true")
      nz.style.cssText = "position:absolute;inset:0;pointer-events:none;background-image:url(" + noise + ");background-size:128px 128px;opacity:.022;mix-blend-mode:overlay"
      root.appendChild(nz)
    }

    // taille du badge
    var badgePx = BADGE_PX
    if (o.badge) {
      try {
        var g = document.createElement("canvas").getContext("2d")
        g.font = "300 " + BADGE_PX + "px 'SF Pro Rounded', ui-rounded, 'Arial Rounded MT Bold', 'Varela Round', " + o.font
        var bw = g.measureText(o.badge).width + o.badge.length * 0.25
        badgePx = bw > BADGE_MAX_W ? (BADGE_PX * BADGE_MAX_W) / bw : BADGE_PX
      } catch (e) { /* taille par défaut */ }
    }

    var size = { w: 720, h: 864 }, s = 1, wr = 720
    var glassField = "", glassSize = ""

    var S = {
      clock: 0, last: -1, moves: [], base: { x: 0, y: 0 }, target: { x: 0, y: 0 }, focus: { c: 0, r: 0 },
      nextAuto: o.interval > 0 ? o.interval : Infinity, hover: "", hoverAmt: new Map(), cellKey: "",
    }
    var els = new Map()

    // ---------- couleurs dérivées ----------
    function mix(c, p, w) { return "color-mix(in srgb, " + c + " " + p + "%, " + (w || "transparent") + ")" }
    var rimColor = mix(o.text, 80, "#d8fbff")
    var line = mix(o.text, 72, "#9ff0e6")
    var tx92 = mix(o.text, 92), tx86 = mix(o.text, 86)

    function computeBackdrop() {
      var PHI = 197.7, a = (PHI * Math.PI) / 180, dir0 = Math.sin(a)
      var Lref = Math.abs(720 * Math.sin(a)) + Math.abs(864 * Math.cos(a))
      var Lact = Math.abs(wr * Math.sin(a)) + Math.abs(864 * Math.cos(a))
      var shift = (wr - 360 - wr / 2) * dir0
      function at(t) { return (Lact / 2 + (t - 0.5) * Lref + shift).toFixed(1) + "px" }
      function hz(p) { return mix(o.haze, p) }
      function gl(p) { return mix(o.glow, p) }
      var bloomX = wr - 720 + 755.5
      back.style.background = [
        "radial-gradient(circle 824px at " + bloomX.toFixed(1) + "px 47.6px, " + gl(80) + " 0px, " + gl(46) + " 164.8px, " + gl(28) + " 329.6px, " + gl(6) + " 494.3px, " + gl(0.4) + " 659px, " + gl(0) + " 824px)",
        "linear-gradient(" + PHI + "deg, " + hz(70) + " " + at(0) + ", " + hz(72) + " " + at(0.15) + ", " + hz(50) + " " + at(0.3) + ", " + hz(12) + " " + at(0.45) + ", " + hz(5.5) + " " + at(0.6) + ", " + hz(4) + " " + at(0.8) + ", " + hz(0) + " " + at(1) + ")",
        o.background,
      ].join(", ")

      var GPHI = 227.4, ga = (GPHI * Math.PI) / 180, gdx = Math.sin(ga)
      var gL = Math.abs(720 * Math.sin(ga)) + Math.abs(864 * Math.cos(ga))
      var gLp = Math.abs((wr + 2 * GPAD) * Math.sin(ga)) + Math.abs((STAGE_H + 2 * GPAD) * Math.cos(ga))
      function gat(t) { return ((t - 0.5) * gL + (wr / 2 - 360) * gdx + gLp / 2).toFixed(1) + "px" }
      var gBase = mix(o.glass, 40, o.background)
      var gBand = mix(o.glass, 50, o.haze)
      var gLight = mix(o.glow, 10, "#eafcf8")
      var gFloor = mix(o.glass, 72, o.glow)
      function gx(x) { return (wr / 2 - 360 + x + GPAD).toFixed(1) + "px" }
      function gy(y) { return (y + GPAD).toFixed(1) + "px" }
      glassField = [
        "radial-gradient(ellipse 230px 250px at " + gx(300) + " " + gy(540) + ", rgba(0, 18, 26, 0.075), rgba(0, 18, 26, 0.05) 60%, rgba(0, 18, 26, 0) 100%)",
        "radial-gradient(ellipse 130px 92px at " + gx(260) + " " + gy(380) + ", rgba(0, 18, 26, 0.2), rgba(0, 18, 26, 0.09) 55%, rgba(0, 18, 26, 0) 100%)",
        "radial-gradient(ellipse 112px 232px at " + gx(515) + " " + gy(455) + ", rgba(214, 252, 246, 0.1), rgba(214, 252, 246, 0.05) 55%, rgba(214, 252, 246, 0) 100%)",
        "radial-gradient(circle 482.3px at " + (165.1 + GPAD).toFixed(1) + "px " + (740.4 + GPAD).toFixed(1) + "px, " + mix(gFloor, 100) + " 0px, " + mix(gFloor, 72.6) + " 120.6px, " + mix(gFloor, 24.9) + " 241.2px, " + mix(gFloor, 19.4) + " 361.7px, " + mix(gFloor, 0) + " 482.3px)",
        "radial-gradient(ellipse 212px 305px at " + (730 + wr - 720 + GPAD).toFixed(1) + "px " + (62 + GPAD).toFixed(1) + "px, " + mix(gLight, 90) + " 0%, " + mix(gLight, 66) + " 35%, " + mix(gLight, 30) + " 66%, " + mix(gLight, 0) + " 100%)",
        "linear-gradient(" + GPHI + "deg, " + mix(gBand, 100) + " " + gat(0) + ", " + mix(gBand, 94.6) + " " + gat(0.2) + ", " + mix(gBand, 45.9) + " " + gat(0.4) + ", " + mix(gBand, 0) + " " + gat(0.6) + ", " + mix(gBand, 0) + " " + gat(0.8) + ", " + mix(gBand, 33) + " " + gat(1) + ")",
        gBase,
      ].join(", ")
      glassSize = (wr + 2 * GPAD) + "px " + (STAGE_H + 2 * GPAD) + "px"
    }

    function layout() {
      var r = root.getBoundingClientRect()
      if (!(r.width > 0 && r.height > 0)) return
      size = { w: r.width, h: r.height }
      s = size.h / STAGE_H
      wr = size.w / s
      stage.style.width = wr + "px"
      stage.style.transform = "scale(" + s + ")"
      computeBackdrop()
      els.forEach(function (e) {
        if (e.glass) { e.glass.style.background = glassField; e.glass.style.backgroundSize = glassSize; e.glass.style.backgroundRepeat = "no-repeat" }
        e.last = ""
      })
    }

    // ---------- cartes ----------
    var sphere = [
      "radial-gradient(ellipse 13% 9% at 73% 25%, rgba(240, 255, 252, 0.95), rgba(236, 255, 250, 0.45) 50%, rgba(236, 255, 250, 0) 100%)",
      "radial-gradient(ellipse 24% 20% at 74% 31%, rgba(214, 255, 240, 0.42), rgba(214, 255, 240, 0.16) 55%, rgba(214, 255, 240, 0) 100%)",
      "radial-gradient(ellipse 40.6% 72.1% at 2% -20.8%, rgba(190, 244, 255, 1), rgba(190, 244, 255, 0.5) 55%, rgba(190, 244, 255, 0) 100%)",
      "radial-gradient(ellipse 26.3% 27.9% at 100.4% 42.7%, rgba(134, 251, 166, 1), rgba(134, 251, 166, 0.5) 55%, rgba(134, 251, 166, 0) 100%)",
      "radial-gradient(ellipse 28.2% 25.2% at 58.2% 38.4%, rgba(4, 150, 190, 1), rgba(4, 150, 190, 0.5) 55%, rgba(4, 150, 190, 0) 100%)",
      "radial-gradient(ellipse 37.3% 18.4% at 72.3% 30.9%, rgba(150, 250, 220, 1), rgba(150, 250, 220, 0.5) 55%, rgba(150, 250, 220, 0) 100%)",
      "radial-gradient(ellipse 67.2% 14.1% at 34.8% 18.4%, rgba(0, 30, 50, 1), rgba(0, 30, 50, 0.5) 55%, rgba(0, 30, 50, 0) 100%)",
      "radial-gradient(ellipse 23.3% 10% at 72.6% 20.1%, rgba(4, 203, 252, 1), rgba(4, 203, 252, 0.5) 55%, rgba(4, 203, 252, 0) 100%)",
      "radial-gradient(ellipse 46% 40% at 30% 78%, rgba(1, 10, 16, 0.7), rgba(1, 10, 16, 0) 100%)",
      "radial-gradient(circle 56px at 39.7% 104.4%, " + mix(o.accent, 35, "#000a0e") + " 0%, " + mix(o.accent, 55, "#000a0e") + " 40%, " + o.accent + " 75%, " + mix(o.accent, 60, "#0a7f94") + " 100%)",
    ].join(", ")
    var ring = "conic-gradient(from 0deg, rgba(230, 255, 252, 0.3) 0deg, rgba(230, 255, 252, 0.75) 32deg, rgba(230, 255, 252, 0.6) 52deg, rgba(230, 255, 252, 0) 90deg, rgba(230, 255, 252, 0) 250deg, rgba(230, 255, 252, 0.22) 290deg, rgba(230, 255, 252, 0.55) 320deg, rgba(230, 255, 252, 0.3) 360deg)"
    var micRing = "conic-gradient(from 0deg, rgba(235, 255, 252, 0.85) 0deg, rgba(235, 255, 252, 0) 14deg, rgba(235, 255, 252, 0) 60deg, rgba(235, 255, 252, 0.9) 82deg, rgba(235, 255, 252, 0.95) 92deg, rgba(235, 255, 252, 0.35) 108deg, rgba(235, 255, 252, 0) 122deg, rgba(235, 255, 252, 0) 232deg, rgba(235, 255, 252, 0.8) 252deg, rgba(235, 255, 252, 0.95) 268deg, rgba(235, 255, 252, 0.9) 280deg, rgba(235, 255, 252, 0.3) 298deg, rgba(235, 255, 252, 0) 312deg, rgba(235, 255, 252, 0) 346deg, rgba(235, 255, 252, 0.85) 360deg)"
    var maskCss = "-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)"

    function stops(offs) { return offs.map(function (o2) { return '<stop offset="' + o2 + '" style="stop-color:' + rimColor + '" stop-opacity="0.2"/>' }).join("") }

    function createCard(cell) {
      var mi = pickMessage(messages.length, cell.c, cell.r)
      var msg = mi >= 0 ? messages[mi] : ""
      var fid = uid + "-" + cell.key.replace(":", "_").replace(/-/g, "m")
      var el = document.createElement("div")
      el.className = "aw-card"
      el.setAttribute("role", "button")
      el.tabIndex = 0
      el.setAttribute("aria-label", msg ? msg.replace(/\n/g, " ") : "Carte de l'assistant")
      el.style.cssText = "position:absolute;left:0;top:0;width:" + CW + "px;height:" + CH + "px;will-change:transform;cursor:pointer;outline:none;transform-origin:50% 50%"
      el.innerHTML =
        '<div style="position:absolute;inset:0">' +
        '<div data-glass class="aw-glass" style="position:absolute;inset:0;border-radius:' + RAD + 'px;box-shadow:0 22px 46px -18px rgba(0,10,16,calc(.35 + var(--aw-hover,0)*.25))"></div>' +
        '<div style="position:absolute;inset:0;border-radius:' + RAD + 'px;pointer-events:none;background:radial-gradient(ellipse 200px 110px at 92px 405px, rgba(200,250,240,.04), rgba(200,250,240,0) 100%), linear-gradient(140deg, rgba(225,255,250,0) 46%, rgba(225,255,250,.03) 55%, rgba(225,255,250,0) 63%, rgba(225,255,250,0) 71%, rgba(225,255,250,.025) 79%, rgba(225,255,250,0) 87%)"></div>' +
        '<svg width="' + CW + '" height="' + CH + '" viewBox="0 0 ' + CW + " " + CH + '" style="position:absolute;inset:0;overflow:visible;pointer-events:none" aria-hidden="true"><defs>' +
        ["t", "b"].map(function (k) { return '<linearGradient id="' + fid + "-r" + k + '" data-rim="' + k + '" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + CW + '" y2="0">' + stops(H_OFF) + "</linearGradient>" }).join("") +
        ["l", "r"].map(function (k) { return '<linearGradient id="' + fid + "-r" + k + '" data-rim="' + k + '" gradientUnits="userSpaceOnUse" x1="0" y1="' + RAD + '" x2="0" y2="' + (CH - RAD) + '">' + stops(V_OFF) + "</linearGradient>" }).join("") +
        '</defs><g fill="none" stroke-width="2" transform="translate(-0.5 -0.5) scale(1.00264 1.00231)">' +
        '<path d="M1 ' + RAD + " A" + (RAD - 1) + " " + (RAD - 1) + " 0 0 1 " + RAD + " 1 H" + (CW - RAD) + " A" + (RAD - 1) + " " + (RAD - 1) + " 0 0 1 " + (CW - 1) + " " + RAD + '" stroke="url(#' + fid + '-rt)"/>' +
        '<path d="M1 ' + (CH - RAD) + " A" + (RAD - 1) + " " + (RAD - 1) + " 0 0 0 " + RAD + " " + (CH - 1) + " H" + (CW - RAD) + " A" + (RAD - 1) + " " + (RAD - 1) + " 0 0 0 " + (CW - 1) + " " + (CH - RAD) + '" stroke="url(#' + fid + '-rb)"/>' +
        '<path d="M1 ' + RAD + " V" + (CH - RAD) + '" stroke="url(#' + fid + '-rl)"/>' +
        '<path d="M' + (CW - 1) + " " + RAD + " V" + (CH - RAD) + '" stroke="url(#' + fid + '-rr)"/>' +
        "</g></svg>" +
        '<div style="position:absolute;left:23.5px;top:24.5px;width:80px;height:80px;border-radius:50%;background:' + sphere + ';box-shadow:inset -2px -3px 5px rgba(120,240,230,.32), inset 2px 2px 3px rgba(220,255,250,.12), 0 5px 9px rgba(0,14,20,.38)">' +
        '<div style="position:absolute;inset:0;border-radius:50%;padding:1px;background:' + ring + ";" + maskCss + '"></div>' +
        (o.badge ? '<div style="position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;font-family:\'SF Pro Rounded\',ui-rounded,\'Arial Rounded MT Bold\',\'Varela Round\',' + esc(o.font) + ";font-size:" + badgePx + 'px;line-height:1;letter-spacing:.25px;font-weight:300;color:rgba(170,245,232,.95);white-space:nowrap;user-select:none">' + esc(o.badge) + "</div>" : "") +
        "</div>" +
        '<div style="position:absolute;left:26.5px;right:22px;top:139px;font-family:' + esc(o.font) + ";font-size:25.6px;line-height:28.6px;font-weight:400;letter-spacing:-.05px;color:" + o.text + ';white-space:pre-line;-webkit-font-smoothing:antialiased">' + esc(msg) + "</div>" +
        '<svg width="' + CW + '" height="' + CH + '" viewBox="0 0 ' + CW + " " + CH + '" style="position:absolute;inset:0;overflow:visible" aria-hidden="true"><defs>' +
        '<linearGradient id="' + fid + '-l" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + CW + '" y2="0">' +
        [[0, 0.2], [0.45, 0.17], [0.68, 0.45], [0.8, 1], [0.9, 1], [1, 0.65]].map(function (p) { return '<stop offset="' + p[0] + '" style="stop-color:' + line + ";stop-opacity:" + p[1] + '"/>' }).join("") +
        "</linearGradient>" +
        '<filter id="' + fid + '" x="-20%" y="-25%" width="140%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="0 0"/></filter></defs>' +
        '<path d="M0.6 ' + (328.5 + 22) + " A22 22 0 0 1 22.6 328.5 H299.6 M342.4 328.5 H" + (CW - 22.6) + " A22 22 0 0 1 " + (CW - 0.6) + " " + (328.5 + 22) + '" fill="none" stroke="url(#' + fid + '-l)" stroke-width="1.3"/></svg>' +
        '<div style="position:absolute;left:26.5px;top:347.5px;font-family:' + esc(o.font) + ";font-size:14.6px;line-height:17px;letter-spacing:-.1px;color:" + tx86 + ';white-space:nowrap;-webkit-font-smoothing:antialiased">' + esc(o.placeholder) + "</div>" +
        '<div style="position:absolute;left:' + (321 - 21.5) + "px;top:" + (333 - 21.5) + "px;width:43px;height:43px;border-radius:50%;background:" + mix(o.accent, 22, "#021219") + ';box-shadow:0 0 0 1.6px rgba(4,170,200,.95), 0 0 5px 1.5px rgba(134,251,166,.35)">' +
        '<div style="position:absolute;inset:-1.5px;border-radius:50%;padding:1.1px;background:' + micRing + ";" + maskCss + '"></div>' +
        '<svg width="43" height="43" viewBox="0 0 43 43" style="position:absolute;inset:0;overflow:visible" aria-hidden="true">' +
        '<rect x="17.8" y="10.4" width="7.8" height="15.6" rx="3.9" fill="none" stroke="' + tx92 + '" stroke-width="1.3"/>' +
        '<path d="M14 19.4 V21.4 A7.7 7.7 0 0 0 29.4 21.4 V19.4" fill="none" stroke="' + tx92 + '" stroke-width="1.3" stroke-linecap="round"/>' +
        '<path d="M21.7 29.2 V35 M17 35.1 H26.4" fill="none" stroke="' + tx92 + '" stroke-width="1.3" stroke-linecap="round"/></svg>' +
        "</div></div>"

      var e = {
        root: el,
        inner: el.firstElementChild,
        glass: el.querySelector("[data-glass]"),
        blur: el.querySelector("feGaussianBlur"),
        rim: ["t", "b", "l", "r"].map(function (k) { return Array.prototype.slice.call(el.querySelectorAll('[data-rim="' + k + '"] stop')) }),
        fid: fid,
        last: "",
      }
      e.glass.style.background = glassField
      e.glass.style.backgroundSize = glassSize
      e.glass.style.backgroundRepeat = "no-repeat"
      el.addEventListener("pointerenter", function () { S.hover = cell.key })
      el.addEventListener("pointerleave", function () { if (S.hover === cell.key) S.hover = "" })
      el.addEventListener("focus", function () { S.hover = cell.key })
      el.addEventListener("blur", function () { if (S.hover === cell.key) S.hover = "" })
      el.addEventListener("click", function () { select(cell.c, cell.r) })
      el.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); select(cell.c, cell.r) }
      })
      stage.appendChild(el)
      els.set(cell.key, e)
    }

    function neededCells() {
      var halfW = wr / 2 + CW, halfH = STAGE_H / 2 + CH
      var offs = [S.base, S.target].concat(S.moves.map(function (m) { return { x: m.bx, y: m.by } }))
      var xs = offs.map(function (q) { return q.x }), ys = offs.map(function (q) { return q.y })
      var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs), minY = Math.min.apply(null, ys), maxY = Math.max.apply(null, ys)
      var out = []
      var c0 = Math.floor((-halfW - maxX) / COLP), c1 = Math.ceil((halfW - minX) / COLP)
      for (var c = c0; c <= c1; c++) {
        var x = cellX(c)
        if (x + maxX < -halfW || x + minX > halfW) continue
        var oy = isOdd(c) ? ODD : 0
        var r0 = Math.floor((-halfH - maxY - oy) / ROWP) - 1
        var r1 = Math.ceil((halfH - minY - oy) / ROWP) + 1
        for (var r = r0; r <= r1; r++) out.push({ c: c, r: r, key: c + ":" + r })
      }
      return out
    }

    function syncCells(need) {
      var keep = new Set(need.map(function (n) { return n.key }))
      els.forEach(function (e, k) { if (!keep.has(k)) { e.root.remove(); els.delete(k); S.hoverAmt.delete(k) } })
      need.forEach(function (n) { if (!els.has(n.key)) createCard(n) })
    }

    function select(c, r) {
      var dx = -(cellX(c) + S.target.x), dy = -(cellY(c, r) + S.target.y)
      S.focus = { c: c, r: r }
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
        var t0 = reduced ? S.clock - 1e5 : S.clock
        S.moves.push({ t0: t0, dx: dx, dy: dy, bx: S.target.x, by: S.target.y })
        S.target = { x: S.target.x + dx, y: S.target.y + dy }
      }
      if (o.interval > 0) S.nextAuto = S.clock + o.interval
      if (reduced) requestAnimationFrame(frame)
    }

    function pos(c, r, clock, fps) {
      var x = cellX(c) + S.base.x, y = cellY(c, r) + S.base.y
      for (var i = 0; i < S.moves.length; i++) {
        var m = S.moves[i]
        var len = Math.hypot(m.dx, m.dy) || 1
        var px = cellX(c) + m.bx, py = cellY(c, r) + m.by
        var ahead = -(px * m.dx + py * m.dy) / len
        var d = Math.max(-24, Math.min(80, (LAG * ahead) / ROWP))
        var gp = prog((clock - m.t0) * fps, d)
        x += m.dx * gp
        y += m.dy * gp
      }
      return [x, y]
    }

    function setStops(arr, vals, hb) {
      for (var i = 0; i < arr.length; i++) arr[i].setAttribute("stop-opacity", Math.min(1, vals[i] + hb).toFixed(3))
    }

    function frame() {
      if (!reduced) {
        var guard = 0
        while (S.clock >= S.nextAuto && guard++ < 50) {
          var t0 = S.nextAuto
          S.focus = { c: S.focus.c, r: S.focus.r + 1 }
          var dy = -(cellY(S.focus.c, S.focus.r) + S.target.y)
          var dx = -(cellX(S.focus.c) + S.target.x)
          S.moves.push({ t0: t0, dx: dx, dy: dy, bx: S.target.x, by: S.target.y })
          S.target = { x: S.target.x + dx, y: S.target.y + dy }
          S.nextAuto += o.interval > 0 ? o.interval : Infinity
        }
      }
      var fps = 30 * Math.max(0.05, o.speed)
      while (S.moves.length) {
        var m0 = S.moves[0]
        if ((S.clock - m0.t0) * fps > T_END + 80 || reduced) {
          S.base = { x: S.base.x + m0.dx, y: S.base.y + m0.dy }
          S.moves.shift()
        } else break
      }
      var need = neededCells()
      var key = need.map(function (n) { return n.key }).join("|")
      if (key !== S.cellKey) { S.cellKey = key; syncCells(need) }

      var dt = 0.5 / fps
      for (var i = 0; i < need.length; i++) {
        var cell = need[i]
        var e = els.get(cell.key)
        if (!e) continue
        var p = pos(cell.c, cell.r, S.clock, fps), x = p[0], y = p[1]
        var p0 = pos(cell.c, cell.r, S.clock - dt, fps)
        var vx = Math.abs(x - p0[0]) * 2, vy = Math.abs(y - p0[1]) * 2
        var h0 = S.hoverAmt.get(cell.key) || 0
        var h = h0 + ((S.hover === cell.key ? 1 : 0) - h0) * (reduced ? 1 : 0.18)
        if (Math.abs(h) > 0.001) S.hoverAmt.set(cell.key, h)
        else S.hoverAmt.delete(cell.key)
        var sharp = 1 - 0.85 * h
        var bx = vx * BLUR_K * Math.pow(vx / 15, 0.35) * sharp, by = vy * BLUR_K * Math.pow(vy / 15, 0.35) * sharp
        var lift = h * 6
        e.root.style.transform = "translate(" + (wr / 2 + x - CW / 2).toFixed(2) + "px, " + (STAGE_H / 2 + CY + y - CH / 2 - lift).toFixed(2) + "px) scale(" + (1 + h * 0.018).toFixed(4) + ")"
        e.root.style.zIndex = h > 0.01 ? "2" : "1"
        e.root.style.setProperty("--aw-hover", h.toFixed(3))
        if (e.blur && (bx > 0.05 || by > 0.05)) {
          e.blur.setAttribute("stdDeviation", bx.toFixed(2) + " " + by.toFixed(2))
          e.inner.style.filter = "url(#" + e.fid + ")"
        } else e.inner.style.filter = "none"
        var sig = x.toFixed(1) + "," + y.toFixed(1) + "," + h.toFixed(2) + "," + wr.toFixed(1)
        if (sig !== e.last) {
          e.last = sig
          var X0 = x - CW / 2, Y0 = y + CY - CH / 2 - lift
          if (e.glass) e.glass.style.backgroundPosition = (-(wr / 2 + X0) - GPAD).toFixed(2) + "px " + (-(STAGE_H / 2 + Y0) - GPAD).toFixed(2) + "px"
          var hb = 0.25 * h
          setStops(e.rim[0], H_OFF.map(function (of, j) { var v = rimT(X0 + of * CW, Y0); return j <= 1 ? v + 0.05 * ss(-60, -160, Y0) : v }), hb)
          setStops(e.rim[1], H_OFF.map(function (of, j) {
            var v = rimB(X0 + of * CW, Y0 + CH)
            if (j <= 1) return Math.max(v, rimL(Y0 + CH - 8) * (j ? 0.55 : 0.85))
            if (j >= H_OFF.length - 2) return Math.max(v, rimR(Y0 + CH - 8) * 0.5)
            return v
          }), hb)
          setStops(e.rim[2], V_OFF.map(function (of) { return rimL(Y0 + RAD + of * (CH - 2 * RAD)) }), hb)
          setStops(e.rim[3], V_OFF.map(function (of) { return rimR(Y0 + RAD + of * (CH - 2 * RAD)) }), hb)
        }
      }
    }

    // ---------- boucle, mise en pause hors écran ou onglet caché ----------
    var raf = 0, visible = document.visibilityState !== "hidden", inView = true
    function loop(now) {
      if (S.last >= 0) S.clock += Math.max(0, now - S.last) / 1000
      S.last = now
      frame()
      raf = requestAnimationFrame(loop)
    }
    function start() { if (raf || !visible || !inView || reduced) return; S.last = -1; raf = requestAnimationFrame(loop) }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0 }

    document.addEventListener("visibilitychange", function () {
      visible = document.visibilityState !== "hidden"
      if (visible) start(); else stop()
    })
    if (typeof IntersectionObserver !== "undefined") {
      new IntersectionObserver(function (en) {
        inView = en[0] ? en[0].isIntersecting : true
        if (inView) start(); else stop()
      }).observe(root)
    }
    if (mq) {
      var onMq = function () { reduced = mq.matches; if (reduced) { stop(); frame() } else start() }
      if (mq.addEventListener) mq.addEventListener("change", onMq)
      else if (mq.addListener) mq.addListener(onMq)
    }
    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(function () { layout(); frame() }).observe(root)
    }
    layout()
    frame()
    // en mouvement réduit : le survol reste sans animation, on redessine à la demande
    root.addEventListener("pointermove", function () { if (reduced) requestAnimationFrame(frame) })
    root.addEventListener("focusin", function () { if (reduced) requestAnimationFrame(frame) })
    start()
  }

  function init() { Array.prototype.forEach.call(document.querySelectorAll("[data-aw]"), mount) }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init)
  else init()
})()
