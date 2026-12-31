# HILVANA · Reporte completo del videojuego

*Versión 4.0.0 · 31 de diciembre de 2026 · Creado por OneZero, hecho por Infinite Tree.*

## 1. En una línea

Algo se está comiendo los finales de los cuentos, y tú tienes la aguja: coses una carta con otra hasta armar una historia. Se juega a solas o con gente, en un solo celular, sin internet, sin cuenta y en 10 idiomas.

## 2. Cómo se juega

Cada carta es un personaje, un objeto o un lugar, y tiene **dos hilos** de ocho posibles. Dos cartas cosen si comparten un hilo.

| Jugada | Puntos |
|---|---|
| Puntada sencilla, comparten un hilo | 10 |
| Costura doble, comparten los dos | 30 |
| Seguir con el mismo hilo | El combo sube: ×2, ×3… |
| Tener personaje, objeto y lugar | +20 |

## 3. Los controles (nuevos)

| Quiero | Con el dedo | Teclado | Control de juegos |
|---|---|---|---|
| Coser varias | Pasar el dedo de carta en carta | — | — |
| Coser una | Tocarla | 1 a 9 | Cruceta y A |
| Descoser | Devolver el dedo, o «Descoser» | Retroceso | B |
| Soltar desde una carta | Tocarla en el hilo | — | — |
| Ver con cuáles cose | Dejar el dedo quieto | — | — |
| Jugar en el duelo | Llevar la carta hasta el hilo, o tocarla | 1 a 9 | Cruceta y A |
| Cerrar o coser | El botón rojo | Entrar | Start |
| Pista o cambiar cartas | Su botón | P | X |

El hilo se ve mientras coses, la aguja apunta hacia donde vas, cada carta muestra su número y los puntos cambian antes de soltar. Las cartas que no sirven se apagan. La primera vez, la aguja enseña el gesto sola. Hay ajustes de mano izquierda, letra grande, alto contraste, menos movimiento, vibración y luz.

## 4. Modos para una persona

| Modo | Qué es | Dura |
|---|---|---|
| **Campaña** | 100 niveles en 10 tomos, 10 duelos, 3 decisiones, 3 finales y un tomo 11 de cinco noches | 1 a 3 min por nivel |
| **El telar** 🆕 | Nueve telas con metas de 100 a 1.600 puntos y 23 remiendos. Cada partida es distinta | Unos 10 min |
| **Hilo del día** | Una mano igual para todos, con racha | 2 min |
| **Hilo infinito** | Coser contra el reloj; la Polilla se come hilos | Hasta que se corte |

### El telar por dentro
- Tienes tres hilos y tres cambios de cartas por tela, y la mano es de siete.
- Al terminar una tela escoges uno de tres remiendos. Caben cinco: el sexto obliga a soltar otro.
- **Remiendos:** Dedal, Doble faz, Cinta larga, Retazo corto, Elenco, Baúl, Mapa, Tijera, Aguja de oro, Nudo ciego, Bolsillo, Final feliz, Trío, Eco, Vuelta completa y un carrete por cada uno de los ocho hilos.
- **Mordidas,** en las telas 3, 6, 9…: un hilo no cose, no hay combo, cinco cartas por hilo como máximo, solo dos hilos, o la costura doble vale como sencilla.

## 5. Modos con tu gente (2 a 10 personas, un celular)

| Modo | Qué es |
|---|---|
| Clásico, En orden, En cadena, Rápido y Clasificatoria | Contar historias contra el reloj; el grupo vota |
| Juntos | Todos cosen la misma historia, en equipo |
| **Polilla infiltrada** 🆕 | Todos saben de qué trata la historia, menos una persona. Al final se acusa, y si la atrapan puede salvarse adivinando. Desde 3 personas |

Hay cartas especiales, 20 retos y el mazo «Del barrio». Todo se puede apagar.

## 6. Historia

Retazo es un pueblo hecho de cuentos. La Polilla se come los finales porque el cuento de ella quedó sin terminar. Son 10 tomos con su lugar, su color, su melodía y su guarda. Tres decisiones tuyas cambian los duelos y el final. Completa en `docs/HISTORIA.md`.

## 7. Arte y sonido

- Todo es vectorial y propio, con aire de tela recortada y tinta: 16 escenarios, 18 personajes y 62 cartas.
- La capa de luz (WebGL2 propio) da relieve, sombras, cielo y hora del día. Si el equipo no puede, queda el dibujo.
- La música y los efectos los hace el juego en el momento: una melodía por tomo y un tono que sube con el combo.

## 8. Qué hay en cifras

62 cartas · 112 propósitos · 100 niveles · 270 viñetas con solución comprobada · 23 remiendos · 7 modos en grupo y 4 para una persona · 100 objetos para ganar · 6 secretos · 921 textos en 10 idiomas.

## 9. ¿Es justo? Medido con jugadores simulados

| Quien juega | El telar | Duelos |
|---|---|---|
| Toca al azar | La mitad pasa la tela 3 | Gana del 67 % (comienzo) al 27 % (final) |
| Juega atento | Casi la mitad pasa la tela 6 | Sin medir |
| Piensa cada jugada | Una de cada tres veces gana las nueve | Gana del 93 % (comienzo) al 63 % (final) |

Son cifras de programas, no de personas. Si divierte, solo se sabe viendo jugar a la gente.

## 10. Dinero

Gratis. En la página no hay anuncios y todo se puede abrir con un botón. En las tiendas está previsto un anuncio la primera vez que se supera cada nivel, o 3 USD por todo. Ningún objeto da ventaja. El cobro y los anuncios **no están conectados**: esperan tus cuentas. Detalle en `docs/NEGOCIO.md`.

## 11. Dónde corre

| Plataforma | Estado |
|---|---|
| Android (APK) | ✅ Firmada. Falta probarla en un celular real |
| Google Play (AAB, Android 36) | ✅ Firmado. Falta tu cuenta |
| Página, se instala como app | ✅ |
| Windows, Mac y Linux | ✅ Armados. En Windows y Mac nadie los ha abierto |
| iPhone | ❌ Solo desde la página. La app necesita tu cuenta de Apple |

## 12. Qué se probó y qué no

**Probado en un navegador de verdad:** la campaña entera, todos los modos, los controles con gestos de dedo, el teclado y un control simulado, el guardado, y 38 pantallas en 10 idiomas, 4 tamaños y letra grande.

**Sin probar por nadie:** la APK en un celular, un control de juegos real, la fluidez en un celular modesto, las melodías al oído y las traducciones por personas nativas.

## 13. Estado

| Pedido | Estado |
|---|---|
| Ver partidas reales de otros juegos y adaptar ideas (`docs/REFERENCIAS.md`) | ✅ Completado |
| Controles nuevos | ✅ Completado |
| Mecánicas y modos nuevos | ✅ Completado |
| Reporte completo | ✅ Completado |
| Probar en celulares y con grupos | ⏳ 👤 No completado |
| Tiendas, anuncios y cobro | ⏳ 👤 No completado |
| Rama por defecto, nombre final, edad mínima y correo de contacto | ⏳ 👤 No completado |
