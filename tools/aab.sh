#!/usr/bin/env bash
# Arma el paquete que pide Google Play (.aab) sin Gradle: aapt2 en formato proto + javac + d8 + zip + jarsigner.
# Variables: las mismas de tools/apk.sh. HILVANA_KS y HILVANA_KS_PASS son la llave del titular, que NUNCA va en el repositorio.
# bash tools/aab.sh --prueba → sin firmar, para revisar que arma. El canal es siempre play (se gana jugando, con anuncios opcionales).
set -euo pipefail
R=$(cd "$(dirname "$0")/.." && pwd)
BT=${ANDROID_BT:?Falta ANDROID_BT}; JAR=${ANDROID_JAR:?Falta ANDROID_JAR}; PRUEBA=$([ "${1:-}" = --prueba ] && echo 1 || echo '')
[ -n "$PRUEBA" ] || : "${HILVANA_KS:?Falta HILVANA_KS}" "${HILVANA_KS_PASS:?Falta HILVANA_KS_PASS}"
VERSION=$(sed -n "s/.*VERSION = '\([0-9.]*\)'.*/\1/p" "$R/juego/nucleo.js" | head -1)
IFS=. read -r MA MI PA <<< "$VERSION"; CODE=$((MA * 10000 + MI * 100 + PA))
B=$R/dist/aab-build; rm -rf "$B"; mkdir -p "$B/classes" "$B/dex" "$B/assets" "$B/res" "$B/base"
SAL=$R/dist/HILVANA-$VERSION$([ -n "$PRUEBA" ] && echo -sin-firmar).aab; rm -f "$SAL"
node "$R/tools/build.js" --canal=play --salida="$B/assets/index.html" >/dev/null; node "$R/tools/build.js" >/dev/null
cp -r "$R/android/res/." "$B/res/"
for d in mdpi:48 hdpi:72 xhdpi:96 xxhdpi:144 xxxhdpi:192; do mkdir -p "$B/res/mipmap-${d%%:*}"; cp "$R/android/iconos/ic_launcher-${d##*:}.png" "$B/res/mipmap-${d%%:*}/ic_launcher.png"; done
"$BT/aapt2" compile --dir "$B/res" -o "$B/res.zip"
"$BT/aapt2" link --proto-format -o "$B/base.zip" -I "$JAR" --manifest "$R/android/AndroidManifest.xml" \
  --min-sdk-version 24 --target-sdk-version 35 --version-code $CODE --version-name "$VERSION" -A "$B/assets" "$B/res.zip" --auto-add-overlay
javac --release 11 -encoding UTF-8 -nowarn -cp "$JAR" -d "$B/classes" $(find "$R/android/java" -name '*.java')
"$BT/d8" --release --min-api 24 --lib "$JAR" --output "$B/dex" $(find "$B/classes" -name '*.class')
# Un .aab es esto: el módulo «base» con sus carpetas y un BundleConfig.pb que dice con qué versión de bundletool es compatible (1.17.2)
(cd "$B/base" && unzip -q ../base.zip && mkdir -p manifest dex && mv AndroidManifest.xml manifest/ && cp ../dex/classes.dex dex/)
printf '\n\x08\x12\x061.17.2' > "$B/BundleConfig.pb"
(cd "$B" && zip -q -r -X -D "$SAL" BundleConfig.pb base)
[ -n "$PRUEBA" ] || jarsigner -keystore "$HILVANA_KS" -storetype PKCS12 -storepass:env HILVANA_KS_PASS -sigalg SHA256withRSA -digestalg SHA-256 "$SAL" "${HILVANA_KS_ALIAS:-hilvana}" >/dev/null
ls -la "$SAL"
