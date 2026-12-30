# Entrega y cierre · Claude de apoyo (sesión `…mUjK2`, rama `claude/clever-archimedes-xiijb3`)
> 30‑dic‑2026. El autor pidió **estabilizar y cerrar las IA de apoyo**: esta sesión **para aquí** y entrega lo hecho
> para que **la IA central lo verifique y añada lo que falte**. No quedan trabajos a medias de esta sesión.
> Ojo: `main` cambió mucho después (PR #11, ya no tiene `juego/app.js` en la raíz). Esta rama **no** se une sola:
> la IA central decide qué tomar.

## 1. Lo que hizo esta sesión
| Qué | Dónde | Estado |
|---|---|---|
| F2 propia (cartas especiales, retos) y partida guiada propia, 1.1.0 y 1.2.0 | commits `e7e3a5e`, `ad4c88b` | ❌ **Descartada**: otra sesión (`optimistic-thompson`) hizo lo mismo en paralelo y la publicó primero. Se unió la suya (commit `797dbd0`) |
| **Bot de partidas** `tools/bot.js` (Playwright): cada modo con y sin especiales y retos, deshacer, comodín, desborde a 360 y 412 px, errores de consola | `tools/bot.js` (ya está en `main`) | ✅ Sobre la 1.2.0: 0 errores, sin desborde; especiales de −26 % a +5 % de turnos (meta ≤ 20 % más). Correr: `NODE_PATH=$(npm root -g) node tools/bot.js 100`. **Verificar** que siga andando con la estructura nueva de `main` (rutas y `window.Historias`) |
| Línea en `docs/COORDINACION.md`, bitácora y plan | esta rama | ✅ |
| Reporte de estado, valoración y plan de lanzamiento (abajo, § 3 a § 5) | este archivo | ✅ Para que la IA central lo revise y lo pase a sus documentos |
| APK 1.2.0 | — | ⏳ **No se pudo**: el entorno rechaza subir etiquetas (403) y la llave solo la tiene el titular. Va por la CI con la etiqueta `vX.Y.Z` y los secretos `HILVANA_KS_B64` y `HILVANA_KS_PASS` |

## 2. Para que la IA central verifique
1. Que `tools/bot.js` corra sobre el `main` actual; si cambió la estructura, adaptarlo (usa `window.Historias.ACC`, `window.HILVANA_ESP.OPCIONES` y `S.esp` / `S.reto`).
2. **Bono en la Cadena:** con las especiales la partida se acorta un 26 % (el +1 extra casi duplica los puntos). Propuesta: bajar el extra en la Cadena.
3. Que la web y la APK publicadas sean la misma versión que `main`.
4. Que `docs/COORDINACION.md` marque esta sesión como **cerrada**.

## 3. Reporte de estado (22‑dic, revisar contra lo nuevo)
- **Fase:** mitad de la F2 (especiales ✅, retos ✅, guía ✅, mazos temáticos ⏳). Para un producto listo para tienda faltaba ~30–35 %.
- **Faltaba, en orden:** unir a `main` · APK firmada de la versión vigente · 5 respuestas del autor (nombre final, edad, contexto, Rápido, caja o app) · prueba con 3 grupos reales (requisito de la F1 nunca hecho) · mazos temáticos · Google Play (AAB, privacidad, ficha) · DNDA y marca SIC · auditoría y prueba completa.
- **Mejoras propuestas:** una forma de cobrar sin librerías (app de pago único o edición «Completa»); más contenido (50 cartas se repiten en 2–3 partidas); inglés y portugués; kit docente en PDF; **una sola IA a cargo** para no duplicar trabajo.

## 4. Valoración económica (estimación, no tasación)
| Enfoque | Valor |
|---|---|
| Costo de rehacerlo (100–150 h de programación, 50 dibujos, diseño y documentos, tarifas de Latinoamérica) | 4.000–10.000 USD |
| Lo que se pagaría hoy (sin jugadores, ventas ni marca) | 500–3.000 USD |
| Tras un año (2–3 veces la ganancia anual) | base 10.000–18.000 USD · optimista 100.000–150.000 USD |

## 5. Simulación de 12 meses (Monte Carlo, 3.000 corridas por escenario)
Supuestos: web gratis; edición completa 2,99 USD; mazos de 1,99 USD (se compran 1,5–2,5; tienda 15 %); kit docente 4,99 USD; caja física ~15 USD con 5–8 USD de margen; **sin anuncios**.

| Escenario | Jugadores en el año (P50) | Ingresos USD (P10 / P50 / P90) | P50: app · docentes · cajas |
|---|---|---|---|
| Pesimista (sin promoción) | ~7.000 | 350 / 560 / 770 | 285 · 70 · 190 |
| Base (lanzamiento ordenado) | ~42.000 | 4.400 / 6.100 / 8.100 | 3.500 · 430 · 2.100 |
| Optimista (viral + creadores) | ~270.000 | 34.000 / 49.000 / 69.000 | 36.000 · 1.800 · 10.500 |

Lo que más mueve el resultado es la difusión (videos del modo Rápido con el reloj de 5 s); la caja física deja el mayor margen por venta.

<details><summary>El script de la simulación (para rehacerla o guardarla en <code>tools/</code>)</summary>

```js
const U=(a,b)=>a+Math.random()*(b-a);
const ESC={
 pesimista:{nuevos:[300,800],viral:[1.0,1.15],pagaMazos:[0.005,0.012],pagaApk:[0.003,0.008],docentes:[5,25],cajas:[0,60]},
 base:     {nuevos:[1500,3500],viral:[1.1,1.35],pagaMazos:[0.01,0.025],pagaApk:[0.006,0.015],docentes:[40,150],cajas:[150,500]},
 optimista:{nuevos:[6000,15000],viral:[1.3,1.7],pagaMazos:[0.02,0.04],pagaApk:[0.01,0.02],docentes:[200,600],cajas:[800,2500]},
};
const pct=(a,p)=>a.slice().sort((x,y)=>x-y)[Math.floor(p*(a.length-1))];
for(const [n,e] of Object.entries(ESC)){
 const tot=[],usu=[];
 for(let r=0;r<3000;r++){
  const base=U(...e.nuevos),v=U(...e.viral); let u=0;
  for(let m=0;m<12;m++) u+=base*Math.min(v**(m/3),4)*(m<2?0.5:1);
  const dig=u*U(...e.pagaMazos)*U(1.5,2.5)*1.99*0.85+u*U(...e.pagaApk)*2.99*0.85;
  const doc=U(...e.docentes)*4.99*0.9, caja=U(...e.cajas)*U(5,8);
  usu.push(u);tot.push(dig+doc+caja);
 }
 console.log(n,Math.round(pct(usu,.5)),[.1,.5,.9].map(p=>Math.round(pct(tot,p))).join(' / '));
}
```
</details>

## 6. Plan de lanzamiento propuesto
| Paso | Cuándo | Qué |
|---|---|---|
| A · Cerrar la versión vigente | ya | Todo en `main`, etiqueta y APK firmada, respuestas del autor |
| B · Probar con gente | semanas 1–2 | 3 grupos (amigos, familia, un salón) |
| C · Contenido | semanas 2–6 | Mazo Colombia, luego Escuela; ajustar el bono de la Cadena; kit docente |
| D · Lista para tienda | semanas 6–8 | Nombre final, AAB, privacidad, ficha; auditoría y prueba completa |
| E · Lanzar | mes 2–3 | Web gratis, videos del modo Rápido, Google Play; DNDA y SIC |
| F · Crecer | meses 3–12 | Más mazos, idiomas, preventa de la caja, juego por wifi o Bluetooth (F3) |
