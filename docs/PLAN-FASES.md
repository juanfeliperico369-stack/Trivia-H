# HILVANA · Plan por fases (flexible)
Estados: ✅ Completado · 🔄 En proceso · ⏳ No completado · 💡 Idea nueva. Las fases no son estrictas: se vuelve
atrás a pulir cuando haga falta.

## 2.0 · El juego completo (25‑dic‑2026)

| Pedido | Estado |
|---|---|
| Campaña y combos en 100 niveles, con historia, duelos y tres finales (`juego/hilos.js`, `juego/historia.js`, `juego/solo.js`) | ✅ |
| Hilo del día, Hilo infinito, Mi libro y «Cuéntala en voz alta» | ✅ |
| Gratis desde cero: 100 objetos que se ganan jugando, uno por nivel | ✅ |
| Un anuncio por nivel superado, 100 como máximo; «todo abierto» de 3 USD; objetos sueltos; donación | ✅ en el juego. ⏳ 👤 Las cuentas de AdMob, Google Play y Apple para conectar el cobro real |
| Página gratis (desde la 3.0.0 se gana jugando o se abre todo con un botón), donar, descargas y dónde comprar | ✅ Publicada el 25‑dic, con permiso del autor. ⏳ 👤 Los enlaces de `juego/config.js` |
| Estética de cómic ruda y cambiante | ✅ Reemplazada en la 2.2.0 |
| Gráficos vectoriales en 2D: 16 escenarios, 18 personajes y color en las cartas (`juego/escenas.js`) | ✅ |
| 10 idiomas, 921 textos cada uno (`node tools/textos.js`) | ✅ ⏳ 👤 Revisión de personas nativas |
| Optimizar | ✅ Con el procesador 6 veces más lento abre en 0,5 s y va a 60 cuadros |
| Programas de Windows, Mac y Linux, y la edición de pago | ✅ armados. ⏳ 👤 Probarlos en un Windows y un Mac de verdad |
| APK y AAB 4.0.0 firmados con la llave nueva | ✅ ⏳ 👤 Probar la APK en celulares |
| Negocio, lanzamiento, comunidad, historia y diseños | ✅ |
| AAB para Google Play (`tools/aab.sh`), ficha en 10 idiomas, capturas (`tools/capturas.js`) y política de privacidad | ✅ |
| App de iPhone | ⏳ Necesita la cuenta de Apple y un Mac |
| Programa de computador en su propia ventana | ✅ Usa el Edge o Chrome del equipo. 💡 Meterle un navegador propio para Steam: unos 100 MB más |
| **2.2.1:** créditos «Creado por OneZero», dos nombres cambiados, 12 cartas y 12 propósitos propios «Del barrio» y seis puntadas secretas | ✅ Publicada en la página y unida a `main` el 28‑dic, con permiso del autor |
| **2.2.2:** corrige lo que halló la auditoría externa (reloj, dos pestañas, APK abierta, Android 36, letra grande, tipos e hilos a la vista, celular acostado, teclado, idiomas) | ✅ Salió dentro de la 3.0.0 |
| **3.0.0, la definitiva: gráficos.** Ruido procedural, normales, rugosidad, oclusión, texturas PBR, sombras direccionales suaves, dispersión subsuperficial, luz de borde, reflejo plano, cáusticas, cielo HDR con dispersión atmosférica y nubes volumétricas, niebla y rayos, partículas, emisivos, día y noche, desenfoque de movimiento, etalonaje por tomo, ACES y geometría procedural (`juego/luz.js`), sin cambiar el arte de tela y tinta | ✅ Publicada el 29‑dic. ⏳ 👤 Verla en un celular modesto |
| **3.0.0: lo que quedaba de la auditoría.** Duelos que se pueden perder, dificultad que sube, premios que valgan, «Con tu gente» primero, modo «Juntos», menos pausas, melodía por tomo, negocio corregido y documentos sin repetir | ✅ |
| **4.0.0, Con aguja y dedal:** ver partidas reales de otros juegos (`docs/REFERENCIAS.md`), controles nuevos (`juego/aguja.js`), «El telar» (`juego/telas.js` y `telar.js`), «Polilla infiltrada» y reporte completo | ✅ En la rama. ⏳ Permiso para unir y publicar |
| Auditoría, lo que depende del autor: rama por defecto (H‑011), correo de contacto (H‑021) y nombre (H‑025) | ⏳ 👤 |
| Skills de otros proyectos en este repositorio (H‑020) | Se quedan: el autor pidió compartirlas |
| **2.2.0:** que no parezca hecho por IA: tela y tinta, tipografías nuevas, personajes detallados, 17 objetos redibujados, nombre e ícono | ✅ Publicada en la página el 25‑dic, con permiso del autor |
| **Auditoría externa** por otra IA: el prompt está en `docs/PROMPT-AUDITORIA.md` y sus notas irán en `docs/auditoria/` | ✅ Hecha sobre la 2.2.0 y corregida en la 2.2.2. 💡 Una segunda opinión de otra familia de IA |
| **Repositorio privado,** con la página pública en la misma dirección: `docs/MUDANZA.md` | ⏳ 👤 Empieza el titular |
| **2.1.0:** los cinco ajustes de la historia: la caja se abre en los tres finales, el perdón del mago, voz para el gato y el granjero, tres decisiones y el tomo 11 | ✅ Publicada en la página el 25‑dic |

## F0 · Base (20‑dic‑2026)

| Pedido | Estado |
|---|---|
| Repositorio propio (Trivia-H) con el prototipo, el diseño, la licencia y las reglas de trabajo | ✅ |
| Skills compartidas e instrucciones para cada IA (`docs/SKILLS.md`) | ✅ |
| Los 5 modos del prototipo se juegan de principio a fin (Chromium, 360 px, sin errores) | ✅ |

## F1 · 1.0 profesional (21‑dic‑2026)

| Pedido | Estado |
|---|---|
| Identidad gráfica original: 50 ilustraciones de línea propias (`juego/iconos.js`), paleta de lino, tinta índigo e hilo rojo, la puntada como motivo y el logo de aguja e hilo | ✅ |
| El «contexto del grupo»: propósito al azar, escrito por el grupo o los dos | ✅ |
| Reloj de 5 a 90 s con un sonido claro y un aviso a los 3 s (pitido, vibración y lector de pantalla) | ✅ |
| Deshacer el último voto y el marcador siempre visible (el desempate es la regla en mesa: decide quien sigue) | ✅ |
| «La historia va así» con dibujos; compartir la historia por el menú del celular o copiándola | ✅ |
| «Cómo se juega» en 4 pasos con la regla de oro (la partida guiada queda para la F2) | ✅ |
| Un solo HTML (44 KB, CSP por hash) y PWA (manifest, service worker, íconos): `node tools/build.js` | ✅ |
| La configuración y los nombres se recuerdan en el dispositivo; «Salir» pide confirmación | ✅ |
| Web publicada en GitHub Pages (el titular la activó) | ✅ |
| Página de descargas (`/descargas/`): `tools/descargas.js` la arma con las sumas SHA‑256; `build.js` la llama | ✅ En línea |
| APK 1.0.0 (`com.infinitetree.hilvana`, 58 KB, solo el permiso de vibrar, compartir nativo y el botón atrás que pide confirmar); se firma en la CI con secretos | ✅ |
| Una segunda edición con otra firma | 💡 Cuando el autor la apruebe |
| CI: comprobación rápida en cada push y publicación de la APK con cada etiqueta | ✅ (escrita) |

## F2 · Profundidad

| Pedido | Estado |
|---|---|
| Cartas especiales: Giro inesperado, Flashback (en la cadena va al comienzo del hilo), Narrador mentiroso (el grupo vota si halló la mentira) y Comodín (cambias una carta); +1 extra; cada una se apaga en el inicio; no salen en Rápido (`juego/especiales.js`, v1.1.0) | ✅ |
| Retos de propósito: 20 retos, +1 extra, se apagan con «Retos» | ✅ |
| Web 1.2.0 publicada en Pages (https://juanfeliperico369-stack.github.io/Trivia-H/) | ✅ |
| APK 1.2.0 firmada | Reemplazada por la 2.2.0 |
| Reporte del estado, valor, lanzamiento y simulación de ganancias (`docs/REPORTE-ESTADO.md`) | ✅ |
| Medir que las especiales no alargan la partida más de un 20 % (bot de 500 partidas) | ⏳ Para la auditoría final |
| La partida guiada: la primera ronda explica cada paso en pantalla y se apaga sola; se repite desde «Cómo se juega» (v1.2.0) | ✅ |
| Mazos temáticos: Colombia, terror, ciencia ficción, escuela y familia | 💡 |

## F3 · En grupo y producto

| Pedido | Estado |
|---|---|
| LAN y Bluetooth con el motor de red de Nexus Caos | 💡 |
| Juez asistido opcional, sin internet por defecto | 💡 |
| Caja física: 50 cartas, 100 papelitos y relojes de arena de 10 y 60 s | 💡 |
| Kit para docentes (PDF) | 💡 |

## Investigación: juegos parecidos (solo mecánicas, nada de su material)
- **Cuentacuentos con cartas:** narración por turnos con cartas de elementos y un final secreto.
  - **Idea útil:** un final objetivo que da dirección y evita historias al azar. Encaja con nuestro «propósito».
- **Dados con dibujos:** se tiran y se cuenta con lo que sale.
  - **Idea útil:** la velocidad y el «todo vale si conecta». Nuestro modo Rápido ya lo cubre.
- **Juegos de improvisación** (como «por suerte… por desgracia»): se alterna el giro positivo y el negativo.
  - **Idea útil:** la carta especial «Giro inesperado».
- **Juegos de adivinar con imágenes abstractas.**
  - **Idea útil:** votar en grupo sin árbitro, como en nuestro voto.
- **Nuestro diferencial:**
  - verosimilitud obligatoria (un propósito más el contexto del grupo);
  - el reloj de 5 s y la clasificatoria por eliminación;
  - el orden obligatorio de las cartas.

## Pruebas

| Pedido | Estado |
|---|---|
| Bot de partidas `node tools/bot.js [N]` (con `NODE_PATH=$(npm root -g)` si no halla Playwright): mide que las especiales no alarguen la partida más de un 20 % | ✅ 1.2.0: de −26 % a +5 %, 0 errores |
