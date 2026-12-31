# Cartas para Historias — documento de diseño (creado por OneZero)
*Nombre provisional: **HILVANA** (de «hilvanar» una historia; 19‑dic‑2026). Otras propuestas: "Hilo", "Cuentacartas", "Relato Rápido", "Nexo de Historias". Desde la 2.0 manda el § 0; lo demás sigue vigente para los modos en grupo.*

## 0. Cómo es la 3.0

**Dos juegos con las mismas 50 cartas.** Solo: coser cartas en la campaña. Con tu gente: contar historias en voz alta. Desde la 2.2.1, los modos en grupo suman el mazo «Del barrio» (12 cartas y 12 propósitos), que se puede apagar.

**Puntadas secretas (2.2.1, `juego/secretos.js`).** Seis sorpresas que no cambian la campaña:

| Puntada | Cómo sale |
|---|---|
| La carta que faltaba | Siete toques al nombre del juego: la Polilla entra al mazo de «Con tu gente» |
| Cosquillas | Cinco toques a tu retrato en la portada |
| Medianoche | Abrir la portada entre las 12 y la 1 |
| Fecha bordada | Abrirla el 7 u 8 de diciembre, el 28 de diciembre o el 31 de octubre |
| Invitada de honor | Un jugador que se llame «La Polilla» |
| La respuesta | Coser 42 cartas en el Hilo infinito |

Cada una da 5 carretes. Al hallar la primera aparece la lista en la portada, con las pistas de las demás.

**Reglas del mazo «Del barrio»:** escenas de barrio de montaña que se entienden afuera, sin marcas ni nombres ajenos. Los guiños de sus propósitos son a cuentos y leyendas, siempre con palabras propias.

**Coser.** Cada carta lleva dos de ocho hilos: Misterio, Risa, Susto, Viaje, Magia, Corazón, Ingenio y Fiesta. Dos cartas se unen si comparten al menos uno.

| Regla | Puntos |
|---|---|
| Una puntada | 10 |
| Las dos cartas comparten los dos hilos | 30 |
| Seguir con el mismo hilo | Multiplica ×2, ×3… hasta ×5 |
| La cadena trae personaje, objeto y lugar | +20 |

**Un nivel** son tres viñetas. Cada tomo repite este ritmo: cadena larga, hilo pedido, puente entre dos cartas, orden de tipos, puntaje, reloj, hilo cortado, puente, puntaje y duelo. Las cartas entran de a poco: 14 en el primer tomo y las 50 en el último.

**Reglas de la casa (3.0).** Cada tomo suma la suya: un hilo vale el doble, una carta duerme, la primera ya viene puesta, nunca dos del mismo tipo seguidas, cierra con un personaje, o usa los tres tipos. Desde el tomo 3 también hay un puntaje mínimo. Se marcan solas al cumplirse.

**El duelo** es por turnos, con tres vidas y contra quien cuida el lugar. Se ven las cartas del rival, así que se puede cerrar el hilo que necesita. Cambiar la mano trae una carta de más. El rival piensa mejor en cada tomo. Para medir la dificultad: `node tools/medir.js`.

**Las decisiones ayudan:** una opción da un cambio de mano más en los duelos; la otra, tres segundos más por turno.

**Lo que se gana.** Un objeto por nivel, 100 en total. Hay ocho tipos: hilos, reversos, papeles, retratos, trazos, viñetas, golpes y títulos. Ninguno da ventaja. También se cambian por carretes, que salen al jugar.

**Los canales** (`tools/build.js --canal`):

| Canal | Empieza | Anuncios | Compras |
|---|---|---|---|
| `web` | De cero, con el botón «Abrir todo gratis» | Ninguno | Donar y enlaces a las tiendas |
| `play`, `ios` | De cero | Uno por nivel superado, 100 como máximo | Todo abierto, objetos y donación |
| `pago` | Todo abierto | Ninguno | Ninguna |

**La luz (3.0, `juego/luz.js`).** El dibujo no cambia: la luz lo trata como tela de verdad.

| Parte | Qué usa |
|---|---|
| Materiales | Ruido procedural, mapas de normales y rugosidad, oclusión ambiental, PBR, dispersión subsuperficial, luz de borde (fresnel) |
| Luz y aire | Sombras direccionales suaves, luz volumétrica, niebla, cáusticas, reflejo plano, brillo de ventanas y faroles, ciclo de día y noche con la hora del celular |
| Cielo | Dispersión atmosférica, nubes volumétricas, estrellas y entorno panorámico HDR |
| Final | Partículas, desenfoque de movimiento, resplandor, etalonaje de cada tomo y ACES |

Solo la escena grande se mueve; las demás se pintan una vez. Baja la calidad sola si el celular se queda corto, y respeta «menos movimiento», el contraste alto y el ajuste «Luz y relieve en los dibujos». Sin WebGL2 queda el dibujo plano.

**La música** lleva una melodía corta por tomo, que vuelve cada ocho compases.

**La estética:** todo está cosido, como el pueblo. Los lugares son retazos estampados con pespunte; los personajes, tinta índigo pegada con hilván rojo; los botones, parches con corte de tijera de zigzag; los retratos, bordados en su bastidor. Dos colores cambian con cada tomo. **Para no volver a lo genérico:** nada de marcos negros parejos, sombras de bloque, trama de puntos ni íconos de catálogo; todo trazo pasa por `mano()` y todo personaje es asimétrico y tiene un remiendo. Se ve completa en `docs/DISENOS.html`, y la historia en `docs/HISTORIA.md`.


## 0b. Lo que suma la 4.0
- **La aguja:** el gesto es coser. El hilo sigue el dedo, devolverse descose y dejar el dedo quieto muestra con cuáles cose. Todo gesto tiene su alternativa con un toque, un botón o una tecla.
- **El telar:** metas que crecen y remiendos que cambian la cuenta. Un remiendo se explica en un renglón, y salta cuando pone sus puntos.
- **Polilla infiltrada:** una persona no sabe el propósito y disimula.

## 1. Concepto
Un juego de cartas para contar historias rápidas y **verosímiles**. Cada jugador recibe cartas de **personajes,
objetos y lugares** y, con un **propósito** sacado al azar (un papelito con un nicho o tipo de historia), debe
improvisar una historia con lógica en un tiempo limitado. No vale contar cualquier cosa: el grupo juzga si la
historia tiene sentido y si usó las cartas.

**Pilares**: pensar rápido · lógica sobre azar · reír en grupo · presión del reloj.

## 2. Componentes
- **50 cartas**: 17 personajes, 17 objetos y 16 lugares (ver `juego/contenido.js`; ejemplos: Perro bailarín,
  Llave oxidada, Casa en la montaña).
- **100 papelitos de propósito**: "Un misterio: alguien perdió algo muy importante", "Un comercial de televisión",
  "Una leyenda de tu pueblo"…
- **Reloj**: el celular (la app) o un reloj de arena (versión física de 60 s y de 10 s).

## 3. Modos
| Modo | Cómo se juega | Tiempo | Puntos |
|---|---|---|---|
| **Clásico** | Recibes 1 personaje + 1 objeto + 1 lugar y cuentas una historia completa con el propósito. | 60 s (20–90) | Sí +2 · A medias +1 · No −1 |
| **En orden** | Como el clásico, pero debes usar las cartas en el orden en que salieron (más difícil). | 75 s | Sí +3 · A medias +1 · No −1 |
| **Cadena** | Una sola historia entre todos: cada turno sacas una carta y continúas lo que se viene contando. | 20 s | Sí +1 · No −1 |
| **Rápido** | Cadena a toda velocidad: si no alcanzas a decir algo, pierdes. | 10 o 5 s | Sí +1 · No −1 |
| **Juntos** | En equipo: todos llevan la misma historia y comparten vidas y puntos. | 20 s | Del grupo |
| **Clasificatoria** | Cadena con 3 vidas; si fallas pierdes una; con 0 quedas descalificado. La historia sigue hasta que solo queda uno: el más pro. | 20 s | Vidas |

Desde la 3.0, «Nadie pierde puntos» viene puesto (los −1 no restan) y se puede apagar. También se puede decir «Paso esta vez».

**Fin del juego**: gana quien llegue primero a la meta (5, 10 o 15 puntos); en Clasificatoria, el último en pie.

## 4. Cómo se juzga (sin árbitro)
Al terminar el turno, el grupo responde en el celular: **"¿La historia fue verosímil y usó sus cartas?"**
(Sí / A medias / No). Gana la mayoría; en empate decide quien sigue en el turno. Regla de oro: *si no tiene lógica
con el propósito o con lo que ya se contó, no vale.*

## 5. Prototipo (`index.html`)
Pasar el celular entre jugadores: configuración (modo, tiempo, meta, jugadores), propósito visible, cartas,
cuenta regresiva con sonido y vibración, voto del grupo, marcador, vidas, "la historia va así" (hilo de la
cadena) y pantalla final con la historia completa. Sin internet y sin datos personales.

## 6. Ideas para versiones futuras
- **Cartas especiales**: "Giro inesperado" (el siguiente debe cambiar el rumbo), "Flashback", "Narrador mentiroso".
- **Mazos temáticos**: terror, ciencia ficción, Colombia, escuela, familia.
- **Modo en línea o LAN** (reutilizando el motor de red de Nexus Caos).
- **Juez asistido** (opcional, con IA) que propone si la historia usó las cartas; el grupo siempre decide.
- **Grabar el hilo** como texto para compartir: "la historia más loca de la noche".
- **Versión física**: 50 cartas + 100 papelitos + 2 relojes de arena (10 s y 60 s) en una caja del tamaño de la de Nexus Caos.
