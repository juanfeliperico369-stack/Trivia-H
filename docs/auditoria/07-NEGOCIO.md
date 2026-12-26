# Negocio

## Lo que debes saber
- **Como negocio digital, hoy no es un ingreso.** En mi simulación, gastando como supongo, pierde plata de caja en 97 de cada 100 casos. Contando tus horas, casi siempre.
- **La causa principal es gastar antes de saber si la gente vuelve** (marca, publicidad, caja).
- Gastando casi nada, el caso «realista» queda en unos **390 USD en 3 años** (1,3 millones de pesos).
- **Ojo:** ese número depende sobre todo de una licencia escolar y de vender en computador. La licencia hoy no existe.

## Cómo repetirlo
`node docs/auditoria/simulacion.js` · 36 meses, 5.000 corridas, semilla fija. TRM 3.386,60 ([26-dic-2026](https://www.teleantioquia.co/noticias/dolar-hoy-en-colombia-trm-del-26-de-diciembre-636003)).
**Casi todos los supuestos son míos**, con rango amplio. Las probabilidades de cada escenario también. Sirve para comparar, no para prometer.

| Escenario | Prob. | Por qué | Neto de caja P10 / P50 / P90 (USD) | P50 en COP | Contando horas (P50) |
|---|---|---|---|---|---|
| Nadie lo promueve | 60 % | Lo normal en un juego nuevo | −113 / **−56** / −47 | −190 mil | −3.484 |
| Realista, **gastando** | 30 % | 3 videos por semana, docentes | −2.525 / **−1.728** / −845 | −5,9 millones | −10.562 |
| Bueno | 9 % | Un video o nota funciona | −4.384 / **−1.864** / 2.804 | −6,3 millones | −17.811 |
| Excepcional | 1 % | Un creador grande lo adopta | −224 / **14.982** / 43.791 | 50,7 millones | −19.031 |

**Plan austero** (sin publicidad pagada, sin caja, sin iPhone, sin marca todavía):

| Escenario | P10 / P50 / P90 (USD) |
|---|---|
| Nadie lo promueve | −114 / −56 / −47 |
| Realista | 140 / **388** / 651 |
| Bueno | 1.910 / 3.332 / 5.613 |
| Excepcional | 12.986 / 24.560 / 49.068 |

### De dónde saldría (mediana, gastando, USD en 3 años)
| Fuente | Realista | Bueno |
|---|---|---|
| Licencia escolar | 289 | 1.347 |
| Computador | 191 | 0 (la mitad no llega a Steam) |
| Todo abierto | 64 | 1.146 |
| Donaciones | 16 | 122 |
| Objetos sueltos | 9 | 159 |
| Anuncios | 7 (en la mitad de casos no se conectan) | 173 |
| Mazos nuevos | 6 | 136 |
| Caja física | 0 en mediana; hasta 4.546 en P90 | 0; hasta 23.129 |

La licencia escolar y la caja **no existen todavía**: son supuestos.

## Lo que más mueve el resultado
1. **Cuánta gente llega** (de −56 a 15.000 USD según el escenario).
2. **Cuánto gastas antes de saber** (realista: −1.728 gastando, +388 sin gastar).
3. **Instalaciones en celular al mes.** Gastando como en «realista», la mediana solo deja de perder desde unas 4.800 al mes: cerca de **158.000 instalaciones** en 3 años.
La compra, el pago por anuncio y la retención pesan menos en este modelo porque los ingresos son muy chicos.

## Frente a `NEGOCIO.md`
| | Proyecto | Auditoría |
|---|---|---|
| Caso base | +520 USD en 24 meses, pierde 27 % | −1.728 en 36 (gastando) |
| Instalaciones móviles al mes | 900–2.800 | 60–600 |
| Marca | ~300 USD dentro de costos | 573–796 USD |
| Impuestos y horas | No | Sí |
| Si la gente vuelve | No lo calcula | Sí, de forma simple |
| Base de datos de jugadores | Ninguna | Ninguna |

La mayor diferencia son las instalaciones. Un juego sin público ni publicidad no suele llegar a 900–2.800 al mes (Opinión).

### Fuentes de `NEGOCIO.md` y `LANZAMIENTO.md`
Abiertas el 26-dic-2026.

| Fuente | ¿Dice lo que el proyecto dice? |
|---|---|
| [Game World Observer](https://gameworldobserver.com/2026/09/01/the-median-revenue-of-games-on-steam-has-been-declining-for-12-consecutive-years) | Sí: mediana de unos 1.728 USD para juegos de 2026; en rompecabezas, cerca de 1.000 o menos |
| [Games-Stats](https://games-stats.com/blog/Steam_in_Q12026/) | Sí es más bajo: unos 290 USD (estimación propia del sitio) |
| [Playio](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026) | Da cifras de 2024. En América Latina, anuncio de pantalla completa 1,3–2,2 USD |
| [RevenueFlex](https://revenueflex.com/blog/app-ad-revenue-benchmarks-2026) | No da cifras por región para este tipo de anuncio |
| [Game Developer](https://gamedeveloper.com/business/just-1-9-percent-of-mobile-players-make-a-purchase-says-new-report) | Dato de 2016 (H-030) |
| [MAF](https://maf.ad/en/blog/mobile-game-conversion-rates/) | Redirige a una página que habla de instalaciones, no de compras (H-030) |
| [Google: anuncios que interrumpen](https://support.google.com/googleplay/android-developer/answer/12271244) | Sí: no al empezar un nivel; sí en pausas naturales |
| [AdMob](https://support.google.com/admob/answer/6201350) | Sí recomienda entre niveles, y no después de cada toque |
| [Amazon](https://developer.amazon.com/apps-and-games/blogs/2025/02/upcoming-changes-to-amazon-appstore-for-android-devices-and-coins-program) | Sí: cerró para celulares Android el 20-ago-2025 |
| [Verificación de desarrolladores](https://developer.android.com/developer-verification/guides) | Sí: 30-sep-2026 en cuatro países; 2027 en adelante el resto |
| [Prueba cerrada](https://support.google.com/googleplay/android-developer/answer/14151465) | Sí: 12 personas, 14 días, cuentas personales nuevas |
| Calendario de Google | La página no abrió; el [blog de Android](https://developer.android.com/blog/posts/android-developer-verification-building-a-safer-ecosystem-together) confirma las fechas |
| Epic (dos enlaces) | Los enlaces no abrieron; otras páginas de Epic confirman [0 % hasta 1 millón](https://store.epicgames.com/about) y [100 USD por juego, recuperables](https://store.epicgames.com/en-US/publish) |

## Reglas y tiendas
| Tema | Qué pide | Fuente (consultada 26-dic-2026) |
|---|---|---|
| Play: versión de Android | 36 (hoy el juego va en 35) | [Play Console](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en) |
| Play: anuncios | Sin pantallas completas inesperadas; cerrables | [Ads](https://support.google.com/googleplay/android-developer/answer/9857753?hl=en) |
| Play: niños | Si el público incluye niños, solo redes certificadas. El arte puede parecer infantil | [Políticas](https://support.google.com/googleplay/android-developer/answer/18265346?hl=en-GB) |
| Steam: IA | Declarar contenido de IA que llega al jugador | [resumen](https://indieforgames.com/steam-ai-disclosure-rules/) (secundaria) |
| App Store: apps pobres | Apple endureció en jun-2026 contra apps de poco valor; una página envuelta corre riesgo | [MacRumors](https://macrumors.com/2026/06/09/app-store-guidelines-low-quality-apps/) (secundaria) |
| Datos | Hoy no recoge nada. Cambia con anuncios | `juego/privacidad.html` |

No soy abogado ni contador. Confirma con ellos.

## Propuesta en 5 segundos
Hoy no. «Inventa rápido. Que tenga lógica.» describe el juego de grupo, y el botón grande lleva a la campaña. Propongo: **«El juego de inventar historias con tus amigos, en un solo celular».**

# Plan de negocio

**Para quién:** grupos de amigos y familias que ya juegan en reuniones; docentes de lengua (primaria alta y bachillerato).

**Qué se vende:** hoy nada. Primero se regala el juego de grupo. Si vuelve gente: (1) kit docente, (2) mazo «Colombia», (3) caja física en preventa (se fabrica solo lo pagado).

**Por dónde empezar:** la página web y la APK abierta. Luego Google Play. Nada de Steam ni iPhone hasta cumplir las metas.

**Costo de los primeros 90 días:** 50–120 USD (dominio, cuenta de Play, búsqueda de marca, tarjetas impresas de prueba). La marca se radica cuando el nombre tenga uso; consulta antes el riesgo de esperar.

| Día | Meta |
|---|---|
| 30 | 10 grupos reales jugaron; 7 de 10 quieren repetir. Error de reloj y APK corregidos |
| 90 | 300 jugadores; 5 docentes lo usaron; 3 videos de grupos |
| 180 | 2.000 jugadores; 20 % vuelve al otro día; 1 docente o colegio paga |
| 365 | 10.000 jugadores o 200 USD al mes |

**Cuándo parar o cambiar:** si al día 30 menos de 5 de 10 grupos quieren repetir, se cambia el juego de grupo antes de seguir. Si al día 180 no hay nadie dispuesto a pagar, queda como juego gratis de portafolio y no se le mete más plata.
