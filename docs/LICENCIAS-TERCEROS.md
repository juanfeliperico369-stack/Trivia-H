# Licencias de terceros

HILVANA no usa librerías externas. Los dibujos, los escenarios, los textos, los sonidos y la música son propios. Solo incluye una fuente ajena (en base64, en `juego/fuente.css`):

| Nombre en el juego | Fuente original | Autor | Licencia |
|---|---|---|---|
| Titulos | TeX Gyre Heros Condensed | B. Jackowski y J. M. Nowacki (GUST e-foundry) | [GUST Font License](https://www.gust.org.pl/projects/e-foundry/licenses): libre, permite redistribuirla |

El resto del texto usa la letra que ya trae cada equipo.

Los programas de Windows, Mac y Linux se compilan con Go y solo usan su librería estándar ([licencia BSD de 3 cláusulas](https://go.dev/LICENSE), © The Go Authors). No traen navegador: usan el que tenga el equipo.

Herramientas usadas solo para construir y probar, que no se distribuyen: Node.js, Playwright y Chromium, Android build-tools y plataforma 35, OpenJDK y `rsrc` (ícono de Windows, licencia MIT).
