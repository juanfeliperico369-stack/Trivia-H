/* HILVANA · La historia de la campaña (2.0): «Retazo». Diez tomos con quien cuida cada lugar.
 * Tres tomos traen una decisión (elige): [opción, viñeta que sigue, lo que cambia en el epílogo]. Al final, el tomo 11 (noches).
 * Cada viñeta: [quién habla, qué se ve, texto]. Quién: número de carta, 'P' la Polilla o '' quien narra. Los números siguen
 * el orden de contenido.js. La historia corrida, para leer, está en docs/HISTORIA.md. */
window.HILVANA_HISTORIA = {
  tomos: [
    { t: 'La tienda que olvidó sus cuentos', lugar: 38, guarda: 1,
      abre: [['', 38, 'Retazo es un pueblo cosido con historias. Cada noche alguien cuenta una, y el pueblo aguanta otro día.'], ['', 25, 'Anoche nadie pudo terminar la suya. Las palabras tenían huecos, como un saco viejo.'], [1, 38, 'Esto no es olvido, es mordida. Toma esta aguja: tú vas a coser lo que falta.']],
      mitad: [[9, 35, 'Vi unas alas en el tren. O era mi bufanda. Anótalo como alas.'], ['', 27, 'En el mostrador queda un polvo gris. Huele a final de cuento.']],
      duelo: ['Te falta calle. Pero se aprende.', 'Eso sí fue una puntada.'], reta: 'Antes de dejarte salir, demuéstrame que no coses por coser.', cierra: [[1, 38, 'Buena puntada. La que se comió los finales va para el circo. Siempre le gustaron los aplausos.']] },
    { t: 'El circo que no daba risa', lugar: 43, guarda: 0,
      abre: [['', 43, 'En el circo los payasos cuentan el chiste y se quedan callados. Nadie recuerda el remate.'], [6, 43, 'Le eché sal, le eché azúcar y lo eché de menos. Así no se cocina un chiste.'], [0, 43, 'Yo bailo porque una vez me contaron por qué. Ahora bailo y no sé por qué.']],
      mitad: [['', 18, 'La radio habla sola desde la carpa: «No me sigan. Tengo hambre, y no es de pan.»'], [0, 43, 'A mí me sonó triste. Y yo de tristeza sé bailar tres ritmos.']],
      duelo: ['¡Me toca bailar a mí!', '¡Uy! Me pisaste la cola con elegancia.'], reta: 'Sígueme el paso. Si te tropiezas, que sea con gracia.', cierra: [[0, 43, '¡Ya me acordé! Bailaba para que alguien se riera en un mal día. Con eso me basta.']] },
    { t: 'Turno de medianoche', lugar: 44, guarda: 7,
      abre: [['', 44, 'En el hospital los sustos también se enferman. Este ya no le da miedo ni a un niño.'], [7, 44, 'Perdón por aparecer. Se me perdió el final y llevo cien años en el pasillo.'], ['', 32, 'La linterna alumbra una sala vacía. En la pared, alguien mordió la palabra «descansa».']],
      mitad: [[11, 44, 'Estaba vigilando. Con los ojos cerrados se oye mejor.'], ['', 28, 'Suena un celular sin batería. Al otro lado, un aleteo.']],
      elige: ['El celular sigue sonando. ¿Qué haces?', [['Contestar', ['P', 44, 'No cuelgues. Solo quería oír cómo respira alguien que sí termina las cosas.'], ['', 44, 'Desde que contestaste, el hospital deja una línea abierta para quien no puede dormir.']],
        ['Dejarlo sonar', ['', 28, 'Sonó siete veces. En la última, una voz dijo «buenas noches» y colgó.'], [7, 44, 'El celular no volvió a sonar. Yo igual le digo buenas noches, por si acaso.']]]],
      duelo: ['¿Bu? ¿Funcionó? ¡Funcionó!', 'Qué susto. Y se supone que lo doy yo.'], reta: 'Voy a tratar de asustarte. Si no me sale, finge un poquito.', cierra: [[7, 44, 'Así terminaba: alguien apaga la luz y dice buenas noches. Gracias. Buenas noches.']] },
    { t: 'El tren que no llega', lugar: 35, guarda: 9,
      abre: [['', 35, 'El tren nocturno lleva tres días saliendo de la misma estación.'], [13, 19, 'El mapa está mordido. Se puede navegar sin tierra, pero no sin destino.'], ['', 36, 'En el último vagón hay arena, una maleta abierta y más polvo gris.']],
      mitad: [[4, 41, 'Vi el pueblo desde arriba. Tiene un roto enorme en la mitad.'], [9, 35, 'La encontré y la perdí en el mismo minuto. Soy un profesional muy completo.']],
      duelo: ['Lo anoté todo. Menos cómo lo hice.', 'Me descubriste. Era yo todo el tiempo.'], reta: 'Te voy a interrogar. No sé cómo se hace. Empieza tú.', cierra: [[9, 35, 'Nombre en clave: la Polilla. No roba por maldad. Está buscando algo entre los cuentos.']] },
    { t: 'El bosque de las frases cortadas', lugar: 45, guarda: 3,
      abre: [['', 45, 'El bosque susurra, pero solo la mitad de cada frase.'], [3, 45, 'Me jubilé para no dar explicaciones. Y mira: vengo a dar explicaciones.'], ['', 22, 'Un violín toca solo. La melodía se corta siempre en la misma nota.']],
      mitad: [['P', 45, '¿Tú también me vas a contar a medias?'], ['', 45, 'Fue la primera vez que le viste los ojos. No eran de ladrona.']],
      duelo: ['Nada por aquí, y por allá un nudo.', 'Ese truco no lo conocía. Enséñamelo.'], reta: 'Un truco viejo: la magia es una historia que nadie interrumpió.', cierra: [[3, 45, 'Hace años empecé un cuento sobre una polilla. Nunca lo terminé. No pensé que ella se fuera a dar cuenta.']] },
    { t: 'El castillo de nadie', lugar: 37, guarda: 8,
      abre: [['', 37, 'Del castillo quedan una torre, una silla y un príncipe que barre.'], [8, 37, 'Todos lloraron el final de mi reino. Ahora no recuerdan cuál fue. Eso duele más.'], [14, 37, 'Yo no tengo poderes. Tengo tiempo. A veces es lo mismo.']],
      mitad: [['', 26, 'El espejo que miente dice que todo está bien. Por primera vez, alguien se lo agradece.'], [15, 37, 'Quise comprar el castillo. Me dijeron que lo que falta no tiene precio. Qué grosería tan bonita.'], [8, 37, 'Barro porque un reino limpio parece que fuera a volver.']],
      elige: ['El príncipe te ofrece la escoba. ¿Qué haces?', [['Barrer a su lado', [8, 37, 'Nunca me habían ayudado a limpiar lo que no volvió.'], [8, 37, 'Ahora barremos entre varios. Los domingos llega gente y cada quien trae su silla.']],
        ['Invitarlo a sentarse', [8, 37, 'Qué raro. El polvo se ve más bonito cuando uno no pelea con él.'], [8, 37, 'El castillo sigue lleno de polvo. Puse otra silla al lado de la mía.']]]],
      duelo: ['Perdón. Hace años que no ganaba nada.', 'Bien peleado. Yo barro los hilos.'], reta: 'Pelearé con cortesía. Perder ya sé.', cierra: [[8, 37, 'El final era sencillo: la gente se fue, pero se fue junta. Cose eso. Lo demás es piedra.']] },
    { t: 'Una nave con goteras', lugar: 41, guarda: 2,
      abre: [['', 41, 'El roto del pueblo ya se ve desde el espacio. Por ahí se escapan los nombres de las cosas.'], [2, 41, 'Calculé la tristeza del universo. Me dio fracción.'], ['', 24, 'La cámara del futuro saca una foto: el pueblo en blanco y una polilla en la mitad, llorando.']],
      mitad: [[2, 41, 'Según mis datos, ella no digiere los finales. Los prueba y no le quedan.'], [16, 41, 'Le puse alas al tractor y una canaleta a la gotera. Una de las dos funcionó, y no fue la canaleta.'], ['', 31, 'Alguien dejó un planeta de juguete en la ventana. Tiene un país que se llama Retazo.']],
      duelo: ['Victoria detectada. Sonrisa no encontrada.', 'Error 404: no encontré con qué coser.'], reta: 'Iniciando duelo. Advertencia: me puedo oxidar de la emoción.', cierra: [[2, 41, 'Conclusión: no hay que detenerla. Hay que terminarla. Suena feo, pero es bonito.']] },
    { t: 'El estadio sin goles', lugar: 47, guarda: 5,
      abre: [['', 47, 'Cuarenta mil sillas vacías y un loro narrando un partido que no existe.'], [5, 47, '¡Goool! Mentira. ¡Goool! Mentira también. Así no se puede vivir.'], [10, 47, 'Vine por la ensalada y me quedé por el silencio. Da más miedo que yo.']],
      mitad: [['', 33, 'El huevo dorado se abre en la cancha. Adentro hay una hoja: «Había una vez una polilla que…»'], [5, 47, 'Eso no lo dije yo. Y es la primera vez que eso es verdad.']],
      duelo: ['¡Gooool! Este sí es verdad.', 'Me dejé ganar. Bueno, no. Ay.'], reta: 'Te digo una verdad: vas a ganar. Ay, ya no sé si era mentira.', cierra: [[5, 47, 'La hoja es de ella. Es su primer renglón. No tiene más.']] },
    { t: 'La biblioteca de los comienzos', lugar: 48, guarda: 12,
      abre: [['', 48, 'Los estantes están llenos de libros que empiezan muy bien.'], [12, 48, 'Aquí escondo los finales buenos. Me daba miedo contarlo. Me da miedo todo.'], ['', 21, 'Hay una caja que no se abre. Tiene tu nombre en la tapa.']],
      mitad: [[12, 48, 'La caja se abre cuando alguien termina lo que empezó. No la quemes: ya probé.'], ['', 20, 'El reloj de arena está roto. Aun así, algo se está acabando.']],
      elige: ['El dragón te muestra un final que no es tuyo. ¿Qué haces?', [['Leerlo', [12, 48, 'Ahora sabes cómo termina. Cuídalo: un final contado antes de tiempo se marchita.'], [12, 48, 'Leíste un final ajeno y no se lo contaste a nadie. Yo todavía presumo de tu silencio.']],
        ['Dejarlo cerrado', [12, 48, 'Lo dejaste cerrado. Eso también es valor, y del que a mí sí me sale.'], [12, 48, 'El libro que no abriste sigue aquí. Le puse una nota: «Reservado para quien le toque».']]]],
      duelo: ['¿Gané? ¿Yo? ¡Qué miedo!', 'Calma. Perder me asusta menos.'], reta: 'Voy a tener valor durante tres minutos. Cuéntalos tú.', cierra: [[12, 48, 'Llévate los finales que quieras. Ella te espera arriba, donde se ve todo.']] },
    { t: 'El último renglón', lugar: 49, guarda: 'P',
      abre: [['', 49, 'Desde la azotea se ve Retazo entero: la mitad cosida, la mitad en blanco.'], ['P', 49, 'Me inventaron una noche y se quedaron dormidos. ¿Sabes lo que es vivir en un «y entonces»?'], ['P', 49, 'Probé todos los finales del pueblo. Ninguno era de mi talla.']],
      mitad: [[1, 49, 'No subiste sin compañía. Todo el pueblo te está prestando hilo.'], [3, 49, 'Yo te empecé, Polilla, y me quedé dormido. Perdóname. Esta vez me quedo hasta el final.'], ['P', 49, 'Si me terminas mal, me quedo mal para siempre. Piénsalo.']],
      duelo: ['Otra historia que se queda a medias.', 'Esa no la vi venir. Ni con cuatro ojos.'], reta: 'Cose, entonces. Voy a soltar cada puntada que no me crea.', cierra: [['P', 49, 'Espera… Esa puntada sí se siente mía.']] }
  ],
  // El final lo decide quien juega: [título, qué pasa, qué había en la caja con tu nombre, la viñeta que cierra]
  pregunta: '¿Cómo termina la historia de la Polilla?',
  finales: [
    ['Se queda en Retazo', 'La Polilla dejó de comerse las historias y empezó a contarlas. Dicen que las remata mejor que nadie: sabe lo que duele un cuento a medias.',
      'Esa noche se abrió la caja que tenía tu nombre. Adentro estaban los finales que ella había mordido, cosidos uno por uno.', ['Pf', 38, 'Había una vez una polilla que tenía hambre de finales…']],
    ['Vuela hacia la luz', 'Le cosiste unas alas con retazos de todo el pueblo. Voló hacia la luz, como le tocaba, y esa noche nadie dejó un cuento a medias.',
      'Al volver encontraste abierta la caja que tenía tu nombre. Adentro había una linterna prendida y una nota: «Para el camino de regreso».', ['', 49, 'Desde entonces, en Retazo dejan una luz prendida.']],
    ['Recibe la aguja', 'Le entregaste la aguja. Ahora es ella quien cose de noche.',
      'Entonces se abrió la caja que tenía tu nombre. Adentro había una página en blanco.', ['', 21, 'La primera puntada es tuya.']]
  ],
  epilogo: 'Retazo despertó completo. Al pie de la última página quedó un espacio vacío. Es para la historia que vas a contar esta noche, con tu gente.',
  // Tomo 11: después del final, la Polilla cuenta su cuento en cinco noches. Habla distinto según el final que se eligió
  noches: {
    t: 'Lo que contó la Polilla', lugar: [38, 49, 48],
    abre: [['', 38, 'La tienda cerró tarde. Junto al mostrador había una silla nueva, y alguien con alas esperaba su turno para contar.'], ['', 25, 'Cada noche llega una carta sin remitente. Huele a luz y trae un pedazo de cuento.'], ['', 48, 'En la biblioteca queda una lámpara prendida. Ella cose despacio y te va contando lo que cose.']],
    voz: [
      ['Esta me la sé completa. Bueno, casi. Por eso te guardé la aguja.', 'Hoy vino más gente. La abuela dice que es por el café. Yo sé que es por mí.', 'El mago se sentó en primera fila. No cerró los ojos ni una vez.', 'Me tembló la voz en la mitad. Nadie se burló. El perro bailó un poquito, para acompañar.', 'Esta es la última parte. Mañana cuenta alguien más y yo me siento a escuchar.'],
      ['Te escribo desde donde da la luz. Se ve todo, menos lo que uno dejó atrás. Eso hay que contarlo.', 'Aquí no se come. Nadie me lo había dicho. Lo raro es que no me hace falta.', 'Vi al mago desde arriba. Tiene la ventana abierta por si vuelvo. Iré de visita.', 'A veces la luz parpadea. Entonces leo tus puntadas y se me pasa.', 'Esta es la última carta. No se acabó el cuento: es que ya puedes seguirlo tú.'],
      ['Enhebra tú, que a mí todavía me tiemblan las patas. Yo te digo por dónde va.', 'Hoy me pinché. El príncipe dice que eso cuenta como experiencia.', 'El mago me trajo hilo. No supo qué decir, así que se quedó hasta tarde.', 'Ya sé coser sin mirar. Pero miro, porque me gusta.', 'Esta costura la cierras tú. Yo sostengo la tela.']
    ],
    cuento: [['', 32, '«Había una vez una polilla que nació en mitad de una frase. Buscó el resto en la luz, en la ropa y en la sopa.»'], ['', 43, '«Tenía hambre de finales. Se comió uno alegre, uno de miedo y uno de amor, y seguía vacía: eran de otra gente.»'], [3, 45, '«Un día supo quién la había empezado. Quiso enojarse, pero el mago lloraba como lloran quienes sí se acuerdan.»'], ['', 49, '«Entonces alguien subió a la azotea con una aguja. No traía un final. Traía tiempo, que es de lo que están hechos.»'], ['', 34, '«Y la polilla entendió que su cuento no estaba roto. Estaba abierto, como una puerta cuando esperan a alguien.»']],
    cierra: 'Ahora sí: fin. O, como decimos en Retazo, buenas noches.'
  },
  // Lo que comenta quien cuida el lugar al leer tu historieta, según el hilo que más usaste
  remata: {
    M: 'Me quedé pensando quién dejó esa pista.', R: 'Hacía días que nadie se reía así por aquí.', S: 'Voy a dormir con la luz prendida. Valió la pena.', V: 'Me hiciste viajar sin moverme de la silla.',
    G: 'Eso no tiene explicación, y así está perfecto.', C: 'No estoy llorando. Es que se me metió un hilo.', I: 'Qué manera tan rara de resolverlo. Me gusta.', F: 'Con esa historia aquí se arma la fiesta.'
  },
  // Cómo entra cada carta en la historieta que arma el juego, según el hilo de la puntada
  empieza: ['Todo empezó así', 'Una noche cualquiera', 'Nadie lo esperaba'],
  une: {
    M: ['Alguien dejó una pista', 'Nadie supo explicarlo', 'La respuesta estaba ahí'], R: ['Y lo peor fue esto', 'Nadie aguantó la risa', 'Por si fuera poco'],
    S: ['Algo se movió en la sombra', 'Entonces se apagó la luz', 'Todos se quedaron helados'], V: ['El camino llevaba hasta aquí', 'Muy lejos esperaba esto', 'Y al otro lado apareció'],
    G: ['Como por arte de magia', 'Tres palabras raras y listo', 'Nadie lo creía, pero'], C: ['Y el corazón dio un salto', 'Lo que hacía falta era esto', 'Para no olvidarlo jamás'],
    I: ['Solo había una solución', 'Con un alambre y paciencia', 'Según los cálculos'], F: ['Empezó la música', 'El barrio entero gritó', 'Y se armó la fiesta']
  }
};
