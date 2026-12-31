# HILVANA · Entrega a la IA central

*Es la foto de la 3.0.0. Desde el 30‑dic esa misma sesión es la IA central; lo vigente está en `docs/RELEVO.md`.*

*29 de diciembre de 2026, versión 3.0.0. La escribe la sesión «confident-turing», IA de apoyo que cierra aquí. Recoge lo que hizo esa sesión para que la IA central lo verifique y complete lo que falte.*

## Lo esencial

- **Cerrado:** no queda trabajo a medias ni cambios de código sin subir.
- **En `main`:** la 3.0.0 (PR #11, `016fe6e`), con las pruebas de GitHub en verde.
- **En la página oficial:** la 3.0.0 (`gh-pages` `04fbdec`). La APK publicada tiene la misma suma que la entregada.
- **Lo más importante sin comprobar:** nadie la ha probado en un celular de verdad y nadie ha escuchado las melodías nuevas.
- **El autor pidió estabilizar:** primero verificar, sin sumar funciones.

## Qué hizo esta sesión

| Versión | Qué trae | Dónde quedó |
|---|---|---|
| Descargas (22‑dic) | Arreglo de `/descargas/`, que daba 404, y unión de las ramas de la 1.2.0 | `ce35ef0` |
| 2.0.0 | Campaña de 100 niveles, duelos, historia, 100 objetos, 10 idiomas, 16 escenarios, 18 personajes y programas de computador | PR #5 |
| 2.1.0 | Cinco mejoras de la historia: tres decisiones y tomo 11 | PR #5 |
| 2.2.0 | Arte de tela y tinta, dos tipografías, ícono, AAB y material de tiendas | PR #5, #6 y #7 |
| Auditoría | El prompt para el auditor y el plan de mudanza. La auditoría la hizo otra IA (PR #9) | PR #8 |
| 2.2.1 | Mazo «Del barrio», puntadas secretas y créditos | PR #10 |
| 2.2.2 | Errores que halló la auditoría | PR #11 |
| 3.0.0 | Capa de luz (`juego/luz.js`), reglas por tomo, duelos nuevos, modo «Juntos», melodías y negocio corregido | PR #11 |

No es de esta sesión: el prototipo, la 1.0.0, la 1.1.0 y la 1.2.0. El detalle por versión está en `docs/versiones/` y la cronología en `docs/BITACORA.md`.

## Cómo verificarlo

**1. Pruebas.** Necesitan Node y Playwright con Chromium. Las secciones del robot se pueden correr a la vez.

```
node tools/textos.js        # 823 textos en 10 idiomas
node tools/semillas.js      # 100 niveles, 270 viñetas con solución
node tools/build.js
node tools/bot.js campana   # y también: gente, secretos, arreglos, luz, idiomas
node tools/medir.js         # dificultad, con jugadores simulados
```

GitHub corre en cada subida `textos`, `semillas`, `build` y las secciones `arreglos`, `gente` y `luz`. **No corre** `campana`, `secretos` ni `idiomas`: hay que correrlas a mano.

**2. Archivos entregados al autor (SHA‑256).**

| Archivo | Suma | Dónde está |
|---|---|---|
| `HILVANA-3.0.0.apk` | `20b25f30e12d7171d01d4f3dd68d68e472dae83ee8bb740625ec8c8814f4bb62` | Página oficial, en `descargas/` |
| `HILVANA-3.0.0.html` | `376d4e5ab24ba4d44f538b136e7b1adb8a2c0949c31d3551c89170778eea0742` | Página oficial, en `descargas/` |
| `HILVANA-3.0.0.aab` | `a9c5d9342254a3cee070971269c1a5e69528818292595c15bb50c9819f454189` | Solo lo tiene el autor |
| `HILVANA-3.0.0-TODO.zip` | `19d798476ece3c2e621613529b4490ac3318f08de55fe0ab3f2b28265dfdbc47` | Solo lo tiene el autor |

Huella del certificado de firma: `6ad3a4482a3f02cd1751ae302f00c2856b16db9e86679c037079f6bcac6f755f`. La llave la tiene el titular y no está en el repositorio. Las capturas de tienda, la historia en PDF y la edición Completa de computador tampoco están en el repositorio: van en el ZIP.

## Lo que esta sesión no comprobó

Conviene revisarlo primero, en este orden.

1. **La APK en un celular real:** que instale encima de la 2.2, que conserve la partida y que el botón atrás funcione en Android 16.
2. **La luz en un celular modesto:** fluidez, calor y batería. Solo se probó con gráficos simulados por software.
3. **Las melodías de cada tomo:** se comprobó que no dan errores, pero nadie las ha oído.
4. **Si divierte y si la dificultad es justa.** Las cifras salen de jugadores simulados: quien piensa gana el 91 % de los duelos del primer tomo y el 65 % de los del último.
5. **Las traducciones:** las hizo una IA y no las ha revisado ninguna persona nativa.
6. **Los programas en Windows y Mac.** El de Linux arrancó y su archivo del juego cargó bien, pero la ventana no se vio en un escritorio real.
7. **Anuncios y compras reales:** no están conectados. Solo existe el lugar para conectarlos, probado con una red de mentira.
8. **App de iPhone:** no existe.

## Auditoría: qué falta

El detalle de cada hallazgo está en `docs/auditoria/02-HALLAZGOS.md`.

| Hallazgo | Estado |
|---|---|
| H‑011, rama por defecto de GitHub | ⏳ 👤 Sigue en `claude/optimistic-cerf-jtnb9w`, la versión 1.0.0. Quien abre el repositorio ve código viejo |
| H‑021, correo de contacto | ⏳ 👤 |
| H‑022, declarar la IA en las tiendas | 🔄 El paso ya está en `docs/LANZAMIENTO.md`. 👤 Falta decidir qué se declara |
| H‑025, nombre final | ⏳ 👤 |
| H‑020, skills de otros proyectos | Se quedan: el autor pidió compartirlas |
| H‑024, pruebas automáticas | 🔄 Mejoradas, pero faltan tres secciones en GitHub (ver arriba) |
| H‑029, copia de la partida editable | Sin cambios, como recomendó la auditoría |
| Los demás | Aplicados por esta sesión. Falta que otra IA los verifique |

## Pendiente del autor

1. Poner `main` como rama por defecto.
2. Crear la etiqueta `v3.0.0`: no hay etiquetas, y a esta sesión GitHub se lo negó (403).
3. Guardar la llave en los secretos de GitHub. Sin eso, la etiqueta no puede firmar sola.
4. Nombre, edad mínima y correo de contacto.
5. Cuentas de Google Play, AdMob y Apple.
6. Decidir la mudanza a un repositorio privado (`docs/MUDANZA.md`).

## Cuidados para no dañar nada

- No cambies el orden de las cartas 0 a 49 de `juego/contenido.js`: la campaña y sus semillas dependen de él.
- Si tocas `juego/hilos.js`, corre `semillas.js` y `medir.js`.
- `es.js` manda en los textos: los 10 idiomas llevan los mismos renglones en el mismo orden.
- No rompas el guardado (`hilvana.progreso`).
- Ninguna IA genera otra llave de firma sin que el titular lo pida: la app instalada dejaría de actualizarse.
- Publicar en `gh-pages` y unir a `main` se hace con permiso del autor, cada vez. Conserva las descargas viejas.
- Hay otras ramas `claude/…` en el repositorio. Esta sesión no revisó si guardan algo sin unir: míralas antes de borrarlas.

## Por dónde seguir

`docs/RELEVO.md` (estado y comandos), `docs/PLAN-FASES.md` (estados), la skill `hilvana-desarrollo` (mapa del código) y `docs/REGLAS-DE-TRABAJO.md` (las reglas del autor, que mandan).
