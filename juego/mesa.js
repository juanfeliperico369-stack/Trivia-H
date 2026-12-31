/* HILVANA · Con tu gente (3.0): el juego de siempre, pasando el celular. Clásico, En orden, Cadena, Rápido, Clasificatoria, Juntos y la Polilla infiltrada.
 * El grupo decide si la historia fue verosímil. Sin internet y sin datos personales: los nombres se quedan en este dispositivo. */
(function () {
  'use strict';
  const { T, C, S: SON, K, ACC, $, esc, limpiar, aviso, ver, barra, btn, compartir, cuenta, capa, quitarCapa } = window.HV, H = window.HISTORIAS, E = window.HILVANA_ESP, U = window.Solo, SEC = window.Secretos;
  const MODOS = {
    clasico: { n: 'Clásico', d: 'Recibes un personaje, un objeto y un lugar. Cuenta una historia completa con los tres.', t: 60, tiempos: [30, 45, 60, 75, 90] },
    orden: { n: 'En orden', d: 'Como el clásico, pero las cartas se usan en el orden en que salieron. Más difícil, más puntos.', t: 75, tiempos: [45, 60, 75, 90] },
    cadena: { n: 'Cadena', d: 'Una sola historia entre todos: sacas una carta y continúas lo que se viene contando.', t: 20, cadena: true, tiempos: [15, 20, 30, 45] },
    rapido: { n: 'Rápido', d: 'La cadena a toda velocidad. Si no alcanzas a decir algo con tu carta, te quedas sin el punto.', t: 10, cadena: true, tiempos: [5, 10] },
    clasificatoria: { n: 'Clasificatoria', d: 'La cadena con 3 vidas. Si no logras seguir la historia, pierdes una. Gana quien quede en pie.', t: 20, cadena: true, vidas: 3, tiempos: [10, 15, 20, 30] },
    juntos: { n: 'Juntos', d: 'Nadie compite: una sola historia y tres vidas para todo el grupo. Ganan si llegan a la meta entre todos.', t: 30, cadena: true, equipo: 3, tiempos: [20, 30, 45, 60] },
    infiltrada: { n: 'Polilla infiltrada', d: 'Todos saben de qué trata la historia, menos una persona: la Polilla. Cada quien suma una parte y al final señalan quién fingía. De 3 personas en adelante.', t: 20, cadena: true, infil: true, tiempos: [15, 20, 30, 45] }
  };
  const CONTEXTOS = { azar: 'Propósito al azar', grupo: 'El grupo lo escribe', ambos: 'Los dos' };
  const CLAVE = 'hilvana.v1', IX = new Map(H.cartas.map((c, i) => [c[2], i])), POL = ['personaje', '', 'La Polilla']; IX.set(POL[2], 'P');
  let CFG = { modo: 'clasico', tiempo: 60, meta: 10, contexto: 'azar', jugadores: [1, 2, 3].map(n => T('Jugador {0}', n)), esp: E.validar(), guia: true, barrio: true, suave: true };
  const g = window.HV.leer(CLAVE); // configuración guardada (validada)
  if (g && Object.prototype.hasOwnProperty.call(MODOS, g.modo)) {
    CFG.modo = g.modo; CFG.tiempo = MODOS[g.modo].tiempos.indexOf(+g.tiempo) >= 0 ? +g.tiempo : MODOS[g.modo].t;
    CFG.meta = [5, 10, 15].indexOf(+g.meta) >= 0 ? +g.meta : 10; CFG.contexto = Object.prototype.hasOwnProperty.call(CONTEXTOS, g.contexto) ? g.contexto : 'azar';
    if (g.esp) CFG.esp = E.validar(g.esp); CFG.guia = g.guia !== false; CFG.barrio = g.barrio !== false; CFG.suave = g.suave !== false;
    if (Array.isArray(g.jugadores) && g.jugadores.length >= 2) CFG.jugadores = g.jugadores.slice(0, 10).map(n => limpiar(n) || T('Jugador'));
  }
  const guardar = () => window.HV.escribir(CLAVE, CFG);
  let S = null, cta = null;
  const barajar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Las 50 de siempre, las 12 del barrio si están puestas y la carta secreta si ya apareció
  const mazo = () => barajar(H.cartas.slice(0, CFG.barrio ? 62 : 50).concat(SEC.tiene('polilla') ? [POL] : [])), papeles = () => barajar(H.propositos.slice(0, CFG.barrio ? 112 : 100));
  function sacar(tipo) {
    if (!S.mazo.length) S.mazo = mazo();
    if (!tipo) return S.mazo.pop();
    let i = S.mazo.findIndex(c => c[0] === tipo); if (i < 0) { S.mazo = mazo(); i = S.mazo.findIndex(c => c[0] === tipo); }
    return S.mazo.splice(i, 1)[0];
  }
  const proposito = () => { if (!S.props.length) S.props = papeles(); return S.props.pop(); };
  const carta = (c, n, x) => window.HV.carta(IX.get(c[2]), { n, extra: x });
  const nodo = c => '<span class="n">' + K.cabeza(IX.get(c[2])) + esc(T(c[2])) + '</span>', hilo = () => '<div class="hilo">' + S.hilo.map(x => nodo(x.c)).join('<span class="s">┄</span>') + '</div>';
  const campo = t => '<p class="campo">' + esc(T(t)) + '</p>', activos = () => S.jug.filter(j => !j.fuera);
  const papel = () => S.inf && !S.inf.fin ? '<div class="papel">' + esc(T('El propósito es secreto. Que la Polilla no lo descubra.')) + '</div>' : '<div class="papel">' + esc(T(S.prop)) + (S.ctx ? '<span class="ctx">' + esc(T('Contexto del grupo: {0}', S.ctx)) + '</span>' : '') + '</div>';
  const poner = (h, cl) => { if (cta) { cta.parar(); cta = null; } ver('<div class="pag ' + (cl || '') + '">' + h + '</div>', U.clase('mesa', S ? S.turno % 10 : U.tomoHoy()), S ? salir : U.inicio); };
  // La carta especial o el reto del turno (especiales.js)
  const espDe = () => S.esp ? E.CARTAS[S.esp] : null, bonus = () => (espDe() || S.reto) ? 1 : 0;
  function especial(fin) { // fin: ya se está contando o votando, y la ayuda del comodín sobra
    const c = espDe(); if (fin && c && c.comodin) return ''; const l = (ico, t, d, cl) => '<div class="esp ' + cl + '"><svg viewBox="0 0 64 64" aria-hidden="true">' + ico + '</svg><div><b>' + esc(t) + ' · +1</b>' + esc(d) + '</div></div>';
    return c ? l(c.ico, T(c.n), T(S.M.cadena ? c.dc : c.d), '') : S.reto ? l(E.ICO_RETO, T('Reto'), T(S.reto), 'reto') : '';
  }
  // Partida guiada: la primera ronda explica cada paso y se apaga sola
  const GUIA = {
    cubierta: 'Cada turno empieza así: el celular pasa a quien le toca y los demás no miran sus cartas.', ver: 'Estas son tus cartas. Piensa cómo unirlas con el propósito; el reloj arranca cuando toques «¡A contar!».',
    contar: 'Cuenta en voz alta. Si terminas antes, toca «Terminé». Al final del tiempo suena y vibra.', votar: 'Ahora vota el grupo, no tú. Si alguien se equivoca, en el siguiente turno se puede deshacer el voto.'
  };
  const guia = k => S && S.guia ? '<div class="guia" role="note"><b>' + esc(T('Paso a paso')) + '</b>' + esc(T(GUIA[k])) + '<button class="mini" data-a="mSinGuia">' + esc(T('Entendido')) + '</button></div>' : '';
  const chips = (acc, l, on) => '<div class="chips">' + l.map(x => '<button class="chip' + (on(x[0]) ? ' on' : '') + '" data-a="' + acc + '" data-v="' + x[0] + '" aria-pressed="' + !!on(x[0]) + '">' + esc(x[1]) + '</button>').join('') + '</div>';

  function inicio() {
    S = null; const M = MODOS[CFG.modo], y = $('.config') ? scrollY : 0;
    poner(barra(T('Con tu gente'), '') + campo('Modo') + chips('mModo', Object.keys(MODOS).map(k => [k, T(MODOS[k].n)]), k => CFG.modo === k) + '<p class="nota">' + esc(T(M.d)) + '</p>' +
      (M.infil ? '' : campo('De qué trata la historia') + chips('mContexto', Object.keys(CONTEXTOS).map(k => [k, T(CONTEXTOS[k])]), k => CFG.contexto === k)) + campo('Tiempo por turno') + chips('mTiempo', M.tiempos.map(t => [t, t + ' s']), t => CFG.tiempo === t) +
      (M.vidas || M.infil ? '' : campo('Gana quien llegue a') + chips('mMeta', [5, 10, 15].map(m => [m, T('{0} puntos', m)]), m => CFG.meta === m)) + (M.vidas || M.equipo || M.infil ? '' : chips('mSuave', [['si', T('Nadie pierde puntos')]], () => CFG.suave)) + (CFG.modo === 'rapido' || M.infil ? '' : campo('Cartas especiales') + chips('mEsp', Object.keys(E.OPCIONES).map(k => [k, T(E.OPCIONES[k])]), k => CFG.esp.indexOf(k) >= 0)) +
      campo('Mazo extra') + chips('mBarrio', [['si', T('Del barrio')]], () => CFG.barrio) + '<p class="nota">' + esc(T('12 cartas y 12 propósitos con sabor a barrio de montaña.')) + '</p>' +
      campo('Jugadores') + CFG.jugadores.map((n, i) => '<div class="fila"><input type="text" data-i="' + i + '" value="' + esc(n) + '" maxlength="16" aria-label="' + esc(T('Jugador {0}', i + 1)) + '" autocomplete="off"><button class="mini" data-a="mQuitar" data-i="' + i + '" aria-label="' + esc(T('Quitar')) + '"' + (CFG.jugadores.length <= 2 ? ' disabled' : '') + '>✕</button></div>').join('') +
      '<button class="btn sec" data-a="mMas"' + (CFG.jugadores.length >= 10 ? ' disabled' : '') + '>+ ' + esc(T('Agregar jugador')) + '</button>' + btn('mEmpezar', esc(T('Empezar')), 'hilo') + btn('mComo', esc(T('Cómo se juega')), 'sec'), 'config'); window.scrollTo(0, y);
  }
  function como() {
    const P = [['El propósito.', 'Un papelito dice de qué trata la historia: un misterio, un comercial, una leyenda… El grupo también puede poner su propio contexto.'], ['Tus cartas.', 'Te salen personajes, objetos y lugares. Mira las tuyas sin que los demás vean.'], ['¡A contar!', 'Corre el reloj. Tu historia debe usar tus cartas y tener lógica con el propósito y con lo que ya se contó.'],
      ['Especiales.', 'A veces sale una carta especial (giro, flashback, mentira o comodín) o un reto. Si lo cumples, +1 extra.'], ['El grupo decide.', '¿Fue verosímil y usó las cartas? «Sí» suma, «A medias» suma poco y «No» no suma. Si quieren más picante, el «No» puede quitar un punto.']];
    ver('<div class="pag">' + barra(T('Cómo se juega'), '', 'mesa') + '<ol class="pasos">' + P.map(x => '<li><b>' + esc(T(x[0])) + '</b> ' + esc(T(x[1])) + '</li>').join('') + '</ol><p class="nota"><b>' + esc(T('Regla de oro:')) + '</b> ' + esc(T('si no tiene lógica, no vale. Nada de ideas al azar solo por completar.')) + '</p>' +
      '<div class="cartas peq">' + [0, 17, 34].map(i => window.HV.carta(i)).join('') + '</div>' + btn('mGuiar', esc(T('Jugar una partida guiada')), 'hilo') + '</div>', U.clase('mesa', U.tomoHoy()), inicio);
  }
  function empezar() {
    guardar(); const M = MODOS[CFG.modo]; if (M.infil && CFG.jugadores.length < 3) return aviso(T('Para este modo hacen falta 3 personas o más')); const pol = [POL[2], T(POL[2])].map(x => x.toLowerCase()); if (CFG.jugadores.some(n => pol.indexOf(limpiar(n).toLowerCase()) >= 0 || /^polilla$/i.test(limpiar(n)))) SEC.halla('invitada', true);
    S = { guia: CFG.guia, modo: CFG.modo, M, eq: M.equipo ? { pts: 0, vidas: M.equipo } : null, resta: !CFG.suave && !M.equipo, t: CFG.tiempo, meta: CFG.meta, mazo: mazo(), props: papeles(), turno: 0, hilo: [], historias: [], prev: null, ctx: '', prop: '', jug: CFG.jugadores.map((n, i) => ({ nombre: limpiar(n) || T('Jugador {0}', i + 1), pts: 0, vidas: M.vidas || 0, fuera: false })) };
    S.prop = proposito(); if (M.infil) return infiltra(); if (CFG.contexto === 'azar') return cubierta();
    poner('<h2>' + esc(T('El contexto del grupo')) + '</h2><p class="lema">' + esc(T('Pónganse de acuerdo: ¿dónde, cuándo o con qué tono pasa la historia?')) + '</p><input type="text" id="ctx" maxlength="90" placeholder="' + esc(T('Ej.: en un pueblo, en Navidad')) + '" aria-label="' + esc(T('El contexto del grupo')) + '" autocomplete="off">' +
      (CFG.contexto === 'ambos' ? campo('Y el propósito al azar') + papel() : '') + btn('mCtx', esc(T('Listo')), 'hilo') + btn('mesa', esc(T('Volver')), 'sec'), 'centro'); $('#ctx').focus();
  }
  function ctxListo() { const v = limpiar(($('#ctx') || {}).value, 90); if (!v) { aviso(T('Escriban un contexto corto')); return; } S.ctx = v; if (CFG.contexto === 'grupo') S.prop = 'Una historia libre que respete el contexto del grupo'; cubierta(); }
  const marcador = fin => S.eq ? '<table class="marc"><tr class="yo"><td>' + esc(T('Todo el grupo')) + '</td><td class="vidas">' + '♥'.repeat(Math.max(0, S.eq.vidas)) + '</td><td class="pts">' + S.eq.pts + '/' + S.meta + '</td></tr></table>' : '<table class="marc">' + S.jug.map((j, i) => '<tr class="' + (!fin && i === S.turno ? 'yo' : '') + (j.fuera ? ' fuera' : '') + '"><td>' + esc(j.nombre) + '</td><td class="vidas">' + (S.M.vidas ? '♥'.repeat(Math.max(0, j.vidas)) : '') + '</td><td class="pts">' + j.pts + '</td></tr>').join('') + '</table>';
  // Pasa el celular a quien sigue
  function cubierta() {
    const j = S.jug[S.turno], h = S.M.cadena && S.hilo.length;
    poner(barra(T(MODOS[S.modo].n), S.M.vidas ? '' : S.inf ? T('Vuelta {0} de {1}', Math.floor(S.inf.k / S.jug.length) + 1, S.inf.vueltas) : T('meta {0}', S.meta), 'mSalir') + (S.inf ? '' : marcador()) + campo('De qué trata la historia') + papel() + (h ? campo('La historia va así') + hilo() : '') + '<div class="pasa"><div class="carta-r">' + K.reverso(C.puesto('reverso')) + '</div><div>' + campo('Pasa el celular a') + '<h2>' + esc(j.nombre) + '</h2></div></div>' + guia('cubierta') +
      btn('mVer', esc(S.M.cadena ? T('Sacar mi carta') : T('Ver mis cartas')), 'ocre') + (h || S.inf || CFG.contexto === 'grupo' ? '' : btn('mProp', esc(T('Cambiar propósito')), 'sec')) + (S.prev ? btn('mDeshacer', esc(T('Deshacer el último voto')), 'sec') : ''), 'centro');
  }
  function verCartas() {
    S.mias = S.M.cadena ? [sacar()] : barajar([sacar('personaje'), sacar('objeto'), sacar('lugar')]); const t = S.inf ? { esp: null, reto: null } : E.tirar(CFG.esp, S.modo); S.esp = t.esp; S.reto = t.reto; S.cambio = false; SON.fx('pasa'); pintarVer();
  }
  function pintarVer() {
    const j = S.jug[S.turno], c = espDe(), cambia = c && c.comodin && !S.cambio, num = i => S.modo === 'orden' ? i + 1 : 0;
    poner('<p class="campo">' + esc(T('Cartas de {0}', j.nombre)) + '</p><div class="cartas">' + S.mias.map((x, i) => cambia ? '<button class="toca-c" data-a="mCambiar" data-i="' + i + '" aria-label="' + esc(T('Cambiar {0}', T(x[2]))) + '">' + carta(x, num(i)) + '</button>' : carta(x, num(i))).join('') + '</div>' + especial() +
      '<p class="nota">' + esc(S.M.cadena ? S.hilo.length ? T('Continúa la historia con tu carta. Que tenga lógica con lo que ya se contó.') : T('Empieza la historia con tu carta y el propósito.') : S.modo === 'orden' ? T('Usa las 3 cartas en este orden: 1, 2 y 3.') : T('Usa las 3 cartas en una historia verosímil.')) + '</p>' + papel() + guia('ver') + btn('mContar', esc(T('¡A contar!')) + ' · ' + S.t + ' s', 'hilo') + btn('mPaso', esc(T('Paso esta vez')), 'sec'), 'centro');
  }
  function contar() {
    poner('<div class="cartas peq">' + S.mias.map((c, i) => carta(c, S.modo === 'orden' ? i + 1 : 0)).join('') + '</div><div id="reloj" class="reloj" role="timer" aria-live="off"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle id="aro" cx="50" cy="50" r="44" pathLength="100"/></svg><span></span></div><p class="sr" aria-live="assertive" id="sr"></p>' + especial(true) + papel() + guia('contar') + btn('mTermine', esc(T('Terminé')), 'musgo'), 'centro');
    SON.fx('listo'); cta = cuenta(S.t, (s, q) => { const r = $('#reloj'); if (!r) return; r.querySelector('span').textContent = s; $('#aro').style.strokeDashoffset = (100 - q * 100).toFixed(1); r.classList.toggle('urge', s <= 3); if (s === 3) $('#sr').textContent = T('Quedan 3 segundos'); }, () => { SON.fx('fin'); SON.vibrar([200, 80, 200]); votar(true); });
  }
  const puntosSi = () => S.M.cadena ? 1 : S.modo === 'orden' ? 3 : 2;
  function votar(agotado) {
    if (S.inf) return sigueInf(true);
    const j = S.jug[S.turno], b = (t, v, x, cl) => '<button class="btn ' + cl + '" data-a="mVoto" data-v="' + v + '"' + (x ? ' data-x="1"' : '') + '>' + t + '</button>';
    poner('<h2>' + esc(agotado ? T('¡Tiempo!') : T('{0} terminó', j.nombre)) + '</h2><p class="lema">' + esc(T('El grupo decide: ¿fue verosímil y usó sus cartas?')) + '</p><div class="cartas peq">' + S.mias.map(c => carta(c)).join('') + '</div>' + especial(true) + guia('votar') +
      (espDe() && espDe().mentira ? b(esc(T('Sí, y nadie halló la mentira')) + ' · +' + (puntosSi() + 1), 'si', 1, 'musgo') + b(esc(T('Sí, pero la descubrieron')) + ' · +' + puntosSi(), 'si', 0, 'musgo') : b(esc(T('Sí, ¡bien hilada!')) + ' · +' + (puntosSi() + bonus()), 'si', bonus(), 'musgo')) +
      (S.M.cadena && !S.eq ? '' : S.eq ? '' : b(esc(T('A medias')) + ' · +1', 'medio', 0, 'ocre')) + b(esc(agotado ? T('No alcanzó a decir nada') : T('No, sin lógica')) + (S.M.vidas || S.eq ? ' · −1 ♥' : S.resta ? ' · −1' : ''), 'no', 0, 'hilo'), 'centro');
  }
  function voto(v, x) {
    const j = S.jug[S.turno]; S.prev = JSON.stringify({ eq: S.eq, jug: S.jug, turno: S.turno, hilo: S.hilo, historias: S.historias, prop: S.prop, mias: S.mias, esp: S.esp, reto: S.reto, cambio: S.cambio });
    if (v === 'si') { j.pts += puntosSi() + (x ? 1 : 0); K.golpe(x ? 'PUM!' : 'ZAS!', C.puesto('golpe'), j.pts); SON.fx(x ? 'doble' : 'cose', 3); } else if (v === 'medio') { j.pts += 1; SON.fx('cose', 1); } else { if (S.resta || S.M.vidas) j.pts -= 1; if (S.eq) S.eq.vidas--; SON.fx('no'); if (S.M.vidas) { j.vidas--; if (j.vidas <= 0) { j.fuera = true; aviso(T('{0} queda fuera', j.nombre)); } } }
    if (S.M.cadena) { if (v === 'si') S.hilo[S.esp === 'flashback' ? 'unshift' : 'push']({ c: S.mias[0], j: j.nombre }); } else S.historias.push({ j: j.nombre, prop: S.prop, cartas: S.mias.map(c => c[2]), v });
    if (S.eq && v === 'si') S.eq.pts += 1 + (x ? 1 : 0); if (S.eq ? S.eq.vidas <= 0 || S.eq.pts >= S.meta : S.M.vidas ? activos().length <= 1 : S.jug.some(q => q.pts >= S.meta)) return final();
    sigue();
  }
  // Le toca a quien sigue. «Paso» llega aquí sin votar: no cuesta nada y no hay que dar explicaciones
  function sigue() {
    if (S.inf) return sigueInf(false); const antes = S.turno; do { S.turno = (S.turno + 1) % S.jug.length; } while (S.jug[S.turno].fuera);
    if (S.guia && S.turno <= antes) finGuia(); if (!S.M.cadena && CFG.contexto !== 'grupo') S.prop = proposito(); cubierta();
  }
  function finGuia() { S.guia = false; if (CFG.guia) { CFG.guia = false; guardar(); aviso(T('Ya conocen el juego: la guía se apaga')); } }
  function deshacer() { if (!S || !S.prev) return; Object.assign(S, JSON.parse(S.prev)); S.prev = null; aviso(T('Voto deshecho: vuelve a votar')); votar(false); }
  function textoHistoria() {
    const cab = 'HILVANA · ' + T(MODOS[S.modo].n) + '\n' + T(S.prop) + (S.ctx ? '\n' + T('Contexto del grupo: {0}', S.ctx) : '') + '\n\n';
    return cab + (S.M.cadena ? S.hilo.map(x => '· ' + T(x.c[2]) + ' (' + x.j + ')') : S.historias.filter(h => h.v !== 'no').map(h => '· ' + h.j + ': ' + h.cartas.map(c => T(c)).join(', ') + ' — ' + T(h.prop))).join('\n');
  }
  function final() {
    const orden = S.jug.slice().sort((a, b) => (a.fuera - b.fuera) || (b.pts - a.pts)), buenas = S.historias.filter(h => h.v !== 'no'); SON.fx('logro'); SON.vibrar([60, 40, 60]); C.sumar(25, 5);
    const gan = S.eq && S.eq.pts >= S.meta, tm = window.HILVANA_HISTORIA.tomos[S.turno % 10];
    poner((S.eq ? '<h1>' + esc(gan ? T('¡La contaron entre todos!') : T('Se rompió el hilo')) + '</h1><p class="lema">' + esc(gan ? T('Retazo tiene una historia nueva.') : T('Faltó poco. La próxima sale.')) + '</p>' : campo(S.M.vidas ? 'El último en pie' : 'Llegó a la meta') + '<h1>' + esc(orden[0].nombre) + '</h1><p class="lema">' + esc(T('¡La mejor hilada de la noche!')) + '</p>') + '<div class="marco">' + K.vineta(tm.guarda, tm.lugar, S.hilo.length, 340, 170, null, S.eq && !gan ? -1 : 1) + '</div>' + marcador(true) + '<p class="suma">+25 ' + esc(T('experiencia')) + ' · +5 <span class="carr"><i></i></span></p>' + (S.hilo.length ? campo('La historia completa') + hilo() : '') +
      (buenas.length ? campo('Las historias que valieron') + '<ul class="historias">' + buenas.slice(-8).map(h => '<li><b>' + esc(h.j) + '</b>: ' + h.cartas.map(c => esc(T(c))).join(', ') + '</li>').join('') + '</ul>' : '') + btn('mCompartir', esc(T('Compartir la historia')), 'ocre') + btn('mEmpezar', esc(T('Otra partida')), 'hilo') + btn('mesa', esc(T('Volver')), 'sec'), 'centro final');
  }
  // ---------- la Polilla infiltrada: todos ven el propósito menos una persona, que tiene que disimular ----------
  const MARCAS = {}; // puntos de la noche, por nombre
  function infiltra() { const n = S.jug.length; S.guia = false; S.ctx = ''; S.inf = { quien: Math.floor(Math.random() * n), k: 0, ve: 0, vueltas: n > 6 ? 1 : 2, fin: false }; S.jug.forEach(j => { j.pts = MARCAS[j.nombre] || 0; }); S.turno = Math.floor(Math.random() * n); secreto(); }
  function secreto() {
    const j = S.jug[S.inf.ve]; poner(barra(T(S.M.n), (S.inf.ve + 1) + '/' + S.jug.length, 'mSalir') + '<div class="pasa"><div class="carta-r">' + K.reverso(C.puesto('reverso')) + '</div><div>' + campo('Pasa el celular a') + '<h2>' + esc(j.nombre) + '</h2></div></div><p class="nota">' + esc(T('Mira tu secreto sin que nadie más lo vea.')) + '</p>' + btn('mSecreto', esc(T('Ver mi secreto')), 'ocre'), 'centro');
  }
  ACC.mSecreto = () => { const p = S.inf.ve === S.inf.quien; SON.fx('pasa'); poner((p ? '<div class="marco">' + K.vineta('P', 49, 4, 340, 200) + '</div><h2>' + esc(T('Eres la Polilla')) + '</h2><p>' + esc(T('No sabes de qué trata la historia. Escucha, disimula y descúbrelo.')) + '</p>' : campo('La historia trata de') + '<div class="papel">' + esc(T(S.prop)) + '</div><p>' + esc(T('Cuenta tu parte sin decirlo con todas las letras: la Polilla está escuchando.')) + '</p>') + btn('mYaVi', esc(T('Ya lo vi')), 'hilo'), 'centro'); };
  ACC.mYaVi = () => { S.inf.ve++; S.inf.ve < S.jug.length ? secreto() : cubierta(); };
  function sigueInf(conto) { if (conto) { S.hilo.push({ c: S.mias[0], j: S.jug[S.turno].nombre }); SON.fx('cose', 2); } S.inf.k++; S.turno = (S.turno + 1) % S.jug.length; S.inf.k >= S.jug.length * S.inf.vueltas ? acusa() : cubierta(); }
  function acusa() { poner(barra(T(S.M.n), '', 'mSalir') + '<h2>' + esc(T('¿Quién es la Polilla?')) + '</h2><p>' + esc(T('Hablen un minuto. A la cuenta de tres, todos señalan a la vez. Toquen a quien tenga más dedos encima.')) + '</p>' + hilo() + S.jug.map((j, i) => btn('mAcusa', esc(j.nombre), 'ocre', i)).join('') + btn('mAcusa', esc(T('Hubo empate')), 'sec', -1), 'centro'); }
  ACC.mAcusa = b => {
    const n = +b.dataset.v, I = S.inf, p = S.jug[I.quien].nombre; if (n !== I.quien) { SON.fx('no'); return finInf(true, T('Se les escapó: la Polilla era {0}.', p)); }
    const op = barajar([S.prop].concat(barajar(papeles().filter(x => x !== S.prop)).slice(0, 3))); SON.fx('listo');
    poner('<h1>' + esc(T('¡La atraparon!')) + '</h1><p>' + esc(T('{0}, te queda una salida: ¿de qué trataba la historia?', p)) + '</p>' + op.map(x => btn('mAdivina', esc(T(x)), '', x)).join(''), 'centro');
  };
  ACC.mAdivina = b => { const si = b.dataset.v === S.prop; finInf(si, si ? T('La atraparon, pero descubrió el propósito. Gana la Polilla.') : T('La atraparon y no supo de qué trataba. Gana el grupo.')); };
  function finInf(pol, txt) {
    if (S.inf.fin) return; S.inf.fin = true; S.jug.forEach((j, i) => { if (i === S.inf.quien ? pol : !pol) j.pts += i === S.inf.quien ? 2 : 1; MARCAS[j.nombre] = j.pts; }); S.turno = S.inf.quien; C.sumar(25, 5); SON.fx('logro'); SON.vibrar([60, 40, 60]);
    poner('<h1>' + esc(pol ? T('Gana la Polilla') : T('Gana el grupo')) + '</h1><p class="lema">' + esc(txt) + '</p><div class="marco">' + K.vineta('P', 49, 3, 340, 180, null, pol ? 1 : -1) + '</div>' + campo('La historia trataba de') + papel() + marcador() + '<p class="suma">+25 ' + esc(T('experiencia')) + ' · +5 <span class="carr"><i></i></span></p>' + campo('La historia completa') + hilo() + btn('mCompartir', esc(T('Compartir la historia')), 'ocre') + btn('mEmpezar', esc(T('Otra ronda')), 'hilo') + btn('mesa', esc(T('Volver')), 'sec'), 'centro final');
  }
  function salir() { if ($('.final')) return inicio(); cuenta.pausa = true; capa('<h2>' + esc(T('¿Dejar la partida?')) + '</h2>' + btn('cerrar', esc(T('Seguir jugando')), 'hilo') + btn('mFuera', esc(T('Salir')), 'sec'), () => { cuenta.pausa = false; }); }
  const cfg = f => b => { f(b); guardar(); SON.fx('toca'); inicio(); };
  Object.assign(ACC, {
    mesa: inicio, mComo: como, mEmpezar: empezar, mVer: verCartas, mContar: contar, mCtx: ctxListo, mDeshacer: deshacer, mSalir: salir, mCompartir: () => compartir(textoHistoria()), mFuera: () => { cuenta.pausa = false; quitarCapa(); inicio(); },
    mModo: cfg(b => { CFG.modo = b.dataset.v; CFG.tiempo = MODOS[CFG.modo].t; }), mContexto: cfg(b => { CFG.contexto = b.dataset.v; }), mTiempo: cfg(b => { CFG.tiempo = +b.dataset.v; }), mBarrio: cfg(() => { CFG.barrio = !CFG.barrio; }), mMeta: cfg(b => { CFG.meta = +b.dataset.v; }),
    mMas: cfg(() => { if (CFG.jugadores.length < 10) CFG.jugadores.push(T('Jugador {0}', CFG.jugadores.length + 1)); }), mQuitar: cfg(b => { if (CFG.jugadores.length > 2) CFG.jugadores.splice(+b.dataset.i, 1); }),
    mEsp: cfg(b => { const k = b.dataset.v, i = CFG.esp.indexOf(k); if (i >= 0) CFG.esp.splice(i, 1); else CFG.esp.push(k); }), mGuiar: () => { CFG.guia = true; empezar(); }, mSinGuia: b => { finGuia(); const x = b.closest('.guia'); if (x) x.remove(); },
    mTermine: () => votar(false), mPaso: () => { SON.fx('pasa'); S.prev = null; aviso(T('Sin problema. Sigue la historia')); sigue(); }, mSuave: cfg(() => { CFG.suave = !CFG.suave; }), mVoto: b => voto(b.dataset.v, b.dataset.x === '1'), mCambiar: b => { const i = +b.dataset.i; if (S.cambio || !S.mias[i]) return; S.mias[i] = sacar(S.M.cadena ? null : S.mias[i][0]); S.cambio = true; SON.fx('pasa'); aviso(T('Carta cambiada')); pintarVer(); }, mProp: () => { S.prop = proposito(); cubierta(); }
  });
  document.addEventListener('input', e => { const t = e.target; if (t.tagName === 'INPUT' && t.dataset.i != null) { CFG.jugadores[+t.dataset.i] = limpiar(t.value); guardar(); } });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'ctx') ctxListo(); });
  window.Historias = { MODOS, get S() { return S; }, CFG };
  // Arranque
  window.HV.vestir(); U.inicio();
})();
