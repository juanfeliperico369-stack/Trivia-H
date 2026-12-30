/* HILVANA · Sonido y música (3.0): todo lo hace el propio juego, sin archivos. Un tema tranquilo por tomo: contrabajo, caja de música
 * y una melodía corta de cada lugar, que vuelve cada ocho compases para que se quede en la cabeza. */
(function () {
  'use strict';
  let ctx = null, sal = null, mus = null, reloj = 0, paso = 0, prox = 0; const V = { efectos: true, musica: true };
  function abrir() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); sal = ctx.createGain(); sal.gain.value = .5; sal.connect(ctx.destination); mus = ctx.createGain(); mus.gain.value = .32; mus.connect(sal); } catch (e) { return false; } }
    if (ctx.state === 'suspended') ctx.resume(); return true;
  }
  function nota(f, t, d, vol, tipo, a) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo || 'triangle'; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(a || sal); o.start(t); o.stop(t + d + .02); return o; }
  function ruido(t, d, vol, f) { const n = ctx.sampleRate * d | 0, b = ctx.createBuffer(1, n, ctx.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f || 1800; g.gain.value = vol; s.connect(q); q.connect(g); g.connect(sal); s.start(t); }
  const FX = {
    toca: t => nota(520, t, .07, .12), pasa: t => ruido(t, .16, .22, 2600),
    cose: (t, m) => { ruido(t, .05, .3, 4200); nota(330 * Math.pow(1.1892, Math.min(8, m || 1)), t + .02, .2, .22); },
    doble: (t, m) => { ruido(t, .05, .3, 4200); const f = 330 * Math.pow(1.1892, Math.min(8, m || 1)); nota(f, t + .02, .2, .22); nota(f * 1.5, t + .09, .26, .2); },
    no: t => { nota(150, t, .16, .22, 'square'); }, suelta: t => { ruido(t, .1, .2, 900); nota(260, t, .1, .1); },
    listo: t => [523, 659, 784].forEach((f, k) => nota(f, t + k * .11, .3, .2)), logro: t => [392, 523, 659, 784, 1047].forEach((f, k) => nota(f, t + k * .1, .45, .2)),
    pierde: t => [330, 277, 220].forEach((f, k) => nota(f, t + k * .16, .3, .18)), tic: t => nota(880, t, .07, .16), fin: t => nota(300, t, .45, .2)
  };
  function fx(n, m) { if (V.efectos && FX[n] && abrir()) try { FX[n](ctx.currentTime, m); } catch (e) {} }
  // Raíz (nota MIDI), pulso y escala de cada tomo
  const TEMAS = [[50, 84, 0], [55, 104, 1], [45, 66, 2], [52, 96, 0], [49, 72, 2], [47, 70, 0], [54, 80, 1], [57, 108, 1], [46, 64, 2], [50, 76, 0]], ESC = [[0, 3, 5, 7, 10], [0, 2, 4, 7, 9], [0, 2, 3, 7, 8]];
  // La melodía de cada tomo: 16 pasos por compás doble, en grados de su escala (5 a 9: una octava arriba · «.»: silencio)
  const MELO = ['0.2.4.3.2.0.2...', '4.5.4.2.0.24.4..', '0...3...2.1.0...', '0.02.3.4.32.0...', '4..3..2.1..2..0.', '0.4..3.2.4..5...', '0.2.4.5.7.5.4.2.', '0024.0.5.4.420..', '0..1..3..5..4...', '0.2.4.7.5.4.2.4.'], FIN = ['4.3.2.0.', '2.4.5...', '1...0...', '3.2.0...', '3..2..0.', '4.2.0...', '4.2.0...', '4.5.7...', '3.1.0...', '5.4.0...'];
  let tema = 0; const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  let sem = 7; const al = () => (sem = (sem * 9301 + 49297) % 233280) / 233280;
  function compas() {
    if (!ctx || !V.musica || document.hidden) return; const [r, bpm, e] = TEMAS[tema], d = 30 / bpm, E5 = ESC[e];
    if (prox < ctx.currentTime) prox = ctx.currentTime + .08;
    while (prox < ctx.currentTime + 1.2) {
      const q = paso % 16, ac = [0, 0, 3, 2][(paso >> 4) % 4];
      if (q % 8 === 0) nota(hz(r - 12 + E5[ac]), prox, d * 6, .34, 'sine', mus);
      if (q % 8 === 6 && al() < .5) nota(hz(r - 12 + E5[(ac + 3) % 5]), prox, d * 2, .2, 'sine', mus);
      const c8 = (paso >> 3) % 16, canta = c8 % 8 < 6, m = c8 % 8 < 4 ? MELO[tema][paso % 16] : FIN[tema][paso % 8];
      if (canta) { if (m !== '.') nota(hz(r + 24 + E5[m % 5] + (m > 4 ? 12 : 0)), prox, d * 3, .13, 'triangle', mus); }
      else if (al() < (q % 2 ? .22 : .5)) nota(hz(r + 24 + E5[Math.floor(al() * 5)] - (al() < .4 ? 12 : 0)), prox, d * 3.5, .1, 'triangle', mus);
      prox += d; paso++;
    }
  }
  const Sonido = {
    V, fx, musica(t) { if (t != null) tema = t % 10; if (V.musica && abrir() && !reloj) { prox = 0; reloj = setInterval(compas, 400); } if (!V.musica && reloj) { clearInterval(reloj); reloj = 0; } },
    vibrar(p) { try { if (V.vibra !== false && navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  };
  document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume(); });
  window.Sonido = Sonido;
})();
