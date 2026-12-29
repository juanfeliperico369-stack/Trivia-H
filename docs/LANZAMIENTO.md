# HILVANA · Plan de lanzamiento por etapas

*Versión 3.0.0 · 29 de diciembre de 2026. Quién hace qué: 👤 tú · 🤖 la IA. Cada etapa empieza cuando la anterior cumple su señal, no por fecha.*

## Lo esencial

1. Probar la 3.0 con gente real y corregir.
2. Página oficial y descargas gratis.
3. Google Play, que tarda por la prueba cerrada.
4. Steam, solo si la gente vuelve a jugar.
5. Epic, Microsoft y iPhone de últimas.

**Dos cosas cambian tu lista de tiendas:**

- **Amazon ya no sirve para celulares ni para Windows.** Cerró su tienda en Android el 20 de agosto de 2025. Solo queda para tabletas Fire y Fire TV: la dejo de última y opcional.
- **Google exige que quien hace una APK verifique su identidad, también por fuera de Play.** Fijó el comienzo para el 30 de septiembre de 2026 en Brasil, Indonesia, Singapur y Tailandia, y el resto del mundo para 2027. Hay que registrarte para que la descarga directa siga funcionando.

## Etapa 0 · Antes de anunciar (2 a 4 semanas)

| Qué | Quién |
|---|---|
| Leer la historia y los diseños, y decir qué cambiar | 👤 |
| Instalar la APK de prueba en 3 o 4 celulares y terminar el primer tomo | 👤 |
| Jugar «Con tu gente» con 3 grupos, sin explicarles nada | 👤 |
| Abrir el programa en un Windows, un Mac y un Linux | 👤 |
| Confirmar el nombre y la edad mínima | 👤 |
| Registrar textos, arte y software en la DNDA, y radicar la marca en la SIC (clases 9, 28 y 41) | 👤 |
| Que una persona nativa revise inglés y portugués, y ojalá los demás | 👤 |
| Corregir lo que salga | 🤖 |

**Señal para seguir:** cuatro de cada cinco personas terminan el nivel 5 sin ayuda.

## Etapa 1 · Página oficial y comunidad (meses 1 y 2)

- La página, la APK y los programas de Windows, Mac y Linux, gratis y sin anuncios: todo se gana jugando, o se abre con un botón.
- Subirlo también a itch.io.
- Un enlace para donar. Se pone en `juego/config.js` y el botón aparece solo.
- El plan de `docs/COMUNIDAD.md`.

**Señal:** 1.000 jugadores y 100 personas en la comunidad.

## Etapa 2 · Google Play (meses 2 a 4)

| Qué | Quién |
|---|---|
| Cuenta de desarrollador (25 USD, una vez) y verificación de identidad | 👤 |
| Prueba cerrada: 12 personas inscritas durante 14 días seguidos, si la cuenta es personal | 👤 |
| Cuenta de AdMob y de pagos, y crear los productos de la tabla de abajo | 👤 |
| Paquete AAB (`bash tools/aab.sh`) | ✅ firmado y para Android 36 (3.0.0); falta probarlo en un celular |
| Conectar anuncios y compras | 🤖 cuando existan las cuentas |
| Ficha en 10 idiomas (`docs/FICHA-TIENDAS.md`), capturas (`node tools/capturas.js`) y política de privacidad | ✅ listas, 👤 sube |
| Video corto | 🤖 cuando el autor diga |

**Decisión tuya:** declararlo para mayores de 13 años o también para niños. Recomiendo **13 en adelante**. Con niños solo se permiten redes de anuncios certificadas y se gana menos. El uso en salones no cambia: los docentes pueden usar la página, que no tiene anuncios ajenos.

**Señal:** 4,3 de calificación y 30 % de regreso al día siguiente. **Si no se cumple, no se paga Steam.**

## Etapa 3 · Steam (página en el mes 4 o 5, venta en el mes 7)

- **Antes de abrir la ficha, declarar la IA.** 👤 Steam pide decir qué contenido que llega al jugador (dibujos, textos, traducciones, música) se hizo con IA. Las ayudas para programar no cuentan. Hay que decir la verdad: el repositorio muestra que se trabajó con IA. Epic, Google y Apple se revisan al llenar cada ficha.
- Abrir la página «Próximamente» apenas haya video. Cuesta 100 USD.
- Demo para un Steam Next Fest: los dos primeros tomos y el modo Clásico.
- Salir con 10 % de descuento la primera semana.

**Señal:** 2.000 personas en la lista de deseos. Si hay menos, se aplaza un mes.

## Etapa 4 · Epic, Microsoft y iPhone (meses 9 y 10)

- **Epic Games:** 100 USD por juego. No cobra comisión hasta el primer millón al año.
- **Microsoft Store:** el mismo programa de Windows, empaquetado para la tienda.
- **iPhone:** 99 USD al año y una Mac para armar la app. Mientras tanto se instala desde Safari, en Compartir → Añadir a pantalla de inicio.

## Etapa 5 · Crecer (mes 11 en adelante)

- La caja física en preventa, si la comunidad la pide.
- El kit para docentes.
- Un tomo nuevo o un mazo temático cada tres o cuatro meses, empezando por «Colombia».

## Qué versión va a cada lugar

| Lugar | Versión | Comando |
|---|---|---|
| Página oficial, itch.io y descargas directas | Normal, gratis | `bash tools/escritorio.sh && node tools/build.js` |
| Google Play | Normal, con anuncios y compras | `bash tools/aab.sh` |
| App Store | Normal, con anuncios y compras | `node tools/build.js --canal=ios --salida=archivo.html` (falta la app) |
| Steam, Epic, Microsoft | Completa, sin anuncios | `bash tools/escritorio.sh pago` |

**Ojo con Steam, Epic y Microsoft:** el programa de escritorio abre el juego con el navegador que ya tiene el equipo. Para la descarga gratis está bien. Para una tienda conviene que traiga su propia ventana. Es lo que falta para la etapa 3.

## Productos para las tiendas

| Código | Qué es | Precio |
|---|---|---|
| `completo` | Todo abierto y sin anuncios. Se compra una vez y se puede restaurar | 3 USD |
| `donar_1`, `donar_3`, `donar_5`, `donar_10` | Donación. No cambia el juego | 1, 3, 5 y 10 USD |
| `item_1` a `item_100` | Objeto suelto. El número es el nivel en que se gana jugando | 0,49 o 0,99 USD |

## Texto corto para las fichas

> **HILVANA.** Algo se está comiendo los finales de los cuentos. Toma la aguja y cose una carta con otra: perro bailarín, tren nocturno, carta sin remitente. Cien niveles en un cómic que cambia de color con cada tomo, y seis modos para inventar historias con tu gente contra el reloj. Sin internet y sin cuenta.

## Riesgos

| Riesgo | Qué hacer |
|---|---|
| Que no se entienda en el primer minuto | Los tres primeros niveles enseñan una cosa a la vez. Probarlo con tres personas antes de anunciar |
| Que las traducciones suenen raras | Revisión de una persona nativa antes de pagar promoción en ese idioma |
| Que lo comparen con otros juegos de cartas para contar historias | Mostrar siempre Retazo, la Polilla y el arte propio. Nunca decir «es como…» |
| Perder la llave de firma | Guardar una copia fuera de internet. Sin ella no se puede actualizar la app |

## Fuentes

- Cierre de la tienda de Amazon: [aviso oficial](https://developer.amazon.com/apps-and-games/blogs/2025/02/upcoming-changes-to-amazon-appstore-for-android-devices-and-coins-program).
- Verificación de quien hace apps: [calendario de Google](https://support.google.com/android-developer-console/answer/16650243) y [guía de Android](https://developer.android.com/developer-verification/guides). No comprobé cómo quedó en la práctica después del 30 de septiembre.
- Prueba cerrada de 12 personas y 14 días: [ayuda de Play Console](https://support.google.com/googleplay/android-developer/answer/14151465).
- Costo y comisión de Epic: [página de distribución](https://store.epicgames.com/en-US/distribution).
