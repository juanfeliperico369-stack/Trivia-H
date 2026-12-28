/* HILVANA · Núcleo (2.0): lo que comparten todas las pantallas. Ajustes, idioma, avisos, ventanas, cartas y acciones de los botones. */
(function () {
  'use strict';
  const VERSION = '2.2.1', ID = window.Idiomas, T = ID.T, C = window.Coleccion, S = window.Sonido, K = window.Comic, H = window.Hilos, CA = window.HISTORIAS.cartas;
  const $ = s => document.querySelector(s), esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const limpiar = (s, n) => String(s || '').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, n || 16);
  const leer = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  C.cargar(leer('hilvana.progreso'), P => escribir('hilvana.progreso', P));
  // Ajustes
  const AJ = Object.assign({ idioma: '', musica: true, efectos: true, vibra: true, calma: false, grande: false, contraste: false }, (a => { const o = {}; if (a && typeof a === 'object') { ['musica', 'efectos', 'vibra', 'calma', 'grande', 'contraste'].forEach(k => { if (typeof a[k] === 'boolean') o[k] = a[k]; }); if (ID.LISTA.some(x => x[0] === a.idioma)) o.idioma = a.idioma; } return o; })(leer('hilvana.ajustes')));
  function vestir() { // lo que está puesto se vuelve atributos de <body>; los estilos están en estilo.css
    const b = document.body; ['hilo', 'papel', 'trazo', 'marco'].forEach(t => b.setAttribute('data-' + t, C.puesto(t)));
    b.classList.toggle('calma', AJ.calma); b.classList.toggle('grande', AJ.grande); b.classList.toggle('contraste', AJ.contraste);
    S.V.musica = AJ.musica; S.V.efectos = AJ.efectos; S.V.vibra = AJ.vibra;
  }
  const ajustar = (k, v) => { AJ[k] = v; escribir('hilvana.ajustes', AJ); if (k === 'idioma') ID.poner(v); vestir(); S.musica(); };
  ID.poner(AJ.idioma || ID.delEquipo());

  document.body.insertAdjacentHTML('afterbegin', window.Escenas.telas);
  const ACC = {}, ATRAS = { f: null };
  let limpia = [];
  // Cambia de pantalla. atras: qué hace el botón atrás (null: salir del juego)
  function ver(html, clase, atras) {
    limpia.forEach(f => f()); limpia = []; quitarCapa(); ATRAS.f = atras || null;
    const a = $('#app'); a.className = clase || ''; a.innerHTML = html; window.scrollTo(0, 0);
  }
  const alSalir = f => limpia.push(f);
  function capa(html, cierre) { quitarCapa(); const d = document.createElement('div'); d.className = 'velo'; d.innerHTML = '<div class="hoja" role="dialog" aria-modal="true" tabindex="-1">' + html + '</div>'; document.body.appendChild(d); capa.cierre = cierre || null; $('#app').inert = true; d.firstChild.focus(); }
  function quitarCapa() { document.querySelectorAll('.velo').forEach(d => d.remove()); $('#app').inert = false; }
  ACC.cerrar = () => { const f = capa.cierre; capa.cierre = null; quitarCapa(); if (f) f(); };
  function aviso(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), 2400); }
  // Cuenta regresiva por tiempo real: no se atrasa en celulares lentos y se detiene si la app queda atrás
  function cuenta(seg, pinta, fin) {
    let queda = seg * 1000, ult = performance.now(), dicho = -1, vivo = true;
    const paso = () => { const a = performance.now(); if (!document.hidden && !cuenta.pausa) queda -= Math.min(1000, a - ult); ult = a; const s = Math.max(0, Math.ceil(queda / 1000)); if (s !== dicho) { dicho = s; if (s > 0 && s <= 3) { S.fx('tic'); S.vibrar(35); } } pinta(s, Math.max(0, queda / (seg * 1000))); if (queda <= 0 && vivo) { parar(); fin(); } };
    const id = setInterval(paso, 100), parar = () => { vivo = false; clearInterval(id); }; paso(); alSalir(parar);
    return { parar, suma: s => { queda = Math.min(seg * 1000, queda + s * 1000); }, get queda() { return queda / 1000; } };
  }
  const TIPO = { personaje: 'Personaje', objeto: 'Objeto', lugar: 'Lugar' };
  const nombre = i => i === 'P' || i === 'Pf' ? T('La Polilla') : T(CA[i][2]);
  const nudos = i => '<span class="nudos">' + H.DE[i].split('').map(K.simbolo).join('') + '</span>';
  const POLILLA = ['personaje', '', 'La Polilla']; // la carta secreta
  // o: { n: número de orden, hilos: mostrar los hilos, extra: clases }
  function carta(i, o) {
    o = o || {}; const c = CA[i] || POLILLA; return '<div class="carta ' + c[0] + ' ' + (o.extra || '') + '" role="img" aria-label="' + esc(T(TIPO[c[0]]) + ': ' + nombre(i) + (o.hilos ? '. ' + H.DE[i].split('').map(h => T(H.HILOS[h].n)).join(', ') : '')) + '">' + (o.n ? '<span class="num">' + o.n + '</span>' : '') + '<span class="tipo">' + esc(T(TIPO[c[0]])) + '</span><span class="ilu">' + (C.puesto('trazo') === 'linea' ? K.cabeza(i) : K.svg(i)) + '</span><b>' + esc(nombre(i)) + '</b>' + (o.hilos ? nudos(i) : '') + '</div>';
  }
  const EST = (n, tot) => '<span class="strs" role="img" aria-label="' + esc(T('{0} de {1} estrellas', n, tot || 3)) + '">' + [1, 2, 3].map(k => '<i class="' + (k <= n ? 'si' : '') + '">★</i>').join('') + '</span>';
  const barra = (tit, der, a) => '<header class="barra"><button class="vuelve" data-a="' + (a || 'inicio') + '" aria-label="' + esc(T('Volver')) + '">‹</button><h2>' + esc(tit) + '</h2><span class="der">' + (der || '') + '</span></header>';
  const btn = (a, t, cl, v) => '<button class="btn ' + (cl || '') + '" data-a="' + a + '"' + (v != null ? ' data-v="' + esc(v) + '"' : '') + '>' + t + '</button>';
  async function compartir(t) {
    if (window.AndroidApp && AndroidApp.compartir) { AndroidApp.compartir(t); return; }
    try { if (navigator.share) { await navigator.share({ title: 'HILVANA', text: t }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(t); aviso(T('Texto copiado')); } catch (e) { aviso(T('No se pudo copiar')); }
  }
  // Enlaces de fuera: solo los de config.js y siempre https
  ACC.abrir = b => { const u = String(b.dataset.v || ''); if (/^https:\/\//.test(u)) window.open(u, '_blank', 'noopener'); };
  let toque = false;
  document.addEventListener('click', e => { if (!toque) { toque = true; S.musica(); } if (e.target.classList && e.target.classList.contains('velo') && !e.target.querySelector('.fija')) return ACC.cerrar(); const b = e.target.closest('[data-a]'); if (b && !b.disabled && ACC[b.dataset.a]) ACC[b.dataset.a](b); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') window.HilvanaAtras(); });
  window.HilvanaAtras = () => { if (document.querySelector('.velo')) { if (!document.querySelector('.velo .fija')) ACC.cerrar(); return true; } if (ATRAS.f) { ATRAS.f(); return true; } return false; };
  window.HV = { VERSION, T, C, S, K, H, CA, AJ, ACC, $, esc, limpiar, leer, escribir, vestir, ajustar, ver, alSalir, capa, quitarCapa, aviso, cuenta, TIPO, nombre, nudos, carta, EST, barra, btn, compartir };
})();
