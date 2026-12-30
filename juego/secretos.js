/* HILVANA · Puntadas secretas (2.2.1): seis sorpresas escondidas. Se guardan en este dispositivo y no cambian la campaña. */
(function () {
  'use strict';
  const { T, C, S: SON, K, ACC, esc, aviso, leer, escribir, capa, btn, AJ } = window.HV, CLAVE = 'hilvana.secretos';
  // n: nombre · p: la pista · d: lo que se lee al encontrarla
  const L = {
    polilla: { n: 'La carta que faltaba', p: 'Siete puntadas sobre el nombre del juego.', d: 'La Polilla entró al mazo de «Con tu gente».' },
    cosquillas: { n: 'Cosquillas', p: 'Tu retrato de la portada no aguanta cinco toques.', d: 'Más vale hilo en mano que ciento volando.' },
    medianoche: { n: 'Medianoche', p: 'Hay historias que solo abren a las doce.', d: 'A esta hora las historias se cuentan solas.' },
    fecha: { n: 'Fecha bordada', p: 'Vuelve una noche de velitas, de brujas o de inocentes.', d: 'Hoy el pueblo de Retazo está de fiesta.' },
    invitada: { n: 'Invitada de honor', p: 'Invita a la Polilla a jugar con tu gente.', d: 'La Polilla no cuenta historias: se las come.' },
    respuesta: { n: 'La respuesta', p: 'Cose cuarenta y dos cartas en el Hilo infinito.', d: 'Cuarenta y dos. Ahora falta la pregunta.' }
  };
  const DIAS = { '12-7': 'Noche de velitas: prende una historia.', '12-8': 'Noche de velitas: prende una historia.', '10-31': 'Noche de brujas: que tenga lógica y que asuste.', '12-28': 'Día de inocentes: una de estas historias es mentira.' };
  const TOT = Object.keys(L).length; let V = leer(CLAVE); V = Array.isArray(V) ? Object.keys(L).filter(k => V.indexOf(k) >= 0) : [];
  const tiene = k => V.indexOf(k) >= 0;
  // Encontrar una puntada: solo la primera vez da el premio
  function halla(k, sinPremio) {
    if (tiene(k)) { if (!sinPremio) aviso(T(L[k].d)); return false; }
    const o = leer(CLAVE); if (Array.isArray(o)) V = Object.keys(L).filter(q => tiene(q) || o.indexOf(q) >= 0); if (!tiene(k)) V.push(k); escribir(CLAVE, V); C.sumar(0, 5); if (!navigator.userActivation || navigator.userActivation.hasBeenActive) { SON.fx('logro'); SON.vibrar([30, 40, 60]); } K.golpe('★', C.puesto('golpe'), V.length); aviso(T('Puntada secreta: {0}', T(L[k].n)) + ' · ' + T(L[k].d)); return true;
  }
  // Toques seguidos en el mismo sitio: si pasan más de dos segundos, se empieza de nuevo
  const cuenta = (n, k) => { let v = 0, t = 0; return () => { const a = Date.now(); v = a - t < 2000 ? v + 1 : 1; t = a; if (!AJ.calma) SON.fx('toca'); if (v >= n) { v = 0; if (halla(k) && window.Solo) setTimeout(() => { if (document.querySelector('.portada')) window.Solo.inicio(); }, 1200); } }; };
  ACC.sLogo = cuenta(7, 'polilla'); ACC.sCara = cuenta(5, 'cosquillas');
  // La frase de la portada cambia a medianoche y en tres fechas
  function lema(f) { f = f || new Date(); const d = DIAS[(f.getMonth() + 1) + '-' + f.getDate()]; return d ? ['fecha', d] : f.getHours() === 0 ? ['medianoche', L.medianoche.d] : null; }
  ACC.secretos = () => capa('<h2>' + esc(T('Puntadas secretas')) + ' · ' + V.length + '/' + TOT + '</h2><ol class="pide secretas">' + Object.keys(L).map(k => '<li' + (tiene(k) ? ' class="si"' : '') + '><b>' + (tiene(k) ? esc(T(L[k].n)) : '?') + '</b> ' + esc(T(tiene(k) ? L[k].d : L[k].p)) + '</li>').join('') + '</ol>' + btn('cerrar', esc(T('Volver')), 'sec'));
  const boton = () => V.length ? '<button class="mini secreto" data-a="secretos">' + esc(T('Puntadas secretas')) + ' · ' + V.length + '/' + TOT + '</button>' : '';
  window.Secretos = { L, TOT, tiene, halla, lema, boton, get total() { return V.length; } };
})();
