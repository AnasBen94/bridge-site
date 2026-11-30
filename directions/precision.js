(function () {
  var M = BRIDGE_METIERS, keys = Object.keys(M), cur = keys[0], task = 0, timers = [];
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };
  $('metiers').innerHTML = keys.map(function (k) { return '<li><button type="button" data-k="' + k + '">' + icon(M[k].icon) + '<span>' + M[k].label + '</span>' + icon('arrow', 'ic go') + '</button></li>'; }).join('');
  $('metiers').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { cur = b.dataset.k; task = 0; render(); } });
  $('tasks').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { task = +b.dataset.i; renderTasks(); play(); } });
  $('replay').addEventListener('click', play);
  function render() {
    [].forEach.call($('metiers').querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.dataset.k === cur); });
    $('promise').textContent = M[cur].promise; renderTasks(); play();
  }
  function renderTasks() {
    $('tasks').innerHTML = M[cur].tasks.map(function (t, i) { return '<li><button type="button" data-i="' + i + '" aria-pressed="' + (i === task) + '">' + icon(t.icon) + '<span>' + t.title + '</span>' + icon('arrow') + '</button></li>'; }).join('');
  }
  function play() {
    timers.forEach(clearTimeout); timers = [];
    var m = M[cur], t = m.tasks[task];
    $('wt').textContent = m.company + ' (exemple)';
    var steps = [
      { ic: t.icon, k: 'Déclencheur', b: t.title, p: 'Reçu via ' + t.from.toLowerCase() + '.' },
      { ic: 'spark', k: 'L’agent', b: 'Lit, vérifie et prépare', p: 'Il s’appuie sur vos tarifs, votre agenda et vos fichiers.' },
      { ic: 'check', k: 'Vous', b: 'Validez en un clic', p: 'Rien ne part sans votre accord, sauf si vous le décidez.' },
      { ic: 'mail', k: 'Résultat', b: t.result, p: 'Votre outil est mis à jour au même moment.' }
    ];
    $('steps').innerHTML = steps.map(function (s) { return '<li class="step"><span class="node">' + icon(s.ic) + '</span><div><small>' + s.k + '</small><b>' + s.b + '</b><p>' + s.p + '</p></div></li>'; }).join('');
    var li = $('steps').children;
    for (var i = 0; i < li.length; i++) (function (i) {
      if (reduce) { li[i].classList.add('on', 'done'); return; }
      timers.push(setTimeout(function () { li[i].classList.add('on'); }, 120 + i * 520));
      timers.push(setTimeout(function () { li[i].classList.add('done'); }, 120 + i * 520 + 200));
    })(i);
  }
  render();
  $('icons').innerHTML = ['car', 'home', 'wrench', 'briefcase', 'mail', 'cal', 'doc', 'spark'].map(function (i) { return icon(i); }).join('');
})();
