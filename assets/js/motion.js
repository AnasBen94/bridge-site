/* Classe de mouvement pour les pages encore sur site.css (mentions légales). */
(function(d){var h=d.documentElement,r=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;h.classList.add(r?'no-motion':'motion');setTimeout(function(){if(!h.classList.contains('ready')){h.classList.remove('motion');h.classList.add('no-motion');}},4000);})(document);
