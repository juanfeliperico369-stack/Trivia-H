// Simulación del negocio de HILVANA a 24 meses (Monte Carlo), con el modelo de la 3.0: gratis con un anuncio por nivel superado
// (100 por jugador como máximo), «todo abierto» por 3 USD, objetos sueltos, donaciones y la edición de pago en computador.
//   node tools/simular-lanzamiento.js [corridas=2000] [--json]
// Corregido en la 3.0 con la auditoría: menos instalaciones, marca a su precio real, gastar por etapas o de una, impuestos y horas aparte.
//   --gastar  paga marca, Steam, Epic, iPhone y promoción sin esperar a ver si la gente vuelve
// Son ESTIMACIONES para comparar caminos, no una promesa. Los supuestos se explican en docs/NEGOCIO.md.
'use strict';
const CORRIDAS = +process.argv.slice(2).find(a => +a) || 2000, MESES = 24;
function prng(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const r = prng(2512), U = ([a, b]) => a + (b - a) * r(), normal = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r());
// Niveles que supera quien instala: la mayoría prueba y se va; unos pocos terminan la campaña. Quien solo juega en grupo no ve anuncios.
function anunciosPorPersona(mediana, sigma, campana) { let s = 0; const N = 600; for (let i = 0; i < N; i++) if (r() < campana) s += Math.min(100, Math.floor(mediana * Math.exp(sigma * normal()))); return s / N; }
const ESC = {
  pesimista: { movil: [20, 90], niveles: [2, 4], sigma: 1.2, campana: [.5, .7], relleno: [.7, .85], ecpm: [1.2, 2.5], completo: [.0015, .004], cosm: [.0005, .002], dona: [.0001, .0004], steam: [0, 3], otras: [.1, .25], promo: 0, viral: [0, .04] },
  base: { movil: [60, 600], niveles: [4, 8], sigma: 1.3, campana: [.6, .8], relleno: [.75, .9], ecpm: [2, 4.5], completo: [.005, .012], cosm: [.002, .007], dona: [.0003, .001], steam: [3, 18], otras: [.15, .35], promo: 75, viral: [.05, .14] },
  optimista: { movil: [2500, 9000], niveles: [8, 14], sigma: 1.35, campana: [.65, .85], relleno: [.8, .95], ecpm: [3.5, 8], completo: [.01, .022], cosm: [.005, .015], dona: [.0006, .002], steam: [60, 300], otras: [.2, .4], promo: 250, viral: [.12, .24] }
};
const PRECIO = 3, TICKET = .75, DONA = 3, CEL = .15, STEAM = .30, OTRAS = .10, REGIONAL = .72, DEVOL = .08, IMPUESTO = .1, GASTA = process.argv.includes('--gastar'), HORAS = 6, HORA = 5; // comisiones y descuento medio por país
const INI = { play: 3, steam: 7, otras: 9, ios: 10 }; // meses desde que se abre la página oficial
function corrida(e) {
  const m0 = U(e.movil), ads = anunciosPorPersona(U(e.niveles), e.sigma, U(e.campana)), rell = U(e.relleno), ecpm = U(e.ecpm), comp = U(e.completo), cosm = U(e.cosm), dona = U(e.dona), st = U(e.steam), otras = U(e.otras), viral = U(e.viral);
  let jug = 0, iA = 0, iC = 0, iS = 0, iD = 0, iP = 0, cop = 0, costos = GASTA ? 685 : 0, base = 0; const mes = [];
  for (let m = 1; m <= MESES; m++) {
    if (!GASTA) { INI.steam = INI.otras = INI.ios = 99; }
    const web = m0 * .45 * (1 + viral * 2) * Math.pow(.985, m - 1), estreno = i => m === i ? 1.8 : m === i + 1 ? 1.3 : Math.pow(.975, Math.max(0, m - i - 1));
    const play = m >= INI.play ? m0 * estreno(INI.play) + base * viral * .1 : 0, ios = m >= INI.ios ? m0 * .22 * estreno(INI.ios) : 0, cel = play + ios;
    base = base * .82 + cel; jug += web + cel;
    const paga = cel ? (play + ios * 2) / cel : 1; // en iPhone el anuncio paga alrededor del doble
    const a = cel * (1 - comp) * ads * rell * ecpm * paga / 1000, c = cel * comp * PRECIO * REGIONAL * (1 - CEL), s = cel * cosm * 1.6 * TICKET * (1 - CEL), d = (web * .92 + cel * (1 - CEL)) * dona * DONA;
    const uS = m >= INI.steam ? st * (m === INI.steam ? 4 : m === INI.steam + 1 ? 1.8 : 1) * Math.pow(.97, m - INI.steam) : 0, uO = m >= INI.otras ? st * otras : 0, p = (uS * (1 - STEAM) + uO * (1 - OTRAS)) * PRECIO * REGIONAL * (1 - DEVOL);
    cop += uS + uO; iA += a; iC += c; iS += s; iD += d; iP += p; mes.push(a + c + s + d + p);
    costos += (GASTA ? e.promo : 0) + 1.5 + (m === 2 ? 25 : 0) + (GASTA ? (m === 5 || m === 8 ? 100 : 0) + (m === 9 || m === 21 ? 99 : 0) : 0);
  }
  const ing = mes.reduce((x, y) => x + y, 0);
  return { jugadores: jug, anunciosPers: ads, anuncios: iA, completo: iC, objetos: iS, donaciones: iD, computador: iP, copias: cop, ano1: mes.slice(0, 12).reduce((x, y) => x + y, 0), ingresos: ing, costos, impuestos: ing * IMPUESTO, neto: ing * (1 - IMPUESTO) - costos, conHoras: ing * (1 - IMPUESTO) - costos - HORAS * 4.3 * MESES * HORA };
}
const pct = (a, p) => a[Math.min(a.length - 1, Math.floor(p * a.length))], salida = {};
for (const [n, e] of Object.entries(ESC)) { const R = Array.from({ length: CORRIDAS }, () => corrida(e)); salida[n] = {}; Object.keys(R[0]).forEach(k => { const c = R.map(x => x[k]).sort((a, b) => a - b); salida[n][k] = [.1, .5, .9].map(p => pct(c, p)); }); salida[n].pierde = [R.filter(x => x.neto < 0).length / R.length * 100]; }
if (process.argv.includes('--json')) { console.log(JSON.stringify(salida)); process.exit(0); }
const f = x => Math.abs(x) < 100 ? x.toFixed(1).replace('.', ',') : Math.round(x).toLocaleString('es-CO');
console.log('USD en 24 meses · P10 / P50 / P90 · ' + CORRIDAS + ' corridas por escenario · ' + (GASTA ? 'gastando de una' : 'por etapas: solo la página y Google Play'));
for (const [n, s] of Object.entries(salida)) { console.log('\n' + n.toUpperCase()); Object.keys(s).forEach(k => console.log('  ' + k.padEnd(13) + s[k].map(f).join(' / '))); }
