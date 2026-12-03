/* Bridge — accueil v10 « encre liquide ».
   Adapté du modèle Molten Ink (MIT, Kedhareswer Naidu) : un seul moteur WebGL de « metaballs »
   en trois modes (encre de l'accueil, goutte des services, encre du pied de page) et un écran
   de chargement. Couleurs Bridge : blanc, noir, dégradé cyan → menthe. Aucune dépendance. */
(function () {
  'use strict';
  var root = document.querySelector('.mi');
  if (!root) return;

  var T = { star: [0, 0.35], starCol: [0.55, 0.8], starOut: [0.9, 1.2], liquid: [0.9, 2.05], flood: [1.75, 2.35], loaderOut: [2.3, 2.7], heroIn: 2.35, scriptWrite: [2.7, 3.5], swoosh: [2.65, 3.85], gadgetIn: [2.85, 3.45] };
  var LOADER_END = T.loaderOut[1];
  var cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  var span = function (t, ab) { return cl((t - ab[0]) / (ab[1] - ab[0])); };
  var eo3 = function (x) { return 1 - Math.pow(1 - x, 3); };
  var eio3 = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };

  function swooshAt(u) {
    var P = [[0.3, 0.08], [0.55, 0.42], [0.86, 0.58], [0.76, 0.96], [0.46, 0.69], [0.2, 0.58], [0.03, 0.85]];
    var s = cl(u) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(s)), f = s - i;
    var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    var cr = function (a, b, c, d) { return 0.5 * (2 * b + (-a + c) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (-a + 3 * b - 3 * c + d) * f * f * f); };
    return [cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1])];
  }
  function inkLife(age, hold) { if (age < hold) return 1; var k = (age - hold) / 0.3; return k >= 1 ? 0 : 1 - k * k; }

  /* ---------- WebGL ---------- */
  var VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var INK_FRAG = [
    'precision highp float;',
    'uniform vec2 uRes;uniform float uDpr;uniform vec3 uPts[64];uniform int uCount;uniform float uTime;',
    'uniform vec3 uInk;uniform vec3 uInk2;uniform int uMode;uniform sampler2D uTex;uniform float uHasTex;',
    'float field(vec2 q){float f=0.;for(int i=0;i<64;i++){if(i>=uCount)break;vec3 b=uPts[i];vec2 d=q-b.xy;float k=clamp(1.-dot(d,d)/(4.*b.z*b.z+.001),0.,1.);f+=2.37*k*k*k;}return f;}',
    'void main(){',
    ' vec2 q=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr;',
    ' float f=field(q);',
    ' float w=fwidth(f)*1.2+0.02;',
    ' float a=smoothstep(1.-w,1.+w,f);',
    ' vec2 uv=gl_FragCoord.xy/uRes;',
    ' vec4 tex=uHasTex>0.5?texture2D(uTex,uv):vec4(0.);',
    ' vec3 col;',
    ' if(uMode==1){',
    '  float fs=field(q+vec2(26.,-30.));',
    '  float rim=1.-smoothstep(1.,1.6,fs);',
    '  col=mix(tex.rgb,vec3(.043,.059,.071),rim*0.9);',
    ' }else{',
    // chrome aux couleurs de Bridge : reflets cyan → menthe, éclats blancs
    '  vec3 cy=vec3(.016,.796,.988);vec3 mn=vec3(.525,.984,.651);',
    '  float ph=0.5+0.5*cos(6.2832*(f*0.22+q.x*0.0016-q.y*0.001+uTime*0.12));',
    '  vec3 irid=mix(cy,mn,ph)*(0.82+0.3*cos(6.2832*(f*0.35+uTime*0.08)));',
    '  float edge=1.-smoothstep(1.,2.4,f);',
    '  vec3 chrome=mix(vec3(.97,.99,1.),irid,.22+.78*edge);',
    '  vec3 ink=mix(uInk,uInk2,clamp(uv.x*1.2-0.1,0.,1.));',
    '  col=mix(ink,chrome,tex.r);',
    ' }',
    ' gl_FragColor=vec4(col*a,a);',
    '}'
  ].join('\n');

  // Chargement : une étoile Bridge (comme celle du logo), puis un liquide cyan → menthe
  // qui sort du centre, se rejoint et inonde l'écran en blanc. Pas de trame de points.
  var LOADER_FRAG = [
    'precision highp float;',
    'uniform vec2 uRes;uniform float uDpr;uniform float uT;',
    'float cl(float x){return clamp(x,0.,1.);}',
    'float sp(float t,float a,float b){return cl((t-a)/(b-a));}',
    'float eo(float x){return 1.-pow(1.-x,3.);}',
    'float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}',
    'float liq(vec2 q,float t,float maxD){',
    ' float go=eo(sp(t,.9,2.05));float fl=sp(t,1.75,2.35);float th=atan(q.y,q.x);float L=length(q);',
    ' float cr=26.*sp(t,.85,1.2)+fl*maxD;float d=L-cr;',
    ' for(int k=0;k<3;k++){float fk=float(k);',
    '  float R=(.1+.17*fk)*maxD*go*(1.+.07*sin(5.*th+t*(2.+fk)+fk*1.7)+.04*sin(9.*th-t*3.));',
    '  float w=(5.+5.*fk)*go*(1.+.35*sin(3.*th+t*2.+fk))+fl*fl*maxD;',
    '  d=smin(d,abs(L-R)-w,18.+fk*6.);}',
    ' return d;}',
    'float star(vec2 q,float r){vec2 a=abs(q)/max(r,.001);float s=pow(pow(a.x,.6667)+pow(a.y,.6667),1.5);return (s-1.)*r*.5;}',
    'void main(){',
    ' vec2 q=(vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr)-(uRes/uDpr)*.5;',
    ' float maxD=length(uRes/uDpr)*.5;float t=uT;',
    ' vec3 col=mix(vec3(.02,.03,.04),vec3(.04,.08,.1),cl(.5-q.y/(uRes.y/uDpr)));',
    ' vec3 cy=vec3(.016,.796,.988);vec3 mn=vec3(.525,.984,.651);',
    ' vec3 grad=mix(cy,mn,cl(.5+q.x/maxD*1.1));',
    ' float sr=46.*eo(sp(t,0.,.35))*(1.-eo(sp(t,.9,1.2)));',
    ' float ro=t*1.1;mat2 R=mat2(cos(ro),-sin(ro),sin(ro),cos(ro));',
    ' float sd=star(R*q,sr+.001);float sa=(1.-smoothstep(-1.,1.,sd))*step(.5,sr);',
    ' col=mix(col,mix(vec3(1.),grad,sp(t,.55,.8)),sa);',
    ' float aa=1.-smoothstep(-1.,1.,liq(q,t,maxD)),ar=1.-smoothstep(-1.,1.,liq(q+vec2(2.,0.),t,maxD)),ab=1.-smoothstep(-1.,1.,liq(q-vec2(2.,0.),t,maxD));',
    ' vec3 lc=mix(grad,vec3(1.),sp(t,1.85,2.3));',
    ' col=vec3(mix(col.r,lc.r,ar),mix(col.g,lc.g,aa),mix(col.b,lc.b,ab));',
    ' gl_FragColor=vec4(col,1.);',
    '}'
  ].join('\n');

  function makeGl(canvas, frag) {
    var off = function () { canvas.style.display = 'none'; return null; };
    canvas.addEventListener('webglcontextlost', off);
    var gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl || gl.isContextLost()) return off();
    gl.getExtension('OES_standard_derivatives');
    var sh = function (type, src) { var s = gl.createShader(type); if (!s) return null; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn('[mi]', gl.getShaderInfoLog(s)); return null; } return s; };
    var vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, '#extension GL_OES_standard_derivatives : enable\n' + frag);
    if (!vs || !fs) return off();
    var prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return off();
    gl.useProgram(prog);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var cache = {};
    return { gl: gl, u: function (n) { return n in cache ? cache[n] : (cache[n] = gl.getUniformLocation(prog, n)); }, tex: null };
  }
  function uploadTex(g, src) {
    var gl = g.gl; if (!g.tex) g.tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, g.tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  function paintText(ctx, el, origin, dpr) {
    var cs = getComputedStyle(el), r = el.getBoundingClientRect();
    ctx.save(); ctx.scale(dpr, dpr); ctx.fillStyle = '#fff'; ctx.textBaseline = 'alphabetic';
    ctx.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    var ls = parseFloat(cs.letterSpacing); if ('letterSpacing' in ctx) ctx.letterSpacing = (isNaN(ls) ? 0 : ls) + 'px';
    var m = ctx.measureText('Hg'), asc = m.fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.8, desc = m.fontBoundingBoxDescent || parseFloat(cs.fontSize) * 0.2;
    var pad = (r.height - (asc + desc)) / 2, raw = el.textContent || '';
    var txt = cs.textTransform === 'uppercase' ? raw.toUpperCase() : raw;
    ctx.fillText(txt, r.left - origin.left, r.top - origin.top + pad + asc); ctx.restore();
  }

  /* ---------- éléments ---------- */
  var q = function (s) { return root.querySelector(s); };
  var hero = q('.mi-hero'), loaderEl = q('.mi-loader'), lc = q('.mi-loader canvas'), inkC = q('.mi-inkc');
  var nameEl = q('.mi-name'), scriptEl = q('.mi-script'), gadget = q('.mi-gadget');
  var reel = q('.mi-reel'), reelCard = q('.mi-reel-card'), reelVid = q('.mi-reel-card video');
  var about = q('.mi-about'), edge = document.getElementById('mi-edge');
  var works = q('.mi-works'), worksC = q('.mi-works-c'), foot = q('.mi-foot'), footC = q('.mi-foot-c'), sign = q('.mi-sign b');
  var nav = q('.mi-nav');
  var cards = [].slice.call(root.querySelectorAll('[data-card]'));

  // vidéos : lecture seulement quand elles sont visibles
  var vids = [].slice.call(root.querySelectorAll('video'));
  var vio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { if (!v.src && v.dataset.src) { v.src = v.dataset.src; v.load(); } var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else if (!v.paused) v.pause();
    });
  }, { rootMargin: '200px 0px' });
  vids.forEach(function (v) { v.muted = true; var on = function () { v.classList.add('on'); }; v.addEventListener('playing', on); v.addEventListener('loadeddata', on); vio.observe(v); });

  // navigation : fond blanc après l'accueil
  var onNav = function () { if (nav) nav.classList.toggle('solid', window.scrollY > 40); };
  addEventListener('scroll', onNav, { passive: true }); onNav();

  /* ---------- horloge ---------- */
  var t0 = -1, alive = true, introSent = false;
  var now = function () { return performance.now() / 1000; };
  var skipLoader = /(^|[?&])intro=0/.test(location.search) || sessionStorageGet('mi-seen') === '1';
  function sessionStorageGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  var clock = function () { return t0 < 0 ? 0 : (skipLoader ? 99 : now() - t0); };
  var ready = new Promise(function (r) { if (gadget && !gadget.complete) { gadget.onload = r; gadget.onerror = r; } else r(); });
  Promise.race([ready, new Promise(function (r) { setTimeout(r, 2500); })]).then(function () { if (alive) t0 = now(); });
  if (skipLoader) { try { /* rien */ } catch (e) {} }
  try { sessionStorage.setItem('mi-seen', '1'); } catch (e) {}

  var lg = !skipLoader && lc ? makeGl(lc, LOADER_FRAG) : null;
  if ((skipLoader || !lg) && loaderEl) loaderEl.style.display = 'none';
  else document.documentElement.style.overflow = 'hidden';

  var inkGl = inkC ? makeGl(inkC, INK_FRAG) : null;
  var worksGl = worksC ? makeGl(worksC, INK_FRAG) : null;
  var footGl = footC ? makeGl(footC, INK_FRAG) : null;
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);

  function sizeCanvas(c, box) {
    if (!c || !box) return { w: 1, h: 1 };
    var r = box.getBoundingClientRect(), w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    return { w: w, h: h };
  }
  function paintHeroMask() {
    if (!inkGl) return; var c = document.createElement('canvas'); c.width = inkC.width; c.height = inkC.height;
    var x = c.getContext('2d'), o = hero.getBoundingClientRect();
    [nameEl, scriptEl].forEach(function (el) { if (el) paintText(x, el, o, dpr); }); uploadTex(inkGl, c);
  }
  function paintSignMask() {
    if (!footGl || !sign) return; var c = document.createElement('canvas'); c.width = footC.width; c.height = footC.height;
    paintText(c.getContext('2d'), sign, foot.getBoundingClientRect(), dpr); uploadTex(footGl, c);
  }
  function paintTiles() {
    if (!worksGl) return; var c = document.createElement('canvas'); c.width = worksC.width; c.height = worksC.height;
    var x = c.getContext('2d'), o = works.getBoundingClientRect(); x.scale(dpr, dpr);
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height);
    cards.forEach(function (el) {
      var r = el.getBoundingClientRect(), tile = el.dataset.tile || '#04CBFC';
      x.fillStyle = tile; x.fillRect(r.left - o.left, r.top - o.top, r.width + 1, r.height + 1);
      x.save(); x.beginPath(); x.rect(r.left - o.left, r.top - o.top, r.width, r.height); x.clip();
      x.fillStyle = 'rgba(11,15,18,.9)'; x.font = '700 ' + Math.round(r.width * 0.16) + "px 'DM Sans', system-ui, sans-serif"; x.textBaseline = 'middle';
      var t = (el.querySelector('.mi-meta b') || {}).textContent || '';
      x.fillText(t.split(' ')[0], r.left - o.left - r.width * 0.03, r.top - o.top + r.height * 0.22);
      x.restore();
    });
    uploadTex(worksGl, c);
  }

  var heroBox = { w: 1, h: 1 }, nameBox = { top: 1, h: 1 }, worksBox = { w: 1, h: 1 }, footBox = { w: 1, h: 1 };
  function layout() {
    heroBox = sizeCanvas(inkC, hero);
    if (nameEl) { var nr = nameEl.getBoundingClientRect(); nameBox = { top: nr.top - hero.getBoundingClientRect().top, h: Math.max(1, nr.height) }; }
    if (lc) { lc.width = Math.round(innerWidth * dpr); lc.height = Math.round(innerHeight * dpr); }
    worksBox = sizeCanvas(worksC, works); footBox = sizeCanvas(footC, foot);
    paintHeroMask(); paintSignMask(); paintTiles();
  }
  layout();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (alive) layout(); });
  var lastW = innerWidth, roT = 0;
  new ResizeObserver(function () { clearTimeout(roT); roT = setTimeout(function () { layout(); }, 120); }).observe(root);

  /* ---------- pointeur (souris ou doigt) ---------- */
  var px = -1e4, py = -1e4, lastPx = -1e4, lastPy = -1e4;
  addEventListener('pointermove', function (e) { px = e.clientX; py = e.clientY; }, { passive: true });
  addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) { px = t.clientX; py = t.clientY; } }, { passive: true });

  var heroTrail = [], footTrail = [];
  function pushTrail(trail, x, y, r, hold, born) { trail.push({ x: x, y: y, r: r, born: born == null ? now() : born, hold: hold }); if (trail.length > 50) trail.shift(); }
  var chain = []; for (var ci = 0; ci < 9; ci++) chain.push({ x: 0, y: 0 }); var chainInit = false;

  var pts = new Float32Array(64 * 3);
  function draw(g, blobs, mode, ink, ink2, t) {
    if (!g) return; var gl = g.gl;
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    var n = Math.min(64, blobs.length); pts.fill(0);
    for (var i = 0; i < n; i++) { pts[i * 3] = blobs[i].x; pts[i * 3 + 1] = blobs[i].y; pts[i * 3 + 2] = blobs[i].r; }
    gl.uniform2f(g.u('uRes'), gl.canvas.width, gl.canvas.height); gl.uniform1f(g.u('uDpr'), dpr);
    gl.uniform3fv(g.u('uPts'), pts); gl.uniform1i(g.u('uCount'), n); gl.uniform1f(g.u('uTime'), t);
    gl.uniform3f(g.u('uInk'), ink[0], ink[1], ink[2]); gl.uniform3f(g.u('uInk2'), ink2[0], ink2[1], ink2[2]);
    gl.uniform1i(g.u('uMode'), mode); gl.uniform1f(g.u('uHasTex'), g.tex ? 1 : 0);
    if (g.tex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, g.tex); gl.uniform1i(g.u('uTex'), 0); }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function inView(el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.bottom > -50 && r.top < innerHeight + 50; }

  var INK = [0.043, 0.059, 0.071], CY = [0.016, 0.796, 0.988], MN = [0.525, 0.984, 0.651];
  var wander = 0, swooshU = 0;
  function frame() {
    requestAnimationFrame(frame);
    var t = clock(), tn = now(), vh = innerHeight;

    // chargement
    if (lg && loaderEl) {
      if (t < LOADER_END + 0.05) {
        var g = lg.gl; g.viewport(0, 0, g.canvas.width, g.canvas.height);
        g.uniform2f(lg.u('uRes'), g.canvas.width, g.canvas.height); g.uniform1f(lg.u('uDpr'), dpr); g.uniform1f(lg.u('uT'), t);
        g.drawArrays(g.TRIANGLES, 0, 3);
        loaderEl.style.opacity = String(1 - eo3(span(t, T.loaderOut)));
      } else if (loaderEl.style.display !== 'none') { loaderEl.style.display = 'none'; document.documentElement.style.overflow = ''; }
    }
    if (!introSent && t > T.heroIn) { introSent = true; document.documentElement.style.overflow = ''; window.dispatchEvent(new Event('bridge:intro')); }

    // entrée de l'accueil
    if (scriptEl) scriptEl.style.setProperty('--w', (eio3(span(t, T.scriptWrite)) * 100).toFixed(1) + '%');
    if (gadget) {
      var k = eo3(span(t, T.gadgetIn));
      gadget.style.opacity = k.toFixed(3);
      gadget.style.transform = 'translate(-50%,calc(-50% + ' + ((1 - k) * 50 + Math.sin(tn * 1.3) * 8).toFixed(1) + 'px)) rotate(' + (Math.sin(tn * 0.7) * 2.2).toFixed(2) + 'deg)';
    }

    // encre de l'accueil : goutte au-dessus du nom, trait d'ouverture, puis le pointeur
    if (inkGl && inView(hero)) {
      var hr = hero.getBoundingClientRect(), blobs = [], unit = nameBox.h / 180;
      if (t >= T.heroIn) {
        var dropK = eo3(span(t, [T.heroIn, T.heroIn + 0.5]));
        for (var j = 0; j < 14; j++) {
          var u = j / 13, wob = Math.sin(tn * 1.7 - u * 4) * 6 * (1 - u);
          blobs.push({ x: heroBox.w * (0.3 + 0.14 * u) + wob, y: nameBox.top + nameBox.h * (0.04 - 0.38 * u + 0.11 * u * u) + Math.sin(tn * 2.1 - u * 3) * 3 * u, r: Math.max(14, 42 * (1 - u)) * unit * dropK });
        }
        if (t < T.swoosh[1] + 0.05) {
          var uu = eio3(span(t, T.swoosh)), step = 38 * unit;
          while (swooshU < uu) {
            var p = swooshAt(swooshU), hx = p[0] * heroBox.w, hy = nameBox.top + p[1] * nameBox.h, last = heroTrail[heroTrail.length - 1];
            if (!last || Math.hypot(last.x - hx, last.y - hy) >= step) pushTrail(heroTrail, hx, hy, 31 * unit * (0.88 + 0.2 * Math.sin(swooshU * 9)), 1.2, tn - (t - T.swoosh[0]) + swooshU * 1.6);
            swooshU += 0.004;
          }
        }
      }
      var lx = px - hr.left, ly = py - hr.top;
      if (t > T.heroIn + 0.4 && lx > 0 && ly > 0 && lx < heroBox.w && ly < heroBox.h) {
        var d = Math.hypot(px - lastPx, py - lastPy);
        if (d > 14) {
          var speed = Math.min(1, d / 60), steps = lastPx < -1e3 ? 1 : Math.min(6, Math.ceil(d / 22));
          for (var s2 = 1; s2 <= steps; s2++) { var f = s2 / steps; pushTrail(heroTrail, lastPx < -1e3 ? lx : lx - (px - lastPx) * (1 - f), lastPx < -1e3 ? ly : ly - (py - lastPy) * (1 - f), (20 + 12 * speed) * unit, 0.35); }
          lastPx = px; lastPy = py;
        }
      }
      for (var i = heroTrail.length - 1; i >= 0; i--) {
        var b = heroTrail[i], kk = inkLife(tn - b.born, b.hold);
        if (kk <= 0) { heroTrail.splice(i, 1); continue; }
        blobs.push({ x: b.x, y: b.y + (1 - kk) * 18 * unit, r: b.r * Math.sqrt(kk) });
      }
      draw(inkGl, blobs.slice(-64), 0, INK, INK, tn);
    }

    // bande vidéo : la carte s'agrandit jusqu'aux bords
    if (reel && reelCard) {
      var rr = reel.getBoundingClientRect(), kr = eio3(cl(-rr.top / (vh * 0.7))), ix = (1 - kr) * 12, iy = (1 - kr) * 30;
      reelCard.style.clipPath = 'inset(' + iy.toFixed(2) + '% ' + ix.toFixed(2) + '% 0% ' + ix.toFixed(2) + '% round ' + ((1 - kr) * 28).toFixed(1) + 'px)';
      if (reelVid) reelVid.style.transform = 'translate(-50%,-50%) scale(' + (1.14 - kr * 0.1 + Math.sin(tn * 0.5) * 0.02).toFixed(4) + ')';
    }

    // manifeste : le bord se bombe, les lignes montent
    if (about) {
      var ra = about.getBoundingClientRect(), ka = cl((vh - ra.top) / (vh * 0.9));
      if (edge) { var bulge = (1 - ka) * 100; edge.setAttribute('d', 'M0,' + bulge.toFixed(1) + ' C25,' + (bulge * 0.15).toFixed(1) + ' 75,' + (bulge * 0.15).toFixed(1) + ' 100,' + bulge.toFixed(1) + ' L100,101 L0,101 Z'); }
      [].forEach.call(about.querySelectorAll('[data-line]'), function (el, li) {
        var pp = eo3(cl((vh * 0.92 - el.getBoundingClientRect().top) / (vh * 0.25) - li * 0.05));
        el.style.transform = 'translateY(' + ((1 - pp) * 105).toFixed(1) + '%)';
      });
    }

    // services : une goutte qui suit le pointeur ou se promène
    if (worksGl && inView(works)) {
      var rw = works.getBoundingClientRect(), inside = px > rw.left && px < rw.right && py > rw.top && py < rw.bottom;
      wander += 0.004;
      var tx = inside ? px - rw.left : worksBox.w * (0.5 + 0.36 * Math.sin(wander * 2.1));
      var ty = inside ? py - rw.top : cl((vh * 0.5 - rw.top) / Math.max(1, worksBox.h)) * worksBox.h + Math.sin(wander * 3.3) * worksBox.h * 0.08;
      if (!chainInit) { chain.forEach(function (c) { c.x = tx; c.y = ty; }); chainInit = true; }
      chain.forEach(function (c, i2) { var lead = i2 === 0 ? { x: tx, y: ty } : chain[i2 - 1], kc = i2 === 0 ? 0.06 : 0.2; c.x += (lead.x - c.x) * kc; c.y += (lead.y - c.y) * kc; });
      var base = Math.min(worksBox.w, 1400) * (worksBox.w < 720 ? 0.24 : 0.155);
      var wb = chain.map(function (c, i2) { return { x: c.x, y: c.y, r: base * (1 - i2 * 0.08) * (1 + 0.12 * Math.sin(tn * 2.3 + i2 * 1.7)) }; });
      var head = chain[0];
      for (var j2 = 0; j2 < 2; j2++) { var a2 = tn * (0.9 + j2 * 0.5) + j2 * 2.4; wb.push({ x: head.x + Math.cos(a2) * base * 0.75, y: head.y + Math.sin(a2) * base * 0.6, r: base * (0.42 - j2 * 0.08) }); }
      draw(worksGl, wb, 1, INK, INK, tn);
    }

    // pied de page : encre cyan → menthe sous le pointeur, et une coulée qui s'étale à l'arrivée
    if (footGl && inView(foot)) {
      var rf = foot.getBoundingClientRect(), fx = px - rf.left, fy = py - rf.top;
      if (fx > 0 && fy > 0 && fx < footBox.w && fy < footBox.h) {
        var dd = Math.hypot(px - lastPx, py - lastPy);
        if (dd > 14) {
          var st = lastPx < -1e3 ? 1 : Math.min(6, Math.ceil(dd / 24));
          for (var s3 = 1; s3 <= st; s3++) { var f3 = s3 / st; pushTrail(footTrail, lastPx < -1e3 ? fx : fx - (px - lastPx) * (1 - f3), lastPx < -1e3 ? fy : fy - (py - lastPy) * (1 - f3), 26 + Math.min(1, dd / 60) * 16, 0.6); }
          lastPx = px; lastPy = py;
        }
      }
      var fb = [], enter = cl((vh - rf.top) / Math.max(1, Math.min(footBox.h, vh * 0.6)));
      var sx = Math.min(footBox.w * 0.8, Math.max(footBox.w * 0.2, chainInit ? chain[0].x : footBox.w * 0.5));
      var poolY = footBox.h * 0.3, p1 = cl(enter / 0.45), p2 = eo3(cl((enter - 0.3) / 0.7));
      if (p1 > 0 && p2 < 0.85) { var len = p1 * poolY, sr = 14 + 12 * (1 - p2 / 0.85); for (var yy = -20; yy < len; yy += sr * 1.2) fb.push({ x: sx + Math.sin(yy * 0.02 + tn * 2) * 4, y: yy, r: sr }); }
      if (p2 > 0) {
        var spread = 30 + p2 * footBox.w * 0.5, nn = Math.min(40, Math.max(2, Math.ceil((2 * spread) / 34)));
        for (var j3 = 0; j3 <= nn; j3++) { var u3 = j3 / nn, bx = sx - spread + u3 * 2 * spread + Math.sin(tn * 0.3) * 40, taper = Math.sin(Math.PI * u3); fb.push({ x: bx, y: poolY + Math.sin(bx * 0.008 + tn * 0.8) * 12 + (u3 - 0.5) * 30, r: (26 + 18 * taper) * (0.7 + 0.3 * p2) }); }
      }
      var room = 64 - fb.length;
      for (var i3 = footTrail.length - 1; i3 >= 0; i3--) {
        var b3 = footTrail[i3], k3 = inkLife(tn - b3.born, b3.hold);
        if (k3 <= 0) { footTrail.splice(i3, 1); continue; }
        if (footTrail.length - i3 <= room) fb.push({ x: b3.x, y: b3.y + (1 - k3) * 22, r: b3.r * Math.sqrt(k3) });
      }
      draw(footGl, fb.slice(0, 64), 0, CY, MN, tn);
    }
  }
  requestAnimationFrame(frame);
})();
