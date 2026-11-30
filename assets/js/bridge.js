/* Bridge — comportements du site (v9). Sans dépendance.
   Chaque module vérifie la présence de ses éléments : le même fichier sert à toutes les pages. */
(function () {
  'use strict';
  var d = document, html = d.documentElement;
  var motion = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  html.classList.add('ready');
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }
  function onVisible(el, fn, ratio) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); fn(); } }); }, { threshold: ratio || 0.35 });
    io.observe(el);
  }
  function timers() { var ts = []; return { at: function (f, ms) { ts.push(setTimeout(f, ms)); }, clear: function () { ts.forEach(clearTimeout); ts = []; } }; }

  /* ---------- En-tête : bordure au défilement, section en cours ---------- */
  var hd = $('.hd');
  function onScroll() { if (hd) hd.classList.toggle('is-scrolled', window.scrollY > 4); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  (function current() {
    var links = $$('.hd-nav a[href^="#"]'); if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {}; links.forEach(function (a) { var s = d.getElementById(a.getAttribute('href').slice(1)); if (s) map[s.id] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { var a = map[e.target.id]; if (!a) return; if (e.isIntersecting) { links.forEach(function (l) { l.removeAttribute('aria-current'); }); a.setAttribute('aria-current', 'true'); } else if (a.getAttribute('aria-current')) a.removeAttribute('aria-current'); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { io.observe(d.getElementById(id)); });
  })();

  /* ---------- Menu mobile ---------- */
  (function menu() {
    var btn = $('.hd-menu'), sheet = $('#mnav'); if (!btn || !sheet) return;
    var main = $('main'), ft = $('.ft');
    function set(open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      sheet.hidden = !open; d.body.classList.toggle('is-locked', open);
      [main, ft].forEach(function (el) { if (el) { if (open) el.setAttribute('inert', ''); else el.removeAttribute('inert'); } });
      if (open) { var f = $('a', sheet); if (f) f.focus(); }
    }
    btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
    $$('a', sheet).forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    d.addEventListener('keydown', function (e) {
      if (sheet.hidden) return;
      if (e.key === 'Escape') { set(false); btn.focus(); }
      if (e.key === 'Tab') {
        var f = [btn].concat($$('a, button', sheet)), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 960 && !sheet.hidden) set(false); });
  })();

  /* ---------- Apparitions ---------- */
  (function reveal() {
    var els = $$('[data-reveal]'); if (!els.length) return;
    if (!motion || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  })();

  /* ---------- Hero : trois demandes réelles, traitées pas à pas ---------- */
  (function flow() {
    var root = $('[data-fv]'); if (!root) return;
    var S = [
      { tab: 'Devis', src: { img: '/assets/img/tools/gmail.webp', k: 'Arrive dans Gmail', t: 'Atelier Morel', p: '« Bonjour, pouvez-vous me faire un devis pour une cuisine de 12 m² ? »', m: 'Aujourd’hui, 09:12' },
        steps: ['Lit la demande : cuisine, 12 m², pose comprise', 'Retrouve Atelier Morel dans votre CRM', 'Remplit votre modèle de devis avec vos tarifs'],
        out: { img: '/assets/img/tools/sheets.webp', k: 'Vous validez', t: 'Devis D-0412 prêt à relire', lines: [['Fourniture et pose, cuisine 12 m²', '2 160 €'], ['Déplacement', '60 €'], ['Total HT', '2 220 €']], act: 'Relire et envoyer', note: 'Rien ne part sans vous' } },
      { tab: 'Question client', src: { img: '/assets/img/tools/whatsapp.webp', k: 'Arrive sur WhatsApp', t: 'M. Petit', p: '« Bonsoir, vous êtes ouverts samedi matin ? »', m: 'Hier, 21:47' },
        steps: ['Vérifie vos horaires et vos jours d’ouverture', 'Rédige une réponse avec vos mots', 'Propose un créneau libre dans votre agenda'],
        out: { img: '/assets/img/tools/whatsapp.webp', k: 'Le client a sa réponse', t: 'Réponse envoyée à 21:48', bubble: 'Bonsoir ! Oui, de 9 h à 13 h. Voulez-vous que je vous réserve un créneau ?', act: 'Voir la conversation', note: 'Selon les règles que vous avez fixées' } },
      { tab: 'Nouveau prospect', src: { img: '/assets/img/tools/hubspot.webp', k: 'Arrive par le formulaire du site', t: 'Camille Durand, Durand & Associés', p: '« Nous sommes 6 et cherchons à automatiser nos relances. »', m: 'Aujourd’hui, 10:05' },
        steps: ['Crée la fiche contact dans HubSpot', 'Note le prospect selon vos critères : 82 / 100', 'Programme une relance et prévient votre équipe'],
        out: { img: '/assets/img/tools/hubspot.webp', k: 'Votre équipe reprend la main', t: 'Fiche créée, priorité A', lines: [['Taille', '6 salariés'], ['Besoin', 'Relances clients'], ['Prochaine action', 'Appel jeudi, 9:00']], act: 'Ouvrir la fiche', note: 'Aucun prospect oublié' } }
    ];
    var tabs = $$('.seg', root), body = $('.fv-body', root), rail = $('.fv-rail i', root);
    var src = $('[data-src]', root), steps = $('.fv-steps', root), out = $('.fv-out', root), outCard = $('[data-out]', root);
    var srcImg = $('[data-src-img]', root), outImg = $('[data-out-img]', root);
    var T = timers(), cur = -1, auto = true, played = 0;
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function render(i) {
      var s = S[i];
      srcImg.src = s.src.img; outImg.src = s.out.img;
      src.innerHTML = '<p class="fv-k">' + esc(s.src.k) + '</p><div class="fv-card"><b>' + esc(s.src.t) + '</b><p>' + esc(s.src.p) + '</p><small>' + esc(s.src.m) + '</small></div>';
      steps.innerHTML = s.steps.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
      var o = s.out, inner = '<b>' + esc(o.t) + '</b>';
      if (o.lines) inner += '<div class="fv-lines">' + o.lines.map(function (l) { return '<div><span>' + esc(l[0]) + '</span><span class="num">' + esc(l[1]) + '</span></div>'; }).join('') + '</div>';
      if (o.bubble) inner += '<p class="fv-bubble">' + esc(o.bubble) + '</p>';
      inner += '<div class="fv-act"><span>' + esc(o.note) + '</span><em>' + esc(o.act) + '</em></div>';
      outCard.innerHTML = '<p class="fv-k">' + esc(o.k) + '</p><div class="fv-card fv-res">' + inner + '</div>';
    }
    function setRail(p) { if (rail) rail.style.setProperty('--p', p); }
    function play(i, fromUser) {
      T.clear(); cur = i; if (fromUser) auto = false;
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
      body.classList.add('fv-swap', 'is-out');
      T.at(function () {
        render(i); body.classList.remove('is-out');
        var lis = $$('li', steps);
        if (!motion) { lis.forEach(function (l) { l.className = 'is-done'; }); out.classList.add('is-on'); setRail(1); return; }
        out.classList.remove('is-on'); setRail(0.12);
        lis.forEach(function (l, k) {
          T.at(function () { l.className = 'is-run'; setRail(0.2 + k * 0.22); }, 500 + k * 900);
          T.at(function () { l.className = 'is-done'; }, 500 + k * 900 + 750);
        });
        T.at(function () { out.classList.add('is-on'); setRail(1); played++; }, 500 + lis.length * 900 + 200);
        if (auto) T.at(function () { if (auto && played < S.length) play((i + 1) % S.length); }, 500 + lis.length * 900 + 3600);
      }, cur === -1 ? 0 : 200);
    }
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { play(k, true); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!n) return;
        e.preventDefault(); var j = (k + n + tabs.length) % tabs.length; tabs[j].focus(); play(j, true);
      });
    });
    render(0); $$('li', steps).forEach(function (l) { l.className = 'is-done'; }); out.classList.add('is-on'); setRail(1);
    if (motion) onVisible(root, function () { play(0); }, 0.4);
  })();

  /* ---------- Démonstration avant / après ---------- */
  (function demo() {
    var root = $('[data-ba]'); if (!root) return;
    var btns = $$('.switch button', root), items = $$('.inbox li', root), sum = $('[data-sum]', root), T = timers(), touched = false;
    var before = { t: '6 demandes à traiter à la main', s: 'Chaque message attend que quelqu’un l’ouvre, le lise et le recopie.' };
    var after = { t: '4 traitées, 1 devis à valider, 1 urgence pour vous', s: 'L’agent a fait le tri. Il vous reste deux décisions à prendre.' };
    function set(on, user) {
      T.clear(); if (user) touched = true;
      btns.forEach(function (b, k) { b.setAttribute('aria-pressed', (k === 1) === on ? 'true' : 'false'); });
      sum.innerHTML = '<b>' + (on ? after.t : before.t) + '</b><span class="muted small">' + (on ? after.s : before.s) + '</span>';
      items.forEach(function (li, k) {
        var st = $('.st', li), apply = function () { st.className = 'st ' + (on ? li.dataset.cls : ''); st.textContent = on ? li.dataset.after : 'À traiter'; };
        if (on && motion) T.at(apply, 180 + k * 260); else apply();
      });
    }
    btns.forEach(function (b, k) { b.addEventListener('click', function () { set(k === 1, true); }); });
    set(false);
    if (motion) onVisible(root, function () { setTimeout(function () { if (!touched) set(true); }, 900); }, 0.45);
  })();

  /* ---------- Calculateur ---------- */
  (function roi() {
    var R = window.BridgeROI, box = $('[data-roi]'); if (!R || !box) return;
    var F = ['people', 'hours', 'rate', 'share'], nums = {}, ranges = {};
    F.forEach(function (k) { nums[k] = $('#n-' + k); ranges[k] = $('#r-' + k); });
    var nf = function (n) { return Number(n).toLocaleString('fr-FR', { maximumFractionDigits: 0 }); };
    var q = R.fromQuery ? R.fromQuery(location.search) : null;
    var state = R.normalize({ people: q && q.people, hours: q && q.hours, rate: q && q.rate, share: q && q.share });
    function round(n, step) { return Math.round(n / step) * step; }
    function paint() {
      F.forEach(function (k) {
        var f = R.FIELDS[k], v = state[k];
        if (d.activeElement !== nums[k]) nums[k].value = v;
        ranges[k].value = v; ranges[k].style.setProperty('--p', ((v - f.min) / (f.max - f.min) * 100) + '%');
        ranges[k].setAttribute('aria-valuetext', v + ' ' + ranges[k].dataset.unit);
      });
      var r = R.compute(state), week = r.hours / 47;
      $('#k-week').textContent = '≈ ' + (week < 10 ? (Math.round(week * 2) / 2).toLocaleString('fr-FR') : nf(round(week, 1))) + ' h';
      $('#k-year').textContent = '≈ ' + nf(r.hours < 100 ? round(r.hours, 5) : round(r.hours, 10)) + ' h';
      $('#k-days').textContent = 'soit environ ' + nf(Math.max(1, Math.round(r.days))) + ' journées de 7 h';
      $('#k-value').textContent = '≈ ' + nf(r.value < 1000 ? round(r.value, 50) : round(r.value, 100)) + ' €';
      $('#h-share').textContent = state.share + ' %';
    }
    function setField(k, v) { state[k] = R.clampField(k, v); paint(); }
    F.forEach(function (k) {
      ranges[k].addEventListener('input', function () { setField(k, ranges[k].value); });
      nums[k].addEventListener('input', function () { var v = Number(String(nums[k].value).replace(',', '.')); var f = R.FIELDS[k]; if (!isFinite(v) || v < f.min || v > f.max) return; setField(k, v); });
      nums[k].addEventListener('change', function () { setField(k, nums[k].value === '' ? R.FIELDS[k].def : nums[k].value); nums[k].value = state[k]; });
    });
    var ask = $('#roi-ask');
    if (ask) ask.addEventListener('click', function () {
      var p = state.people, h = state.hours;
      if (window.Milo) window.Milo.ask('Nous sommes ' + p + (p > 1 ? ' personnes' : ' personne') + ' et chacun passe environ ' + h + ' h par semaine sur des tâches répétitives. Par quoi commencer ?');
    });
    paint();
  })();

  /* ---------- FAQ : une seule question ouverte à la fois ---------- */
  (function faq() {
    var list = $$('.faq details'); if (!list.length) return;
    list.forEach(function (it) { it.addEventListener('toggle', function () { if (it.open) list.forEach(function (o) { if (o !== it && o.open) o.open = false; }); }); });
  })();

  /* ---------- Milo : boutons « Demander à Milo » ---------- */
  $$('[data-milo]').forEach(function (b) {
    b.addEventListener('click', function () { if (!window.Milo) return; var q = b.getAttribute('data-milo'); if (q) window.Milo.ask(q); else window.Milo.open(); });
  });

  /* ---------- Formulaire de contact ---------- */
  // Envoi par /api/contact. Si le service ne répond pas, la messagerie du visiteur s'ouvre avec le message prêt : aucune demande n'est perdue.
  (function contact() {
    var f = $('#ct-form'); if (!f) return;
    var st = $('#ct-status'), btn = $('button[type=submit]', f), done = $('#ct-done');
    var F = { name: $('#ct-name'), mail: $('#ct-mail'), need: $('#ct-need'), msg: $('#ct-msg'), hp: $('#ct-site') };
    function err(el, msg) { var e = d.getElementById(el.id + '-e'); el.setAttribute('aria-invalid', msg ? 'true' : 'false'); if (e) e.textContent = msg || ''; return !msg; }
    function check() {
      var ok = true, first = null;
      [[F.name, F.name.value.trim() ? '' : 'Indiquez votre prénom.'],
       [F.mail, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(F.mail.value.trim()) ? '' : 'Indiquez une adresse e-mail valide, par exemple nom@entreprise.fr.'],
       [F.need, F.need.value ? '' : 'Choisissez le besoin qui vous correspond le mieux.']].forEach(function (p) { if (!err(p[0], p[1])) { ok = false; first = first || p[0]; } });
      return { ok: ok, first: first };
    }
    [F.name, F.mail, F.need].forEach(function (el) { el.addEventListener('blur', function () { if (el.getAttribute('aria-invalid') === 'true') check(); }); el.addEventListener('change', function () { if (el.getAttribute('aria-invalid') === 'true') check(); }); });
    function say(text, cls) { st.className = 'form-st' + (cls ? ' ' + cls : ''); st.textContent = text; }
    function byMail(data) {
      var body = 'Prénom : ' + data.name + '\nEmail : ' + data.email + '\nBesoin : ' + data.need + '\n\n' + data.message;
      var url = 'mailto:contact@bridge-agency.eu?subject=' + encodeURIComponent('Demande depuis le site : ' + data.need) + '&body=' + encodeURIComponent(body);
      say('Votre messagerie s’ouvre avec le message prêt à envoyer. Si rien ne s’ouvre, écrivez à contact@bridge-agency.eu.', 'ok');
      window.location.href = url;
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var c = check();
      if (!c.ok) { c.first.focus(); say('Merci de compléter les champs indiqués.', 'err'); return; }
      if (btn.getAttribute('aria-busy') === 'true') return;
      var data = { name: F.name.value.trim(), email: F.mail.value.trim(), need: F.need.value, message: F.msg.value.trim(), website: F.hp ? F.hp.value : '' };
      if (!window.fetch) { byMail(data); return; }
      btn.setAttribute('aria-busy', 'true'); say('Envoi en cours…');
      var ctrl = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctrl) ctrl.abort(); }, 9000);
      fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
        .then(function (j) {
          if (!j || !j.ok) return Promise.reject(0);
          f.reset(); say('');
          if (done) { $('[data-name]', done).textContent = data.name; f.hidden = true; done.hidden = false; done.focus(); }
          else say('Message envoyé. Merci ' + data.name + ', Anas vous répond personnellement.', 'ok');
        })
        .catch(function () { byMail(data); })
        .then(function () { clearTimeout(t); btn.removeAttribute('aria-busy'); });
    });
    var again = $('#ct-again');
    if (again) again.addEventListener('click', function () { done.hidden = true; f.hidden = false; F.name.focus(); });
  })();

  /* ---------- Année ---------- */
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
