#!/usr/bin/env node
/* HILVANA · El ícono sale de la misma tela que los dibujos del juego (juego/escenas.js).
 * node tools/icono.js → juego/icono.svg, los PNG de la web y los de Android (normal y adaptable). Necesita Playwright. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
global.window = {}; require('../juego/escenas.js'); const E = window.Escenas, T = E.T;
const mano = (d, a) => E.mano(d, a || 5).d, H = 'M112 104l92-14 8 122 92-10-8-118 96-6 18 328-96 14-6-132-84 6 6 132-100 8z';
const tela = '<pattern id="c" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(6)"><path fill="' + T + '" opacity=".1" d="M0 0h32v64H0z"/><path fill="' + T + '" opacity=".1" d="M0 0h64v32H0z"/></pattern><pattern id="r" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><path fill="' + T + '" opacity=".1" d="M0 0h14v34H0z"/></pattern>';
const y = x => 262 + 26 * Math.sin(x / 58) + 10 * Math.sin(x / 23), tr = (a, b) => { let s = 'M' + a + ' ' + y(a).toFixed(1); for (let x = a + 12; x <= b; x += 12) s += 'L' + x + ' ' + y(x).toFixed(1); return s; };
const hilo = (d, c, w) => '<path fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" d="' + d + '"/>';
const fondo = '<path fill="#e9b53c" d="M-60-60h632v632H-60z"/><path fill="url(#c)" d="M-60-60h632v632H-60z"/>', h = mano(H), enc = tr(150, 200) + tr(234, 288) + tr(330, 380);
const letra = '<g stroke-linejoin="round"><path fill="' + T + '" stroke="' + T + '" stroke-width="56" transform="translate(8 14)" opacity=".9" d="' + h + '"/><path fill="#fbf0d6" stroke="#fbf0d6" stroke-width="48" d="' + h + '"/>' + hilo(tr(84, 432), T, 31) + hilo(tr(84, 432), '#fff3da', 19) +
  '<path fill="#8f2420" stroke="#8f2420" stroke-width="10" transform="translate(3 6)" d="' + h + '"/><path fill="#dc4a36" stroke="#dc4a36" stroke-width="8" d="' + h + '"/><path fill="url(#r)" d="' + h + '"/><path fill="none" stroke="#ffe3cf" stroke-width="6" stroke-dasharray="24 15" transform="translate(18 18) scale(.93)" d="' + h + '"/></g>' +
  hilo(enc, T, 31) + hilo(enc, '#fff3da', 19) + '<path fill="#e9edf5" stroke="' + T + '" stroke-width="11" stroke-linejoin="round" d="M424 ' + (y(432) + 6).toFixed(0) + 'q14-96 44-162 18-22 26 4-14 84-60 164z"/><path stroke="' + T + '" stroke-width="7" stroke-linecap="round" d="M476 138l-8 26"/>';
const svg = (g, v) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (v || '0 0 512 512') + '"><defs>' + tela + '</defs>' + g + '</svg>';
const pleno = svg(fondo + letra); fs.writeFileSync(path.join(R, 'juego/icono.svg'), pleno + '\n');
(async () => {
  const n = await require('playwright').chromium.launch(), p = await n.newPage();
  const png = async (s, t, sal, limpio) => { await p.setViewportSize({ width: t, height: t }); await p.setContent('<style>*{margin:0}svg{display:block;width:' + t + 'px;height:' + t + 'px}</style>' + s); fs.mkdirSync(path.dirname(path.join(R, sal)), { recursive: true }); await p.screenshot({ path: path.join(R, sal), omitBackground: !!limpio }); };
  for (const t of [180, 192, 512]) await png(pleno, t, 'juego/icono-' + t + '.png');
  for (const t of [48, 72, 96, 144, 192]) await png(pleno, t, 'android/iconos/ic_launcher-' + t + '.png');
  // Adaptable (Android 8 o más): la letra cabe en el círculo seguro y el fondo es la tela sola
  await png(svg(letra, '-190 -178 880 880'), 432, 'android/res/mipmap-xxxhdpi/ic_frente.png', true); await png(svg(fondo), 432, 'android/res/mipmap-xxxhdpi/ic_fondo.png');
  await n.close();
})();
