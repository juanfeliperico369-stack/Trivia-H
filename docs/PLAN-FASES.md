# HILVANA · Plan por fases (flexible)
Estados: ✅ Completado · 🔄 En proceso · ⏳ No completado · 💡 Idea nueva. Las fases no son estrictas: se vuelve
atrás a pulir cuando haga falta.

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
| «Cómo se juega» en 4 pasos con la regla de oro (la partida guiada llegó en la v1.2.0) | ✅ |
| Un solo HTML (44 KB, CSP por hash) y PWA (manifest, service worker, íconos): `node tools/build.js` | ✅ |
| La configuración y los nombres se recuerdan en el dispositivo; «Salir» pide confirmación | ✅ |
| Web publicada en GitHub Pages: https://juanfeliperico369-stack.github.io/Trivia-H/ | ✅ Activa (22‑dic) |
| APK 1.0.0 (`com.infinitetree.hilvana`, 58 KB, solo el permiso de vibrar, compartir nativo y el botón atrás que pide confirmar); se firma en la CI con secretos | ✅ |
| Una segunda edición con otra firma | 💡 Cuando el autor la apruebe |
| CI: comprobación rápida en cada push y publicación de la APK con cada etiqueta | ✅ (escrita) |

## F2 · Profundidad

| Pedido | Estado |
|---|---|
| Cartas especiales: Giro inesperado, Flashback, Narrador mentiroso y Comodín (cada una se puede apagar), v1.1.0 | ✅ Salen en 1 de cada 4 turnos, nunca dos seguidas; cumplirla suma +1; el Comodín cambia una carta. El bot: 200 partidas por modo, de −6 % a +1 % de turnos (meta ≤ 20 %) |
| Retos de propósito: «tu historia debe terminar bien», «sin decir la palabra…» | ✅ Como la carta especial «Reto», con 20 retos (`contenido.js`) |
| Bot de partidas (`node tools/bot.js 200`): cada modo con y sin especiales, desborde a 360 y 412 px y errores de consola | ✅ |
| La partida guiada: el primer turno se explica en cada pantalla y la guía se apaga sola al votar; se vuelve a encender en la configuración (v1.2.0) | ✅ |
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
