// HILVANA · resuelve las 270 viñetas de la campaña y guarda la tabla en juego/hilos.js (solo si cambian cartas, hilos o reglas):
//   node tools/semillas.js            comprueba que la tabla está al día
//   node tools/semillas.js --escribir la rehace
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), F = path.join(__dirname, '..', 'juego', 'hilos.js');
const src = fs.readFileSync(F, 'utf8'), g = {}; g.globalThis = g; vm.runInNewContext(src.replace(/const TABLA = '[^']*'/, "const TABLA = ''"), g);
const t = g.Hilos.NIVELES.reduce((a, x) => a.concat([0, 1, 2].map(p => { if (x.tipo === 'duelo') return '0.0'; const v = g.Hilos.vineta(x.n, p); return v.intento + '.' + v.mejor; })), []).join(' ');
if (process.argv.includes('--escribir')) { fs.writeFileSync(F, src.replace(/const TABLA = '[^']*'/, "const TABLA = '" + t + "'")); console.log('Tabla escrita'); }
else if (src.indexOf("'" + t + "'") < 0) { console.error('La tabla de viñetas no está al día: node tools/semillas.js --escribir'); process.exit(1); }
else console.log('100 niveles, 270 viñetas con solución. Tabla al día');
