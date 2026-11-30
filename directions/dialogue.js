(function () {
  var M = BRIDGE_METIERS, keys = Object.keys(M), $ = function (id) { return document.getElementById(id); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, typing = 0;
  var DET = { 'auto-ecole': 'une auto-école', 'immobilier': 'une agence immobilière', 'artisan': 'une entreprise du bâtiment', 'cabinet': 'un cabinet' };
  var CONV = {
    'auto-ecole': [
      ['Bonjour, je voudrais inscrire ma fille au permis B. Il faut quoi ?', 'Bonjour, avec plaisir. Voici nos formules et la liste des pièces à fournir. Je vous propose un rendez-vous d’inscription mardi ou jeudi.'],
      ['Désolé, je ne pourrai pas venir à ma leçon de demain 10 h.', 'Bonjour Léa, c’est noté. Il reste un créneau jeudi à 14 h avec le même moniteur. Je vous le réserve ?'],
      ['Voilà mon dossier pour l’inscription.', 'Merci Hugo. Il manque seulement votre justificatif de domicile. Vous pouvez l’envoyer en réponse à ce message.'],
      ['Vous êtes ouverts samedi ?', 'Bonjour, oui, l’accueil est ouvert le samedi matin. Souhaitez-vous un rendez-vous ?']
    ],
    'immobilier': [
      ['Bonjour, l’appartement rue Marceau est-il encore disponible ? On aimerait le visiter.', 'Bonjour, il est toujours disponible. Pour préparer la visite, quel est votre budget et avez-vous un accord de financement ?'],
      ['C’est bien demain 18 h pour la visite ?', 'Bonjour, oui, rendez-vous demain à 18 h au 12 rue Marceau. Votre conseiller vous attendra devant l’immeuble.'],
      ['Comment s’est passée la visite de cet après-midi ?', 'Bonjour Madame Roux, le couple a apprécié la luminosité et s’interroge sur les charges. Voici le compte rendu complet.'],
      ['Bonjour, nous cherchons un 3 pièces à Vincennes.', 'Bonjour, merci. Je crée votre fiche de recherche et je vous envoie les biens correspondants dès qu’ils arrivent.']
    ],
    'artisan': [
      ['Bonjour, pouvez-vous refaire notre salle de bains de 6 m² ?', 'Bonjour, merci pour votre demande. Pour préparer le devis, pouvez-vous m’envoyer deux photos de la pièce ?'],
      ['(Devis envoyé il y a deux semaines, sans réponse)', 'Bonjour Monsieur Petit, avez-vous pu regarder notre devis pour la cuisine ? Je reste disponible pour l’ajuster.'],
      ['(Chantier marqué terminé dans le planning)', 'Bonjour Madame Lefèvre, le chantier est terminé. Vous trouverez ci-joint la facture correspondante.'],
      ['Vous passez quand pour la fuite ?', 'Bonjour, notre plombier peut passer mercredi entre 8 h et 10 h. Ce créneau vous convient-il ?']
    ],
    'cabinet': [
      ['(Relevés bancaires de mars manquants au dossier)', 'Bonjour Monsieur Garnier, il nous manque vos relevés de mars. Vous pouvez les déposer ici avant le 15.'],
      ['Bonjour, voici la facture de mon fournisseur pour février.', 'Merci, elle est classée dans votre dossier 2026, rubrique achats.'],
      ['(Échéance de TVA dans dix jours)', 'Bonjour Madame Bernard, votre déclaration de TVA est due le 24. Merci de nous transmettre vos pièces d’ici là.'],
      ['Je voudrais un rendez-vous pour parler de ma création de société.', 'Bonjour, avec plaisir. Je vous propose lundi à 10 h ou mercredi à 15 h au cabinet.']
    ]
  };
  $('m').innerHTML = keys.map(function (k) { return '<option value="' + k + '">' + DET[k] + '</option>'; }).join('');
  function tasks() { var m = M[$('m').value]; $('t').innerHTML = m.tasks.map(function (t, i) { return '<option value="' + i + '">' + t.title.replace(/[«»]/g, '').trim().toLowerCase() + '</option>'; }).join(''); }
  function play() {
    var k = $('m').value, m = M[k], n = +$('t').value || 0, c = CONV[k][n], t = m.tasks[n];
    $('wt').textContent = m.company + ' (exemple)';
    $('from').textContent = t.from;
    $('promise').textContent = m.promise;
    $('in').textContent = c[0];
    var out = $('out'), d = $('draft'); clearInterval(typing); d.classList.remove('show');
    if (reduce) { out.textContent = c[1]; d.classList.add('show'); return; }
    var i = 0; out.innerHTML = '<span class="caret"></span>';
    typing = setInterval(function () {
      i += 2; out.innerHTML = ''; out.appendChild(document.createTextNode(c[1].slice(0, i)));
      if (i >= c[1].length) { clearInterval(typing); d.classList.add('show'); } else out.insertAdjacentHTML('beforeend', '<span class="caret"></span>');
    }, 24);
  }
  $('m').addEventListener('change', function () { tasks(); play(); });
  $('t').addEventListener('change', play);
  tasks(); play();
  $('icons').innerHTML = ['car', 'home', 'wrench', 'briefcase', 'chat', 'shield', 'receipt', 'plug'].map(function (i) { return icon(i); }).join('');
})();
