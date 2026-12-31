/* HILVANA · Colección y progreso (2.0). Sin interfaz.
 * Un objeto por cada nivel de la campaña: quien la termina lo tiene todo sin pagar. También se cambian por carretes, o se compran
 * uno por uno, o se abre todo de una vez. Se guarda en este dispositivo (hilvana.progreso). El cobro solo lo hace cada tienda,
 * por el puente HilvanaPuente. */
(function (raiz) {
  'use strict';
  const TIPOS = {
    hilo: { n: 'Hilos', ca: 60, usd: '0.49', base: 'rojo' }, reverso: { n: 'Reversos', ca: 80, usd: '0.49', base: 'puntada' }, papel: { n: 'Papeles', ca: 110, usd: '0.99', base: 'lino' },
    retrato: { n: 'Retratos', ca: 90, usd: '0.49', base: 'aguja' }, trazo: { n: 'Trazos', ca: 140, usd: '0.99', base: 'linea' }, marco: { n: 'Viñetas', ca: 100, usd: '0.99', base: 'recto' },
    golpe: { n: 'Golpes', ca: 70, usd: '0.49', base: 'estalla' }, titulo: { n: 'Títulos', ca: 40, usd: '0.49', base: 'aprendiz' }
  };
  const N = {
    hilo: { rojo: 'Rojo de siempre', cobre: 'Cobre', marea: 'Marea', miel: 'Miel', musgo: 'Musgo', lila: 'Lila', coral: 'Coral', menta: 'Menta', noche: 'Medianoche', hueso: 'Hueso', rosa: 'Rosa chicle', plata: 'Plata', oro: 'Oro', neon: 'Neón', arco: 'Siete colores', polvo: 'Polvo gris' },
    reverso: { puntada: 'Puntada', cruces: 'Punto de cruz', espiga: 'Espiga', rombos: 'Rombos', ondas: 'Ondas', escamas: 'Escamas', estrellas: 'Estrellas', ojos: 'Mil ojos', botones: 'Botones', agujas: 'Agujas', laberinto: 'Laberinto', sol: 'Sol', luna: 'Lunas', polillas: 'Polillas' },
    papel: { lino: 'Lino', kraft: 'Cartón', diario: 'Periódico', carpa: 'Carpa', guardia: 'Turno de noche', azulina: 'Azulina', bosque: 'Bosque', pergamino: 'Pergamino', plano: 'Plano técnico', cancha: 'Cancha', lavanda: 'Lavanda', pizarra: 'Pizarra', sangre: 'Tinta roja', aurora: 'Aurora' },
    trazo: { linea: 'Tela y tinta', grueso: 'Marcador', doble: 'Doble línea', hilvan: 'Hilván', tiza: 'Tiza', acuarela: 'Acuarela', sello: 'Sello', sombra: 'Sombra', neon: 'Tubo de neón', roto: 'Tinta rota', dorado: 'Dorado' },
    marco: { recto: 'Recta', torcido: 'Torcida', rasgado: 'Rasgada', redondo: 'Redonda', doble: 'Doble', cinta: 'Con cinta', sierra: 'Dentada', corte: 'Corte diagonal', foto: 'Foto vieja', cine: 'Rollo de cine', telon: 'Telón', cosido: 'Cosida' },
    golpe: { estalla: 'Estallido', tinta: 'Mancha', sello: 'Sellazo', eco: 'Eco', raya: 'Rayonazo', confeti: 'Confeti', humo: 'Humo', giro: 'Remolino', rayo: 'Rayo', polvo: 'Aleteo' },
    titulo: { aprendiz: 'Aprendiz', remiendo: 'Remiendo', risa: 'Risa floja', insomnio: 'Insomnio', pasaje: 'Pasaje de ida', conjuro: 'Medio conjuro', cosido: 'Corazón cosido', tornillo: 'Tornillo flojo', garganta: 'Garganta de estadio', valiente: 'Valor de a ratos', punto: 'Punto final', retazo: 'Voz de Retazo' }
  };
  const CAMINO = ('hilo:cobre reverso:cruces papel:diario retrato:9 trazo:grueso titulo:remiendo marco:torcido golpe:tinta hilo:miel retrato:1 ' +
    'hilo:coral reverso:rombos papel:carpa retrato:6 trazo:doble titulo:risa marco:redondo golpe:confeti papel:kraft retrato:0 ' +
    'hilo:noche reverso:ojos papel:guardia retrato:11 trazo:tiza titulo:insomnio marco:rasgado golpe:humo hilo:hueso retrato:7 ' +
    'hilo:marea reverso:ondas papel:azulina retrato:13 trazo:hilvan titulo:pasaje marco:cinta golpe:raya reverso:espiga retrato:4 ' +
    'hilo:musgo reverso:luna papel:bosque retrato:10 trazo:acuarela titulo:conjuro marco:sierra golpe:giro hilo:lila retrato:3 ' +
    'hilo:rosa reverso:escamas papel:pergamino retrato:14 trazo:sombra titulo:cosido marco:corte golpe:sello papel:lavanda retrato:8 ' +
    'hilo:plata reverso:botones papel:plano retrato:16 trazo:neon titulo:tornillo marco:foto golpe:eco reverso:agujas retrato:2 ' +
    'hilo:neon reverso:estrellas papel:cancha retrato:15 trazo:sello titulo:garganta marco:cine golpe:rayo hilo:menta retrato:5 ' +
    'hilo:oro reverso:laberinto papel:pizarra reverso:sol trazo:dorado titulo:valiente marco:doble papel:sangre marco:telon retrato:12 ' +
    'hilo:arco reverso:polillas papel:aurora hilo:polvo trazo:roto titulo:punto marco:cosido golpe:polvo titulo:retazo retrato:P').split(' ')
    .map((s, k) => { const [tipo, id] = s.split(':'); return { clave: s, tipo, id, nivel: k + 1 }; });
  const POR = {}; CAMINO.forEach(o => { POR[o.clave] = o; });
  const RANGO_MAX = 50, cuesta = n => 40 + 20 * n;
  const ent = (x, a, b, d) => { x = Math.floor(Number(x)); return Number.isFinite(x) ? Math.max(a, Math.min(b, x)) : d; };
  const vacio = () => ({ v: 1, xp: 0, rango: 0, carretes: 0, items: {}, equipo: {}, camp: {}, vistos: {}, completo: '', anuncios: 0, donante: 0, final: -1, record: 0, dia: 0, diaPts: 0, racha: 0, libro: [], contadas: {}, dec: {}, noches: 0, abre: 0, telar: 0, telarG: 0 });
  // Reconstruye el progreso solo con tipos y valores permitidos (sirve también para lo que se importa)
  function sanear(x) {
    const o = vacio(); if (!x || typeof x !== 'object') return o;
    o.rango = ent(x.rango, 0, RANGO_MAX, 0); o.xp = o.rango >= RANGO_MAX ? 0 : ent(x.xp, 0, cuesta(o.rango) - 1, 0); o.carretes = ent(x.carretes, 0, 1e6, 0);
    Object.keys(x.items || {}).forEach(k => { if (Object.prototype.hasOwnProperty.call(POR, k)) o.items[k] = 1; });
    Object.keys(TIPOS).forEach(t => { const id = x.equipo && x.equipo[t]; if (typeof id === 'string' && (id === TIPOS[t].base || Object.prototype.hasOwnProperty.call(POR, t + ':' + id))) o.equipo[t] = id; });
    for (let n = 1; n <= 100; n++) { if (x.camp && x.camp[n] != null) o.camp[n] = ent(x.camp[n], 0, 3, 0); if (x.contadas && x.contadas[n]) o.contadas[n] = 1; }
    for (let t = 0; t < 10; t++) ['a', 'm', 'c'].forEach(q => { if (x.vistos && x.vistos[t + q]) o.vistos[t + q] = 1; });
    o.completo = x.completo === 'compra' ? 'compra' : ''; o.anuncios = ent(x.anuncios, 0, 100, 0); o.donante = ent(x.donante, 0, 1e4, 0); o.final = ent(x.final, -1, 2, -1);
    o.record = ent(x.record, 0, 1e7, 0); o.dia = ent(x.dia, 0, 99999999, 0); o.diaPts = ent(x.diaPts, 0, 1e6, 0); o.racha = ent(x.racha, 0, 1e5, 0);
    [2, 5, 8].forEach(t => { if (x.dec && x.dec[t] != null) o.dec[t] = ent(x.dec[t], 0, 1, 0); }); o.noches = ent(x.noches, 0, 5, 0); o.telar = ent(x.telar, 0, 999, 0); o.telarG = ent(x.telarG, 0, 1e5, 0);
    o.abre = x.abre != null ? ent(x.abre, 0, 1, 0) : Object.keys(o.camp).length || Object.keys(o.equipo).length ? 1 : 0; // quien ya jugaba con todo abierto lo conserva
    if (Array.isArray(x.libro)) o.libro = x.libro.slice(-40).filter(h => h && Array.isArray(h.c)).map(h => ({ n: ent(h.n, 0, 100, 0), c: h.c.slice(0, 12).map(c => ent(c, 0, 49, 0)), h: String(h.h || '').replace(/[^MRSVGCIF]/g, '').slice(0, 12) }));
    return o;
  }
  let P = vacio(), graba = () => {};
  const cfg = () => raiz.HilvanaConfig || { canal: 'web' };
  const esPago = () => cfg().canal === 'pago';
  // En la página y en las descargas gratis se gana jugando o se abre todo con un botón, sin pagar; en Play y App Store se gana o se compra
  const todo = () => esPago() || cfg().canal === 'web' && !!P.abre || !!P.completo;
  const tiene = (tipo, id) => !!TIPOS[tipo] && (id === TIPOS[tipo].base || todo() && !!POR[tipo + ':' + id] || !!P.items[tipo + ':' + id]);
  const puesto = tipo => { const id = P.equipo[tipo]; return id && tiene(tipo, id) ? id : TIPOS[tipo].base; };
  const dar = k => { if (!POR[k] || P.items[k]) return false; P.items[k] = 1; return true; };
  function sumar(xp, ca) {
    P.carretes = Math.min(1e6, P.carretes + (ca | 0)); let sube = 0;
    if (P.rango < RANGO_MAX) { P.xp += Math.max(0, xp | 0); while (P.rango < RANGO_MAX && P.xp >= cuesta(P.rango)) { P.xp -= cuesta(P.rango); P.rango++; P.carretes += 15; sube++; } if (P.rango >= RANGO_MAX) P.xp = 0; }
    graba(); return sube;
  }
  // Cierra un nivel de la campaña: estrellas, experiencia, carretes y el objeto del nivel
  function nivel(n, e) {
    const antes = P.camp[n], primera = !antes, mas = Math.max(0, e - (antes || 0)), t = Math.floor((n - 1) / 10), o = CAMINO[n - 1];
    P.camp[n] = Math.max(e, antes || 0); const xp = primera ? 30 + 5 * t + 10 * e : 10 + 10 * mas; let ca = primera ? 5 + 3 * e : 3 * mas, nuevo = false;
    if (primera) { nuevo = dar(o.clave); if (!nuevo) ca += Math.round(TIPOS[o.tipo].ca / 2); }
    return { primera, xp, ca, sube: sumar(xp, ca), item: primera ? o : null, nuevo };
  }
  const siguiente = () => { for (let n = 1; n <= 100; n++) if (P.camp[n] == null) return n; return 0; };
  const abierto = n => todo() || n === 1 || P.camp[n] != null || P.camp[n - 1] != null;
  const estrellas = () => Object.values(P.camp).reduce((a, b) => a + b, 0);
  function cambiar(k) { const o = POR[k]; if (!o || tiene(o.tipo, o.id)) return false; const c = TIPOS[o.tipo].ca; if (P.carretes < c) return false; P.carretes -= c; dar(k); graba(); return true; }
  // Dinero: lo cobra la tienda; el juego pide y recibe lo entregado
  const puente = () => raiz.HilvanaPuente || null;
  const cobra = () => { const c = cfg().canal, b = puente(); return !!(b && b.comprar && (c === 'play' || c === 'ios')); };
  function entregar(sku) {
    sku = String(sku || ''); let q;
    if (sku === 'completo') P.completo = 'compra'; else if ((q = /^item_(\d{1,3})$/.exec(sku)) && CAMINO[+q[1] - 1]) dar(CAMINO[+q[1] - 1].clave); else if ((q = /^donar_(1|3|5|10)$/.exec(sku))) P.donante += +q[1]; else return false;
    graba(); if (raiz.HilvanaTienda.alEntregar) raiz.HilvanaTienda.alEntregar(sku); return true;
  }
  // Solo en las tiendas. Con la red conectada, un anuncio la primera vez que se supera cada nivel (100 por persona como mucho). Sin red, la pausa
  // del juego sale solo al cerrar cada tomo
  const tocaAnuncio = n => (n % 10 === 0 || !!(puente() && puente().anuncio)) && !esPago() && cfg().canal !== 'web' && P.completo !== 'compra' && P.anuncios < 100;
  const abrirTodo = v => { P.abre = v ? 1 : 0; graba(); };
  const API = { TIPOS, NOMBRES: N, CAMINO, POR, RANGO_MAX, cuesta, sanear, get P() { return P; }, cargar(x, f) { P = sanear(x); graba = () => f(P); }, guardar: () => graba(), sumar, nivel, siguiente, abierto, estrellas, tiene, puesto,
    equipar(t, id) { if (!tiene(t, id)) return false; P.equipo[t] = id; graba(); return true; }, cambiar, todo, abrirTodo, esPago, cobra, puente, entregar, tocaAnuncio, anuncioVisto() { P.anuncios = Math.min(100, P.anuncios + 1); graba(); } };
  raiz.Coleccion = API; raiz.HilvanaTienda = Object.assign(raiz.HilvanaTienda || {}, { entregar });
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
