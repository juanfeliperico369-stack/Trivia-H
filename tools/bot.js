// HILVANA · bot de partidas, en Chromium y con los botones de verdad:
//   node tools/bot.js [campana|gente|secretos|idiomas] [partidas=6]   (sin nombre corre las cuatro; por separado se pueden correr a la vez)
// 1. La campaña entera desde cero, como en las tiendas: 100 niveles, duelos, historia, objetos, anuncios (100 como máximo) y guardado.
// 2. Los modos en grupo: N partidas de cada uno, con y sin cartas especiales.
// 3. Los 10 idiomas en celular chico, celular, celular acostado y computador: nada se desborda y los botones miden 44 px o más.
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
  const c = await p.evaluate(async () => {
    const q = s => document.querySelector(s), toca = s => { const b = q(s); if (!b) return false; b.click(); return true; }, espera = ms => new Promise(r => setTimeout(r, ms)), out = { niveles: 0, pausas: 0, duelos: 0, repite: 0, lecturas: 0, ancho: 0 }, C = window.Coleccion, S = window.Solo;
    const ancho = () => { if (document.documentElement.scrollWidth > innerWidth + 1) out.ancho++; };
    out.alEmpezar = C.CAMINO.filter(o => C.tiene(o.tipo, o.id)).length; out.cerrado = !C.abierto(5);
    for (let n = 1; n <= 100; n++) {
      if (!C.abierto(n)) throw new Error('El nivel ' + n + ' no abrió'); S.empezar(n);
      if (Hilos.NIVELES[n - 1].tipo === 'duelo') {
        out.duelos++; for (let k = 0; k < 4000 && !q('[data-a=sigueN]'); k++) {
          const D = S.D; if (D && D.yo) { const u = D.cad[D.cad.length - 1], c = D.mano.find(x => Hilos.puntada(D.run, u, x, D.corte)); if (c == null) throw new Error('Mano sin salida en el duelo ' + n); toca('[data-a=poneD][data-v="' + c + '"]'); }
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
    S.empezar(1); for (let v = 0; v < 3; v++) { for (const x of Hilos.resolver(S.J.v, []).mejor.cad) toca('[data-a=pone][data-v="' + x + '"]'); toca('#cierra'); } toca('[data-a=sigueN]'); out.pausaRepetida = !!q('.pausa');
    out.objetos = C.CAMINO.filter(o => C.tiene(o.tipo, o.id)).length; out.estrellas = C.estrellas(); out.final = C.P.final; out.rango = C.P.rango; out.carretes = C.P.carretes; return out;
  });
  dice(c.niveles === 100, 'campaña: ' + c.niveles + ' niveles superados desde cero, ' + c.duelos + ' duelos (' + c.repite + ' repetidos), ★ ' + c.estrellas + '/300, rango ' + (c.rango + 1));
  dice(c.alEmpezar === 0 && c.cerrado && c.objetos === 100, 'objetos: ' + c.alEmpezar + ' al empezar y ' + c.objetos + ' al terminar, sin pagar');
  dice(c.pausas === 100 && !c.pausaRepetida, 'anuncios: ' + c.pausas + ', uno por nivel; al repetir un nivel no sale otro');
  dice(c.elige === 3 && c.dec === '2,5,8' && c.noches === 15 && c.cuento && c.vuelve, 'historia: ' + c.elige + ' decisiones y el tomo 11, ' + c.noches + ' noches (5 con cada final)');
  await p.reload(); const g = await p.evaluate(() => ({ e: Coleccion.estrellas(), o: Coleccion.CAMINO.filter(o => Coleccion.tiene(o.tipo, o.id)).length, f: Coleccion.P.final, d: Object.keys(Coleccion.P.dec).join(), nn: Coleccion.P.noches }));
  dice(g.e === c.estrellas && g.o === 100 && g.f === 2 && g.d === '2,5,8' && g.nn === 5, 'la partida sigue ahí al volver a abrir'); dice(!c.ancho, 'campaña sin desbordes'); await p.context().close();
  // Canales y guardado de la 1.x
  p = await abrir('web', 412, 860, { 'hilvana.v1': JSON.stringify({ modo: 'cadena', tiempo: 30, meta: 15, contexto: 'ambos', jugadores: ['Ana', 'Beto'], esp: ['giro'], guia: false }) });
  dice(await p.evaluate(() => Coleccion.abierto(100) && Coleccion.CAMINO.every(o => Coleccion.tiene(o.tipo, o.id)) && Historias.CFG.modo === 'cadena' && Historias.CFG.jugadores.join() === 'Ana,Beto'), 'página oficial: todo abierto, y la configuración de la 1.x se conserva'); await p.context().close();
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
    for (const m of Object.keys(MODOS)) { let a = 0, e = 0; for (let i = 0; i < N; i++) { a += jugar(m, false); e += jugar(m, true); } out[m] = [(a / N).toFixed(0), (e / N).toFixed(0)]; } return { out, ancho };
  }, N);
  dice(!r.ancho, 'con tu gente: ' + Object.entries(r.out).map(x => x[0] + ' ' + x[1].join('/')).join(', ') + ' turnos por partida (sin/con especiales)'); await p.context().close();
  }
  // Las puntadas secretas, con los botones de verdad, y el mazo del barrio encendido y apagado
  if (va('secretos')) {
  p = await abrir('play', 360, 640);
  const s = await p.evaluate(async () => {
    const q = x => document.querySelector(x), A = HV.ACC, S = Secretos, out = {}, b = o => ({ dataset: o, classList: { add() {}, remove() {} }, closest: () => null }), nombres = HISTORIAS.cartas.map(c => c[2]);
    const reparte = () => { const v = new Set(), pr = new Set(); for (let k = 0; k < 400; k++) { if (k % 12 === 0) { A.mesa(); A.mEmpezar(); } pr.add(Historias.S.prop); A.mVer(); Historias.S.mias.forEach(c => v.add(c[2])); if (Historias.S.mias.some(c => c[2] === 'La Polilla')) out.pinta = !!q('.carta svg'); A.mTermine(); A.mVoto(b({ v: 'no' })); } return [nombres.slice(50).filter(n => v.has(n)).length, v.has('La Polilla'), v.size, HISTORIAS.propositos.slice(100).filter(x => pr.has(x)).length]; };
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
  // 3. Idiomas y tamaños
  if (va('idiomas')) {
  const fallas = new Set();
  await Promise.all([[360, 640], [412, 860], [740, 360], [1280, 800]].map(async ([w, h]) => {
    const p = await abrir('play', w, h);
    for (const f of await p.evaluate(() => {
      const A = HV.ACC, b = o => ({ dataset: o, classList: { add() {}, remove() {} }, closest: () => null }), out = [], tabs = Object.keys(Coleccion.TIPOS);
      const mira = (l, n) => {
        if (document.documentElement.scrollWidth > innerWidth + 1) out.push(l + ' ' + n + ': desborde');
        document.querySelectorAll('button,select,input').forEach(e => { const q = e.getBoundingClientRect(); if (q.width && (q.height < 43.5 || q.width < 43.5) && !e.closest('.velo ~ *')) out.push(l + ' ' + n + ': botón chico ' + (e.dataset.a || e.id) + ' ' + q.width.toFixed(0) + '×' + q.height.toFixed(0)); if (e.scrollWidth > e.clientWidth + 2 && !/toma|duelo/.test(e.className)) out.push(l + ' ' + n + ': texto cortado «' + e.textContent.slice(0, 40) + '»'); });
        document.querySelectorAll('h1,h2,h3,.carta b,.pedido b,.cinta').forEach(e => { if (e.scrollWidth > e.clientWidth + 2) out.push(l + ' ' + n + ': título cortado «' + e.textContent.slice(0, 40) + '»'); });
      };
      let vistas = 0; for (const [l] of Idiomas.LISTA) {
        HV.ajustar('idioma', l); const V = [['portada', () => Solo.inicio()], ['mapa', () => A.campana()], ['nivel', () => document.querySelector('.niv').click()], ['coser', () => Solo.empezar(68)], ['duelo', () => Solo.empezar(70)], ['decisión', () => { A.fuera(); Solo.decision(5, () => {}); }], ['noches', () => { Coleccion.P.final = 1; Coleccion.P.noches = 2; A.noches(); }], ['noche', () => A.noche(b({ v: 1 }))], ['infinito', () => { A.fuera(); A.infinito(); }], ['tienda', () => { A.fuera(); A.tienda(); }], ['ajustes', () => A.ajustes()], ['gente', () => A.mesa()], ['cómo', () => A.mComo()], ['barrio', () => { document.querySelector('#app').innerHTML = [0, 3, 6, 9].map(k => '<div class="pag"><div class="cartas">' + [50, 51, 52].map(i => HV.carta(i + k)).join('') + '</div><div class="cartas peq">' + [50, 51, 52].map(i => HV.carta(i + k)).join('') + '</div></div>').join(''); }], ['secretos', () => { Object.keys(Secretos.L).forEach(k => Secretos.halla(k, true)); Solo.inicio(); A.secretos(); }], ['otra vez gente', () => A.mesa()], ['turno', () => { A.mModo(b({ v: 'orden' })); A.mEmpezar(); if (document.querySelector('#ctx')) return; }], ['cartas', () => A.mVer()], ['reloj', () => A.mContar()], ['voto', () => A.mTermine()], ...tabs.map(t => ['colección ' + t, () => { if (t === tabs[0]) { A.mesa(); Solo.inicio(); } A.tab(b({ v: t })); }])];
        for (const [n, f] of V) { f(); mira(l, n); vistas++; }
      }
      if (Idiomas.FALTAN && Object.keys(Idiomas.FALTAN).length) out.push('faltan textos: ' + JSON.stringify(Idiomas.FALTAN).slice(0, 300)); if (vistas !== 280) out.push('solo se revisaron ' + vistas + ' pantallas'); return out;
    })) fallas.add(w + '×' + h + ' ' + f);
  }));
  dice(!fallas.size, '10 idiomas × 4 tamaños × 28 pantallas' + (fallas.size ? ':\n   ' + [...fallas].slice(0, 45).join('\n   ') + '\n   total ' + fallas.size : ' sin desbordes ni botones chicos'));
  }
  dice(!errores.length, 'errores de consola: ' + errores.length + (errores.length ? '\n   ' + [...new Set(errores)].slice(0, 6).join('\n   ') : ''));
  await nav.close(); process.exit(mal ? 1 : 0);
})().catch(e => { console.error('❌ ' + e.message); process.exit(1); });
