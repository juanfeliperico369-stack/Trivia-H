/* HILVANA · ilustraciones propias de las 50 cartas (trazo de línea, viewBox 0 0 64 64, sin rellenos ajenos).
 * Cada dibujo es original: formas simples con el trazo «de hilo» del juego. Se pintan con currentColor. */
window.HILVANA_ICONOS = (function () {
  const c = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>';
  const p = d => '<path d="' + d + '"/>';
  const ojo = (x, y) => '<circle class="r" cx="' + x + '" cy="' + y + '" r="1.6"/>';
  return {
    // ---------- cartas especiales (F2) ----------
    'Giro inesperado': p('M14 30a18 18 0 0 1 31-12') + p('M46 9v10H36') + p('M50 34a18 18 0 0 1-31 12') + p('M18 55V45h10'),
    'Flashback': c(35, 34, 19) + p('M35 23v11l8 5') + p('M8 20l6 8 8-6') + p('M14 28a21 21 0 0 1 4-10'),
    'Narrador mentiroso': p('M8 22c15-7 33-7 48 0-1 17-9 26-24 26S9 39 8 22z') + p('M18 31c3-4 8-4 11 0M35 31c3-4 8-4 11 0') + p('M25 40c4 3 10 3 14 0'),
    'Comodín': p('M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z') + c(32, 31, 4),
    'Reto': c(32, 32, 21) + c(32, 32, 12) + '<circle class="r" cx="32" cy="32" r="3.5"/>' + p('M46 18l10-10M50 8h6v6'),
    // ---------- personajes ----------
    'Perro bailarín': p('M20 30c0-8 6-13 13-13s12 5 12 12-5 11-12 11-13-3-13-10z') + p('M21 24l-6-6 1 11M44 24l6-6-1 11') + ojo(28, 28) + ojo(38, 28) + p('M30 35q3 3 6 0') + p('M26 40l-6 12M40 40l8 10M20 52h-4M48 50l4 2') + p('M12 12l3 3M52 10l-2 4M8 22h4'),
    'Abuela detective': c(32, 26, 10) + c(32, 15, 4) + p('M24 50c0-10 4-14 8-14s8 4 8 14') + c(28, 27, 3) + c(36, 27, 3) + p('M31 27h2') + c(48, 44, 6) + p('M52 48l6 6') + p('M28 32q4 2 8 0'),
    'Robot que llora': '<rect x="20" y="16" width="24" height="20" rx="3"/>' + p('M32 10v6M29 10h6') + ojo(27, 25) + ojo(37, 25) + p('M27 29v4M27 36v2') + p('M28 32h0') + '<rect x="22" y="38" width="20" height="14" rx="2"/>' + p('M22 42h-6v6M42 42h6v6M28 52v6M36 52v6') + p('M29 33q3-2 6 0'),
    'Mago jubilado': p('M20 26l12-18 12 18z') + p('M18 26h28') + c(32, 33, 7) + p('M25 38q7 12 14 0') + p('M26 52v-10M38 52v-10') + p('M44 30l2 22M42 52h8') + p('M30 16l1 1M35 20l1 1'),
    'Astronauta perdida': c(32, 24, 12) + '<rect x="24" y="19" width="16" height="10" rx="5"/>' + p('M22 36h20v16H22zM22 40l-7 6M42 40l7-4M27 52v6M37 52v6') + p('M48 12l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM12 16h4M14 14v4') + p('M50 30q4 4 0 8'),
    'Loro que miente': p('M26 54c-6-8-6-24 4-30 8-5 16 0 16 8 0 6-4 9-8 9') + p('M38 41c6 2 8 8 6 13') + p('M44 26q8 1 8 7-5-1-8-3') + ojo(38, 28) + p('M26 54l-4 6M30 54l2 6') + p('M14 14q4-4 8 0t8 0') + p('M20 22h6'),
    'Chef sin olfato': p('M22 22c-4 0-6-4-4-7 2-3 5-2 6-1 1-4 5-6 8-6s7 2 8 6c1-1 4-2 6 1s0 7-4 7z') + p('M23 22v6h18v-6') + c(32, 37, 8) + ojo(29, 35) + ojo(35, 35) + p('M31 39h2M28 42q4 2 8 0') + p('M24 52c0-4 3-6 8-6s8 2 8 6') + p('M44 34l6-3M44 38h6'),
    'Fantasma tímido': p('M20 52V28c0-8 5-14 12-14s12 6 12 14v24l-4-4-4 4-4-4-4 4-4-4z') + ojo(28, 28) + ojo(36, 28) + p('M29 35q3-2 6 0') + p('M22 38q-6-2-4 4M42 38q6-2 4 4') + p('M48 14l3-3M52 20h4'),
    'Príncipe sin reino': p('M24 18l2-8 3 5 3-6 3 6 3-5 2 8z') + c(32, 26, 7) + p('M22 54l4-18h12l4 18') + p('M26 36l6 8 6-8') + p('M12 54h40') + p('M14 46l4 8M50 46l-4 8'),
    'Espía torpe': p('M18 22h28M22 22l3-8h14l3 8') + c(32, 28, 6) + '<rect x="24" y="26" width="7" height="4" rx="1"/><rect x="33" y="26" width="7" height="4" rx="1"/>' + p('M22 54l4-18h12l4 18M26 36l6 4 6-4') + p('M46 50l6 4M50 46l4 2') + p('M14 52q2-3 5 0'),
    'Vampiro vegetariano': p('M18 24l14-10 14 10-4 2H22z') + c(32, 30, 7) + p('M29 34v2M35 34v2') + ojo(29, 29) + ojo(35, 29) + p('M14 54l10-18h16l10 18') + p('M32 38v8') + p('M48 30c2-6 8-6 8 0s-4 8-4 8-4-2-4-8zM52 24l1-4'),
    'Policía dormilón': p('M20 22h24l-2-7H22z') + p('M20 22q12 4 24 0') + c(32, 31, 8) + p('M27 30q2 2 4 0M33 30q2 2 4 0M30 35h4') + p('M22 54l3-14h14l3 14') + p('M30 44h4l-2 3z') + p('M46 14h6l-6 6h6M50 6h4l-4 4h4'),
    'Dragón miedoso': p('M14 44c0-12 8-20 18-20s16 6 16 14') + p('M48 38c4 0 8 2 8 6s-4 6-8 4') + p('M24 26l-2-8 6 4M36 24l2-8 3 8') + ojo(40, 34) + p('M14 44q8 10 22 8l6 6') + p('M22 44l-2 8M32 48l-1 8') + p('M50 30q2-4 6-2'),
    'Profesora pirata': p('M18 22q14-10 28 0l-4 4H22z') + p('M28 16l4-2 4 2') + c(32, 31, 7) + p('M33 28l6 4-5 1z') + ojo(29, 30) + p('M22 54l3-14h14l3 14') + p('M46 26v24M46 26h8M46 32h6') + p('M12 44h6v8h-6z'),
    'Superhéroe sin poderes': c(32, 18, 6) + p('M22 24h20l-2 14h-16z') + p('M28 24l4 6 4-6') + p('M24 38l-2 16M40 38l2 16') + p('M22 26l-8 10M42 26l8-4') + p('M24 26q-14 10-8 26M40 26q14 10 8 26'),
    'Gato millonario': p('M20 30l-2-12 8 6M44 30l2-12-8 6') + c(32, 34, 12) + ojo(27, 32) + ojo(37, 32) + p('M30 38l2 2 2-2M20 38l-6-1M20 41l-6 2M44 38l6-1M44 41l6 2') + p('M24 14h16v8H24zM22 22h20') + c(50, 52, 5) + p('M50 49v6M48 51h4'),
    'Granjero inventor': p('M16 24q16-6 32 0M22 24l2-8h16l2 8') + c(32, 31, 7) + p('M22 54l3-16h14l3 16M28 38v16M36 38v16') + c(50, 36, 5) + p('M50 31v-4M55 36h4M50 41v4M45 36h-4') + p('M10 54h12'),
    // ---------- objetos ----------
    'Llave oxidada': c(20, 32, 9) + c(20, 32, 3) + p('M29 32h26M47 32v7M53 32v5') + p('M36 28l1-2M42 36l1 2M24 22l1-2'),
    'Radio que habla sola': '<rect x="12" y="24" width="40" height="28" rx="4"/>' + p('M18 24l22-12') + c(24, 38, 6) + p('M36 32h10M36 38h10M36 44h10') + p('M54 12q4 4 0 8M50 14q2 2 0 4'),
    'Mapa incompleto': p('M10 16l14-4 14 4 14-4v34l-14 4-14-4-14 4z') + p('M24 12v34M38 16v34') + p('M14 30q6-6 12 0t10 4') + p('M44 26l4 4M48 26l-4 4') + p('M52 40l-6 4 3 4'),
    'Reloj de arena roto': p('M20 10h24M20 54h24M22 10c0 12 10 14 10 22s-10 10-10 22M42 10c0 12-10 14-10 22s10 10 10 22') + p('M27 48h10') + p('M44 26l6-4M46 32l6 2M40 20l4-6'),
    'Caja que no se abre': p('M12 24l20-10 20 10v22l-20 10-20-10z') + p('M12 24l20 10 20-10M32 34v22') + '<rect x="28" y="40" width="8" height="8" rx="1"/>' + p('M30 40v-3a2 2 0 0 1 4 0v3') + p('M52 12l4-4M56 18h4'),
    'Violín encantado': p('M26 22c-4 2-4 8 0 10-6 2-6 12 0 16 4 3 8 3 12 0 6-4 6-14 0-16 4-2 4-8 0-10-4-2-8-2-12 0z') + p('M32 22V6M29 8h6') + p('M30 34l4 0M30 40h4') + p('M8 46l40-30') + p('M48 50l2-4 4-1-4-1-2-4-1 4-4 1 4 1z'),
    'Calcetín perdido': p('M24 10h14v24l10 8c4 3 2 10-4 10-3 0-6-2-8-4L26 40c-2-2-2-4-2-6z') + p('M24 16h14M24 22h14') + p('M48 18l2-6M52 22h4M50 26l4 2') + p('M30 46q2 2 4 1'),
    'Cámara del futuro': '<rect x="10" y="20" width="44" height="28" rx="5"/>' + c(32, 34, 9) + c(32, 34, 4) + p('M18 20l4-6h12l4 6') + p('M46 26h4') + p('M52 12l4-4M56 16h4M50 8l2-4'),
    'Carta sin remitente': '<rect x="10" y="18" width="44" height="30" rx="2"/>' + p('M10 18l22 16 22-16') + p('M10 48l16-14M54 48L38 34') + p('M28 8q4-4 8 0t8 0') + p('M32 54h0M24 56l2-2M40 56l-2-2'),
    'Espejo que miente': '<ellipse cx="32" cy="26" rx="14" ry="18"/>' + p('M32 44v10M24 58h16') + p('M26 18l6 6M28 30l8-8') + ojo(28, 26) + ojo(36, 26) + p('M28 32q4-3 8 0'),
    'Pastel gigante': p('M12 52h40M14 52V36h36v16M18 36V26h28v10') + p('M14 42q6 4 12 0t12 0t12 0M18 30q7 3 14 0t14 0') + p('M28 26v-6M36 26v-6') + p('M28 16q0-3 0-4M36 16q0-3 0-4'),
    'Celular sin batería': '<rect x="20" y="8" width="24" height="48" rx="4"/>' + p('M28 12h8') + '<rect x="26" y="26" width="12" height="16" rx="1"/>' + p('M30 24h4') + p('M29 38h6') + p('M48 20l6-6M14 44l-6 6'),
    'Sombrero mágico': p('M10 46q22 8 44 0') + p('M18 46V22c0-4 28-4 28 0v24') + p('M18 34q14 4 28 0') + p('M32 14l1 3 3 1-3 1-1 3-1-3-3-1 3-1z') + p('M20 10l1 2M46 8l-1 3M52 16h3'),
    'Brújula al revés': c(32, 32, 20) + c(32, 32, 2) + p('M32 34l-5 12 5-4 5 4zM32 30l5-12-5 4-5-4z') + p('M32 6v4M32 54v4M6 32h4M54 32h4') + p('M30 50h4'),
    'Planeta de juguete': c(32, 32, 13) + '<ellipse cx="32" cy="32" rx="26" ry="7" transform="rotate(-18 32 32)"/>' + p('M26 26q4-2 6 2M34 38q4 0 6-4') + p('M50 10l1 3 3 1-3 1-1 3-1-3-3-1 3-1z'),
    'Linterna eterna': p('M24 14h16l-2 10H26z') + '<rect x="26" y="24" width="12" height="28" rx="2"/>' + p('M30 30h4') + p('M14 6l8 6M32 2v8M50 6l-8 6') + p('M10 14l10 2M54 14l-10 2'),
    'Huevo dorado': p('M32 8c-10 0-18 16-18 28 0 11 8 18 18 18s18-7 18-18C50 24 42 8 32 8z') + p('M22 34q10 6 20 0') + p('M26 22l2 2M38 18l1 2') + p('M52 12l2-4M56 18h4M54 24l3 1'),
    // ---------- lugares ----------
    'Casa en la montaña': p('M4 54l18-28 10 14 8-10 20 24z') + p('M30 36h12v-6l-6-5-6 5z') + p('M35 36v-4h2v4') + p('M44 14q4-4 8 0M10 12h8'),
    'Tren nocturno': '<rect x="8" y="22" width="40" height="22" rx="3"/>' + p('M48 30h6v14h-6') + p('M14 28h8v6h-8zM28 28h8v6h-8z') + c(16, 48, 4) + c(40, 48, 4) + p('M4 54h56') + p('M50 10a6 6 0 1 0 6 8 5 5 0 0 1-6-8z'),
    'Isla desierta': p('M8 48q24-12 48 0') + p('M4 56q8-4 14 0t14 0t14 0t14 0') + p('M30 42c0-10 2-18 6-24') + p('M36 18c-6-4-14-2-16 2 6-1 10 0 16-2zM36 18c4-6 12-6 16-2-6 0-10 0-16 2zM36 18c2 6 0 12-4 14') + c(50, 10, 4),
    'Castillo en ruinas': p('M10 54V24h6v4h4v-4h6v8M38 54V30l4 2v-6h6v4h4v-4h4v30') + p('M26 32h12v22H26z') + p('M30 54v-8a2 2 0 0 1 4 0v8') + p('M4 54h56') + p('M20 18l4-6M14 14l2-4'),
    'Tienda de barrio': '<rect x="10" y="26" width="44" height="28"/>' + p('M8 26l4-12h40l4 12') + p('M8 26q6 6 12 0t12 0t12 0t12 0') + '<rect x="16" y="34" width="12" height="20"/><rect x="34" y="34" width="14" height="10"/>' + p('M26 44h0'),
    'Volcán dormido': p('M4 56l20-30h16l20 30z') + p('M24 26q8 6 16 0') + p('M28 18q2-4 4 0t4 0M30 10q2-4 4 0') + p('M24 40l4 4 4-4 4 4') + p('M48 12h4l-4 4h4'),
    'Colegio abandonado': p('M10 54V28l22-14 22 14v26') + '<rect x="28" y="40" width="8" height="14"/>' + p('M16 32h8v6h-8zM40 32h8v6h-8z') + p('M32 14V6h8v4h-8') + p('M16 32l8 6M48 32l-8 6') + p('M6 54h52'),
    'Nave espacial': p('M32 4c8 8 10 20 8 34H24c-2-14 0-26 8-34z') + c(32, 22, 4) + p('M24 32l-8 10v6l8-6M40 32l8 10v6l-8-6') + p('M28 42l-2 10M32 42v14M36 42l2 10') + p('M10 12h2M54 20h2M50 8h2'),
    'Fondo del mar': p('M4 12q7-4 14 0t14 0t14 0t14 0') + p('M18 50c-4-8 4-14 0-22M24 54c-4-10 6-14 2-24') + p('M36 34c6-6 14-6 18 0-4 6-12 6-18 0zM36 34l-6-4v8z') + ojo(48, 33) + c(44, 20, 2) + c(48, 14, 1.5) + p('M4 56h56'),
    'Circo ambulante': p('M8 52l6-26 18-16 18 16 6 26z') + p('M32 10v42M14 26q9 6 18 0t18 0') + p('M26 52v-10q6-6 12 0v10') + p('M32 10V4l6 2-6 2'),
    'Hospital a medianoche': '<rect x="10" y="20" width="44" height="34"/>' + p('M28 30h8M32 26v8') + p('M16 40h6v6h-6zM42 40h6v6h-6zM28 44h8v10h-8z') + p('M46 6a6 6 0 1 0 6 8 5 5 0 0 1-6-8z'),
    'Bosque que susurra': p('M14 54V40M14 40l-8 0 8-14 8 14z') + p('M32 54V36M32 36h-10l10-22 10 22z') + p('M50 54V42M50 42h-8l8-14 8 14z') + p('M4 54h56') + p('M40 10q4-2 6 0M46 6q4-2 8 0'),
    'Bus intermunicipal': '<rect x="6" y="18" width="52" height="28" rx="5"/>' + p('M6 30h52M12 22h8v8M24 22h8v8M36 22h8v8M48 22h6v8') + c(16, 48, 4) + c(46, 48, 4) + p('M2 54h60') + p('M10 38h4'),
    'Estadio vacío': '<ellipse cx="32" cy="38" rx="26" ry="12"/>' + '<ellipse cx="32" cy="38" rx="16" ry="6"/>' + p('M6 38V26M58 38V26M6 26q26-14 52 0') + p('M14 10v12M50 10v12M12 10h4M48 10h4'),
    'Biblioteca secreta': p('M8 54h48M10 54V14h44v40') + p('M14 20v12M18 20v12M22 22v10M28 20v12M34 18v14M40 20v12M46 22v10') + p('M14 38v12M20 38v12M26 40v10M38 38v12M44 38v12') + p('M30 38l4 0v12h-4z') + c(32, 44, 1),
    'Azotea de la ciudad': p('M4 54V34h10v20M14 54V26h12v28M26 54V36h10v18M36 54V20h14v34M50 54V30h10v24') + p('M2 54h60') + p('M40 26h6M40 32h6M18 32h4M18 38h4') + p('M24 12q4-4 8 0M44 8a5 5 0 1 0 5 7 4 4 0 0 1-5-7z')
  };
})();
