// HILVANA · construye la versión publicable:
//   node tools/build.js  →  dist/web/ (un solo index.html con CSP por hash, manifest, service worker e íconos)
//                            dist/HILVANA-<versión>.html (un solo archivo: doble clic, sin internet)
//                            dist/web/descargas/ (ese HTML, la APK si está en dist/, sumas y página: tools/descargas.js)
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const R = path.join(__dirname, '..'), J = f => fs.readFileSync(path.join(R, 'juego', f), 'utf8');
const VERSION = (J('app.js').match(/VERSION = '([\d.]+)'/) || [])[1];
const js = ['iconos.js', 'contenido.js', 'especiales.js', 'app.js'].map(J).join('\n;\n');
if (/<\/script/i.test(js)) throw new Error('El JS contiene </script>');
const css = J('estilo.css');
const sha = s => "'sha256-" + crypto.createHash('sha256').update(s, 'utf8').digest('base64') + "'";
const SW = 'if("serviceWorker"in navigator&&location.protocol==="https:")addEventListener("load",function(){navigator.serviceWorker.register("./sw.js").catch(function(){})});';
function html(web) {
  const scripts = [js].concat(web ? [SW] : []);
  const csp = "default-src 'none'; script-src " + scripts.map(sha).join(' ') + "; style-src " + sha(css) + "; img-src 'self' data:; manifest-src 'self'; connect-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'";
  const ico = 'data:image/svg+xml,' + encodeURIComponent(J('icono.svg').trim());
  return J('index.html')
    .replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '<meta http-equiv="Content-Security-Policy" content="' + csp + '">')
    .replace('<link rel="icon" href="icono.svg" type="image/svg+xml">', '<link rel="icon" href="' + ico + '" type="image/svg+xml">' + (web ? '\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icono-180.png">' : ''))
    .replace('<link rel="stylesheet" href="estilo.css">', () => '<style>' + css + '</style>')
    .replace(/<script src="iconos\.js"><\/script><script src="contenido\.js"><\/script><script src="especiales\.js"><\/script><script src="app\.js"><\/script>/, () => scripts.map(s => '<script>' + s + '</script>').join(''));
}
const W = path.join(R, 'dist', 'web');
fs.mkdirSync(W, { recursive: true });
fs.writeFileSync(path.join(W, 'index.html'), html(true));
fs.writeFileSync(path.join(R, 'dist', 'HILVANA-' + VERSION + '.html'), html(false));
fs.copyFileSync(path.join(R, 'juego', 'icono.svg'), path.join(W, 'icono.svg'));
for (const f of ['icono-180.png', 'icono-192.png', 'icono-512.png']) { const o = path.join(R, 'juego', f); if (fs.existsSync(o)) fs.copyFileSync(o, path.join(W, f)); }
fs.writeFileSync(path.join(W, 'manifest.webmanifest'), JSON.stringify({
  name: 'HILVANA · Cartas para Historias', short_name: 'HILVANA', lang: 'es-CO', start_url: './', scope: './', display: 'standalone',
  background_color: '#f4eee1', theme_color: '#1f2a4a', description: 'Cartas para contar historias rápidas y verosímiles contra el reloj.',
  icons: [{ src: 'icono.svg', sizes: 'any', type: 'image/svg+xml' }, { src: 'icono-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icono-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }]
}, null, 1));
const CACHE = 'hilvana-v' + VERSION;
fs.writeFileSync(path.join(W, 'sw.js'), "const C='" + CACHE + "',A=['./','./index.html','./manifest.webmanifest','./icono.svg'];\n" +
  "self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});\n" +
  "self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});\n" +
  "self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});\n");
fs.writeFileSync(path.join(W, '.nojekyll'), '');
const DD = path.join(W, 'descargas'); fs.mkdirSync(DD, { recursive: true });
for (const f of ['HILVANA-' + VERSION + '.html', 'HILVANA-' + VERSION + '.apk']) { const o = path.join(R, 'dist', f); if (fs.existsSync(o)) fs.copyFileSync(o, path.join(DD, f)); }
require('./descargas.js');
console.log('HILVANA ' + VERSION + ' → dist/web (' + (fs.statSync(path.join(W, 'index.html')).size / 1024).toFixed(0) + ' KB) y dist/HILVANA-' + VERSION + '.html');
