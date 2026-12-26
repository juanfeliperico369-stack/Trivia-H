# Auditoría de HILVANA 2.2.0 · Resumen

26-dic-2026. Auditor: **Claude (Sonnet 5.6)**, un modelo de IA.
**Aviso de independencia:** el repositorio muestra que el juego se construyó con ayuda de Claude. Pediste otra IA. No recuerdo esas sesiones, pero soy de la misma familia y puedo tener los mismos puntos ciegos. Si puedes, pide una segunda opinión a otra.

## Veredicto: PIVOTEAR
No botarlo: cambiar el centro. **Lo bueno es el juego de grupo.** La campaña se pasa tocando al azar. Y hoy no está listo para Google Play.

## Los 5 problemas más graves
1. **Google Play rechazaría el paquete:** apunta a Android 35 y pide 36 (H-001).
2. **La campaña y los duelos no retan:** al azar se ganan 60 de 60 duelos (H-002, H-007).
3. **Se pierden vidas y avance por errores:** el reloj corre con el aviso abierto; dos pestañas borran (H-003, H-004).
4. **La APK que regalas en la página viene cerrada**, con pausas y sin poder comprar (H-005).
5. **Cuesta entender y ver:** los tipos de carta no se escriben y «Texto grande» no funciona (H-008, H-009).

Los graves los comprobé dos veces.

## Las 5 fortalezas reales
1. «Con tu gente»: rápido de armar y con buenas ideas.
2. Muy liviano y sin internet: abre en menos de 1 s aun frenado 6 veces.
3. Estilo de tela y puntadas propio y coherente.
4. 10 idiomas completos y mejores de lo esperado.
5. No recoge datos; aguanta una partida dañada sin romperse.

## Lo primero que haría
Arreglar el reloj, las dos pestañas y la APK (un día de trabajo). Luego, **10 grupos de personas jugando** antes de tocar nada más.

## Puntajes (5 normal, 7 bueno, 9 compite con los mejores)
| Área | Nota | Razón |
|---|---|---|
| Código | 6 | Pequeño y sin librerías; líneas larguísimas y nombres de una letra |
| Funcionamiento | 6 | Termina todo; errores de reloj y guardado |
| Rendimiento | 8 | Cumple todos los umbrales |
| Jugabilidad | 4 | Campaña sin reto; grupo bueno |
| Historia | 6 | Buena premisa y líneas; estructura repetida |
| Verosimilitud y coherencia | 6 | Mundo coherente; la mecánica no toca el cuento |
| Arte | 7 | Identidad propia; personajes rígidos |
| Sonido | 4 | Generado al azar; **juzgado solo por el código, sin oírlo** |
| Interfaz | 5 | Bonita; tipos ocultos, horizontal mal |
| Español | 8 | Natural |
| Inglés | 8 | Muy bueno |
| Portugués | 7 | Bueno |
| Francés | 7 | Bueno, detalles |
| Italiano | 7 | Bueno, detalles |
| Alemán | 7 | Bueno |
| Ruso | 7 | Correcto; plural |
| Japonés | 7 | Natural |
| Chino | 7 | Puntuación |
| Hindi | 6 | Dos palabras mal elegidas |
| Accesibilidad | 4 | Controles con nombre; fallan texto grande, foco y el anuncio de jugadas |
| Seguridad | 8 | No hallé huecos; revisión limitada |
| Documentos | 5 | Claros, pero viejos y repetidos |
| Potencial comercial | 3 | Sin público ni cobro; pierde plata en la mayoría de casos |
| Originalidad | 5 | Mezcla propia sobre ideas conocidas |

## Alcance
| Qué | Estado | Qué faltó |
|---|---|---|
| `juego/` módulos | Completo | Las líneas muy largas de `escenas.js` y `estilo.css` las leí recortadas |
| Idiomas | Completo | Sin hablante nativo |
| Girar, minimizar, llamada | Completo en navegador | Sin celular real |
| Letras, iconos, privacidad | En parte | Iconos solo a la vista |
| Fuentes citadas en `NEGOCIO.md` y `LANZAMIENTO.md` | En parte | 3 enlaces no abrieron; su contenido lo confirmé en otras páginas oficiales |
| `tools/` | En parte | No corrí `apk.sh` (falta el SDK de Android) |
| `android/`, `escritorio/` | En parte | Leídos; no probados en equipos |
| `.github/`, `LICENSE`, `SECURITY.md` | Completo | |
| `docs/`, `README.md` | Completo | Ver H-019 y H-030 |
| `.claude/`, `.agents/`, `CLAUDE.md` | En parte | Leí la skill propia; las ajenas solo comparadas (H-020) |
| Página oficial y `/descargas/` | En parte | La web no abre desde mi entorno; revisé la copia de `gh-pages` |
| Historial de cambios | En parte | 73 commits: fechas, mensajes y búsqueda de llaves; no cada diferencia |
| Botones en los 4 canales | Completo (automático) | 18–20 pantallas por canal, sin errores. Duelos y grupo los recorrí aparte |
| Actualizar desde 1.0, 1.2, 2.0 y 2.1 | Completo | En navegador; la APK, sin probar |
| Personas jugando, celulares, Windows, Mac | Sin revisar | No tengo acceso |

Detalle: `01` primera impresión · `02` hallazgos · `03` rendimiento · `04` jugabilidad · `05` historia y arte · `06` idiomas · `07` negocio y simulación · `08` reflexión · `09` plan de arreglos · `10` investigación de mercado (nueva: propone cobrar en el modo grupo).
