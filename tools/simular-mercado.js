// HILVANA · simulación de 12 meses (Monte Carlo, 3.000 corridas por escenario, semilla fija para repetirla).
//   node tools/simular-mercado.js
// Son ESTIMACIONES para decidir estrategia, no promesas. Cambia los rangos de ESC y vuelve a correrla.
'use strict';
let semilla = 20261222;
const azar = () => (semilla = (semilla * 1664525 + 1013904223) >>> 0) / 4294967296;
const r = (a, b) => a + (b - a) * azar();
// Rangos por escenario: [mínimo, máximo]
const ESC = {
  pesimista: { nuevos: [150, 400], difusion: [0.02, 0.06], ret: [0.04, 0.08], pago: [0.005, 0.012], mazo: [0.002, 0.006], kit: [0, 5], caja: [5, 20], cajaDesde: 9 },
  base: { nuevos: [600, 1500], difusion: [0.06, 0.12], ret: [0.08, 0.14], pago: [0.012, 0.025], mazo: [0.006, 0.015], kit: [5, 25], caja: [40, 120], cajaDesde: 7 },
  optimista: { nuevos: [2500, 6000], difusion: [0.12, 0.2], ret: [0.12, 0.2], pago: [0.02, 0.04], mazo: [0.012, 0.03], kit: [25, 80], caja: [250, 700], cajaDesde: 6 }
};
// Precios netos (USD) después de comisiones y costos
const NETO = {
  edicion: 2.99 * 0.85,          // edición completa en Google Play (comisión del 15 %)
  mazo: 1.49 * 0.85,             // cada mazo temático
  kit: 6 * 0.9,                  // kit para docentes en PDF (plataforma de venta ~10 %)
  caja: 20 - 8 - 3               // caja física: precio 20, costo de fabricación 8, envío y plataforma 3
};
const COSTOS_FIJOS = 25 + 1000;  // cuenta de Google Play + marca en la SIC en 3 clases (aprox.)
function corrida(e) {
  const p = {}; for (const k of ['nuevos', 'difusion', 'ret', 'pago', 'mazo', 'kit', 'caja']) p[k] = r(e[k][0], e[k][1]);
  let usuarios = 0, activos = 0, ing = { edicion: 0, mazo: 0, kit: 0, caja: 0 };
  for (let m = 1; m <= 12; m++) {
    const nuevos = p.nuevos * (m <= 2 ? 0.5 : 1) + activos * p.difusion * 4; // cada grupo activo muestra el juego a ~4 personas
    usuarios += nuevos; activos = activos * (0.6 + p.ret) + nuevos * p.ret; // retención mensual
    ing.edicion += nuevos * p.pago * NETO.edicion;
    ing.mazo += (nuevos * p.mazo + activos * p.mazo * 0.3) * NETO.mazo;
    ing.kit += (m >= 3 ? p.kit : 0) * NETO.kit;
    ing.caja += (m >= e.cajaDesde ? p.caja : 0) * NETO.caja;
  }
  const total = ing.edicion + ing.mazo + ing.kit + ing.caja;
  return { usuarios, activos, ing, total, neto: total - COSTOS_FIJOS };
}
const pct = (a, q) => a[Math.min(a.length - 1, Math.floor(q * a.length))];
const f = n => Math.round(n).toLocaleString('es-CO');
console.log('| Escenario | Usuarios 12 meses (P10 / P50 / P90) | Grupos activos mes 12 (P50) | Ingresos 12 meses USD (P10 / P50 / P90) | Neto tras costos fijos (P50) | Desglose P50: edición · mazos · kit · caja |');
console.log('|---|---|---|---|---|---|');
for (const k of Object.keys(ESC)) {
  const C = Array.from({ length: 3000 }, () => corrida(ESC[k]));
  const by = key => C.map(key).sort((a, b) => a - b);
  const u = by(c => c.usuarios), t = by(c => c.total), a = by(c => c.activos);
  const med = C.slice().sort((x, y) => x.total - y.total)[1500];
  console.log('| ' + k + ' | ' + [0.1, 0.5, 0.9].map(q => f(pct(u, q))).join(' / ') + ' | ' + f(pct(a, 0.5)) + ' | ' + [0.1, 0.5, 0.9].map(q => f(pct(t, q))).join(' / ') +
    ' | ' + f(med.neto) + ' | ' + ['edicion', 'mazo', 'kit', 'caja'].map(x => f(med.ing[x])).join(' · ') + ' |');
}
