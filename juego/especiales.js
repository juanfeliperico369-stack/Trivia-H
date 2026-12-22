/* HILVANA · F2: cartas especiales y retos de propósito. Cada una se puede apagar en la pantalla de inicio.
 * Una carta especial sale con el turno, más o menos 1 de cada 3, y da +1 extra si el grupo vota «Sí».
 * Dibujos propios con el mismo trazo de hilo de las 50 cartas (viewBox 0 0 64 64). */
window.HILVANA_ESP = (function () {
  'use strict';
  const p = d => '<path d="' + d + '"/>';
  // k: clave · n: nombre · d: qué hacer (normal) · dc: qué hacer en la cadena · ico: dibujo
  const CARTAS = {
    giro: { n: 'Giro inesperado', d: 'A mitad de tu historia, algo lo cambia todo: lo que iba bien sale mal, o al revés.', dc: 'Tu parte le da la vuelta a lo que se venía contando, sin perder la lógica.',
      ico: p('M14 24a18 18 0 0 1 32-6') + p('M46 10v8h-8') + p('M50 40a18 18 0 0 1-32 6') + p('M18 54v-8h8') },
    flashback: { n: 'Flashback', d: 'Cuenta tu historia empezando por el final y luego explica cómo se llegó ahí.', dc: 'Cuenta algo que pasó ANTES de todo lo que se ha contado. Tu carta va al comienzo del hilo.',
      ico: '<circle cx="34" cy="34" r="18"/>' + p('M34 22v12l-8 5') + p('M10 22l6 8 8-5') + p('M16 30a20 20 0 0 1 4-12') },
    mentiroso: { n: 'Narrador mentiroso', d: 'Mete una mentira en tu historia. Si el grupo no descubre cuál fue, ganas el extra.', dc: 'Mete una mentira en tu parte. Si el grupo no descubre cuál fue, ganas el extra.',
      ico: p('M10 16h44v26H30l-10 10v-10H10z') + p('M18 29l5-5 5 5 5-5 5 5 5-5 5 5'), mentira: true },
    comodin: { n: 'Comodín', d: 'Antes de empezar, toca una de tus cartas para cambiarla por otra del mismo tipo.', dc: 'Antes de empezar, toca tu carta para cambiarla por otra.',
      ico: '<rect x="16" y="10" width="32" height="44" rx="5"/>' + p('M32 20l3.5 7.5 8 1-6 5.5 1.6 8-7.1-4-7.1 4 1.6-8-6-5.5 8-1z'), comodin: true }
  };
  // Retos de propósito: una condición más para la historia (también +1 extra).
  const RETOS = [
    'Tu historia debe terminar bien.', 'Tu historia debe terminar mal, pero con gracia.', 'Sin decir el nombre de tus cartas: descríbelas.',
    'Alguien de tu historia debe pedir perdón.', 'Debe aparecer un sonido: imítalo.', 'Cuéntala como si fuera una noticia de última hora.',
    'Cuéntala susurrando, como un secreto.', 'Tiene que pasar en un solo día.', 'Debe haber un malentendido.', 'Un personaje cambia de opinión.',
    'Termina con una pregunta.', 'Empieza con «Nadie lo creía, pero…».', 'Sin decir la palabra «entonces».', 'Debe haber una promesa que se cumple.',
    'Que el lugar sea tan importante como el personaje.', 'Debe aparecer un animal que no está en tus cartas.', 'Cuéntala como una abuela en la cocina.',
    'Que tenga una moraleja al final.', 'Alguien encuentra algo que no buscaba.', 'Debe llover en algún momento.'
  ];
  const ICO_RETO = '<circle cx="32" cy="32" r="20"/><circle cx="32" cy="32" r="11"/><circle class="r" cx="32" cy="32" r="3"/>' + p('M46 18l10-10M50 8h6v6');
  const OPCIONES = { giro: 'Giro', flashback: 'Flashback', mentiroso: 'Mentiroso', comodin: 'Comodín', retos: 'Retos' };
  const PROB = 0.34, PROB_RETO = 0.2;
  // Decide qué especial y qué reto tocan en este turno. al: función de azar (Math.random por defecto, para el bot).
  function tirar(activas, modo, al) {
    al = al || Math.random;
    if (!Array.isArray(activas) || modo === 'rapido') return { esp: null, reto: null };
    const disp = activas.filter(k => CARTAS[k]);
    const esp = disp.length && al() < PROB ? disp[Math.floor(al() * disp.length)] : null;
    const reto = activas.indexOf('retos') >= 0 && !esp && al() < PROB_RETO ? RETOS[Math.floor(al() * RETOS.length)] : null;
    return { esp, reto };
  }
  const validar = a => Array.isArray(a) ? Object.keys(OPCIONES).filter(k => a.indexOf(k) >= 0) : Object.keys(OPCIONES);
  return { CARTAS, RETOS, ICO_RETO, OPCIONES, tirar, validar };
})();
