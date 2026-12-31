// HILVANA · bot de partidas, en Chromium y con los botones de verdad:
//   node tools/bot.js [campana|gente|secretos|arreglos|luz|controles|telar|idiomas] [partidas=6]   (sin nombre corre las ocho; por separado se pueden correr a la vez)
// 1. La campaña entera desde cero, como en las tiendas: 100 niveles, duelos, historia, objetos, anuncios (con una red de mentira: 100 como máximo) y guardado.
// 2. Los modos en grupo: N partidas de cada uno, con y sin cartas especiales.
// 3. Los 10 idiomas en celular chico, celular, celular acostado y computador, y con letra grande: nada se desborda y los botones miden 44 px o más.
// 5. La luz: prende con WebGL2, alumbra las viñetas y las cartas, se apaga en Ajustes y vuelve el dibujo, y sin WebGL2 el juego sigue igual.
// 6. Los controles: hilvanar con el dedo, devolverse, dejarlo quieto, llevar la carta en el duelo, teclado y control de juegos.
// 7. El telar: partidas enteras, el guardado, el cambio de cartas y los remiendos; y la Polilla infiltrada en grupo.
// 4. Los arreglos de la auditoría: reloj en pausa, dos pestañas, dispositivo lleno, letra grande, celular acostado, teclado y versión de la página.
'use strict';
const path = require('path'), { chromium } = require('playwright');
const QUE = process.argv.slice(2).find(a => /^[a-z]/.test(a)), va = q => !QUE || QUE === q, N = +process.argv.slice(2).find(a => +a) || 6, URL = 'file://' + path.join(__dirname, '..', 'juego', 'index.html');
let mal = 0; const dice = (ok, t) => { if (!ok) mal++; console.log((ok ? '✅ ' : '❌ ') + t); };

(async () => {
  const nav = await chromium.launch(), errores = [];
  async function abrir(canal, w, h, antes) {
    const cx = await nav.newContext({ viewport: { width: w, height: h }, locale: 'es-CO' }), p = await cx.newPage();
    p.on('pageerror', e => errores.push(e.message)); p.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
    await p.addInitScript(([c, a]) => { window.HILVANA_CANAL = c; window.HILVANA_RAPIDO = true; if (a && !localStorage.length) for (const k in a) localStorage.setItem(k, a[k]); }, [canal, antes || null]);
    await p.goto(URL); return p;
  }
  let p; // 1. Campaña desde cero
  if (va('campana')) {
  p = await abrir('play', 412, 860);
  await p.evaluate(() => { window.redes = 0; window.HilvanaPuente = { anuncio: f => { window.redes++; f(); } }; });
  const c = await p.evaluate(async () => {
    const q = s => document.querySelector(s), toca = s => { const b = q(s); if (!b) return false; b.click(); return true; }, espera = ms => new Promise(r => setTimeout(r, ms)), out = { niveles: 0, pausas: 0, duelos: 0, repite: 0, lecturas: 0, ancho: 0 }, C = window.Coleccion, S = window.Solo;
    const ancho = () => { if (document.documentElement.scrollWidth > innerWidth + 1) out.ancho++; };
    out.alEmpezar = C.CAMINO.filter(o => C.tiene(o.tipo, o.id)).length; out.cerrado = !C.abierto(5);
    for (let n = 1; n <= 100; n++) {
      if (!C.abierto(n)) throw new Error('El nivel ' + n + ' no abrió'); S.empezar(n);
      if (Hilos.NIVELES[n - 1].tipo === 'duelo') {
        out.duelos++; for (let k = 0; k < 4000 && !q('[data-a=sigueN]'); k++) {
          const D = S.D; if (D && D.yo) { const c = Hilos.piensa(D.cad[D.cad.length - 1], D.mano, D.suya, D.corte, 7, Math.random); if (c >= 0) toca('[data-a=poneD][data-v="' + c + '"]'); else if (toca('[data-a=otraM]:not([disabled])')) out.cambios = (out.cambios || 0) + 1; }
          else if (q('.velo [data-a=jugar]')) { out.repite++; toca('.velo [data-a=jugar]'); } await espera(12);
        }
      } else for (let v = 0; v < 3; v++) {
        const m = Hilos.resolver(S.J.v, S.J.cad.slice()).mejor.cad; ancho();
        for (const x of m.slice(S.J.cad.length)) if (x !== S.J.v.fin) toca('[data-a=pone][data-v="' + x + '"]');
        if (q('#cierra').disabled) throw new Error('No deja cerrar el nivel ' + n + ' viñeta ' + (v + 1)); toca('#cierra');
      }
      if (!q('[data-a=sigueN]')) throw new Error('El nivel ' + n + ' no terminó'); ancho(); out.niveles++; toca('[data-a=sigueN]');
      for (let k = 0; k < 40; k++) { if (q('.pausa')) { out.pausas++; ancho(); toca('[data-a=sigueA]'); } else if (q('#sigue')) { if (!k) out.lecturas++; toca('#sigue'); } else if (q('[data-a=elige]')) { out.elige = (out.elige || 0) + 1; ancho(); toca('[data-a=elige][data-v="' + (out.elige % 2) + '"]'); } else if (q('[data-a=decide]')) { ancho(); toca('[data-a=decide][data-v="2"]'); } else if (q('[data-a=sigueA]')) toca('[data-a=sigueA]'); else break; }
    }
    // Tomo 11, con las tres voces: las cinco noches, y al terminar se lee el cuento completo
    out.noches = 0; for (const f of [2, 0, 1]) {
      C.P.final = f; C.P.noches = 0; HV.ACC.noches(); if (q('[data-a=noche][data-v="1"]:not([disabled])')) throw new Error('La noche 2 abrió antes de tiempo');
      for (let k = 0; k < 5; k++) {
        if (!toca('.niv[data-v="' + k + '"]')) throw new Error('No abrió la noche ' + (k + 1)); for (let i = 0; i < 9 && q('#sigue'); i++) toca('#sigue');
        const m = Hilos.resolver(S.J.v, S.J.cad.slice()).mejor.cad; ancho(); for (const x of m.slice(S.J.cad.length)) if (x !== S.J.v.fin) toca('[data-a=pone][data-v="' + x + '"]');
        if (q('#cierra').disabled) throw new Error('No deja cerrar la noche ' + (k + 1)); toca('#cierra'); ancho(); toca('[data-a=sigueC]'); for (let i = 0; i < 9 && q('#sigue'); i++) toca('#sigue'); if (C.P.noches === k + 1) out.noches++;
      }
      ancho(); out.cuento = toca('[data-a=cuento]') && !!q('#sigue'); for (let i = 0; i < 12 && q('#sigue'); i++) toca('#sigue'); out.vuelve = !!q('[data-a=cuento]');
    } C.P.final = 2; C.guardar(); out.dec = Object.keys(C.P.dec).join();
    S.empezar(1); for (let v = 0; v < 3; v++) { for (const x of Hilos.resolver(S.J.v, []).mejor.cad) toca('[data-a=pone][data-v="' + x + '"]'); toca('#cierra'); } toca('[data-a=sigueN]'); out.pausaRepetida = window.redes > 100; out.redes = window.redes; window.HilvanaPuente = null; out.sinRed = [1, 5, 10, 100].map(n => { C.P.anuncios = 0; return C.tocaAnuncio(n) ? 1 : 0; }).join('');
    out.objetos = C.CAMINO.filter(o => C.tiene(o.tipo, o.id)).length; out.estrellas = C.estrellas(); out.final = C.P.final; out.rango = C.P.rango; out.carretes = C.P.carretes; return out;
  });
  dice(c.niveles === 100, 'campaña: ' + c.niveles + ' niveles superados desde cero, ' + c.duelos + ' duelos (' + c.repite + ' repetidos), ★ ' + c.estrellas + '/300, rango ' + (c.rango + 1));
  dice(c.alEmpezar === 0 && c.cerrado && c.objetos === 100, 'objetos: ' + c.alEmpezar + ' al empezar y ' + c.objetos + ' al terminar, sin pagar');
  dice(c.redes === 100 && !c.pausas && c.sinRed === '0011', 'anuncios: ' + c.redes + ', uno por nivel con la red conectada; sin red, la pausa del juego sale solo al cerrar cada tomo');
  dice(c.elige === 3 && c.dec === '2,5,8' && c.noches === 15 && c.cuento && c.vuelve, 'historia: ' + c.elige + ' decisiones y el tomo 11, ' + c.noches + ' noches (5 con cada final)');
  await p.reload(); const g = await p.evaluate(() => ({ e: Coleccion.estrellas(), o: Coleccion.CAMINO.filter(o => Coleccion.tiene(o.tipo, o.id)).length, f: Coleccion.P.final, d: Object.keys(Coleccion.P.dec).join(), nn: Coleccion.P.noches }));
  dice(g.e === c.estrellas && g.o === 100 && g.f === 2 && g.d === '2,5,8' && g.nn === 5, 'la partida sigue ahí al volver a abrir'); dice(!c.ancho, 'campaña sin desbordes'); await p.context().close();
  // Canales y guardado de la 1.x
  p = await abrir('web', 412, 860, { 'hilvana.v1': JSON.stringify({ modo: 'cadena', tiempo: 30, meta: 15, contexto: 'ambos', jugadores: ['Ana', 'Beto'], esp: ['giro'], guia: false }) });
  const cuantos = () => Coleccion.CAMINO.filter(o => Coleccion.tiene(o.tipo, o.id)).length;
  dice(await p.evaluate(() => Historias.CFG.modo === 'cadena' && Historias.CFG.jugadores.join() === 'Ana,Beto'), 'la configuración de la 1.x se conserva');
  const w0 = await p.evaluate(cuantos); await p.click('[data-a=ajustes]'); await p.click('[data-a=abreTodo]'); const w1 = await p.evaluate(cuantos); await p.reload(); dice(w0 === 0 && w1 === 100 && await p.evaluate(cuantos) === 100, 'página oficial: se gana jugando, o «Abrir todo gratis» abre los 100 y así queda'); await p.context().close();
  p = await abrir('web', 412, 860, { 'hilvana.progreso': JSON.stringify({ v: 1, camp: { 1: 3 }, equipo: { hilo: 'oro' } }) }); dice(await p.evaluate(cuantos) === 100 && await p.evaluate(() => Coleccion.puesto('hilo') === 'oro'), 'quien ya jugaba en la página no pierde nada'); await p.context().close();
  p = await abrir('pago', 412, 860); dice(await p.evaluate(() => Coleccion.abierto(100) && !Coleccion.tocaAnuncio()), 'edición de pago: todo abierto y sin anuncios'); await p.context().close();
  }
  // 2. Con tu gente
  if (va('gente')) {
  p = await abrir('play', 360, 640);
  const r = await p.evaluate(N => {
    const { MODOS } = Historias, A = HV.ACC, b = o => ({ dataset: o, classList: { add() {}, remove() {} }, closest: () => null }), out = {}, OPC = Object.keys(HILVANA_ESP.OPCIONES); let ancho = 0;
    const jugar = (modo, esp) => {
      A.mesa(); A.mModo(b({ v: modo })); A.mContexto(b({ v: 'azar' })); if (modo !== 'rapido') for (const k of OPC) if ((Historias.CFG.esp.indexOf(k) >= 0) !== esp) A.mEsp(b({ v: k })); A.mEmpezar(); let t = 0;
      while (!document.querySelector('.final') && t < 2000) {
        t++; A.mVer(); if (document.documentElement.scrollWidth > innerWidth + 1) ancho++; if (Historias.S.esp === 'comodin') A.mCambiar(b({ i: 0 })); A.mContar(); A.mTermine(); if (document.documentElement.scrollWidth > innerWidth + 1) ancho++;
        const v = Math.random(); A.mVoto(b({ v: v < .5 ? 'si' : v < .7 && !MODOS[modo].cadena ? 'medio' : v < .7 ? 'si' : 'no' })); if (t % 9 === 0 && Historias.S.prev && !document.querySelector('.final')) { A.mDeshacer(); A.mVoto(b({ v: 'si' })); }
      } if (t >= 2000) throw new Error('Partida sin fin en ' + modo); return t;
    };
    for (const m of Object.keys(MODOS).filter(m => !MODOS[m].infil)) { let a = 0, e = 0; for (let i = 0; i < N; i++) { a += jugar(m, false); e += jugar(m, true); } out[m] = [(a / N).toFixed(0), (e / N).toFixed(0)]; } return { out, ancho };
  }, N);
  dice(!r.ancho, 'con tu gente: ' + Object.entries(r.out).map(x => x[0] + ' ' + x[1].join('/')).join(', ') + ' turnos por partida (sin/con especiales)'); await p.context().close();
  }
  // Las puntadas secretas, con los botones de verdad, y el mazo del barrio encendido y apagado
  if (va('secretos')) {
  p = await abrir('play', 360, 640);
  const s = await p.evaluate(async () => {
    const q = x => document.querySelector(x), A = HV.ACC, S = Secretos, out = {}, b = o => ({ dataset: o, classList: { add() {}, remove() {} }, closest: () => null }), nombres = HISTORIAS.cartas.map(c => c[2]);
    const reparte = () => { const v = new Set(), pr = new Set(); for (let k = 0; k < 1000; k++) { if (k % 12 === 0) { A.mesa(); A.mEmpezar(); } pr.add(Historias.S.prop); A.mVer(); Historias.S.mias.forEach(c => v.add(c[2])); if (Historias.S.mias.some(c => c[2] === 'La Polilla')) out.pinta = !!q('.carta svg'); A.mTermine(); A.mVoto(b({ v: 'no' })); } return [nombres.slice(50).filter(n => v.has(n)).length, v.has('La Polilla'), v.size, HISTORIAS.propositos.slice(100).filter(x => pr.has(x)).length]; };
    out.cero = S.tiene('polilla') || !!q('.secreto') && S.total === 0; out.con = reparte(); A.mesa(); A.mBarrio(b({})); out.sin = reparte(); A.mesa(); A.mBarrio(b({}));
    Solo.inicio(); for (let k = 0; k < 7; k++) q('.tapa .logo').dispatchEvent(new MouseEvent('click', { bubbles: true })); out.polilla = S.tiene('polilla'); out.luego = reparte();
    Solo.inicio(); for (let k = 0; k < 5; k++) q('.ficha .retrato').dispatchEvent(new MouseEvent('click', { bubbles: true })); out.cosquillas = S.tiene('cosquillas');
    out.noche = S.lema(new Date(2027, 2, 3, 0, 20))[0]; out.dia = S.lema(new Date(2027, 2, 3, 15)); out.fechas = [[11, 7], [9, 31], [11, 28]].map(f => S.lema(new Date(2027, f[0], f[1], 15))[0]).join();
    A.mesa(); Historias.CFG.jugadores[0] = 'La Polilla'; A.mEmpezar(); out.invitada = S.tiene('invitada');
    A.infinito(); for (let k = 0; k < 42; k++) { const D = Solo.D, u = D.cad[D.cad.length - 1], c = D.mano.find(x => Hilos.puntada(D.run, u, x, D.corte)); q('[data-a=poneD][data-v="' + c + '"]').click(); } out.respuesta = S.tiene('respuesta'); return out;
  });
  dice(!s.cero && s.con[0] === 12 && !s.con[1] && s.con[3] === 12, 'mazo del barrio: salen sus ' + s.con[0] + ' cartas y sus ' + s.con[3] + ' propósitos'); dice(s.sin[0] === 0 && s.sin[2] === 50 && s.sin[3] === 0, 'apagado: solo las 50 de siempre');
  dice(s.polilla && s.luego[1] && s.pinta, 'siete toques: la Polilla entra al mazo y se dibuja'); dice(s.cosquillas && s.invitada && s.respuesta && s.noche === 'medianoche' && !s.dia && s.fechas === 'fecha,fecha,fecha', 'las demás puntadas secretas se encuentran');
  await p.reload(); dice(await p.evaluate(() => Secretos.tiene('respuesta') && !!document.querySelector('.secreto') && Historias.CFG.barrio), 'los secretos siguen ahí al volver a abrir'); await p.context().close();
  }
  // 4. Lo que halló la auditoría de la 2.2.0
  if (va('arreglos')) {
  const espera = ms => new Promise(f => setTimeout(f, ms)), seg = q => q.evaluate(() => +document.querySelector('#seg').textContent), F = '[data-a=fuera]', hay = (q, s) => q.evaluate(x => !!document.querySelector(x), s);
  p = await abrir('web', 360, 740);
  for (const [n, f] of [['duelo', () => Solo.empezar(10)], ['Hilo infinito', () => HV.ACC.infinito()], ['nivel con reloj', () => Solo.empezar(6)]]) {
    await p.evaluate(f); await p.click('.vuelve'); const a = await seg(p); await espera(2500); const b = await seg(p); await p.click('.velo [data-a=cerrar]'); await espera(2300); const c = await seg(p);
    dice(a === b && c < b, n + ': con «¿Dejar la partida?» el reloj se detiene (' + a + '→' + b + ') y luego sigue (' + c + ')'); await p.click('.vuelve'); await p.click(F);
  }
  await p.evaluate(() => { Coleccion.nivel(1, 3); }); dice(await p.evaluate(() => !Coleccion.tocaAnuncio()), 'página y APK de la página: sin pausas entre niveles');
  const p2 = await p.context().newPage(); await p2.addInitScript(() => { window.HILVANA_CANAL = 'web'; }); await p2.goto(URL); // B se abre con el nivel 1; A gana el 2; B guarda después
  await p.evaluate(() => { Coleccion.nivel(2, 3); }); await espera(300); await p2.evaluate(() => { Coleccion.sumar(0, 1); }); await p.reload();
  dice(await p.evaluate(() => Coleccion.P.camp[1] === 3 && Coleccion.P.camp[2] === 3), 'dos pestañas: ninguna borra el avance de la otra'); await p2.close();
  // Sin salida: se cose a ciegas hasta trabarse y el juego tiene que avisar solo
  const traba = await p.evaluate(async () => {
    for (let n = 1; n <= 40; n++) { if (Hilos.NIVELES[n - 1].tipo !== 'largo') continue; const v = Hilos.vineta(n, 0); let mala = null; (function anda(c) { if (mala) return; const s = v.mano.filter(x => c.indexOf(x) < 0 && !Hilos.impide(v, c, x)); if (!s.length) { if (!Hilos.cumple(v, c)) mala = c; return; } s.forEach(x => anda(c.concat(x))); })([]);
      if (mala) { Solo.empezar(n); mala.forEach(x => document.querySelector('[data-a=pone][data-v="' + x + '"]').click()); await new Promise(f => setTimeout(f, 1800)); return document.querySelector('[data-a=descose]').classList.contains('late') && document.querySelector('#aviso').classList.contains('on'); } } return false;
  }); dice(traba, 'sin jugadas: el juego señala «Descoser»');
  await p.evaluate(() => Solo.empezar(1)); const buena = await p.evaluate(() => Hilos.resolver(Solo.J.v, []).mejor.cad); await p.focus('[data-a=pone][data-v="' + buena[0] + '"]'); await p.keyboard.press('Enter'); await p.focus('[data-a=pone][data-v="' + buena[1] + '"]'); await p.keyboard.press('Enter');
  dice(await p.evaluate(() => document.activeElement.dataset.a === 'pone' && /\d/.test(document.querySelector('#voz').textContent)), 'teclado y lector: el foco sigue en la mano y se anuncia la jugada');
  dice(await p.evaluate(() => [...document.querySelectorAll('#mano .tipo')].every(e => e.textContent && parseFloat(getComputedStyle(e).fontSize) >= 11)), 'el tipo de cada carta está escrito');
  dice(await p.evaluate(() => { const t = () => [...document.querySelectorAll('#app *')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())).map(e => parseFloat(getComputedStyle(e).fontSize)), a = t(); HV.ajustar('grande', true); const b = t(); HV.ajustar('grande', false); return a.length > 9 && a.every((x, k) => b[k] > x * 1.1); }), 'letra grande: crecen todos los textos del nivel');
  await p.evaluate(() => { const o = Storage.prototype.setItem; Storage.prototype.setItem = () => { throw new Error('lleno'); }; Coleccion.sumar(0, 1); setTimeout(() => { Storage.prototype.setItem = o; }, 300); }); await espera(100);
  dice(await p.evaluate(() => document.querySelector('#aviso').classList.contains('on') && /No se pudo guardar/.test(document.querySelector('#aviso').textContent)), 'dispositivo lleno: se avisa que no guardó'); await p.context().close();
  p = await abrir('web', 740, 360); const aco = [];
  for (const n of [1, 21, 70, 95]) { await p.evaluate(n => { if (Solo.J || Solo.D) HV.ACC.fuera(); Solo.empezar(n); }, n); aco.push(await p.evaluate(() => { const pie = document.querySelector('.juego .pie'), c = [...document.querySelectorAll('#mano .toma')].slice(0, 4); return scrollY === 0 && c.every(e => { const q = e.getBoundingClientRect(); return q.bottom <= innerHeight && (!pie || q.left >= pie.getBoundingClientRect().right - 1); }); })); }
  dice(aco.every(Boolean), 'celular acostado: la mano se ve y los botones no la tapan'); await p.context().close();
  }
  // 5. Luz y relieve
  if (va('luz')) {
  const nl = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const abre = async (luz, w, antes) => { const cx = await nl.newContext({ viewport: { width: w || 412, height: 860 }, locale: 'es-CO' }), p = await cx.newPage(); p.on('pageerror', e => errores.push(e.message)); p.on('console', m => { if (m.type() === 'error') errores.push(m.text()); }); await p.addInitScript(([l, a]) => { window.HILVANA_LUZ = l; if (a) eval(a); }, [luz, antes || '']); await p.goto(URL); return p; };
  const lista = p => p.waitForFunction(() => Luz.estado.cola === 0 && document.querySelector('canvas.luz'), null, { timeout: 40000 }), quedan = p => p.evaluate(() => [document.querySelectorAll('canvas.luz').length, document.querySelectorAll('svg.vin').length]);
  const color = p => p.evaluate(() => { const c = document.querySelector('canvas.vin'), x = document.createElement('canvas'); x.width = x.height = 24; const g = x.getContext('2d'); g.drawImage(c, 0, 0, 24, 24); const d = g.getImageData(0, 0, 24, 24).data; let mi = 255, ma = 0, s = 0; for (let i = 0; i < d.length; i += 4) { const l = (d[i] + d[i + 1] + d[i + 2]) / 3; mi = Math.min(mi, l); ma = Math.max(ma, l); s += l; } return [mi, ma, s / 576]; });
  let q = await abre('fija'); await lista(q); const a = await color(q); dice(a[1] - a[0] > 60 && a[2] > 25 && a[2] < 235, 'luz: la portada se alumbra y no sale ni negra ni quemada (' + a.map(Math.round).join(' / ') + ')');
  await q.evaluate(() => { Solo.empezar(68); }); await q.waitForFunction(() => Luz.estado.cola === 0 && document.querySelectorAll('.carta .ilu canvas').length > 5, null, { timeout: 40000 }); dice(true, 'luz: las cartas también, una vez cada una (' + (await q.evaluate(() => Luz.estado.guardadas)) + ' guardadas)');
  await q.evaluate(() => { HV.ACC.fuera(); Solo.inicio(); }); await lista(q); await q.evaluate(() => HV.ajustar('luz', false)); const b = await quedan(q); await q.evaluate(() => HV.ajustar('luz', true)); await lista(q); const c = await quedan(q); dice(!b[0] && b[1] && c[0], 'luz: se apaga en Ajustes, vuelve el dibujo, y se prende otra vez');
  await q.context().close();
  q = await abre('viva', 360); await lista(q); await q.waitForFunction(() => Luz.estado.viva, null, { timeout: 20000 }); const foto = () => q.evaluate(() => document.querySelector('canvas.vin').toDataURL().length + ':' + document.querySelector('canvas.vin').toDataURL().slice(-400)); const f1 = await foto(); await new Promise(f => setTimeout(f, 2500)); const f2 = await foto(); dice(f1 !== f2, 'luz: la portada está viva'); await q.evaluate(() => HV.ACC.campana()); await new Promise(f => setTimeout(f, 1500)); dice(await q.evaluate(() => !!document.querySelector('.mapa')), 'luz: al cambiar de pantalla se suelta la anterior'); await q.context().close();
  q = await abre('', 412, 'const o = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t) { return t === "webgl2" ? null : o.apply(this, arguments); };'); await new Promise(f => setTimeout(f, 900)); const d = await quedan(q); dice(!d[0] && d[1] > 0, 'sin WebGL2: queda el dibujo de siempre'); await nl.close();
  }
  // 6. Controles, con dedos de verdad
  if (va('controles')) {
  const cx = await nav.newContext({ viewport: { width: 412, height: 860 }, hasTouch: true, isMobile: true, locale: 'es-CO' }), q = await cx.newPage(); q.on('pageerror', e => errores.push(e.message));
  await q.addInitScript(() => { window.HILVANA_CANAL = 'web'; navigator.getGamepads = () => [window.mandoFalso || null]; }); await q.goto(URL); const cd = await cx.newCDPSession(q), dedo = (type, x, y) => cd.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }), pausa = ms => q.waitForTimeout(ms);
  const donde = c => q.evaluate(c => { const r = document.querySelector('#mano [data-v="' + c + '"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, c), mejor = () => q.evaluate(() => Hilos.resolver(Solo.J.v, Solo.J.cad.slice()).mejor.cad.slice(Solo.J.cad.length).filter(c => c !== Solo.J.v.fin)), cad = () => q.evaluate(() => Solo.J.cad.join());
  // en línea recta puede pasar por encima de otra carta: el recorrido rodea por los bordes, como haría una persona
  const lleva = async (l, sigue) => { let a = sigue || l[0]; if (!sigue) await dedo('touchStart', ...a); for (const b of l.slice(sigue ? 0 : 1)) { for (let k = 1; k <= 6; k++) await dedo('touchMove', a[0] + (b[0] - a[0]) * k / 6, a[1] + (b[1] - a[1]) * k / 6); a = b; } return a; };
  await q.evaluate(() => Solo.empezar(1)); await pausa(600); dice(await q.evaluate(() => !!document.querySelector('.guiaA') && !!document.querySelector('.aguja')), 'controles: la primera vez, la aguja muestra cómo se cose');
  const m = await mejor(), pos = []; for (const c of m) pos.push(await donde(c)); await lleva(pos.slice(0, 2)); const hilo = await q.evaluate(() => [!!document.querySelector('.aguja .hil').getAttribute('d'), document.querySelectorAll('.toma.cosida').length, document.querySelector('#pts').textContent]); await dedo('touchEnd'); await pausa(150);
  dice(hilo[0] && hilo[1] === 2 && await cad() === m.slice(0, 2).join() && !await q.evaluate(() => document.querySelector('.aguja')), 'controles: pasar el dedo cose dos cartas, con el hilo a la vista (' + hilo[2] + ')');
  await q.tap('#tira [data-a=hasta][data-k="1"]'); dice(await cad() === String(m[0]), 'controles: tocar una carta cosida la suelta'); await q.tap('[data-a=descose]'); await pausa(450);
  await lleva([await donde(m[0]), await donde(m[1]), await donde(m[0])]); await dedo('touchEnd'); await pausa(450); dice(await cad() === String(m[0]), 'controles: devolver el dedo descose'); await q.tap('[data-a=descose]'); await pausa(450);
  await dedo('touchStart', ...await donde(m[0])); await pausa(600); const lu = await q.evaluate(() => document.querySelectorAll('.toma.hermana').length); await dedo('touchEnd'); await pausa(450); dice(lu > 0 && await cad() === '', 'controles: el dedo quieto muestra con cuáles cose (' + lu + ') y no juega');
  await q.tap('#mano [data-v="' + m[0] + '"]'); dice(await cad() === String(m[0]), 'controles: el toque de siempre sigue igual');
  await q.keyboard.press('Backspace'); const tk = await q.evaluate(c => [...document.querySelectorAll('#mano .toma')].findIndex(b => +b.dataset.v === c) + 1, m[0]); await q.keyboard.press(String(tk)); dice(await cad() === String(m[0]), 'controles: Retroceso descose y los números cosen'); await q.keyboard.press('Backspace');
  await q.evaluate(() => { window.mandoFalso = { axes: [0, 0], buttons: Array.from({ length: 16 }, () => ({ pressed: false })) }; dispatchEvent(new Event('gamepadconnected')); }); const pulsa = async k => { await q.evaluate(k => { window.mandoFalso.buttons[k].pressed = true; }, k); await pausa(70); await q.evaluate(k => { window.mandoFalso.buttons[k].pressed = false; }, k); await pausa(70); };
  await q.evaluate(() => document.activeElement && document.activeElement.blur()); await pulsa(15); await pulsa(0); const g1 = (await cad()).split(',').filter(Boolean).length; await pulsa(1); dice(g1 === 1 && await cad() === '', 'controles: con control de juegos, A cose y B descose'); await q.evaluate(() => { window.mandoFalso = null; });
  await q.evaluate(() => { HV.ACC.fuera(); Solo.empezar(10); }); await q.waitForFunction(() => Solo.D && Solo.D.yo, null, { timeout: 15000 }); const du = await q.evaluate(() => Hilos.piensa(Solo.D.cad[Solo.D.cad.length - 1], Solo.D.mano, Solo.D.suya, Solo.D.corte, 7, Math.random)); const a0 = await donde(du), ti = await q.evaluate(() => { const r = document.querySelector('#tira').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  await lleva([a0, [a0[0], a0[1] + 60]]); await dedo('touchEnd'); const quieta = await q.evaluate(() => Solo.D.cad.length); await pausa(450); await lleva([a0, ti]); await dedo('touchEnd'); dice(quieta === 1 && await q.evaluate(c => Solo.D.cad.indexOf(c) > 0, du), 'controles: en el duelo la carta se lleva hasta el hilo; si se suelta antes, vuelve'); await cx.close();
  // Toda la mano a la vista, en los 100 niveles y en el telar: donde el dedo cose no se puede bajar la pantalla
  const tapa = (await Promise.all([[360, 640], [360, 740], [412, 860], [740, 360], [1280, 720]].map(async ([w, h]) => { const p = await abrir('web', w, h), m = await p.evaluate(async () => {
    let peor = 0; const mira = async () => { await 0; await 0; const pie = document.querySelector('.juego .pie'), P = pie && pie.getBoundingClientRect(); document.querySelectorAll('#mano .toma').forEach(b => { const q = b.getBoundingClientRect(); peor = Math.max(peor, q.bottom - (P && P.left < q.right && P.right > q.left ? P.top : innerHeight)); }); };
    for (let n = 1; n <= 100; n++) { if (Solo.J || Solo.D) HV.ACC.fuera(); Solo.empezar(n); await mira(); } HV.ACC.fuera(); HV.ACC.ttSi(); await mira(); return Math.round(peor); }); await p.context().close(); return m > 2 ? w + '×' + h + ': ' + m + ' px' : ''; }))).filter(Boolean);
  dice(!tapa.length, 'controles: la mano cabe entera en 5 tamaños' + (tapa.length ? ': ' + tapa.join(', ') : ''));
  }
  // 7. El telar y la Polilla infiltrada
  if (va('telar')) {
  p = await abrir('web', 360, 740);
  const t = await p.evaluate(N => {
    const q = s => document.querySelector(s), toca = s => { const b = q(s); if (!b || b.disabled) throw new Error('No se puede tocar ' + s); b.click(); }, o = { telas: [], ancho: 0, gano: 0, rem: {} }, an = () => { if (document.documentElement.scrollWidth > innerWidth + 1) o.ancho++; };
    for (let i = 0; i < N * 3; i++) {
      Solo.inicio(); toca('[data-a=telar]'); toca('[data-a=ttNueva]');
      for (let k = 0; k < 400; k++) {
        an(); if (q('[data-a=ttMas]')) { o.gano++; toca('[data-a=ttMas]'); } if (q('.elige')) { const l = document.querySelectorAll('[data-a=ttToma]'); if (l.length !== 3) throw new Error('No salieron tres remiendos'); l[k % 3].click(); if (q('.velo')) toca('[data-a=ttQuita]'); continue; }
        const T = Telar.q; if (!T) break; T.rem.forEach(r => { o.rem[r] = 1; }); if (T.rem.length > 5 || new Set(T.mano).size !== T.mano.length || T.mano.length !== (T.rem.indexOf('bolsillo') >= 0 ? 8 : 7)) throw new Error('Mano o remiendos mal'); if (k % 5 === 0 && T.cambios) toca('[data-a=ttCambia]');
        const m = Telas.mejor(T, [], 1500).cad; if (m.length < 2) { if (T.cambios) { toca('[data-a=ttCambia]'); continue; } break; } const v = Telas.valor(T, m).pts, a = T.total; m.forEach(c => toca('#mano [data-v="' + c + '"]')); toca('#cierra'); const z = Telar.q; if (z && z.total !== a + v) throw new Error('La cuenta no cuadra'); const g = JSON.parse(localStorage.getItem('hilvana.telar')); if (z && g.total !== z.total) throw new Error('No guardó');
      } o.telas.push(Coleccion.P.telar);
    } o.rem = Object.keys(o.rem).length; HV.ACC.telar(); if (q('[data-a=ttSigue]')) HV.ACC.ttSi(); else toca('[data-a=ttNueva]'); Telar.q.r = 4; Telar.q.rem = ['nudo']; Telas.tela(Telar.q, Math.random); Telar.q.r = 4; HV.escribir('hilvana.telar', Telar.q); o.mano = Telar.q.mano.join(); return o;
  }, N);
  dice(t.telas.length === N * 3 && !t.ancho, 'el telar: ' + t.telas.length + ' partidas, hasta la tela ' + Math.max(...t.telas) + ', ' + t.gano + ' ganadas, ' + t.rem + ' remiendos distintos usados');
  await p.reload(); await p.click('[data-a=telar]'); await p.click('[data-a=ttSigue]'); dice(await p.evaluate(m => Telar.q.r === 4 && Telar.q.mano.join() === m && Telar.q.rem.join() === 'nudo' && Coleccion.P.telar > 0, t.mano), 'el telar: la partida sigue ahí al volver a abrir');
  dice(await p.evaluate(() => ['', null, {}, { v: 1, r: 2, rem: ['x'], mano: [1], mazo: [] }, { v: 1, r: -1 }].every(x => Telas.sanear(x) === null)), 'el telar: un guardado dañado se descarta');
  dice(await p.evaluate(() => { const q = Telar.q, g = Coleccion.P.telarG; q.r = 8; q.pts = q.meta = Telas.meta(8); q.ofe = null; HV.escribir('hilvana.telar', q); HV.ACC.ttSigue(); const b = document.querySelector('[data-a=ttMas]'); if (!b || Coleccion.P.telarG !== g + 1) return false; b.click(); document.querySelector('[data-a=ttToma]').click(); return Telar.q.r === 9 && Telar.q.meta > 1600; }), 'el telar: al tejer las nueve se gana, y se puede seguir sin fin');
  const inf = await p.evaluate(N => { const A = HV.ACC, b = o => ({ dataset: o }), S = () => Historias.S, o = { pol: 0, gru: 0 }; Historias.CFG.jugadores = ['Ana', 'Beto']; A.mesa(); A.mModo(b({ v: 'infiltrada' })); A.mEmpezar(); if (document.querySelector('[data-a=mSecreto]')) throw new Error('Deja jugar a dos'); Historias.CFG.jugadores = ['Ana', 'Beto', 'Caro', 'Dani'];
    for (let i = 0; i < N * 4; i++) { A.mEmpezar(); let sab = 0; for (let k = 0; k < 4; k++) { A.mSecreto(); const v = document.querySelector('.papel'), es = S().inf.quien === k; if (!!v === es) throw new Error('El secreto llegó a quien no era'); sab += v ? 1 : 0; A.mYaVi(); } for (let k = 0; k < 30 && !document.querySelector('[data-a=mAcusa]'); k++) { if (document.querySelector('#app').textContent.indexOf(HV.T(S().prop)) >= 0) throw new Error('El propósito se vio en la mesa'); A.mVer(); if (document.querySelector('#app').textContent.indexOf(HV.T(S().prop)) >= 0) throw new Error('El propósito se vio con las cartas'); A.mContar(); A.mTermine(); }
      const w = S().inf.quien; A.mAcusa(b({ v: i % 4 === 0 ? -1 : i % 4 === 1 ? (w + 1) % 4 : w })); if (i % 4 > 1) { if (document.querySelectorAll('[data-a=mAdivina]').length !== 4) throw new Error('Faltan opciones'); A.mAdivina(b({ v: i % 4 === 2 ? S().prop : 'x' })); } if (!document.querySelector('.final')) throw new Error('No terminó'); o[/Gana la/.test(document.querySelector('h1').textContent) ? 'pol' : 'gru']++; } return o; }, N);
  dice(inf.pol === N * 3 && inf.gru === N, 'Polilla infiltrada: ' + N * 4 + ' rondas, el secreto no se ve donde no debe y ganan los que son'); await p.context().close();
  }
  // 3. Idiomas y tamaños
  if (va('idiomas')) {
  const fallas = new Set();
  await Promise.all([[360, 640], [412, 860], [740, 360], [1280, 800], [360, 740, 1]].map(async ([w, h, g]) => {
    const p = await abrir('play', w, h);
    if (g) await p.evaluate(() => HV.ajustar('grande', true));
    for (const f of await p.evaluate(() => {
      const A = HV.ACC, b = o => ({ dataset: o, classList: { add() {}, remove() {} }, closest: () => null }), out = [], tabs = Object.keys(Coleccion.TIPOS);
      const mira = (l, n) => {
        if (document.documentElement.scrollWidth > innerWidth + 1) out.push(l + ' ' + n + ': desborde');
        document.querySelectorAll('button,select,input').forEach(e => { const q = e.getBoundingClientRect(); if (q.width && (q.height < 43.5 || q.width < 43.5) && !e.closest('.velo ~ *')) out.push(l + ' ' + n + ': botón chico ' + (e.dataset.a || e.id) + ' ' + q.width.toFixed(0) + '×' + q.height.toFixed(0)); if (e.scrollWidth > e.clientWidth + 2 && !/toma|duelo/.test(e.className)) out.push(l + ' ' + n + ': texto cortado «' + e.textContent.slice(0, 40) + '»'); });
        document.querySelectorAll('h1,h2,h3,.carta b,.pedido b,.cinta').forEach(e => { if (e.scrollWidth > e.clientWidth + 2) out.push(l + ' ' + n + ': título cortado «' + e.textContent.slice(0, 40) + '»'); });
      };
      let vistas = 0; for (const [l] of Idiomas.LISTA) {
        HV.ajustar('idioma', l); const V = [['portada', () => Solo.inicio()], ['mapa', () => A.campana()], ['nivel', () => document.querySelector('.niv').click()], ['coser', () => Solo.empezar(68)], ['duelo', () => Solo.empezar(70)], ['decisión', () => { A.fuera(); Solo.decision(5, () => {}); }], ['noches', () => { Coleccion.P.final = 1; Coleccion.P.noches = 2; A.noches(); }], ['noche', () => A.noche(b({ v: 1 }))], ['infinito', () => { A.fuera(); A.infinito(); }], ['tienda', () => { A.fuera(); A.tienda(); }], ['ajustes', () => A.ajustes()], ['gente', () => A.mesa()], ['cómo', () => A.mComo()], ['barrio', () => { document.querySelector('#app').innerHTML = [0, 3, 6, 9].map(k => '<div class="pag"><div class="cartas">' + [50, 51, 52].map(i => HV.carta(i + k)).join('') + '</div><div class="cartas peq">' + [50, 51, 52].map(i => HV.carta(i + k)).join('') + '</div></div>').join(''); }], ['secretos', () => { Object.keys(Secretos.L).forEach(k => Secretos.halla(k, true)); Solo.inicio(); A.secretos(); }], ['otra vez gente', () => A.mesa()], ['turno', () => { A.mModo(b({ v: 'orden' })); A.mEmpezar(); if (document.querySelector('#ctx')) return; }], ['cartas', () => A.mVer()], ['reloj', () => A.mContar()], ['voto', () => A.mTermine()], ['telar', () => A.telar()], ['tela', () => A.ttSi()], ['tela mordida', () => { const q = Telar.q; q.r = 1; q.rem = ['nudo', 'cM', 'vuelta', 'oro', 'trio']; Telas.pasa(q, () => .1); HV.escribir('hilvana.telar', q); A.ttSigue(); }], ['remiendos', () => { const q = Telar.q; q.pts = q.meta; q.ofe = ['nudo', 'trio', 'cG']; HV.escribir('hilvana.telar', q); A.ttSigue(); }], ['descoser remiendo', () => A.ttToma(b({ v: 0 }))], ['secreto', () => { HV.quitarCapa(); A.mesa(); Historias.CFG.jugadores = ['Ana', 'Beto', 'Caro']; A.mModo(b({ v: 'infiltrada' })); A.mEmpezar(); }], ['mi secreto', () => { Historias.S.inf.quien = 0; A.mSecreto(); }], ['quién es', () => { for (let i = 0; i < 3; i++) A.mYaVi(); while (!document.querySelector('[data-a=mAcusa]')) { A.mVer(); A.mContar(); A.mTermine(); } }], ['adivina', () => A.mAcusa(b({ v: 0 }))], ['fin infiltrada', () => { A.mAdivina(b({ v: '' })); A.mesa(); A.mModo(b({ v: 'clasico' })); }], ...tabs.map(t => ['colección ' + t, () => { if (t === tabs[0]) { A.mesa(); Solo.inicio(); } A.tab(b({ v: t })); }])];
        for (const [n, f] of V) { f(); mira(l, n); vistas++; }
      }
      if (Idiomas.FALTAN && Object.keys(Idiomas.FALTAN).length) out.push('faltan textos: ' + JSON.stringify(Idiomas.FALTAN).slice(0, 300)); if (vistas !== 380) out.push('solo se revisaron ' + vistas + ' pantallas'); return out;
    })) fallas.add(w + '×' + h + (g ? ' letra grande ' : ' ') + f);
  }));
  dice(!fallas.size, '10 idiomas × 4 tamaños y letra grande × 38 pantallas' + (fallas.size ? ':\n   ' + [...fallas].slice(0, 45).join('\n   ') + '\n   total ' + fallas.size : ' sin desbordes ni botones chicos'));
  }
  dice(!errores.length, 'errores de consola: ' + errores.length + (errores.length ? '\n   ' + [...new Set(errores)].slice(0, 6).join('\n   ') : ''));
  await nav.close(); process.exit(mal ? 1 : 0);
})().catch(e => { console.error('❌ ' + e.message); process.exit(1); });
