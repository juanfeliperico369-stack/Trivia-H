# Rendimiento

**Ojo:** un navegador frenado en un computador **no es un celular barato**. Sin tarjeta gráfica y con la página en el mismo equipo (sin red).

## Cómo medí
Chromium, 360×740 (densidad 2), 5 repeticiones, freno de procesador 1×, 4× y 6×. Medidas en milisegundos: mediana / peor. Marca: Medido.

| Medida | 1× | 4× | 6× | Umbral |
|---|---|---|---|---|
| Listo para tocar | 205 / 260 | 508 / 557 | 741 / 785 | < 1.000 ✅ |
| Primer dibujo | 144 / 200 | 380 / 424 | 544 / 564 | — |
| Abrir mapa (6×) | | | 87 / 88 | — |
| Abrir nivel (6×) | | | 115 / 205 | — |
| Abrir colección (6×) | | | 82 / 134 | — |

Al desplazar: 60 cuadros por segundo de mediana (mínimo 59,6). Peor cuadro: 17 ms de mediana, 33 ms el peor. Cumple (≥55 y <100 ms).

El reporte del proyecto dice «abre en 0,5 s a 6×». Yo medí 0,74 s. No es la misma forma de medir.

## Memoria en 30 minutos
Un robot jugó 30 minutos seguidos (1.155 pantallas), midiendo cada 5 minutos tras limpiar la memoria. Marca: Medido.

| Minuto | 0 | 5 | 10 | 15 | 20 | 25 | 30 |
|---|---|---|---|---|---|---|---|
| Memoria (MB) | 1,7 | 3,4 | 3,4 | 3,5 | 3,5 | 3,5 | 3,5 |
| Elementos en pantalla | 867 | 461 | 489 | 489 | 182 | 182 | 182 |
| Oyentes de eventos | 5 | 5 | 5 | 5 | 5 | 5 | 5 |

La memoria sube al principio y se queda quieta. **No hay fuga** en este recorrido. No cubre partidas en grupo completas ni duelos terminados.

## Peso
| Pieza | Bytes | Comprimido |
|---|---|---|
| El juego (un solo HTML) | 665.549 | 292.348 |
| Letras (`fuente.css`) | 132.171 | ~99.000 |
| Dibujos (`escenas.js`) | 68.579 | ~26.000 |
| Hindi | ~51.000 | |
| Ruso | ~38.000 | |
| Estilos | ~37.000 | |
| APK | 414.834 | |
| Programa Windows (zip) | 1,04 MB | |
| Programa Mac (zip) | 1,98 MB | |
| Programa Linux (zip) | 1,07 MB | |

Es muy liviano. Es una de las mejores cosas del proyecto.

## Qué optimizaría primero
Nada urgente. Si algún día pesa:
1. Recortar las letras a los signos que se usan (son un tercio del peso comprimido). Ganancia: quizá 40–60 KB comprimidos (Opinión, sin probar).
2. Cargar solo el idioma elegido en la web. Ganancia: hasta ~100 KB sin comprimir, pero rompe el «un solo archivo». No lo haría.

**Sin comprobar:** celular de gama baja real, batería y calor.
