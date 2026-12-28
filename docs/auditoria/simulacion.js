// Auditoría HILVANA · simulación propia del negocio, 36 meses, semilla fija.
//   node docs/auditoria/simulacion.js [corridas=5000] [--sensibilidad]
// No es una promesa: casi todos los supuestos son PROPIOS, con rango amplio. Los que tienen fuente lo dicen.
// Fuentes (consultadas el 26-dic-2026):
//  [TRM]   3.386,60 COP/USD, vigente 25–28 dic 2026 (Superfinanciera, vía teleantioquia.co y minuto30.com).
//  [SIC]   Tasas 2026: primera clase 1.347.500 (mipyme 970.000), adicional 673.500 (485.000) (adaletlegal.com, cardenasvega.com).
//  [eCPM]  Intersticial Latinoamérica ~1,3 (Android) a 2,2 USD (iOS); Norteamérica ~9–10 (blog.playio.co, con datos Appodeal Q4 2024).
//  [RET]   Mediana D1 20,8 %, D7 3,8 %, D30 0,8 % (GameAnalytics oct-2026, vía playsuper.ai).
//  [TIENDAS] 15 % Google Play y Apple (primer millón), 30 % Steam. Cuentas: Google 25 USD una vez, Steam 100, Apple 99 al año.
'use strict';
const args = process.argv.slice(2), N = +args.find(a => +a) || 5000, MESES = 36, TRM = 3386.6;
let estado = 20261226;
const r = () => { estado = (estado + 0x6D2B79F5) | 0; let t = Math.imul(estado ^ (estado >>> 15), estado | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// Rango amplio: log-uniforme entre a y b (no favorece el extremo alto)
const L = ([a, b]) => a * Math.pow(b / a, r()), U = ([a, b]) => a + (b - a) * r();

// Probabilidades: SUPUESTO PROPIO. Autor nuevo, sin público, sin presupuesto, marca sin probar, juego sin probar con personas.
const ESC = {
  'nadie lo promueve': { p: .60, por: 'No hay publicidad, prensa ni comunidad. Es lo que pasa con la mayoría de juegos nuevos.',
    movil: [5, 60], web: [10, 120], d1: [.10, .24], d30: [.004, .015], conv: [.001, .006], steam: [0, 4], promo: 0, horas: [4, 10], escuelas: [0, 0], caja: [0, 0], pico: [1, 1.2] },
  'realista': { p: .30, por: 'El autor publica 3 videos por semana varios meses y lleva el juego a algunos grupos y docentes.',
    movil: [60, 600], web: [100, 600], d1: [.18, .30], d30: [.008, .03], conv: [.003, .012], steam: [2, 25], promo: 40, horas: [15, 30], escuelas: [0, 6], caja: [0, 150], pico: [1, 2.5] },
  'bueno': { p: .09, por: 'Algún video o nota funciona y hay una comunidad pequeña que vuelve.',
    movil: [800, 4000], web: [600, 3000], d1: [.24, .34], d30: [.02, .05], conv: [.006, .018], steam: [15, 90], promo: 150, horas: [30, 60], escuelas: [3, 25], caja: [100, 700], pico: [2, 6] },
  'excepcional': { p: .01, por: 'Un creador grande lo adopta o la tienda lo destaca. No se puede planear.',
    movil: [6000, 30000], web: [4000, 20000], d1: [.28, .40], d30: [.03, .08], conv: [.008, .022], steam: [100, 600], promo: 400, horas: [60, 140], escuelas: [10, 60], caja: [500, 3000], pico: [3, 10] },
};
const PRECIO = 3, REGIONAL = [.6, .85], HORA_COP = [15000, 50000]; // SUPUESTO: valor de una hora del autor

function corrida(e, fijo = {}) {
  const v = (k, f) => k in fijo ? fijo[k] : f();
  const d1 = v('d1', () => U(e.d1)), d30 = v('d30', () => L(e.d30)), conv = v('conv', () => L(e.conv));
  const movil = v('movil', () => L(e.movil)), web = L(e.web), ecpm = v('ecpm', () => L([1.3, 6])), relleno = U([.6, .95]), reg = U(REGIONAL);
  // Niveles superados por instalación: depende de cuánta gente vuelve. SUPUESTO: 3 niveles el primer día, y quien vuelve sigue.
  const niveles = v('niveles', () => Math.min(100, 2 + d1 * U([8, 16]) + d30 * U([150, 500])));
  const anunPorInst = niveles * U([.5, .8]); // solo la parte que juega la campaña y ve el anuncio
  const realAds = U([0, 1]) < .5; // SUPUESTO: en 1 de cada 2 casos la red de anuncios llega a conectarse
  const inicioTienda = Math.round(U([3, 9])), steamOn = r() < (e.promo > 0 ? .5 : .2), inicioSteam = Math.round(U([9, 15]));
  const tienesCaja = !fijo.frugal && e.caja[1] > 0 && r() < .5, escuelasAno = U(e.escuelas), pico = U(e.pico), mesPico = Math.round(U([4, 20]));
  const horaCop = U(HORA_COP);
  const I = { anuncios: 0, todo: 0, objetos: 0, computador: 0, donaciones: 0, caja: 0, escuelas: 0, mazos: 0 };
  const C = { cuentas: 25, marca: 0, dominio: 0, comision: 0, publicidad: 0, caja: 0, impuestos: 0, horas: 0, equipo: 0 };
  let jugadores = 0, activos = 0;
  C.marca = e.promo > 0 && !fijo.frugal ? U([1940000, 2694500]) / TRM : 0; // 3 clases (9, 28, 41) solo si se toma en serio
  for (let m = 1; m <= MESES; m++) {
    const boost = (m === mesPico || m === mesPico + 1) ? pico : 1, edad = Math.pow(.97, Math.max(0, m - 12));
    const inst = m >= inicioTienda ? movil * boost * edad : 0, visit = web * boost * edad;
    jugadores += inst + visit; activos = activos * .55 + inst * d30 * 4;
    if (realAds) I.anuncios += inst * anunPorInst * relleno * ecpm / 1000 * .85;
    const compradores = inst * conv; const bruto = compradores * PRECIO * reg; I.todo += bruto; C.comision += bruto * .15;
    const obj = inst * conv * U([.2, .6]) * .75; I.objetos += obj; C.comision += obj * .15;
    I.donaciones += (inst + visit) * L([.0001, .001]) * 3;
    if (steamOn && m >= inicioSteam) { const cop = L([Math.max(.5, e.steam[0]), Math.max(1, e.steam[1])]) * (m === inicioSteam ? 4 : 1) * Math.pow(.95, m - inicioSteam); const b = cop * PRECIO * reg * .92; I.computador += b; C.comision += b * .30; }
    if (m >= 12 && m % 4 === 0) { const b = activos * U([.01, .05]) * 1.5; I.mazos += b; C.comision += b * .15; } // mazos nuevos a 1,5 USD
    if (m >= 8) { const n = escuelasAno / 12, b = n * U([20, 60]); I.escuelas += b; } // licencia escolar 20–60 USD al año
    if (tienesCaja && m >= 14 && m % 6 === 2) { const u = U(e.caja), precio = U([14, 22]), costo = U([6, 11]); const vend = u * U([.3, 1]); I.caja += vend * precio; C.caja += u * costo + vend * U([1.5, 4]); }
    C.dominio += 1; C.publicidad += fijo.frugal ? 0 : e.promo; C.horas += U(e.horas) * horaCop / TRM;
  }
  C.horas += U([60, 160]) * horaCop / TRM; // lanzamiento: cuentas, fichas, pruebas con gente
  if (steamOn) C.cuentas += 100;
  if (e.promo > 0 && !fijo.frugal && r() < .3) { C.cuentas += 99 * 2.5; C.equipo += U([300, 700]); } // iPhone: cuota y una Mac usada
  const ingresos = Object.values(I).reduce((a, b) => a + b, 0);
  const antes = ingresos - (C.cuentas + C.marca + C.dominio + C.comision + C.publicidad + C.caja + C.equipo);
  C.impuestos = Math.max(0, antes) * U([0, .2]); // SUPUESTO: renta e ICA de persona natural; confirmar con contador
  const netoCaja = antes - C.impuestos;
  return { jugadores, niveles, ...I, ingresos, costos: ingresos - netoCaja, netoCaja, horasUSD: C.horas, netoConHoras: netoCaja - C.horas };
}
const pct = (a, p) => a[Math.min(a.length - 1, Math.floor(p * a.length))];
const f = x => (Math.abs(x) < 10 ? x.toFixed(1) : Math.round(x).toLocaleString('es-CO'));
function resume(R, k) { const c = R.map(x => x[k]).sort((a, b) => a - b); return [.1, .5, .9].map(p => pct(c, p)); }
console.log('36 meses · ' + N + ' corridas por escenario · P10 / P50 / P90 · USD (COP a ' + TRM + ')');
const todas = [];
for (const [n, e] of Object.entries(ESC)) {
  const R = Array.from({ length: N }, () => corrida(e));
  for (let i = 0; i < Math.round(e.p * N); i++) todas.push(R[i]);
  console.log('\n' + n.toUpperCase() + ' · probabilidad ' + Math.round(e.p * 100) + ' % · ' + e.por);
  for (const k of ['jugadores', 'anuncios', 'todo', 'objetos', 'computador', 'donaciones', 'caja', 'escuelas', 'mazos', 'ingresos', 'costos', 'netoCaja', 'horasUSD', 'netoConHoras'])
    console.log('  ' + k.padEnd(13) + resume(R, k).map(f).join(' / '));
  console.log('  neto en COP  ' + resume(R, 'netoCaja').map(x => f(x * TRM)).join(' / '));
  console.log('  pierde plata (sin contar horas): ' + (100 * R.filter(x => x.netoCaja < 0).length / N).toFixed(0) + ' %');
}
console.log('\nMEZCLA por probabilidad: neto de caja ' + resume(todas, 'netoCaja').map(f).join(' / ') + ' · con horas ' + resume(todas, 'netoConHoras').map(f).join(' / ') +
  ' · pierde ' + (100 * todas.filter(x => x.netoCaja < 0).length / todas.length).toFixed(0) + ' %');

// Sensibilidad: en el escenario realista, cada supuesto en su extremo bajo y alto (lo demás igual, misma semilla).
const base = ESC.realista, medio = fijo => { estado = 7; return resume(Array.from({ length: N }, () => corrida(base, fijo)), 'netoCaja')[1]; };
const filas = [['instalaciones móviles/mes', 'movil', base.movil], ['retención día 30', 'd30', base.d30], ['retención día 1', 'd1', base.d1], ['compran «todo abierto»', 'conv', base.conv], ['eCPM', 'ecpm', [1.3, 6]]]
  .map(([n, k, [a, b]]) => ({ n, a, b, x: medio({ [k]: a }), y: medio({ [k]: b }) })).sort((p, q) => Math.abs(q.y - q.x) - Math.abs(p.y - p.x));
console.log('\nSENSIBILIDAD (mediana del neto en el escenario realista)');
for (const x of filas) console.log('  ' + x.n.padEnd(28) + 'con ' + x.a + ': ' + f(x.x) + '   con ' + x.b + ': ' + f(x.y));
// Cuántas instalaciones móviles al mes hacen falta para que la mediana no pierda (escenario realista)
for (const m of [100, 200, 400, 800, 1200, 1600, 2400, 3200, 4800, 6400]) { const n = medio({ movil: m }); if (n >= 0) { console.log('\nMediana sin pérdida desde unas ' + m + ' instalaciones móviles al mes (' + (m * 33).toLocaleString('es-CO') + ' instalaciones en 33 meses). Sin contar horas.'); break; } }

// Plan austero: sin publicidad pagada, sin caja física, sin iPhone y con la marca aplazada
console.log('\nPLAN AUSTERO (mismos escenarios, sin publicidad, caja, iPhone ni marca): neto P10 / P50 / P90 · % que pierde');
for (const [n, e] of Object.entries(ESC)) { estado = 99; const R = Array.from({ length: N }, () => corrida(e, { frugal: 1 })); console.log('  ' + n.padEnd(20) + resume(R, 'netoCaja').map(f).join(' / ') + ' · ' + (100 * R.filter(x => x.netoCaja < 0).length / N).toFixed(0) + ' %'); }
