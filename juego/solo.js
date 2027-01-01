/* HILVANA · Para una persona (3.0): portada, campaña «Retazo», duelos, Hilo del día, Hilo infinito y Mi libro.
 * Las cuentas están en hilos.js, la historia en historia.js y lo que se gana en coleccion.js. */
(function () {
  'use strict';
  const { T, C, S, K, H, CA, ACC, $, esc, ver, capa, quitarCapa, aviso, enMano, foco, di, cuenta, nombre, carta, EST, barra, btn } = window.HV, HI = window.HILVANA_HISTORIA, SEC = window.Secretos;
  const P = () => C.P, tomoDe = n => Math.floor((n - 1) / 10), tomoHoy = () => { const n = C.siguiente(); return n ? tomoDe(n) : 9; };
  const clase = (c, t) => c + ' tomo-' + t;

  // ---------- portada ----------
  function inicio() {
    const n = C.siguiente(), t = tomoHoy(), hoy = fecha(), hecho = P().dia === hoy, tm = HI.tomos[t], lem = SEC.lema(); if (lem) SEC.halla(lem[0], true);
    ver('<div class="pag portada"><div class="tapa">' + K.vineta(tm.guarda, tm.lugar, t + 5, 360, 300, .62) + K.LOGO.replace('<svg ', '<svg data-a="sLogo" ') + '<p class="lema">' + esc(lem ? T(lem[1]) : T('Inventa rápido. Que tenga lógica.')) + '</p></div>' +
      '<div class="menu">' + btn('mesa', '<b>' + esc(T('Con tu gente')) + '</b><small>' + esc(T('Inventen historias entre todos, en un solo celular')) + '</small>', 'ocre gr') +
      btn('campana', '<b>' + esc(T('Campaña')) + '</b><small>' + esc(n ? T('Nivel {0} · {1}', n, T(tm.t)) : P().final >= 0 && P().noches < 5 ? T('Tomo {0}', 11) + ' · ' + T(HI.noches.t) : T('Terminada')) + ' · ★\u00a0' + C.estrellas() + '/300</small>', 'hilo gr') +
      btn('telar', '<b>' + esc(T('El telar')) + '</b><small>' + esc(P().telar ? T('Tu mejor partida: tela {0}', P().telar) : T('Cada partida es distinta. ¿Hasta qué tela llegas?')) + '</small>', 'musgo gr') + '<div class="dos">' + btn('dia', '<b>' + esc(T('Hilo del día')) + '</b><small>' + esc(hecho ? T('Hecho') + ' · ' + P().diaPts : T('Una mano igual para todos')) + '</small>', 'gr') + btn('infinito', '<b>' + esc(T('Hilo infinito')) + '</b><small>' + esc(P().record ? T('Récord: {0}', P().record) : T('¿Cuánto aguanta?')) + '</small>', 'gr') + '</div>' +
      '<nav class="cuatro">' + [['coleccion', 'Colección', 25], ['libro', 'Mi libro', 48], ['tienda', 'Tienda', 38], ['ajustes', 'Ajustes', 30]].map(x => '<button data-a="' + x[0] + '">' + K.cabeza(x[2]) + '<span>' + esc(T(x[1])) + '</span></button>').join('') + '</nav>' +
      '<p class="ficha">' + K.retrato(C.puesto('retrato')).replace('<span ', '<span data-a="sCara" ') + '<span><b>' + esc(T(C.NOMBRES.titulo[C.puesto('titulo')])) + '</b><small>' + esc(T('Rango {0}', P().rango + 1)) + ' · ' + carretes() + '</small></span></p>' + SEC.boton() +
      '<p class="creditos">' + esc(T('Un juego de OneZero por Infinite Tree')) + ' · v' + window.HV.VERSION + '</p></div></div>', clase('casa', t));
    S.musica(t);
  }
  const carretes = () => '<span class="carr">' + P().carretes + ' <i aria-label="' + esc(T('carretes')) + '"></i></span>';
  ACC.inicio = inicio;

  // ---------- historieta: páginas de cómic que se leen con un toque ----------
  function leer(vs, fin, t, ini) {
    let k = 1; const W = [[340, 230], [340, 190], [340, 210]];
    const pinta = () => { const e = $('#pagina'); e.insertAdjacentHTML('beforeend', panel(vs[k - 1], k + (ini || 0), W[(k - 1) % 3])); const u = e.lastChild; S.fx('pasa'); if (k > 1) u.scrollIntoView({ block: 'end', behavior: HV.AJ.calma ? 'auto' : 'smooth' }); if (k === vs.length) $('#sigue').textContent = T('Seguir'); };
    ver('<div class="pag comic"><div id="pagina" class="pagina"></div><div class="pie">' + (vs.length > 1 ? btn('saltaP', esc(T('Saltar')), 'sec') : '') + '<button id="sigue" class="btn hilo" data-a="pasaP">' + esc(T('Siguiente')) + '</button></div></div>', clase('lee', t), () => { fin(); });
    ACC.pasaP = () => { if (k < vs.length) { k++; pinta(); } else fin(); }; ACC.saltaP = () => fin(); pinta(); S.musica(t);
  }
  // [quién sale, dónde, texto, 1 si lo cuenta el narrador]
  const panel = (v, sem, m) => '<figure class="marco">' + K.vineta(v[0], v[1], sem * 7 + v[1], m[0], m[1]) + '<figcaption class="' + (v[0] === '' || v[3] ? 'caja' : 'globo') + '">' + (v[0] === '' || v[3] ? '' : '<b>' + esc(nombre(v[0])) + '</b>') + esc(T(v[2])) + '</figcaption></figure>';

  // ---------- mapa ----------
  let verT = -1;
  function mapa() {
    if (verT < 0) verT = tomoHoy(); const t = verT, tm = HI.tomos[t], sig = C.siguiente(), lista = H.NIVELES.filter(x => x.t === t), hecho = lista.every(x => P().camp[x.n] != null);
    ver('<div class="pag">' + barra(T('Campaña'), '★ ' + C.estrellas() + '/300') + '<nav class="tomos" aria-label="' + esc(T('Tomos')) + '">' + HI.tomos.map((q, k) => '<button data-a="tomo" data-v="' + k + '" class="tomo-' + k + (k === t ? ' on' : '') + (C.abierto(k * 10 + 1) ? '' : ' cerrado') + '" aria-label="' + esc(T('Tomo {0}', k + 1)) + '"' + (k === t ? ' aria-current="true"' : '') + '>' + (k + 1) + '</button>').join('') + '</nav>' +
      '<div class="cab marco">' + K.vineta(tm.guarda, tm.lugar, t * 3 + 2, 360, 170) + '<div class="caja"><small>' + esc(T('Tomo {0}', t + 1)) + '</small><b>' + esc(T(tm.t)) + '</b></div></div>' +
      '<div class="mapa">' + lista.map(x => { const e = P().camp[x.n], ok = C.abierto(x.n); return '<button class="niv' + (x.tipo === 'duelo' ? ' duelo' : '') + (e != null ? ' hecho' : '') + (x.n === sig ? ' toca' : '') + '" data-a="nivel" data-v="' + x.n + '"' + (ok ? '' : ' disabled') + ' aria-label="' + esc(T('Nivel {0}', x.n)) + '">' + (x.tipo === 'duelo' ? K.cabeza(tm.guarda) : '') + '<b>' + x.n + '</b>' + EST(e || 0) + '</button>'; }).join('') + '</div>' +
      (sig && tomoDe(sig) === t ? btn('nivel', esc(T('Seguir la historia')), 'hilo', sig) : sig && C.abierto(sig) ? btn('tomo', esc(T('Tu historia va en el tomo {0}', tomoDe(sig) + 1)), '', tomoDe(sig)) : '') +
      btn('releer', esc(T('Leer este tomo')), 'sec') + (t === 9 && P().final >= 0 ? btn('noches', '<b>' + esc(T('Tomo {0}', 11)) + '</b><small>' + esc(T(HI.noches.t)) + '</small>', 'ocre gr') : '') + (hecho && t === 9 ? btn('elFinal', esc(T('Volver a decidir el final')), 'sec') : '') + '</div>', clase('', t), inicio); S.musica(t);
  }
  ACC.campana = () => { verT = -1; mapa(); }; ACC.mapa = mapa; ACC.tomo = b => { verT = +b.dataset.v; S.fx('pasa'); mapa(); };
  ACC.releer = () => { const t = verT, q = HI.tomos[t], base = t * 10, v = P().vistos; let vs = []; if (C.abierto(base + 1)) vs = vs.concat(q.abre); const m = v[t + 'm'] || C.todo(), c = v[t + 'c'] || C.todo() ? q.cierra : []; if (m) vs = vs.concat(q.mitad); if (m && q.elige) return leer(vs, () => decision(t, () => c.length ? leer(c, mapa, t) : mapa()), t); vs = vs.concat(c); if (vs.length) leer(vs, mapa, t); };
  // Una decisión pequeña: cambia la viñeta que sigue y una del epílogo. Se puede cambiar al volver a leer el tomo
  function decision(t, f) {
    const tm = HI.tomos[t], [q, op] = tm.elige, DON = ['En los duelos podrás cambiar de mano una vez más', 'En los duelos tendrás tres segundos más por turno'];
    ver('<div class="pag centro">' + K.vineta(t === 2 ? '' : tm.guarda, t === 2 ? 28 : tm.lugar, t + 3, 340, 220) + '<h2>' + esc(T(q)) + '</h2>' + op.map((o, k) => btn('elige', '<b>' + esc(T(o[0])) + '</b><small>' + esc(T(DON[k])) + '</small>', P().dec[t] === k ? 'hilo' : '', k)).join('') + '</div>', clase('', t), f);
    ACC.elige = b => { const k = +b.dataset.v; P().dec[t] = k; C.guardar(); S.fx('listo'); leer([op[k][1]], f, t, k); };
  }

  // Qué pide cada viñeta, en una frase
  const LEY = { largo: 'Cose las cartas que comparten un hilo.', hilo: 'Cose pasando por el hilo que se pide.', puente: 'Llega de la primera carta a la última.', orden: 'Cose en orden: personaje, objeto, lugar.', puntos: 'Junta puntos: sigue el mismo hilo para hacer combo.', reloj: 'Lo mismo, pero contra el reloj.', corte: 'La Polilla se comió un hilo: ese no cose.', duelo: 'Por turnos, con las cartas a la vista. Pierde una vida quien no pueda coser. Gana la hebra quien se quede sin cartas.' };
  const CASA = { favor: 'El hilo {0} vale el doble', duerme: 'Una carta duerme: despierta cuando cosas tres', ini: 'La primera carta ya viene puesta', alterna: 'Nunca dos del mismo tipo seguidas', acaba: 'Cierra con un personaje', completa: 'Usa personaje, objeto y lugar', piso: '{0} puntos o más' };
  // Las reglas de la casa de una viñeta: [texto, ¿ya se cumple?]; sin cadena, solo los textos
  const casa = (v, cad) => { const L = cad && H.leer(cad, v), q = []; for (const k in CASA) if (v[k] != null && v[k] !== false && !(k === 'ini' && v.tipo === 'puente')) q.push([T(CASA[k], k === 'favor' ? T(H.HILOS[v.favor].n) : v[k]), !!L && (k === 'piso' ? L.pts >= v.piso : k === 'completa' ? L.completa : k === 'acaba' ? cad.length > 1 && H.TIPO(cad[cad.length - 1]) === v.acaba : k === 'duerme' ? cad.length > 2 : false)]); return q; };
  const TITU = { largo: 'Hilvanar', hilo: 'Seguir el hilo', puente: 'El puente', orden: 'En orden', puntos: 'Costura fina', reloj: 'Contra el reloj', corte: 'Hilo mordido', duelo: 'Duelo' };
  const pide = v => v.tipo === 'hilo' ? T('{0} puntadas de {1}', v.meta, T(H.HILOS[v.hilo].n)) : v.tipo === 'puente' ? T('{0} cartas o más hasta el final', v.meta) : v.tipo === 'orden' ? T('{0} cartas en orden', v.meta) : v.tipo === 'puntos' ? T('{0} puntos', v.meta) : T('{0} cartas cosidas', v.meta);
  ACC.nivel = b => abrirNivel(+b.dataset.v);
  function abrirNivel(n) {
    if (!C.abierto(n)) return; const t = tomoDe(n), v = P().vistos; verT = t;
    if (n % 10 === 1 && !v[t + 'a']) { v[t + 'a'] = 1; C.guardar(); return leer(HI.tomos[t].abre, () => { mapa(); hoja(n); }, t); }
    if (!$('.mapa')) mapa(); hoja(n);
  }
  function hoja(n) {
    const x = H.NIVELES[n - 1], tm = HI.tomos[x.t], o = C.CAMINO[n - 1], gan = P().camp[n]; S.fx('pasa');
    capa('<small class="cinta">' + esc(T('Nivel {0}', n)) + '</small><h2>' + esc(T(TITU[x.tipo])) + '</h2>' + (x.tipo === 'duelo' ? '<div class="reto">' + K.retrato(String(tm.guarda), 'gr') + '<p class="globo">' + esc(T(tm.reta)) + '</p></div>' : '') +
      '<p>' + esc(T(LEY[x.tipo])) + '</p>' + (n === 1 && gan == null ? hilos() : '') + (x.tipo === 'duelo' ? '' : '<p class="nota">' + esc(T('Este nivel son tres viñetas:')) + '</p><ol class="pide">' + [0, 1, 2].map(p => '<li>' + esc(pide(H.vineta(n, p))) + '</li>').join('') + '</ol>' + (x.t ? '<p class="nota"><b>' + esc(T('Aquí se cose así:')) + '</b> ' + esc(casa(H.vineta(n, 2)).map(q => q[0]).join('. ')) + '.</p>' : '')) + EST(gan || 0) +
      (gan ? '' : '<p class="prem">' + muestra(o, true) + '<span>' + esc(T('Al superarlo ganas')) + '<b>' + esc(nombreObj(o)) + '</b></span></p>') +
      btn('jugar', esc(T('Jugar')), 'hilo', n) + (n === 1 && gan == null ? '' : btn('hilos', esc(T('Los ocho hilos')), 'sec', n)) + btn('cerrar', esc(T('Volver')), 'sec'));
  }
  // Los ocho hilos con su nombre: salen antes del nivel 1 y en la hoja de cada nivel
  const hilos = () => '<p class="nota">' + esc(T('Cada carta lleva dos. Dos cartas se cosen si comparten uno.')) + '</p><p class="ocho">' + H.LETRAS.map(h => '<span>' + K.simbolo(h) + esc(T(H.HILOS[h].n)) + '</span>').join('') + '</p>';
  ACC.hilos = b => { const n = +b.dataset.v; capa('<h2>' + esc(T('Los ocho hilos')) + '</h2>' + hilos() + btn('cerrar', esc(T('Volver')), 'hilo'), () => hoja(n)); };
  const nombreObj = o => o.tipo === 'retrato' ? nombre(o.id === 'P' ? 'P' : +o.id) : T(C.NOMBRES[o.tipo][o.id]);
  // Muestra pequeña de un objeto de la colección
  function muestra(o, solo) {
    const c = o.tipo === 'reverso' ? K.reverso(o.id) : o.tipo === 'retrato' ? K.cabeza(o.id) : o.tipo === 'golpe' ? '<svg viewBox="0 0 64 64" class="m-g g-' + o.id + '"><path class="g-e" d="M32 4l6 14 15-7-6 15 14 6-14 6 6 15-15-6-6 14-6-14-15 6 6-15L3 32l14-6-6-15 15 7z"/></svg>' : o.tipo === 'titulo' ? '<b class="m-t">«»</b>' : o.tipo === 'hilo' ? '<svg viewBox="0 0 64 64" class="m-h"><path d="M6 44C18 10 26 60 36 30S52 20 58 14"/></svg>' : o.tipo === 'papel' ? '<span class="m-p"></span>' : o.tipo === 'marco' ? '<span class="marco m-m"></span>' : (o.id === 'linea' ? K.cabeza(0) : K.svg(0));
    return '<span class="mues' + (solo ? ' ch' : '') + '" data-' + o.tipo + '="' + o.id + '" aria-hidden="true">' + c + '</span>';
  }

  // ---------- coser ----------
  let J = null, fallos = { n: 0, k: 0 };
  ACC.jugar = b => empezar(+b.dataset.v);
  function empezar(n) { quitarCapa(); const x = H.NIVELES[n - 1]; if (fallos.n !== n) fallos = { n, k: 0 }; J = D = null; if (x.tipo === 'duelo') return duelo(n); J = { modo: 'camp', n, x, p: 0, pts: 0, mejor: 0, pista: false, cads: [] }; vineta(); }
  function vineta() { window.Aguja.usa(AG); J.v = J.modo === 'dia' ? H.delDia(J.dia) : J.modo === 'noche' ? H.noche(J.k) : H.vineta(J.n, J.p); J.cad = J.v.ini != null ? [J.v.ini] : []; J.senal = -1; mesa(); }
  function mesa() {
    const v = J.v, camp = J.modo === 'camp', t = camp ? J.x.t : J.modo === 'dia' ? 4 : 10;
    ver('<div class="pag juego">' + barra(camp ? T('Nivel {0}', J.n) : J.modo === 'dia' ? T('Hilo del día') : T('Noche {0}', J.k + 1), !camp ? '' : '<b class="van" aria-label="' + esc(T('Viñeta {0} de {1}', J.p + 1, 3)) + '">' + (J.p + 1) + '/3</b><span class="tres">' + [0, 1, 2].map(k => '<i class="' + (k < J.p ? 'si' : k === J.p ? 'ya' : '') + '"></i>').join('') + '</span>', 'dejar') +
      '<div class="pedido"><span>' + (v.hilo ? K.simbolo(v.hilo) : v.corte ? '<span class="tach">' + K.simbolo(v.corte) + '</span>' : '') + '<b>' + esc(pide(v)) + '</b></span>' + (v.corte ? '<small>' + esc(T('{0} no cose aquí', T(H.HILOS[v.corte].n))) + '</small>' : '') + (casa(v).length ? '<ul id="casa" class="casa"></ul>' : '') + '</div>' +
      (v.seg ? '<div class="mecha" role="timer"><i id="mecha"></i><b id="seg"></b></div>' : '') + '<div id="tira" class="tira"></div><div class="cuentas"><b id="pts">0</b><span id="combo"></span></div><div id="mano" class="mano"></div>' +
      '<div class="pie">' + btn('descose', esc(T('Descoser')), 'sec') + btn('pista', esc(T('Pista')), 'sec') + '<button id="cierra" class="btn hilo" data-a="cierraV" disabled>' + esc(T('Cerrar historia')) + '</button></div></div>', clase('', t), ACC.dejar);
    S.musica(t); refresca(); if (camp && J.n < 3 && !J.p) window.Aguja.guia((H.resolver(v, J.cad).mejor || { cad: [] }).cad.slice(J.cad.length, J.cad.length + 3));
    if (v.seg) J.reloj = cuenta(v.seg, (s, q) => { const m = $('#mecha'); if (m) { m.style.transform = 'scaleX(' + q.toFixed(3) + ')'; $('#seg').textContent = s; m.parentNode.classList.toggle('urge', s <= 5); } }, () => { fallos.k++; S.fx('pierde'); seAcabo(); });
  }
  const nudo = p => '<span class="nudo h-' + p.hilo + (p.doble ? ' doble' : '') + '">' + K.simbolo(p.hilo) + (p.mult > 1 ? '<b>×' + p.mult + '</b>' : '') + '</span>';
  function tira(cad, corte, fin, nueva) {
    const L = H.leer(cad, corte); let h = ''; // corte: la viñeta entera o el hilo mordido
    cad.forEach((c, i) => { if (i) h += nudo(L.ps[i - 1]); h += carta(c, { hilos: true, extra: 'mini' + (nueva && i === cad.length - 1 ? ' nueva' : '') }).replace('<div ', '<div data-a="hasta" data-k="' + i + '" '); });
    if (fin != null) h += '<span class="nudo hueco"></span>' + carta(fin, { hilos: true, extra: 'mini meta' }); else h += '<span class="hueco-c"></span>'; return h;
  }
  function refresca(nueva) {
    const v = J.v, L = H.leer(J.cad, v) || { pts: 0, ps: [] }, ok = J.cad.length > 0 && H.cumple(v, J.cad), e = $('#tira'), fo = enMano(), quedan = v.mano.filter(c => J.cad.indexOf(c) < 0);
    e.innerHTML = tira(J.cad, v, v.fin, nueva); const u = e.querySelectorAll('.carta:not(.meta)'); if (u.length) e.scrollLeft = u[u.length - 1].offsetLeft - e.clientWidth / 2 + 30; else e.scrollLeft = 0;
    $('#mano').innerHTML = quedan.map(c => '<button class="toma' + (J.senal === c ? ' senal' : '') + (H.impide(v, J.cad, c) === 'duerme' ? ' duerme' : '') + '" data-a="pone" data-v="' + c + '">' + carta(c, { hilos: true, extra: 'med' }) + '</button>').join('');
    const lc = $('#casa'); if (lc) lc.innerHTML = casa(v, J.cad).map(q => '<li' + (q[1] ? ' class="si"' : '') + '>' + esc(q[0]) + '</li>').join('');
    $('#pts').textContent = T('{0} puntos', L.pts); const m = L.ps.length ? L.ps[L.ps.length - 1].mult : 0; $('#combo').textContent = m > 1 ? T('combo') + ' ×' + m : ''; $('#cierra').disabled = !ok; $('#cierra').classList.toggle('late', ok); foco(fo);
    if (J.cad.length) di(nombre(J.cad[J.cad.length - 1]) + '. ' + T('{0} puntos', L.pts) + (ok ? '. ' + T('Ya puedes cerrarla') : ''));
    // Sin jugadas y sin poder cerrar: se señala la salida en vez de dejar a la persona mirando
    clearTimeout(refresca.t); const sin = !ok && J.cad.length > (v.ini != null ? 1 : 0) && quedan.every(c => H.impide(v, J.cad, c)), des = $('[data-a=descose]'); des.classList.remove('late');
    if (sin) { const cad = J.cad, k = cad.length; refresca.t = setTimeout(() => { if (J && J.cad === cad && cad.length === k && des.isConnected && !$('.velo')) { des.classList.add('late'); aviso(T('Por aquí no sale: descose una puntada'), 3500); } }, 1500); }
  }
  const GOLPES = ['', '', 'ZAS!', 'PUM!', 'CRAC!', 'BRAM!'];
  function sonar(p) { S.fx(p.doble ? 'doble' : 'cose', p.mult); S.vibrar(p.doble ? [15, 30, 25] : 15); if (p.mult > 1) K.golpe(GOLPES[p.mult], C.puesto('golpe'), p.pts); }
  const NO = { hilo: 'No comparten hilo', orden: 'Va en orden: personaje, objeto, lugar', duerme: 'Esa carta duerme: cose tres primero', alterna: 'Nunca dos del mismo tipo seguidas' };
  function rebota(b, txt) { S.fx('no'); S.vibrar(60); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); aviso(T(txt)); }
  // Los controles de la viñeta y los del duelo (aguja.js)
  const muestraP = (pts, m) => { $('#pts').textContent = T('{0} puntos', pts); $('#combo').textContent = m > 1 ? T('combo') + ' ×' + m : ''; };
  const AG = { cad: () => J.cad, min: () => J.v.ini != null ? 1 : 0, puede: (l, c) => H.impide(J.v, l, c), dice: q => aviso(T(NO[q])), pon: (c, mudo) => { J.cad.push(c); J.senal = -1; if (!mudo) { const L = H.leer(J.cad, J.v); if (L.ps.length) sonar(L.ps[L.ps.length - 1]); refresca(true); } }, prueba: l => { const L = H.leer(l, J.v); if (L) muestraP(L.pts, L.est.mult); } };
  const AGD = { una: true, cad: () => [], puede: (l, c) => D && D.yo && H.puntada(D.run, D.cad[D.cad.length - 1], c, D.corte) ? '' : 'hilo', dice: q => aviso(T(NO[q])), pon: c => { const b = document.querySelector('#mano [data-v="' + c + '"]'); if (b) ACC.poneD(b); }, prueba: l => { const p = l.length && H.puntada(D.run, D.cad[D.cad.length - 1], l[0], D.corte); muestraP(D.pts + (p ? p.pts : 0), p ? p.mult : D.run.mult); } };
  // Tocar una carta ya cosida la suelta, con las que siguen
  ACC.hasta = b => { if (!J || !J.v) return; const k = Math.max(+b.dataset.k, AG.min()); if (k < J.cad.length) { J.cad = J.cad.slice(0, k); J.senal = -1; S.fx('suelta'); refresca(); } };
  ACC.pone = b => { const c = +b.dataset.v, q = H.impide(J.v, J.cad, c); if (q) return rebota(b, NO[q]); J.cad.push(c); J.senal = -1; const L = H.leer(J.cad, J.v); if (L.ps.length) sonar(L.ps[L.ps.length - 1]); else S.fx('toca'); refresca(true); };
  ACC.descose = () => { if (J.cad.length > (J.v.ini != null ? 1 : 0)) { J.cad.pop(); J.senal = -1; S.fx('suelta'); refresca(); } };
  // La pista muestra la siguiente carta de la mejor historia que todavía se puede armar
  ACC.pista = () => { let q = H.resolver(J.v, J.cad).mejor; if (!q || q.cad.length <= J.cad.length) { if (H.cumple(J.v, J.cad)) return aviso(T('Ya puedes cerrarla')); return aviso(T('Por aquí no sale: descose una puntada')); } J.pista = true; J.senal = q.cad[J.cad.length]; S.fx('toca'); refresca(); };
  ACC.dejar = () => { cuenta.pausa = true; capa('<h2>' + esc(T('¿Dejar la partida?')) + '</h2><p>' + esc(T('Lo de este nivel se pierde. Lo demás queda guardado.')) + '</p>' + btn('cerrar', esc(T('Seguir jugando')), 'hilo') + btn('fuera', esc(T('Salir')), 'sec'), () => { cuenta.pausa = false; }); };
  ACC.fuera = () => { cuenta.pausa = false; quitarCapa(); const camp = J && J.modo === 'camp' || D && D.n, noc = J && J.modo === 'noche'; J = null; D = null; camp ? mapa() : noc ? noches() : inicio(); };
  function seAcabo() { capa('<div class="fija"></div><h2>' + esc(T('Se acabó el tiempo')) + '</h2><p>' + esc(T('La historia quedó a medias. Eso es justo lo que ella busca.')) + '</p>' + btn('otraV', esc(T('Otra vez')), 'hilo') + (fallos.k >= 3 && !P().camp[J.n] ? btn('saltaN', esc(T('Saltar este nivel')), '') : '') + btn('fuera', esc(T('Salir')), 'sec')); }
  ACC.otraV = () => { quitarCapa(); vineta(); };
  ACC.saltaN = () => { const n = (J || D).n; if (P().camp[n] == null) { P().camp[n] = 0; C.guardar(); } J = D = null; quitarCapa(); if (n < 100) { verT = tomoDe(n + 1); mapa(); abrirNivel(n + 1); } else mapa(); };
  ACC.cierraV = () => {
    const v = J.v, cad = H.cerrar(v, J.cad), L = H.leer(cad, v); if (!H.cumple(v, J.cad)) return; if (J.reloj) { J.reloj.parar(); J.reloj = null; }
    J.pts += L.pts; J.mejor += v.mejor; J.ult = { c: cad, h: L.ps.map(p => p.hilo).join('') }; S.fx('listo');
    if (J.modo === 'dia') return finDia(); if (J.modo === 'noche') return finNoche(); if (J.p < 2) { J.p++; K.golpe('★', C.puesto('golpe'), J.p); return vineta(); } finNivel(H.estrellas(J.pts, J.mejor, J.pista), J.ult);
  };

  // La historieta que arma el juego con la cadena: cada puntada pone la frase
  function frase(c, k, hs) { const l = k ? HI.une[hs[k - 1]] : HI.empieza; return T(l[(c + k) % 3]); }
  const remate = u => { const n = {}; let m = ''; (u.h || '').split('').forEach(h => { n[h] = (n[h] || 0) + 1; if (!m || n[h] > n[m]) m = h; }); const tm = u.n && m && HI.tomos[tomoDe(u.n)]; return tm ? '<figure class="marco remate">' + K.vineta(tm.guarda, tm.lugar, u.n + 3, 340, 170, null, 1) + '<figcaption class="globo"><b>' + esc(nombre(tm.guarda)) + '</b>' + esc(T(HI.remata[m])) + '</figcaption></figure>' : ''; };
  function historieta(u) { let lug = 38; return '<div class="pagina historieta">' + u.c.map((c, k) => { const tp = H.TIPO(c); if (tp === 'lugar') lug = c; return '<figure class="marco">' + K.vineta(tp === 'personaje' ? c : '', tp === 'personaje' ? lug : c, c * 3 + k, 200, 150) + '<figcaption class="caja"><small>' + esc(frase(c, k, u.h)) + '</small><b>' + esc(nombre(c)) + '</b></figcaption></figure>'; }).join('') + remate(u) + '</div>'; }
  const texto = u => 'HILVANA\n\n' + u.c.map((c, k) => frase(c, k, u.h) + ': ' + nombre(c) + '.').join('\n') + '\n\n' + (window.HilvanaConfig.web || '');
  let pend = null, contando = null;
  function finNivel(e, u) {
    const n = (J || D).n, t = tomoDe(n), du = !!D, tm = HI.tomos[t], r = C.nivel(n, e); if (u) u.n = n; if (u && u.c.length > 1) { P().libro.push({ n, c: u.c.slice(-12), h: u.h.slice(-11) }); P().libro = P().libro.slice(-40); C.guardar(); }
    J = D = null; pend = { n, t, r, u, ad: r.primera && C.tocaAnuncio(n) }; fallos.k = 0;
    ver('<div class="pag centro"><small class="cinta">' + esc(T('Nivel {0}', n)) + '</small><h1>' + esc(du ? T('¡Ganaste el duelo!') : T('¡Bien hilada!')) + '</h1>' + EST(e) + (du ? '<div class="marco">' + K.vineta(tm.guarda, tm.lugar, t + 4, 340, 190, null, -1) + '<p class="globo"><b>' + esc(nombre(tm.guarda)) + '</b>' + esc(T(tm.duelo[1])) + '</p></div>' : '') + (e < 3 && !du ? '<p class="nota">' + esc(T('Tres estrellas: une cartas que compartan sus dos hilos y sigue el mismo hilo, sin pistas.')) + '</p>' : '') +
      (r.item ? '<div class="gana">' + muestra(r.item) + '<p><small>' + esc(T(C.TIPOS[r.item.tipo].n)) + '</small><b>' + esc(nombreObj(r.item)) + '</b></p>' + btn('ponte', esc(T('Usar')), 'chico', r.item.clave) + '</div>' : '') + '<p class="suma">+' + r.xp + ' ' + esc(T('experiencia')) + ' · +' + r.ca + ' <span class="carr"><i></i></span>' + (r.sube ? ' · <b>' + esc(T('Rango {0}', P().rango + 1)) + '</b>' : '') + '</p>' +
      btn('sigueN', esc(n < 100 ? T('Siguiente nivel') : T('Seguir')), 'hilo') + (u && u.c.length > 1 ? historieta(u) + '<div class="dos">' + btn('cuenta', esc(T('Cuéntala en voz alta')), 'ocre') + btn('compartirU', esc(T('Compartir')), '') + '</div>' : '') + '<div class="dos">' + btn('jugar', esc(T('Otra vez')), 'sec', n) + btn('mapaS', esc(T('Mapa')), 'sec') + '</div></div>', clase('', t), () => ACC.mapaS());
    S.fx('logro'); S.vibrar([40, 40, 80]); contando = u || null;
  }
  ACC.ponte = b => { const [t, id] = b.dataset.v.split(':'); if (C.equipar(t, id)) { window.HV.vestir(); aviso(T('Puesto')); b.disabled = true; } };
  ACC.compartirU = () => { if (contando) window.HV.compartir(texto(contando)); };
  // Después del resultado: la historia que toque, el anuncio del nivel (solo la primera vez) y lo que siga
  function luego(f) {
    const q = pend; pend = null; if (!q) return f(); const v = P().vistos, k = q.n % 10, tm = HI.tomos[q.t];
    const anuncio = () => q.ad ? pausa(f) : f();
    if (k === 5 && !v[q.t + 'm']) { v[q.t + 'm'] = 1; C.guardar(); return leer(tm.mitad, () => tm.elige ? decision(q.t, anuncio) : anuncio(), q.t); }
    if (k === 0 && !v[q.t + 'c']) { v[q.t + 'c'] = 1; C.guardar(); return leer(tm.cierra, () => q.t === 9 ? elFinal(() => { const s = () => P().final >= 0 ? noches() : inicio(); q.ad ? pausa(s) : s(); }) : anuncio(), q.t); }
    anuncio();
  }
  ACC.sigueN = () => { const n = pend.n; luego(() => { if (n < 100) { verT = tomoDe(n + 1); mapa(); abrirNivel(n + 1); } else inicio(); }); };
  ACC.mapaS = () => luego(mapa);
  // El espacio del anuncio. En las tiendas lo llena su red por el puente; en la página y sin internet sale esta pausa del juego
  function pausa(f) {
    let ya = false; const sigue = () => { if (ya) return; ya = true; C.anuncioVisto(); f(); }, b = C.puente();
    if (b && b.anuncio) { try { b.anuncio(sigue); return; } catch (e) {} }
    const g = window.HilvanaConfig; ACC.sigueA = sigue;
    ver('<div class="pag centro pausa"><small class="cinta">' + esc(T('Pausa')) + '</small>' + K.vineta('P', 38, 9, 340, 200) + '<h2>' + esc(T('HILVANA es gratis')) + '</h2><p>' + esc(T('Se sostiene con lo que la gente quiera dar. Si te gusta, cuéntaselo a alguien.')) + '</p>' + btn('sigueA', esc(T('Seguir')), 'hilo') + (g.donar || C.cobra() ? btn('tienda', esc(T('Donar')), '') : '') + btn('invita', esc(T('Invitar a alguien')), 'sec') + '</div>', clase('', 8), sigue);
  }
  ACC.invita = () => window.HV.compartir(T('Inventa historias con cartas. Es gratis y no pide internet:') + ' ' + window.HilvanaConfig.web);
  // El final lo decide quien juega; se puede volver a elegir
  function elFinal(f) {
    ver('<div class="pag centro">' + K.vineta('P', 49, 4, 340, 220) + '<h2>' + esc(T(HI.pregunta)) + '</h2>' + HI.finales.map((q, k) => btn('decide', esc(T(q[0])), k ? '' : 'hilo', k)).join('') + '</div>', clase('', 9), f);
    ACC.decide = b => { const k = +b.dataset.v; P().final = k; C.guardar(); S.fx('logro'); const q = HI.finales[k], dec = [2, 5, 8].filter(t => P().dec[t] != null).map(t => HI.tomos[t].elige[1][P().dec[t]][2]); leer([['Pf', HI.noches.lugar[k], q[1], 1], ['', 21, q[2]], q[3]].concat(dec, [['', 38, HI.epilogo]]), () => creditos(f), 9, k); };
  }
  ACC.elFinal = () => elFinal(mapa);
  function creditos(f) { ACC.sigueA = f; ver('<div class="pag centro">' + K.LOGO + '<h2>' + esc(T('Fin')) + '</h2><p>' + esc(T('Creado por OneZero. Hecho por Infinite Tree.')) + '</p><p>' + esc(T('Gracias por terminar lo que empezaste.')) + '</p><p>★ ' + C.estrellas() + '/300</p>' + btn('sigueA', esc(T('Seguir')), 'hilo') + '</div>', clase('', 9), f); }

  // ---------- tomo 11: cinco noches ----------
  function noches() {
    const f = P().final, N = HI.noches, h = P().noches; if (f < 0) return mapa(); verT = 9;
    ver('<div class="pag">' + barra(T('Tomo {0}', 11), h + '/5', 'mapa') + '<div class="cab marco">' + K.vineta('Pf', N.lugar[f], f + 1, 360, 170) + '<div class="caja"><b>' + esc(T(N.t)) + '</b></div></div><p>' + esc(T('Cinco noches después del final, con la voz del final que elegiste. Aquí no hay anuncios.')) + '</p>' +
      '<div class="mapa">' + [0, 1, 2, 3, 4].map(k => '<button class="niv' + (k < h ? ' hecho' : k === h ? ' toca' : '') + '" data-a="noche" data-v="' + k + '"' + (k > h ? ' disabled' : '') + ' aria-label="' + esc(T('Noche {0}', k + 1)) + '"><b>' + (k + 1) + '</b></button>').join('') + '</div>' +
      (h < 5 ? btn('noche', esc(T('Noche {0}', h + 1)), 'hilo', h) : btn('cuento', esc(T('Leer el cuento completo')), 'hilo')) + btn('elFinal', esc(T('Volver a decidir el final')), 'sec') + '</div>', clase('', 10), mapa); S.musica(10);
  }
  ACC.noches = noches;
  ACC.noche = b => { const k = +b.dataset.v, f = P().final, N = HI.noches; if (f < 0 || k > P().noches) return; leer((k ? [] : [N.abre[f]]).concat([['Pf', N.lugar[f], N.voz[f][k]]]), () => { J = { modo: 'noche', k, n: 0, p: 0, pts: 0, mejor: 0, pista: false }; vineta(); }, 10, k); };
  ACC.cuento = () => { const N = HI.noches; leer(N.cuento.concat([['Pf', N.lugar[P().final], N.cierra]]), noches, 10); };
  function finNoche() {
    const { k, ult } = J, N = HI.noches, prim = k >= P().noches; J = null; pend = null; contando = ult; if (prim) { P().noches = k + 1; C.sumar(20, 5); }
    ACC.sigueC = () => leer([N.cuento[k]].concat(k === 4 ? [['Pf', N.lugar[P().final], N.cierra]] : []), noches, 10, k + 2);
    ver('<div class="pag centro"><small class="cinta">' + esc(T('Noche {0}', k + 1)) + '</small><h1>' + esc(T('¡Bien hilada!')) + '</h1>' + (prim ? '<p class="suma">+20 ' + esc(T('experiencia')) + ' · +5 <span class="carr"><i></i></span></p>' : '') + btn('sigueC', esc(T('Seguir')), 'hilo') + historieta(ult) + '<div class="dos">' + btn('cuenta', esc(T('Cuéntala en voz alta')), 'ocre') + btn('compartirU', esc(T('Compartir')), '') + '</div></div>', clase('', 10), () => ACC.sigueC());
    S.fx('logro');
  }

  // Cuéntala: el alma del juego, también a solas. 30 segundos en voz alta; nadie graba nada
  ACC.cuenta = () => {
    if (!contando) return; const u = contando, volver = pend;
    capa('<div class="fija"></div><h2>' + esc(T('Cuéntala en voz alta')) + '</h2><p>' + esc(T('Usa las cartas en ese orden. Que tenga lógica. Nadie graba.')) + '</p><div class="guion">' + u.c.map((c, k) => '<span>' + K.cabeza(c) + esc(nombre(c)) + '</span>').join('') + '</div><div class="reloj" id="rl"><span></span></div>' + btn('yaConte', esc(T('Terminé')), 'hilo'));
    const cta = cuenta(30, s => { const r = $('#rl span'); if (r) r.textContent = s; }, () => { S.fx('fin'); ACC.yaConte(); });
    ACC.yaConte = () => { cta.parar(); quitarCapa(); pend = volver; if (cta.queda < 22 && u.n && !P().contadas[u.n]) { P().contadas[u.n] = 1; C.sumar(10, 3); aviso('+3 ' + T('carretes')); } else aviso(T('Buena historia')); };
  };

  // ---------- duelo ----------
  let D = null;
  const ESPERA = window.HILVANA_RAPIDO ? 30 : 1;
  const morder = () => { const l = H.LETRAS.filter(h => h !== D.corte); return l[Math.floor(Math.random() * l.length)]; };
  // Las tres decisiones de la historia pesan aquí: cada una da una mano más o tres segundos más por turno
  const don = k => [2, 5, 8].filter(t => P().dec[t] === k).length;
  function duelo(n) { const t = tomoDe(n), tm = HI.tomos[t]; D = { n, t, tm, pool: H.cartasDe(t), cad: [], mano: [], suya: [], vy: 3, vr: 3, pts: 0, corte: null, cont: 0, seg: 22 - t * .6 + don(1) * 3, otras: (t < 3 ? 2 : 1) + don(0), rival: tm.guarda, mejor: [], sigue: true }; nuevaHebra(); pintaD(); D.sigue ? turnoYo() : turnoRival(); }
  function nuevaHebra() {
    if (D.cad.length > D.mejor.length) D.mejor = D.cad.slice(); D.run = { run: [], mult: 0 };
    if (D.inf) { D.cad = [D.pool[Math.floor(Math.random() * D.pool.length)]]; D.mano = H.manoViva(D.cad, [], D.pool, 5, Math.random, D.corte); return; }
    if (D.t >= 6) D.corte = morder(); const q = H.reparto(D.pool, D.corte, Math.random); D.cad = q.cad; D.mano = q.a; D.suya = q.b;
  }
  function pintaD() {
    window.Aguja.usa(AGD);
    ver('<div class="pag juego">' + barra(D.inf ? T('Hilo infinito') : T('Duelo'), D.inf ? '<b id="ptsD">0</b>' : '', 'dejar') + (D.inf ? '' : '<div class="versus"><div>' + K.retrato(C.puesto('retrato')) + '<span id="vy" class="vidas"></span></div><b>VS</b><div id="cara">' + K.retrato(String(D.rival)) + '<span id="vr" class="vidas"></span></div></div>') +
      '<div class="pedido" id="pd"></div><div class="mecha" role="timer"><i id="mecha"></i><b id="seg"></b></div>' + (D.inf ? '' : '<div id="suya" class="suya"></div>') + '<div id="tira" class="tira"></div><div class="cuentas"><b id="pts"></b><span id="combo"></span>' + (D.inf ? '' : btn('otraM', '', 'sec')) + '</div><div id="mano" class="mano cinco"></div></div>', clase('', D.t), ACC.dejar);
    S.musica(D.t); refD();
  }
  function refD(nueva) {
    const vis = D.cad.slice(-7), e = $('#tira'), fo = enMano(); if (!e) return; if (fo >= 0) D.foco = fo; e.innerHTML = tira(vis, null, null, nueva); e.scrollLeft = e.scrollWidth;
    if (!D.inf) {
      $('#vy').textContent = '♥'.repeat(D.vy) + '♡'.repeat(3 - D.vy); $('#vr').textContent = '♥'.repeat(D.vr) + '♡'.repeat(3 - D.vr);
      $('#suya').innerHTML = '<small>' + esc(T('Cartas de {0}', nombre(D.rival))) + '</small>' + D.suya.map(c => '<span class="su" role="img" aria-label="' + esc(nombre(c) + ': ' + H.DE[c].split('').map(h => T(H.HILOS[h].n)).join(', ')) + '">' + K.cabeza(c) + window.HV.nudos(c) + '</span>').join('');
      const o = $('[data-a=otraM]'); o.innerHTML = esc(T('Cambiar mi mano')) + ' · ' + D.otras; o.disabled = !D.yo || !D.otras; o.classList.toggle('late', !!(D.yo && D.otras && !H.sale(D.cad[D.cad.length - 1], D.mano, D.corte).length));
    }
    $('#pd').innerHTML = '<span>' + (D.corte ? '<span class="tach">' + K.simbolo(D.corte) + '</span>' : '') + '<b>' + esc(D.inf ? D.corte ? T('{0} no cose aquí', T(H.HILOS[D.corte].n)) : T('Cada puntada da tiempo') : D.yo ? T('Te toca') : T('Turno de {0}', nombre(D.rival))) + '</b></span>' + (D.corte && !D.inf ? '<small>' + esc(T('{0} no cose aquí', T(H.HILOS[D.corte].n))) + '</small>' : '');
    $('#mano').innerHTML = D.mano.map(c => '<button class="toma" data-a="poneD" data-v="' + c + '"' + (D.yo ? '' : ' disabled') + '>' + carta(c, { hilos: true, extra: 'med' }) + '</button>').join('');
    $('#pts').textContent = T('{0} puntos', D.pts); $('#combo').textContent = D.run.mult > 1 ? T('combo') + ' ×' + D.run.mult : ''; const q = $('#ptsD'); if (q) q.textContent = D.cont;
    if (D.yo && D.foco >= 0) { foco(D.foco); D.foco = -1; } if (nueva) di(nombre(D.cad[D.cad.length - 1]) + '. ' + T('{0} puntos', D.pts));
  }
  const mecha = (s, q) => { const m = $('#mecha'); if (m) { m.style.transform = 'scaleX(' + q.toFixed(3) + ')'; $('#seg').textContent = s; m.parentNode.classList.toggle('urge', s <= 4); } };
  function turnoYo() {
    D.yo = true; if (D.inf) D.mano = H.manoViva(D.cad, D.mano, D.pool, 5, Math.random, D.corte); refD(); const d = D; D.reloj = cuenta(D.seg, mecha, () => { if (D === d) pierdeVida(true, T('Se acabó el tiempo')); });
    if (!D.inf && !H.sale(D.cad[D.cad.length - 1], D.mano, D.corte).length) { if (D.otras) return aviso(T('No tienes con qué coser: cambia tu mano'), 4000); D.yo = false; D.reloj.parar(); refD(); tras(900, () => pierdeVida(true, T('No tienes con qué coser'))); }
  }
  function pega(c) { const p = H.puntada(D.run, D.cad[D.cad.length - 1], c, D.corte); if (!p) return null; D.cad.push(c); D.run = p; D.cont++; if (D.inf && D.corte && D.cont % 6 === 0) { D.corte = morder(); aviso(T('La Polilla se comió otro hilo: {0}', T(H.HILOS[D.corte].n))); } return p; }
  ACC.poneD = b => {
    if (!D || !D.yo) return; const c = +b.dataset.v, p = pega(c); if (!p) { D.reloj.suma(-2); return rebota(b, D.corte && H.comunes(D.cad[D.cad.length - 1], c).length ? 'Ese hilo está mordido' : 'No comparten hilo'); }
    D.pts += p.pts; sonar(p); if (D.inf && D.cont === 42) SEC.halla('respuesta', true); D.mano.splice(D.mano.indexOf(c), 1);
    if (D.inf) { D.reloj.suma(Math.max(.8, 3.2 - D.cont * .04)); if (D.cont === 20) D.corte = morder(); D.mano = H.manoViva(D.cad, D.mano, D.pool, 5, Math.random, D.corte); return refD(true); }
    D.reloj.parar(); D.yo = false; refD(true); D.mano.length ? turnoRival() : pierdeVida(false, T('¡Te quedaste sin cartas: la hebra es tuya!'));
  };
  // Cambiar la mano: otras cartas, y una de más, que es lo que cuesta. Hay una o dos por duelo, más las que dé la historia
  ACC.otraM = () => { if (!D || !D.yo || !D.otras) return; const u = D.cad[D.cad.length - 1], n = Math.min(6, D.mano.length + 1), va = D.mano.concat(D.suya, D.cad.slice(-1)), l = H.baraja(D.pool.filter(c => va.indexOf(c) < 0), Math.random), s = H.sale(u, l, D.corte)[0]; D.otras--; D.mano = s == null ? l.slice(0, n) : [s].concat(l.filter(c => c !== s)).slice(0, n); S.fx('pasa'); refD(); if (!H.sale(u, D.mano, D.corte).length) { D.reloj.parar(); turnoYo(); } };
  const tras = (ms, f) => { const d = D, id = setTimeout(() => { if (D === d) cuenta.pausa ? tras(300, f) : f(); }, ms / ESPERA); window.HV.alSalir(() => clearTimeout(id)); };
  function turnoRival() {
    D.yo = false; refD(); mecha('', 1); tras(900 + Math.random() * 700, () => {
      const c = H.piensa(D.cad[D.cad.length - 1], D.suya, D.mano, D.corte, D.t, Math.random); if (c < 0) return pierdeVida(false);
      const p = pega(c); D.suya.splice(D.suya.indexOf(c), 1); S.fx(p.doble ? 'doble' : 'cose', p.mult); refD(true); if (!D.suya.length) return pierdeVida(true, T('{0} se quedó sin cartas', nombre(D.rival))); tras(450, turnoYo);
    });
  }
  // Se cierra la hebra. La siguiente la empieza quien perdió esta; quien cuida el lugar comenta la primera vez que gana y que pierde
  function pierdeVida(yo, que) {
    if (D.reloj) D.reloj.parar(); if (D.inf) return finInfinito(); yo ? D.vy-- : D.vr--; D.yo = false; D.sigue = yo; S.fx(yo ? 'pierde' : 'listo'); S.vibrar(yo ? [120, 60, 120] : 40); refD(); K.golpe(yo ? 'RASG!' : 'ZAS!', C.puesto('golpe'), 3);
    const k = yo ? 0 : 1, dice = !D['d' + k]; D['d' + k] = 1; $('#cara').className = yo ? 'gana' : 'pierde';
    aviso((que || (yo ? T('Se te rompió el hilo') : T('{0} se quedó sin hilo', nombre(D.rival)))) + (dice ? ' · «' + T(D.tm.duelo[k]) + '»' : ''), dice ? 3800 : 2600);
    tras(dice ? 2600 : 1500, () => {
      if (D.vr <= 0) { const u = D.cad.length > D.mejor.length ? D.cad : D.mejor, c = u.slice(-6), h = c.slice(1).map((x, i) => H.comunes(c[i], x)[0]).join(''); return finNivel(D.vy, { c, h }); }
      if (D.vy <= 0) { fallos.k++; const n = D.n, tm = D.tm, t = D.t; J = null; return capa('<div class="fija"></div><div class="marco">' + K.vineta(tm.guarda, tm.lugar, t + 6, 320, 180, null, 1) + '</div><h2>' + esc(T('Se te acabó el hilo')) + '</h2><p class="globo">' + esc(T('Mira sus cartas antes de coser: déjale una que no pueda seguir.')) + '</p>' + btn('jugar', esc(T('Otra vez')), 'hilo', n) + (fallos.k >= 3 && !P().camp[n] ? btn('saltaN', esc(T('Saltar este nivel')), '') : '') + btn('fuera', esc(T('Salir')), 'sec')); }
      $('#cara').className = ''; nuevaHebra(); D.sigue ? turnoYo() : turnoRival();
    });
  }

  // ---------- Hilo infinito ----------
  ACC.infinito = () => { D = { inf: true, t: tomoHoy(), pool: C.todo() ? H.DE.map((_, i) => i) : H.cartasDe(tomoHoy()), cad: [], mano: [], pts: 0, corte: null, cont: 0, seg: 30, mejor: [], vy: 1, vr: 1 }; if (D.pool.length < 26) D.pool = H.cartasDe(3); nuevaHebra(); pintaD(); turnoYo(); };
  function finInfinito() {
    const { pts, cont, cad, t } = D, rec = pts > P().record; if (rec) P().record = pts; const xp = Math.min(40, cont), ca = Math.min(12, Math.floor(cont / 5)); C.sumar(xp, ca); const c = cad.slice(-6), u = { c, h: c.slice(1).map((x, i) => H.comunes(c[i], x)[0]).join('') }; D = null; contando = u; pend = null; S.fx(rec ? 'logro' : 'fin');
    ver('<div class="pag centro"><small class="cinta">' + esc(T('Hilo infinito')) + '</small><h1>' + pts + '</h1><p>' + esc(rec ? T('¡Nuevo récord!') : T('Récord: {0}', P().record)) + ' · ' + esc(T('{0} cartas cosidas', cont)) + '</p><p class="suma">+' + xp + ' ' + esc(T('experiencia')) + ' · +' + ca + ' <span class="carr"><i></i></span></p>' + btn('infinito', esc(T('Otra vez')), 'hilo') + (c.length > 1 ? historieta(u) + btn('compartirU', esc(T('Compartir')), '') : '') + btn('inicio', esc(T('Inicio')), 'sec') + '</div>', clase('', t), inicio);
  }

  // ---------- Hilo del día ----------
  const fecha = d => { d = d || new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  ACC.dia = () => { const hoy = fecha(); J = { modo: 'dia', dia: hoy, n: 0, p: 0, pts: 0, mejor: 0, pista: false }; vineta(); };
  function finDia() {
    const { pts, mejor, dia, ult } = J, prim = P().dia !== dia, e = H.estrellas(pts, mejor, J.pista); J = null; pend = null; contando = ult;
    if (prim) { const a = new Date(); a.setDate(a.getDate() - 1); P().racha = P().dia === fecha(a) ? P().racha + 1 : 1; P().dia = dia; P().diaPts = pts; C.sumar(30, 10); } else if (pts > P().diaPts) { P().diaPts = pts; C.guardar(); }
    S.fx('logro'); ACC.compartirD = () => window.HV.compartir('HILVANA · ' + T('Hilo del día') + ' ' + dia + '\n' + '★'.repeat(e) + '☆'.repeat(3 - e) + ' ' + pts + '/' + mejor + ' · ' + T('Racha: {0}', P().racha) + '\n' + '🧵'.repeat(ult.c.length - 1) + '\n' + window.HilvanaConfig.web);
    ver('<div class="pag centro"><small class="cinta">' + esc(T('Hilo del día')) + '</small><h1>' + pts + '</h1>' + EST(e) + '<p>' + esc(T('La mejor historia posible vale {0}.', mejor)) + ' ' + esc(T('Racha: {0}', P().racha)) + '</p>' + (prim ? '<p class="suma">+30 ' + esc(T('experiencia')) + ' · +10 <span class="carr"><i></i></span></p>' : '') + btn('compartirD', esc(T('Compartir')), 'hilo') + btn('dia', esc(T('Mejorar mi historia')), '') + historieta(ult) + btn('cuenta', esc(T('Cuéntala en voz alta')), 'ocre') + btn('inicio', esc(T('Inicio')), 'sec') + '</div>', clase('', 4), inicio);
  }

  // ---------- Mi libro ----------
  ACC.libro = () => { const L = P().libro.slice().reverse(); ver('<div class="pag">' + barra(T('Mi libro'), L.length || '') + (L.length ? L.map((u, k) => '<section class="hojaL"><h3>' + esc(u.n ? T('Nivel {0}', u.n) : T('Hilo del día')) + '</h3>' + historieta(u) + btn('compartirL', esc(T('Compartir')), 'sec', k) + '</section>').slice(0, 12).join('') : '<p class="vacio">' + esc(T('Aquí quedan las historietas que armes en la campaña.')) + '</p>' + btn('campana', esc(T('Campaña')), 'hilo')) + '</div>', clase('', tomoHoy()), inicio); ACC.compartirL = b => window.HV.compartir(texto(L[+b.dataset.v])); };

  window.Solo = { inicio, muestra, nombreObj, historieta, clase, tomoHoy, carretes, nudo, rebota, get J() { return J; }, get D() { return D; }, hoja, empezar, decision };
})();
