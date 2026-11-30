// Générateur statique léger : les pages partagent en-tête, pied de page, prix et métiers.
// Entrée : site/ · Sortie : _site/ (publiée par Vercel). Les fonctions api/ restent à la racine.
module.exports = function (cfg) {
  cfg.addPassthroughCopy({ assets: 'assets', 'favicon.ico': 'favicon.ico', 'robots.txt': 'robots.txt' });
  // Espaces insécables : avant € et %, entre groupes de chiffres, avant ? ! : ; (espace fine)
  cfg.addFilter('nbsp', (s) => String(s)
    .replace(/(\d) (\d{3})/g, '$1&nbsp;$2')
    .replace(/(\d) ?(€|%)/g, '$1&nbsp;$2')
    .replace(/ ([?!:;»])/g, '&#8239;$1')
    .replace(/« /g, '«&nbsp;'));
  // Vercel sert les pages sans barre finale (trailingSlash: false)
  cfg.addFilter('clean', (u) => (u && u !== '/' ? String(u).replace(/index\.html$/, '').replace(/\/$/, '') : '/'));
  return {
    dir: { input: 'site', output: '_site', includes: '_includes', data: '_data' },
    templateFormats: ['njk'],
    htmlTemplateEngine: 'njk'
  };
};
