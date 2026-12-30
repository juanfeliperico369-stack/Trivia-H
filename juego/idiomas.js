/* HILVANA · Idiomas (2.0). El juego se escribe en español y T('texto') lo busca en el idioma elegido; {0}, {1}… se llenan aparte.
 * juego/textos/es.js manda: los demás tienen el mismo número de renglones, en el mismo orden (tools/textos.js lo comprueba).
 * Si algo falta, se queda en español: nunca rompe la pantalla. */
(function () {
  'use strict';
  const LISTA = [['es', 'Español'], ['en', 'English'], ['pt', 'Português'], ['fr', 'Français'], ['it', 'Italiano'], ['de', 'Deutsch'], ['ru', 'Русский'], ['ja', '日本語'], ['zh', '中文'], ['hi', 'हिन्दी']];
  const TX = window.HILVANA_TEXTOS || {}, FALTAN = new Set(); let id = 'es', dic = null;
  function poner(c) {
    id = LISTA.some(x => x[0] === c) ? c : 'es'; dic = null; document.documentElement.lang = id === 'es' ? 'es-CO' : id;
    if (id !== 'es' && TX.es && TX[id]) { const a = TX.es.split('\n'), b = TX[id].split('\n'); dic = new Map(a.map((t, k) => [t, b[k]])); }
  }
  function T(s, ...v) {
    let r = s; if (dic) { r = dic.get(s); if (!r) { FALTAN.add(s); r = s; } }
    return v.length ? r.replace(/\{(\d)\}/g, (_, k) => v[k] == null ? '' : v[k]) : r;
  }
  function delEquipo() { for (const l of navigator.languages || [navigator.language || 'es']) { const c = String(l).slice(0, 2).toLowerCase(); if (LISTA.some(x => x[0] === c)) return c; } return 'en'; }
  window.Idiomas = { LISTA, FALTAN, poner, T, delEquipo, get id() { return id; } };
})();
