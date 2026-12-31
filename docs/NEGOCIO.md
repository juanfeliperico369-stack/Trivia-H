# HILVANA · Negocio y simulación de ganancias

*Versión 4.0.0 · 31 de diciembre de 2026. Son estimaciones para decidir, no promesas. Los pesos van a 4.000 COP por dólar, solo como referencia. Corregido con la auditoría externa (`docs/auditoria/07-NEGOCIO.md`).*

## Lo esencial

- **Gastando por etapas, el caso base deja unos 190 USD en 24 meses** (unos 750.000 pesos). Casi no se pierde plata, pero no paga tu tiempo.
- **Gastando de una** en marca, Steam, Epic, iPhone y publicidad, el caso base **pierde unos 2.300 USD**, y pierde en todas las simulaciones.
- **Si un video pega,** deja entre 12.600 USD (por etapas) y 14.100 USD (gastando).
- **La recomendación:** empezar solo con la página y Google Play. Lo demás se paga cuando la gente vuelva a jugar.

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

Son 2.000 corridas por escenario. Cada celda trae la mediana y, entre paréntesis, el rango en el que cae el 80 % de los casos. En USD.

**Por etapas: solo la página y Google Play** (`node tools/simular-lanzamiento.js`)

| | Pesimista | Base | Optimista |
|---|---|---|---|
| Qué pasa | Sin promoción | Este plan, en orden | Un video pega |
| Jugadores | 1.560 | 9.810 | 184.900 |
| Ingresos | 12 (6–20) | 276 (98–497) | 14.100 (7.500–22.100) |
| Costos | 61 | 61 | 61 |
| Impuestos | 1 | 28 | 1.400 |
| **Queda** | **−50** (−56 a −43) | **187** (27–386) | **12.600** (6.700–19.900) |
| Contando tus horas | −3.150 | −2.910 | 9.500 |
| Pierde plata | 100 % | 3 % | 0 % |

**Gastando de una** (`--gastar`)

| | Pesimista | Base | Optimista |
|---|---|---|---|
| Ingresos | 61 | 687 | 23.700 |
| Costos | 1.140 | 2.940 | 7.140 |
| **Queda** | **−1.090** | **−2.330** (−2.590 a −2.030) | **14.100** (6.400–23.600) |
| Pierde plata | 100 % | 100 % | 0 % |

### Qué supone

- **Instalaciones nuevas en celular al mes:** 20 a 90, 60 a 600, o 2.500 a 9.000.
- **Copias en Steam al mes:** 0 a 3, 3 a 18, o 60 a 300.
- **Pago por mil anuncios:** 1,2 a 2,5 USD, 2 a 4,5 y 3,5 a 8.
- **Compra de «todo abierto»:** entre 0,15 % y 2,2 % de quienes instalan. Es un supuesto: no hallé una cifra reciente y confiable para juegos así.
- **Comisiones:** 15 % en Google Play y App Store, 30 % en Steam, y 10 % de promedio entre Epic y Microsoft.
- **Costos por etapas:** la cuenta de Google (25) y el dominio.
- **Costos gastando:** además, la marca en tres clases (573 a 796 USD, se usa 685), Steam (100), Epic (100), Apple (99 al año) y la promoción.
- **Impuestos:** 10 % de lo que entra, como referencia. Lo confirma un contador.
- **Tus horas:** 6 por semana a 5 USD.

**No incluye** la caja física. Nada sale de jugadores reales: con el primer mes en Google Play hay que rehacer la cuenta.

### El dato que obliga a la prudencia

La mitad de los juegos de pago que salieron en Steam en 2026 no pasó de unos 1.700 USD brutos, y esa cifra lleva 12 años cayendo. Otros conteos dan todavía menos. **Steam es una apuesta, no un sueldo.**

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
- Cuánta gente compra: no hay fuente reciente confiable. Las guías que se citaban antes son viejas o de empresas que venden publicidad, y por eso se quitaron.
- Marca: tarifas de la SIC que revisó la auditoría (`docs/auditoria/07-NEGOCIO.md`).
- Reglas de anuncios: [anuncios que interrumpen](https://support.google.com/googleplay/android-developer/answer/12271244), [política de anuncios](https://support.google.com/googleplay/android-developer/answer/9857753) y [AdMob](https://support.google.com/admob/answer/6201350).
- Comisión de Epic: [0 % hasta el primer millón al año por producto](https://store.epicgames.com/en-US/news/epic-games-store-updates-revenue-share-keep-100-of-the-first-1m-per-product-per-year).
- No hallé cifras confiables del mercado de juegos de contar historias. Las demás comisiones y costos hay que confirmarlos en cada consola.
