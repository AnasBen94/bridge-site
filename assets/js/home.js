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

  /* Métiers : chaque tâche = [libellé du choix, icône, déclencheur, source, ce que prépare l'agent, résultat, mise à jour] */
  var M = {
    'auto-ecole': {
      company: 'Auto-école des Lilas',
      promise: 'Vos demandes d’inscription traitées, vos élèves relancés, votre planning à jour.',
      tasks: [
        ['les demandes d’inscription', 'i-mail', 'Demande d’inscription', 'Reçue par le formulaire du site.', 'Prépare la réponse', 'Avec vos tarifs, la liste des pièces et deux créneaux d’inscription.', 'Tarifs et pièces envoyés', 'La fiche de l’élève est créée au même moment.'],
        ['les leçons annulées', 'l-cal', 'Leçon annulée', 'Un élève prévient par SMS.', 'Cherche un nouveau créneau', 'Dans le planning du même moniteur, sur les jours qui suivent.', 'Nouveau créneau proposé', 'Le planning est mis à jour dès que l’élève accepte.'],
        ['les dossiers incomplets', 'i-doc', 'Dossier incomplet', 'Une inscription attend une pièce.', 'Repère la pièce manquante', 'Et rédige un message clair pour l’élève.', 'Pièce réclamée à l’élève', 'Une relance est prévue si rien n’arrive.'],
        ['les questions des élèves', 'i-chat', '« Vous êtes ouverts samedi ? »', 'Un message arrive sur WhatsApp.', 'Rédige la réponse', 'À partir de vos horaires et de vos tarifs.', 'Réponse envoyée', 'La conversation est rangée dans la fiche de l’élève.']
      ]
    },
    'immobilier': {
      company: 'Agence Marceau Immobilier',
      promise: 'Vos demandes de visite triées, vos acquéreurs relancés, vos propriétaires informés.',
      tasks: [
        ['les demandes de visite', 'i-mail', 'Demande de visite', 'Reçue par un portail d’annonces.', 'Qualifie le contact', 'Il demande le budget et le financement, puis propose des créneaux.', 'Visite proposée', 'Le contact est enregistré dans votre CRM.'],
        ['les rappels de visite', 'l-cal', 'Visite confirmée', 'Inscrite dans l’agenda du conseiller.', 'Prépare le rappel', 'Avec l’adresse, l’heure et le nom du conseiller.', 'Rappel envoyé la veille', 'Une annulation libère le créneau dans l’agenda.'],
        ['les comptes rendus aux propriétaires', 'i-doc', 'Visite terminée', 'Le conseiller dicte ses notes.', 'Rédige le compte rendu', 'Clair, poli, sans jargon, à partir des notes.', 'Compte rendu envoyé', 'Le propriétaire le reçoit le jour même.'],
        ['les nouveaux acquéreurs', 'i-user', 'Nouvel acquéreur', 'Il remplit le formulaire du site.', 'Crée sa fiche de recherche', 'Secteur, surface, budget, à partir de sa demande.', 'Fiche créée dans le CRM', 'Les nouveaux biens correspondants lui sont signalés.']
      ]
    },
    'artisan': {
      company: 'Morel Rénovation',
      promise: 'Vos devis préparés, vos relances parties, vos factures prêtes à envoyer.',
      tasks: [
        ['les demandes de devis', 'i-mail', 'Demande de devis', 'Reçue par e-mail.', 'Prépare un brouillon de devis', 'Avec votre grille de prix. Il demande des photos s’il en manque.', 'Brouillon prêt à valider', 'Le devis part dès que vous l’approuvez.'],
        ['les devis sans réponse', 'i-doc', 'Devis sans réponse', 'Envoyé depuis votre logiciel de devis.', 'Rédige une relance', 'Courte et polie, au bon moment.', 'Relance envoyée', 'Une réponse du client arrête les relances.'],
        ['la facturation des chantiers', 'i-receipt', 'Chantier terminé', 'Marqué comme fini dans le planning.', 'Prépare la facture', 'À partir du devis signé et des acomptes déjà versés.', 'Facture prête à envoyer', 'Elle est classée avec le chantier.'],
        ['les questions des clients', 'i-chat', '« Vous passez quand ? »', 'Un message arrive sur WhatsApp.', 'Rédige la réponse', 'À partir de votre planning d’interventions.', 'Créneau proposé', 'Le rendez-vous s’inscrit dans votre agenda.']
      ]
    },
    'cabinet': {
      company: 'Cabinet Varenne',
      promise: 'Vos pièces réclamées, vos e-mails classés par dossier, vos échéances rappelées.',
      tasks: [
        ['les pièces manquantes', 'i-doc', 'Relevés manquants', 'Un dossier client attend ses pièces.', 'Rédige la demande', 'Il liste précisément ce qui manque et la date limite.', 'Pièces réclamées au client', 'Une relance est prévue si rien n’arrive.'],
        ['le classement des e-mails', 'i-mail', 'E-mail d’un client', 'Arrivé dans la boîte partagée.', 'Identifie le dossier', 'Client, exercice et type de document.', 'E-mail classé', 'La pièce jointe est rangée dans le bon dossier.'],
        ['les rappels d’échéances', 'l-cal', 'Échéance de TVA', 'Inscrite au calendrier du cabinet.', 'Prépare le rappel', 'Avec la date et la liste des pièces attendues.', 'Rappel envoyé au client', 'Le dossier est marqué comme suivi.'],
        ['la prise de rendez-vous', 'i-user', 'Demande de rendez-vous', 'Envoyée par le site du cabinet.', 'Propose des créneaux', 'Selon l’agenda de la personne concernée.', 'Rendez-vous confirmé', 'Il s’inscrit dans l’agenda du cabinet.']
      ]
    }
  };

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
  if (selM && selT && steps) {
    $('#builder').addEventListener('submit', function (e) { e.preventDefault(); });
    var fillTasks = function () {
      var m = M[selM.value];
      selT.innerHTML = m.tasks.map(function (t, i) { return '<option value="' + i + '">' + esc(t[0]) + '</option>'; }).join('');
    };
    var icon = function (id) { return '<svg class="ic" aria-hidden="true"><use href="#' + id + '"/></svg>'; };
    var play = function (animate) {
      var m = M[selM.value], t = m.tasks[+selT.value || 0];
      $('#promise').textContent = m.promise;
      $('#win-co').textContent = m.company + ' (exemple)';
      var rows = [
        [t[1], 'Déclencheur', t[2], t[3]],
        ['i-spark', 'L’agent', t[4], t[5]],
        ['i-check', 'Vous', 'Validez en un clic', 'Rien ne part sans votre accord, sauf si vous le décidez.'],
        [t[1] === 'i-chat' ? 'i-chat' : 'i-mail', 'Résultat', t[6], t[7]]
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
    selM.addEventListener('change', function () { fillTasks(); play(true); });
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
