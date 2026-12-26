// HILVANA · la página de descargas, desde lo que haya en la carpeta:
//   node tools/descargas.js [carpeta]   (por defecto dist/web/descargas; build.js la llama solo)
// Escribe SHA256SUMS.txt y un index.html sin JavaScript (CSP por hash), con la versión más nueva primero.
// Al publicar en gh-pages: copia los archivos nuevos en su descargas/ y vuelve a correrlo sobre esa carpeta.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const D = path.resolve(process.argv[2] || path.join(__dirname, '..', 'dist', 'web', 'descargas'));
if (!fs.existsSync(D)) { console.log('No existe ' + D); process.exit(0); }
const hash = f => crypto.createHash('sha256').update(fs.readFileSync(path.join(D, f))).digest('hex');
const ver = f => (f.match(/(\d+)\.(\d+)\.(\d+)/) || [0, 0, 0, 0]).slice(1).map(Number);
const cmp = (a, b) => { const x = ver(a), y = ver(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return y[i] - x[i]; return a < b ? -1 : 1; };
const files = fs.readdirSync(D).filter(f => /^HILVANA-\d+\.\d+\.\d+(-(Windows|Mac)\.zip|-Linux\.tar\.gz|\.apk|\.html)$/.test(f)).sort(cmp);
const sums = files.map(f => [hash(f), f]);
fs.writeFileSync(path.join(D, 'SHA256SUMS.txt'), sums.map(s => s[0] + '  ' + s[1]).join('\n') + '\n');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const kb = f => Math.max(1, Math.round(fs.statSync(path.join(D, f)).size / 1024)) + ' KB';
const TIPO = [[/\.apk$/, 'Android (APK)'], [/Windows/, 'Windows'], [/Mac/, 'Mac (Intel y Apple)'], [/Linux/, 'Linux'], [/./, 'Un solo archivo HTML · doble clic, sin internet']], tipo = f => TIPO.find(t => t[0].test(f))[1];
const versiones = [...new Set(files.map(f => ver(f).join('.')))];
const filas = versiones.map((v, i) => '<section><h2>Versión ' + esc(v) + (i === 0 ? ' <span>la más nueva</span>' : '') + '</h2><ul>' +
  sums.filter(s => ver(s[1]).join('.') === v).map(s => '<li><a href="' + esc(s[1]) + '" download>' + esc(tipo(s[1])) + '</a> <small>' + esc(kb(s[1])) +
    '</small><code>SHA-256 ' + esc(s[0]) + '</code></li>').join('') + '</ul></section>').join('');
const css = 'body{margin:0;font:16px/1.5 system-ui,sans-serif;background:#d6e2da;color:#1c1b3f}main{max-width:640px;margin:auto;padding:24px 16px 48px}' +
  'h1{font-size:1.6rem;margin:0 0 4px}h1+p{margin:0 0 24px}h2{font-size:1.1rem;border-bottom:2px dashed #b8322a;padding-bottom:4px}h2 span{font-size:.75rem;background:#b8322a;color:#fff;padding:2px 8px;vertical-align:middle}' +
  'ul{list-style:none;padding:0;margin:0}li{margin:0 0 14px}a{display:inline-flex;align-items:center;min-height:44px;color:#1c1b3f;font-weight:600}small{margin-left:6px;opacity:.75}' +
  'code{display:block;font-size:.72rem;word-break:break-all;opacity:.7}footer{margin-top:32px;font-size:.85rem;opacity:.8}';
const csp = "default-src 'none'; style-src 'sha256-" + crypto.createHash('sha256').update(css, 'utf8').digest('base64') + "'; img-src 'self'; base-uri 'none'; form-action 'none'";
fs.writeFileSync(path.join(D, 'index.html'), '<!DOCTYPE html><html lang="es-CO"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<meta http-equiv="Content-Security-Policy" content="' + csp + '"><title>HILVANA · Descargas</title><link rel="icon" href="../icono.svg"><style>' + css + '</style></head><body><main>' +
  '<h1>HILVANA · Descargas</h1><p>Cartas para Historias. <a href="../">Jugar en la web</a></p>' + (filas || '<p>Todavía no hay descargas.</p>') +
  '<footer>Comprueba cada archivo con su SHA-256 (<a href="SHA256SUMS.txt">SHA256SUMS.txt</a>). La APK pide solo el permiso de vibrar. Si tienes la APK 1.0.0, desinstálala antes de instalar la nueva: cambió la firma. Windows y Mac pueden avisar que el programa no está firmado: se abre con «Más información» o clic derecho y «Abrir».<br>Un juego de OneZero por Infinite Tree.</footer></main></body></html>\n');
console.log('Descargas: ' + files.length + ' archivos → ' + path.relative(process.cwd(), path.join(D, 'index.html')));
