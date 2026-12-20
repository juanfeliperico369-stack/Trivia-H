---
name: hilvana-desarrollo
description: Cómo trabajar en HILVANA (Cartas para Historias, repositorio Trivia-H). Cubre la estructura del juego en juego/, el contenido (50 cartas y 100 propósitos), los modos, las reglas de la casa (un solo HTML, sin internet, seguridad, español de Colombia), las reglas de trabajo del autor y el relevo. Úsala siempre antes de leer, cambiar, probar o publicar el juego.
---
# HILVANA · desarrollo

## Mapa
| Archivo | Qué es |
|---|---|
| `juego/index.html` | Estilos y CSP |
| `juego/app.js` | Pantallas, modos, reloj, votos, vidas y fin |
| `juego/contenido.js` | `window.HISTORIAS`: `cartas` ([tipo, emoji, nombre]) y `propositos` |
| `docs/DISENO.md` | Diseño |
| `docs/PLAN-FASES.md` | Plan con estados |
| `docs/RELEVO.md` | Prompt del relevo |
| `docs/BITACORA.md` | Registro |

## Reglas
1. **Formato:** un solo HTML al final, sin internet y sin librerías; el texto que escriben los jugadores se escapa
   (`esc`) y se limita (`limpiar`).
2. **Idioma:** español de Colombia, para todo público, sin datos personales.
3. **Pruebas:** comprueba la sintaxis (`node --check juego/app.js juego/contenido.js`) y juega una partida corta de
   cada modo que toques. Las pruebas largas solo cuando el autor las pida.
4. **Al cerrar:** marca los estados en `docs/PLAN-FASES.md`, deja una entrada corta en la bitácora y actualiza
   `docs/RELEVO.md`.
5. **Inspiración, no copia:** de juegos parecidos se toman solo mecánicas.
