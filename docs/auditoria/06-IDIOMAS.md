# Idiomas

Revisé las 710 líneas de cada uno de los 10 idiomas, comparando con el español, y la ficha de tiendas. **No soy hablante nativo de ninguno.** Soy un modelo de IA; el dominio que declaro es una estimación mía. Marca: Visto.

| Idioma | Mi dominio | Nota | Una línea |
|---|---|---|---|
| Español (Colombia) | Alto | 8 | Natural y con voz. Dos frases confusas |
| Inglés | Alto | 8 | Muy bueno |
| Portugués | Bueno | 7 | Bueno; algún coloquialismo |
| Francés | Bueno | 7 | Bueno; una preposición y palabras que chocan |
| Italiano | Bueno | 7 | Bueno; lo mismo que el francés |
| Alemán | Bueno | 7 | Bueno; una frase perdió un matiz |
| Ruso | Medio | 7 | Correcto; plural y «(а)» |
| Japonés | Medio | 7 | Natural y sencillo |
| Chino simplificado | Medio | 7 | Natural; puntuación mezclada |
| Hindi | Medio-bajo | 6 | Se entiende; dos palabras mal elegidas |

En general están **mejor de lo que esperaba**. Ninguno se desborda en pantalla (Medido, `tools/bot.js idiomas`). Los juegos de palabras de coser se conservan en los idiomas que puedo juzgar bien.

## Español
| Texto | Problema | Propuesta | Gravedad |
|---|---|---|---|
| «cose dobles» (texto n.º 138 de `es.js`) | No se entiende qué es «dobles» | «cose cartas que compartan dos hilos» | Media |
| «Sí suma, a medias suma poco, no resta.» | «no resta» se lee como «no quita nada» | «“Sí” suma, “A medias” suma poco, “No” resta.» | Media |

## Inglés
| Texto | Problema | Propuesta | Gravedad |
|---|---|---|---|
| Chef with no smell | Suena a «chef que no huele a nada» | Chef who can't smell | Baja |
| Self-talking radio | Calco | Talking-to-itself radio | Baja |

## Portugués
| Texto | Problema | Propuesta | Gravedad |
|---|---|---|---|
| Encontrei e perdi ela | Muy oral | Encontrei-a e a perdi (o dejar el tono y unificar) | Baja |
| {0} pontos de costura de {1} | Pesado | {0} pontos de {1} | Baja |
| «pontos» para puntadas y para puntaje | Ambiguo | «costuras» para puntada y «pontos» solo para puntaje | Media |

## Francés
| Clave | Actual | Problema | Propuesta | Gravedad |
|---|---|---|---|---|
| {0} puntadas de {1} | {0} points de couture {1} | Falta «de» y sobra «couture» | {0} points de {1} | Media |
| Mapa | Carte | «carte» es también «carta» | Plan | Baja |
| Puesto | Utilisé | Es «usado», no «equipado» | Équipé | Baja |
| puntada / puntaje | point | Ambiguo | point de couture donde haya duda | Baja |

## Italiano
| Clave | Actual | Problema | Propuesta | Gravedad |
|---|---|---|---|---|
| {0} puntadas de {1} | {0} punti di cucito {1} | Falta «di» antes del hilo | {0} punti di {1} | Media |
| Papeles | Carte da sfondo | «carte» se confunde con cartas | Sfondi | Baja |

## Alemán
| Clave | Actual | Problema | Propuesta | Gravedad |
|---|---|---|---|---|
| …Suena feo, pero es bonito. | …Das ist schön. | Se perdió «suena feo, pero» | Klingt hart, ist aber schön. | Baja |
| Mapa | Karte | Igual que «carta» | Landkarte | Baja |

## Ruso
| Clave | Actual | Problema | Propuesta | Gravedad |
|---|---|---|---|---|
| {0} puntadas de {1} | {0} стежка: {1} | Desde 5 el plural es «стежков» | Стежки ({1}): {0} | Media |
| Gracias por terminar… / Ya lo compré / Le cosiste alas | закончил(а), купил(а), сшил(а) | Paréntesis torpes | Frases sin género | Baja |
| …Suena feo, pero es bonito. | И это прекрасно. | Falta «suena feo» | Звучит жестоко, но это прекрасно. | Baja |

## Japonés
| Clave | Actual | Problema | Propuesta | Gravedad |
|---|---|---|---|---|
| …Suena feo, pero es bonito. | それは美しいことです | Falta «suena feo» | ひどく聞こえますが、美しいことです | Baja |
| Menús | mezcla forma llana y です/ます | Común en juegos; unificar por pantalla | — | Baja |

## Chino
| Clave | Actual | Problema | Propuesta | Gravedad |
|---|---|---|---|---|
| Comprarlo en una tienda cuesta… | {0},这是 | Coma occidental | {0}，这是 | Baja |
| Estas son tus cartas… | 连起来;点 | Punto y coma occidental | ；| Baja |
| Cartas especiales, terror, sin la letra | ( ) | Paréntesis occidentales | （ ） | Baja |
| …Suena feo, pero es bonito. | 那很美好 | Falta «suena feo» | 听着不好听，其实很美 | Baja |

## Hindi
| Clave | Actual | Problema | Propuesta | Gravedad |
|---|---|---|---|---|
| Chef sin olfato | बिना सूँघे रसोइया | Se lee «cocinero sin haber olido» | सूँघ न पाने वाला रसोइया | Media |
| Abuela detective / Espía torpe | जासूस en las dos | Detective y espía quedan iguales | Espía: गुप्तचर | Media |
| …Suena feo, pero es bonito. | यह सुंदर है | Falta «suena feo» | सुनने में बुरा है, पर सुंदर है | Baja |

## Nombre
**HILVANA** viene de «hilvanar». En español suena «il-BA-na». En inglés dirán «hil-VA-na»; en francés «il-va-na»; en alemán «hil-VA-na» o «hil-FA-na»; en japonés ヒルヴァーナ; en ruso Хильвана. Fuera del español no significa nada: hay que contar la idea en el subtítulo. No conozco un mal significado, pero **no lo comprobé** con nativos. (Opinión)

## Letras
Las dos letras propias cubren alfabeto latino y cirílico. Japonés, chino e hindi salen con la letra del celular: pierden la identidad (Visto en `juego/fuente.css`).
