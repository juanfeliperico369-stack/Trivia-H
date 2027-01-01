# HILVANA · Cartas para Historias *(nombre provisional)*

**Inventa rápido. Que tenga lógica.** Algo se está comiendo los finales de los cuentos, y tú tienes la aguja.

- **Solo:** una campaña de 100 niveles en un cómic que cambia de color con cada tomo. Coses una carta con otra, armas combos y decides el final. También hay «El telar», partidas con remiendos que cambian las reglas, Hilo del día e Hilo infinito.
- **Con tu gente:** siete modos para contar historias en voz alta contra el reloj, uno de ellos en equipo, de 2 a 10 personas y con un solo celular.

62 cartas, 112 propósitos, 100 objetos que se ganan jugando y 10 idiomas. Sin internet, sin cuenta y sin recoger datos.

Es un juego de **OneZero** por **Infinite Tree**, hermano de [Nexus Caos](https://github.com/juanfeliperico369-stack/unonexus).

## Jugar
Abre `juego/index.html`, o la [página oficial](https://juanfeliperico369-stack.github.io/Trivia-H/).

## Armar
| Qué | Comando |
|---|---|
| Página y archivo único | `node tools/build.js` |
| APK de prueba, sin la llave del titular | `bash tools/apk.sh --prueba` |
| Windows, Mac y Linux (`pago` = edición completa) | `bash tools/escritorio.sh [pago]` |
| Historia y diseños | `node tools/documentos.js` |
| Pruebas | `node tools/textos.js && node tools/semillas.js && node tools/bot.js` |

## Leer
| Documento | Qué trae |
|---|---|
| [`docs/PROMPT-AUDITORIA.md`](docs/PROMPT-AUDITORIA.md) | El encargo para que otra IA audite todo |
| [`docs/MUDANZA.md`](docs/MUDANZA.md) | Cómo pasar el código a un repositorio privado sin perder la página |
| [`docs/REPORTE-COMPLETO.md`](docs/REPORTE-COMPLETO.md) | El juego entero: controles, modos, cifras y estado |
| [`docs/REPORTE-ESTADO.md`](docs/REPORTE-ESTADO.md) | Cómo va y qué falta |
| [`docs/HISTORIA.md`](docs/HISTORIA.md) · `docs/HISTORIA.html` | La historia completa, en texto e ilustrada |
| `docs/DISENOS.html` | Personajes, escenarios, cartas y objetos |
| [`docs/DISENO.md`](docs/DISENO.md) | Las reglas del juego |
| [`docs/NEGOCIO.md`](docs/NEGOCIO.md) · [`docs/LANZAMIENTO.md`](docs/LANZAMIENTO.md) · [`docs/COMUNIDAD.md`](docs/COMUNIDAD.md) | Ganancias, lanzamiento y comunidad |
| [`docs/RELEVO.md`](docs/RELEVO.md) · [`docs/PLAN-FASES.md`](docs/PLAN-FASES.md) | Para quien continúe |

**Licencia:** todos los derechos reservados (`LICENSE`). Lo ajeno está en [`docs/LICENCIAS-TERCEROS.md`](docs/LICENCIAS-TERCEROS.md).
