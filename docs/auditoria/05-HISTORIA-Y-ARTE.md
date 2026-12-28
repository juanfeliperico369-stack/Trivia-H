# Historia, cartas, arte y sonido

Leí la historia completa en los textos y en `docs/HISTORIA.md`. Todo lo de juicio aquí es **Opinión**.

## Historia
**Funciona:** la premisa es clara y propia. Algo se come los finales de un pueblo de tela. La Polilla tiene motivo (nació de un cuento sin terminar) y el cierre del mago le da peso.

**Mejor línea:** «¿Sabes lo que es vivir en un «y entonces»?» (La Polilla, tomo 10).
También muy buena: «Ahora bailo y no sé por qué.»

**La línea más floja:** «Antes de dejarte salir, demuéstrame que no coses por coser.» Es la excusa para meter un duelo. Los diez lugares la repiten con otras palabras.

**Problemas:**
- El misterio se gasta pronto. La carta «La Polilla» y la regla «la Polilla se comió un hilo» revelan a la culpable casi desde el principio.
- Cada tomo tiene la misma forma: llegar, a mitad, decidir (a veces), duelo, despedida. A la cuarta vez se adivina.
- Coser no toca el cuento. Las viñetas del jugador llevan un título genérico («Nadie se lo esperaba»). La mecánica y la historia van por carriles distintos.
- Las tres decisiones cambian una viñeta y una frase del final. No pesan.
- El final se elige en un menú y se puede elegir otro. Es un extra, no una consecuencia.

**¿Se sostiene Retazo?** Sí, como mundo. Como novela de 100 niveles, se estira.

## Las 50 cartas
**Brillan:** Carta sin remitente, Calcetín perdido, Radio que habla sola, Brújula al revés, Perro bailarín. Traen una pregunta adentro.
**Se parecen:** Loro mentiroso y Espejo mentiroso; Espía torpe y Policía dormilón (los dos «el que la embarra»); Estadio vacío, Escuela abandonada y Castillo en ruinas.
**Sobran o rinden menos:** Torta gigante, Astronave (genéricas).
**Fuera de Colombia:** se entienden. «Bus de pueblo» y «Tienda de barrio» quedaron bien adaptadas.

## Los 100 propósitos
Variados y aptos para casi todos. Hay muchos «un concurso de…» y «un día…». «La peor primera cita» y «Una apuesta absurda» son suaves, pero revísalas si declaras público infantil. «Sin la letra a» quedó adaptado en cada idioma, pero el juego no lo verifica.

## Arte
**Tiene identidad:** tela, puntadas, parches y contorno grueso. No se ve como una plantilla. Es coherente entre cartas, escenarios, mapa y botones. Hecho todo en código y pesando tan poco, tiene mérito técnico.

**Lo que todavía delata «hecho en serie»:**
- Los personajes comparten la misma construcción: cabeza redonda, mismos ojos con párpado, mismo contorno. Se ven como un juego de calcomanías.
- Todos miran de frente y quietos. Casi no hay gesto ni cuerpo.
- Las tarjetas repiten el mismo fondo y la misma caja. La colección es muy plana.
- Lugares en miniatura se vuelven manchas.
- El logo de siete colores compite con la abuela y la tapa (H-027).

- Conviven dos estilos: los personajes de tela y unos íconos de línea (`iconos.js`) que aún salen en la cadena del modo en grupo (Visto, `mesa.js`, `nodo`).

**Qué haría:** dos o tres poses por personaje principal y una expresión para ganar y otra para perder. Vale más que más objetos.

**Contraste y tipografía:** títulos muy legibles. El texto de carta (~13 px) es pequeño (H-009).

**Animación:** golpes («RASG!», «ZAS!») y movimientos cortos. Cumplen.

## Sonido
La música y los efectos se generan en el navegador (`juego/sonido.js`, notas al azar de una escala de cinco). **No lo escuché**: mi entorno no tiene audio. Por el código: sin melodía que se recuerde y sin voces. Sin nota de verdad; ver puntaje.

## Frente a cinco juegos reales
| Juego | Tipo y precio | Qué hace mejor que HILVANA | Qué hace HILVANA |
|---|---|---|---|
| [Dixit](https://www.walmart.com/c/kp/dixit-game) | Caja, US$39,99 | Ilustración de autor; el voto es un juego | Cabe en el bolsillo; reloj |
| [Once Upon a Time](https://pricespy.co.nz/s/party-board-games/) | Cartas de cuentos, NZ$47,69 | Interrumpir y robar la historia da tensión | Sin caja; 10 idiomas |
| [Rory's Story Cubes (app)](https://edshelf.com/tool/rorys-story-cubes) | App, US$1,99 | Marca conocida, cero reglas | Modos, puntaje y campaña |
| [Heads Up!](https://apppricinglab.com/app/apple/623592465) | Fiesta en un celular, US$1,99 + mazos | Se entiende viendo; video para compartir | Gratis e historias propias |
| [What's the Story?](https://www.walmart.com/c/kp/dixit) | Cartas de historias, US$17,99 | Objeto para regalar | Historia de fondo |

Precios vistos en esas páginas el 26-dic-2026. No jugué estos juegos en esta auditoría: la comparación es **Opinión** mía sobre lo que conozco de ellos.
