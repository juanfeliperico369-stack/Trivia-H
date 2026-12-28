# Plan de arreglos

| Orden | Qué | Hallazgos | Horas |
|---|---|---|---|
| 1 | Reloj con aviso, dos pestañas, almacenamiento lleno | H-003, H-004, H-015 | 4–5 |
| 2 | APK abierta en la página; rama por defecto | H-005, H-011 | 2 |
| 3 | Android 36 | H-001 | 4–8 |
| 4 | **Probar con 10 grupos** (lo hace el autor) | — | 10 |
| 5 | Pausa solo por tomo; premios que sirvan; «Viñeta 1 de 3»; aviso sin salida | H-006, H-012, H-016, H-017, H-018 | 5 |
| 6 | Tipos e hilos visibles; texto grande; teclado; horizontal | H-008, H-009, H-013, H-014 | 14–21 |
| 7 | Pruebas que cuiden lo anterior | H-024 | 6 |
| 8 | Duelo y dificultad | H-002, H-007 | 28–52 |
| 9 | Idiomas, documentos, negocio, contacto | H-010, H-019–H-023, H-026 | 8 |

## Instrucción lista para la IA que arregle

```
Lee CLAUDE.md, docs/REGLAS-DE-TRABAJO.md y docs/auditoria/00-RESUMEN.md y 02-HALLAZGOS.md.
Trabaja en una rama nueva desde main y abre un PR; no toques main ni gh-pages sin permiso del autor.
Arregla en este orden, un commit por hallazgo: H-003, H-004, H-015, H-005, H-001.
Para cada uno: primero escribe una prueba que falle (Playwright, como tools/bot.js), luego el arreglo,
luego muestra la prueba en verde.
H-001: sube target-sdk a 36 en tools/apk.sh, tools/aab.sh y el flujo de GitHub; di qué cambia en
Android 16 (bordes, botón atrás) y qué no pudiste probar sin un celular.
No toques la dificultad ni el diseño (H-002, H-007) sin proponerlo antes al autor.
Al final: corre node tools/textos.js && node tools/semillas.js && node tools/build.js y
node tools/bot.js campana && node tools/bot.js gente. Reporta lo que no probaste.
```
