#!/usr/bin/env bash
# Construye la APK de HILVANA sin Gradle: aapt2 + javac + d8 + zipalign + apksigner.
# Variables: ANDROID_BT (build-tools 36), ANDROID_JAR (android.jar de la plataforma 36),
#            HILVANA_KS (llave .p12, NUNCA en el repositorio) y HILVANA_KS_PASS (su contraseña).
# bash tools/apk.sh --prueba   → APK de prueba: llave desechable (fuera del repositorio) y otro nombre de paquete, se instala al lado de la publicada.
# HILVANA_CANAL (web por defecto, la de la página): web = gratis y sin anuncios: se gana jugando o se abre todo con un botón · play = se gana jugando · pago = todo abierto.
set -euo pipefail
R=$(cd "$(dirname "$0")/.." && pwd)
BT=${ANDROID_BT:?Falta ANDROID_BT}; JAR=${ANDROID_JAR:?Falta ANDROID_JAR}; CANAL=${HILVANA_CANAL:-web}; PRUEBA=$([ "${1:-}" = --prueba ] && echo 1 || echo '')
VERSION=$(sed -n "s/.*VERSION = '\([0-9.]*\)'.*/\1/p" "$R/juego/nucleo.js" | head -1)
IFS=. read -r MA MI PA <<< "$VERSION"; CODE=$((MA * 10000 + MI * 100 + PA))
B=$R/dist/apk-build; rm -rf "$B"; mkdir -p "$B/classes" "$B/dex" "$B/assets" "$B/res"
SAL=$R/dist/HILVANA-$VERSION.apk; EXTRA=()
if [ -n "$PRUEBA" ]; then
  SAL=$R/dist/HILVANA-$VERSION-prueba.apk; EXTRA=(--rename-manifest-package com.infinitetree.hilvana.prueba)
  # La llave de prueba se reusa en el mismo equipo: así una APK de prueba nueva se instala encima de la anterior. No sirve para publicar.
  export HILVANA_KS_PASS=desechable; KS=${HILVANA_KS_PRUEBA:-$HOME/.hilvana-prueba.p12}
  [ -s "$KS" ] || keytool -genkeypair -keystore "$KS" -storetype PKCS12 -storepass desechable -alias hilvana -keyalg RSA -keysize 2048 -validity 3650 -dname "CN=HILVANA prueba" 2>/dev/null
else KS=${HILVANA_KS:?Falta HILVANA_KS}; fi
node "$R/tools/build.js" --canal="$CANAL" --salida="$B/assets/index.html" >/dev/null; node "$R/tools/build.js" >/dev/null
cp -r "$R/android/res/." "$B/res/"
[ -z "$PRUEBA" ] || sed -i "s/>HILVANA</>HILVANA prueba</" "$B/res/values/textos.xml"
for d in mdpi:48 hdpi:72 xhdpi:96 xxhdpi:144 xxxhdpi:192; do mkdir -p "$B/res/mipmap-${d%%:*}"; cp "$R/android/iconos/ic_launcher-${d##*:}.png" "$B/res/mipmap-${d%%:*}/ic_launcher.png"; done
"$BT/aapt2" compile --dir "$B/res" -o "$B/res.zip"
"$BT/aapt2" link -o "$B/base.apk" -I "$JAR" --manifest "$R/android/AndroidManifest.xml" \
  --min-sdk-version 24 --target-sdk-version 36 --version-code $CODE --version-name "$VERSION" ${EXTRA[@]+"${EXTRA[@]}"} -A "$B/assets" "$B/res.zip" --auto-add-overlay
javac --release 11 -encoding UTF-8 -nowarn -cp "$JAR" -d "$B/classes" $(find "$R/android/java" -name '*.java')
"$BT/d8" --release --min-api 24 --lib "$JAR" --output "$B/dex" $(find "$B/classes" -name '*.class')
cp "$B/base.apk" "$B/sin-alinear.apk"; (cd "$B/dex" && zip -q -j "$B/sin-alinear.apk" classes.dex)
"$BT/zipalign" -f 4 "$B/sin-alinear.apk" "$B/alineada.apk"
"$BT/apksigner" sign --ks "$KS" --ks-pass env:HILVANA_KS_PASS --ks-key-alias "${HILVANA_KS_ALIAS:-hilvana}" --out "$SAL" "$B/alineada.apk"
"$BT/apksigner" verify --print-certs "$SAL" | grep -E "SHA-256"
[ -n "$PRUEBA" ] || (cd "$R/dist" && sha256sum "HILVANA-$VERSION.apk" "HILVANA-$VERSION.html" > SHA256SUMS.txt)
ls -la "$SAL"
