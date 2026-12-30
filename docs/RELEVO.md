# Relevo de HILVANA (nombre provisional) · Cartas para Historias

> **Para la IA central:** empieza por `docs/ENTREGA-IA-CENTRAL.md`, con lo hecho, cómo verificarlo y lo que nadie ha comprobado.
> **Estado (29‑dic‑2026): versión 3.0.0, la definitiva, completa y firmada.** Suma la capa de luz y aplica lo que quedaba de la auditoría. Publicada en la página oficial (`gh-pages` `04fbdec`) y unida a `main` el 29‑dic, con permiso del autor.
> **Lo nuevo (3.0.0):** `juego/luz.js` (la luz, en WebGL2 propio; si falta o se apaga, queda el dibujo de siempre), reglas de la casa y puntaje mínimo por tomo (`hilos.js`), duelos con las cartas del rival a la vista, el modo «Juntos», «Abrir todo gratis» en la página y una melodía por tomo.
> **No muevas:** las cartas 0 a 49 de `contenido.js` (la campaña sale de ellas); las del mazo «Del barrio» van de la 50 en adelante. Si tocas `hilos.js`, corre `semillas.js` y `medir.js`.
> **Lo que sigue, en orden:** 1) 👤 probar la APK en 3 o 4 celulares, uno modesto y uno con Android 16, y jugar con 10 grupos; 2) ajustar la dificultad con lo que se vea; 3) la llave en los secretos de GitHub (👤); 4) la mudanza a un repositorio privado (`docs/MUDANZA.md`); 5) anuncios y compras cuando existan las cuentas.
> **Canales:** la APK de la página se arma con el canal `web` (se gana jugando o se abre todo gratis con un botón, sin anuncios); el AAB de Google Play, con `play`.
> **Android 36:** el gesto atrás llega por `OnBackInvokedCallback`; `onBackPressed` queda para Android 12 y anteriores.
> **Arte (2.2.0):** todo sale de `juego/escenas.js`: `mano()` tuerce el trazo, `retazo()` hace la tela de los lugares y `tinta()` los personajes y objetos. Las reglas para no caer en lo genérico están en `docs/DISENO.md`. El ícono sale de `tools/icono.js`.
> **Mapa del código:** la skill `hilvana-desarrollo`. **Comprobar:** `node tools/textos.js`, `node tools/semillas.js` y `node tools/bot.js campana|gente|secretos|arreglos|luz|idiomas` (se pueden correr a la vez).
> **Publicar en `gh-pages`** (cada vez con permiso del autor): `bash tools/escritorio.sh`, `node tools/build.js`, copia `dist/web/` encima sin borrar las `descargas/` viejas, y corre `node tools/descargas.js <gh-pages>/descargas`.
> **APK:** `bash tools/apk.sh`, con `ANDROID_BT`, `ANDROID_JAR`, `HILVANA_KS` y `HILVANA_KS_PASS`; con `--prueba` usa una llave desechable y otro paquete, y se instala al lado de la publicada. La llave de verdad la tiene el titular.
> **AAB de Google Play:** `bash tools/aab.sh`, con las mismas variables (`--prueba` lo arma sin firmar). La etiqueta `vX.Y.Z` arma y firma los dos. **Tiendas:** `docs/FICHA-TIENDAS.md` y `node tools/capturas.js <idioma>`.
> Huella SHA‑256 del certificado: `6ad3a4482a3f02cd1751ae302f00c2856b16db9e86679c037079f6bcac6f755f` (llave nueva desde el 26‑dic‑2026, pedida por el titular; la de la 1.0.0 ya no se usa).
> Ninguna IA genera otra llave de publicación sin que el titular lo pida.
> **El encargo original** (19‑dic, la idea del autor y las reglas de la casa) está en `docs/historia/PROMPT-ORIGINAL.md`. Es historia: en el estado y el código manda este documento.
