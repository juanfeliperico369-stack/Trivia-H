# Seguridad · HILVANA
- **Cómo reportar una vulnerabilidad:** GitHub → Security → *Report a vulnerability*, como aviso privado.
- **Diseño:**
  - sin servidores, cuentas, rastreadores ni librerías externas;
  - los textos de los jugadores se escapan y se limitan;
  - CSP en el HTML final.
- **Llaves de firma:** nunca en el repositorio. Se firma en la CI con secretos, como en Nexus Caos.
- **APK auténtica:** la huella SHA‑256 del certificado es `6ad3a4482a3f02cd1751ae302f00c2856b16db9e86679c037079f6bcac6f755f` desde la 2.2.0. La 1.0.0 se firmó con otra llave (`3fe1e023d5d73e2d29383053eee41044567ee2079971c494b137298e4641d213`), que ya no se usa.
- **Permisos de Android:** solo vibrar. Sin internet ni almacenamiento; la WebView solo abre el juego.
