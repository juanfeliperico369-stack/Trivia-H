# HILVANA · Reporte del estado, valor y lanzamiento (22‑dic‑2026)
*Escrito por el Claude encargado de HILVANA. Los números de mercado son **estimaciones** para decidir, no promesas.
Hay que verificar las tarifas y las políticas vigentes antes de lanzar.*

## 1. En una frase
HILVANA va en la **versión 1.2.0**. La **F1 está casi completa** y la **F2 va a la mitad**. Como producto digital
listo para lanzar está al **60 % más o menos**; con la caja física, al **35 %**.

## 2. Dónde estamos
| Fase | Estado | Qué hay | Qué falta |
|---|---|---|---|
| F0 · Base | ✅ | Repositorio propio, reglas, plan, skills | — |
| F1 · 1.0 profesional | 🔄 90 % | Los 5 modos, contexto del grupo, reloj de 5 a 90 s, deshacer, compartir, 50 dibujos propios, un solo HTML con PWA, web publicada y APK 1.0.0 firmada | La APK 1.2.0 firmada, la prueba con 3 grupos reales y la auditoría final (bot y Playwright) |
| F2 · Profundidad | 🔄 50 % | 4 cartas especiales, 20 retos y la partida guiada (1.2.0) | Los mazos temáticos, y medir que las especiales no alargan la partida más de un 20 % |
| F3 · En grupo y producto | ⏳ 0 % | Solo el plan | LAN y Bluetooth, juez asistido, caja física y kit para docentes |

**Cosas del repositorio que hay que saber:**
- La web pública (https://juanfeliperico369-stack.github.io/Trivia-H/) ya muestra la 1.2.0.
- `main` sigue en la 1.0.0. La 1.2.0 está en la rama `claude/optimistic-thompson-9y85hh` y le falta un PR.
- La rama por defecto del repositorio es una rama de trabajo (`claude/optimistic-cerf-jtnb9w`), no `main`. Conviene
  cambiarla en Settings → General.
- La APK 1.2.0 no está firmada: falta subir la etiqueta `v1.2.0` para que la CI la firme con la llave del titular.

## 3. Lo que falta para lanzar (bloquea)
1. **El nombre final.** «HILVANA» es provisional, y sin nombre no hay marca, ni ficha en la tienda, ni caja.
2. **La edad mínima.** Decide si va a la categoría Familias de Google Play, que tiene reglas más estrictas.
3. **La APK 1.2.0 firmada**, y unir la 1.2.0 a `main`.
4. **Google Play pide AAB, no APK**, para las apps nuevas. Hay que extender `tools/apk.sh` para que también produzca
   un `.aab` (con `bundletool`, sin Gradle).
5. **La prueba cerrada de Google Play.** Las cuentas personales nuevas deben probar la app con 12 personas durante
   14 días seguidos antes de poder publicarla. Es un dato poco conocido que retrasa muchos lanzamientos.
6. **La ficha de la tienda:**
   - política de privacidad («no recopilamos datos»);
   - clasificación de contenido IARC;
   - de 4 a 8 capturas;
   - el ícono de 512 px (ya existe);
   - un video corto.
7. **3 grupos reales** que terminen una partida sin explicación (criterio de la F1).
8. **La auditoría final:**
   - un bot que juegue 500 partidas por modo;
   - una prueba de Playwright a 360 × 640 y 412 × 860;
   - la APK probada en 2 o 3 celulares.

## 4. Lo que se debería mejorar (calidad y profundidad)
| Mejora | Por qué | Prioridad |
|---|---|---|
| **Mazos temáticos**, primero «Colombia», con 50 cartas y 100 propósitos cada uno | Con 50 cartas las combinaciones se repiten pronto en grupos que juegan seguido. Es también lo que se vende después | Alta |
| **La mejor historia de la noche**: al final, el grupo vota cuál fue y la app la guarda para compartirla | Cierra la partida con un momento memorable y alimenta la difusión, que es lo que más mueve las ganancias (§ 7) | Alta |
| **Modo por equipos** (de 2 a 4 equipos) | Las fiestas y los salones tienen más de 10 personas | Media |
| **Sonido con más identidad**: hoy son pitidos sintéticos | Lo pide el propósito de un acabado profesional | Media |
| **Accesibilidad**: letra grande y alto contraste | Docentes, abuelos y celulares modestos | Media |
| **Inglés y portugués** | Abren mercados mucho más grandes que el de habla hispana | Media, después del lanzamiento |
| **Historia del día** compartible (un propósito y 3 cartas iguales para todos ese día) | Es un gancho diario para volver, que funciona sin servidor | Media |

## 5. Valoración económica (hoy)
**Una precisión necesaria:** un juego sin usuarios ni ventas vale poco en el mercado, aunque esté bien hecho. Su
valor crece con la tracción.

| Método | Valor estimado | Cómo se calcula |
|---|---|---|
| **Costo de reposición** (lo que costaría hacerlo hoy con freelancers en Colombia) | **1.800 a 5.400 USD** (7 a 22 millones de COP) | De 120 a 180 horas de diseño, código, 50 ilustraciones, contenido, APK y documentos, a 15–30 USD la hora |
| **Valor de venta hoy** (la propiedad intelectual sin tracción) | **1.000 a 5.000 USD** | Rango típico de una app casual publicada, sin ingresos |
| **Después de 12 meses**, escenario base | **5.000 a 15.000 USD** | Las apps pequeñas se venden a unas 1 a 3 veces su ganancia anual |
| **Después de 12 meses**, escenario optimista | **40.000 a 120.000 USD** | El mismo múltiplo, sobre unos 38.000 USD netos |
| **Licenciar la caja a una editorial** | Regalías del 5 al 8 % del precio mayorista | Es lo habitual para diseñadores de juegos de mesa. La editorial pone la fabricación y la distribución |

El mayor activo no es el código. Es el **concepto con su reglamento** (verosimilitud obligatoria, orden de las
cartas, reloj de 5 s y clasificatoria), más la **marca** cuando haya nombre. Por eso conviene registrar ya en la DNDA
(gratis) el reglamento, los textos de las cartas y el software.

## 6. Plan de lanzamiento
| Etapa | Cuándo | Qué | Meta |
|---|---|---|---|
| **0 · Cerrar la versión** | Semanas 1 a 4 | Nombre y edad (👤), mazo Colombia, mejor historia de la noche, el AAB, la auditoría final y unir a `main` | La versión 1.5 completa |
| **1 · Web y grupos** | Semanas 3 a 6 | La web gratis; jugar con 3 a 5 grupos (familia, colegio, amigos); videos cortos del modo Rápido (el reloj de 5 s es el gancho) | 500 personas y comentarios reales |
| **2 · Google Play** | Semanas 5 a 10 | Cuenta (25 USD), prueba cerrada de 12 personas por 14 días, ficha y publicación. Gratis con el mazo base; edición completa por 2,99 USD (mazos y especiales) | Publicada |
| **3 · Docentes** | Mes 3 | Kit en PDF (6 USD) con guías de narrativa, coherencia y oralidad; difusión en grupos de docentes de lenguaje | 20 kits al mes |
| **4 · Caja física** | Meses 4 a 7 | Prototipo impreso, cotización con 2 imprentas, preventa de unas 300 cajas a unos 20 USD (cerca de 80.000 COP) | La preventa cubre la primera tirada |
| **5 · Crecer** | Meses 7 a 12 | Mazos de pago (1,49 USD), inglés y portugués, ferias de juegos de mesa y tiendas de juegos | El escenario base o mejor |

**Sin anuncios.** Es un juego que se juega en grupo pasando el celular: un anuncio entre turnos rompe la mesa. Con la
categoría Familias, además, los anuncios exigen SDK certificados. Sus fuentes de dinero son la edición completa, los
mazos, el kit y, sobre todo, la caja.

## 7. Simulación de ganancias a 12 meses (`node tools/simular-mercado.js`)
Monte Carlo con 3.000 corridas por escenario y semilla fija, para que dé lo mismo cada vez.
- **Supuestos:**
  - usuarios nuevos al mes;
  - difusión: cada grupo activo le muestra el juego a unas 4 personas;
  - retención mensual;
  - compra de la edición completa (2,99 USD, comisión del 15 %) y de mazos (1,49 USD);
  - kit para docentes (6 USD);
  - caja física: 20 USD, con unos 9 USD de margen después de fabricación, envío y plataforma.
- **Costos fijos:** unos 1.025 USD (Google Play y la marca en la SIC en 3 clases).

| Escenario | Usuarios en 12 meses (P10 / P50 / P90) | Grupos activos en el mes 12 (P50) | Ingresos en 12 meses, USD (P10 / P50 / P90) | Neto, P50 (USD) | De dónde sale, P50: edición · mazos · kit · caja |
|---|---|---|---|---|---|
| **Pesimista** (sin promoción, la caja en el mes 9) | 1.976 / 3.076 / 4.214 | 47 | 432 / 674 / 904 | **−351** | 35 · 19 · 233 · 387 |
| **Base** (lanzamiento ordenado, la caja en el mes 7) | 8.364 / 12.710 / 17.163 | 423 | 4.127 / 5.928 / 7.701 | **4.903** (≈ 20 millones de COP) | 379 · 141 · 1.185 · 4.222 |
| **Optimista** (videos virales, colegios y la caja en el mes 6) | 42.284 / 61.483 / 83.996 | 3.729 | 28.020 / 39.446 / 50.951 | **38.421** (≈ 155 millones de COP) | 3.518 · 1.315 · 2.189 · 32.424 |

*Conversión aproximada: 1 USD ≈ 4.000 COP; verifícala el día que se use.*

**Lo que dice la simulación:**
- **La caja física pone del 70 al 80 % del dinero** en los escenarios base y optimista. La app es la vitrina y el
  tutorial; la caja es el negocio.
- **El kit para docentes** es pequeño, pero llega temprano y es estable. En el escenario pesimista es lo que más pesa.
- Lo que más mueve el resultado es **la difusión** (videos del modo Rápido y la historia compartida), no el precio.
- Sin la caja, el escenario base deja unos 1.700 USD: digno para empezar, no para vivir de él.

## 8. Qué tanto falta para un producto terminado
| Meta | Falta | Tiempo estimado |
|---|---|---|
| **Web y APK completas** (versión 1.5) | Nombre, mazo Colombia, mejor historia de la noche, AAB y auditoría | **3 a 4 semanas** de trabajo de IA, más las respuestas del autor |
| **Publicada en Google Play** | Lo anterior, más 14 días de prueba cerrada y la ficha | **6 a 10 semanas** |
| **Caja física en preventa** | Prototipo impreso, imprentas, fotos y página de preventa | **4 a 7 meses** |

## 9. Los pasos que siguen, en orden
| # | Paso | Quién |
|---|---|---|
| 1 | Crear la etiqueta `v1.2.0` (Releases → nueva etiqueta sobre la rama) para que la CI firme la APK, y confirmar que existen los secretos `HILVANA_KS_B64` y `HILVANA_KS_PASS` | 👤 El autor |
| 2 | Responder: nombre final, edad mínima, si en Rápido se resta o se queda en 0, y si va primero la caja o la app | 👤 El autor |
| 3 | PR de la 1.2.0 a `main` y cambiar la rama por defecto a `main` | IA (el PR) y 👤 (la rama por defecto) |
| 4 | Mazo «Colombia» (50 cartas con dibujos propios y 100 propósitos) y el selector de mazos | IA |
| 5 | La mejor historia de la noche y el modo por equipos | IA |
| 6 | AAB en `tools/apk.sh` y la CI, más la política de privacidad | IA |
| 7 | Auditoría final: bot de 500 partidas por modo, Playwright a 360 y 412, y la APK en celulares reales | IA y 👤 (los celulares) |
| 8 | Registro en la DNDA (reglamento, textos y software) y la marca en la SIC con el nombre final | 👤 El autor |
| 9 | Cuenta de Google Play, prueba cerrada de 12 personas por 14 días y publicación | 👤 El autor, con la ficha que prepara la IA |
| 10 | Prototipo de la caja, cotizaciones y preventa | 👤 El autor, con los archivos de impresión que prepara la IA |
