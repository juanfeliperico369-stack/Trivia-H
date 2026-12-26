# Mudanza: lo privado, privado; lo público, público

*26‑dic‑2026. Estado: ⏳ plan listo, no se ha movido nada. Las reglas de GitHub se revisaron ese día en su documentación.*

## Cómo queda

| Repositorio | Quién lo ve | Qué tiene |
|---|---|---|
| `hilvana-juego` (es este mismo, con otro nombre) | Solo el titular | Código, historia de cambios, PR, documentos, negocio y auditoría |
| `Trivia-H` (nuevo, con el nombre de siempre) | Todos | La página oficial, las descargas y la privacidad |

**Por qué así:** la página conserva su dirección, los enlaces ya compartidos siguen sirviendo y no se pierde ni se reescribe la historia, que es la prueba de autoría. Copiar el código a un repositorio privado y dejar este público no serviría: todo lo anterior seguiría a la vista.

## Lo que hay que saber antes

- **Con la cuenta gratis de GitHub, la página de un repositorio privado se apaga.** Por eso va en uno público aparte. Estará caída unos minutos, entre el paso 2 y el 5.
- **Con la cuenta gratis, un repositorio privado no usa «environments».** Los secretos de la llave van en Settings → Secrets and variables → Actions → *Repository secrets*, y al flujo `publicar-apk.yml` se le quita la línea `environment: publicacion`.
- **Lo que ya fue público pudo copiarse.** Cerrar el repositorio no lo deshace.
- **El juego se puede leer** en cualquier HTML o APK publicados. Lo privado protege los documentos, las herramientas y la historia. Los derechos los protege `LICENSE`.
- Las otras IA que trabajan aquí necesitan acceso al repositorio con su nombre nuevo.

## Los pasos

| # | Paso | Quién |
|---|---|---|
| 1 | Settings → General → Repository name: `hilvana-juego` → Rename | 👤 |
| 2 | Settings → General → Danger Zone → Change visibility → Private | 👤 |
| 3 | Crear un repositorio **público** y vacío que se llame `Trivia-H` | 👤 |
| 4 | Subir a ese repositorio la rama `gh-pages` tal como está, y un README con el enlace del juego y la licencia | 🤖 |
| 5 | En el nuevo: Settings → Pages → rama `gh-pages`, carpeta `/` | 👤 |
| 6 | Comprobar la página, las descargas y la privacidad, y que el código ya no se vea sin permiso | 🤖 |
| 7 | Poner los secretos de la llave como *Repository secrets* en `hilvana-juego` y ajustar el flujo | 👤 y 🤖 |

**Conviene mudarse antes de la auditoría,** para que las críticas y el plan de negocios no queden públicos.
