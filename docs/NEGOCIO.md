# HILVANA · Negocio y simulación de ganancias

*Versión 2.0.0 · 25 de diciembre de 2026. Son estimaciones para decidir, no promesas. Los pesos van a 4.000 COP por dólar, solo como referencia.*

## Lo esencial

> **Ojo (28‑dic‑2026): estas cifras son optimistas.** La auditoría (`docs/auditoria/07-NEGOCIO.md`) repitió la cuenta con menos instalaciones, impuestos y horas de trabajo. Su caso realista **pierde unos 1.700 USD** si se gasta en marca y publicidad, y deja unos 390 USD en 3 años si casi no se gasta. La marca en tres clases cuesta entre 573 y 796 USD, no 300, y las cifras de compradores citadas abajo no tienen fuente reciente. Ninguna de las dos simulaciones usa datos reales de jugadores.

- **En el caso base deja unos 520 USD netos en 24 meses** (unos 2 millones de pesos), y en 27 de cada 100 simulaciones pierde plata.
- **Si un video pega, unos 40.000 USD** (159 millones de pesos).
- **Si nadie lo promueve, pierde unos 570 USD.** Casi todo es la marca, las cuentas de las tiendas y el dominio.
- **La recomendación:** gastar por etapas. No pagar Steam, Epic ni iPhone hasta que Google Play muestre que la gente vuelve.

## Cómo gana dinero

| Fuente | Dónde | Cómo |
|---|---|---|
| Un anuncio por nivel superado | Google Play y App Store | Máximo 100 por persona. Repetir un nivel no muestra otro |
| Todo abierto | Google Play y App Store | 3 USD, una sola vez: los 100 objetos, los 10 tomos y sin anuncios |
| Objetos sueltos | Google Play y App Store | 0,49 o 0,99 USD. Los 100 se consiguen también jugando |
| Edición completa | Steam, Epic Games, Microsoft Store | 3 USD, sin anuncios ni compras |
| Donaciones | Página oficial y dentro de la app | Opcionales. No cambian el juego |

**La página oficial es gratis y no gana por anuncios.** Una red de anuncios web pediría cookies, permiso e internet, y rompería la promesa de no recoger datos.

**Falta conectar el cobro real.** El juego ya sabe pedir el anuncio y la compra. Para que entren pesos hacen falta tus cuentas de AdMob, Google Play y Apple.

## Simulación a 24 meses

Son 2.000 corridas por escenario. Cada celda trae la mediana y, entre paréntesis, el rango en el que cae el 80 % de los casos.

| | Pesimista | Base | Optimista |
|---|---|---|---|
| Qué pasa | Sin promoción | Este plan, en orden | Un video pega |
| Jugadores | 10.200 | 61.300 | 390.900 |
| Anuncios por persona | 3,3 | 8,5 | 15,9 |
| Copias en computador | 130 | 830 | 8.350 |
| Ingresos del año 1 | 130 USD | 1.520 USD | 22.100 USD |
| **Ingresos en 24 meses** | **270 USD** (170–370) | **3.160 USD** (2.190–4.400) | **46.600 USD** (32.000–63.800) |
| Costos en 24 meses | 840 USD | 2.640 USD | 6.840 USD |
| **Queda** | **−570 USD** (−670 a −470) | **520 USD** (−460 a 1.760) | **39.800 USD** (25.200–56.900) |

De dónde sale el dinero (medianas, en USD):

| Fuente | Pesimista | Base | Optimista |
|---|---|---|---|
| Computador | 180 | 1.200 | 12.300 |
| Anuncios | 35 | 990 | 22.200 |
| Todo abierto (celular) | 35 | 620 | 7.200 |
| Objetos sueltos | 8 | 180 | 2.500 |
| Donaciones | 6 | 100 | 1.250 |

Para repetirla: `node tools/simular-lanzamiento.js`.

### Qué supone

- **Calendario:** Google Play en el mes 3, Steam en el 7, Epic y Microsoft en el 9, iPhone en el 10.
- **Instalaciones nuevas en celular al mes:** 150 a 500, 900 a 2.800, o 6.000 a 16.000.
- **Pago por mil anuncios:** 1,2 a 2,5 USD, 2 a 4,5 y 3,5 a 8.
- **Compra de «todo abierto»:** entre 0,15 % y 2,2 % de quienes instalan. Es prudente: las guías del sector hablan de 1,5 % a 5 %, contando toda clase de compras.
- **Copias en Steam:** 2 a 10, 15 a 60, o 150 a 600 al mes, con un empujón en el estreno.
- **Comisiones:** 15 % en Google Play y App Store, 30 % en Steam, y 10 % de promedio entre Epic y Microsoft.
- **Precio regional:** 28 % menos en promedio, porque en muchos países cuesta menos de 3 USD.
- **Costos:** marca en la SIC (unos 300 USD), Google (25), Steam (100), Epic (100), Apple (99 al año), dominio (5 al mes) y la promoción: 0, 75 o 250 USD al mes.

**No incluye** impuestos, tu tiempo ni la caja física.

### El dato que obliga a la prudencia

La mitad de los juegos de pago que salieron en Steam en 2026 no pasó de unos 1.700 USD brutos, y esa cifra lleva 12 años cayendo. Otros conteos dan todavía menos. **Steam es una apuesta, no un sueldo.**

### Por qué da menos que el reporte del 22 de diciembre

Aquel reporte daba unos 4.900 USD netos en el caso base, y 7 de cada 10 dólares venían de vender cajas físicas. Tu plan nuevo es digital, así que las saqué. **La caja sigue valiendo la pena:** cada una dejaría unos 9 USD.

## Lo que más mueve el resultado

1. **Que la gente vuelva al día siguiente.** Sin eso, ni los anuncios ni las compras alcanzan.
2. **Los videos de grupos.** Diez segundos para continuar una historia, con el reloj sonando, se entienden sin explicación.
3. **Los docentes.** Un salón son 30 personas. El modo en grupo sirve para clase sin pagar nada.
4. **La caja física.** No está en la simulación y es la mejor oportunidad de sumar: el juego nació para la mesa.

## Metas para saber si va bien

| Señal | Mal | Bien | Muy bien |
|---|---|---|---|
| Vuelven al día siguiente | menos de 20 % | 30 % | 40 % |
| Vuelven a los 30 días | menos de 2 % | 4 % | 7 % |
| Compran «todo abierto» | menos de 0,3 % | 1 % | 2 % |
| Lista de deseos al salir en Steam | menos de 500 | 2.000 | 7.000 |
| Calificación en Google Play | menos de 4,0 | 4,4 | 4,7 |

Todo esto lo muestran las tiendas. El juego no necesita medir a nadie. Las metas son referencias comunes del sector, no datos de HILVANA.

## Fuentes

- Mediana en Steam: [Game World Observer, septiembre de 2026](https://gameworldobserver.com/2026/09/01/the-median-revenue-of-games-on-steam-has-been-declining-for-12-consecutive-years). Un conteo más bajo: [Games-Stats, primer trimestre de 2026](https://games-stats.com/blog/Steam_in_Q12026/).
- Pago por anuncios: [Playio](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026) y [RevenueFlex](https://revenueflex.com/blog/app-ad-revenue-benchmarks-2026). Las fuentes difieren hasta cuatro veces entre sí.
- Cuánta gente compra: [Game Developer](https://gamedeveloper.com/business/just-1-9-percent-of-mobile-players-make-a-purchase-says-new-report) y [MAF](https://maf.ad/en/blog/mobile-game-conversion-rates/).
- Reglas de anuncios: [anuncios que interrumpen](https://support.google.com/googleplay/android-developer/answer/12271244), [política de anuncios](https://support.google.com/googleplay/android-developer/answer/9857753) y [AdMob](https://support.google.com/admob/answer/6201350).
- Comisión de Epic: [0 % hasta el primer millón al año por producto](https://store.epicgames.com/en-US/news/epic-games-store-updates-revenue-share-keep-100-of-the-first-1m-per-product-per-year).
- No hallé cifras confiables del mercado de juegos de contar historias. Las demás comisiones y costos hay que confirmarlos en cada consola.
