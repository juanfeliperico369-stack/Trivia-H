// HILVANA · mide la dificultad con jugadores simulados sobre el motor real (juego/hilos.js):
//   node tools/medir.js [corridas=200]
// azar: pone cualquier carta que cosa y cierra apenas puede · atento: la que más puntos suma ya · quien piensa: mira cuatro jugadas adelante (solo en duelos)
'use strict';
const H = require('../juego/hilos.js'), N = +process.argv[2] || 200, al = H.azar(20261229), elige = a => a[Math.floor(al() * a.length)], pct = x => (100 * x).toFixed(0).padStart(4) + ' %';
function vineta(v, modo) { // un intento: ¿la cierra sin descoser? ¿con cuántos puntos?
  const cad = v.ini != null ? [v.ini] : [];
  for (;;) { if (cad.length && H.cumple(v, cad)) return H.leer(H.cerrar(v, cad), v).pts; const ok = v.mano.filter(c => cad.indexOf(c) < 0 && !H.impide(v, cad, c)); if (!ok.length) return 0;
    if (modo === 'azar') cad.push(elige(ok)); else { const p = ok.map(c => H.leer(cad.concat(c), v).pts), m = Math.max(...p); cad.push(elige(ok.filter((c, k) => p[k] === m))); } }
}
console.log('Viñetas que salen al primer intento, por tomo (1 a 10):');
for (const modo of ['azar', 'atento']) { const t = Array.from({ length: 10 }, () => [0, 0]); for (let r = 0; r < N; r++) for (const x of H.NIVELES) if (x.tipo !== 'duelo') for (let p = 0; p < 3; p++) { t[x.t][1]++; if (vineta(H.vineta(x.n, p), modo)) t[x.t][0]++; } console.log('  ' + modo.padEnd(14) + t.map(q => pct(q[0] / q[1])).join(' ')); }
function duelo(t, modo, otra) { // copia de las reglas de juego/solo.js: tres vidas, empieza quien perdió la hebra; «otra mano» si no hay con qué coser
  const pool = H.cartasDe(t); let vy = 3, vr = 3, yo = true, turnos = 0, hebras = 0;
  while (vy && vr) {
    hebras++; const corte = t >= 6 ? elige(H.LETRAS) : null, m = H.reparto(pool, corte, al); let u = m.cad[0], a = m.a, b = m.b, sig = yo;
    for (;;) { turnos++; if (sig) { let op = H.sale(u, a, corte); if (!op.length && otra) { otra--; const libres = H.baraja(pool.filter(c => c !== u && b.indexOf(c) < 0), al); { const s = H.sale(u, libres, corte)[0]; a = s == null ? libres.slice(0, a.length + 1) : [s].concat(libres.filter(c => c !== s)).slice(0, a.length + 1); } op = H.sale(u, a, corte); } if (!op.length) { vy--; yo = true; break; } const c = modo === 'azar' ? elige(op) : H.piensa(u, a, b, corte, 7, al); a = a.filter(x => x !== c); u = c; if (!a.length) { vr--; yo = false; break; } }
      else { const c = H.piensa(u, b, a, corte, t, al); if (c < 0) { vr--; yo = false; break; } b = b.filter(x => x !== c); u = c; if (!b.length) { vy--; yo = true; break; } } sig = !sig; }
  } return [vy > 0, turnos, hebras, vy];
}
console.log('Duelos ganados, por tomo (+3: con las manos de más que dan las decisiones de la historia):');
for (const [modo, mas] of [['azar', 0], ['azar +3', 3], ['quien piensa', 0], ['piensa +3', 3]]) { let tu = 0, he = 0; const g = Array.from({ length: 10 }, (_, t) => { const R = Array.from({ length: N }, () => duelo(t, modo.split(' ')[0], (t < 3 ? 2 : 1) + (t > 2 ? Math.min(mas, t > 8 ? 3 : t > 5 ? 2 : 1) : 0))); R.forEach(q => { tu += q[1]; he += q[2]; }); return R.filter(q => q[0]).length / N; }); console.log('  ' + modo.padEnd(14) + g.map(pct).join(' ') + '   (' + (he / N / 10).toFixed(1) + ' hebras y ' + (tu / N / 10).toFixed(0) + ' jugadas)'); }
