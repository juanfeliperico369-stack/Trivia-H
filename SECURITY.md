# Seguridad · HILVANA
- **Cómo reportar una vulnerabilidad:** GitHub → Security → *Report a vulnerability*, como aviso privado.
- **Diseño:**
  - sin servidores, cuentas, rastreadores ni librerías externas;
  - los textos de los jugadores se escapan y se limitan;
  - CSP en el HTML final.
- **Llaves de firma:** nunca en el repositorio. Se firma en la CI con secretos, como en Nexus Caos.
