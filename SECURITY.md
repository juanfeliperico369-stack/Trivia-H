# Seguridad · HILVANA
- **Cómo reportar una vulnerabilidad:** GitHub → Security → *Report a vulnerability*, como aviso privado.
- **Diseño:**
  - sin servidores, cuentas, rastreadores ni librerías externas;
  - los textos de los jugadores se escapan y se limitan;
  - CSP en el HTML final.
- **Llaves de firma:** nunca en el repositorio. Se firma en la CI con secretos, como en Nexus Caos.
- **APK auténtica:** la huella SHA‑256 del certificado es `3fe1e023d5d73e2d29383053eee41044567ee2079971c494b137298e4641d213`.
- **Permisos de Android:** solo vibrar. Sin internet ni almacenamiento; la WebView solo abre el juego.
