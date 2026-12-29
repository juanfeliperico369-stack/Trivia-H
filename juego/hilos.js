/* HILVANA · Los hilos (3.0): el motor de la campaña. Sin interfaz: solo datos y cuentas.
 * Cada carta lleva dos hilos de ocho. Dos cartas se cosen si comparten al menos uno. Coser con los dos hilos iguales es costura
 * doble, y seguir varias puntadas por el mismo hilo hace combo.
 * 10 tomos × 10 niveles × 3 viñetas. Todo sale de una semilla fija: el nivel 37 es el mismo para todos y siempre tiene solución. */
(function (raiz) {
  'use strict';
  const HILOS = {
    M: { n: 'Misterio', c: '#6a4fb0' }, R: { n: 'Risa', c: '#d98a00' }, S: { n: 'Susto', c: '#4b5563' }, V: { n: 'Viaje', c: '#1878a8' },
    G: { n: 'Magia', c: '#b02a7a' }, C: { n: 'Corazón', c: '#c62f2b' }, I: { n: 'Ingenio', c: '#23806a' }, F: { n: 'Fiesta', c: '#c4561a' }
  };
  const LETRAS = Object.keys(HILOS);
  // Los dos hilos de cada carta, en el orden de contenido.js
  const DE = ('RF MC IC GR VS MR RI SC CV MV SR MR SG VI CR MF IF ' + 'MS SF MV GI MI GF RV IG MC SG FC SI GR VG IR SV GC ' + 'CV VM VS SC CR SF SI IV VG FR SI GM VF FI MI CF').split(' ');
  // Cartas que entran en cada tomo (por su posición en contenido.js): se empieza con 14 y al final están las 50
  const ENTRAN = [[0, 1, 9, 5, 15, 11, 17, 25, 23, 27, 38, 35, 34, 43], [6, 29, 46, 18], [7, 28, 44, 32], [13, 19, 36, 4], [3, 30, 45, 22], [8, 26, 37, 14], [2, 31, 41, 24], [16, 33, 47, 10], [12, 21, 48, 40], [20, 39, 42, 49]];
  const TIPO = i => i < 17 ? 'personaje' : i < 34 ? 'objeto' : 'lugar';
  const cartasDe = t => ENTRAN.slice(0, t + 1).reduce((a, b) => a.concat(b), []);
  const comunes = (a, b) => DE[a].split('').filter(h => DE[b].indexOf(h) >= 0);
  function azar(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const baraja = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // «v» puede ser la viñeta entera (con sus reglas de la casa) o solo el hilo mordido
  const regla = v => v && typeof v === 'object' ? v : { corte: v };
  // Una puntada: qué hilo une a las dos cartas, cuánto vale y cómo queda el combo
  function puntada(est, a, b, v) {
    const { corte, favor } = regla(v), com = comunes(a, b).filter(h => h !== corte); if (!com.length) return null;
    const sigue = com.filter(h => est.run.indexOf(h) >= 0), mult = sigue.length ? Math.min(5, est.mult + 1) : 1;
    return { hilos: com, hilo: (sigue.length ? sigue : com)[0], doble: com.length > 1, mult, pts: (com.length > 1 ? 30 : 10) * mult * (favor && com.indexOf(favor) >= 0 ? 2 : 1), run: sigue.length ? sigue : com };
  }
  // Lee una cadena completa: puntos, puntadas y si trae personaje, objeto y lugar (historia completa: +20)
  function leer(cad, corte) {
    let est = { run: [], mult: 0 }, pts = 0; const ps = [];
    for (let i = 1; i < cad.length; i++) { const p = puntada(est, cad[i - 1], cad[i], corte); if (!p) return null; ps.push(p); pts += p.pts; est = p; }
    const completa = new Set(cad.map(TIPO)).size === 3; return { pts: pts + (completa ? 20 : 0), ps, completa, est };
  }
  const SIG = { personaje: 'objeto', objeto: 'lugar', lugar: 'personaje' };
  // ¿Se puede poner esta carta al final? '' si sí; si no, por qué no
  function impide(v, cad, c) {
    if (!cad.length) return v.duerme === c ? 'duerme' : '';
    const u = cad[cad.length - 1];
    if (v.duerme === c && cad.length < 3) return 'duerme';
    if (!puntada({ run: [], mult: 0 }, u, c, v.corte)) return 'hilo';
    if (v.tipo === 'orden' && TIPO(c) !== SIG[TIPO(u)]) return 'orden';
    if (v.alterna && TIPO(c) === TIPO(u)) return 'alterna';
    return '';
  }
  // ¿La cadena ya cumple lo que pide la viñeta?
  function cumple(v, cad) {
    const L = leer(cad, v); if (!L || v.piso && L.pts < v.piso || v.completa && !L.completa || v.acaba && TIPO(cad[cad.length - 1]) !== v.acaba) return false;
    if (v.tipo === 'hilo') return L.ps.filter(p => p.hilos.indexOf(v.hilo) >= 0).length >= v.meta;
    if (v.tipo === 'puente') return cad.length - 1 >= v.meta && !!puntada({ run: [], mult: 0 }, cad[cad.length - 1], v.fin, v.corte);
    if (v.tipo === 'puntos') return L.pts >= v.meta;
    return cad.length >= v.meta;
  }
  const cerrar = (v, cad) => v.tipo === 'puente' ? cad.concat(v.fin) : cad;
  // Recorre todas las cadenas posibles de la mano (son pocas): la mejor que cumple y la más larga
  function resolver(v, desde) {
    let mejor = null, largo = 0, topes = 0;
    const ini = desde && desde.length ? desde.slice() : v.ini != null ? [v.ini] : [];
    const mano = v.mano.filter(c => ini.indexOf(c) < 0);
    (function anda(cad, resto) {
      if (++topes > 60000) return;
      largo = Math.max(largo, cad.length);
      if (cad.length && cumple(v, cad)) { const p = leer(cerrar(v, cad), v).pts; if (!mejor || p > mejor.pts) mejor = { pts: p, cad: cad.slice() }; }
      for (let i = 0; i < resto.length; i++) if (!impide(v, cad, resto[i])) anda(cad.concat(resto[i]), resto.slice(0, i).concat(resto.slice(i + 1)));
    })(ini, mano);
    return { mejor, largo };
  }

  // Qué se juega en cada nivel del tomo. El 10 es el duelo con quien cuida el lugar
  // y ningún tomo repite el orden del anterior
  const TI = { l: 'largo', h: 'hilo', u: 'puente', o: 'orden', p: 'puntos', r: 'reloj', c: 'corte', d: 'duelo' };
  const RITMO = ['lhuoprcupd', 'hlpurohcpd', 'luchprolud', 'orlupchrpd', 'chupolrhud', 'phoculprhd', 'rclhupocpd', 'prhopluhrd', 'uchlorpucd', 'cphrulocpd'].map(s => s.split('').map(q => TI[q]));
  // La regla de la casa: cada tomo, desde el segundo, tiene la suya. favor: ese hilo vale el doble · duerme: una carta que despierta tras tres
  // cosidas · sale: la primera carta ya viene puesta · alterna: nunca dos del mismo tipo seguidas · acaba: cierra un personaje · completa: los tres tipos
  const CASA = [[], ['favor'], ['duerme'], ['sale'], ['alterna'], ['acaba'], ['favor', 'duerme'], ['favor', 'sale'], ['completa'], ['completa', 'alterna']];
  const HILO_TOMO = ['M', 'R', 'S', 'V', 'G', 'C', 'I', 'F', 'M', 'C'];
  const NIVELES = []; for (let t = 0; t < 10; t++) for (let k = 0; k < 10; k++) NIVELES.push({ n: t * 10 + k + 1, t, k, tipo: RITMO[t][k] });
  const CACHE = {};
  // Semilla y mejor puntaje de cada viñeta, ya resueltos (node tools/semillas.js): abrir un nivel es inmediato
  const TABLA = '0.80 0.120 0.130 0.240 0.150 0.90 0.130 3.150 3.200 0.40 0.110 0.100 0.150 0.150 0.210 0.70 0.40 0.230 0.50 0.50 0.60 2.130 4.110 1.190 0.150 0.150 0.90 0.0 0.0 0.0 0.270 0.90 2.120 0.100 0.150 0.90 0.80 0.140 0.160 11.220 1.180 0.170 0.60 0.90 0.200 0.40 2.60 0.90 0.110 1.120 0.130 1.30 0.20 1.60 0.80 0.150 0.100 0.0 0.0 0.0 0.210 0.60 0.160 1.120 2.170 2.110 0.30 0.60 0.80 6.60 2.110 3.100 0.80 0.200 0.110 0.210 0.140 0.110 0.70 0.70 1.80 0.110 0.80 0.120 0.110 0.140 0.110 0.0 0.0 0.0 0.80 0.100 1.140 0.130 0.120 0.110 1.150 0.130 0.150 1.140 3.160 2.150 0.90 0.150 0.130 0.80 0.120 0.130 1.160 2.140 0.170 0.120 0.120 0.170 0.170 0.290 0.200 0.0 0.0 0.0 1.100 2.80 1.70 4.60 16.90 0.50 1.360 0.130 0.150 1.180 0.110 1.180 1.50 0.60 2.80 0.110 0.270 0.290 1.160 0.70 1.90 3.150 15.40 3.90 0.130 1.130 0.260 0.0 0.0 0.0 0.220 0.150 0.240 4.120 9.170 17.210 0.110 0.100 0.80 7.90 0.90 1.70 1.150 0.320 0.190 0.80 0.140 0.240 1.120 1.120 0.190 0.160 2.140 0.260 2.100 24.180 17.180 0.0 0.0 0.0 0.100 0.140 0.210 0.80 0.130 0.110 0.70 0.130 0.230 37.290 4.310 42.300 0.230 1.300 1.170 0.140 0.310 0.320 0.90 0.160 1.90 0.70 0.100 0.90 3.130 0.170 0.140 0.0 0.0 0.0 0.250 0.150 0.150 0.260 0.140 0.180 5.330 26.230 13.270 0.70 0.90 0.130 0.190 0.260 0.200 0.140 0.210 0.220 1.250 0.240 0.180 9.270 6.190 0.230 0.190 0.130 0.300 0.0 0.0 0.0 0.150 2.270 0.410 1.100 0.120 1.130 8.160 2.220 1.180 2.130 0.220 0.150 0.150 0.170 0.90 1.110 1.190 1.200 0.190 0.310 0.160 0.230 0.330 1.220 2.90 0.110 3.100 0.0 0.0 0.0 2.140 5.140 11.120 0.150 2.190 1.230 0.90 8.220 18.210 2.250 0.190 0.190 1.200 0.230 2.240 0.180 0.130 0.180 0.90 3.140 2.120 3.120 2.120 5.100 0.190 0.330 4.180 0.0 0.0 0.0';
  const HECHAS = TABLA ? TABLA.split(' ').map(q => q.split('.').map(Number)) : null;
  function vineta(nivel, p) {
    const id = nivel + '.' + p; if (CACHE[id]) return CACHE[id];
    const x = NIVELES[nivel - 1], pool = cartasDe(x.t), dif = Math.min(5, (x.t + p) / 2), tam = Math.min(9, 5 + Math.round(dif * .8));
    const ya = HECHAS && HECHAS[(nivel - 1) * 3 + p];
    for (let intento = ya ? ya[0] : 0; intento < 4000; intento++) {
      const r = azar(nivel * 1009 + p * 131 + intento * 7919), m = baraja(pool, r), v = { nivel, p, tipo: x.tipo === 'reloj' || x.tipo === 'corte' ? 'largo' : x.tipo, mano: m.slice(0, tam), meta: 0 };
      const largoMeta = 3 + Math.floor(dif * .8);
      if (x.tipo === 'corte') { const cu = {}; v.mano.forEach(c => DE[c].split('').forEach(h => { cu[h] = (cu[h] || 0) + 1; })); v.corte = Object.keys(cu).sort((a, b) => cu[b] - cu[a])[0]; v.meta = largoMeta; }
      if (x.tipo === 'largo' || x.tipo === 'reloj') v.meta = largoMeta;
      if (x.tipo === 'orden') v.meta = 3 + Math.floor(dif * .6);
      if (x.tipo === 'hilo') { v.hilo = HILO_TOMO[x.t]; v.meta = 2 + Math.floor(dif * (x.t === 4 || x.t === 9 ? .2 : .4)); }
      if (x.tipo === 'puente') { v.ini = m[tam]; v.fin = m[tam + 1]; v.meta = 2 + Math.floor(dif * .5); }
      if (x.tipo === 'puntos') v.meta = 1;
      if (x.tipo === 'reloj') v.seg = 45 - Math.round(dif * 3);
      const casa = x.tipo === 'orden' || x.tipo === 'puente' ? [] : CASA[x.t];
      if (casa.indexOf('favor') >= 0) v.favor = HILO_TOMO[x.t]; if (casa.indexOf('duerme') >= 0 && p) v.duerme = v.mano[0]; if (casa.indexOf('sale') >= 0) v.ini = m[tam]; if (casa.indexOf('acaba') >= 0) v.acaba = 'personaje';
      if (casa.indexOf('alterna') >= 0) v.alterna = true; if (casa.indexOf('completa') >= 0) v.completa = true;
      const piso = q => { if (x.t > 1 && x.tipo !== 'puntos') v.piso = Math.round(q * (.3 + .03 * x.t) / 10) * 10; };
      if (x.tipo === 'puntos') { const q = ya ? { mejor: { pts: ya[1] } } : resolver(v); if (!q.mejor || q.mejor.pts < 60 + dif * 20) continue; v.meta = Math.round(q.mejor.pts * (.5 + dif * .05) / 10) * 10; }
      if (ya) { v.mejor = ya[1]; piso(v.mejor); return CACHE[id] = v; }
      const q = resolver(v); if (!q.mejor) continue;
      // Que el puente no se resuelva solo y que haya que pensar
      if (x.tipo === 'puente' && !impide(v, [v.ini], v.fin) && intento < 200) continue;
      v.mejor = q.mejor.pts; piso(v.mejor); v.intento = intento; return CACHE[id] = v;
    }
    throw new Error('Sin viñeta para ' + id);
  }
  // Estrellas del nivel: ★ terminarlo · ★★ buen puntaje · ★★★ casi la mejor historia posible. Con pista, máximo dos
  function estrellas(pts, mejor, pista) { const q = pts / Math.max(1, mejor), e = q >= .85 ? 3 : q >= .55 ? 2 : 1; return pista ? Math.min(2, e) : e; }

  // El Hilo del día: la misma mano para todos en esa fecha (AAAAMMDD)
  function delDia(fecha) {
    for (let k = 0; ; k++) {
      const r = azar(fecha + k * 101), m = baraja(DE.map((_, i) => i), r), v = { nivel: 0, p: 0, tipo: 'puntos', mano: m.slice(0, 9), meta: 1 }, q = resolver(v);
      if (q.mejor && q.largo >= 6) { v.mejor = q.mejor.pts; v.meta = Math.round(v.mejor * .4 / 10) * 10; return v; }
    }
  }
  // Tomo 11: una viñeta por noche, con las 50 cartas y siempre la misma para todos
  const NOCHES = [['largo', 5], ['hilo', 3], ['puente', 3], ['orden', 5], ['puntos', 0]], CN = {};
  function noche(k) {
    if (CN[k]) return CN[k]; const [tipo, meta] = NOCHES[k];
    for (let i = 0; ; i++) {
      const m = baraja(DE.map((_, c) => c), azar(110011 + k * 1009 + i * 7919)), v = { nivel: 0, p: k, tipo, mano: m.slice(0, 8), meta: meta || 1 };
      if (tipo === 'hilo') v.hilo = 'C'; if (tipo === 'puente') { v.ini = m[8]; v.fin = m[9]; if (!impide(v, [v.ini], v.fin)) continue; }
      const q = resolver(v); if (!q.mejor || q.mejor.pts < 80) continue; v.mejor = q.mejor.pts; if (tipo === 'puntos') v.meta = Math.round(v.mejor * .6 / 10) * 10; return CN[k] = v;
    }
  }
  // Duelo e Hilo infinito: una mano que se repone y siempre deja seguir
  function manoViva(cad, mano, pool, tam, r, corte) {
    const pega = c => comunes(cad[cad.length - 1], c).some(h => h !== corte);
    mano = mano.slice(); const usa = new Set(mano.concat(cad.slice(-8))); let libres = baraja(pool.filter(c => !usa.has(c)), r);
    while (mano.length < tam && libres.length) mano.push(libres.pop());
    const u = cad[cad.length - 1];
    if (u != null && !mano.some(pega)) { const s = libres.find(pega); if (s != null) mano[Math.floor(r() * mano.length)] = s; }
    return mano;
  }
  // Duelo: cinco cartas para cada quien, a la vista. Pierde la hebra quien no pueda coser; la gana quien se quede sin cartas.
  // Quien cuida el lugar mira varias jugadas adelante, y cada tomo mira más y se distrae menos
  const DURO = [[0, .55], [1, .4], [1, .25], [2, .3], [2, .2], [3, .2], [3, .14], [4, .12], [5, .08], [6, .03]];
  function reparto(pool, corte, r) {
    for (;;) { const m = baraja(pool, r), a = m.slice(1, 6), b = m.slice(6, 11), u = m[0], va = x => x.filter(c => puntada({ run: [], mult: 0 }, u, c, corte)).length; if (va(a) > 1 && va(b) > 1) return { cad: [u], a, b }; }
  }
  const sale = (u, mano, corte) => mano.filter(c => comunes(u, c).some(h => h !== corte));
  // Cuánto le conviene a quien juega: 1 gana, -1 pierde; si no se alcanza a ver el final, quien tenga más salidas
  function mira(u, yo, el, corte, hondo) {
    const op = sale(u, yo, corte); if (!op.length) return -1; if (yo.length === 1) return 1; if (!hondo) return Math.max(-.9, Math.min(.9, (op.length - sale(op[0], el, corte).length) * .15));
    let m = -2; for (const c of op) { const v = -mira(c, el, yo.filter(x => x !== c), corte, hondo - 1); if (v > m) m = v; if (m >= 1) break; } return m;
  }
  function piensa(u, yo, el, corte, t, r) {
    const op = sale(u, yo, corte); if (op.length < 2) return op.length ? op[0] : -1; const [hondo, des] = DURO[t]; if (r() < des) return op[Math.floor(r() * op.length)];
    let m = -2, q = op[0]; for (const c of baraja(op, r)) { const v = yo.length === 1 ? 1 : -mira(c, el, yo.filter(x => x !== c), corte, hondo); if (v > m) { m = v; q = c; } } return q;
  }
  const API = { HILOS, LETRAS, DE, ENTRAN, NIVELES, HILO_TOMO, TIPO, cartasDe, comunes, azar, baraja, puntada, leer, impide, cumple, cerrar, resolver, vineta, estrellas, delDia, noche, manoViva, reparto, sale, piensa };
  raiz.Hilos = API; if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
