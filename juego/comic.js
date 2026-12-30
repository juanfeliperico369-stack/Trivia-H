/* HILVANA · Cómic (2.2): viñetas, símbolos de los hilos, reversos, retratos, golpes y logotipo. Todo vectorial y propio.
 * Los dibujos salen de escenas.js (tela y tinta); aquí se componen. Los colores los pone estilo.css con variables. */
(function () {
  'use strict';
  const ICO = window.HILVANA_ICONOS, CA = window.HISTORIAS.cartas, H = window.Hilos, Es = window.Escenas;
  const p = d => '<path d="' + d + '"/>', f = n => Math.round(n * 10) / 10;
  const POLILLA = p('M32 26C22 8 6 10 5 20c-1 9 8 15 24 14') + p('M32 26C42 8 58 10 59 20c1 9-8 15-24 14') + p('M29 34C16 34 12 44 17 51c5 5 13-3 14-12M35 34c13 0 17 10 12 17-5 5-13-3-14-12') +
    '<ellipse cx="32" cy="36" rx="4.5" ry="13"/>' + p('M30 24q-3-9-10-13M34 24q3-9 10-13') + '<circle cx="17" cy="21" r="4"/><circle cx="47" cy="21" r="4"/><circle class="r" cx="17" cy="21" r="1.4"/><circle class="r" cx="47" cy="21" r="1.4"/><circle class="r" cx="30" cy="30" r="1.3"/><circle class="r" cx="34" cy="30" r="1.3"/>' + p('M28 38h8M28.500 42h7');
  const AGUJA = p('M14 50L46 18') + p('M46 18c4-6 9-7 8-3s-4 5-8 3z') + '<path class="hilo-v" d="M51 14c10 8-6 14-14 12S20 30 28 38s18 2 20 10-12 10-18 6"/>';
  // Los dibujos de línea también pasan por la mano: ninguna recta queda de regla
  const LINEA = {}, dibujo = i => LINEA[i] || (LINEA[i] = (i === 'P' ? POLILLA : i === 'aguja' ? AGUJA : ICO[CA[i][2]] || '').replace(/ d="([^"]+)"/g, (m, d) => ' d="' + Es.mano(d, .9).d + '"'));
  const svg = (i, cl) => '<svg class="ilu-s ' + (cl || '') + '" viewBox="0 0 64 64" aria-hidden="true">' + Es.color(i, dibujo(i)) + dibujo(i) + '</svg>';
  // Un símbolo por hilo: se reconocen por la forma, no solo por el color
  const SIM = {
    M: p('M7 8a5 5 0 1 1 6 5q-1 .6-1 3') + '<circle class="r" cx="12" cy="19.500" r="1.500"/>', R: p('M4 10q8 14 16 0z') + p('M7 5v1M17 5v1'), S: p('M13 2L5 13h6l-2 9 10-13h-7z'), V: p('M3 12h16M13 5l7 7-7 7'),
    G: p('M12 2l2.500 7.500L22 12l-7.500 2.500L12 22l-2.500-7.500L2 12l7.500-2.500z'), C: p('M12 21C2 13 4 4 9 5q2 .5 3 3 1-2.500 3-3c5-1 7 8-3 16z'), I: p('M8 16a6 6 0 1 1 8 0v2H8zM9 21h6'), F: p('M4 21L9 7l8 8zM15 3v3M20 5l-2 2M21 11h-3')
  };
  const simbolo = h => '<svg class="sim h-' + h + '" viewBox="0 0 24 24" aria-hidden="true">' + SIM[h] + '</svg>';
  let uid = 0;
  // Una viñeta: el lugar atrás y alguien adelante. quien: carta, 'P' o '' (nadie). Si no hay lugar, detrás va un retazo de tela del color del tomo
  function vineta(quien, escena, sem, an, al, tam, animo) {
    const r = H.azar((sem || 1) * 97 + 13), W = an || 320, Y = al || 200, lugar = Es.hay(escena); r(); r(); let s = '<rect class="v-f" width="' + W + '" height="' + Y + '"/>';
    if (lugar) s += Es.escena(escena, W, Y, sem || 0);
    else { const q = W * (.3 + r() * .3), e = 'rvlfe'[Math.floor(r() * 5)], d = Es.mano('M' + f(q) + ' -8L' + (W + 8) + ' -8V' + (Y + 8) + 'L' + f(q - W * .18) + ' ' + (Y + 8) + 'z', 3).d, b = Es.mano('M-8 ' + f(Y * .84) + 'L' + (W + 8) + ' ' + f(Y * .8) + 'V' + (Y + 8) + 'H-8z', 3).d; s += '<rect width="' + W + '" height="' + Y + '" fill="url(#te-' + e + 'n)" opacity=".12"/><path class="v-a" d="' + d + '"/><path class="v-p" d="' + d + '"/><path class="v-s" d="' + b + '"/><path class="v-p v-q" d="' + b + '"/>'; }
    const pinta = (q, medio) => { const z = Math.min(Y * (tam || .93) / 170, W * .86 / 130), a = 130 * z, zq = r() < .5; s += Es.figura(q, medio ? (W - a) / 2 : zq ? W * .04 : W * .96 - a, Y - 170 * z, z, q !== 'P' && !Es.cosa(q) && !zq, animo); };
    if (quien !== '') pinta(quien); else if (Es.persona(escena)) pinta(escena, 1);
    return '<svg class="vin" data-luz="v|' + (lugar ? escena : -1) + '|' + (sem || 0) + '|' + quien + '|' + (tam || '') + '|' + (lugar ? '' : escena) + '|' + (animo || '') + '" viewBox="0 0 ' + W + ' ' + Y + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + s + '</svg>';
  }
  // Reversos: el mismo tamaño de la carta, con un motivo que se repite
  const MOT = {
    puntada: [16, 16, p('M2 8h8')], cruces: [16, 16, p('M4 4l8 8M12 4l-8 8')], espiga: [16, 12, p('M0 12l8-8 8 8')], rombos: [18, 26, p('M9 2l7 11-7 11-7-11z')], ondas: [20, 10, p('M0 5q5-6 10 0t10 0')], escamas: [16, 16, p('M0 0a8 8 0 0 0 16 0M-8 8a8 8 0 0 0 16 0M8 8a8 8 0 0 0 16 0')],
    estrellas: [22, 22, p('M11 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z')], ojos: [26, 18, p('M2 9q11-12 22 0-11 12-22 0z') + '<circle cx="13" cy="9" r="3"/>'], botones: [22, 22, '<circle cx="11" cy="11" r="8"/>' + p('M8 8h.1M14 8h.1M8 14h.1M14 14h.1')], agujas: [14, 28, p('M7 2v24M5 5q2-5 4 0l-2 4z')],
    laberinto: [20, 20, p('M0 4h16v12H4V8h8v4')], sol: [30, 30, '<circle cx="15" cy="15" r="5"/>' + p('M15 2v5M15 23v5M2 15h5M23 15h5M6 6l3 3M21 21l3 3M24 6l-3 3M9 21l-3 3')], luna: [22, 22, p('M14 3a8 8 0 1 0 5 12 7 7 0 0 1-5-12z')], polillas: [32, 26, p('M16 10C10 0 2 4 4 10s8 5 12 2c4 3 10 4 12-2S22 0 16 10zM16 12v10M15 9l-3-6M17 9l3-6')]
  };
  function reverso(id) { const m = MOT[id] || MOT.puntada, k = 'r' + (++uid); return '<svg class="rev" viewBox="0 0 100 140" aria-hidden="true"><defs><pattern id="' + k + '" width="' + m[0] + '" height="' + m[1] + '" patternUnits="userSpaceOnUse">' + m[2] + '</pattern></defs><rect class="rf" width="100" height="140"/><rect x="8" y="8" width="84" height="124" rx="6" fill="url(#' + k + ')"/><rect class="rb" x="8" y="8" width="84" height="124" rx="6"/></svg>'; }
  const cabeza = id => { id = id === 'P' || id === 'aguja' ? id : +id; return id === 'aguja' ? svg(id) : Es.muestra(id); };
  const retrato = (id, cl) => '<span class="retrato ' + (cl || '') + '">' + cabeza(id) + '</span>';
  // Onomatopeyas: estrella de tinta con el texto encima
  function golpe(txt, estilo, n) {
    const r = H.azar((n || 1) * 31 + txt.length), pts = []; const N = 22; for (let k = 0; k < N; k++) { const a = k / N * 6.283, q = (k % 2 ? 62 : 92) + r() * 22; pts.push(f(160 + Math.cos(a) * q * 1.45) + ' ' + f(80 + Math.sin(a) * q * .72)); }
    const e = document.createElement('div'); e.className = 'golpe g-' + (estilo || 'estalla'); e.setAttribute('aria-hidden', 'true');
    e.innerHTML = '<svg viewBox="0 0 320 160"><path class="g-e" d="M' + pts.join('L') + 'z"/><text x="160" y="98" text-anchor="middle">' + txt.replace(/[<&]/g, '') + '</text></svg>'; document.body.appendChild(e); setTimeout(() => e.remove(), 900);
  }
  const LOGO = Es.logo();
  window.Comic = { svg, dibujo, simbolo, vineta, reverso, retrato, cabeza, golpe, LOGO, MOT };
})();
