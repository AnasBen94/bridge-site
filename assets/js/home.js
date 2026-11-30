/* Bridge — accueil v9 : menu mobile, apparitions, formulaire de contact. */
(function () {
  'use strict';
  var d = document, h = d.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  h.classList.add(reduce ? 'no-motion' : 'motion');

  /* Menu mobile */
  var burger = d.querySelector('.burger'), mnav = d.getElementById('mnav');
  function closeMenu() { burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Ouvrir le menu'); mnav.hidden = true; }
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      if (open) { closeMenu(); } else { burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Fermer le menu'); mnav.hidden = false; }
    });
    mnav.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeMenu(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  }

  /* Lien actif dans la navigation */
  var links = [].slice.call(d.querySelectorAll('.links a'));
  var secs = links.map(function (a) { return d.querySelector(a.getAttribute('href')); });
  function onScroll() {
    var y = window.scrollY + 140, cur = -1;
    secs.forEach(function (s, i) { if (s && s.offsetTop <= y) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Apparitions au défilement */
  var items = d.querySelectorAll('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }
  /* Filet de sécurité : rien ne reste invisible, même si l'observateur ne se déclenche pas */
  function showAll() { items.forEach(function (el) { el.classList.add('in'); }); }
  setTimeout(showAll, 2500);
  window.addEventListener('scroll', function once() { setTimeout(showAll, 900); window.removeEventListener('scroll', once); }, { passive: true });

  /* Bandeau de logos : contenu doublé pour une boucle continue */
  var row = d.querySelector('.lg-row');
  if (row && !reduce) { row.innerHTML += row.innerHTML; [].slice.call(row.children).slice(row.children.length / 2).forEach(function (c) { c.setAttribute('aria-hidden', 'true'); }); }

  /* Formulaire de contact : POST /api/contact { name, email, need, message?, website? } */
  var form = d.getElementById('ct-form'), status = d.getElementById('ct-status');
  if (!form) return;
  function setStatus(t, cls) { status.textContent = t; status.className = 'status' + (cls ? ' ' + cls : ''); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, ok = true;
    ['name', 'email', 'need'].forEach(function (n) {
      var el = f[n], v = (el.value || '').trim(), bad = !v || (n === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v));
      el.classList.toggle('bad', bad); el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad && ok) { el.focus(); ok = false; }
    });
    if (!ok) { setStatus('Vérifiez les champs en rouge.', 'err'); return; }
    var data = { name: f.name.value.trim(), email: f.email.value.trim(), need: f.need.value, message: f.message.value.trim(), website: f.website.value };
    var btn = form.querySelector('button'); btn.disabled = true; setStatus('Envoi en cours…');
    var ctrl = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    function mailto() {
      var body = 'Prénom : ' + data.name + '\nE-mail : ' + data.email + '\nBesoin : ' + data.need + (data.message ? '\n\n' + data.message : '');
      window.location.href = 'mailto:contact@bridge-agency.eu?subject=' + encodeURIComponent('Demande depuis le site : ' + data.need) + '&body=' + encodeURIComponent(body);
      setStatus('Votre messagerie s’ouvre pour envoyer le message.', 'ok');
    }
    fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) {
        if (r.ok) { form.reset(); setStatus('Merci, votre message est bien parti. Anas vous répond rapidement.', 'ok'); }
        else if (r.status === 501) { mailto(); }
        else if (r.status === 429) { setStatus('Trop d’envois en peu de temps. Réessayez dans une minute.', 'err'); }
        else { setStatus('L’envoi n’a pas abouti. Écrivez-nous à contact@bridge-agency.eu.', 'err'); }
      })
      .catch(function () { mailto(); })
      .then(function () { clearTimeout(t); btn.disabled = false; });
  });
})();
