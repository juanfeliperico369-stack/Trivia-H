#!/usr/bin/env node
/* HILVANA · Material para las tiendas, tomado del juego de verdad: node tools/capturas.js [idioma]  → dist/tienda/<idioma>/
 * 8 capturas de celular (1080 × 2160) y la portada de Google Play (1024 × 500). Necesita Playwright. */
const path = require('path'), fs = require('fs'), R = path.join(__dirname, '..'), L = process.argv[2] || 'es', D = path.join(R, 'dist/tienda', L), URL = 'file://' + path.join(R, 'juego/index.html');
const cose = n => { const m = Hilos.resolver(Solo.J.v, Solo.J.cad.slice()).mejor.cad; for (const x of m.slice(Solo.J.cad.length, n)) document.querySelector('[data-a=pone][data-v="' + x + '"]').click(); };
const V = [['portada', () => {}], ['mapa', () => { HV.ACC.campana(); HV.ACC.tomo({ dataset: { v: 4 } }); }], ['coser', () => Solo.empezar(12), () => 0, cose],
  ['resultado', () => Solo.empezar(12), () => { for (let q = 0; q < 3; q++) { const m = Hilos.resolver(Solo.J.v, Solo.J.cad.slice()).mejor.cad; for (const x of m.slice(Solo.J.cad.length)) { const b = document.querySelector('[data-a=pone][data-v="' + x + '"]'); if (b) b.click(); } HV.ACC.cierraV(); } }],
  ['duelo', () => Solo.empezar(20)], ['historia', () => { HV.ACC.campana(); HV.ACC.tomo({ dataset: { v: 6 } }); document.querySelector('[data-a=releer]').click(); document.querySelector('[data-a=sigueP], .pie .hilo').click(); }], ['grupo', () => HV.ACC.mesa()], ['coleccion', () => { HV.ACC.coleccion(); document.querySelectorAll('.tabs button')[3].click(); }]];
(async () => {
  fs.mkdirSync(D, { recursive: true }); const n = await require('playwright').chromium.launch(), cx = await n.newContext({ viewport: { width: 360, height: 720 }, deviceScaleFactor: 3, locale: L }); await cx.addInitScript(() => { const F = Date; window.Date = class extends F { constructor(...a) { super(...(a.length ? a : [2027, 2, 3, 15])); } }; }); // un día cualquiera, sin frases de fecha
   let k = 0;
  for (const [nom, f, g, h] of V) { const p = await cx.newPage(); await p.goto(URL); await p.waitForSelector('.tapa .vin'); await p.evaluate(f); await p.waitForTimeout(350); if (g) await p.evaluate(g); if (h) await p.evaluate(h, 4); await p.waitForTimeout(1300); await p.screenshot({ path: path.join(D, ++k + '-' + nom + '.png') }); await p.close(); }
  const c2 = await n.newContext({ viewport: { width: 1024, height: 500 }, bypassCSP: true }), p = await c2.newPage(); await p.goto(URL); await p.waitForSelector('.tapa .vin');
  await p.evaluate(() => { const E = Escenas; document.body.innerHTML = E.telas + '<div style="position:relative;width:1024px;height:500px;overflow:hidden">' + E.escena(43, 1024, 500, 1) + '<svg style="position:absolute;inset:0" viewBox="0 0 1024 500">' + E.figura(0, 40, 205, 1.75) + E.figura('P', 745, 190, 1.85) + E.figura(1, 420, 262, 1.4) + '</svg><div style="position:absolute;left:182px;top:16px;width:660px">' + E.logo('x') + '</div></div>'; document.querySelector('.x').style.color = '#c62f2b'; });
  await p.screenshot({ path: path.join(D, 'portada-1024x500.png') }); await n.close(); console.log('dist/tienda/' + L + ': ' + fs.readdirSync(D).length + ' imágenes');
})();
