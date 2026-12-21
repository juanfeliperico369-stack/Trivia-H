#!/usr/bin/env bash
# Construye la APK de HILVANA sin Gradle: aapt2 + javac + d8 + zipalign + apksigner.
# Variables: ANDROID_BT (build-tools 35), ANDROID_JAR (android.jar de la plataforma 35),
#            HILVANA_KS (llave .p12, NUNCA en el repositorio) y HILVANA_KS_PASS (su contraseña).
set -euo pipefail
R=$(cd "$(dirname "$0")/.." && pwd)
BT=${ANDROID_BT:?Falta ANDROID_BT}; JAR=${ANDROID_JAR:?Falta ANDROID_JAR}; KS=${HILVANA_KS:?Falta HILVANA_KS}
VERSION=$(sed -n "s/.*VERSION = '\([0-9.]*\)'.*/\1/p" "$R/juego/app.js" | head -1)
IFS=. read -r MA MI PA <<< "$VERSION"; CODE=$((MA * 10000 + MI * 100 + PA))
B=$R/dist/apk-build; rm -rf "$B"; mkdir -p "$B/classes" "$B/dex" "$B/assets" "$B/res"
node "$R/tools/build.js" >/dev/null
cp "$R/dist/HILVANA-$VERSION.html" "$B/assets/index.html"
cp -r "$R/android/res/." "$B/res/"
for d in mdpi:48 hdpi:72 xhdpi:96 xxhdpi:144 xxxhdpi:192; do mkdir -p "$B/res/mipmap-${d%%:*}"; cp "$R/android/iconos/ic_launcher-${d##*:}.png" "$B/res/mipmap-${d%%:*}/ic_launcher.png"; done
"$BT/aapt2" compile --dir "$B/res" -o "$B/res.zip"
"$BT/aapt2" link -o "$B/base.apk" -I "$JAR" --manifest "$R/android/AndroidManifest.xml" \
  --min-sdk-version 24 --target-sdk-version 35 --version-code $CODE --version-name "$VERSION" -A "$B/assets" "$B/res.zip" --auto-add-overlay
javac --release 11 -encoding UTF-8 -nowarn -cp "$JAR" -d "$B/classes" $(find "$R/android/java" -name '*.java')
"$BT/d8" --release --min-api 24 --lib "$JAR" --output "$B/dex" $(find "$B/classes" -name '*.class')
cp "$B/base.apk" "$B/sin-alinear.apk"; (cd "$B/dex" && zip -q -j "$B/sin-alinear.apk" classes.dex)
"$BT/zipalign" -f 4 "$B/sin-alinear.apk" "$B/alineada.apk"
"$BT/apksigner" sign --ks "$KS" --ks-pass env:HILVANA_KS_PASS --ks-key-alias "${HILVANA_KS_ALIAS:-hilvana}" --out "$R/dist/HILVANA-$VERSION.apk" "$B/alineada.apk"
"$BT/apksigner" verify --print-certs "$R/dist/HILVANA-$VERSION.apk" | grep -E "SHA-256"
(cd "$R/dist" && sha256sum "HILVANA-$VERSION.apk" "HILVANA-$VERSION.html" > SHA256SUMS.txt)
ls -la "$R/dist/HILVANA-$VERSION.apk"
