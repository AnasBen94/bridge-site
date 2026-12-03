/* Bridge — démo au défilement : MacBook Pro 3D (Three.js, hébergé sur le site).
   p = progression du défilement dans la section (0 → 1).
   Le contenu texte reste toujours visible : sans WebGL ou avec « réduire les animations »,
   la section s'affiche en version fixe (classe .mbx-static). */
(function () {
  const sec = document.querySelector('.mbx');
  if (!sec) return;
  // Diagnostic : ajouter ?mbxdebug=1 à l'adresse
  const DBG = /mbxdebug/.test(location.search);
  let dbgBox = null;
  const log = (m) => { if (!DBG) return; if (!dbgBox) { dbgBox = document.createElement('pre'); dbgBox.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:99999;max-height:40vh;overflow:auto;margin:0;padding:10px;border-radius:12px;background:rgba(0,0,0,.85);color:#7CFFB2;font:11px/1.4 ui-monospace,Menlo,monospace;white-space:pre-wrap'; document.body.appendChild(dbgBox); } dbgBox.textContent += m + '\n'; };
  if (DBG) { addEventListener('error', (e) => log('ERREUR ' + e.message + ' @' + (e.filename || '').split('/').pop() + ':' + e.lineno)); addEventListener('unhandledrejection', (e) => log('PROMESSE ' + (e.reason && (e.reason.stack || e.reason.message) || e.reason))); log('UA ' + navigator.userAgent); }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let gl = false;
  try { const c = document.createElement('canvas'); gl = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) {}
  log('webgl=' + gl + ' reduce=' + reduce + ' dpr=' + devicePixelRatio + ' vw=' + innerWidth);
  if (!gl) { sec.classList.add('mbx-static'); return; }
  const calm = 1; // la 3D suit le défilement de l'utilisateur : on la garde animée même avec « réduire les animations »   // « réduire les animations » : la 3D suit le défilement, sans mouvement autonome
  sec.classList.add('mbx-on');
  const io = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) { io.disconnect(); log('section proche : chargement'); start().catch(fail); }
  }, { rootMargin: '800px 0px' });
  io.observe(sec);
  function fail(err) { console.warn('[mbx]', err); log('ECHEC ' + (err && (err.stack || err.message) || err)); sec.classList.remove('mbx-on'); sec.classList.add('mbx-static'); }

  async function start() {
    log('import three…');
    const THREE = await import('./vendor/three.module.min.js');
    log('three ' + THREE.REVISION + ' ok');
    const { RoomEnvironment } = await import('./vendor/RoomEnvironment.js');
    const { RoundedBoxGeometry } = await import('./vendor/RoundedBoxGeometry.js');
    log('addons ok');
    if (document.fonts && document.fonts.ready) { try { await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]); } catch (e) {} }
    log('polices ok');

    const cv = sec.querySelector('.mbx-cv');
    const stick = sec.querySelector('.mbx-stick');
    const stepsEl = [...sec.querySelectorAll('.mbx-steps li')];
    const hoursEl = sec.querySelector('[data-hours]');
    const picks = [...sec.querySelectorAll('.mbx-pick button')];

    /* ---------- moteur ---------- */
    const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    const scene = new THREE.Scene();
    log('renderer ok ' + (renderer.capabilities.isWebGL2 ? 'webgl2' : 'webgl1'));
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);

    const CYAN = new THREE.Color('#04CBFC'), MINT = new THREE.Color('#86FBA6');
    const SPACE = new THREE.Color('#3a3b3e'), SILVER = new THREE.Color('#d6d8db');

    /* ---------- matériaux ---------- */
    const alu = new THREE.MeshStandardMaterial({ color: SPACE.clone(), metalness: 0.9, roughness: 0.34, envMapIntensity: 1.15 });
    const black = new THREE.MeshStandardMaterial({ color: '#060607', metalness: 0.2, roughness: 0.5 });
    const keyMat = new THREE.MeshStandardMaterial({ color: '#0d0e10', metalness: 0.15, roughness: 0.62 });
    const padMat = new THREE.MeshStandardMaterial({ color: SPACE.clone(), metalness: 0.75, roughness: 0.2, envMapIntensity: 1.1 });
    const glassMat = new THREE.MeshBasicMaterial({ color: '#050506' });

    /* ---------- MacBook Pro 14" (cm / 10) ---------- */
    const W = 3.126, D = 2.212, HB = 0.088, HL = 0.06;
    const rig = new THREE.Group(); scene.add(rig);         // position / cadrage
    const mac = new THREE.Group(); rig.add(mac);           // rotations

    // Socle : plaque aux coins arrondis + creux pour le pouce à l'avant
    const base = new THREE.Mesh(new RoundedBoxGeometry(W, HB, D, 6, 0.075), alu);
    base.position.y = HB / 2; mac.add(base);
    const scoop = new THREE.Mesh(new RoundedBoxGeometry(0.6, 0.03, 0.07, 4, 0.015), black);
    scoop.position.set(0, HB - 0.01, D / 2 - 0.042); scoop.material = new THREE.MeshStandardMaterial({ color: '#4a4b4f', metalness: 0.85, roughness: 0.32 }); mac.add(scoop);
    // Pieds
    const footGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.012, 24);
    [[-1.33, -0.9], [1.33, -0.9], [-1.33, 0.9], [1.33, 0.9]].forEach(([x, z]) => { const f = new THREE.Mesh(footGeo, black); f.position.set(x, -0.004, z); mac.add(f); });

    // Clavier : cuvette noire + touches (instances)
    const well = new THREE.Mesh(new RoundedBoxGeometry(2.66, 0.012, 1.04, 2, 0.005), black);
    well.position.set(0, HB - 0.004, -0.4); mac.add(well);
    const keyGeo = new RoundedBoxGeometry(0.158, 0.014, 0.148, 2, 0.006);
    const keys = [];
    const pitch = 0.1865, x0 = -pitch * 6.5;
    for (let c = 0; c < 14; c++) keys.push([x0 + c * pitch, -0.855, 1, 0.5]);            // touches de fonction
    for (let r = 1; r <= 4; r++) for (let c = 0; c < 14; c++) keys.push([x0 + c * pitch, -0.855 + 0.04 + r * 0.164 - 0.164 + 0.12, 1, 1]);
    const rz = -0.855 + 0.04 + 5 * 0.164 - 0.164 + 0.12;
    [0, 1, 2, 3].forEach((c) => keys.push([x0 + c * pitch, rz, 1, 1]));
    keys.push([0, rz, 5.4, 1]);                                                          // barre d'espace
    [10, 11, 12, 13].forEach((c) => keys.push([x0 + c * pitch, rz, 1, c > 10 ? 0.5 : 1]));
    const keyInst = new THREE.InstancedMesh(keyGeo, keyMat, keys.length);
    const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion();
    keys.forEach(([x, z, sx, sz], i) => { m4.compose(new THREE.Vector3(x, HB + 0.004, z), q0, new THREE.Vector3(sx === 1 ? 1 : sx * 1.17, 1, sz)); keyInst.setMatrixAt(i, m4); });
    mac.add(keyInst);
    // Pavé tactile
    const pad = new THREE.Mesh(new RoundedBoxGeometry(1.31, 0.006, 0.82, 3, 0.03), padMat);
    pad.position.set(0, HB - 0.0015, 0.6); mac.add(pad);
    // Grilles des haut-parleurs (bandes sombres)
    [-1.43, 1.43].forEach((x) => { const g = new THREE.Mesh(new RoundedBoxGeometry(0.12, 0.006, 1.04, 2, 0.002), new THREE.MeshStandardMaterial({ color: '#202124', metalness: 0.6, roughness: 0.6 })); g.position.set(x, HB - 0.002, -0.4); mac.add(g); });

    // Écran : charnière + capot
    const hinge = new THREE.Group(); hinge.position.set(0, HB + 0.004, -D / 2 + 0.03); mac.add(hinge);
    const hingeBar = new THREE.Mesh(new RoundedBoxGeometry(2.5, 0.07, 0.07, 3, 0.03), black);
    hingeBar.position.set(0, -0.02, -0.03); mac.add(hingeBar); hingeBar.position.add(hinge.position).sub(new THREE.Vector3(0, 0, 0));
    const LD = D - 0.05;
    const lid = new THREE.Mesh(new RoundedBoxGeometry(W - 0.01, HL, LD, 6, 0.05), alu);
    lid.position.set(0, HL / 2, LD / 2); hinge.add(lid);
    // Face intérieure : verre noir (bordures fines) + dalle
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.07, LD - 0.05), glassMat);
    glass.rotation.x = Math.PI / 2; glass.position.set(0, -0.0012, LD / 2 + 0.012); hinge.add(glass);
    const SW = W - 0.15, SH = LD - 0.235;                     // dalle : bordures latérales fines, bande noire en bas
    const SCR_W = 1600, SCR_H = Math.round(1600 * SH / SW);
    const scrCanvas = document.createElement('canvas'); scrCanvas.width = SCR_W; scrCanvas.height = SCR_H;
    const sx = scrCanvas.getContext('2d');
    const scrTex = new THREE.CanvasTexture(scrCanvas);
    scrTex.colorSpace = THREE.SRGBColorSpace; scrTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const scrMat = new THREE.MeshBasicMaterial({ map: scrTex, toneMapped: false });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), scrMat);
    screen.rotation.x = Math.PI / 2; screen.position.set(0, -0.0024, LD - 0.04 - SH / 2); hinge.add(screen);
    // Reflet léger sur la vitre
    const sheenTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 256, 256); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.45, 'rgba(255,255,255,0.07)'); g.addColorStop(0.55, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); return t; })();
    const sheen = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ map: sheenTex, transparent: true, depthWrite: false, toneMapped: false }));
    sheen.rotation.x = Math.PI / 2; sheen.position.copy(screen.position); sheen.position.y -= 0.0008; hinge.add(sheen);

    // Logo Bridge au dos du capot
    const logoImg = new Image(); logoImg.src = '/assets/img/bridge-logo-grad.svg';
    await Promise.race([new Promise((r) => { logoImg.onload = r; logoImg.onerror = r; }), new Promise((r) => setTimeout(r, 2000))]);
    log('logo ' + (logoImg.naturalWidth ? 'ok' : 'absent'));
    const lc = document.createElement('canvas'); lc.width = 1024; lc.height = 696;
    if (logoImg.naturalWidth) lc.getContext('2d').drawImage(logoImg, 0, 0, 1024, 696);
        // Dos du capot : aluminium lisse, jamais montré (pas de logo)

    // Ombre de contact
    const shTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d'); const g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, 'rgba(10,20,26,0.55)'); g.addColorStop(0.55, 'rgba(10,20,26,0.18)'); g.addColorStop(1, 'rgba(10,20,26,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c); })();
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.4), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, toneMapped: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.012; mac.add(shadow);

    /* ---------- lumières (couleurs qui tournent) ---------- */
    scene.add(new THREE.HemisphereLight(0xffffff, 0xdfe7ea, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(2, 6, 5); scene.add(key);
    const rimA = new THREE.DirectionalLight(CYAN.clone(), 3.2); rimA.position.set(-6, 2.5, -4); scene.add(rimA);
    const rimB = new THREE.DirectionalLight(MINT.clone(), 3.2); rimB.position.set(6, 2, -3); scene.add(rimB);
    const glow = new THREE.PointLight(CYAN.clone(), 6, 9, 1.6); glow.position.set(0, 1.2, 1.6); mac.add(glow);

    /* ---------- contenu de l'écran ---------- */
    const F = (w, s) => `${w} ${s}px "DM Sans", ui-sans-serif, system-ui, -apple-system, sans-serif`;
    const INK = '#0B0F12', MUT = '#6B7379', LINE = '#E6E8EA';
    const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const ss = (a, b, v) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t); };
    const ease = (t) => 1 - Math.pow(1 - cl(t), 3);
    function rr(x, y, w, h, r) {
      sx.beginPath();
      if (sx.roundRect) { sx.roundRect(x, y, w, h, r); return; }
      r = Math.min(r, w / 2, h / 2); sx.moveTo(x + r, y); sx.arcTo(x + w, y, x + w, y + h, r); sx.arcTo(x + w, y + h, x, y + h, r); sx.arcTo(x, y + h, x, y, r); sx.arcTo(x, y, x + w, y, r); sx.closePath();
    }
    function grad(x0, y0, x1, y1) { const g = sx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#04CBFC'); g.addColorStop(1, '#86FBA6'); return g; }
    function txt(s, x, y, font, color = INK, align = 'left') { sx.font = font; sx.fillStyle = color; sx.textAlign = align; sx.textBaseline = 'alphabetic'; sx.fillText(s, x, y); }
    function typed(s, t) { return s.slice(0, Math.round(s.length * cl(t))); }
    function check(x, y, r, a = 1) {
      sx.globalAlpha = a; sx.beginPath(); sx.arc(x, y, r, 0, Math.PI * 2); sx.fillStyle = grad(x - r, y - r, x + r, y + r); sx.fill();
      sx.strokeStyle = '#04141A'; sx.lineWidth = r * 0.2; sx.lineCap = 'round'; sx.lineJoin = 'round';
      sx.beginPath(); sx.moveTo(x - r * 0.42, y + r * 0.02); sx.lineTo(x - r * 0.1, y + r * 0.34); sx.lineTo(x + r * 0.45, y - r * 0.3); sx.stroke(); sx.globalAlpha = 1;
    }
    function toast(msg, t) {
      if (t <= 0) return; const a = ease(t); const w = 520, h = 78, x = SCR_W - w - 70, y = SCR_H - 120 + (1 - a) * 40;
      sx.globalAlpha = a; sx.shadowColor = 'rgba(0,30,40,.18)'; sx.shadowBlur = 40; sx.shadowOffsetY = 10;
      rr(x, y, w, h, 20); sx.fillStyle = '#fff'; sx.fill(); sx.shadowColor = 'transparent';
      check(x + 42, y + h / 2, 18); txt(msg, x + 76, y + h / 2 + 8, F(600, 23)); sx.globalAlpha = 1;
    }
    const NAV = ['Accueil', 'Demandes', 'Devis', 'Messages', 'Agenda', 'Rapports'];
    function chrome(title, navOn) {
      const bg = sx.createLinearGradient(0, 0, SCR_W, SCR_H); bg.addColorStop(0, '#EEF9FC'); bg.addColorStop(1, '#F1FBF4');
      sx.fillStyle = bg; sx.fillRect(0, 0, SCR_W, SCR_H);
      sx.globalAlpha = 0.5; let rg = sx.createRadialGradient(SCR_W * 0.15, SCR_H * 0.9, 0, SCR_W * 0.15, SCR_H * 0.9, 700); rg.addColorStop(0, 'rgba(4,203,252,.35)'); rg.addColorStop(1, 'rgba(4,203,252,0)'); sx.fillStyle = rg; sx.fillRect(0, 0, SCR_W, SCR_H);
      rg = sx.createRadialGradient(SCR_W * 0.9, SCR_H * 0.1, 0, SCR_W * 0.9, SCR_H * 0.1, 700); rg.addColorStop(0, 'rgba(134,251,166,.35)'); rg.addColorStop(1, 'rgba(134,251,166,0)'); sx.fillStyle = rg; sx.fillRect(0, 0, SCR_W, SCR_H); sx.globalAlpha = 1;
      // barre des menus
      sx.fillStyle = 'rgba(255,255,255,.72)'; sx.fillRect(0, 0, SCR_W, 38);
      txt('Bridge', 28, 26, F(700, 19)); let mx = 110; ['Fichier', 'Édition', 'Présentation', 'Fenêtre'].forEach((m) => { txt(m, mx, 26, F(500, 19)); mx += sx.measureText(m).width + 30; });
      txt('mar. 2 déc.  09:41', SCR_W - 28, 26, F(500, 19), INK, 'right');
      // fenêtre
      const X = 110, Y = 74, Wd = SCR_W - 220, Hd = SCR_H - 130;
      sx.shadowColor = 'rgba(0,35,50,.20)'; sx.shadowBlur = 70; sx.shadowOffsetY = 24; rr(X, Y, Wd, Hd, 22); sx.fillStyle = '#fff'; sx.fill(); sx.shadowColor = 'transparent';
      sx.save(); rr(X, Y, Wd, Hd, 22); sx.clip();
      sx.fillStyle = '#F6F7F8'; sx.fillRect(X, Y, 270, Hd);
      sx.fillStyle = LINE; sx.fillRect(X + 270, Y, 1.5, Hd);
      [['#FF5F57', 0], ['#FEBC2E', 1], ['#28C840', 2]].forEach(([c, i]) => { sx.beginPath(); sx.arc(X + 30 + i * 26, Y + 30, 8.5, 0, Math.PI * 2); sx.fillStyle = c; sx.fill(); });
      const lw = 0.62 * 64, lh = lw * 696 / 1024; if (logoImg.naturalWidth) sx.drawImage(logoImg, X + 28, Y + 64, 92, 92 * 696 / 1024);
      NAV.forEach((n, i) => {
        const yy = Y + 196 + i * 54;
        if (i === navOn) { rr(X + 16, yy - 32, 238, 46, 12); sx.fillStyle = grad(X + 16, 0, X + 254, 0); sx.globalAlpha = 0.2; sx.fill(); sx.globalAlpha = 1; rr(X + 16, yy - 32, 5, 46, 3); sx.fillStyle = grad(0, yy - 32, 0, yy + 14); sx.fill(); }
        txt(n, X + 40, yy, F(i === navOn ? 700 : 500, 22), i === navOn ? INK : MUT);
      });
      rr(X + 16, Y + Hd - 84, 238, 64, 14); sx.fillStyle = '#fff'; sx.fill();
      sx.beginPath(); sx.arc(X + 50, Y + Hd - 52, 18, 0, 7); sx.fillStyle = INK; sx.fill(); txt('AD', X + 50, Y + Hd - 45, F(700, 15), '#fff', 'center');
      txt('Atelier Durand', X + 80, Y + Hd - 56, F(700, 18)); txt('Artisans et BTP', X + 80, Y + Hd - 32, F(500, 15), MUT);
      txt(title, X + 310, Y + 66, F(700, 34));
      sx.restore();
      return { X: X + 310, Y: Y + 96, R: X + Wd - 40, B: Y + Hd - 30 };
    }
    function notch() { const w = 190, h = 34; rr(SCR_W / 2 - w / 2, -16, w, h + 16, 16); sx.fillStyle = '#000'; sx.fill(); sx.beginPath(); sx.arc(SCR_W / 2, 9, 5, 0, 7); sx.fillStyle = '#16212a'; sx.fill(); }

    // Étape 1 : nouvelle demande → fiche CRM
    function sceneLead(q) {
      const a = chrome('Nouvelles demandes', 1);
      const fx = a.X, fy = a.Y + 30, fw = 430;
      rr(fx, fy, fw, 470, 20); sx.fillStyle = '#fff'; sx.fill(); sx.strokeStyle = LINE; sx.lineWidth = 2; sx.stroke();
      txt('Formulaire du site', fx + 30, fy + 50, F(700, 24)); txt('Demande de devis', fx + 30, fy + 82, F(500, 18), MUT);
      const fields = [['Nom', 'Claire Martin'], ['E-mail', 'claire.martin@email.fr'], ['Besoin', 'Rénovation salle de bain']];
      fields.forEach(([l, v], i) => {
        const yy = fy + 116 + i * 92; txt(l, fx + 30, yy + 4, F(600, 16), MUT);
        rr(fx + 30, yy + 16, fw - 60, 50, 12); sx.fillStyle = '#F6F7F8'; sx.fill();
        txt(typed(v, ss(i * 0.13, i * 0.13 + 0.14, q)), fx + 48, yy + 49, F(500, 20));
      });
      const sent = q > 0.46; rr(fx + 30, fy + 396, fw - 60, 52, 26); sx.fillStyle = sent ? grad(fx, 0, fx + fw, 0) : INK; sx.fill();
      txt(sent ? 'Demande envoyée ✓' : 'Envoyer', fx + fw / 2, fy + 429, F(700, 20), sent ? '#04141A' : '#fff', 'center');
      // pipeline
      const cols = ['Nouveau', 'Devis', 'Gagné'], cx = fx + fw + 50, cw = (a.R - cx - 40) / 3;
      cols.forEach((c, i) => {
        const x = cx + i * (cw + 20); rr(x, fy, cw, 560, 18); sx.fillStyle = '#F6F7F8'; sx.fill();
        txt(c, x + 22, fy + 42, F(700, 21)); txt(String([2, 1, 1][i] + (i === 0 && q > 0.82 ? 1 : 0)), x + cw - 22, fy + 42, F(600, 19), MUT, 'right');
        for (let k = 0; k < [2, 1, 1][i]; k++) { const yy = fy + 70 + k * 110 + (i === 0 ? 110 * ss(0.55, 0.82, q) : 0); rr(x + 14, yy, cw - 28, 94, 14); sx.fillStyle = '#fff'; sx.fill(); rr(x + 32, yy + 24, (cw - 70) * 0.7, 14, 7); sx.fillStyle = '#E3E6E8'; sx.fill(); rr(x + 32, yy + 54, (cw - 70) * 0.45, 12, 6); sx.fillStyle = '#EEF0F1'; sx.fill(); }
      });
      // la fiche voyage du formulaire vers « Nouveau »
      const t = ease(ss(0.5, 0.82, q));
      if (q > 0.48) {
        const x = fx + 40 + (cx + 14 - fx - 40) * t, y = fy + 300 + (fy + 70 - fy - 300) * t, w = 330 + (cw - 28 - 330) * t;
        sx.shadowColor = 'rgba(4,120,150,.25)'; sx.shadowBlur = 30 * (1 - t * 0.5); sx.shadowOffsetY = 12;
        rr(x, y, w, 94, 14); sx.fillStyle = '#fff'; sx.fill(); sx.shadowColor = 'transparent';
        sx.lineWidth = 3; sx.strokeStyle = grad(x, y, x + w, y + 94); rr(x, y, w, 94, 14); sx.stroke();
        txt('Claire Martin', x + 20, y + 38, F(700, 20)); txt('Salle de bain', x + 20, y + 68, F(500, 16), MUT);
      }
      toast('Fiche client créée dans le CRM', ss(0.84, 0.95, q));
    }
    // Étape 2 : devis rédigé et envoyé
    function sceneQuote(q) {
      const a = chrome('Devis n° 2026-118', 2);
      const dx = a.X, dy = a.Y + 20, dw = 640, dh = a.B - dy - 20;
      rr(dx, dy, dw, dh, 18); sx.fillStyle = '#fff'; sx.fill(); sx.strokeStyle = LINE; sx.lineWidth = 2; sx.stroke();
      txt('DEVIS', dx + 36, dy + 58, F(700, 30)); txt('Atelier Durand', dx + dw - 36, dy + 52, F(700, 18), INK, 'right');
      txt('Client : Claire Martin', dx + 36, dy + 98, F(500, 18), MUT); txt('Rénovation salle de bain', dx + 36, dy + 124, F(500, 18), MUT);
      const lines = [['Dépose et évacuation', '480,00 €'], ['Plomberie et raccordements', '1 250,00 €'], ['Carrelage sol et murs', '1 890,00 €'], ['Meuble vasque et pose', '620,00 €']];
      sx.fillStyle = LINE; sx.fillRect(dx + 36, dy + 150, dw - 72, 2);
      lines.forEach(([l, v], i) => { const t = ss(0.05 + i * 0.1, 0.13 + i * 0.1, q); if (!t) return; sx.globalAlpha = t; const yy = dy + 196 + i * 50; txt(l, dx + 36, yy, F(500, 20)); txt(v, dx + dw - 36, yy, F(600, 20), INK, 'right'); sx.globalAlpha = 1; });
      const tt = ss(0.48, 0.56, q);
      if (tt) { sx.globalAlpha = tt; const yy = dy + 196 + 4 * 50 + 10; sx.fillStyle = LINE; sx.fillRect(dx + 36, yy - 30, dw - 72, 2);
        txt('Total HT', dx + 36, yy + 6, F(500, 19), MUT); txt('4 240,00 €', dx + dw - 36, yy + 6, F(600, 19), MUT, 'right');
        txt('TVA 10 %', dx + 36, yy + 40, F(500, 19), MUT); txt('424,00 €', dx + dw - 36, yy + 40, F(600, 19), MUT, 'right');
        txt('Total TTC', dx + 36, yy + 86, F(700, 26)); txt('4 664,00 €', dx + dw - 36, yy + 86, F(700, 26), INK, 'right'); sx.globalAlpha = 1; }
      // panneau de validation
      const px = dx + dw + 40, pw = a.R - px;
      rr(px, dy, pw, 330, 18); sx.fillStyle = '#F6F7F8'; sx.fill();
      txt('Rédigé par l’IA', px + 28, dy + 52, F(700, 22)); txt('Vous gardez la main', px + 28, dy + 82, F(500, 17), MUT);
      const ok = ss(0.58, 0.64, q); check(px + 44, dy + 140, 17, 0.25 + ok * 0.75); txt('Prix vérifiés', px + 74, dy + 147, F(600, 19), ok ? INK : MUT);
      const ok2 = ss(0.64, 0.7, q); check(px + 44, dy + 190, 17, 0.25 + ok2 * 0.75); txt('Validé par vous', px + 74, dy + 197, F(600, 19), ok2 ? INK : MUT);
      const sent = q > 0.76; rr(px + 24, dy + 240, pw - 48, 56, 28); sx.fillStyle = sent ? grad(px, 0, px + pw, 0) : INK; sx.fill();
      txt(sent ? 'Envoyé ✓' : 'Envoyer le devis', px + pw / 2, dy + 275, F(700, 20), sent ? '#04141A' : '#fff', 'center');
      // enveloppe qui part
      const e = ss(0.76, 0.9, q); if (e > 0 && e < 1) { const ex = px + pw / 2 + e * 220, ey = dy + 268 - e * 160; sx.globalAlpha = 1 - e; rr(ex - 34, ey - 22, 68, 44, 8); sx.fillStyle = grad(ex - 34, 0, ex + 34, 0); sx.fill(); sx.strokeStyle = '#fff'; sx.lineWidth = 3; sx.beginPath(); sx.moveTo(ex - 30, ey - 18); sx.lineTo(ex, ey + 4); sx.lineTo(ex + 30, ey - 18); sx.stroke(); sx.globalAlpha = 1; }
      toast('Devis envoyé à Claire Martin', ss(0.84, 0.95, q));
    }
    // Étape 3 : réponses aux clients
    function sceneChat(q, time) {
      const a = chrome('Messages', 3);
      const cx = a.X, cy = a.Y + 10, cw = a.R - cx;
      rr(cx, cy, cw, a.B - cy, 18); sx.fillStyle = '#FAFBFB'; sx.fill();
      sx.beginPath(); sx.arc(cx + 50, cy + 48, 24, 0, 7); sx.fillStyle = '#E9EDEF'; sx.fill(); txt('CM', cx + 50, cy + 55, F(700, 17), INK, 'center');
      txt('Claire Martin', cx + 88, cy + 44, F(700, 21)); txt('via le site · répond en quelques secondes', cx + 88, cy + 70, F(500, 16), MUT);
      sx.fillStyle = LINE; sx.fillRect(cx, cy + 96, cw, 2);
      const msgs = [
        [0, 'Bonjour, le devis comprend la pose du meuble ?', 0.04],
        [1, 'Bonjour Claire, oui : le meuble vasque et sa pose sont inclus (ligne 4).', 0.3],
        [0, 'Parfait. Vous pouvez passer quand ?', 0.5],
        [1, 'Je vous propose samedi 12 à 9 h ou lundi 14 à 14 h.', 0.74],
      ];
      let y = cy + 130;
      msgs.forEach(([me, m, at]) => {
        const t = ss(at, at + 0.06, q); if (!t) return;
        sx.font = F(500, 21); const w = Math.min(cw * 0.62, sx.measureText(m).width + 48), h = 62, x = me ? cx + cw - 30 - w : cx + 30;
        sx.globalAlpha = t; rr(x, y + (1 - t) * 14, w, h, 22);
        if (me) { sx.fillStyle = grad(x, 0, x + w, 0); sx.globalAlpha = t * 0.28; sx.fill(); sx.globalAlpha = t; sx.lineWidth = 2; sx.strokeStyle = 'rgba(4,203,252,.45)'; sx.stroke(); }
        else { sx.fillStyle = '#EEF1F2'; sx.fill(); }
        txt(m, x + 24, y + 39 + (1 - t) * 14, F(500, 21)); sx.globalAlpha = 1; y += h + 22;
        if (me && t >= 1) txt('Répondu automatiquement', x + w, y - 6, F(500, 14), MUT, 'right'), (y += 14);
      });
      [[0.18, 0.3], [0.62, 0.74]].forEach(([s0, s1]) => { if (q > s0 && q < s1) { const x = cx + cw - 130; rr(x, y, 100, 48, 24); sx.fillStyle = '#E6F9FE'; sx.fill(); for (let k = 0; k < 3; k++) { sx.beginPath(); sx.arc(x + 30 + k * 20, y + 24 - Math.max(0, Math.sin(time * 8 - k)) * 5, 5, 0, 7); sx.fillStyle = '#04A9D1'; sx.fill(); } } });
      toast('4 questions traitées ce matin', ss(0.86, 0.96, q));
    }
    // Étape 4 : rendez-vous calé
    function sceneAgenda(q) {
      const a = chrome('Agenda', 4);
      const days = ['Lun 7', 'Mar 8', 'Mer 9', 'Jeu 10', 'Ven 11', 'Sam 12'];
      const gx = a.X + 70, gy = a.Y + 60, gw = a.R - gx, gh = a.B - gy - 10, cw = gw / 6, rh = gh / 6;
      days.forEach((d, i) => txt(d, gx + i * cw + cw / 2, gy - 18, F(i === 5 ? 700 : 600, 19), i === 5 ? INK : MUT, 'center'));
      for (let r = 0; r <= 6; r++) { sx.fillStyle = LINE; sx.fillRect(gx, gy + r * rh, gw, 1.5); if (r < 6) txt(`${8 + r} h`, gx - 16, gy + r * rh + 24, F(500, 16), MUT, 'right'); }
      for (let c = 0; c <= 6; c++) { sx.fillStyle = LINE; sx.fillRect(gx + c * cw, gy, 1.5, gh); }
      const busy = [[0, 0, 2, 'Chantier Roux'], [1, 2, 1, 'Fournisseur'], [2, 1, 2, 'Chantier Petit'], [3, 3, 1, 'Devis Lemaire'], [4, 0, 1, 'Visite'], [4, 4, 2, 'Chantier Roux']];
      busy.forEach(([c, r, n, l]) => { rr(gx + c * cw + 8, gy + r * rh + 6, cw - 16, n * rh - 12, 12); sx.fillStyle = '#F1F3F4'; sx.fill(); txt(l, gx + c * cw + 22, gy + r * rh + 36, F(600, 16), MUT); });
      const hl = ss(0.12, 0.3, q); if (hl) { sx.globalAlpha = hl * (q < 0.45 ? 0.5 + 0.5 * Math.sin(q * 60) : 0.2); rr(gx + 5 * cw + 6, gy + rh + 4, cw - 12, rh - 8, 12); sx.strokeStyle = '#04CBFC'; sx.lineWidth = 3; sx.setLineDash([10, 8]); sx.stroke(); sx.setLineDash([]); sx.globalAlpha = 1; }
      const ev = ease(ss(0.42, 0.6, q)); if (ev) { const x = gx + 5 * cw + 8, y = gy + rh + 6, w = cw - 16, h = (rh * 1.5 - 12) * ev; rr(x, y, w, h, 12); sx.fillStyle = grad(x, y, x + w, y + h); sx.fill(); if (ev > 0.7) { txt('Visite chantier', x + 14, y + 32, F(700, 17), '#04141A'); txt('Claire Martin · 9 h', x + 14, y + 56, F(500, 15), '#04141A'); } }
      toast('Rendez-vous confirmé · e-mail et SMS envoyés', ss(0.7, 0.82, q));
    }
    // Fin : votre métier
    const SECTORS = {
      ecole: ['Auto-écoles', ['Inscription en ligne reçue', 'Dossier de l’élève complété', 'Leçon de conduite planifiée', 'Rappel envoyé la veille']],
      immo: ['Agences immobilières', ['Demande de visite reçue', 'Créneau proposé au client', 'Visite confirmée', 'Compte rendu envoyé au propriétaire']],
      btp: ['Artisans et BTP', ['Demande de devis reçue', 'Devis rédigé et validé', 'Devis envoyé au client', 'Relance automatique à J+3']],
      cabinet: ['Cabinets comptables et d’avocats', ['Pièces du client reçues', 'Documents classés et vérifiés', 'Dossier mis à jour', 'Rappel d’échéance envoyé']],
    };
    function sceneSector(id, t) {
      const [name, flow] = SECTORS[id];
      const a = chrome('Votre métier', 0);
      txt(name, a.X, a.Y + 40, F(700, 44));
      txt('Une automatisation, de la demande à la réponse', a.X, a.Y + 84, F(500, 20), MUT);
      flow.forEach((s, i) => {
        const k = ss(0.15 + i * 0.45, 0.45 + i * 0.45, t); const y = a.Y + 150 + i * 120, x = a.X;
        rr(x, y, a.R - x, 96, 18); sx.fillStyle = '#fff'; sx.fill(); sx.lineWidth = 2; sx.strokeStyle = k > 0.99 ? 'rgba(4,203,252,.5)' : LINE; sx.stroke();
        check(x + 50, y + 48, 20, 0.2 + 0.8 * k); txt(s, x + 90, y + 56, F(600, 24), k > 0.5 ? INK : MUT);
        txt(k > 0.99 ? 'Fait' : (k > 0 ? 'En cours…' : 'En attente'), a.R - 30, y + 56, F(600, 18), k > 0.99 ? '#0A8FB0' : MUT, 'right');
        if (i < flow.length - 1) { sx.fillStyle = grad(0, y + 96, 0, y + 120); sx.globalAlpha = k; sx.fillRect(x + 49, y + 96, 2.5, 24); sx.globalAlpha = 1; }
      });
    }
    function sceneBoot(t) {
      sx.fillStyle = '#000'; sx.fillRect(0, 0, SCR_W, SCR_H);
      if (logoImg.naturalWidth) { sx.globalAlpha = ss(0.2, 0.8, t); const w = 300; sx.drawImage(logoImg, SCR_W / 2 - w / 2, SCR_H / 2 - w * 0.34 - 30, w, w * 696 / 1024); sx.globalAlpha = 1; }
      rr(SCR_W / 2 - 110, SCR_H / 2 + 120, 220, 6, 3); sx.fillStyle = '#222'; sx.fill(); rr(SCR_W / 2 - 110, SCR_H / 2 + 120, 220 * ss(0.1, 1, t), 6, 3); sx.fillStyle = '#fff'; sx.fill();
    }

    /* ---------- état / défilement ---------- */
    let sector = 'btp', sectorT0 = 0, hovered = false, autoTimer = 0;
    picks.forEach((b) => {
      const set = () => { sector = b.dataset.sector; sectorT0 = clock; hovered = true; picks.forEach((o) => o.classList.toggle('on', o === b)); };
      b.addEventListener('mouseenter', set); b.addEventListener('focus', set);
      b.addEventListener('mouseleave', () => { hovered = false; });
      b.addEventListener('click', () => { set(); hovered = true; });
    });
    let W0 = 0, H0 = 0;
    function resize() {
      const r = stick.getBoundingClientRect(); W0 = r.width; H0 = r.height;
      renderer.setPixelRatio(Math.min(devicePixelRatio, W0 < 820 ? 1.6 : 2));
      renderer.setSize(W0, H0, false); camera.aspect = W0 / H0; camera.updateProjectionMatrix();
    }
    resize(); addEventListener('resize', resize);
    let visible = true;
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) loop(); }, { rootMargin: '100px 0px' }).observe(sec);

    let pS = -1, clock = 0, last = performance.now(), raf = 0, lastStep = -1, lastScene = '';
    const tgt = new THREE.Vector3(), camPos = new THREE.Vector3();
    function progress() { const r = sec.getBoundingClientRect(); return cl(-r.top / Math.max(1, r.height - innerHeight)); }

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000); last = now; clock += dt;
      const pT = progress(); if (pS < 0) pS = pT; pS += (pT - pS) * (1 - Math.exp(-dt * 7)); const p = pS;
      const mobile = W0 / H0 < 0.9;

      // phases
      const intro = ease(cl(p / 0.14));
      const s = cl((p - 0.14) / 0.7) * 4;            // 0 → 4 : quatre étapes puis la fin
      const idx = Math.min(4, Math.floor(s)); const fr = s - idx;
      const spin = idx < 4 ? ss(0.8, 1, fr) : 0;      // pivot entre deux étapes (l'écran reste face à nous)
      const dir = idx % 2 ? -1 : 1;
      const outro = ss(0.86, 1, p);

      // couleur du boîtier : gris sidéral ↔ argent à chaque tour
      const from = idx % 2, to = (idx + 1) % 2, mix = s >= 4 ? 0 : from + (to - from) * spin;
      alu.color.copy(SPACE).lerp(SILVER, mix); padMat.color.copy(alu.color);
      alu.roughness = 0.34 - mix * 0.06;

      // couleurs des reflets qui tournent
      const hue = 0.5 + 0.5 * Math.sin(clock * 0.7 * calm + s * 1.6);
      rimA.color.copy(CYAN).lerp(MINT, hue); rimB.color.copy(MINT).lerp(CYAN, hue);
      glow.color.copy(rimA.color); glow.intensity = (2 + 4 * spin) * intro;
      sec.style.setProperty('--mbx-ang', `${(clock * 18 * calm + p * 540) % 360}deg`);
      sec.style.setProperty('--mbx-hue', hue.toFixed(3));

      // capot
      const open = 0.45 + 0.55 * intro - 0.18 * outro;
      hinge.rotation.x = -open * 1.92;
      // rotations
      const sway = (W0 / H0 < 0.9 ? 0.3 : 0.16) * Math.sin(s * Math.PI * 2) + 0.03 * calm * Math.sin(clock * 0.9);
      mac.rotation.y = -0.45 * (1 - intro) - 0.32 + sway + dir * Math.sin(spin * Math.PI) * 0.7 + outro * 0.32;
      mac.rotation.x = 0.03 * calm * Math.sin(clock * 0.8) * intro;
      mac.position.y = 0.015 * calm * Math.sin(clock * 1.4);
      mac.rotation.z = 0.012 * calm * Math.sin(clock * 1.1);

      // cadrage
      const sideX = mobile ? 0 : 1.7;
      rig.position.set(sideX, 0, 0);
      const dist = (mobile ? 18.5 : 9.8) - 0.6 * Math.sin(Math.PI * cl(fr * 1.25)) * (idx < 4 ? 1 : 0) + outro * 0.8;
      const elev = 0.2 - 0.09 * intro;               // vue plongeante → face
      camPos.set(0, Math.sin(elev * Math.PI) * dist * 0.9 + 0.6, Math.cos(elev * Math.PI * 0.5) * dist);
      camera.position.copy(camPos);
      tgt.set(mobile ? 0 : 0.2, (mobile ? 1.55 : 0.8) * intro + (mobile ? 0.9 - outro * 1.6 : 0.25), 0); camera.lookAt(tgt);

      // écran
      const bright = ss(0.02, 0.45, intro);
      scrMat.color.setScalar(0.08 + 0.92 * bright);
      const shown = s >= 3.89 ? 4 : Math.floor(s + 0.11);
      const q = idx < 4 ? cl(fr / 0.76) : 1;
      if (intro < 0.999 && p < 0.14) sceneBoot(intro);
      else if (shown === 0) sceneLead(idx === 0 ? q : 1);
      else if (shown === 1) sceneQuote(idx === 1 ? q : idx < 1 ? 0 : 1);
      else if (shown === 2) sceneChat(idx === 2 ? q : idx < 2 ? 0 : 1, clock);
      else if (shown === 3) sceneAgenda(idx === 3 ? q : idx < 3 ? 0 : 1);
      else {
        if (!hovered) { autoTimer += dt; if (autoTimer > 4.2) { autoTimer = 0; const ids = Object.keys(SECTORS); sector = ids[(ids.indexOf(sector) + 1) % ids.length]; sectorT0 = clock; picks.forEach((o) => o.classList.toggle('on', o.dataset.sector === sector)); } }
        sceneSector(sector, (clock - sectorT0) * 0.8);
      }
      notch();
      scrTex.needsUpdate = true;

      // texte de la page
      const step = p < 0.12 ? -1 : Math.min(4, shown);
      if (step !== lastStep) { lastStep = step; stepsEl.forEach((li, i) => li.classList.toggle('on', i === step)); sec.dataset.step = step; }
      sec.classList.toggle('mbx-end', p > 0.85);
      if (hoursEl) hoursEl.textContent = String(Math.round(312 * cl((p - 0.12) / 0.74))).padStart(3, '0');
      sec.style.setProperty('--mbx-p', p.toFixed(4));

      renderer.render(scene, camera);
      if (visible) raf = requestAnimationFrame(frame); else raf = 0;
    }
    function loop() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    sec.classList.add('mbx-ready');
    log('scène prête, rendu lancé');
    loop();
    let nf = 0; const fc = () => { nf++; if (nf === 60) log('60 images rendues, p=' + pS.toFixed(2) + ' sticky=' + getComputedStyle(stick).position); else requestAnimationFrame(fc); }; if (DBG) requestAnimationFrame(fc);
    // accès pour les tests
    window.__mbx = { renderer, scene, camera };
  }
})();
