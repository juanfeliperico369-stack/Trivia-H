// HILVANA · mide «El telar» con jugadores simulados: hasta qué tela llega cada uno. node tools/medir-telar.js [partidas=300]
// azar: cose lo que pueda y toma cualquier remiendo · atento: suma de a una y cambia cartas si va mal · quien piensa: busca el mejor hilo y escoge remiendos
'use strict';
const T = require('../juego/telas.js'), H = require('../juego/hilos.js'), N = +process.argv[2] || 300, al = H.azar(20261230), una = a => a[Math.floor(al() * a.length)];
function arma(q, modo) {
  if (modo === 'piensa') return T.mejor(q, [], 900).cad; let cad = [una(q.mano)];
  for (;;) { const op = q.mano.filter(c => cad.indexOf(c) < 0 && !T.impide(q, cad, c)); if (!op.length) return cad; if (modo === 'azar') cad.push(una(op)); else { const v = op.map(c => T.valor(q, cad.concat(c)).pts); cad.push(op[v.indexOf(Math.max(...v))]); } }
}
const gusto = {}; function parte(modo) {
  const q = T.nueva(al); for (;;) {
    while (q.hilos && q.pts < q.meta) { let c = arma(q, modo); const falta = (q.meta - q.pts) / q.hilos; while (q.cambios && modo !== 'azar' && T.valor(q, c).pts < falta) { if (!T.cambia(q, modo === 'piensa' ? c.slice(0, 3) : c, al)) break; const d = modo === 'piensa' ? T.mejor(q, [], 900).cad : arma(q, modo); if (T.valor(q, d).pts >= T.valor(q, c.filter(x => q.mano.indexOf(x) >= 0)).pts) c = d; else c = c.filter(x => q.mano.indexOf(x) >= 0); } T.teje(q, c, al); }
    if (q.pts < q.meta || q.r >= 20) return q; const o = T.oferta(q, al); let e = una(o);
    if (modo === 'piensa') { const vale = k => { const z = Object.assign({}, q, { rem: q.rem.concat(k), jefe: '', corte: null }); let s = 0; for (let i = 0; i < 4; i++) { z.mano = H.baraja(H.DE.map((_, j) => j), H.azar(i * 77 + 5)).slice(0, T.tiene(z, 'bolsillo') ? 8 : 7); s += T.mejor(z, [], 300).pts; } return s; }; const v = o.map(vale); e = o[v.indexOf(Math.max(...v))]; }
    if (q.rem.length >= T.CABEN) q.rem.shift(); q.rem.push(e); T.pasa(q, al);
  }
}
for (const [m, n] of [['azar', N], ['atento', N], ['piensa', Math.min(60, N)]]) { const r = Array.from({ length: n }, () => parte(m)), pas = k => Math.round(100 * r.filter(q => q.r >= k).length / n); console.log(m.padEnd(8), 'pasa la tela 1 a 12 (%):', Array.from({ length: 12 }, (_, k) => String(pas(k + 1)).padStart(3)).join(' ')); }
