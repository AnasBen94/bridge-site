/* Bridge · calculateur de la page tarifs. Compare la valeur du temps récupéré au coût de la première année. */
(function () {
  'use strict';
  var R = window.BridgeROI, form = document.getElementById('calc');
  if (!R || !form) return;
  var nf = function (n, dec) { return Number(n).toLocaleString('fr-FR', { maximumFractionDigits: dec || 0, minimumFractionDigits: dec || 0 }); };
  var eur = function (n) { return nf(Math.round(n)) + ' €'; };
  var out = function (id, text) { document.getElementById(id).textContent = text; };
  function read() {
    var v = {};
    ['people', 'hours', 'rate', 'share', 'invest', 'tools'].forEach(function (k) { v[k] = form.elements[k].value; });
    return v;
  }
  function paint() {
    var r = R.compute(read()), cost = r.input.invest + r.toolsYear, net = r.value - cost;
    out('o-hours', nf(r.hours) + ' h');
    out('o-value', eur(r.value));
    out('o-cost', eur(cost));
    out('o-net', (net < 0 ? '− ' : '') + eur(Math.abs(net)));
    out('o-payback', isFinite(r.payback) ? nf(r.payback, 1) + ' mois' : 'non rentable avec ces hypothèses');
  }
  form.addEventListener('input', paint);
  form.addEventListener('change', function (e) {
    // une valeur hors limites est ramenée dans les limites quand le champ est quitté
    var el = e.target; if (!el.name) return;
    el.value = R.clampField(el.name, el.value); paint();
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  paint();
})();
