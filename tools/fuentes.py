#!/usr/bin/env python3
"""HILVANA · Recorta las dos letras a los caracteres que usa el juego y escribe juego/fuente.css.
Uso: python3 tools/fuentes.py <carpeta>   (necesita fonttools y brotli)
La carpeta trae los paquetes de npm @fontsource/londrina-solid y @fontsource/shantell-sans ya abiertos, así:
  <carpeta>/londrina-solid/package/files/*.woff2   <carpeta>/shantell-sans/package/files/*.woff2
Solo hace falta correrlo si se agregan caracteres nuevos (otro idioma, por ejemplo)."""
import base64, glob, io, os, sys
from fontTools import subset
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.ttLib import TTFont
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S = sys.argv[1]
usa = set(map(chr, range(32, 127))) | set('¡¿áéíóúüñÁÉÍÓÚÜÑ«»“”‘’…—–·×÷')
for a in glob.glob(R + '/juego/**/*.js', recursive=True) + [R + '/juego/index.html']: usa |= set(open(a, encoding='utf-8').read())

def tiene(p):  # lo que la letra de verdad dibuja: Londrina trae casillas vacías, como la de ×
    f = TTFont(p); g = f.getGlyphSet()
    def d(n): r = DecomposingRecordingPen(g); g[n].draw(r); return str(r.value)
    nada = d('.notdef'); return {chr(c) for c, n in f.getBestCmap().items() if d(n) != nada}

def recorta(p, cs):
    o = subset.Options(); o.flavor = 'woff2'; o.hinting = False; o.layout_features = ['kern']; o.name_IDs = [0, 13, 14]
    f = subset.load_font(p, o); s = subset.Subsetter(o); s.populate(text=''.join(sorted(cs))); s.subset(f); b = io.BytesIO(); f.flavor = 'woff2'; f.save(b); return b.getvalue()

def tramos(cs):
    c = sorted(map(ord, cs)); t = []; i = 0
    while i < len(c):
        j = i
        while j + 1 < len(c) and c[j + 1] == c[j] + 1: j += 1
        t.append('U+%X' % c[i] + ('' if i == j else '-%X' % c[j])); i = j + 1
    return ','.join(t)

L, H = S + '/londrina-solid/package/files/londrina-solid-%s-900-normal.woff2', S + '/shantell-sans/package/files/shantell-sans-%s-normal.woff2'
css = '/* Las dos letras del juego, recortadas a lo que usa (tools/fuentes.py). SIL Open Font License 1.1: docs/LICENCIAS-TERCEROS.md\n * «Titulos» = Londrina Solid Black, de Marcelo Magalhães. «Letra» = Shantell Sans, de Shantell Martin y Arrow Type. */\n'
for fam, peso, rutas in [('Titulos', '500 900', [L % 'latin', L % 'extra', H % 'latin-800', H % 'cyrillic-800', H % 'extra-800']),
                         ('Letra', '400 600', [H % (x + '-500') for x in ('latin', 'latin-ext', 'cyrillic', 'extra')]), ('Letra', '700 900', [H % (x + '-700') for x in ('latin', 'latin-ext', 'cyrillic', 'extra')])]:
    hecho = set()
    for r in rutas:
        cs = (tiene(r) & usa) - hecho - (set('×§¦') if 'londrina' in r else set())  # Londrina dibuja una casilla en ×
        if not cs: continue
        hecho |= cs; d = recorta(r, cs); print(fam, peso, os.path.basename(r), len(cs), 'caracteres,', len(d), 'bytes')
        css += '@font-face{font-family:"%s";font-weight:%s;src:url(data:font/woff2;base64,%s) format("woff2");unicode-range:%s}\n' % (fam, peso, base64.b64encode(d).decode(), tramos(cs))
open(R + '/juego/fuente.css', 'w').write(css)
