/* HILVANA (nombre provisional) · Cartas para Historias. Un juego de OneZero por Infinite Tree.
 * Se juega pasando el celular. Modos: Clásico, En orden, Cadena, Rápido y Clasificatoria.
 * Sin internet y sin datos personales: la configuración se guarda solo en este dispositivo. */
(function () {
  'use strict';
  const VERSION = '1.2.0';
  const H = window.HISTORIAS, ICO = window.HILVANA_ICONOS || {};
  const $ = s => document.querySelector(s), app = () => $('#app');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const limpiar = (s, n) => String(s || '').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, n || 16);
  const MODOS = {
    clasico: { n: 'Clásico', d: 'Recibes un personaje, un objeto y un lugar. Cuenta una historia completa con los tres.', t: 60, tiempos: [30, 45, 60, 75, 90] },
    orden: { n: 'En orden', d: 'Como el clásico, pero las cartas se usan en el orden en que salieron. Más difícil, más puntos.', t: 75, tiempos: [45, 60, 75, 90] },
    cadena: { n: 'Cadena', d: 'Una sola historia entre todos: sacas una carta y continúas lo que se viene contando.', t: 20, cadena: true, tiempos: [15, 20, 30, 45] },
    rapido: { n: 'Rápido', d: 'La cadena a toda velocidad. Si no alcanzas a decir algo con tu carta, pierdes un punto.', t: 10, cadena: true, tiempos: [5, 10] },
    clasificatoria: { n: 'Clasificatoria', d: 'La cadena con 3 vidas. Si no logras seguir la historia, pierdes una; sin vidas quedas fuera. El último en pie gana.', t: 20, cadena: true, vidas: 3, tiempos: [10, 15, 20, 30] }
  };
  // F2 · cartas especiales: salen en 1 de cada 4 turnos (nunca dos seguidas) y cada una se apaga en la configuración.
  // Cumplirla suma +1 (salvo el Comodín, que es una ayuda: cambia una de tus cartas una vez).
  const ESP = {
    giro: { n: 'Giro inesperado', d: (k) => k ? 'Tu parte cambia el rumbo: lo que iba bien sale mal, o al revés. Con lógica.' : 'A mitad de tu historia todo cambia: lo que iba bien sale mal, o al revés. Con lógica.' },
    flash: { n: 'Flashback', d: (k) => k ? 'Tu parte pasó antes: cuenta qué ocurrió primero y que explique lo que ya se contó.' : 'Empieza por el final y después cuenta cómo se llegó ahí.' },
    mentira: { n: 'Narrador mentiroso', d: () => 'Esconde una mentira en lo que cuentas. Si el grupo no adivina cuál fue, cumpliste.' },
    comodin: { n: 'Comodín', d: (k) => 'Puedes cambiar ' + (k ? 'tu carta' : 'una de tus cartas') + ' una vez antes de contar.' },
    reto: { n: 'Reto', d: () => '' }
  };
  const CONTEXTOS = { azar: 'Propósito al azar', grupo: 'El grupo lo escribe', ambos: 'Los dos' };
  const CLAVE = 'hilvana.v1';
  let CFG = { modo: 'clasico', tiempo: 60, meta: 10, contexto: 'azar', esp: Object.keys(ESP), guia: true, jugadores: ['Jugador 1', 'Jugador 2', 'Jugador 3'] };
  try { // configuración guardada (validada)
    const g = JSON.parse(localStorage.getItem(CLAVE) || 'null');
    if (g && MODOS[g.modo]) {
      CFG.modo = g.modo; CFG.tiempo = MODOS[g.modo].tiempos.indexOf(+g.tiempo) >= 0 ? +g.tiempo : MODOS[g.modo].t;
      CFG.meta = [5, 10, 15].indexOf(+g.meta) >= 0 ? +g.meta : 10; CFG.contexto = CONTEXTOS[g.contexto] ? g.contexto : 'azar';
      if (typeof g.guia === 'boolean') CFG.guia = g.guia;
      if (Array.isArray(g.esp)) CFG.esp = Object.keys(ESP).filter(k => g.esp.indexOf(k) >= 0);
      if (Array.isArray(g.jugadores) && g.jugadores.length >= 2) CFG.jugadores = g.jugadores.slice(0, 10).map(n => limpiar(n) || 'Jugador');
    }
  } catch (e) {}
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(CFG)); } catch (e) {} };
  let S = null, reloj = 0, ctx = null, salirPend = false, enInicio = true;
  const barajar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function sacar(tipo) {
    if (!S.mazo.length) S.mazo = barajar(H.cartas.slice());
    if (!tipo) return S.mazo.pop();
    let i = S.mazo.findIndex(c => c[0] === tipo);
    if (i < 0) { S.mazo = barajar(H.cartas.slice()); i = S.mazo.findIndex(c => c[0] === tipo); }
    return S.mazo.splice(i, 1)[0];
  }
  const proposito = () => { if (!S.props.length) S.props = barajar(H.propositos.slice()); return S.props.pop(); };
  function pitido(f, d) { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.09, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + d); o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + d); } catch (e) {} }
  const vibrar = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
  function aviso(t) { const a = $('#aviso'); if (!a) return; a.textContent = t; a.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), 2400); }
  const svg = c => '<svg viewBox="0 0 64 64" aria-hidden="true">' + (ICO[c[2]] || '<text x="32" y="44" font-size="34" text-anchor="middle">' + c[1] + '</text>') + '</svg>';
  const TIPO = { personaje: 'Personaje', objeto: 'Objeto', lugar: 'Lugar' };
  const carta = (c, n) => '<div class="carta ' + c[0] + '" role="img" aria-label="' + TIPO[c[0]] + ': ' + esc(c[2]) + '">' + (n ? '<span class="num">' + n + '</span>' : '') + '<span class="tipo">' + TIPO[c[0]].toUpperCase() + '</span><span class="ilu">' + svg(c) + '</span><b>' + esc(c[2]) + '</b></div>';
  const cartaEsp = () => '<div class="carta especial" role="img" aria-label="Carta especial: ' + ESP[S.esp].n + '"><span class="tipo">ESPECIAL</span><span class="ilu"><svg viewBox="0 0 64 64" aria-hidden="true">' + (ICO[ESP[S.esp].n] || '') + '</svg></span><b>' + ESP[S.esp].n + '</b></div>';
  const textoEsp = () => S.esp === 'reto' ? 'Reto: ' + S.reto + '.' : ESP[S.esp].d(S.M.cadena);
  const avisoEsp = () => S.esp ? '<p class="esp-txt"><b>' + ESP[S.esp].n + ':</b> ' + esc(textoEsp()) + '</p>' : '';
  function elegirEsp() {
    S.esp = ''; S.reto = ''; S.comodin = false;
    if (S.espPrev) { S.espPrev = false; return; } // nunca dos turnos seguidos
    const pos = CFG.esp.filter(k => !(k === 'flash' && S.M.cadena && !S.hilo.length));
    if (!pos.length || Math.random() >= 0.25) return;
    S.esp = pos[Math.floor(Math.random() * pos.length)]; S.espPrev = true;
    if (S.esp === 'reto') { if (!S.retos.length) S.retos = barajar(H.retos.slice()); S.reto = S.retos.pop(); }
  }
  const nodo = c => '<span class="n">' + svg(c) + esc(c[2]) + '</span>';
  const LOGO = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="10" width="34" height="46" rx="5" fill="#fffcf4" stroke="#1f2a4a" stroke-width="3" transform="rotate(-8 23 33)"/><rect x="22" y="8" width="34" height="46" rx="5" fill="#fffcf4" stroke="#1f2a4a" stroke-width="3" transform="rotate(7 39 31)"/><path d="M14 46c8-14 14 6 22-8s12-4 18-18" fill="none" stroke="#b8322a" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/><path d="M50 12l8-6" stroke="#1f2a4a" stroke-width="3" stroke-linecap="round"/><circle cx="51" cy="11" r="1.6" fill="#1f2a4a"/></svg>';
  // Partida guiada: el primer turno se explica en cada pantalla; después de votarlo se apaga sola.
  const guia = t => S && S.guia ? '<p class="guia"><b>Guía</b> ' + t + '</p>' : '';
  const activos = () => S.jug.filter(j => !j.fuera);
  const papel = () => '<div class="papel">' + esc(S.prop) + (S.ctx ? '<span class="ctx">Contexto del grupo: ' + esc(S.ctx) + '</span>' : '') + '</div>';
  // ---------- pantallas ----------
  function inicio() {
    clearInterval(reloj); salirPend = false; enInicio = true;
    const M = MODOS[CFG.modo];
    app().innerHTML = '<div class="pag"><div class="marca">' + LOGO + '<h1>HILVANA<small>Cartas para historias</small></h1></div>' +
      '<p class="lema">Inventa rápido. Que tenga lógica.</p><hr class="puntada">' +
      '<span class="campo">Modo</span><div class="chips">' + Object.keys(MODOS).map(k => '<button class="chip' + (CFG.modo === k ? ' on' : '') + '" data-a="modo" data-v="' + k + '" aria-pressed="' + (CFG.modo === k) + '">' + MODOS[k].n + '</button>').join('') + '</div>' +
      '<p class="nota">' + M.d + '</p>' +
      '<span class="campo">De qué trata la historia</span><div class="chips">' + Object.keys(CONTEXTOS).map(k => '<button class="chip' + (CFG.contexto === k ? ' on' : '') + '" data-a="contexto" data-v="' + k + '" aria-pressed="' + (CFG.contexto === k) + '">' + CONTEXTOS[k] + '</button>').join('') + '</div>' +
      '<span class="campo">Tiempo por turno</span><div class="chips">' + M.tiempos.map(t => '<button class="chip' + (CFG.tiempo === t ? ' on' : '') + '" data-a="tiempo" data-v="' + t + '" aria-pressed="' + (CFG.tiempo === t) + '">' + t + ' s</button>').join('') + '</div>' +
      (M.vidas ? '' : '<span class="campo">Gana quien llegue a</span><div class="chips">' + [5, 10, 15].map(m => '<button class="chip' + (CFG.meta === m ? ' on' : '') + '" data-a="meta" data-v="' + m + '" aria-pressed="' + (CFG.meta === m) + '">' + m + ' puntos</button>').join('') + '</div>') +
      '<span class="campo">Cartas especiales</span><div class="chips">' + Object.keys(ESP).map(k => { const on = CFG.esp.indexOf(k) >= 0; return '<button class="chip' + (on ? ' on' : '') + '" data-a="esp" data-v="' + k + '" aria-pressed="' + on + '">' + ESP[k].n + '</button>'; }).join('') + '</div>' +
      '<p class="nota">' + (CFG.esp.length ? 'Salen de vez en cuando y le ponen un desafío al turno. Cumplirlo suma +1.' : 'Apagadas: se juega solo con las cartas de siempre.') + '</p>' +
      '<span class="campo">Guía del primer turno</span><div class="chips">' + [[true, 'Sí, explícalo'], [false, 'No, ya sabemos']].map(([v, n]) => '<button class="chip' + (CFG.guia === v ? ' on' : '') + '" data-a="guia" data-v="' + v + '" aria-pressed="' + (CFG.guia === v) + '">' + n + '</button>').join('') + '</div>' +
      '<span class="campo">Jugadores (' + CFG.jugadores.length + ' de 2 a 10)</span>' +
      CFG.jugadores.map((n, i) => '<div class="fila"><input type="text" data-i="' + i + '" value="' + esc(n) + '" maxlength="16" aria-label="Nombre del jugador ' + (i + 1) + '" autocomplete="off"><button class="mini" data-a="quitar" data-i="' + i + '" aria-label="Quitar"' + (CFG.jugadores.length <= 2 ? ' disabled' : '') + '>✕</button></div>').join('') +
      '<button class="btn sec" data-a="mas"' + (CFG.jugadores.length >= 10 ? ' disabled' : '') + '>+ Agregar jugador</button>' +
      '<button class="btn hilo" data-a="empezar">Empezar</button><button class="btn sec" data-a="como">Cómo se juega</button>' +
      '<p class="creditos">Un juego de <b>OneZero</b> por <b>Infinite Tree</b> · v' + VERSION + '</p></div>';
  }
  function como() {
    enInicio = false;
    app().innerHTML = '<div class="pag"><h2>Cómo se juega</h2><ol class="pasos">' +
      '<li><b>El propósito.</b> Un papelito dice de qué trata la historia: un misterio, un comercial, una leyenda… El grupo también puede poner su propio contexto.</li>' +
      '<li><b>Tus cartas.</b> Te salen personajes, objetos y lugares. Mira las tuyas sin que los demás vean.</li>' +
      '<li><b>¡A contar!</b> Corre el reloj. Tu historia debe usar tus cartas y tener lógica con el propósito y con lo que ya se contó.</li>' +
      '<li><b>El grupo decide.</b> ¿Fue verosímil y usó las cartas? Sí suma, a medias suma poco, no resta. Si alguien se equivocó al votar, se deshace.</li></ol>' +
      '<p class="nota"><b>Cartas especiales:</b> a veces sale una con un desafío (un giro, un flashback, una mentira escondida o un reto). Si la cumples, el grupo te da +1. El comodín te deja cambiar una carta.</p>' +
      '<p class="nota"><b>Regla de oro:</b> si no tiene lógica con el propósito o con lo que ya se contó, no vale. Nada de ideas al azar solo por completar.</p>' +
      '<div class="cartas peq">' + [H.cartas[0], H.cartas[17], H.cartas[34]].map(c => carta(c)).join('') + '</div>' +
      '<button class="btn hilo" data-a="inicio">Entendido</button></div>';
  }
  function empezar() {
    enInicio = false;
    guardar();
    const M = MODOS[CFG.modo];
    S = { modo: CFG.modo, M, t: CFG.tiempo, meta: CFG.meta, mazo: barajar(H.cartas.slice()), props: barajar(H.propositos.slice()), retos: barajar(H.retos.slice()), guia: CFG.guia, esp: '', reto: '', espPrev: false, comodin: false, turno: 0, hilo: [], historias: [], prev: null, ctx: '', prop: '',
      jug: CFG.jugadores.map(n => ({ nombre: limpiar(n) || 'Jugador', pts: 0, vidas: M.vidas || 0, fuera: false })) };
    S.prop = proposito();
    if (CFG.contexto === 'azar') return cubierta();
    pedirContexto();
  }
  function pedirContexto() {
    app().innerHTML = '<div class="pag centro"><h2>El contexto del grupo</h2><p class="lema">Pónganse de acuerdo: ¿dónde, cuándo o con qué tono pasa la historia?</p>' +
      '<input type="text" id="ctx" maxlength="90" placeholder="Ej.: en un pueblo de Antioquia, en Navidad" aria-label="Contexto del grupo" autocomplete="off">' +
      (CFG.contexto === 'ambos' ? '<p class="campo">Y el propósito al azar</p>' + '<div class="papel">' + esc(S.prop) + '</div>' : '') +
      '<button class="btn hilo" data-a="ctxListo">Listo</button><button class="btn sec" data-a="inicio">Volver</button></div>';
    const i = $('#ctx'); if (i) i.focus();
  }
  function ctxListo() {
    const v = limpiar(($('#ctx') || {}).value, 90);
    if (!v) { aviso('Escriban un contexto corto'); return; }
    S.ctx = v;
    if (CFG.contexto === 'grupo') S.prop = 'Una historia libre que respete el contexto del grupo';
    cubierta();
  }
  // Pasa el celular al siguiente
  function cubierta() {
    clearInterval(reloj); salirPend = false;
    const j = S.jug[S.turno];
    app().innerHTML = '<div class="pag centro"><div class="barra"><span class="campo cero">' + MODOS[S.modo].n + (S.M.vidas ? '' : ' · meta ' + S.meta) + '</span><button class="chip" data-a="salir" id="bSalir">Salir</button></div>' + marcador() +
      '<p class="campo">De qué trata la historia</p>' + papel() +
      (S.M.cadena && S.hilo.length ? '<p class="campo">La historia va así</p><div class="hilo">' + S.hilo.map(x => nodo(x.c)).join('<span class="s">┄</span>') + '</div>' : '') +
      '<p class="campo">Pasa el celular a</p><h2>' + esc(j.nombre) + '</h2>' +
      guia('El papelito dice de qué trata la historia. Pasa el celular a ' + esc(j.nombre) + ': solo esa persona mira sus cartas.') +
      '<button class="btn ocre" data-a="ver">' + (S.M.cadena ? 'Sacar mi carta' : 'Ver mis cartas') + '</button>' +
      (S.M.cadena && S.hilo.length ? '' : (CFG.contexto === 'grupo' ? '' : '<button class="btn sec" data-a="nuevoProp">Cambiar propósito</button>')) +
      (S.prev ? '<button class="btn sec" data-a="deshacer">Deshacer el último voto</button>' : '') + '</div>';
  }
  function ver() {
    S.mias = S.M.cadena ? [sacar()] : barajar([sacar('personaje'), sacar('objeto'), sacar('lugar')]);
    elegirEsp();
    pitido(520, 0.08);
    if (S.esp) setTimeout(() => pitido(784, 0.12), 120);
    pintarVer();
  }
  function cambiar(i) {
    if (S.esp !== 'comodin' || S.comodin || !S.mias[i]) return;
    S.mias[i] = sacar(S.M.cadena ? '' : S.mias[i][0]); S.comodin = true;
    aviso('Carta cambiada'); pintarVer();
  }
  function pintarVer() {
    const j = S.jug[S.turno];
    app().innerHTML = '<div class="pag centro"><p class="campo">Cartas de ' + esc(j.nombre) + '</p><div class="cartas">' +
      S.mias.map((c, i) => carta(c, S.modo === 'orden' ? i + 1 : 0)).join('') + (S.esp ? cartaEsp() : '') + '</div>' + avisoEsp() +
      (S.esp === 'comodin' && !S.comodin ? '<div class="chips centro">' + S.mias.map((c, i) => '<button class="chip" data-a="cambiar" data-i="' + i + '">Cambiar ' + esc(c[2]) + '</button>').join('') + '</div>' : '') +
      '<p class="nota">' + (S.M.cadena ? (S.hilo.length ? 'Continúa la historia con tu carta. Que tenga lógica con lo que ya se contó y con el propósito.' : 'Empieza la historia con tu carta y el propósito.') : S.modo === 'orden' ? 'Usa las 3 cartas en este orden: 1, 2 y 3.' : 'Usa las 3 cartas en una historia verosímil.') + '</p>' +
      papel() + guia('Piensa un momento cómo unir ' + (S.M.cadena ? 'tu carta' : 'tus cartas') + ' con el papelito. Cuando toques «¡A contar!», corre el reloj y cuentas en voz alta.' + (S.esp ? ' La carta oscura es especial: si cumples su desafío, ganas +1.' : '')) +
      '<button class="btn hilo" data-a="contar">¡A contar! · ' + S.t + ' s</button></div>';
  }
  function contar() {
    let quedan = S.t;
    const pinta = () => { const r = $('#reloj'); if (!r) return; r.querySelector('span').textContent = quedan; r.style.setProperty('--p', (quedan / S.t * 100) + '%'); r.classList.toggle('urge', quedan <= 3); };
    app().innerHTML = '<div class="pag centro"><div class="cartas peq">' + S.mias.map((c, i) => carta(c, S.modo === 'orden' ? i + 1 : 0)).join('') + '</div>' + avisoEsp() +
      '<div id="reloj" class="reloj" role="timer" aria-live="off"><span>' + quedan + '</span></div><p class="sr" aria-live="assertive" id="sr"></p>' +
      papel() + guia('Cuenta tu historia en voz alta. Si acabas antes, toca «Terminé». A los 3 segundos suena un aviso.') + '<button class="btn musgo" data-a="termine">Terminé</button></div>';
    pinta(); pitido(660, 0.12);
    reloj = setInterval(() => {
      quedan--; pinta();
      if (quedan === 3) { const s = $('#sr'); if (s) s.textContent = 'Quedan 3 segundos'; }
      if (quedan <= 3 && quedan > 0) { pitido(880, 0.08); vibrar(40); }
      if (quedan <= 0) { clearInterval(reloj); pitido(300, 0.45); vibrar([200, 80, 200]); votar(true); }
    }, 1000);
  }
  // El grupo juzga: ¿tuvo lógica y usó sus cartas?
  function votar(agotado) {
    clearInterval(reloj);
    const j = S.jug[S.turno];
    app().innerHTML = '<div class="pag centro"><h2>' + (agotado ? '¡Tiempo!' : esc(j.nombre) + ' terminó') + '</h2>' +
      '<p class="lema">El grupo decide: ¿la historia fue verosímil y usó ' + (S.M.cadena ? 'su carta' : 'sus cartas') + '?</p>' +
      '<div class="cartas peq">' + S.mias.map(c => carta(c)).join('') + '</div>' +
      guia('Ahora vota todo el grupo. Gana la mayoría; en un empate decide quien sigue. Si se equivocan, se puede deshacer.') +
      (S.esp && S.esp !== 'comodin' ? '<button class="btn musgo" data-a="voto" data-v="esp">Sí, y cumplió «' + ESP[S.esp].n + '» · +' + (puntosSi() + 1) + '</button>' : '') +
      '<button class="btn musgo" data-a="voto" data-v="si">Sí, ¡bien hilada! · +' + puntosSi() + '</button>' +
      (S.M.cadena ? '' : '<button class="btn ocre" data-a="voto" data-v="medio">A medias · +1</button>') +
      '<button class="btn hilo" data-a="voto" data-v="no">' + (agotado ? 'No alcanzó a decir nada' : 'No, sin lógica') + ' · ' + (S.M.vidas ? '−1 vida' : '−1') + '</button></div>';
  }
  const puntosSi = () => S.M.cadena ? 1 : (S.modo === 'orden' ? 3 : 2);
  function voto(v) {
    const j = S.jug[S.turno];
    S.prev = JSON.stringify({ jug: S.jug, turno: S.turno, hilo: S.hilo, historias: S.historias, prop: S.prop, mias: S.mias, esp: S.esp, reto: S.reto, espPrev: S.espPrev, comodin: S.comodin });
    if (v === 'esp' && !(S.esp && S.esp !== 'comodin')) v = 'si';
    if (v === 'si') j.pts += puntosSi();
    else if (v === 'esp') j.pts += puntosSi() + 1;
    else if (v === 'medio') j.pts += 1;
    else { j.pts -= 1; if (S.M.vidas) { j.vidas--; if (j.vidas <= 0) { j.fuera = true; aviso(j.nombre + ' queda fuera'); } } }
    if (S.guia) { S.guia = false; CFG.guia = false; guardar(); aviso('¡Listo! Ya saben jugar. La guía se apaga.'); }
    const e = v === 'esp' ? ESP[S.esp].n : '';
    if (S.M.cadena) { if (v === 'si' || v === 'esp') S.hilo.push({ c: S.mias[0], j: j.nombre, e }); }
    else S.historias.push({ j: j.nombre, prop: S.prop, cartas: S.mias.map(c => c[2]), v, e });
    const vivos = activos();
    if (S.M.vidas ? vivos.length <= 1 : S.jug.some(x => x.pts >= S.meta)) return final();
    do { S.turno = (S.turno + 1) % S.jug.length; } while (S.jug[S.turno].fuera);
    if (!S.M.cadena && CFG.contexto !== 'grupo') S.prop = proposito();
    cubierta();
  }
  function deshacer() {
    if (!S || !S.prev) return;
    const p = JSON.parse(S.prev);
    Object.assign(S, p); S.prev = null;
    aviso('Voto deshecho: vuelve a votar');
    votar(false);
  }
  function textoHistoria() {
    const cab = 'HILVANA · ' + MODOS[S.modo].n + '\n' + S.prop + (S.ctx ? '\nContexto: ' + S.ctx : '') + '\n\n';
    if (S.M.cadena) return cab + S.hilo.map(x => '· ' + x.c[2] + ' (' + x.j + (x.e ? ', ' + x.e : '') + ')').join('\n');
    return cab + S.historias.filter(h => h.v !== 'no').map(h => '· ' + h.j + ': ' + h.cartas.join(', ') + ' — ' + h.prop + (h.e ? ' (' + h.e + ')' : '')).join('\n');
  }
  function final() {
    clearInterval(reloj);
    const orden = S.jug.slice().sort((a, b) => (a.fuera - b.fuera) || (b.pts - a.pts));
    pitido(523, 0.15); setTimeout(() => pitido(659, 0.15), 140); setTimeout(() => pitido(784, 0.3), 280); vibrar([60, 40, 60]);
    const buenas = S.historias.filter(h => h.v !== 'no');
    app().innerHTML = '<div class="pag centro"><p class="campo">' + (S.M.vidas ? 'El último en pie' : 'Primero en llegar a ' + S.meta) + '</p><h1>' + esc(orden[0].nombre) + '</h1>' +
      '<p class="lema">¡La mejor hilada de la noche!</p>' + marcador(true) +
      (S.hilo.length ? '<p class="campo">La historia completa</p><div class="hilo">' + S.hilo.map(x => nodo(x.c)).join('<span class="s">┄</span>') + '</div>' : '') +
      (buenas.length ? '<p class="campo">Las historias que valieron</p><ul class="historias">' + buenas.slice(-8).map(h => '<li><b>' + esc(h.j) + '</b>: ' + h.cartas.map(esc).join(', ') + '</li>').join('') + '</ul>' : '') +
      '<button class="btn ocre" data-a="compartir">Compartir la historia</button>' +
      '<button class="btn hilo" data-a="empezar">Otra partida</button><button class="btn sec" data-a="inicio">Inicio</button></div>';
  }
  async function compartir() {
    const t = textoHistoria();
    if (window.AndroidApp && AndroidApp.compartir) { AndroidApp.compartir(t); return; }
    try { if (navigator.share) { await navigator.share({ title: 'HILVANA', text: t }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(t); aviso('Historia copiada'); } catch (e) { aviso('No se pudo copiar'); }
  }
  function marcador(fin) {
    return '<table class="marc">' + S.jug.map((j, i) => '<tr class="' + (!fin && i === S.turno ? 'yo' : '') + (j.fuera ? ' fuera' : '') + '"><td>' + esc(j.nombre) + '</td><td class="vidas">' + (S.M.vidas ? '●'.repeat(Math.max(0, j.vidas)) + (j.fuera ? ' fuera' : '') : '') + '</td><td class="pts">' + j.pts + '</td></tr>').join('') + '</table>';
  }
  // ---------- eventos ----------
  const ACC = {
    modo: b => { CFG.modo = b.dataset.v; CFG.tiempo = MODOS[CFG.modo].t; guardar(); inicio(); },
    esp: b => { const k = b.dataset.v, i = CFG.esp.indexOf(k); if (!ESP[k]) return; if (i >= 0) CFG.esp.splice(i, 1); else CFG.esp.push(k); guardar(); inicio(); },
    cambiar: b => cambiar(+b.dataset.i),
    guia: b => { CFG.guia = b.dataset.v === 'true'; guardar(); inicio(); },
    contexto: b => { CFG.contexto = b.dataset.v; guardar(); inicio(); },
    tiempo: b => { CFG.tiempo = +b.dataset.v; guardar(); inicio(); },
    meta: b => { CFG.meta = +b.dataset.v; guardar(); inicio(); },
    mas: () => { if (CFG.jugadores.length < 10) CFG.jugadores.push('Jugador ' + (CFG.jugadores.length + 1)); guardar(); inicio(); },
    quitar: b => { if (CFG.jugadores.length > 2) CFG.jugadores.splice(+b.dataset.i, 1); guardar(); inicio(); },
    empezar, como, inicio, ver, contar, ctxListo, deshacer, compartir,
    termine: () => votar(false), voto: b => voto(b.dataset.v),
    nuevoProp: () => { S.prop = proposito(); cubierta(); },
    salir: b => { if (!salirPend) { salirPend = true; b.textContent = '¿Seguro? Toca otra vez'; return; } S = null; inicio(); }
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled && ACC[b.dataset.a]) ACC[b.dataset.a](b); });
  document.addEventListener('input', e => { const t = e.target; if (t.tagName === 'INPUT' && t.dataset.i != null) { CFG.jugadores[+t.dataset.i] = limpiar(t.value); guardar(); } });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'ctx') ctxListo(); });
  // Botón atrás de Android: en partida pide confirmar la salida; fuera de partida vuelve al inicio
  window.HilvanaAtras = () => {
    if (!S) { if (!enInicio) { inicio(); return true; } return false; }
    const b = $('#bSalir'); if (b) { ACC.salir(b); return true; }
    return true;
  };
  window.Historias = { ACC, MODOS, ESP, get S() { return S; }, VERSION };
  inicio();
})();
