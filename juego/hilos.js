/* HILVANA · Los hilos (2.0): el motor de la campaña. Sin interfaz: solo datos y cuentas.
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

  // Una puntada: qué hilo une a las dos cartas, cuánto vale y cómo queda el combo
  function puntada(est, a, b, corte) {
    const com = comunes(a, b).filter(h => h !== corte); if (!com.length) return null;
    const sigue = com.filter(h => est.run.indexOf(h) >= 0), mult = sigue.length ? Math.min(5, est.mult + 1) : 1;
    return { hilos: com, hilo: (sigue.length ? sigue : com)[0], doble: com.length > 1, mult, pts: (com.length > 1 ? 30 : 10) * mult, run: sigue.length ? sigue : com };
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
    if (!cad.length) return '';
    const u = cad[cad.length - 1];
    if (!puntada({ run: [], mult: 0 }, u, c, v.corte)) return 'hilo';
    if (v.tipo === 'orden' && TIPO(c) !== SIG[TIPO(u)]) return 'orden';
    return '';
  }
  // ¿La cadena ya cumple lo que pide la viñeta?
  function cumple(v, cad) {
    const L = leer(cad, v.corte); if (!L) return false;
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
      if (cad.length && cumple(v, cad)) { const p = leer(cerrar(v, cad), v.corte).pts; if (!mejor || p > mejor.pts) mejor = { pts: p, cad: cad.slice() }; }
      for (let i = 0; i < resto.length; i++) if (!impide(v, cad, resto[i])) anda(cad.concat(resto[i]), resto.slice(0, i).concat(resto.slice(i + 1)));
    })(ini, mano);
    return { mejor, largo };
  }

  // Qué se juega en cada nivel del tomo. El 10 es el duelo con quien cuida el lugar
  const RITMO = ['largo', 'hilo', 'puente', 'orden', 'puntos', 'reloj', 'corte', 'puente', 'puntos', 'duelo'];
  const HILO_TOMO = ['M', 'R', 'S', 'V', 'G', 'C', 'I', 'F', 'M', 'C'];
  const NIVELES = []; for (let t = 0; t < 10; t++) for (let k = 0; k < 10; k++) NIVELES.push({ n: t * 10 + k + 1, t, k, tipo: RITMO[k] });
  const CACHE = {};
  // Semilla y mejor puntaje de cada viñeta, ya resueltos (node tools/semillas.js): abrir un nivel es inmediato
  const TABLA = '0.80 0.120 0.130 0.240 0.150 0.90 0.130 3.150 3.200 0.40 0.110 0.100 0.150 0.150 0.210 0.70 0.40 0.230 0.50 0.50 0.60 2.130 4.110 1.190 0.150 0.150 0.90 0.0 0.0 0.0 0.150 0.60 0.90 0.70 0.90 1.130 1.120 1.210 2.190 4.40 0.90 0.50 1.130 0.90 0.130 0.150 0.80 0.160 0.60 0.20 1.70 2.140 2.130 1.110 0.70 0.150 0.90 0.0 0.0 0.0 0.210 0.60 0.180 1.80 1.80 1.220 1.200 1.160 0.170 0.60 1.80 4.70 0.80 0.200 0.110 0.210 0.160 0.110 0.40 0.70 0.50 1.210 0.120 3.150 3.80 0.120 0.150 0.0 0.0 0.0 0.100 0.150 0.80 1.80 0.110 7.400 1.170 1.180 2.320 0.40 0.120 0.150 1.130 0.140 2.230 0.90 0.130 0.150 0.60 0.80 0.40 1.90 3.140 0.260 0.120 0.250 0.190 0.0 0.0 0.0 0.100 0.100 0.80 4.60 45.120 39.180 1.360 0.130 0.150 0.70 0.90 1.120 0.100 1.160 2.180 0.120 0.280 0.290 0.50 1.70 1.70 1.110 1.150 4.140 0.100 2.140 0.180 0.0 0.0 0.0 0.220 0.150 0.240 4.120 9.170 17.210 0.190 0.170 4.150 0.50 0.100 0.210 1.140 0.230 1.170 0.90 0.140 0.240 0.70 1.70 0.60 0.210 1.150 2.140 0.110 1.160 0.170 0.0 0.0 0.0 0.90 0.140 0.210 33.110 30.190 77.240 0.120 1.200 1.190 0.120 1.60 1.60 0.180 1.250 0.150 0.130 0.190 0.320 3.90 0.80 0.80 1.240 1.200 0.180 3.130 0.160 1.190 0.0 0.0 0.0 0.210 0.110 0.130 9.130 31.160 18.260 0.150 0.230 5.200 0.70 0.90 0.130 0.130 0.240 0.180 0.110 0.160 0.180 0.130 1.120 1.100 0.210 0.200 0.190 0.150 1.160 0.260 0.0 0.0 0.0 0.110 0.280 0.410 4.280 8.270 6.200 0.170 0.320 0.210 1.190 0.100 2.260 0.260 0.250 1.200 0.140 0.180 0.120 0.100 0.60 0.120 0.230 0.330 1.220 0.240 1.260 0.240 0.0 0.0 0.0 0.200 0.170 0.260 1.190 18.270 158.180 0.240 0.320 1.220 2.210 0.140 0.90 0.170 0.200 0.270 0.200 0.130 0.210 0.80 0.120 0.120 3.360 0.240 3.200 0.200 0.350 0.190 0.0 0.0 0.0';
  const HECHAS = TABLA ? TABLA.split(' ').map(q => q.split('.').map(Number)) : null;
  function vineta(nivel, p) {
    const id = nivel + '.' + p; if (CACHE[id]) return CACHE[id];
    const x = NIVELES[nivel - 1], pool = cartasDe(x.t), dif = Math.min(5, (x.t + p) / 2), tam = Math.min(9, 5 + Math.round(dif * .8));
    const ya = HECHAS && HECHAS[(nivel - 1) * 3 + p];
    for (let intento = ya ? ya[0] : 0; intento < 400; intento++) {
      const r = azar(nivel * 1009 + p * 131 + intento * 7919), m = baraja(pool, r), v = { nivel, p, tipo: x.tipo === 'reloj' || x.tipo === 'corte' ? 'largo' : x.tipo, mano: m.slice(0, tam), meta: 0 };
      const largoMeta = 3 + Math.floor(dif * .8);
      if (x.tipo === 'corte') { const cu = {}; v.mano.forEach(c => DE[c].split('').forEach(h => { cu[h] = (cu[h] || 0) + 1; })); v.corte = Object.keys(cu).sort((a, b) => cu[b] - cu[a])[0]; v.meta = largoMeta; }
      if (x.tipo === 'largo' || x.tipo === 'reloj') v.meta = largoMeta;
      if (x.tipo === 'orden') v.meta = 3 + Math.floor(dif * .6);
      if (x.tipo === 'hilo') { v.hilo = HILO_TOMO[x.t]; v.meta = 2 + Math.floor(dif * .4); }
      if (x.tipo === 'puente') { v.ini = m[tam]; v.fin = m[tam + 1]; v.meta = 2 + Math.floor(dif * .5); }
      if (x.tipo === 'puntos') { v.meta = 1; const q = ya ? { mejor: { pts: ya[1] } } : resolver(v); if (!q.mejor || q.mejor.pts < 60 + dif * 20) continue; v.meta = Math.round(q.mejor.pts * (.5 + dif * .05) / 10) * 10; }
      if (x.tipo === 'reloj') v.seg = 45 - Math.round(dif * 3);
      if (ya) { v.mejor = ya[1]; return CACHE[id] = v; }
      const q = resolver(v); if (!q.mejor) continue;
      // Que el puente no se resuelva solo y que haya que pensar
      if (x.tipo === 'puente' && !impide(v, [v.ini], v.fin) && intento < 200) continue;
      v.mejor = q.mejor.pts; v.intento = intento; return CACHE[id] = v;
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
  const API = { HILOS, LETRAS, DE, ENTRAN, NIVELES, HILO_TOMO, TIPO, cartasDe, comunes, azar, baraja, puntada, leer, impide, cumple, cerrar, resolver, vineta, estrellas, delDia, noche, manoViva };
  raiz.Hilos = API; if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
