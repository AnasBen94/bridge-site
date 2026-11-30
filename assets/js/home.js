/* Bridge · accueil (v9) : phrase à compléter et scénario, en-tête, formulaire de contact.
   Sans dépendance. Les animations passent par transform et opacity, et respectent la réduction des animations. */
(function () {
  'use strict';
  var d = document, html = d.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  html.classList.add('js', reduce ? 'no-motion' : 'motion');
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* Métiers et tâches : une seule source, site/_data/metiers.json, insérée dans la page par Eleventy */
  var M = {};
  try { JSON.parse(($('#bridge-metiers') || {}).textContent || '[]').forEach(function (m) { M[m.id] = m; }); } catch (e) { M = {}; }

  /* ---------- En-tête : filet quand on défile, Milo visible après le premier écran sur mobile ---------- */
  var top = $('#top'), hero = $('.hero');
  if ('IntersectionObserver' in window && hero) {
    var sentinel = d.createElement('div'); sentinel.setAttribute('aria-hidden', 'true'); sentinel.style.height = '1px';
    d.body.insertBefore(sentinel, d.body.firstChild);
    new IntersectionObserver(function (e) { top.classList.toggle('is-stuck', !e[0].isIntersecting); }).observe(sentinel);
    new IntersectionObserver(function (e) { html.classList.toggle('past-hero', !e[0].isIntersecting); }, { rootMargin: '-40% 0px 0px 0px' }).observe(hero);
  }

  /* ---------- La phrase à compléter et le scénario ---------- */
  var selM = $('#b-metier'), selT = $('#b-tache'), steps = $('#steps'), timers = [];
  if (selM && selT && steps && M[selM.value]) {
    $('#builder').addEventListener('submit', function (e) { e.preventDefault(); });
    var fillTasks = function () {
      var m = M[selM.value];
      selT.innerHTML = m.tasks.map(function (t, i) { return '<option value="' + i + '">' + esc(t.label) + '</option>'; }).join('');
    };
    var icon = function (id) { return '<svg class="ic" aria-hidden="true"><use href="#' + id + '"/></svg>'; };
    var play = function (animate) {
      var m = M[selM.value], t = m.tasks[+selT.value || 0];
      $('#promise').textContent = m.promise;
      $('#win-co').textContent = m.company + ' (exemple)';
      var rows = [
        [t.icon, 'Déclencheur', t.trigger, t.source],
        ['i-spark', 'L’agent', t.agent, t.agentDetail],
        ['i-check', 'Vous', 'Validez en un clic', 'Rien ne part sans votre accord, sauf si vous le décidez.'],
        [t.icon === 'i-chat' ? 'i-chat' : 'i-mail', 'Résultat', t.result, t.resultDetail]
      ];
      timers.forEach(clearTimeout); timers = [];
      steps.innerHTML = rows.map(function (r) {
        return '<li class="step"><span class="node">' + icon(r[0]) + '</span><div><span class="label">' + r[1] + '</span><b>' + esc(r[2]) + '</b><p>' + esc(r[3]) + '</p></div></li>';
      }).join('');
      if (!animate || reduce) { steps.classList.remove('is-playing'); return; }
      steps.classList.add('is-playing');
      $$('.step', steps).forEach(function (li, i) {
        timers.push(setTimeout(function () { li.classList.add('on'); }, 60 + i * 380));
        timers.push(setTimeout(function () { li.classList.add('done'); }, 60 + i * 380 + 240));
      });
    };
    if (selM.tagName === 'SELECT') selM.addEventListener('change', function () { fillTasks(); play(true); });
    selT.addEventListener('change', function () { play(true); });
    $$('[data-metier]').forEach(function (a) {
      a.addEventListener('click', function () { selM.value = a.getAttribute('data-metier'); fillTasks(); play(true); setTimeout(function () { selT.focus({ preventScroll: true }); }, reduce ? 0 : 450); });
    });
    // Le premier scénario se construit une fois, à l'arrivée sur la page
    fillTasks(); play(true);
  }

  /* ---------- Formulaire de contact ---------- */
  // Envoi par /api/contact. Si le service ne répond pas, le message s'ouvre dans la messagerie du visiteur : aucune demande n'est perdue.
  (function contact() {
    var f = $('#ct-form'); if (!f) return;
    var st = $('#ct-status'), btn = $('button[type="submit"]', f);
    var F = { name: $('#ct-name'), mail: $('#ct-mail'), need: $('#ct-need'), msg: $('#ct-msg'), hp: $('#ct-site') };
    function err(el, msg) {
      var e = d.getElementById(el.id + '-e');
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg) el.setAttribute('aria-describedby', el.id + '-e'); else el.removeAttribute('aria-describedby');
      if (e) e.textContent = msg || '';
      return !msg;
    }
    function check() {
      var ok = true, first = null;
      [F.name, F.mail, F.need].map(function (el) { return [el, rules[el.id]()]; }).forEach(function (p) { if (!err(p[0], p[1])) { ok = false; first = first || p[0]; } });
      return { ok: ok, first: first };
    }
    // L'erreur d'un champ s'efface pendant la saisie, jamais au moment du clic : le bouton ne bouge pas sous la souris
    var rules = {
      'ct-name': function () { return F.name.value.trim() ? '' : 'Indiquez votre prénom.'; },
      'ct-mail': function () { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(F.mail.value.trim()) ? '' : 'Indiquez une adresse e-mail valide, par exemple nom@entreprise.fr.'; },
      'ct-need': function () { return F.need.value ? '' : 'Choisissez le besoin qui vous correspond le mieux.'; }
    };
    [F.name, F.mail, F.need].forEach(function (el) {
      ['input', 'change'].forEach(function (t) { el.addEventListener(t, function () { if (el.getAttribute('aria-invalid') === 'true' && !rules[el.id]()) err(el, ''); }); });
    });
    function say(text, kind) { st.classList.toggle('is-ok', kind === 'ok'); st.classList.toggle('is-err', kind === 'err'); st.textContent = text; }
    function byMail(data) {
      var body = 'Prénom : ' + data.name + '\nE-mail : ' + data.email + '\nBesoin : ' + data.need + '\n\n' + data.message;
      var url = 'mailto:contact@bridge-agency.eu?subject=' + encodeURIComponent('Demande depuis le site : ' + data.need) + '&body=' + encodeURIComponent(body);
      say('L’envoi direct n’a pas abouti. Votre messagerie s’ouvre avec le message prêt à partir. Si rien ne s’ouvre, écrivez à contact@bridge-agency.eu.', 'err');
      window.location.href = url;
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var c = check();
      if (!c.ok) { c.first.focus(); say('Merci de corriger les champs indiqués.', 'err'); return; }
      if (btn.classList.contains('is-busy')) return;
      var data = { name: F.name.value.trim(), email: F.mail.value.trim(), need: F.need.value, message: F.msg.value.trim(), website: F.hp ? F.hp.value : '' };
      if (!window.fetch) { byMail(data); return; }
      btn.classList.add('is-busy'); btn.setAttribute('aria-disabled', 'true'); btn.textContent = 'Envoi en cours…'; say('Envoi en cours…');
      var ctrl = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctrl) ctrl.abort(); }, 9000);
      fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
        .then(function (j) {
          if (!j || !j.ok) return Promise.reject(0);
          f.reset();
          say('Message envoyé. Merci ' + data.name + ', Anas vous répond personnellement.', 'ok');
        })
        .catch(function () { byMail(data); })
        .then(function () { clearTimeout(t); btn.classList.remove('is-busy'); btn.removeAttribute('aria-disabled'); btn.textContent = 'Envoyer le message'; });
    });
  })();

  /* Milo attend la fin du chargement pour apparaître */
  window.addEventListener('load', function () { window.dispatchEvent(new Event('bridge:intro')); });
})();
