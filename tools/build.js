// HILVANA · construye la versión publicable:
//   node tools/build.js                 → dist/web/ (un solo index.html con CSP por hash, manifest, service worker, íconos y descargas/)
//                                         dist/HILVANA-<versión>.html (un solo archivo: doble clic, sin internet)
//   node tools/build.js --canal=play|ios|pago --salida=archivo.html   → solo ese archivo, para la APK o las tiendas
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const R = path.join(__dirname, '..'), J = f => fs.readFileSync(path.join(R, 'juego', f), 'utf8'), arg = n => (process.argv.find(a => a.startsWith('--' + n + '=')) || '').split('=')[1] || '';
const VERSION = (J('nucleo.js').match(/VERSION = '([\d.]+)'/) || [])[1], CANAL = arg('canal') || 'web', SALIDA = arg('salida');
if (!VERSION || !/^(web|play|ios|pago)$/.test(CANAL)) throw new Error('Versión o canal desconocido');
const indice = J('index.html'), listaJs = [...indice.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]), listaCss = [...indice.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map(m => m[1]);
const js = ["window.HILVANA_CANAL='" + CANAL + "';"].concat(listaJs.map(J)).join('\n;\n'), css = listaCss.map(J).join('\n');
if (/<\/script/i.test(js) || /<\/style/i.test(css)) throw new Error('El contenido cierra su etiqueta');
const sha = s => "'sha256-" + crypto.createHash('sha256').update(s, 'utf8').digest('base64') + "'";
const SW = 'if("serviceWorker"in navigator&&location.protocol==="https:")addEventListener("load",function(){navigator.serviceWorker.register("./sw.js").catch(function(){})});';
function html(web) {
  const scripts = [js].concat(web ? [SW] : []);
  const csp = "default-src 'none'; script-src " + scripts.map(sha).join(' ') + "; style-src " + sha(css) + "; img-src 'self' data:; font-src data:; manifest-src 'self'; connect-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'";
  const ico = 'data:image/svg+xml,' + encodeURIComponent(J('icono.svg').trim());
  return indice
    .replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '<meta http-equiv="Content-Security-Policy" content="' + csp + '">')
    .replace('<link rel="icon" href="icono.svg" type="image/svg+xml">', '<link rel="icon" href="' + ico + '" type="image/svg+xml">' + (web ? '\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icono-180.png">' : ''))
    .replace(/(<link rel="stylesheet"[^>]*>)+/, () => '<style>' + css + '</style>')
    .replace(/(<script src="[^"]+"><\/script>)+/, () => scripts.map(s => '<script>' + s + '</script>').join(''));
}
if (SALIDA) { fs.mkdirSync(path.dirname(path.resolve(SALIDA)), { recursive: true }); fs.writeFileSync(SALIDA, html(false)); console.log('HILVANA ' + VERSION + ' (' + CANAL + ') → ' + SALIDA); process.exit(0); }
const W = path.join(R, 'dist', 'web'), D = path.join(R, 'dist');
fs.mkdirSync(W, { recursive: true });
fs.writeFileSync(path.join(W, 'index.html'), html(true)); fs.writeFileSync(path.join(D, 'HILVANA-' + VERSION + '.html'), html(false));
fs.mkdirSync(path.join(W, 'privacidad'), { recursive: true }); fs.copyFileSync(path.join(R, 'juego/privacidad.html'), path.join(W, 'privacidad/index.html'));
for (const f of ['icono.svg', 'icono-180.png', 'icono-192.png', 'icono-512.png']) fs.copyFileSync(path.join(R, 'juego', f), path.join(W, f));
fs.writeFileSync(path.join(W, 'manifest.webmanifest'), JSON.stringify({
  name: 'HILVANA · Cartas para Historias', short_name: 'HILVANA', lang: 'es-CO', start_url: './', scope: './', display: 'standalone',
  background_color: '#d6e2da', theme_color: '#1c1b3f', categories: ['games', 'entertainment'], description: 'Inventa historias con cartas: campaña de 100 niveles y juego en grupo, sin internet.',
  icons: [{ src: 'icono.svg', sizes: 'any', type: 'image/svg+xml' }, { src: 'icono-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icono-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }]
}, null, 1));
fs.writeFileSync(path.join(W, 'sw.js'), "const C='hilvana-v" + VERSION + "',A=['./','./index.html','./manifest.webmanifest','./icono.svg'];\n" +
  "self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});\n" +
  "self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^hilvana-/.test(x)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});\n" +
  "self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/descargas/'))return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});\n");
fs.writeFileSync(path.join(W, '.nojekyll'), '');
const DD = path.join(W, 'descargas'); fs.rmSync(DD, { recursive: true, force: true }); fs.mkdirSync(DD, { recursive: true });
for (const d of [D, path.join(D, 'escritorio')]) if (fs.existsSync(d)) for (const f of fs.readdirSync(d)) if (f.startsWith('HILVANA-' + VERSION) && !/prueba/i.test(f) && /\.(html|apk|zip|tar\.gz)$/.test(f)) fs.copyFileSync(path.join(d, f), path.join(DD, f));
require('./descargas.js');
console.log('HILVANA ' + VERSION + ' → dist/web (' + (fs.statSync(path.join(W, 'index.html')).size / 1024).toFixed(0) + ' KB) y dist/HILVANA-' + VERSION + '.html');
