(function () {
  var M = window.BRIDGE_METIERS, keys = Object.keys(M), seg = document.getElementById('seg');
  var motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (motion) document.documentElement.classList.add('motion');
  keys.forEach(function (k, i) {
    var b = document.createElement('button'); b.type = 'button'; b.role = 'tab'; b.id = 'tab-' + k;
    b.setAttribute('aria-controls', 'panel'); b.innerHTML = icon(M[k].icon) + '<span>' + M[k].label + '</span>';
    b.addEventListener('click', function () { show(k); });
    b.addEventListener('keydown', function (e) { var j = keys.indexOf(k) + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0); if (j !== keys.indexOf(k)) { j = (j + keys.length) % keys.length; show(keys[j]); document.getElementById('tab-' + keys[j]).focus(); } });
    seg.appendChild(b);
  });
  function show(k) {
    var m = M[k];
    keys.forEach(function (x) { var t = document.getElementById('tab-' + x); t.setAttribute('aria-selected', x === k); t.tabIndex = x === k ? 0 : -1; });
    document.getElementById('panel').setAttribute('aria-labelledby', 'tab-' + k);
    document.getElementById('promise').textContent = m.promise;
    document.getElementById('company').textContent = m.company + ' (exemple)';
    document.getElementById('rows').innerHTML = m.tasks.map(function (t) {
      return '<li class="row">' + icon(t.icon) + '<div><b>' + t.title + '</b><small>' + t.from + '</small></div><span class="res">' + icon('check') + t.result + '</span></li>';
    }).join('');
  }
  show(keys[0]);
  document.getElementById('prix').innerHTML = BRIDGE_PRIX.map(function (p) {
    return '<div><h3>' + p.name + '</h3><span class="price">' + p.price + '</span><span class="unit">' + (p.unit || 'sans engagement') + '</span><p>' + p.text + '</p></div>';
  }).join('');
  document.getElementById('icons').innerHTML = ['car', 'home', 'wrench', 'briefcase', 'mail', 'cal', 'doc', 'check'].map(function (i) { return icon(i); }).join('');
})();
