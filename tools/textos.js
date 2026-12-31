// HILVANA · textos del juego en 10 idiomas:
//   node tools/textos.js            comprueba que cada idioma tenga todos los renglones y las mismas marcas {0}
//   node tools/textos.js --escribir rehace juego/textos/es.js con lo que usa el juego (y avisa qué renglones son nuevos)
'use strict';
const fs = require('fs'), path = require('path'), J = path.join(__dirname, '..', 'juego'), leer = f => fs.readFileSync(path.join(J, f), 'utf8');
global.window = {}; ['contenido', 'especiales', 'historia'].forEach(f => require(path.join(J, f + '.js')));
const X = require(path.join(J, 'telas.js'));
const H = require(path.join(J, 'hilos.js')), C = require(path.join(J, 'coleccion.js')), W = global.window, l = [];
const mete = s => { if (typeof s === 'string' && s && l.indexOf(s) < 0) l.push(s); };
W.HISTORIAS.cartas.forEach(c => mete(c[2])); mete('La Polilla'); Object.values(H.HILOS).forEach(h => mete(h.n));
// en el código: T('…'), también con condición, y las listas de textos que se traducen al pintar
for (const f of ['nucleo.js', 'secretos.js', 'aguja.js', 'solo.js', 'telar.js', 'tienda.js', 'mesa.js']) {
  const s = leer(f), re = /'((?:[^'\\\n]|\\.)*)'/g; let m;
  while ((m = re.exec(s))) {
    const t = m[1], antes = s.slice(Math.max(0, m.index - 60), m.index);
    if (/[<>="]|^\.|\\/.test(t) || !/[A-Za-zÁÉÍÓÚáéíóúñ]{2}/.test(t) || /!$/.test(t) && /^[A-Z]+!$/.test(t) || /^(HILVANA$|HILVANA ·|hilvana\.|GET|https|use strict|div|dialog|HILVANA2|El juego|Pf$|\+3 )/.test(t)) continue;
    if (/^[A-ZÁÉÍÓÚ¿¡+]/.test(t) && !/^[A-Z][A-Za-z]*$/.test(t) || /T\($/.test(antes) || /T\([^()]*[?:] $/.test(antes) || /^[A-ZÁÉÍÓÚ][a-záéíóúñ]+$/.test(t) && !/key === $|\.id === $/.test(antes) || /^[a-záéíóú{].* /.test(t) && /[a-z]{3} [a-z]/.test(t) && !/ (gr|sec|chico|nueva|meta)$/.test(t) && /[.,?]|\{/.test(t)) mete(t);
  }
}
Object.values(C.TIPOS).forEach(t => mete(t.n)); Object.values(C.NOMBRES).forEach(t => Object.values(t).forEach(mete));
const E = W.HILVANA_ESP; Object.values(E.CARTAS).forEach(c => [c.n, c.d, c.dc].forEach(mete)); Object.values(E.OPCIONES).forEach(mete); E.RETOS.forEach(mete);
const Q = W.HILVANA_HISTORIA; Q.tomos.forEach(t => { mete(t.t); [t.abre, t.mitad, t.cierra].forEach(v => v.forEach(x => mete(x[2]))); (t.duelo || []).forEach(mete); mete(t.reta); if (t.elige) { mete(t.elige[0]); t.elige[1].forEach(o => { mete(o[0]); mete(o[1][2]); mete(o[2][2]); }); } }); mete(Q.pregunta); Q.finales.forEach(f => { f.forEach(mete); mete(f[3][2]); }); mete(Q.epilogo); { const N = Q.noches; mete(N.t); N.abre.forEach(x => mete(x[2])); N.voz.forEach(v => v.forEach(mete)); N.cuento.forEach(x => mete(x[2])); mete(N.cierra); } Object.values(Q.remata).forEach(mete); Q.empieza.forEach(mete); Object.values(Q.une).forEach(u => u.forEach(mete));
W.HISTORIAS.propositos.forEach(mete); Object.values(X.REM).forEach(r => { mete(r.n); mete(r.d); }); Object.values(X.JEFES).forEach(mete);
const F = c => path.join(J, 'textos', c + '.js'), ver = c => { const m = /`([\s\S]*)`/.exec(fs.readFileSync(F(c), 'utf8')); return m ? m[1].split('\n') : []; };
const cab = '/* HILVANA · textos. Un renglón por texto, en el mismo orden en los 10 idiomas. Lo revisa tools/textos.js */\n';
if (process.argv.includes('--escribir')) { const v = ver('es'); fs.writeFileSync(F('es'), cab + '(window.HILVANA_TEXTOS = window.HILVANA_TEXTOS || {}).es = `' + l.join('\n') + '`;\n'); console.log(l.length + ' renglones; nuevos: ' + l.filter(t => v.indexOf(t) < 0).length); process.exit(0); }
let mal = 0; const es = ver('es'); if (es.join('\n') !== l.join('\n')) { mal++; console.error('es.js no está al día: node tools/textos.js --escribir'); }
for (const c of ['en', 'pt', 'fr', 'it', 'de', 'ru', 'ja', 'zh', 'hi']) {
  const t = ver(c); if (t.length !== es.length) { mal++; console.error(c + ': ' + t.length + ' renglones de ' + es.length); continue; }
  t.forEach((x, k) => { const a = (es[k].match(/\{\d\}/g) || []).sort().join(), b = (x.match(/\{\d\}/g) || []).sort().join(); if (!x.trim() || a !== b) { mal++; console.error(c + ' renglón ' + (k + 1) + ': «' + es[k] + '» → «' + x + '»'); } });
}
if (mal) process.exit(1); console.log(es.length + ' textos en 10 idiomas, completos');
