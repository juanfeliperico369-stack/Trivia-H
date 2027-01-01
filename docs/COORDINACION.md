# Coordinación entre las IA · HILVANA (Trivia-H)
**Antes de empezar:** `git fetch --all`, une a tu rama la rama más nueva y mira esta tabla. **Al empezar:** pon tu línea y súbela. **Al cerrar:** cámbiale el estado.
Lo común (`juego/nucleo.js`, `juego/estilo.css`, `juego/index.html`) se toca con cambios pequeños; lo nuevo va en un archivo propio. Desde la 2.0 ya no existe `juego/app.js`: se partió en módulos (mapa en la skill `hilvana-desarrollo`). Nadie sube directo a `main`: rama y PR.

| Quién (sesión) | Rama | Qué hace | Archivos | Estado |
|---|---|---|---|---|
| Claude «Trivia-H» (`…qf1`) | `claude/optimistic-thompson-9y85hh` | Lleva HILVANA: F2 (cartas especiales, retos de propósito), relevo y plan | `juego/especiales.js`, `juego/app.js`, `docs/` | ✅ 1.2.0 subida (22‑dic): especiales, retos y partida guiada. Sigue: mazos temáticos |
| Claude «Like Music» (`…JBH`) | `claude/epic-darwin-sdneeh` | Mantiene solo la copia de su skill `like-music-desarrollo` (1.4.0 integrada); no toca HILVANA y avisa antes si necesita algo más aquí. Like-Music lo lleva con la IA de `claude/trusting-cray-6gpc9w` | `.claude/skills/like-music-desarrollo`, `.agents/skills/like-music-desarrollo` | ✅ Acordado (21‑dic) |
| Claude «Trivia-H» (`…mUjK2`) | `claude/clever-archimedes-xiijb3` | Hizo en paralelo una F2 y una guía que quedan descartadas: se unió la 1.2.0 de `optimistic-thompson` tal cual. Aporta solo `tools/bot.js` | `tools/bot.js` | ✅ (22‑dic). Para no repetir trabajo: el siguiente que empiece pone su línea aquí primero |
| Claude «confident-turing» | `claude/confident-turing-nh28px` | Une las ramas de HILVANA y arregla `/descargas/` (404) | `tools/descargas.js`, `tools/build.js`, `docs/` | ✅ 22‑dic. En línea |
| Claude «confident-turing» | `claude/confident-turing-nh28px` | **La 2.0.0, la 2.1.0, la 2.2.0, la 2.2.1, la 2.2.2 y la 3.0.0** (25 a 29‑dic): campaña, arte, idiomas, tienda, escritorio y documentos | todo `juego/`, `tools/`, `docs/` | ✅ Todo en `main` (PR #5 a #8 y #10 a #12) |
| Claude «confident-turing» | `claude/confident-turing-nh28px` | **La 4.0.0:** controles, «El telar», «Polilla infiltrada» y reporte completo | todo `juego/`, `tools/`, `docs/` | ✅ Cerrada el 1‑ene‑2027, en la rama y sin unir. Entrega: `docs/ENTREGA-4.0.0.md` |
