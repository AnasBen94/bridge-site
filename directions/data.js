/* Phase 2 : données communes aux trois directions (maquettes, non définitives).
   Chaque métier a une entreprise fictive, marquée « Exemple », et quatre tâches que l'agent traite. */
window.BRIDGE_METIERS = {
  'auto-ecole': {
    label: 'Auto-écoles',
    short: 'auto-école',
    icon: 'car',
    promise: 'Vos demandes d’inscription traitées, vos élèves relancés, votre planning à jour.',
    company: 'Auto-école des Lilas',
    tasks: [
      { icon: 'mail', title: 'Demande d’inscription', from: 'Formulaire du site', result: 'Tarifs et pièces à fournir envoyés' },
      { icon: 'cal', title: 'Leçon annulée', from: 'SMS d’un élève', result: 'Nouveau créneau proposé' },
      { icon: 'doc', title: 'Dossier incomplet', from: 'Inscription en cours', result: 'Pièce manquante réclamée' },
      { icon: 'chat', title: '« Vous êtes ouverts samedi ? »', from: 'WhatsApp', result: 'Réponse prête à valider' }
    ]
  },
  'immobilier': {
    label: 'Agences immobilières',
    short: 'agence immobilière',
    icon: 'home',
    promise: 'Vos demandes de visite triées, vos acquéreurs relancés, vos propriétaires informés.',
    company: 'Agence Marceau Immobilier',
    tasks: [
      { icon: 'mail', title: 'Demande de visite', from: 'Portail d’annonces', result: 'Budget et financement demandés' },
      { icon: 'cal', title: 'Visite confirmée', from: 'Agenda', result: 'Rappel envoyé la veille' },
      { icon: 'doc', title: 'Compte rendu de visite', from: 'Notes du conseiller', result: 'Envoyé au propriétaire' },
      { icon: 'user', title: 'Nouvel acquéreur', from: 'Formulaire du site', result: 'Fiche créée dans le CRM' }
    ]
  },
  'artisan': {
    label: 'Artisans et BTP',
    short: 'entreprise du bâtiment',
    icon: 'wrench',
    promise: 'Vos devis préparés, vos relances parties, vos factures prêtes à envoyer.',
    company: 'Morel Rénovation',
    tasks: [
      { icon: 'mail', title: 'Demande de devis', from: 'E-mail', result: 'Brouillon de devis à valider' },
      { icon: 'doc', title: 'Devis sans réponse', from: 'Logiciel de devis', result: 'Relance envoyée' },
      { icon: 'receipt', title: 'Chantier terminé', from: 'Planning', result: 'Facture préparée' },
      { icon: 'chat', title: '« Vous passez quand ? »', from: 'WhatsApp', result: 'Réponse prête à valider' }
    ]
  },
  'cabinet': {
    label: 'Cabinets',
    short: 'cabinet',
    icon: 'briefcase',
    promise: 'Vos pièces réclamées, vos e-mails classés par dossier, vos échéances rappelées.',
    company: 'Cabinet Varenne, expertise comptable',
    tasks: [
      { icon: 'doc', title: 'Relevés manquants', from: 'Dossier client', result: 'Pièces réclamées au client' },
      { icon: 'mail', title: 'E-mail d’un client', from: 'Boîte partagée', result: 'Classé dans son dossier' },
      { icon: 'cal', title: 'Échéance de TVA', from: 'Calendrier fiscal', result: 'Rappel envoyé au client' },
      { icon: 'user', title: 'Prise de rendez-vous', from: 'Site du cabinet', result: 'Créneau confirmé' }
    ]
  }
};

window.BRIDGE_PRIX = [
  { name: 'Audit', price: 'Offert', unit: '', text: 'Nous repérons ensemble ce qui vaut la peine d’être automatisé.' },
  { name: 'Projet sur mesure', price: '1 500 €', unit: 'HT, à partir de', text: 'Une automatisation dans vos outils, testée avant la mise en service.' },
  { name: 'Assistant IA', price: '2 500 €', unit: 'HT, à partir de', text: 'Il répond à vos clients et agit dans votre messagerie et votre CRM.' },
  { name: 'Suivi mensuel', price: '190 €', unit: 'HT par mois, à partir de', text: 'Surveillance, corrections et petits ajustements.' }
];
window.BRIDGE_AUDIT = 'https://meetings-eu1.hubspot.com/anas-ben-abdallah';

/* Icônes : un seul style, trait arrondi épais, sans fond. */
(function () {
  var P = {
    car: '<path d="M5 17h14v-4.5l-1.8-4.6A2 2 0 0 0 15.3 6.6H8.7a2 2 0 0 0-1.9 1.3L5 12.5Z"/><path d="M5 12.5h14M6 17v2.5M18 17v2.5"/><path d="M8 15h.01M16 15h.01"/>',
    home: '<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-.6-.6-2.6z"/>',
    briefcase: '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M9 7.5V5.5h6v2M3.5 12.5h17"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    doc: '<path d="M14 2.5H7A2.5 2.5 0 0 0 4.5 5v14A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V8Z"/><path d="M14 2.5V8h5.5M8.5 13h7M8.5 17h7"/>',
    chat: '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    spark: '<path d="M12 3c.6 4.7 4.3 8.4 9 9-4.7.6-8.4 4.3-9 9-.6-4.7-4.3-8.4-9-9 4.7-.6 8.4-4.3 9-9Z"/>',
    plug: '<path d="M9 2.5V8M15 2.5V8M6 8h12v3a6 6 0 0 1-12 0ZM12 17v4.5"/>',
    camera: '<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    down: '<path d="M6 9l6 6 6-6"/>'
  };
  var s = '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs><linearGradient id="icGrad" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22"><stop offset="0" stop-color="#04CBFC"/><stop offset="1" stop-color="#86FBA6"/></linearGradient></defs>';
  Object.keys(P).forEach(function (k) {
    s += '<symbol id="i-' + k + '" viewBox="0 0 24 24"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + P[k] + '</g></symbol>';
  });
  document.body.insertAdjacentHTML('afterbegin', s + '</svg>');
})();
window.icon = function (id, cls) { return '<svg class="' + (cls || 'ic') + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; };
