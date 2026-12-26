# HILVANA · Bitácora (corta)
- **2026‑12‑19 · unonexus:** el nombre provisional HILVANA y el prompt de su sesión. El prototipo de 5 modos se
  probó de principio a fin.
- **2026‑12‑20 · Trivia-H:** repositorio propio con el prototipo, el diseño, la licencia, las reglas de trabajo del
  autor, el plan por fases, las skills compartidas y las instrucciones para cada IA. **F0 completa.**
- **2026‑12‑21 · versión 1.0.0, F1 casi completa** (solo falta la APK):
  - 50 ilustraciones propias, nueva identidad (lino, índigo e hilo) y el contexto del grupo;
  - deshacer el voto, compartir, «Cómo se juega», accesibilidad y un solo HTML con PWA;
  - APK 1.0.0 con su llave nueva (huella `3fe1e023…4641d213`), `tools/apk.sh` y la CI;
  - prueba corta en el archivo armado: el modo En orden con contexto, deshacer, una Clasificatoria hasta el
    final, 0 errores y sin desborde a 412 px.
- 2026-12-21 · Se trajo el prompt de sesión actualizado desde unonexus (`docs/PROMPT-SESION.md`, § 0: el repositorio y «si lo dice pierde puntos»). ✅
- 2026-12-21 · **1.1.0 (F2):** cartas especiales y retos (`juego/especiales.js`, se apagan en el inicio, +1 extra, no salen en Rápido); coordinación entre IA en `docs/COORDINACION.md`; integrada la skill compartida `like-music-desarrollo`. Prueba de humo: 4 modos hasta el final, sin errores ni desbordes a 360 px. ✅
- 2026-12-22 · **1.2.0:** la partida guiada (primera ronda con «Paso a paso» en cada pantalla, se apaga sola o con «Entendido», se repite desde «Cómo se juega»). Humo: 4 modos sin errores. ✅
- 2026-12-22 · Reporte del estado, valoración, plan de lanzamiento y simulación de 12 meses (`docs/REPORTE-ESTADO.md`, `node tools/simular-mercado.js`). ✅
- 2026-12-22 · **Bot de partidas** (`node tools/bot.js 100`, Playwright): cada modo con y sin especiales y retos, deshacer, comodín, desborde a 360 y 412 px y errores de consola. Sobre la 1.2.0: 0 errores, sin desborde; las especiales no alargan la partida (de −26 % a +5 % de turnos; la meta de la F2 era ≤ 20 % más). ✅
- 2026-12-22 · `/descargas/` daba 404 (no tenía página): `tools/descargas.js` arma `index.html` y `SHA256SUMS.txt` desde la carpeta (a la de `gh-pages` le faltaba la línea de la 1.2.0). Probado sobre la copia de `gh-pages`: 3 archivos, sin desborde a 360 y 412 px, sin errores. Unidas las ramas `optimistic-thompson` y `clever-archimedes`. ✅
- 2026-12-25 · **2.0.0, el juego completo:** campaña «Retazo» (100 niveles, 10 duelos, 3 finales), Hilo del día, Hilo infinito, Mi libro, 100 objetos, canales web, play, ios y pago, 10 idiomas, música propia y programas de computador. Gráficos vectoriales 2D (`juego/escenas.js`). Bot en verde: campaña entera desde cero sin pagar, 100 anuncios como máximo, 5 modos en grupo, y 10 idiomas × 4 tamaños × 22 pantallas sin desbordes. Documentos nuevos: historia, diseños, negocio, lanzamiento, comunidad y licencias. Falta: las cuentas de las tiendas, el AAB y probar en equipos reales. ✅
- 2026-12-25 · **2.0.0 publicada en la página oficial** (`gh-pages` `f6442d7`), con permiso del autor. Se conservan las descargas 1.0.0 y 1.2.0; la APK 2.0.0 entra cuando la firme la CI. ✅
- 2026-12-25 · **2.1.0, las cinco mejoras de la historia:** la caja con tu nombre se abre en los tres finales; el mago pide perdón en la azotea; el gato y el granjero tienen voz; tres decisiones (tomos 3, 6 y 9) que cambian una viñeta y el epílogo; tomo 11 «Lo que contó la Polilla», cinco noches con la voz del final elegido, sin anuncios ni estrellas. 710 textos en 10 idiomas. ✅
- 2026-12-25 · **2.1.0 publicada en la página oficial** (`gh-pages` `56cbd13`), con permiso del autor. Se conservan las descargas anteriores. ✅
- 2026-12-25 · **2.2.0, todo cosido:** el autor pidió que no pareciera hecho por IA. Trazo a mano por código, telas, personajes asimétricos con remiendos, 17 objetos redibujados, dos tipografías libres (Londrina Solid y Shantell Sans), nombre, ícono e interfaz de retazos. Para las tiendas: AAB validado con bundletool, ficha en 10 idiomas, capturas y política de privacidad. Aprendizaje: Londrina trae una casilla vacía en «×», y por eso ese signo sale con la otra letra. ✅
- 2026-12-25 · **2.2.0 publicada en la página oficial** (`gh-pages` `e660aaa`), con permiso del autor, con la política de privacidad. Se conservan las descargas anteriores. ✅
- 2026-12-25 · **PR #5 unido a `main`** (`e72b30d`), por pedido del autor. La etiqueta `v2.2.0` la crea el titular: GitHub le devolvió 403 a la sesión. El flujo de la APK ahora funciona también si la etiqueta se crea desde la página de versiones de GitHub. 🔄
- 2026-12-26 · **Llave de publicación nueva,** a pedido del titular porque no aparecía la anterior (huella `6ad3a448…ac6f755f`). APK y AAB 2.2.0 firmados y validados. Arreglado `tools/aab.sh`, que se detenía al firmar de verdad (antes solo se había probado con `--prueba`). La 1.0.0 no se actualiza encima: hay que desinstalarla. ✅
- 2026-12-26 · **APK 2.2.0 firmada, publicada en las descargas** (`gh-pages` `92b82f6`), con permiso del autor; PR #7 unido a `main`. ⏳ 👤 Poner la llave nueva en los secretos de GitHub y probar en celulares.
- 2026-12-26 · **Prompt de auditoría externa** y **plan de mudanza** a un repositorio privado. Corregida la licencia, que aún nombraba solo a Nexus Caos y enlazaba su página. ✅
