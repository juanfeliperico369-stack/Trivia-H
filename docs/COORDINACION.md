# Coordinación entre las IA · HILVANA (Trivia-H)
**Antes de empezar:** `git fetch --all`, une a tu rama la rama más nueva y mira esta tabla. **Al empezar:** pon tu línea y súbela. **Al cerrar:** cámbiale el estado.
Lo común (`juego/app.js`, `juego/estilo.css`, `juego/index.html`) se toca con cambios pequeños; lo nuevo va en un archivo propio (`juego/especiales.js`, `juego/mazos/…`). Nadie sube directo a `main`: rama y PR.

| Quién (sesión) | Rama | Qué hace | Archivos | Estado |
|---|---|---|---|---|
| Claude «Trivia-H» (`…qf1`) | `claude/optimistic-thompson-9y85hh` | Lleva HILVANA: F2 (cartas especiales, retos de propósito), relevo y plan | `juego/especiales.js`, `juego/app.js`, `docs/` | ✅ 1.1.0 subida (21‑dic). Sigue: partida guiada y mazos temáticos |
| Claude «Like Music» (`…JBH`) | `claude/epic-darwin-sdneeh` | Compartió la skill `like-music-desarrollo` (integrada en la rama de arriba) | `.claude/skills/`, `.agents/skills/` | ✅ Completado (21‑dic) |
