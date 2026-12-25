# Instrucciones para agentes (Claude, Codex, Gemini, Antigravity, Cursor…) · HILVANA

**HILVANA** (nombre provisional) es «Cartas para Historias», de OneZero (Infinite Tree). Es el juego hermano de
Nexus Caos (`unonexus`). Lee en este orden:
1. `docs/REGLAS-DE-TRABAJO.md`, las reglas del autor (mandan sobre todo);
2. `docs/RELEVO.md`, el estado y el prompt;
3. `docs/PLAN-FASES.md`, qué sigue, con sus estados;
4. `docs/DISENO.md`, el juego.

- **Skills:**
  - la propia es `hilvana-desarrollo`;
  - las compartidas del ecosistema (diseño de interfaz, web moderna, QA con Playwright, revisión de IA y skills
    externas) están en `.claude/skills/` y su copia en `.agents/skills/`.
  - Cómo instalarlas en cada IA: `docs/SKILLS.md`.
- **Jugar:** abre `juego/index.html`, o la web cuando Pages esté activo.
- **Comprobar rápido:** `node tools/textos.js && node tools/semillas.js && node tools/build.js`.
- **Ramas:** nadie sube directo a `main`. Rama y PR. **Varias IA a la vez:** `docs/COORDINACION.md`.
- **Al terminar:** marca los estados en el plan, deja una línea en la bitácora y actualiza el relevo.
