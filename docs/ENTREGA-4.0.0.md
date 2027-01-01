# HILVANA 4.0.0 · Entrega a la IA central

*1 de enero de 2027. La escribe la sesión «confident-turing» (`claude/confident-turing-nh28px`), que para y cierra aquí por pedido del autor, para estabilizar el proyecto. La IA central verifica, completa lo que falte y decide con el autor. Lo anterior (2.0.0 a 3.0.0) está en `docs/ENTREGA-IA-CENTRAL.md`.*

## Dónde está cada cosa

| Lugar | Versión |
|---|---|
| Rama `claude/confident-turing-nh28px` | **4.0.0**, código en `ed7e89d`, pruebas de GitHub en verde |
| `main` | 3.0.0 (`7b48823`). **La 4.0.0 no está unida** |
| Página oficial (`gh-pages`, `04fbdec`) | 3.0.0. **La 4.0.0 no está publicada** |

Unir y publicar quedó preguntado al autor y sin respuesta. Hace falta su permiso para cada uno.

## Qué se hizo

| Qué | Dónde | Estado |
|---|---|---|
| Mirar fotogramas de partidas reales de cinco juegos y adaptar ideas de mecánica | `docs/REFERENCIAS.md` | ✅ |
| Controles: coser pasando el dedo, devolverse, dedo quieto, teclado, control de juegos, mano izquierda | `juego/aguja.js` | ✅ |
| La mano de cartas siempre cabe en la pantalla | `cabe()` en `aguja.js`, final de `estilo.css` | ✅ |
| «El telar»: 9 telas, 23 remiendos, 5 mordidas, guardado propio (`hilvana.telar`) | `juego/telas.js` (cuentas), `juego/telar.js` (pantallas) | ✅ |
| «Polilla infiltrada», desde 3 personas | `juego/mesa.js` | ✅ |
| 98 textos nuevos en 10 idiomas (921 en total) | `juego/textos/` | ✅ Traducidos por IA |
| Pruebas nuevas, y más secciones en GitHub | `tools/bot.js controles`, `tools/bot.js telar`, `tools/medir-telar.js` | ✅ |
| Reporte completo del videojuego | `docs/REPORTE-COMPLETO.md` | ✅ |

## Cómo verificarlo

```bash
git fetch origin claude/confident-turing-nh28px
git diff origin/main...origin/claude/confident-turing-nh28px --stat
node tools/textos.js && node tools/semillas.js && node tools/build.js
node tools/medir-telar.js
node tools/bot.js controles   # y también: telar, campana, gente, secretos, arreglos, luz, idiomas
```

GitHub no corre `campana` ni `idiomas`: hay que correrlas a mano. Aquí pasaron las ocho secciones.

**Archivos entregados al autor (SHA‑256).** No están en el repositorio; los tiene el autor.

| Archivo | Suma |
|---|---|
| `HILVANA-4.0.0.apk` | `2e0a81b96dfc65f1d084bd9d8cea72d771d992ce40c3779b320ee12580f6a491` |
| `HILVANA-4.0.0.html` | `1bd430239cc0ac5dddbd3bafba58ef945d27b08a7864e51429f702fc30f0af76` |
| `HILVANA-4.0.0.aab` | `c79171116b1e934f7fe6796f7f46037ad92153f5d30bec3908a376082574e7c7` |
| `HILVANA-Reporte-4.0.0.pdf` | `9da1f5e810bbf7ece8256350483288f11b8660be489e9aa0bdec5ec4da77bfdf` |
| `HILVANA-Historia-4.0.0.pdf` | `447518792d6952ad1b17c6a1dee15efdaaeed70cbb6c8cb481146d6de0e79ffd` |
| `HILVANA-4.0.0-TODO.zip` | `9a2fbc2188b4fb186225eda18b6f8ded6275763e50297c4553c9bfa5c713a142` |

La llave de firma y su contraseña las tiene solo el autor. No están en el repositorio ni en el ZIP.

## Lo que nadie ha comprobado

1. La APK en un celular real: que se instale encima de la 3.0.0 y conserve la partida.
2. Los gestos en un celular real y en Safari. Solo se probaron en Chromium, con toques simulados.
3. Un control de juegos físico. Se probó con uno simulado.
4. Si «El telar» divierte y es justo. El jugador simulado que mejor piensa gana una de cada tres veces; el robot que juega con los botones llegó hasta la tela 8, y la pantalla de victoria se probó poniéndole los puntos.
5. «Polilla infiltrada» con personas de verdad.
6. Las traducciones, por personas nativas.
7. La luz en un celular modesto, las melodías al oído, y los programas de Windows, Mac y Linux de esta versión: se armaron, pero no se abrieron.

## Lo que falta

| Qué | Quién |
|---|---|
| Permiso para unir la 4.0.0 a `main` y publicarla | 👤 |
| Rama por defecto: sigue siendo una vieja, con la 1.0.0 | 👤 |
| Nombre final, edad mínima y correo de contacto | 👤 |
| Cuentas de tiendas; después, anuncios y compras, que no están conectados | 👤 y luego la IA central |
| Probar con celulares y con grupos, y ajustar la dificultad con lo que se vea | 👤 y la IA central |

## Cuidados

- Si tocas `telas.js`, corre `medir-telar.js`. Si tocas `hilos.js`, `semillas.js` y `medir.js`.
- No quites de `aguja.js` el toque que da el juego después de deslizar: Chrome se come ese toque.
- No rompas `hilvana.progreso` ni `hilvana.telar`; los dos pasan por `sanear`.
- No cambies el orden de las cartas 0 a 49 de `contenido.js`.
- Al publicar, conserva las descargas viejas de `gh-pages`.
