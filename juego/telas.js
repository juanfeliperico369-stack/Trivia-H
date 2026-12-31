/* HILVANA · El telar (4.0), las cuentas: remiendos, mordidas, metas y puntaje. Sin interfaz, para poder medirlo (tools/medir.js telar).
 * Una tela pide puntos. Hay tres hilos para juntarlos y tres cambios de cartas. Al terminar cada tela se escoge un remiendo, que cambia
 * cómo se cuenta: con ellos cada partida se juega distinto. Cada tercera tela viene mordida. */
(function (raiz) {
  'use strict';
  const H = raiz.Hilos || require('./hilos.js'), p = d => '<path d="' + d + '"/>';
  // Los remiendos. n: nombre · d: qué hace · i: su dibujo (64 × 64) · los ocho carretes se arman abajo, uno por hilo
  const REM = {
    dedal: { n: 'Dedal', d: 'El combo empieza en ×2', i: p('M18 50V30a14 14 0 0 1 28 0v20') + p('M14 50h36') + p('M25 28v2M32 24v2M39 28v2M28 37v2M36 37v2') },
    faz: { n: 'Doble faz', d: 'La costura doble vale 60', i: p('M12 14h28v28H12z') + p('M24 42v10h28V24H40') + p('M18 28h16') },
    cinta: { n: 'Cinta larga', d: 'Con 6 cartas o más: +120', i: p('M10 24c14-14 14 14 28 0s14 0 16 4') + p('M10 38c14-14 14 14 28 0s14 0 16 4') },
    corto: { n: 'Retazo corto', d: 'Con 3 cartas exactas: vale el doble', i: p('M12 20h40v24H12z') + p('M25 20v24M39 20v24') },
    elenco: { n: 'Elenco', d: 'Cada personaje suma 20', i: '<circle cx="32" cy="22" r="9"/>' + p('M14 52c2-14 34-14 36 0') },
    baul: { n: 'Baúl', d: 'Cada objeto suma 20', i: p('M12 30h40v20H12z') + p('M12 30c0-16 40-16 40 0') + p('M28 30v8h8v-8') },
    mapa: { n: 'Mapa', d: 'Cada lugar suma 20', i: p('M32 54c-20-22-14-40 0-40s20 18 0 40z') + '<circle cx="32" cy="28" r="5"/>' },
    tijera: { n: 'Tijera', d: 'Un cambio más en cada tela', i: '<circle cx="18" cy="46" r="7"/><circle cx="46" cy="46" r="7"/>' + p('M22 40l22-28M42 40L20 12') },
    oro: { n: 'Aguja de oro', d: 'La última puntada vale el triple', i: p('M12 52L48 16') + '<ellipse cx="49" cy="15" rx="4" ry="7" transform="rotate(45 49 15)"/>' + p('M14 18l3 6 6 3-6 3-3 6-3-6-6-3 6-3z') },
    nudo: { n: 'Nudo ciego', d: 'Una vez por hilo, une dos cartas que no cosen', i: p('M8 40c20 8 34-24 20-24s-6 32 28 20') },
    bolsillo: { n: 'Bolsillo', d: 'Una carta más en la mano', i: p('M14 16h36v24c0 14-36 14-36 0z') + p('M14 25h36') },
    feliz: { n: 'Final feliz', d: 'Si cierra un personaje: la mitad más', i: '<circle cx="32" cy="32" r="19"/>' + p('M23 36c4 8 14 8 18 0M25 26v2M39 26v2') },
    trio: { n: 'Trío', d: 'Personaje, objeto y lugar: 80 en vez de 20', i: p('M32 12l9 16H23z') + p('M12 36h16v16H12z') + '<circle cx="45" cy="44" r="8"/>' },
    eco: { n: 'Eco', d: 'Cada tela terminada suma 15 a tus hilos', i: '<circle cx="32" cy="32" r="5"/><circle cx="32" cy="32" r="13"/><circle cx="32" cy="32" r="21"/>' },
    vuelta: { n: 'Vuelta completa', d: 'Si la última cose con la primera: la mitad más', i: p('M50 32a18 18 0 1 1-6-13') + p('M46 8v12H34') }
  };
  H.LETRAS.forEach(h => { REM['c' + h] = { n: 'Carrete de {0}', d: 'Cada puntada de {0} suma 20 antes del combo', h }; });
  const IDS = Object.keys(REM), CABEN = 5, TELAS = 9;
  // Las mordidas de cada tercera tela
  const JEFES = { corte: 'La Polilla se comió un hilo: ese no cose.', liso: 'Aquí no hay combo', corta: 'Cinco cartas por hilo, máximo', prisa: 'Solo dos hilos', suelta: 'La costura doble vale como una sencilla' };
  const METAS = [100, 170, 260, 380, 520, 700, 950, 1250, 1600];
  const meta = r => r < METAS.length ? METAS[r] : Math.round(1600 * Math.pow(1.45, r - 8) / 50) * 50;
  const jefeDe = (r, al) => r % 3 === 2 ? Object.keys(JEFES)[Math.floor((al || Math.random)() * 5)] : '';

  const tiene = (q, id) => q.rem.indexOf(id) >= 0;
  const tope = q => q.jefe === 'corta' ? 5 : 12, manoDe = q => tiene(q, 'bolsillo') ? 8 : 7, cambiosDe = q => tiene(q, 'tijera') ? 4 : 3, hilosDe = q => q.jefe === 'prisa' ? 2 : 3;
  const cose = (q, a, b) => H.comunes(a, b).some(h => h !== q.corte);
  // ¿Se puede seguir con esta carta? '' si sí
  function impide(q, cad, c) {
    if (cad.length >= tope(q)) return 'tope'; if (!cad.length || cose(q, cad[cad.length - 1], c)) return '';
    if (tiene(q, 'nudo')) for (let i = 1, u = 0; ; i++) { if (i >= cad.length) return u ? 'hilo' : ''; if (!cose(q, cad[i - 1], cad[i])) u = 1; }
    return 'hilo';
  }
  // Cuánto vale un hilo: cada puntada con su cuenta (para mostrarla una por una) y lo que ponen los remiendos al final
  function valor(q, cad) {
    let est = { run: [], mult: 0 }, pts = 0; const ps = [], ex = [], S = (id, n) => { if (n) { pts += n; ex.push([id, '+' + n]); } }, V = (id, x) => { const a = pts; pts = Math.round(pts * x); ex.push([id, '+' + (pts - a)]); };
    if (cad.length < 2) return { pts: 0, ps, ex };
    for (let i = 1; i < cad.length; i++) {
      const z = H.puntada(est, cad[i - 1], cad[i], q.corte); if (!z) { ps.push({ hilo: '', pts: 0, mult: 1, con: ['nudo'] }); est = { run: [], mult: 0 }; continue; }
      const con = [], dob = z.doble && q.jefe !== 'suelta'; let base = dob ? 30 : 10, m = q.jefe === 'liso' ? 1 : z.mult;
      if (dob && tiene(q, 'faz')) { base = 60; con.push('faz'); } if (q.jefe !== 'liso' && tiene(q, 'dedal')) { m++; con.push('dedal'); }
      z.hilos.forEach(h => { if (tiene(q, 'c' + h)) { base += 20; con.push('c' + h); } });
      let n = base * m; if (i === cad.length - 1 && tiene(q, 'oro')) { n *= 3; con.push('oro'); } pts += n; ps.push({ hilo: z.hilo, doble: z.doble, pts: n, mult: m, con }); est = z;
    }
    const ti = cad.map(H.TIPO), de = t => ti.filter(x => x === t).length; if (tiene(q, 'elenco')) S('elenco', 20 * de('personaje')); if (tiene(q, 'baul')) S('baul', 20 * de('objeto')); if (tiene(q, 'mapa')) S('mapa', 20 * de('lugar'));
    if (new Set(ti).size === 3) S(tiene(q, 'trio') ? 'trio' : '', tiene(q, 'trio') ? 80 : 20); if (cad.length > 5 && tiene(q, 'cinta')) S('cinta', 120); if (tiene(q, 'eco')) S('eco', 15 * q.r);
    if (cad.length === 3 && tiene(q, 'corto')) V('corto', 2); if (tiene(q, 'feliz') && ti[ti.length - 1] === 'personaje') V('feliz', 1.5); if (tiene(q, 'vuelta') && cad.length > 2 && cose(q, cad[0], cad[cad.length - 1])) V('vuelta', 1.5);
    return { pts, ps, ex };
  }
  // El mejor hilo que se puede armar con lo que hay en la mano
  function mejor(q, desde, tope_) {
    let b = { pts: 0, cad: desde.slice() }, n = 0; (function anda(cad) { if (++n > (tope_ || 20000)) return; if (cad.length > 1) { const x = valor(q, cad).pts; if (x > b.pts) b = { pts: x, cad }; } for (const c of q.mano) if (cad.indexOf(c) < 0 && !impide(q, cad, c)) anda(cad.concat(c)); })(desde.slice()); return b;
  }
  // ---------- la partida ----------
  function llena(q, al) { while (q.mano.length < manoDe(q)) { if (!q.mazo.length) { const f = new Set(q.mano); q.mazo = H.baraja(H.DE.map((_, i) => i).filter(i => !f.has(i)), al); } q.mano.push(q.mazo.pop()); } }
  function tela(q, al) {
    al = al || Math.random; q.jefe = jefeDe(q.r, al); q.corte = q.jefe === 'corte' ? H.LETRAS[Math.floor(al() * 8)] : null; q.meta = meta(q.r); q.pts = 0; q.hilos = hilosDe(q); q.cambios = cambiosDe(q); q.ofe = null; q.mano = []; q.mazo = H.baraja(H.DE.map((_, i) => i), al); llena(q, al); return q;
  }
  const nueva = al => tela({ v: 1, r: 0, rem: [], total: 0 }, al);
  function teje(q, cad, al) { const x = valor(q, cad); q.pts += x.pts; q.total += x.pts; q.hilos--; q.mano = q.mano.filter(c => cad.indexOf(c) < 0); llena(q, al || Math.random); return x; }
  // Cambiar: se va lo que no está cosido y llega otra tanda
  function cambia(q, cad, al) { if (!q.cambios || cad.length >= q.mano.length) return false; const fuera = q.mano.filter(c => cad.indexOf(c) < 0); q.cambios--; q.mano = cad.slice(); llena(q, al || Math.random); q.mazo = H.baraja(q.mazo.concat(fuera.filter(c => q.mano.indexOf(c) < 0)), al || Math.random); return true; }
  const oferta = (q, al) => { q.ofe = H.baraja(IDS.filter(k => q.rem.indexOf(k) < 0), al || Math.random).slice(0, 3); return q.ofe; };
  const pasa = (q, al) => { q.r++; return tela(q, al); };
  // Lo guardado se revisa entero antes de usarlo
  function sanear(x) {
    const n = (y, a, b) => Number.isInteger(y) && y >= a && y <= b, L = (y, m) => Array.isArray(y) && y.length <= m && y.every(c => n(c, 0, 49)) && new Set(y).size === y.length;
    if (!x || x.v !== 1 || !n(x.r, 0, 999) || !n(x.pts, 0, 1e9) || !n(x.total, 0, 1e9) || !n(x.hilos, 0, 3) || !n(x.cambios, 0, 4) || !L(x.mano, 8) || !x.mano.length || !L(x.mazo, 50)) return null;
    if (!Array.isArray(x.rem) || x.rem.length > CABEN || x.rem.some(k => IDS.indexOf(k) < 0) || new Set(x.rem).size !== x.rem.length || x.jefe && !Object.prototype.hasOwnProperty.call(JEFES, x.jefe) || x.jefe === 'corte' && H.LETRAS.indexOf(x.corte) < 0) return null;
    const ofe = Array.isArray(x.ofe) && x.ofe.length <= 3 && x.ofe.every(k => IDS.indexOf(k) >= 0) ? x.ofe.slice() : null;
    return { v: 1, r: x.r, rem: x.rem.slice(), total: x.total, jefe: x.jefe || '', corte: x.jefe === 'corte' ? x.corte : null, meta: meta(x.r), pts: x.pts, hilos: x.hilos, cambios: x.cambios, mano: x.mano.slice(), mazo: x.mazo.filter(c => x.mano.indexOf(c) < 0), ofe };
  }
  const API = { REM, IDS, CABEN, TELAS, JEFES, meta, tope, impide, valor, mejor, nueva, tela, teje, cambia, oferta, pasa, sanear, tiene };
  raiz.Telas = API; if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
