/* Bridge — démonstrations des pages « Agent commercial » et « Secteurs » (extrait de l'ancien site.js).
   Principes : tout est lisible sans JavaScript ; les animations ne se jouent
   qu'en mode « motion » (pas de prefers-reduced-motion) et une seule fois. */
(function () {
  'use strict';
  var d = document, html = d.documentElement;
  var motion = html.classList.contains('motion');
  var hoverable = window.matchMedia('(hover: hover)').matches;
  html.classList.add('ready');

  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a === undefined ? 0 : a, v)); }
  function seq() { var ts = []; return { at: function (f, ms) { ts.push(setTimeout(f, ms)); }, stop: function () { ts.forEach(clearTimeout); ts = []; } }; }
  function restart(el, cls) { if (!el || !motion) return; el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); }
  function onVisible(el, fn, threshold) {
    if (!el) return;
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: threshold || 0.3 });
    io.observe(el);
  }
  function svgEl(tag, attrs) { var e = d.createElementNS('http://www.w3.org/2000/svg', tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  var SLOW = 1.6; /* simulations ralenties : toutes les durées sont multipliées par ce facteur */
  var DATA = {};
  try { DATA = JSON.parse(($('#bridge-data') || {}).textContent || '{}'); } catch (e) { DATA = {}; }

  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------ Apparitions */
  if (motion && 'IntersectionObserver' in window) {
    var rIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rIO.unobserve(e.target); } }); }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach(function (el) { rIO.observe(el); });
  } else $$('.reveal').forEach(function (el) { el.classList.add('in'); });

  function openMilo() { if (window.Milo) window.Milo.open(); }
  function askMilo(text) { if (window.Milo) window.Milo.ask(text); }
  $$('[data-open-milo]').forEach(function (b) { b.addEventListener('click', openMilo); });
  $$('[data-ask]').forEach(function (b) { b.addEventListener('click', function () { askMilo(b.dataset.ask); }); });

  /* ------------------------------------------------------------ Pas à pas des démonstrations */
  // Chaque élément [data-s="n"] apparaît à l'étape n ; [data-h="m"] disparaît à l'étape m.
  // Balayage au doigt : appelle fn(+1) vers la gauche (suivant), fn(-1) vers la droite (précédent).
  // Le défilement vertical reste libre (touch-action: pan-y côté CSS).
  function onSwipe(el, fn) {
    if (!el || !window.PointerEvent) return;
    var x0 = null, y0 = 0, t0 = 0;
    el.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') return; x0 = e.clientX; y0 = e.clientY; t0 = Date.now(); }, { passive: true });
    el.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4 && Date.now() - t0 < 900) fn(dx < 0 ? 1 : -1);
    }, { passive: true });
    el.addEventListener('pointercancel', function () { x0 = null; });
  }
  // [data-on="k"] reçoit la classe on à partir de l'étape k ; onStep(n) est appelé après chaque étape.
  function stepper(root, onStep) {
    var els = $$('[data-s]', root), ons = $$('[data-on]', root), max = 0;
    els.forEach(function (e) { max = Math.max(max, +e.dataset.s); });
    root.classList.add('steps-on');
    var q = seq();
    function set(n) {
      els.forEach(function (e) { var s = +e.dataset.s, h = +(e.dataset.h || 0); e.classList.toggle('sh', n >= s && !(h && n >= h)); });
      ons.forEach(function (e) { e.classList.toggle('on', n >= +e.dataset.on); });
      if (onStep) onStep(n);
    }
    if (!motion) set(99);
    return {
      max: max, set: set,
      play: function (times, done) {
        q.stop();
        if (!motion) { set(99); if (done) done(); return; }
        set(0); times.forEach(function (t, i) { q.at(function () { set(i + 1); }, t * SLOW); });
        if (done) q.at(done, times[times.length - 1] * SLOW + 10);
      },
      stop: function () { q.stop(); }
    };
  }
  function playOnce(el, times, threshold) {
    if (!el) return;
    var st = stepper(el); if (motion) st.set(0); else st.set(99);
    onVisible(el, function () { st.play(times); }, threshold || 0.35);
  }

  /* ------------------------------------------------------------ Questions posées depuis les démonstrations */
  $$('[data-ask-form]').forEach(function (f) {
    var field = $('input, textarea', f);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var t = field.value.trim(); if (!t) { field.focus(); return; }
      field.value = ''; askMilo(t);
    });
    if (field.tagName === 'TEXTAREA') field.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit')); } });
  });


  /* ------------------------------------------------------------ Conversations simulées (secteurs et scénarios) */
  // instants en data-t ; la fenêtre suit le dernier message tant que le visiteur ne fait pas défiler lui-même
  function chatPlayer(root) {
    var chat = $('.sd-chat', root), times = JSON.parse(root.dataset.t || '[]'), stick = true, playing = false;
    var st = stepper(root, function (n) {
      if (!playing) return;
      if (stick) requestAnimationFrame(function () { chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' }); });
      if (n >= st.max) playing = false;
    });
    ['wheel', 'touchstart', 'keydown'].forEach(function (ev) { chat.addEventListener(ev, function () { if (playing) stick = false; }, { passive: true }); });
    function play() { stick = true; playing = motion; chat.scrollTop = 0; st.play(times); }
    var re = $('.sd-re', root); if (re) re.addEventListener('click', play);
    return { st: st, play: play, stop: function () { playing = false; st.stop(); } };
  }

  /* ------------------------------------------------------------ Secteurs : onglets et conversation complète */
  (function sectors() {
    var tabs = $$('.pts .pt'); if (!tabs.length) return;
    var panels = tabs.map(function (t) { return d.getElementById(t.getAttribute('aria-controls')); });
    var seen = false;
    var convs = panels.map(function (p) { return chatPlayer($('[data-demo]', p)); });
    function sel(i, focus) {
      tabs.forEach(function (t, j) { var on = j === i; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; panels[j].hidden = !on; if (!on) convs[j].stop(); });
      if (focus) tabs[i].focus();
      if (seen) convs[i].play(); else convs[i].st.set(motion ? 0 : 99);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { sel(i); });
      t.addEventListener('keydown', function (e) {
        var k = { ArrowRight: 1, ArrowLeft: -1, Home: -99, End: 99 }[e.key]; if (!k) return; e.preventDefault();
        var n = k === -99 ? 0 : k === 99 ? tabs.length - 1 : (i + k + tabs.length) % tabs.length; sel(n, true);
      });
    });
    convs[0].st.set(motion ? 0 : 99);
    onSwipe($('#secteurs .sps'), function (k) { var i = tabs.findIndex(function (t) { return t.getAttribute('aria-selected') === 'true'; }); sel((i + k + tabs.length) % tabs.length); });
    onVisible($('#secteurs .sps'), function () { seen = true; var i = tabs.findIndex(function (t) { return t.getAttribute('aria-selected') === 'true'; }); convs[i].play(); }, 0.3);
    // un seul cas d'usage ouvert à la fois
    panels.forEach(function (p) {
      var ds = $$('details', p);
      ds.forEach(function (dd) { dd.addEventListener('toggle', function () { if (dd.open) ds.forEach(function (o) { if (o !== dd) o.open = false; }); }); });
    });
  })();



  /* ------------------------------------------------------------ Agent commercial : quatre missions, démonstration pas à pas */
  // Les panneaux sont superposés (même hauteur) : changer de mission ne déplace pas la page.
  // Avance seule tant que la section est visible, jusqu'au premier clic.
  (function agent() {
    var box = $('[data-agent]'); if (!box) return;
    var tabs = $$('.agt-tab', box), pans = tabs.map(function (t) { return d.getElementById(t.getAttribute('aria-controls')); });
    var cmd = $('[data-agt-cmd]', box), re = $('.sd-re', box);
    var num = $('[data-agt-n]', box), cur = 0;
    var caps = pans.map(function (p) { try { return JSON.parse(p.dataset.caps || '[]'); } catch (e) { return []; } });
    // chaque étape est commentée : « 2/6 · Met le compte rendu à votre en-tête »
    function say(i, n) {
      if (i !== cur || !cmd) return;
      var c = caps[i], live = n > 0 && n <= c.length, text = live ? c[n - 1] : (pans[i].dataset.cmd || '');
      if (num) num.textContent = live ? n + '/' + c.length : '';
      box.classList.toggle('live', live && n < c.length);
      if (cmd.textContent === text) return;
      cmd.textContent = text; cmd.classList.remove('tick'); void cmd.offsetWidth; cmd.classList.add('tick');
    }
    var sts = pans.map(function (p, i) { return stepper(p, function (n) { say(i, n); }); }), times = pans.map(function (p) { return JSON.parse(p.dataset.t || '[]'); });
    var auto = motion, inView = false, timer = null, HOLD = 5000;
    function bar(i, ms) {
      tabs.forEach(function (t, j) {
        var b = $('.agt-bar i', t); b.style.transition = 'none'; b.style.transform = 'scaleX(0)';
        if (j === i && ms) { void b.offsetWidth; b.style.transition = 'transform ' + ms + 'ms linear'; b.style.transform = 'scaleX(1)'; }
      });
    }
    function sel(i, user, focus) {
      cur = i; clearTimeout(timer);
      tabs.forEach(function (t, j) {
        var on = j === i; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
        pans[j].classList.toggle('is-off', !on); if (!on) sts[j].stop();
      });
      say(i, 0);
      if (focus) tabs[i].focus();
      if (user) { auto = false; box.classList.add('manual'); }
      if (motion && !inView) { sts[i].set(0); bar(-1); return; }
      sts[i].play(times[i]);
      if (auto) {
        var ms = times[i][times[i].length - 1] * SLOW + HOLD; bar(i, ms);
        timer = setTimeout(function () { sel((cur + 1) % tabs.length); }, ms);
      } else bar(-1);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { sel(i, true); });
      t.addEventListener('keydown', function (e) {
        var k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, Home: -99, End: 99 }[e.key]; if (!k) return; e.preventDefault();
        sel(k === -99 ? 0 : k === 99 ? tabs.length - 1 : (i + k + tabs.length) % tabs.length, true, true);
      });
    });
    if (re) re.addEventListener('click', function () { sel(cur, true); });
    if (!motion) box.classList.add('manual');
    onSwipe($('.agt-stage', box), function (k) { sel((cur + k + tabs.length) % tabs.length, true); });
    sts[0].set(motion ? 0 : 99);
    if (!('IntersectionObserver' in window)) { inView = true; sel(0); return; }
    new IntersectionObserver(function (es) {
      var v = es[0].isIntersecting; if (v === inView) return; inView = v;
      if (v) sel(cur); else { clearTimeout(timer); bar(-1); }
    }, { threshold: 0.25 }).observe($('.agt-stage', box));
  })();


  /* ------------------------------------------------------------ Carrousels au doigt (agents, offres) sur tablette et smartphone */
  $$('[data-swipe]').forEach(function (box) {
    var slides = $$(':scope > *', box), ctl = box.nextElementSibling;
    if (!ctl || !ctl.classList.contains('sw-ctl') || slides.length < 2) return;
    var dots = $('.sw-dots', ctl), prev = $('.sw-prev', ctl), next = $('.sw-next', ctl), cur = -1, tick = false;
    slides.forEach(function (s, i) { var b = d.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.className = 'sw-dot'; b.addEventListener('click', function () { go(i); }); dots.appendChild(b); });
    var ds = $$('.sw-dot', dots);
    function step() { return slides[1].offsetLeft - slides[0].offsetLeft; }
    function upd() {
      tick = false;
      var i = Math.max(0, Math.min(slides.length - 1, Math.round(box.scrollLeft / Math.max(step(), 1))));
      if (box.scrollLeft + box.clientWidth >= box.scrollWidth - 4) i = slides.length - 1;
      if (i === cur) return; cur = i;
      ds.forEach(function (b, j) { b.classList.toggle('on', j === i); });
      slides.forEach(function (s, j) { s.classList.toggle('is-cur', j === i); });
      prev.disabled = i === 0; next.disabled = i === slides.length - 1;
    }
    function go(i) { box.scrollTo({ left: Math.max(0, i) * step(), behavior: motion ? 'smooth' : 'auto' }); }
    prev.addEventListener('click', function () { go(cur - 1); });
    next.addEventListener('click', function () { go(cur + 1); });
    box.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    box.addEventListener('keydown', function (e) { if (e.target !== box) return; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(cur + (e.key === 'ArrowRight' ? 1 : -1)); } });
    window.addEventListener('resize', function () { cur = -1; upd(); });
    upd();
  });

  /* ------------------------------------------------------------ Secteurs : ouvrir le métier demandé dans l'adresse (#immobilier…) */
  (function deepLink() {
    var map = { immobilier: 'sct-immo', 'artisans-btp': 'sct-btp', cabinets: 'sct-cabinet', commerce: 'sct-shop', 'auto-ecoles': 'sct-auto', ecoles: 'sct-ecole' };
    function go() { var id = map[location.hash.slice(1)]; var t = id && d.getElementById(id); if (t) { t.click(); var s = d.getElementById('secteurs'); if (s) s.scrollIntoView({ behavior: motion ? 'smooth' : 'auto' }); } }
    go(); window.addEventListener('hashchange', go);
  })();
})();
