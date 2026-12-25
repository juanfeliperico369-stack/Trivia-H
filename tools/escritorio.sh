#!/usr/bin/env bash
# Arma HILVANA para Windows, Mac (Intel y Apple) y Linux con Go, sin otras dependencias.
#   bash tools/escritorio.sh          → edición normal (descargas gratis de la página)
#   bash tools/escritorio.sh pago     → edición de pago (Steam, Epic, Microsoft, Amazon): todo abierto y sin anuncios
# RSRC (opcional): programa github.com/akavel/rsrc, para ponerle el ícono al .exe.
set -euo pipefail
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R"
ED=${1:-normal}; V=$(sed -n "s/.*VERSION = '\([0-9.]*\)'.*/\1/p" juego/nucleo.js | head -1); S=$([ "$ED" = pago ] && echo "-Completo" || echo "")
D=dist/escritorio$S; rm -rf "$D"; mkdir -p "$D/obra"; cp escritorio/go.mod escritorio/main.go "$D/obra/"
node tools/build.js --canal="$([ "$ED" = pago ] && echo pago || echo web)" --salida="$D/obra/index.html"
python3 tools/iconos_escritorio.py juego "$D/obra"
export CGO_ENABLED=0; G="go build -trimpath -buildvcs=false"
cd "$D/obra"
if [ -n "${RSRC:-}" ]; then "$RSRC" -ico hilvana.ico -o hilvana_windows_amd64.syso; fi
GOOS=windows GOARCH=amd64 $G -ldflags "-s -w -H windowsgui" -o w/Hilvana.exe .
GOOS=darwin GOARCH=amd64 $G -ldflags "-s -w" -o m-amd64 . ; GOOS=darwin GOARCH=arm64 $G -ldflags "-s -w" -o m-arm64 .
GOOS=linux GOARCH=amd64 $G -ldflags "-s -w" -o Hilvana-l .
# Windows: un solo programa
(cd w && zip -q9 "../../HILVANA-$V$S-Windows.zip" Hilvana.exe)
# Mac: aplicación universal
A="HILVANA.app/Contents"; mkdir -p "$A/MacOS" "$A/Resources"
python3 "$R/tools/iconos_escritorio.py" --universal m-amd64 m-arm64 "$A/MacOS/Hilvana"; chmod +x "$A/MacOS/Hilvana"; cp hilvana.icns "$A/Resources/"
cat > "$A/Info.plist" <<P
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>CFBundleName</key><string>HILVANA</string><key>CFBundleDisplayName</key><string>HILVANA</string>
<key>CFBundleIdentifier</key><string>com.infinitetree.hilvana</string><key>CFBundleExecutable</key><string>Hilvana</string>
<key>CFBundleIconFile</key><string>hilvana</string><key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleShortVersionString</key><string>$V</string><key>CFBundleVersion</key><string>$V</string>
<key>LSMinimumSystemVersion</key><string>11.0</string><key>LSApplicationCategoryType</key><string>public.app-category.card-games</string>
<key>NSHumanReadableCopyright</key><string>© 2026 OneZero · Infinite Tree</string>
</dict></plist>
P
zip -qry9 "../HILVANA-$V$S-Mac.zip" "HILVANA.app"
# Linux: programa, ícono e instalador del acceso directo
mkdir -p Hilvana; cp Hilvana-l Hilvana/Hilvana; cp "$R/juego/icono-512.png" Hilvana/hilvana.png
cat > Hilvana/instalar.sh <<'P'
#!/bin/sh
# Pone HILVANA en el menú de aplicaciones (solo para tu usuario). No necesita permisos de administrador.
set -e
A=$(cd "$(dirname "$0")" && pwd); D="${XDG_DATA_HOME:-$HOME/.local/share}"
mkdir -p "$D/hilvana" "$D/applications"
cp "$A/Hilvana" "$A/hilvana.png" "$D/hilvana/"; chmod +x "$D/hilvana/Hilvana"
printf '[Desktop Entry]\nType=Application\nName=HILVANA\nExec="%s"\nIcon=%s\nCategories=Game;CardGame;\nStartupWMClass=Hilvana\n' "$D/hilvana/Hilvana" "$D/hilvana/hilvana.png" > "$D/applications/hilvana.desktop"
echo "Listo: busca HILVANA en tu menú."
P
chmod +x Hilvana/Hilvana Hilvana/instalar.sh
tar -czf "../HILVANA-$V$S-Linux.tar.gz" Hilvana
cd "$R"; rm -rf "$D/obra"; ls -la "$D"
