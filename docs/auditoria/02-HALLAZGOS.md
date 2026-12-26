# Hallazgos

Auditoría de HILVANA 2.2.0 · 26-dic-2026. Ordenados por gravedad.
Marcas: **Medido** (lo corrí y vi el resultado), **Visto** (archivo o pantalla), **Opinión**, **Sin comprobar**.
Las pruebas en navegador se hicieron con la copia publicada (rama `gh-pages`) servida en mi equipo, 360×740.

**Seguridad:** no hallé llaves, contraseñas ni un hueco explotable. No hice prueba de intrusión ni revisé Android en un equipo.

## Crítica

### H-001 · El paquete para Google Play apunta a una versión de Android que Play ya no recibe
Gravedad: Crítica     Tipo: error
Dónde: `tools/aab.sh:18`, `tools/apk.sh:26`, `.github/workflows/publicar-apk.yml:36-37`      Marca: Visto (código) + fuente
Qué pasa y a quién afecta: se arma con `--target-sdk-version 35`. Desde el 31-ago-2026 Google Play pide **36** para apps nuevas ([ayuda de Play Console](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en), consultada el 26-dic-2026; la prórroga anunciada iba hasta el 1-nov-2026). El AAB que el proyecto llama «listo» sería rechazado. Afecta todo el plan de Google Play.
Cómo repetirlo: `grep target-sdk tools/*.sh`.
Qué haría yo: subir a 36 (build-tools y `android.jar` 36), probar en un celular con Android 16 (cambia cómo se manejan los bordes y el botón atrás) y firmar de nuevo.     Esfuerzo: 4–8 h

## Alta

### H-002 · El duelo casi no se puede perder
Gravedad: Alta     Tipo: diseño
Dónde: `juego/hilos.js` (`manoViva`), `juego/solo.js` (`turnoRival`)      Marca: Medido
Qué pasa y a quién afecta: un jugador que toca al azar ganó **60 de 60** duelos en el juego real y 100 % en 2.000 corridas por cada uno de los 10 duelos (`node docs/auditoria/bots.js`). La mano del jugador siempre tiene una carta que pega. El rival en cambio «falla» por azar, entre más larga la cadena, aunque tenga con qué. El jugador solo pierde si se le acaba el reloj. Los 10 duelos, el punto alto de cada tomo, no tienen tensión.
Cómo repetirlo: entrar a cualquier duelo y tocar cualquier carta que no rebote.
Qué haría yo: rival con mano propia que juega lo mejor que puede según el tomo; quitar la mano garantizada en tomos altos.     Esfuerzo: 8–12 h

### H-003 · Con «¿Dejar la partida?» abierto, el reloj sigue y se pierden vidas
Gravedad: Alta     Tipo: error
Dónde: `juego/solo.js:111` (`ACC.dejar` solo pausa si `J.reloj`; en duelo e Hilo infinito el reloj es `D.reloj`)      Marca: Medido
Qué pasa y a quién afecta: quien toca atrás sin querer, o duda, pierde vida o tiempo mientras lee el aviso. En duelo: vida 3→2 tras 17 s (2 de 2 veces). En Hilo infinito: el reloj pasó de 29 a 24 en 5 s con el aviso abierto. En los niveles con reloj sí se pausa.
Cómo repetirlo: duelo o Hilo infinito → flecha atrás → esperar.
Qué haría yo: pausar también cuando hay `D.reloj`, y una prueba que lo cuide.     Esfuerzo: 1 h

### H-004 · Con el juego abierto en dos pestañas o ventanas se borra avance
Gravedad: Alta     Tipo: error
Dónde: guardado (`juego/nucleo.js`, clave `hilvana.progreso`)      Marca: Medido
Qué pasa y a quién afecta: la pestaña A gana el nivel 1; la B (abierta antes) guarda algo después y quedan 0 estrellas. Puede pasar en la web y, **sin comprobar**, al abrir dos veces el programa de escritorio. No la marco Crítica porque exige dos ventanas.
Cómo repetirlo: dos pestañas; avanzar en A; cambiar un ajuste en B; recargar.
Qué haría yo: escuchar el evento `storage` y recargar el estado, o fusionar quedándose con lo mayor.     Esfuerzo: 2–3 h

### H-005 · La APK que se descarga de la página oficial viene cerrada y con «pausas», y no deja comprar
Gravedad: Alta     Tipo: error
Dónde: `gh-pages/descargas` (APK 2.2.0), `tools/apk.sh` (canal `play` por defecto)      Marca: Medido
Qué pasa y a quién afecta: la APK publicada tiene `HILVANA_CANAL='play'`. Arranca con todo cerrado, muestra «Pausa» tras cada nivel y el botón de «Todo abierto» dice «Pronto». `docs/LANZAMIENTO.md` promete «La página, la APK y los programas… gratis y con todo abierto». Quien baje la APK recibe la peor versión de todas, sin forma de pagar para mejorarla.
Cómo repetirlo: descomprimir la APK y buscar `HILVANA_CANAL` en `assets/index.html`.
Qué haría yo: publicar en la página una APK de canal `web`; dejar `play` solo para la tienda.     Esfuerzo: 1–2 h

### H-006 · Una pantalla de «pausa» propia después de cada nivel, sin anuncio que la pague
Gravedad: Alta     Tipo: diseño
Dónde: campaña, entre niveles (canal web y Play)      Marca: Visto + Opinión
Qué pasa y a quién afecta: la primera vez que se pasa cada nivel sale «HILVANA es gratis». Es el hueco donde irá el anuncio de la tienda. En la página no gana nada y corta el ritmo en el momento en que el jugador quiere seguir. Fue lo que más me cansó jugando.
Cómo repetirlo: jugar tres niveles seguidos.
Qué haría yo: mostrarla solo al terminar un tomo.     Esfuerzo: 1 h

### H-007 · La campaña no reta: tocar al azar la pasa
Gravedad: Alta     Tipo: diseño
Dónde: `juego/hilos.js`      Marca: Medido
Qué pasa y a quién afecta: al azar se pasan **todos** los niveles (promedio 1,65 estrellas; nunca quedó sin solución). Los 10 tomos repiten el mismo orden de tipos de nivel (`largo, hilo, puente, orden, puntos, reloj, corte, puente, puntos, duelo`) y en 270 viñetas solo hay 59 «pedidos» distintos (tipo, meta y tamaño de mano). Las estrellas del azar suben del tomo 1 al 10 (1,43→1,75): el final no es más difícil. La mayoría se aburre antes de ver la historia.
Cómo repetirlo: `node docs/auditoria/bots.js 500`.
Qué haría yo: pasar de nivel exija 2 estrellas desde el tomo 3; una regla nueva por tomo; 60 niveles mejores en vez de 100.     Esfuerzo: 20–40 h

### H-008 · Los hilos no se presentan y el tipo de carta no está escrito
Gravedad: Alta     Tipo: diseño
Dónde: cartas en mano y en cadena (`juego/estilo.css`, `.carta.med .tipo{font-size:0}`)      Marca: Medido
Qué pasa y a quién afecta: el tipo (personaje, objeto, lugar) es solo una esquina de color de 13 px, sin leyenda. Hay niveles («en orden») y puntos extra que dependen del tipo. Los 8 símbolos de hilo no se nombran en la carta. Afecta a todos, y más a quien no distingue colores.
Cómo repetirlo: abrir un nivel «en orden» sin saber nada.
Qué haría yo: icono propio por tipo con su palabra; una pantalla corta que presente los hilos.     Esfuerzo: 6–10 h

### H-009 · «Texto grande» casi no agranda nada
Gravedad: Alta     Tipo: error
Dónde: Ajustes → Texto grande; `juego/estilo.css` (tamaños en `rem`)      Marca: Medido
Qué pasa y a quién afecta: textos que crecen al activarlo: nivel 0 de 17 (y 0 de 21 en otro), colección 0 de 45, mapa 1 de 57, inicio 2 de 17. La opción promete algo que no hace, justo a quien más lo necesita.
Cómo repetirlo: activar, entrar a un nivel y comparar.
Qué haría yo: subir `font-size` de `:root` (no del `body`) y revisar desbordes.     Esfuerzo: 3–5 h

### H-010 · La simulación de negocio del proyecto deja por fuera lo que más pesa y abarata la marca
Gravedad: Alta     Tipo: documento
Dónde: `tools/simular-lanzamiento.js`, `docs/NEGOCIO.md`      Marca: Visto + Medido
Qué pasa y a quién afecta: el autor puede gastar plata con cifras optimistas. No modela si la gente vuelve (el documento dice que es lo que más mueve el resultado; el código solo usa un `.82` fijo). No sale de ningún dato de jugadores. Cuenta la marca dentro de 300 USD iniciales; las 3 clases que propone cuestan 2.694.500 COP (796 USD), o 1.940.000 (573 USD) si acredita ser mipyme (tasas SIC 2026). No suma impuestos ni horas. Usa 4.000 COP por dólar; hoy está en 3.386,60.
Cómo repetirlo: leer las líneas 12-33 del simulador.
Qué haría yo: usar `docs/auditoria/simulacion.js` como punto de partida y reemplazar supuestos con datos reales.     Esfuerzo: 2 h

### H-030 · Las cifras de «cuánta gente compra» del plan no tienen respaldo actual
Gravedad: Alta     Tipo: documento
Dónde: `docs/NEGOCIO.md`, «Qué supone» y «Fuentes»      Marca: Visto (abrí las dos fuentes el 26-dic-2026)
Qué pasa y a quién afecta: el plan dice que las guías hablan de 1,5 % a 5 % de compradores. La fuente de [Game Developer](https://gamedeveloper.com/business/just-1-9-percent-of-mobile-players-make-a-purchase-says-new-report) da 1,9 % con datos de **febrero de 2016**. El enlace de MAF hoy redirige a [una página de Mistplay](https://business.mistplay.com/resources/app-conversion-rates) sobre cuántos **instalan** desde la tienda, no cuántos compran. El autor puede creer que su compra de 3 USD tiene un respaldo que no tiene.
Cómo repetirlo: abrir los dos enlaces.
Qué haría yo: quitar el rango o poner una fuente reciente sobre compra única en juegos pequeños; mientras tanto, suponer 0,15–1 %.     Esfuerzo: 1–2 h

## Media

### H-011 · La rama que GitHub muestra por defecto es la versión 1.0.0
Gravedad: Media     Tipo: documento
Dónde: ajustes del repositorio (rama por defecto `claude/optimistic-cerf-jtnb9w`)      Marca: Medido
Qué pasa y a quién afecta: quien entra al repositorio, o una IA nueva que clona, ve un proyecto viejo. Mi copia empezó en esa rama vieja.
Cómo repetirlo: `gh api repos/<dueño>/Trivia-H --jq .default_branch`.
Qué haría yo: poner `main` como rama por defecto y borrar las ramas ya unidas. 👤     Esfuerzo: 0,2 h

### H-012 · Cuando no quedan jugadas, el juego no avisa
Gravedad: Media     Tipo: diseño
Dónde: nivel; `juego/solo.js:110` (el aviso solo sale al tocar «Pista»)      Marca: Medido (nivel 2) + Visto
Qué pasa y a quién afecta: el jugador nuevo se queda mirando. La salida, «Descoser», además cuesta puntos.
Cómo repetirlo: coser las cartas equivocadas en el nivel 2 y esperar.
Qué haría yo: resaltar «Descoser» y decir «Por aquí no sale» solo, a los 3 s.     Esfuerzo: 1–2 h

### H-013 · Con el celular acostado no se ve la mano
Gravedad: Media     Tipo: error
Dónde: pantalla de nivel a 740×360      Marca: Medido
Qué pasa y a quién afecta: las cartas empiezan en y=315 y la barra de botones las tapa. Hay que bajar para jugar.
Qué haría yo: dos columnas en horizontal, o fijar vertical en Android.     Esfuerzo: 3–4 h

### H-014 · Con teclado, el foco se pierde después de cada carta
Gravedad: Media     Tipo: error
Dónde: nivel, tras Enter sobre una carta      Marca: Medido (2 de 2)
Qué pasa y a quién afecta: quien usa teclado o lector de pantalla vuelve a recorrer todo en cada jugada.
Qué haría yo: poner el foco en la carta siguiente al redibujar.     Esfuerzo: 2 h

### H-015 · Si el almacenamiento está lleno o bloqueado, el avance se pierde sin avisar
Gravedad: Media     Tipo: error
Dónde: guardado      Marca: Medido (simulando `setItem` que falla)
Qué pasa y a quién afecta: modo privado o celular lleno. Se juega normal y al volver no hay nada.
Qué haría yo: aviso una vez, con botón para copiar la partida.     Esfuerzo: 1 h

### H-016 · El premio de cada nivel no premia en la página ni en los programas
Gravedad: Media     Tipo: diseño
Dónde: fin de nivel y Colección (canales web y pago)      Marca: Visto
Qué pasa y a quién afecta: la colección ya está 100/100 desde el primer minuto, pero al ganar dice que te dan un objeto. Quita la razón para seguir.
Qué haría yo: también en web se ganan jugando; «Todo abierto» queda como botón en Ajustes.     Esfuerzo: 2 h

### H-017 · Antes del primer nivel parece un error: tres pantallas iguales
Gravedad: Media     Tipo: diseño
Dónde: nivel 1      Marca: Visto
Qué pasa y a quién afecta: son tres rondas y solo lo dicen tres puntitos.
Qué haría yo: escribir «Viñeta 1 de 3».     Esfuerzo: 0,5 h

### H-018 · En grupo, la ayuda del comodín se queda cuando ya no sirve
Gravedad: Media     Tipo: error
Dónde: «Con tu gente», turno con Comodín      Marca: Visto
Qué pasa y a quién afecta: el texto sigue mientras se narra y se vota. Confunde.
Qué haría yo: ocultarlo al empezar el reloj.     Esfuerzo: 0,5 h

### H-019 · Documentos viejos, repetidos o que ya no dicen la verdad
Gravedad: Media     Tipo: documento
Dónde: `docs/`      Marca: Visto
Qué pasa y a quién afecta: a quien retoma el proyecto. `NEGOCIO.md` dice 2.0.0; `RELEVO.md` (mitad de abajo) y `PROMPT-SESION.md` repiten el encargo del 19-dic; `LANZAMIENTO.md` promete APK abierta (ver H-005) y AAB listo (ver H-001); `REPORTE-ESTADO.md` dice «El juego está terminado».
Qué haría yo: una tabla de estado única; borrar `PROMPT-SESION.md`.     Esfuerzo: 2 h

### H-020 · El repositorio público trae instrucciones de otros proyectos
Gravedad: Media     Tipo: documento
Dónde: `.claude/skills/` y `.agents/skills/` (`like-music-desarrollo`, cinco `motor-city-*`)      Marca: Medido
Qué pasa y a quién afecta: publica cómo están hechos otros trabajos del autor y confunde a las IA. Además hay dos copias idénticas.
Qué haría yo: dejar solo `hilvana-desarrollo`; sacar el resto a un sitio privado.     Esfuerzo: 0,5 h

### H-021 · El contacto legal y de privacidad exige tener cuenta de GitHub, y la licencia apunta a otro repositorio
Gravedad: Media     Tipo: documento
Dónde: `LICENSE` (issues de `unonexus`), `juego/privacidad.html`      Marca: Visto; si Google lo acepta: Sin comprobar
Qué pasa y a quién afecta: un papá o una tienda no puede escribir sin cuenta, y lo que escriba queda público.
Qué haría yo: un correo del proyecto en los dos.     Esfuerzo: 0,5 h

### H-022 · El paso de IA declarada no está en el plan de tiendas
Gravedad: Media     Tipo: documento
Dónde: `docs/LANZAMIENTO.md`      Marca: Visto + fuente; origen del arte: Sin comprobar
Qué pasa y a quién afecta: Steam pide declarar contenido hecho con IA que llega al jugador (arte, textos, traducciones); las ayudas de programación no cuentan ([resumen de la regla de enero de 2026](https://indieforgames.com/steam-ai-disclosure-rules/), fuente secundaria). El repositorio muestra que se trabajó con IA.
Qué haría yo: decidir qué declarar antes de abrir la ficha. 👤     Esfuerzo: 1 h

### H-023 · La ficha dice «Sin internet» y la versión de tienda tendrá anuncios
Gravedad: Media     Tipo: texto
Dónde: `docs/FICHA-TIENDAS.md`      Marca: Visto + Opinión
Qué pasa y a quién afecta: con anuncios reales habrá internet y red de anuncios; la frase quedará falsa en Play. La privacidad y la «Seguridad de los datos» también cambian.
Qué haría yo: «Se juega sin internet; la versión gratis muestra anuncios».     Esfuerzo: 1 h

### H-024 · Las pruebas automáticas no miran lo que falló
Gravedad: Media     Tipo: error
Dónde: `tools/bot.js`, `tools/textos.js`, `.github/workflows/pruebas.yml`      Marca: Visto
Qué pasa y a quién afecta: el robot usa el solucionador (no juega como persona), corre sin relojes, no abre avisos, no prueba guardado dañado, horizontal ni texto grande. La revisión en GitHub ni siquiera lo corre. `textos.js` solo cuenta líneas y marcas `{n}`. Por eso H-003, H-009 y H-013 pasaron en verde.
Qué haría yo: sumar 4 pruebas: aviso con reloj, dos pestañas, texto grande, horizontal; correr el robot en los PR.     Esfuerzo: 6 h

### H-031 · El lector de pantalla no se entera de lo que pasó al coser
Gravedad: Media     Tipo: error
Dónde: pantalla de nivel      Marca: Medido (región anunciada vacía antes y después de coser); con un lector real: Sin comprobar
Qué pasa y a quién afecta: quien no ve toca una carta y no oye si pegó, cuántos puntos sumó ni si cumplió la meta.
Cómo repetirlo: activar un lector de pantalla y coser una carta.
Qué haría yo: escribir una frase corta en la región `aria-live` que ya existe.     Esfuerzo: 2 h

## Baja

### H-025 · El nombre «Hilvana» ya lo usan varios negocios
Gravedad: Baja     Tipo: documento
Dónde: nombre      Marca: Medido (búsqueda web) + Sin comprobar (SIC)
Qué pasa: hay al menos una marca de ropa en España ([hilvanastudio.com](https://hilvanastudio.com/tienda/)), una de bolsos en Costa Rica y talleres de costura. No hallé un juego con ese nombre. No consulté el registro de la SIC ni dominios. No soy abogado.
Qué haría yo: pagar la búsqueda de antecedentes en la SIC (29.500 COP) antes de radicar.     Esfuerzo: 1 h

### H-026 · Errores de idioma puntuales
Gravedad: Baja     Tipo: texto
Dónde: ver `06-IDIOMAS.md`      Marca: Visto
Qué haría yo: aplicar esa tabla y conseguir revisión nativa.     Esfuerzo: 2 h

### H-027 · La portada: el logo tapa la cabeza de la abuela
Gravedad: Baja     Tipo: diseño
Dónde: inicio a 360×740      Marca: Visto
Qué haría yo: bajar el dibujo.     Esfuerzo: 1 h

### H-028 · La APK se arma bajando herramientas sin comprobar su huella
Gravedad: Baja     Tipo: seguridad
Dónde: `.github/workflows/publicar-apk.yml`      Marca: Visto
Qué pasa: baja paquetes de Android de Google por HTTPS y no compara una suma. Es endurecimiento, no un hueco abierto.
Qué haría yo: fijar y revisar el SHA-256.     Esfuerzo: 1 h

### H-029 · La copia de la partida se puede editar a mano
Gravedad: Baja     Tipo: diseño
Dónde: Ajustes → Cargar copia      Marca: Medido
Qué pasa: acepta carretes 999999. Es normal en un juego sin servidor; importa solo si algún día se venden objetos.
Qué haría yo: nada por ahora.     Esfuerzo: 0 h

## Lo que dice el proyecto y lo que hallé

| Dice | Hallé |
|---|---|
| 100 niveles, 10 duelos, 3 finales, tomo 11 | Cierto (el robot los terminó) |
| 710 textos en 10 idiomas | Cierto |
| Un anuncio por nivel, máximo 100 | Cierto en el juego; no hay anuncios reales |
| Un solo HTML, sin librerías ni internet | Cierto |
| 100 objetos sin ventaja | Cierto; en web ya vienen abiertos |
| «Listo para Google Play» (AAB) | **Falso hoy** (H-001) |
| «APK… gratis y con todo abierto» | **Falso** (H-005) |
| «Abre en 0,5 s a 6×» | Medí 0,74 s, con otra forma de medir |
| «El juego está terminado» | Falta probarlo con personas y corregir los errores de arriba |

## Lo que revisé y salió bien

- Partida guardada dañada o con basura: el juego abre y no da errores (Medido).
- El botón atrás funciona en todas las pantallas que probé (Medido).
- La página instalada abre sin internet (Medido, registrando el servicio a mano).
- Los 16 archivos de descarga cuadran con `SHA256SUMS`; la firma de la APK es la que dice `SECURITY.md` (Medido).
- Solo pide permiso de vibrar; política de contenido estricta (Visto).

- Actualizar en el navegador desde 1.0.0, 1.2.0, 2.0.0 y 2.1.0 llega a 2.2.0; las estrellas (2.x) y los nombres del grupo (1.x) se conservan (Medido). Desde 1.x hace falta recargar dos veces.
- Pulsé cada botón en los canales web, play, ios y pago: sin errores (Medido).

- Al ocultar la pantalla en un duelo (como en una llamada) el reloj se detiene 20 s y sigue al volver (Medido, simulado en navegador).
- Lector de pantalla, lo básico: todos los controles de 7 pantallas tienen nombre; el aviso es un diálogo y recibe el foco (Medido).
- Historial completo (73 commits, todas las ramas): no hallé archivos de llaves ni patrones de claves conocidas (Medido; búsqueda por patrones, no lo garantiza todo).
- Sin enlaces internos rotos en los `.md` (Medido).

**Sin comprobar:** APK en un celular; programas en Windows y Mac; llamada entrante; lector de pantalla real.
