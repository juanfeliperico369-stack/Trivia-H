/* HILVANA · El telar (4.0): partidas de unos diez minutos, distintas cada vez. Las cuentas están en telas.js. La partida se guarda sola. */
(function () {
  'use strict';
  const { T, C, S, K, H, ACC, $, esc, ver, capa, quitarCapa, aviso, enMano, foco, di, nombre, carta, barra, btn, AJ } = window.HV, X = window.Telas, U = window.Solo, CL = 'hilvana.telar';
  let q = null, cad = [], ocupado = false; const lento = () => !AJ.calma && !window.HILVANA_RAPIDO;
  const guarda = () => window.HV.escribir(CL, q), hay = () => X.sanear(window.HV.leer(CL)), P = () => C.P, tomo = () => q ? q.r % 10 : 6;
  const nom = k => T(X.REM[k].n, X.REM[k].h ? T(H.HILOS[X.REM[k].h].n) : ''), des = k => T(X.REM[k].d, X.REM[k].h ? T(H.HILOS[X.REM[k].h].n) : ''), dib = k => X.REM[k].h ? K.simbolo(X.REM[k].h) : '<svg viewBox="0 0 64 64" aria-hidden="true">' + X.REM[k].i + '</svg>';
  const parche = (k, a, v) => '<button class="rem r-' + (X.IDS.indexOf(k) % 5) + '" data-r="' + k + '" data-a="' + a + '" data-v="' + v + '" aria-label="' + esc(nom(k) + ': ' + des(k)) + '">' + dib(k) + '</button>';
  const fila = () => '<div class="rems">' + q.rem.map((k, i) => parche(k, 'ttVer', i)).join('') + Array.from({ length: X.CABEN - q.rem.length }, () => '<span class="rem vac"></span>').join('') + '</div>';

  function portada() {
    q = null; const g = hay(), r = P().telar;
    ver('<div class="pag centro">' + barra(T('El telar'), '') + '<div class="cab marco">' + K.vineta(10, 38, 6, 360, 190, null, 1) + '<div class="caja"><b>' + esc(T('Nueve telas, cada vez más grandes')) + '</b></div></div>' +
      '<ol class="pasos"><li>' + esc(T('Cada tela pide puntos. Tienes tres hilos para juntarlos.')) + '</li><li>' + esc(T('¿Mala mano? Cambia las cartas que no hayas cosido.')) + '</li><li>' + esc(T('Al terminar una tela, escoge un remiendo: cambia cómo se cuentan los puntos.')) + '</li><li>' + esc(T('Cada tercera tela viene mordida por la Polilla.')) + '</li></ol>' +
      (r ? '<p class="suma">' + esc(T('Tu mejor partida: tela {0}', r)) + (P().telarG ? ' · ' + esc(T('Ganadas: {0}', P().telarG)) : '') + '</p>' : '') + (g ? btn('ttSigue', esc(T('Seguir en la tela {0}', g.r + 1)), 'hilo') : '') + btn('ttNueva', esc(T('Empezar una partida')), g ? 'sec' : 'hilo') + '</div>', U.clase('', 6), U.inicio); S.musica(6);
  }
  ACC.telar = portada; ACC.ttSigue = () => { q = hay(); if (!q) return portada(); if (q.pts >= q.meta) return q.ofe ? remiendos() : gana(); if (!q.hilos) return fin(); mesa(); };
  const nueva = () => { q = X.nueva(); guarda(); quitarCapa(); mesa(); };
  ACC.ttNueva = () => { if (!hay()) return nueva(); capa('<h2>' + esc(T('¿Empezar de nuevo?')) + '</h2><p>' + esc(T('La partida que dejaste empezada se pierde.')) + '</p>' + btn('ttSi', esc(T('Empezar una partida')), 'hilo') + btn('cerrar', esc(T('Volver')), 'sec')); }; ACC.ttSi = nueva;

  function mesa() {
    cad = []; ocupado = false; window.Aguja.usa({ cad: () => cad, puede: (l, c) => X.impide(q, l, c), pon: (c, mudo) => pone(c, mudo), prueba: cuenta, dice: m => aviso(T(NO[m] || NO.hilo)) });
    ver('<div class="pag juego telar">' + barra(T('Tela {0}', q.r + 1), esc(q.r < X.TELAS ? (q.r + 1) + '/' + X.TELAS : '∞'), 'ttDejar') +
      '<div class="pedido"><span>' + (q.corte ? '<span class="tach">' + K.simbolo(q.corte) + '</span>' : '') + '<b id="lleva"></b></span><div class="llena"><i id="ll"></i><i id="lp"></i></div>' + (q.jefe ? '<small>' + esc(T(X.JEFES[q.jefe])) + (q.corte ? ' ' + esc(T(H.HILOS[q.corte].n)) + '.' : '') + '</small>' : '') + '</div>' + fila() +
      '<div id="tira" class="tira"></div><div class="cuentas"><b id="pts"></b><span id="combo"></span></div><div id="mano" class="mano"></div><div class="pie">' + btn('ttCambia', '', 'sec') + btn('ttDescose', esc(T('Descoser')), 'sec') + '<button id="cierra" class="btn hilo" data-a="ttCose"></button></div></div>', U.clase('', tomo()), dejar);
    S.musica(tomo()); refresca(); if (q.r === 0 && q.hilos === 3) window.Aguja.guia(X.mejor(q, [], 3000).cad.slice(0, 3));
  }
  function tira(l, nuevo) {
    const z = X.valor(q, l); let h = ''; l.forEach((c, i) => { if (i) { const p = z.ps[i - 1]; h += p.hilo ? U.nudo(p) : '<span class="nudo ciego"><svg class="sim" viewBox="0 0 64 64">' + X.REM.nudo.i + '</svg></span>'; } h += carta(c, { hilos: true, extra: 'mini' + (nuevo && i === l.length - 1 ? ' nueva' : '') }).replace('<div ', '<div data-a="ttHasta" data-k="' + i + '" '); }); return h + '<span class="hueco-c"></span>';
  }
  // Los puntos del hilo a medio coser, para decidir antes de soltarlo
  function cuenta(l) { const z = X.valor(q, l), m = z.ps.length ? z.ps[z.ps.length - 1].mult : 0; $('#pts').textContent = '+' + z.pts; $('#combo').textContent = m > 1 ? T('combo') + ' ×' + m : ''; $('#lp').style.transform = 'scaleX(' + Math.min(1, (q.pts + z.pts) / q.meta).toFixed(3) + ')'; }
  function refresca(nuevo) {
    const fo = enMano(), e = $('#tira'), l = q.mano.filter(c => cad.indexOf(c) < 0); e.innerHTML = tira(cad, nuevo); e.scrollLeft = e.scrollWidth;
    $('#mano').innerHTML = l.map(c => '<button class="toma" data-a="ttPone" data-v="' + c + '">' + carta(c, { hilos: true, extra: 'med' }) + '</button>').join('');
    $('#lleva').textContent = T('{0} de {1} puntos', q.pts, q.meta); $('#ll').style.transform = 'scaleX(' + Math.min(1, q.pts / q.meta).toFixed(3) + ')'; cuenta(cad);
    const a = $('[data-a=ttCambia]'), b = $('#cierra'); a.innerHTML = esc(T('Cambiar')) + ' · ' + q.cambios; a.disabled = !q.cambios || !l.length || ocupado; b.innerHTML = esc(T('Coser')) + ' · ' + q.hilos; b.disabled = cad.length < 2 || ocupado; b.classList.toggle('late', q.pts + X.valor(q, cad).pts >= q.meta); $('[data-a=ttDescose]').disabled = !cad.length || ocupado; foco(fo);
    if (nuevo) di(nombre(cad[cad.length - 1]) + '. ' + $('#pts').textContent);
  }
  const NO = { hilo: 'No comparten hilo', tope: 'En esta tela caben cinco cartas por hilo' };
  function pone(c, mudo) { if (ocupado) return; cad.push(c); const z = X.valor(q, cad); if (!mudo) { if (z.ps.length) S.fx(z.ps[z.ps.length - 1].doble ? 'doble' : 'cose', z.ps[z.ps.length - 1].mult); else S.fx('toca'); refresca(true); } }
  ACC.ttPone = b => { const c = +b.dataset.v, m = X.impide(q, cad, c); if (m) return U.rebota(b, q.corte && m === 'hilo' && H.comunes(cad[cad.length - 1], c).length ? 'Ese hilo está mordido' : NO[m]); pone(c); };
  ACC.ttDescose = () => { if (cad.length && !ocupado) { cad.pop(); S.fx('suelta'); refresca(); } }; ACC.ttHasta = b => { const k = +b.dataset.k; if (!ocupado && k < cad.length) { cad = cad.slice(0, k); S.fx('suelta'); refresca(); } };
  ACC.ttCambia = () => { if (ocupado || !X.cambia(q, cad)) return; guarda(); S.fx('pasa'); S.vibrar(20); refresca(); di(T('Cartas cambiadas')); };
  // Se cose el hilo: la cuenta va puntada por puntada y cada remiendo salta cuando pone lo suyo
  ACC.ttCose = () => {
    if (ocupado || cad.length < 2) return; ocupado = true; const antes = q.pts, l = cad, z = X.teje(q, l); guarda(); const m = q, sigue = () => { if (q !== m || !$('.telar')) return; ocupado = false; cad = []; q.pts >= q.meta ? gana() : q.hilos ? refresca() : fin(); };
    [$('#cierra'), $('[data-a=ttCambia]'), $('[data-a=ttDescose]')].forEach(b => { b.disabled = true; }); $('#mano').classList.add('quieta'); const suelta = () => { const e = $('#mano'); if (e) e.classList.remove('quieta'); sigue(); };
    if (!lento()) { S.fx('listo'); return suelta(); }
    const nu = document.querySelectorAll('#tira .nudo'), salta = k => { const e = document.querySelector('.rems [data-r=' + k + ']'); if (e) { e.classList.remove('salta'); void e.offsetWidth; e.classList.add('salta'); } }; let va = 0, i = 0; const pon = n => { va += n; $('#pts').textContent = '+' + va; $('#lleva').textContent = T('{0} de {1} puntos', antes + va, m.meta); $('#ll').style.transform = 'scaleX(' + Math.min(1, (antes + va) / m.meta).toFixed(3) + ')'; };
    const pasos = z.ps.map((p, k) => () => { pon(p.pts); p.con.forEach(salta); const e = nu[k]; if (e) { e.classList.add('brinca'); e.dataset.p = p.pts ? '+' + p.pts : ''; e.scrollIntoView({ block: 'nearest', inline: 'center' }); } S.fx(p.doble ? 'doble' : 'cose', k + 1); S.vibrar(10); }).concat(z.ex.map(x => () => { pon(+x[1]); if (x[0]) salta(x[0]); S.fx('doble', 6); }));
    const ms = Math.max(110, 330 - pasos.length * 16); (function anda() { if (q !== m || !$('.telar')) return; if (i < pasos.length) { pasos[i++](); return setTimeout(anda, ms); } if (z.pts >= m.meta / 2) K.golpe(z.pts >= m.meta ? 'BRAM!' : 'PUM!', C.puesto('golpe'), z.pts); S.fx('listo'); setTimeout(suelta, 520); })();
  };
  ACC.ttVer = b => { const k = q.rem[+b.dataset.v]; if (k) capa('<div class="remG">' + parche(k, 'cerrar', 0) + '</div><h2>' + esc(nom(k)) + '</h2><p>' + esc(des(k)) + '</p>' + btn('cerrar', esc(T('Volver')), 'hilo')); };

  function gana() {
    const fresca = !q.ofe; if (fresca) { X.oferta(q); if (q.r + 1 > P().telar) P().telar = q.r + 1; const v = q.r + 1 === X.TELAS; if (v) P().telarG++; C.sumar(v ? 80 : 10, v ? 25 : 2); guarda(); S.fx('logro'); S.vibrar([40, 40, 80]); }
    if (q.r + 1 === X.TELAS && fresca) return ver('<div class="pag centro"><small class="cinta">' + esc(T('El telar')) + '</small><h1>' + esc(T('¡Tejiste las nueve!')) + '</h1><div class="marco">' + K.vineta('Pf', 38, 9, 340, 220, null, 1) + '<p class="globo"><b>' + esc(T('La Polilla')) + '</b>' + esc(T('Nueve telas y ni un hueco. No sé si felicitarte o ponerme a dieta.')) + '</p></div><p class="suma">' + esc(T('{0} puntos', q.total)) + ' · +80 ' + esc(T('experiencia')) + ' · +25 <span class="carr"><i></i></span></p>' + fila() + btn('ttMas', esc(T('Seguir tejiendo sin fin')), 'hilo') + btn('ttAcaba', esc(T('Terminar aquí')), 'sec') + '</div>', U.clase('', 9), U.inicio);
    remiendos();
  }
  function remiendos() {
    ver('<div class="pag centro elige"><small class="cinta">' + esc(T('Tela {0} terminada', q.r + 1)) + '</small><h2>' + esc(T('Escoge un remiendo')) + '</h2>' + q.ofe.map((k, i) => '<button class="btn oferta" data-a="ttToma" data-v="' + i + '"><span class="rem r-' + (X.IDS.indexOf(k) % 5) + '">' + dib(k) + '</span><span><b>' + esc(nom(k)) + '</b><small>' + esc(des(k)) + '</small></span></button>').join('') + (q.rem.length ? '<p class="nota">' + esc(T('Los que ya tienes')) + '</p>' + fila() : '') + btn('ttNada', esc(T('Seguir sin ninguno')), 'sec') +
      '<p class="nota">' + esc(T('La que sigue pide {0} puntos', X.meta(q.r + 1))) + ((q.r + 1) % 3 === 2 ? '. ' + esc(T('Y viene mordida.')) : '') + '</p></div>', U.clase('', tomo()), U.inicio); S.musica(tomo());
  }
  ACC.ttMas = remiendos; ACC.ttAcaba = () => { window.HV.escribir(CL, null); portada(); };
  const pasa = () => { X.pasa(q); guarda(); quitarCapa(); S.fx('pasa'); mesa(); };
  ACC.ttNada = pasa; ACC.ttToma = b => { const k = q.ofe && q.ofe[+b.dataset.v]; if (!k) return; if (q.rem.length < X.CABEN) { q.rem.push(k); return pasa(); }
    capa('<h2>' + esc(T('Ya llevas cinco. ¿Cuál descoses?')) + '</h2>' + q.rem.map((x, i) => '<button class="btn oferta" data-a="ttQuita" data-v="' + i + '" data-k="' + k + '"><span class="rem r-' + (X.IDS.indexOf(x) % 5) + '">' + dib(x) + '</span><span><b>' + esc(nom(x)) + '</b><small>' + esc(des(x)) + '</small></span></button>').join('') + btn('cerrar', esc(T('Volver')), 'sec')); };
  ACC.ttQuita = b => { const k = b.dataset.k; if (q.ofe.indexOf(k) < 0) return; q.rem.splice(+b.dataset.v, 1, k); pasa(); };
  function fin() {
    const m = q; window.HV.escribir(CL, null); if (m.r > P().telar) P().telar = m.r; C.sumar(5, 1); S.fx('pierde'); q = null;
    ver('<div class="pag centro"><small class="cinta">' + esc(T('Tela {0}', m.r + 1)) + '</small><h1>' + esc(T('Se acabó el hilo')) + '</h1><div class="marco">' + K.vineta(10, 38, 6, 340, 200, null, -1) + '</div><p>' + esc(T('Faltaron {0} puntos.', m.meta - m.pts)) + ' ' + esc(m.r ? T('Terminaste {0} telas.', m.r) : T('La próxima, busca cartas que compartan sus dos hilos.')) + '</p><p class="suma">' + esc(T('{0} puntos', m.total)) + '</p>' + btn('ttNueva', esc(T('Otra partida')), 'hilo') + btn('telar', esc(T('Volver')), 'sec') + '</div>', U.clase('', 6), U.inicio);
  }
  function dejar() { capa('<h2>' + esc(T('¿Dejar la partida?')) + '</h2><p>' + esc(T('Queda guardada. Puedes seguir cuando quieras.')) + '</p>' + btn('cerrar', esc(T('Seguir jugando')), 'hilo') + btn('ttSale', esc(T('Salir')), 'sec')); } ACC.ttDejar = dejar; ACC.ttSale = () => { quitarCapa(); portada(); };
  window.Telar = { get q() { return q; }, get cad() { return cad; } };
})();
