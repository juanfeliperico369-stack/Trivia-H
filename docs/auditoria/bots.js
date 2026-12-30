// Auditoría HILVANA · tres jugadores contra el motor real (juego/hilos.js). Semilla fija.
//   node docs/auditoria/bots.js [corridas=500]
// azar: pone una carta legal cualquiera y cierra apenas el juego lo deja. Si se traba, empieza la viñeta de nuevo.
// codicioso: pone la carta que más puntos suma ya (no mira adelante) y cierra apenas puede.
// perfecto: el solucionador del propio juego. No mide el reloj ni el tiempo que tarda una persona en pensar.
'use strict';
const path = require('path'), H = require(path.join(__dirname, '../../juego/hilos.js'));
const N = +process.argv[2] || 500, al = H.azar(20261226), elige = a => a[Math.floor(al() * a.length)];
function juega(v, modo) {
  let trabas = 0;
  if (modo === 'perfecto') return { pts: H.resolver(v).mejor.pts, trabas };
  for (let i = 0; i < 2000; i++) {
    const cad = v.ini != null ? [v.ini] : [];
    while (true) {
      if (cad.length && H.cumple(v, cad)) return { pts: H.leer(H.cerrar(v, cad), v.corte).pts, trabas };
      const ok = v.mano.filter(c => cad.indexOf(c) < 0 && !H.impide(v, cad, c));
      if (!ok.length) break;
      if (modo === 'azar') cad.push(elige(ok));
      else { const pts = ok.map(c => H.leer(cad.concat(c), v.corte).pts), m = Math.max(...pts); cad.push(elige(ok.filter((c, k) => pts[k] === m))); }
    }
    trabas++;
  }
  return { pts: 0, trabas, imposible: true };
}
// Campaña (sin duelos)
for (const modo of ['azar', 'codicioso', 'perfecto']) {
  const est = [0, 0, 0, 0]; let trab = 0, vin = 0, sinTraba = 0, imp = 0, niv = 0; const porTomo = Array.from({ length: 10 }, () => [0, 0]);
  const R = modo === 'perfecto' ? 1 : N;
  for (let r = 0; r < R; r++) for (const x of H.NIVELES) {
    if (x.tipo === 'duelo') continue;
    let pts = 0, mejor = 0;
    for (let p = 0; p < 3; p++) { const v = H.vineta(x.n, p), q = juega(v, modo); pts += q.pts; mejor += v.mejor; trab += q.trabas; vin++; if (!q.trabas) sinTraba++; if (q.imposible) imp++; }
    const e = H.estrellas(pts, mejor, false); est[e]++; niv++; porTomo[x.t][0] += e; porTomo[x.t][1]++;
  }
  console.log(modo.padEnd(10), 'estrellas por nivel', ((est[1] + 2 * est[2] + 3 * est[3]) / niv).toFixed(2), '| niveles con 1/2/3★ %', est.slice(1).map(e => (100 * e / niv).toFixed(1)).join('/'),
    '| viñetas sin trabarse %', (100 * sinTraba / vin).toFixed(1), '| trabas por viñeta', (trab / vin).toFixed(2), '| sin lograrlo en 2000 intentos', imp);
  console.log('           ★ media por tomo', porTomo.map(t => (t[0] / t[1]).toFixed(2)).join(' '));
}
// Duelos: copia de las reglas de juego/solo.js (duelo, turnoRival, manoViva). El jugador nunca se pasa del reloj.
function duelo(n) {
  const t = Math.floor((n - 1) / 10), pool = H.cartasDe(t); let cad = [], mano = [], run, vy = 3, vr = 3, cont = 0, corte = null, turnos = 0, sinCarta = 0;
  const morder = () => elige(H.LETRAS.filter(h => h !== corte));
  const hebra = () => { const c0 = elige(pool); cad = [c0]; run = { run: [], mult: 0 }; mano = H.manoViva(cad, mano.filter(c => c !== c0), pool, 5, al, corte); };
  const pega = c => { const p = H.puntada(run, cad[cad.length - 1], c, corte); if (!p) return null; cad.push(c); run = p; cont++; if (corte && cont % 6 === 0) corte = morder(); return p; };
  if (t >= 6) corte = morder(); hebra();
  while (vy > 0 && vr > 0 && turnos < 500) {
    turnos++; mano = H.manoViva(cad, mano, pool, 5, al, corte);
    const ok = mano.filter(c => H.puntada(run, cad[cad.length - 1], c, corte));
    if (!ok.length) { sinCarta++; vy--; if (vy) hebra(); continue; }
    const c = elige(ok); pega(c); mano.splice(mano.indexOf(c), 1);
    const u = cad[cad.length - 1], usa = cad.slice(-6).concat(mano), op = pool.filter(c => usa.indexOf(c) < 0 && H.puntada(run, u, c, corte)), falla = Math.min(.6, .36 - t * .016 + cad.length * .018);
    if (!op.length || al() < falla) { vr--; if (vr) hebra(); } else pega(elige(op));
  }
  return { gana: vr <= 0, vidas: vy, turnos, sinCarta };
}
console.log('\nDuelos (jugador al azar, sin pasarse del reloj):');
for (let n = 10; n <= 100; n += 10) {
  const R = Array.from({ length: N * 4 }, () => duelo(n));
  console.log('  nivel', String(n).padStart(3), 'gana', (100 * R.filter(x => x.gana).length / R.length).toFixed(1) + '%', '| turnos propios', (R.reduce((a, x) => a + x.turnos, 0) / R.length).toFixed(1), '| veces sin carta posible', R.reduce((a, x) => a + x.sinCarta, 0));
}
// Parecido entre niveles y manos
const tipos = {}; H.NIVELES.forEach(x => { if (x.tipo !== 'duelo') for (let p = 0; p < 3; p++) { const v = H.vineta(x.n, p), k = v.tipo + ' meta ' + v.meta + ' mano ' + v.mano.length; tipos[k] = (tipos[k] || 0) + 1; } });
console.log('\nPeticiones distintas en 270 viñetas:', Object.keys(tipos).length);
