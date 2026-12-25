/* HILVANA · Datos que pone el titular (2.0). Lo que está vacío no se muestra.
 * canal: 'web' (página oficial y descargas gratis) · 'play' · 'ios' · 'pago' (Steam, Epic, Microsoft). Lo fija tools/build.js --canal=
 * Nunca poner aquí llaves ni datos personales. */
window.HilvanaConfig = {
  canal: window.HILVANA_CANAL || 'web',
  web: 'https://juanfeliperico369-stack.github.io/Trivia-H/',
  descargas: 'https://juanfeliperico369-stack.github.io/Trivia-H/descargas/',
  donar: '',       // enlace público de donaciones (Ko-fi, PayPal.me, Mercado Pago…)
  comunidad: '',   // invitación a la comunidad (WhatsApp, Discord…)
  tiendas: { 'Google Play': '', 'App Store': '', 'Steam': '', 'Epic Games': '', 'Microsoft Store': '' }, // enlace de cada ficha cuando exista
  precio: '3 USD'
};
