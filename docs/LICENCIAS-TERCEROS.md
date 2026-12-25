# Licencias de terceros

HILVANA no usa librerías externas. Los dibujos, los escenarios, los textos, los sonidos y la música son propios. Solo incluye dos fuentes ajenas, recortadas a los caracteres que se usan (en base64, en `juego/fuente.css`; las arma `tools/fuentes.py`):

| Nombre en el juego | Fuente original | Autor | Licencia |
|---|---|---|---|
| Titulos | Londrina Solid Black | © 2011 The Londrina Solid Authors ([Marcelo Magalhães](https://github.com/marcelommp/Londrina-Typeface)), con el nombre reservado «Londrina Solid» | [SIL Open Font License 1.1](https://openfontlicense.org): libre, permite usarla, recortarla y redistribuirla dentro del juego, también si se vende |
| Letra (y Titulos en ruso) | Shantell Sans | © 2022 The Shantell Sans Project Authors ([Shantell Martin y Arrow Type](https://github.com/arrowtype/shantell-sans)) | [SIL Open Font License 1.1](https://openfontlicense.org) |

Como son versiones recortadas, en el juego llevan otro nombre, como pide la licencia. Las fuentes no se venden por separado.

El japonés, el chino y el hindi usan la letra que ya trae cada equipo.

Los programas de Windows, Mac y Linux se compilan con Go y solo usan su librería estándar ([licencia BSD de 3 cláusulas](https://go.dev/LICENSE), © The Go Authors). No traen navegador: usan el que tenga el equipo.

Herramientas usadas solo para construir y probar, que no se distribuyen: Node.js, Playwright y Chromium, Android build-tools y plataforma 35, OpenJDK y `rsrc` (ícono de Windows, licencia MIT).
