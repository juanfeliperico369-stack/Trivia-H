---
name: hilvana-desarrollo
description: Cómo trabajar en HILVANA (Cartas para Historias, repositorio Trivia-H). Cubre la estructura del juego en juego/, el contenido (50 cartas y 100 propósitos), los modos, las reglas de la casa (un solo HTML, sin internet, seguridad, español de Colombia), las reglas de trabajo del autor y el relevo. Úsala siempre antes de leer, cambiar, probar o publicar el juego.
---
# HILVANA · desarrollo

## Mapa
| Archivo | Qué es |
|---|---|
| `juego/index.html` | La página de desarrollo (carga los archivos por separado) |
| `juego/estilo.css` | La identidad: lino, índigo, hilo rojo y la puntada |
| `juego/iconos.js` | `window.HILVANA_ICONOS`: un SVG de línea por cada nombre de carta (viewBox 64; `.r` = relleno) |
| `juego/app.js` | Pantallas, modos, contexto, reloj, votos, deshacer, vidas, compartir y fin (`VERSION`) |
| `tools/apk.sh` + `android/` | La APK sin Gradle; el puente `AndroidApp.compartir` y `HilvanaAtras()` para el botón atrás |
| `tools/bot.js` | El bot: `node tools/bot.js 200` juega cada modo con y sin cartas especiales (Playwright) |
| `tools/build.js` | `dist/web` (PWA de un archivo con CSP por hash) y `dist/HILVANA-<v>.html` |
| `juego/contenido.js` | `window.HISTORIAS`: `cartas` ([tipo, emoji, nombre]), `propositos` y `retos` (F2). Las cartas especiales están en `ESP` de `app.js` y su dibujo en `iconos.js` |
| `docs/DISENO.md` | Diseño |
| `docs/PLAN-FASES.md` | Plan con estados |
| `docs/RELEVO.md` | Prompt del relevo |
| `docs/BITACORA.md` | Registro |

## Reglas
1. **Formato:** un solo HTML al final, sin internet y sin librerías; el texto que escriben los jugadores se escapa
   (`esc`) y se limita (`limpiar`).
2. **Idioma:** español de Colombia, para todo público, sin datos personales.
3. **Una carta nueva necesita su dibujo** en `iconos.js` con el mismo nombre; si no lo tiene, se ve el emoji de
   respaldo.
4. **Pruebas:** comprueba la sintaxis (`node --check juego/app.js juego/contenido.js`) y juega una partida corta de
   cada modo que toques. Las pruebas largas solo cuando el autor las pida.
5. **Al cerrar:** marca los estados en `docs/PLAN-FASES.md`, deja una entrada corta en la bitácora y actualiza
   `docs/RELEVO.md`.
6. **Inspiración, no copia:** de juegos parecidos se toman solo mecánicas.
