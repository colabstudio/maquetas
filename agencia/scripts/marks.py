"""Genera las marcas neutras de la maqueta (sin la marca original de la agencia).

- public/svg/logo-ring.svg: anillo "WE GROW TOGETHER ✱" x2, en Archivo ancho (wdth 125),
  convertido a trazados para que no dependa de fuentes.
- public/svg/logo-mark.svg: asterisco del centro del logo, también favicon.
- public/svg/mark-footer.svg: mismo asterisco para el pie.

Uso: python3 scripts/marks.py  (necesita fonttools y brotli)
"""
import math
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

PINK = '#F29EAC'
FONT = 'node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2'


def asterisk(cx, cy, r, w, rot=0.0):
    """Asterisco de 3 brazos (6 puntas) dibujado con líneas de punta redonda."""
    out = []
    for i in range(3):
        a = math.radians(rot + i * 60)
        dx, dy = math.sin(a) * r, -math.cos(a) * r
        out.append(f'M{cx - dx:.2f} {cy - dy:.2f}L{cx + dx:.2f} {cy + dy:.2f}')
    return f'<path d="{"".join(out)}" stroke="{PINK}" stroke-width="{w}" stroke-linecap="round"/>'


def ring():
    font = TTFont(FONT)
    font = instantiateVariableFont(font, {'wdth': 125, 'wght': 560})
    gs, cmap, hmtx = font.getGlyphSet(), font.getBestCmap(), font['hmtx']
    upm = font['head'].unitsPerEm
    cap = font['OS/2'].sCapHeight
    W, H = 302.062, 304.611
    cx, cy = W / 2, H / 2
    cap_px = 15.5
    s = cap_px / cap
    r = 133.5  # línea base; las mayúsculas llegan a ~149
    phrase = 'WE GROW TOGETHER'
    star_adv = 30  # unidades de pantalla que ocupa cada estrella con su aire
    word_px = sum(hmtx[cmap[ord(c)]][0] for c in phrase) * s
    gap_px = 8  # aire entre la estrella y las palabras
    reps = 2
    circ = 2 * math.pi * r
    natural = reps * (word_px + star_adv + 2 * gap_px)
    track = (circ - natural) / (reps * (len(phrase) - 1))  # tracking extra por letra
    print("tracking px", round(track, 2))
    paths, stars = [], []
    pos = 0.0  # avance a lo largo del arco, en px
    for _ in range(reps):
        # estrella
        pos += gap_px
        th = (pos + star_adv / 2) / r
        rr = r + cap_px / 2
        stars.append(asterisk(cx + rr * math.sin(th), cy - rr * math.cos(th), 6.2, 2.6, math.degrees(th)))
        pos += star_adv + gap_px
        for i, ch in enumerate(phrase):
            g = cmap[ord(ch)]
            adv = hmtx[g][0] * s
            if ch != ' ':
                th = (pos + adv / 2) / r
                c, si = math.cos(th), math.sin(th)
                px, py = cx + r * si, cy - r * c
                half = hmtx[g][0] / 2
                aff = (s * c, s * si, s * si, -s * c, px - half * s * c, py - half * s * si)
                pen = SVGPathPen(gs)
                gs[g].draw(TransformPen(pen, aff))
                paths.append(pen.getCommands())
            pos += adv + (track if i < len(phrase) - 1 else 0)
    d = ''.join(paths)
    svg = (
        f'<svg width="{W}" height="{H}" viewBox="0 0 {W} {H}" fill="none" xmlns="http://www.w3.org/2000/svg">'
        f'<path d="{d}" fill="{PINK}"/>{"".join(stars)}</svg>\n'
    )
    open('public/svg/logo-ring.svg', 'w').write(svg)


def mark(path, size):
    c = size / 2
    svg = (
        f'<svg width="{size}" height="{size}" viewBox="0 0 {size} {size}" fill="none" xmlns="http://www.w3.org/2000/svg">'
        f'{asterisk(c, c, size * 0.36, size * 0.17, 0)}</svg>\n'
    )
    open(path, 'w').write(svg)


if __name__ == '__main__':
    ring()
    mark('public/svg/logo-mark.svg', 100)
    mark('public/svg/mark-footer.svg', 100)
    print('ok')
