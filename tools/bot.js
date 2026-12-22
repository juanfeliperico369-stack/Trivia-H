// HILVANA · bot de partidas: juega N partidas de cada modo, con y sin cartas especiales, en Chromium.
//   node tools/bot.js [partidas=200]
// Comprueba que cada partida termina sin errores y que las cartas especiales no alargan la partida más de un 20 %.
// También revisa a 360 × 640 y 412 × 860 que ninguna pantalla se desborde a lo ancho.
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const N = +process.argv[2] || 200;
const URL = 'file://' + path.join(__dirname, '..', 'juego', 'index.html');

(async () => {
  const nav = await chromium.launch();
  const pag = await nav.newPage({ viewport: { width: 360, height: 640 } });
  const errores = [];
  pag.on('pageerror', e => errores.push(e.message));
  pag.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  await pag.goto(URL);
  const res = await pag.evaluate(N => {
    const { ACC, MODOS } = window.Historias, H = window.Historias, OPC = Object.keys(window.HILVANA_ESP.OPCIONES);
    const b = (v, i, x) => ({ dataset: { v, i, x }, textContent: '', closest: () => null });
    const ancho = () => document.documentElement.scrollWidth > innerWidth + 1;
    let desborde = 0, comodines = 0, especiales = 0;
    function partida(modo, esp) {
      ACC.modo(b(modo)); window.localStorage.clear();
      for (const k of OPC) {
        const on = !!document.querySelector('[data-a="esp"][data-v="' + k + '"].on');
        if (on !== esp) ACC.esp(b(k));
      }
      ACC.empezar();
      let turnos = 0;
      while (H.S && turnos < 2000) {
        const S = H.S;
        ACC.ver(); turnos++;
        if (S.esp || S.reto) especiales++;
        if (ancho()) desborde++;
        if (S.esp === 'comodin' && Math.random() < 0.5) { ACC.cambiar(b('', 0)); comodines++; }
        ACC.termine();
        if (ancho()) desborde++;
        const r = Math.random();
        let v = r < 0.5 ? 'si' : r < 0.7 ? (S.M.cadena ? 'si' : 'medio') : 'no';
        const x = v === 'si' && (S.reto || (S.esp && S.esp !== 'comodin')) && Math.random() < 0.5 ? '1' : '';
        ACC.voto(b(v, '', x));
        if (Math.random() < 0.02 && H.S && H.S.prev) { ACC.deshacer(); ACC.voto(b(v, '', x)); }
        if (document.querySelector('[data-a="compartir"]')) break; // pantalla final
      }
      if (turnos >= 2000) throw new Error('Partida sin fin en ' + modo);
      ACC.inicio();
      return turnos;
    }
    const out = {};
    for (const modo of Object.keys(MODOS)) {
      const t = { sin: 0, con: 0 };
      for (let i = 0; i < N; i++) { t.sin += partida(modo, false); t.con += partida(modo, true); }
      out[modo] = { sin: +(t.sin / N).toFixed(1), con: +(t.con / N).toFixed(1), extra: Math.round((t.con / t.sin - 1) * 100) };
    }
    return { out, desborde, comodines, especiales };
  }, N);
  // pantallas a 412 × 860
  await pag.setViewportSize({ width: 412, height: 860 });
  await pag.evaluate(() => { const { ACC } = window.Historias; ACC.inicio(); ACC.empezar(); ACC.ver(); });
  const ancho412 = await pag.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  await nav.close();
  let mal = errores.length > 0 || res.desborde > 0 || ancho412;
  console.log('Partidas por modo y caso: ' + N + ' · cartas especiales vistas: ' + res.especiales + ' · comodines usados: ' + res.comodines);
  for (const [m, r] of Object.entries(res.out)) {
    const ok = r.extra <= 20; if (!ok) mal = true;
    console.log((ok ? '✅ ' : '❌ ') + m.padEnd(15) + 'turnos sin especiales ' + String(r.sin).padStart(5) + ' · con ' + String(r.con).padStart(5) + ' · ' + (r.extra >= 0 ? '+' : '') + r.extra + ' %');
  }
  console.log((res.desborde || ancho412 ? '❌' : '✅') + ' desborde a lo ancho: ' + res.desborde + ' (360 px), ' + (ancho412 ? 'sí' : 'no') + ' (412 px)');
  console.log((errores.length ? '❌' : '✅') + ' errores de consola: ' + errores.length + (errores.length ? '\n  ' + errores.slice(0, 5).join('\n  ') : ''));
  process.exit(mal ? 1 : 0);
})();
