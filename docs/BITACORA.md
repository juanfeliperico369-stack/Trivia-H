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
- **2026‑12‑21 · versión 1.1.0, F2 (cartas especiales):** Giro inesperado, Flashback, Narrador mentiroso, Comodín y
  Reto (20 retos), cada una con su dibujo y su interruptor; cumplirla suma +1. Nuevo `tools/bot.js`: 200 partidas
  por modo con y sin especiales, sin errores ni desborde; las especiales no alargan la partida (−6 % a +1 %). ✅
  Falta: la partida guiada, los mazos temáticos y que el titular active Pages.
- **2026‑12‑22 · versión 1.2.0:** la partida guiada (una nota «Guía» en cada pantalla del primer turno, que se apaga
  sola al votar y se enciende en la configuración). El bot: 100 partidas por modo, 0 errores, sin desborde. La web
  1.2.0 subida a `gh-pages`; la APK 1.2.0 se pide a la CI con la etiqueta `v1.2.0` (la firma con la llave del titular). ✅
