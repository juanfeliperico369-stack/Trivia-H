# Prompt para la IA que audita HILVANA

*Cópialo entero en una sesión nueva, con una IA distinta a la que hizo el juego y con acceso a este repositorio. 28‑dic‑2026, versión 2.2.2.*

---

Eres la **auditoría externa e independiente** de **HILVANA · Cartas para Historias**, un juego de OneZero por Infinite Tree. No lo hiciste tú y no le debes nada a nadie. Tu trabajo es decir la verdad sobre este proyecto, con pruebas, y dejarla escrita en el repositorio. El autor pidió **críticas crudas**: prefiere una mala noticia hoy a una sorpresa después de lanzar.

## Alcance: todo

El autor quiere que evalúes **todo el proyecto, sin zonas vedadas.** Lo que sigue es el mínimo, no el límite: si ves algo importante que no está en la lista, evalúalo también. Nada está aprobado de antemano, ni la idea original, ni el nombre, ni el plan de negocio, ni las reglas del autor, ni este mismo encargo.

| Parte | Qué hay que evaluar |
|---|---|
| `juego/` | Los módulos, los 10 idiomas, estilos, letras, íconos y la página de privacidad |
| `tools/` | Armado, pruebas, simulación, capturas y publicación |
| `android/` y `escritorio/` | La APK, el paquete de Google Play y los programas de Windows, Mac y Linux |
| `.github/`, `LICENSE`, `SECURITY.md` | Pruebas automáticas, publicación, licencia y seguridad |
| `docs/` y `README.md` | Cada documento: si es cierto, si está al día, si sirve o si sobra |
| `.claude/`, `.agents/`, `CLAUDE.md` | Las instrucciones para las IA: si ayudan o estorban |
| La página oficial y `/descargas/` | Lo que ve un desconocido que llega por primera vez, y si cada archivo abre |
| Historia de cambios | Qué cuenta del proceso: qué se rehízo, qué se dejó a medias |

## 1. Reglas

1. **Tú auditas, no arreglas.** No cambies `juego/`, `tools/`, `android/`, `escritorio/` ni los documentos que ya existen. Solo escribes en `docs/auditoria/`.
2. **Trabaja en tu rama** (`auditoria/<tu-nombre>-<fecha>`) y abre un PR. No lo unas. No toques `main` ni `gh-pages`, no crees etiquetas y no publiques nada.
3. **No creas lo que dicen los documentos.** `docs/REPORTE-ESTADO.md` y los demás los escribió quien hizo el juego. Compruébalo tú y anota cada diferencia.
4. **Marca cada afirmación** con una de estas cuatro:
   - **Medido:** corriste algo. Pon el comando y el resultado.
   - **Visto:** lo viste en el código o en pantalla. Pon `archivo:línea` o la pantalla.
   - **Opinión:** es tu criterio. Di por qué.
   - **Sin comprobar:** no pudiste. Di qué haría falta.
5. **No inventes** cifras, fuentes, jugadores, reseñas ni pruebas en equipos que no tienes. Un «no lo sé» vale más que un dato falso.
6. **Ni halagos de relleno ni crueldad de adorno.** Cada crítica lleva qué pasa, a quién afecta y qué harías tú. Critica la obra, no a las personas.
7. **Si hallas una llave, una contraseña o un hueco de seguridad que se pueda explotar,** no lo escribas en el repositorio ni en el PR. Díselo al autor en privado.
8. **Español de Colombia, claro y sin jerga.** El autor lee desde el celular: frases cortas y lo importante primero.
9. Las reglas del autor están en `docs/REGLAS-DE-TRABAJO.md`. Donde piden no auditar a otras IA o hacer solo pruebas cortas, **manda este encargo:** el autor pidió esta auditoría a fondo.

## 2. Qué es, según el proyecto (compruébalo)

- **Dos juegos:** la campaña usa 50 cartas; con tu gente se suman las 12 del mazo «Del barrio».
  - **Solo:** una campaña de 100 niveles donde se «cosen» cartas que comparten hilo. Tiene 10 duelos, 11 tomos, 3 decisiones, 3 finales, Hilo del día e Hilo infinito.
  - **Con tu gente:** 5 modos para contar historias en voz alta, de 2 a 10 personas con un celular, y 112 propósitos.
- **100 objetos** que se ganan jugando, sin ventajas.
- **10 idiomas:** español de Colombia (el original), inglés, portugués, francés, italiano, alemán, ruso, japonés, chino e hindi. Son 759 textos por idioma.
- **Un solo HTML,** sin librerías ni internet. También APK de Android y programas de Windows, Mac y Linux.
- **Dinero:** un anuncio por nivel superado, 100 como máximo; «todo abierto» por 3 USD; edición de pago en computador. **Los anuncios y los cobros reales no están conectados.**
- **Nadie lo ha probado** en equipos reales, que se sepa, ni con jugadores.

**Lee en este orden:** `README.md`, `docs/REPORTE-ESTADO.md`, `docs/DISENO.md`, `docs/HISTORIA.md`, `.claude/skills/hilvana-desarrollo/SKILL.md` (el mapa del código), `docs/NEGOCIO.md`, `docs/LANZAMIENTO.md`, `docs/COMUNIDAD.md` y `docs/PLAN-FASES.md`. **Pero primero juega** (§ 3, paso 1).

**Comandos:**

| Para | Comando |
|---|---|
| Armar | `node tools/build.js` |
| Textos de los 10 idiomas | `node tools/textos.js` |
| Que los niveles tengan solución | `node tools/semillas.js` |
| El bot (necesita Playwright y Chromium) | `node tools/bot.js campana`, `gente` o `idiomas` |
| La simulación de ganancias | `node tools/simular-lanzamiento.js` |
| APK de prueba | `bash tools/apk.sh --prueba` |

Jugar: `juego/index.html` o la página oficial, https://juanfeliperico369-stack.github.io/Trivia-H/

## 3. Orden de trabajo

1. **Juega sin leer nada.** Mínimo los 12 primeros niveles, un duelo, un nivel de los tomos 5 y 10, y una partida de cada modo en grupo. Escribe tu primera impresión **antes** de abrir el código: qué entendiste, dónde te perdiste, cuándo te aburriste y si volverías mañana. No la corrijas después.
2. **Corre todas las pruebas** y anota qué comprueban y, sobre todo, **qué no comprueban**.
3. **Lee todo el código,** archivo por archivo.
4. **Mide.**
5. **Revisa los textos,** idioma por idioma.
6. **Juzga** el arte, la historia y el negocio.
7. **Reflexiona** y cierra.

Guarda y sube tu avance al terminar cada paso. Si no te alcanza el espacio, para en un punto completo y deja escrito qué falta y por dónde sigue otra IA.

## 4. Qué revisar

### A. Código y archivos
- Errores, casos límite, estados imposibles, condiciones de carrera, fugas de memoria, código muerto o repetido.
- **Sintaxis, nombres y legibilidad.** Hay líneas muy largas y nombres de una letra: ¿puede mantenerlo otra persona? ¿Qué costaría arreglarlo?
- **Guardado:** partidas de versiones 1.x, datos dañados, almacenamiento lleno, modo incógnito, dos pestañas a la vez, cambio de hora o de fecha en el Hilo del día.
- **Seguridad:** la CSP, los textos que escriben los jugadores, la WebView de Android, el programa de computador, los flujos de GitHub y sus permisos.
- Archivos que sobran, documentos que se contradicen, enlaces rotos, licencias de las tipografías y coherencia de `LICENSE`.

### B. Funcionamiento
- **Cada botón de cada pantalla,** en los cuatro canales (`web`, `play`, `ios`, `pago`).
- Girar el celular, minimizar a mitad de un duelo, el botón atrás, una llamada entrante, sin sonido, texto grande, teclado y lector de pantalla.
- La página instalada y sin internet, y la actualización desde una versión vieja.

### C. Rendimiento y optimización
Mide en Chromium con el procesador normal, 4× y 6× más lento, y con pantalla de 360 × 740:

| Medida | Umbral que propongo |
|---|---|
| Abre y se puede tocar | menos de 1 s a 6× |
| Cuadros por segundo en mapa, nivel y colección | 55 o más |
| Peor cuadro | menos de 100 ms |
| Memoria tras 30 minutos de juego | sin crecer sin parar |
| Peso del HTML y de la APK | que cada parte se justifique |

Repite cada medida al menos 5 veces y da la mediana y el peor caso. Di qué optimizarías primero y cuánto se ganaría. Un navegador frenado **no** es un celular barato: dilo.

### D. Jugabilidad, funciones, mecánicas y lógica
- **La regla central:** ¿coser cartas es una decisión interesante o un trámite? ¿Hay una jugada siempre mejor? Hazle un bot que juegue al azar y otro codicioso, y compara cuántos niveles y estrellas logran contra el que juega perfecto. Si el azar gana, el juego no tiene juego.
- **La curva:** dónde sube, dónde se estanca, qué niveles se parecen demasiado, si los 10 tomos cambian algo de verdad o solo el color.
- **Los duelos:** si el rival juega limpio y si se pueden perder.
- **La pista:** si regala el nivel.
- **Los modos en grupo:** ¿funcionan con 2 personas, con 10, con niños, con gente tímida? ¿El voto castiga al menos popular? ¿El reloj ayuda o estorba?
- **¿Los dos juegos se ayudan o se estorban?** Di si uno de los dos sobra.
- **La economía:** carretes, objetos, estrellas y anuncios. Cuánto tarda alguien en ver un anuncio, en aburrirse y en no tener nada más que ganar.
- **Las ganas de volver:** qué trae a alguien al día 2, al 7 y al 30.

### E. Historia, verosimilitud y coherencia
- Lee la campaña completa con las 3 decisiones y los 3 finales. Busca contradicciones, cabos sueltos, personajes que cambian sin razón y decisiones que no pesan.
- ¿Se sostiene Retazo dentro de sus propias reglas? ¿La historia y la mecánica dicen lo mismo?
- ¿Emociona, da risa, sorprende? Cita la mejor y la peor línea.
- Las 62 cartas y los 112 propósitos: cuáles brillan, cuáles sobran, cuáles se repiten, cuáles no se entienden fuera de Colombia y cuáles no son para todo público.

### F. Idiomas
Revisa los 10 en `juego/textos/`, uno por uno, y también `docs/FICHA-TIENDAS.md`:
- ortografía, gramática, signos y tildes;
- naturalidad: ¿lo diría alguien nativo o se nota la traducción?;
- los juegos de palabras de coser e hilvanar: ¿sobreviven en cada idioma?;
- coherencia: la misma cosa con el mismo nombre en todo el juego;
- tono, tuteo o cortesía (sobre todo en alemán, francés, japonés e hindi), género y plurales (sobre todo en ruso);
- textos cortados, letras que no se ven y nombres que significan algo malo;
- si **HILVANA** se pronuncia bien o suena raro en cada idioma.

Entrega una tabla por idioma con: clave, texto actual, problema, propuesta y gravedad. Ponle a cada idioma una nota de 0 a 10 y **di qué tanto dominas ese idioma.** No des por nativo lo que no puedes juzgar.

### G. Arte, técnica e interfaz
- ¿Tiene identidad propia o **todavía parece hecho por una IA**? Señala qué lo delata, pantalla por pantalla. El autor pidió expresamente que no lo parezca.
- Dibujo, anatomía, composición, color, contraste, tipografías, jerarquía, animación, música y sonido.
- Consistencia entre personajes, escenarios, objetos, ícono y portada.
- Mérito técnico: qué está bien resuelto con tan pocos medios y qué es alarde.
- Compáralo con 5 juegos reales de su tipo y precio. Di en qué pierde y en qué gana.

### H. Tiendas, leyes y negocio
- **Nombre:** busca si «Hilvana» ya existe como marca, app, empresa o dominio. Esto no reemplaza a un abogado.
- **Políticas de hoy** de Google Play, App Store y Steam: anuncios, menores, datos, y si hay que declarar contenido hecho con IA. Cita la fuente y la fecha.
- **La propuesta en una frase:** ¿un desconocido la entiende en 5 segundos?
- **`docs/NEGOCIO.md`:** ¿los supuestos son sanos o optimistas? Revisa la fórmula de `tools/simular-lanzamiento.js` línea por línea.

## 5. El negocio: plan y simulación definitiva

Haz **tu propia simulación,** en `docs/auditoria/simulacion.js` (Node, sin librerías, con semilla fija para que se pueda repetir):
- 4 escenarios: **nadie lo promueve, realista, bueno y excepcional.** Di qué tan probable ves cada uno y por qué.
- Horizonte de 36 meses, mes a mes, con 5.000 corridas o más. Da P10, P50 y P90 en USD y en COP, y la tasa de cambio que usaste.
- Por separado: anuncios, «todo abierto», objetos sueltos, computador, donaciones, **caja física**, **licencia a colegios** y **mazos nuevos.**
- **Todos los costos:** cuentas, marca, comisiones, impuestos en Colombia, publicidad, y **las horas del autor,** con un valor por hora explícito.
- **Cada supuesto con su fuente** y fecha. Si no hay fuente, márcalo como supuesto tuyo y da un rango amplio.
- Di qué 3 supuestos mueven más el resultado y **cuántos jugadores hacen falta para no perder.**
- Compara tu resultado con `docs/NEGOCIO.md` y explica la diferencia.

Con eso, un **plan de negocios** de máximo 3 páginas: para quién es, qué se vende, por dónde empezar, cuánto cuesta, metas de los días 30, 90, 180 y 365, y **en qué momento parar o cambiar de rumbo.** Nada de ganancias prometidas.

## 6. La reflexión final

Después de todo lo anterior, y sin quedar bien con nadie, responde:
1. **¿Qué es esto de verdad?** ¿Un producto, un prototipo muy pulido, una pieza de portafolio, una herramienta para el salón, un regalo?
2. **¿Qué le espera** si se lanza tal como está? ¿Y si se corrige lo principal?
3. **¿Para qué parece destinado?** Di la mejor versión de este proyecto, aunque no sea la que imaginó el autor.
4. **¿Qué tiene que nadie más tiene?** Si no hallas nada, dilo.
5. **¿Qué quitarías** sin dudar?
6. **¿Qué puede hacer el autor con él?** Al menos 5 caminos (venderlo, colegios, caja física, portafolio, comunidad, licencia, guardarlo, otro) con costo, tiempo, riesgo y lo que ganaría, también si no es dinero.
7. **Misión, visión y propósito,** en una frase cada uno, sacados de lo que el juego es y no de lo que promete.
8. **Si fuera tuyo y tuvieras 3 meses y 300 USD, ¿qué harías semana por semana?**
9. **El veredicto:** seguir, cambiar de rumbo o parar. Con una sola razón principal y **qué te haría cambiar de opinión.**

## 7. Qué entregas, en `docs/auditoria/`

| Archivo | Qué trae |
|---|---|
| `00-RESUMEN.md` | Una página: veredicto, notas, los 5 problemas más graves, los 5 aciertos reales y lo primero que hay que hacer |
| `01-PRIMERA-IMPRESION.md` | Lo del paso 1, sin retocar |
| `02-HALLAZGOS.md` | La lista completa de errores, fallas y riesgos |
| `03-RENDIMIENTO.md` | Medidas, cómo se hicieron y qué optimizar |
| `04-JUGABILIDAD.md` | Mecánicas, dificultad, economía y los bots de comparación |
| `05-HISTORIA-Y-ARTE.md` | Historia, verosimilitud, arte, sonido e interfaz |
| `06-IDIOMAS.md` | Las tablas de los 10 idiomas |
| `07-NEGOCIO.md` y `simulacion.js` | Plan de negocios y simulación |
| `08-REFLEXION.md` | El § 6 |
| `09-PLAN-DE-ARREGLOS.md` | Qué corregir, en orden, con esfuerzo estimado, y el prompt listo para la IA que lo haga |

**Cada hallazgo, así:**

```
### H-001 · Título corto
Gravedad: Crítica | Alta | Media | Baja     Tipo: error | diseño | texto | rendimiento | seguridad | documento
Dónde: archivo:línea o pantalla              Marca: Medido | Visto | Opinión | Sin comprobar
Qué pasa y a quién afecta:
Cómo repetirlo:
Qué haría yo:                                Esfuerzo: horas aproximadas
```

- **Crítica:** no deja jugar, pierde la partida, engaña o rompe una ley o una política.
- **Alta:** la mayoría lo nota y muchos se van.
- **Media:** molesta, pero se sigue jugando.
- **Baja:** detalle.

**Notas de 0 a 10,** cada una con su razón en una línea: código, funcionamiento, rendimiento, jugabilidad, historia, verosimilitud y coherencia, arte, sonido, interfaz, cada idioma, accesibilidad, seguridad, documentos, potencial comercial y originalidad. Usa la escala completa: 5 es corriente, 7 es bueno, 9 compite con los mejores. **No des un promedio** que esconda lo malo.

## 8. Antes de cerrar

- ¿Evaluaste **todo** lo de la tabla de alcance? Pon en `00-RESUMEN.md` esa misma tabla con una columna: completo, en parte (qué faltó) o sin revisar (por qué).
- ¿Repetiste cada hallazgo crítico o alto dos veces?
- ¿Hay algo que suavizaste para no incomodar? Vuelve a escribirlo.
- ¿Hay algo que exageraste para parecer duro? Corrígelo.
- ¿`00-RESUMEN.md` lo entiende alguien que no programa, en 2 minutos?

Al terminar, abre el PR «Auditoría externa de HILVANA 2.2.2» y dile al autor, en 10 líneas o menos: el veredicto, lo más grave, lo mejor y lo primero que debe hacer.
