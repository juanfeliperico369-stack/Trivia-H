---
name: hilvana-desarrollo
description: Cómo trabajar en HILVANA (Cartas para Historias, repositorio Trivia-H). Cubre la estructura del juego en juego/, el contenido (62 cartas y 112 propósitos), la campaña, los modos, las reglas de la casa (un solo HTML, sin internet, seguridad, español de Colombia), las reglas de trabajo del autor y el relevo. Úsala siempre antes de leer, cambiar, probar o publicar el juego.
---
# HILVANA · desarrollo

## Mapa (`juego/`, en el orden en que cargan)
| Archivo | Qué es |
|---|---|
| `config.js` | Lo que pone el titular: canal, enlaces de donar, comunidad y tiendas |
| `textos/*.js` | 10 idiomas. **`es.js` manda:** los demás llevan los mismos renglones en el mismo orden |
| `iconos.js`, `contenido.js`, `especiales.js` | El dibujo de línea de cada carta, las 50 cartas y 100 propósitos de siempre, las 12 y 12 del mazo «Del barrio» (del 50 y del 100 en adelante, solo en grupo), y las cartas especiales con los 20 retos |
| `hilos.js` | El motor de la campaña, sin interfaz: hilos, puntadas, combos, los 100 niveles y su tabla de semillas |
| `historia.js` | Los 10 tomos, las decisiones (`elige`), los finales, el tomo 11 (`noches`) y las frases de las historietas |
| `coleccion.js` | Los 100 objetos, rango, carretes y guardado (`hilvana.progreso`), que siempre pasa por `sanear` |
| `idiomas.js`, `sonido.js` | `T('texto {0}', x)`; música y efectos hechos en el momento |
| `escenas.js` | **Gráficos vectoriales:** 16 escenarios (`X`), 18 personajes (`G`) y el color de cada carta (`COL`) |
| `comic.js` | Viñetas, símbolos, reversos, retratos y golpes |
| `luz.js` | **La luz (3.0):** WebGL2 propio. Lee cada `<svg data-luz>`, saca relieve, cielo, luz y acabado, y lo cambia por un `<canvas>`. Los grupos `ci` (cielo), `lu` (luna) y `fi` (figura) de `escenas.js` le dicen qué es qué. Si algo falla, vuelve el SVG. En las pruebas, `HILVANA_RAPIDO` la apaga y `HILVANA_LUZ='fija'\|'viva'` la obliga |
| `nucleo.js` | `VERSION`, ajustes, cartas, botones y ayudas comunes (`HV`) |
| `secretos.js` | Las seis puntadas secretas (`hilvana.secretos`) y la frase de la portada en fechas especiales |
| `solo.js`, `tienda.js`, `mesa.js` | Campaña y modos para una persona; colección y tienda; los 7 modos en grupo |
| `aguja.js` | **Los controles (4.0):** hilvanar con el dedo, teclado y control de juegos. Cada pantalla se declara con `Aguja.usa({ cad, puede, pon, prueba, una })` |
| `telas.js`, `telar.js` | «El telar»: las cuentas, sin interfaz (`REM` remiendos, `JEFES` mordidas, `meta`), y sus pantallas. La partida va en `hilvana.telar` y pasa por `Telas.sanear` |
| `estilo.css` | El libro de tela: `--ac` y `--cielo` cambian con `.tomo-0` a `.tomo-9`; `--zz` es el corte de tijera, `--cos` el pespunte y `--ra` la esquina recortada a mano |
| `fuente.css` | Las dos letras. No se edita: sale de `tools/fuentes.py` (solo si entran caracteres nuevos) |

## Herramientas
| Comando | Qué hace |
|---|---|
| `node tools/build.js` | `dist/web` y `dist/HILVANA-<v>.html`, con CSP por hash |
| `node tools/textos.js [--escribir]` | Revisa las traducciones, o rehace `es.js` |
| `node tools/semillas.js` | Comprueba que los 100 niveles se pueden ganar |
| `node tools/bot.js [campana\|gente\|secretos\|arreglos\|luz\|controles\|telar\|idiomas]` | Juega todo en Chromium. Abre `juego/index.html` |
| `node tools/medir.js [N]` | La dificultad: viñetas y duelos con quien toca al azar y con quien piensa |
| `node tools/medir-telar.js [N]` | Hasta qué tela llega cada tipo de jugador. Córrelo si tocas `telas.js` |
| `node tools/documentos.js` | Rehace `docs/HISTORIA.md`, `docs/HISTORIA.html` y `docs/DISENOS.html` |
| `bash tools/apk.sh [--prueba]`, `bash tools/escritorio.sh [pago]` | APK y programas de computador |
| `node tools/simular-lanzamiento.js` | La simulación de `docs/NEGOCIO.md` |

## Reglas
1. **Formato:** un solo HTML, sin internet y sin librerías. Nada de `style=""` en el HTML generado, porque la CSP lo bloquea: usa clases o atributos SVG. Lo que escriben los jugadores se escapa (`esc`) y se limita (`limpiar`).
2. **Los `<script>` de `index.html` van en un solo renglón**, o `build.js` no los incrusta.
3. **Un texto nuevo** va dentro de `T('…')`. Después corre `node tools/textos.js --escribir` y agrega el renglón en los otros 9 idiomas, en el mismo lugar.
4. **Una carta nueva** necesita dibujo en `iconos.js`, color en `COL` y, si entra a la campaña, sus dos hilos en `DE` (eso cambia las semillas; si es solo para grupos, agrégala al final). Si es personaje, también su figura en `G`; si es lugar, su escenario en `X`.
5. **Si cambias `hilos.js`** cambian las semillas: vuelve a correr `semillas.js` y mira la dificultad con `medir.js`.
6. **Todo se gana jugando.** Ningún objeto es solo de compra ni da ventaja. Un anuncio por nivel superado, nunca al empezar.
7. **Idioma:** español de Colombia, para todo público, sin datos personales y sin nombres de IA en lo que ve el jugador.
8. **Pruebas:** sintaxis y la parte del bot que toque. Las largas, solo cuando el autor las pida.
9. **Al cerrar:** estados en `docs/PLAN-FASES.md`, una línea en la bitácora y `docs/RELEVO.md` al día.
10. **Inspiración, no copia:** de juegos parecidos se toman solo mecánicas.
