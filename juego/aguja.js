/* HILVANA · La aguja (4.0): los controles. Se cose pasando el dedo de carta en carta y el hilo se ve; devolverse descose.
 * Un toque sigue sirviendo. Dejar el dedo quieto muestra con cuáles cose esa carta. También teclado y control de juegos.
 * Cada pantalla dice cómo se juega con Aguja.usa({ cad, puede, pon, prueba, una }). */
(function () {
  'use strict';
  const { S, K, H, T, AJ, $, esc, di, aviso } = window.HV, NS = 'http://www.w3.org/2000/svg';
  let M = null, g = null, capa = null, traga = 0;
  // cad(): lo ya cosido · puede(cad, c): '' o por qué no · pon(c): cose de verdad · prueba(cad): puntos y combo · una: solo una carta por turno
  const usa = m => { suelta(); M = m; };
  const cartas = () => [...document.querySelectorAll('#mano .toma')], de = c => document.querySelector('#mano .toma[data-v="' + c + '"]'), val = b => +b.dataset.v;
  const centro = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  function pinta(x, y) {
    if (!capa) { capa = document.createElementNS(NS, 'svg'); capa.setAttribute('class', 'aguja'); capa.setAttribute('aria-hidden', 'true'); capa.innerHTML = '<path class="som"/><path class="hil"/><g><path class="met" d="M0 0L-7 34Q0 48 7 34Z"/><ellipse class="ojo" cx="0" cy="36" rx="2.2" ry="5"/></g>'; document.body.appendChild(capa); }
    const u = document.querySelectorAll('#tira .carta:not(.meta)'), pts = []; if (u.length) { const q = centro(u[u.length - 1]), z = $('#tira').getBoundingClientRect(); pts.push([Math.max(z.left + 8, Math.min(z.right - 8, q[0])), q[1]]); }
    g.cam.forEach(c => { const b = de(c); if (b) pts.push(centro(b)); }); pts.push([x, y]);
    let d = 'M' + pts[0].map(Math.round).join(' '); for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [p, q] = pts[i], k = (i % 2 ? 1 : -1) * Math.min(26, Math.hypot(p - a, q - b) * .16); d += 'Q' + Math.round((a + p) / 2 + k) + ' ' + Math.round((b + q) / 2 - k) + ' ' + Math.round(p) + ' ' + Math.round(q); }
    const a = pts[pts.length - 2] || pts[0], ang = pts.length > 1 ? Math.atan2(y - a[1], x - a[0]) * 180 / Math.PI + 90 : 0; g.ang = g.ang == null ? ang : g.ang + (((ang - g.ang + 540) % 360) - 180) * .35;
    const [s, h, n] = capa.children; s.setAttribute('d', d); h.setAttribute('d', d); n.setAttribute('transform', 'translate(' + Math.round(x) + ' ' + Math.round(y) + ') rotate(' + g.ang.toFixed(1) + ')');
  }
  // Qué cartas se pueden seguir y cuáles no, a simple vista
  function marca() {
    const cad = M.cad().concat(g.cam); cartas().forEach(b => { const c = val(b), k = g.cam.indexOf(c); b.classList.toggle('cosida', k >= 0); b.classList.toggle('apaga', k < 0 && (M.una && g.cam.length > 0 || !!M.puede(cad, c))); if (k >= 0) b.dataset.k = k + 1; else delete b.dataset.k; });
    if (M.prueba) M.prueba(cad);
  }
  function suma(c) {
    const k = g.cam.indexOf(c), n = g.cam.length; if (n && k === n - 1) return; if (k >= 0) { if (k === n - 2) { g.cam.pop(); S.fx('suelta'); marca(); } return; }
    if (M.una && n) return; const q = M.puede(M.cad().concat(g.cam), c); if (q) { if (g.no !== c) { g.no = c; const b = de(c); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); S.fx('no'); } return; }
    g.no = -1; g.cam.push(c); S.fx('cose', Math.min(8, g.cam.length)); S.vibrar(12); marca();
  }
  function lupa() { // el dedo quieto: con cuáles cose
    if (!g || g.mov) return; g.lupa = true; const c = val(g.b), l = cartas(); let n = 0; l.forEach(b => { const si = b !== g.b && !!H.comunes(c, val(b)).length; if (si) n++; b.classList.toggle('apaga', b !== g.b && !si); b.classList.toggle('hermana', si); }); g.b.classList.add('cosida');
    S.vibrar(25); S.fx('toca'); aviso(H.DE[c].split('').map(h => T(H.HILOS[h].n)).join(' · ') + '. ' + T('Cose con {0} de tu mano', n), 3000);
  }
  function limpia() { cartas().forEach(b => { b.classList.remove('cosida', 'apaga', 'hermana'); delete b.dataset.k; }); if (capa) { capa.remove(); capa = null; } }
  function suelta() { if (g) { clearTimeout(g.t); g = null; } limpia(); }
  document.addEventListener('pointerdown', e => {
    traga = 0;
    const b = e.target.closest && e.target.closest('#mano .toma'); if (!M || !b || b.disabled || e.button > 0 || g) return; if (!$('#mano') || document.querySelector('.velo')) return;
    g = { id: e.pointerId, b, x: e.clientX, y: e.clientY, cam: [], mov: false, no: -1, t: setTimeout(lupa, 430) }; callaGuia();
  });
  document.addEventListener('pointermove', e => {
    if (!g || e.pointerId !== g.id || g.lupa) return; const x = e.clientX, y = e.clientY;
    if (!g.mov) { if (Math.hypot(x - g.x, y - g.y) < 12) return; g.mov = true; clearTimeout(g.t); g.ux = g.x; g.uy = g.y; suma(val(g.b)); if (!g.cam.length) { traga = Date.now() + 400; const q = M.puede(M.cad(), val(g.b)); if (M.dice) M.dice(q); g.muerto = true; } }
    if (g.muerto) return; if (e.cancelable) e.preventDefault();
    // un dedo rápido se salta cartas: se mira también el camino
    const n = Math.max(1, Math.ceil(Math.hypot(x - g.ux, y - g.uy) / 22)); for (let i = 1; i <= n; i++) { const el = document.elementFromPoint(g.ux + (x - g.ux) * i / n, g.uy + (y - g.uy) * i / n), b = el && el.closest('#mano .toma'); if (b) { const r = b.getBoundingClientRect(), px = g.ux + (x - g.ux) * i / n, py = g.uy + (y - g.uy) * i / n; if (px > r.left + r.width * .25 && px < r.right - r.width * .25 && py > r.top + r.height * .2 && py < r.bottom - r.height * .2) suma(val(b)); else if (b === de(g.no)) g.no = -1; } else g.no = -1; }
    g.ux = x; g.uy = y; if (g.cam.length) pinta(x, y);
  }, { passive: false });
  document.addEventListener('pointerup', e => {
    if (!g || e.pointerId !== g.id) return; const q = g, z = $('#mano'), r = z && z.getBoundingClientRect(); suelta(); if (q.lupa) { traga = Date.now() + 400; if (M.prueba) M.prueba(M.cad()); return; } if (!q.mov) return; traga = Date.now() + 400; fin = Date.now();
    if (M.una && q.cam.length && r && e.clientY > r.top - 6) { if (M.prueba) M.prueba(M.cad()); if (Math.hypot(e.clientX - q.x, e.clientY - q.y) > 30) aviso(T('Llévala hasta el hilo, o tócala')); return; } // en los duelos, la carta se lleva al hilo
    q.cam.forEach((c, k) => M.pon(c, k < q.cam.length - 1)); if (q.cam.length) { escribeVisto(); quitaGuia(); } else if (M.prueba) M.prueba(M.cad());
  });
  // Después de deslizar rápido, el navegador se come el toque siguiente: durante un segundo lo da el juego
  let fin = 0, tq = null; addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('[data-a]'); tq = b && e.pointerType !== 'mouse' && Date.now() - fin < 1000 ? [b, e.clientX, e.clientY, Date.now()] : null; });
  addEventListener('pointerup', e => { const t = tq; tq = null; if (t && Date.now() - t[3] < 400 && t[0].isConnected && !t[0].disabled && Math.hypot(e.clientX - t[1], e.clientY - t[2]) < 12) { traga = Date.now() + 400; t[0].click(); } });
  document.addEventListener('pointercancel', () => { if (g) { suelta(); if (M && M.prueba) M.prueba(M.cad()); } });
  document.addEventListener('click', e => { if (traga > Date.now() && e.isTrusted) { traga = 0; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('#mano')) e.preventDefault(); });

  // La mano siempre cabe entera: como el dedo cose, nadie debería tener que bajar la pantalla. Se busca en cuántas columnas quedan más grandes
  function cabe() {
    const m = $('#mano'), pag = m && m.closest('.juego'); if (!m || !m.children.length) return; const n = m._n = Math.max(m._n || 0, m.children.length), r = m.getBoundingClientRect(), pie = pag.querySelector('.pie'), p = pie && pie.getBoundingClientRect(), tapa = p && p.left < r.right - 2 && p.right > r.left + 2, g = r.width < 420 ? 6 : 9;
    const alto = innerHeight - r.top - scrollY - 6 - (tapa ? p.height : 0) - parseFloat(getComputedStyle(pag).paddingBottom); let b = null;
    for (let c = Math.min(3, n); c <= Math.min(8, n); c++) { const w = (r.width - g * (c - 1)) / c, f = Math.ceil(n / c), h = Math.min((alto - g * (f - 1)) / f, w * 1.62, 260), v = Math.min(w, h / 1.35); if (w >= 58 && (!b || v > b.v + .5)) b = { v, c, w, h }; }
    if (!b) return; const s = m.style; m.classList.add('cabe'); m.classList.toggle('chica', b.w < 92); m.classList.toggle('baja', b.h < 126); s.gridTemplateColumns = 'repeat(' + b.c + ',1fr)'; s.gap = g + 'px'; s.setProperty('--alto', Math.max(86, Math.floor(b.h)) + 'px');
  }
  new MutationObserver(l => { if (l.some(x => x.target.id === 'mano' || x.target.id === 'app')) cabe(); }).observe($('#app'), { childList: true, subtree: true }); addEventListener('resize', cabe);

  // La primera vez, la aguja muestra cómo se hace entre dos cartas que sí cosen
  let guiaT = 0, guiaE = null; const visto = () => window.HV.leer('hilvana.aguja') === 1, escribeVisto = () => { if (!visto()) window.HV.escribir('hilvana.aguja', 1); };
  function quitaGuia() { clearInterval(guiaT); guiaT = 0; if (guiaE) { guiaE.remove(); guiaE = null; } }
  // Al tocar, el dibujo se va; el renglón vive en la tira vacía y no mueve las cartas
  function callaGuia() { clearInterval(guiaT); guiaT = 0; if (capa) { capa.remove(); capa = null; } if (guiaE) guiaE.classList.add('calla'); }
  function guia(cams) {
    quitaGuia(); if (visto() || !cams || cams.length < 2 || window.HILVANA_RAPIDO) return; const l = cams.map(de); if (l.some(b => !b)) return;
    guiaE = document.createElement('p'); guiaE.className = 'guiaA'; guiaE.textContent = T('Pasa el dedo de una carta a otra para coserlas. También puedes tocarlas.'); $('#tira').append(guiaE); if (AJ.calma) return;
    let q = 0; guiaT = setInterval(() => { if (!l[0].isConnected || document.querySelector('.velo') || document.hidden) { if (!l[0].isConnected) quitaGuia(); return; } q = (q + .025) % 1.5; if (q > 1) { if (capa && !g) { capa.remove(); capa = null; } return; } const p = l.map(centro), k = Math.min(p.length - 2, Math.floor(q * (p.length - 1))), f = q * (p.length - 1) - k, s = f * f * (3 - 2 * f); const antes = g; g = { cam: cams.slice(0, k + 1), ang: guia.ang }; pinta(p[k][0] + (p[k + 1][0] - p[k][0]) * s, p[k][1] + (p[k + 1][1] - p[k][1]) * s); guia.ang = g.ang; g = antes; }, 40);
    window.HV.alSalir(() => { quitaGuia(); suelta(); });
  }

  // Teclado: 1 a 9 cose esa carta, Retroceso descose, Entrar cierra y P pide pista
  document.addEventListener('keydown', e => {
    if (!$('#mano') || document.querySelector('.velo') || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return; const pulsa = s => { const b = $(s); if (b && !b.disabled) { e.preventDefault(); b.click(); } };
    if (/^[1-9]$/.test(e.key)) { const b = cartas()[+e.key - 1]; if (b && !b.disabled) b.click(); } else if (e.key === 'Backspace') pulsa('[data-a=descose],[data-a=ttDescose]'); else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') pulsa('#cierra'); else if (/^p$/i.test(e.key)) pulsa('[data-a=pista],[data-a=ttCambia]');
  });
  // Control de juegos: la cruceta mueve, A cose, B descose o vuelve, X pista o cambio, Start cierra
  let mando = 0, prev = {}; const lista = () => [...document.querySelectorAll((document.querySelector('.velo') ? '.velo' : '#app') + ' button:not(:disabled)')].filter(b => b.offsetWidth);
  function mueve(dx, dy) {
    const l = lista(), a = document.activeElement; if (l.indexOf(a) < 0) { const b = cartas().find(x => !x.disabled) || l[0]; if (b) b.focus(); return; } const [x, y] = centro(a); let m = null, d = 1e9;
    l.forEach(b => { if (b === a) return; const [p, q] = centro(b), av = (p - x) * dx + (q - y) * dy, la = Math.abs((p - x) * dy) + Math.abs((q - y) * dx); if (av < 4) return; const v = av + la * 2.4; if (v < d) { d = v; m = b; } }); if (m) { m.focus(); m.scrollIntoView({ block: 'nearest' }); }
  }
  function pulso() {
    const p = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(Boolean); if (!p) { mando = 0; return; } const b = k => !!(p.buttons[k] && p.buttons[k].pressed), x = p.axes[0] || 0, y = p.axes[1] || 0, ya = performance.now();
    const E = { iz: b(14) || x < -.6, de: b(15) || x > .6, ar: b(12) || y < -.6, ab: b(13) || y > .6, a: b(0), b: b(1), x: b(2), s: b(9) }, toca = k => { const o = prev[k] || 0; if (!E[k]) { prev[k] = 0; return false; } if (!o || k.length > 1 && ya - o > 260) { prev[k] = ya; return true; } return false; }, clic = s => { const q = $(s); if (q && !q.disabled) { q.click(); return true; } return false; };
    if (toca('iz')) mueve(-1, 0); if (toca('de')) mueve(1, 0); if (toca('ar')) mueve(0, -1); if (toca('ab')) mueve(0, 1);
    if (toca('a')) { const a = document.activeElement; if (a && a.tagName === 'BUTTON') a.click(); else mueve(0, 1); } if (toca('b')) { const c = M && $('#mano') && !document.querySelector('.velo') && M.cad().length > (M.min ? M.min() : 0); if (!(c && clic('[data-a=descose],[data-a=ttDescose]'))) window.HilvanaAtras(); } if (toca('x')) clic('[data-a=pista],[data-a=ttCambia],[data-a=otraM]'); if (toca('s')) clic('#cierra');
    mando = requestAnimationFrame(pulso);
  }
  addEventListener('gamepadconnected', () => { document.body.classList.add('mando'); aviso(T('Control conectado')); if (!mando) mando = requestAnimationFrame(pulso); });
  window.Aguja = { usa, guia, get g() { return g; } };
})();
