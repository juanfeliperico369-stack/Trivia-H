# HILVANA · Estado del proyecto

*Versión 4.0.0 · 31 de diciembre de 2026. El juego entero, explicado: `docs/REPORTE-COMPLETO.md`.*

## Lo esencial

**El juego está completo y es la versión definitiva.** La auditoría externa (`docs/auditoria/`) quedó aplicada, menos lo que depende de ti y las skills de otros proyectos, que se quedan porque pediste compartirlas. Lo que ninguna prueba mía puede decir es si a la gente le divierte: eso se sabe viéndola jugar.

## De qué trata

Retazo es un pueblo cosido con historias y algo se está comiendo los finales. Coses cartas para arreglarlo, lugar por lugar, hasta encontrar a la Polilla y decidir cómo termina su cuento. Con tu gente, las mismas cartas sirven para inventar historias en voz alta contra el reloj.

## Qué hay

| Parte | Estado |
|---|---|
| Campaña: 100 niveles, 10 duelos, 3 decisiones y 3 finales; después, el tomo 11 con cinco noches | ✅ |
| Hilo del día, Hilo infinito y Mi libro | ✅ |
| Controles nuevos: hilvanar con el dedo, teclado y control de juegos (4.0.0) | ✅ Falta probarlos en un celular |
| «El telar», con 23 remiendos y telas mordidas (4.0.0) | ✅ |
| 7 modos en grupo (los nuevos: «Juntos» y «Polilla infiltrada»), cartas especiales y retos | ✅ |
| Luz: relieve de tela, sombras suaves, cielo con nubes, día y noche, reflejos, niebla y color de cine (3.0.0) | ✅ Se puede apagar. Falta medirla en un celular |
| Reglas de la casa por tomo, duelos que se pueden perder y decisiones que ayudan (3.0.0) | ✅ |
| 16 escenarios, 18 personajes, 50 cartas y 100 objetos | ✅ |
| Mazo «Del barrio»: 12 cartas con dibujo propio y 12 propósitos con guiños a cuentos y leyendas (2.2.1) | ✅ |
| Seis puntadas secretas, con premio y pistas (2.2.1) | ✅ |
| Diseño propio de tela y tinta, dos letras nuevas, nombre e ícono (2.2.0) | ✅ |
| 10 idiomas | ✅ Falta que los revisen personas nativas |
| Gratis, un anuncio por nivel, 3 USD por todo, donación | ✅ en el juego. El cobro real espera tus cuentas |
| Página y programas de Windows, Mac y Linux | ✅ La página oficial tiene la 3.0.0; la 4.0.0 espera tu permiso |
| APK 4.0.0 | ✅ Firmada con tu llave; gratis y sin anuncios. Se instala encima de la 3.0.0. Para instalarla hay que quitar la 1.0.0 |
| Google Play: paquete AAB, ficha en 10 idiomas, capturas y política de privacidad | ✅ El AAB está firmado y apunta a Android 36, la versión que pide Play |
| Anuncios y cobro reales; app de iPhone | ⏳ Necesitan tus cuentas |
| Steam | 🔄 El programa ya abre en su propia ventana, pero usa el Edge o Chrome del equipo. Falta decidir si se le mete uno propio (pesaría unos 100 MB más) |

## Qué se comprobó

- Un robot terminó la campaña desde cero y ganó los 100 objetos sin pagar.
- **Dificultad, con jugadores simulados:** tocar al azar pasa el 82 % de las viñetas del primer tomo y el 32 % de las del último. Quien piensa gana el 92 % de los duelos al comienzo y el 65 % al final; con la ayuda de las decisiones, cerca del 90 %.
- Salieron 100 anuncios de prueba, uno por nivel. La edición de pago no muestra ninguno.
- Los 7 modos en grupo terminan bien, y las seis puntadas secretas se encuentran.
- La luz prende, se apaga, y sin WebGL2 queda el dibujo de siempre.
- 10 idiomas en 4 tamaños de pantalla, también con letra grande, y 28 pantallas: nada se sale ni queda muy chico.
- El reloj se detiene con el aviso de salir, dos pestañas no se borran y se avisa si no se puede guardar.
- El AAB pasa la revisión de la herramienta oficial de Google (bundletool).

**Sin comprobar:** la APK en un celular de verdad (y ahí, cuánta batería y fluidez gasta la luz), los programas en Windows y Mac, y si a la gente le divierte.

## Lo que te toca a ti

| # | Qué | Para qué |
|---|---|---|
| 1 | Probar la APK, leer la historia y mirar los diseños | Decirme qué cambiar |
| 2 | Confirmar el nombre y la edad mínima | Sin nombre no hay marca ni ficha |
| 3 | Guardar la llave nueva y ponerla en los secretos de GitHub | Las próximas versiones salen firmadas solas con cada etiqueta |
| 4 | Enlace para donar y grupo de la comunidad | Se ponen en `juego/config.js` |
| 5 | Cuentas de Google Play y AdMob | Conectar anuncios y compras |

## Qué más se puede hacer

1. **Más mazos:** el «Del barrio» ya abre el camino. Un mazo grande, de 50 cartas, puede ser lo primero que se venda aparte.
2. **La mejor historia de la noche:** el grupo vota y la app la guarda para compartir.
3. **Kit para docentes**, con una actividad de clase lista.
4. **La caja física.**

Las cifras están en `docs/NEGOCIO.md` y el orden de salida en `docs/LANZAMIENTO.md`.
