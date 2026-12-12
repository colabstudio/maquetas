"""Convierte los assets descargados de Figma ("Sitio ++") a /public.

raw/  : archivos bajados de las URLs del MCP de Figma (nombre = hash del asset)
exp/  : renders 2x de grupos compuestos (manos, corazón, etc.), exportados desde Figma
Las URLs de Figma vencen a los 7 días; las imágenes ya quedan en public/.
Uso: python3 scripts/assets.py <dir_figma>
"""
import os, sys, shutil
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None

SRC = sys.argv[1] if len(sys.argv) > 1 else '../../figma'
OUT = os.path.join(os.path.dirname(__file__), '..', 'public')
os.makedirs(f'{OUT}/img', exist_ok=True); os.makedirs(f'{OUT}/svg', exist_ok=True)

# hash (8 primeros) -> (nombre, ancho máximo)
RASTER = {
  # Home
  '1bc2837d': ('hero-bg', 1920), 'a76d1efa': ('grain', 1100), '9fb85255': ('hero-circle', 900),
  '71c67d34': ('hand-fist', 700), 'a8bc24e5': ('hand-rock', 800), 'cbe1eb8b': ('hand-point', 500),
  'a3355ba7': ('slide-faunimals', 2000), '54285759': ('slide-sintoniza', 2000),
  '69af5d90': ('video-bernardo', 1920), 'd80d958c': ('tgf-bg', 1600), '6425b15a': ('tgf-logo', 600),
  '94565f48': ('gradient', 1400), 'ccf39770': ('pill-1', 500), '12e1febc': ('pill-2', 500),
  '0cd076c7': ('avatar-ricardo', 200), '33538ead': ('avatar-alexandra', 200),
  '7655ca22': ('partner-google', 250), 'aec1e885': ('partner-asana', 440), 'cb9a53d4': ('partner-shopify', 526), 'b599f5e5': ('partner-meta', 430),
  '182497a1': ('logo-acf', 350), '1c9ffd61': ('logo-gorila', 218), 'a637bd66': ('logo-fracttal', 221), 'f80b51cf': ('logo-gasco', 200),
  '397119df': ('logo-travel', 294), 'bb046028': ('logo-faunimals', 140), 'c80a9ece': ('logo-firefly', 159),
  # Servicios / Nosotros
  '6b2f6106': ('serv-1', 1600), 'c1104b93': ('serv-2', 1600), '101bc3b1': ('serv-3', 1600), '8d50c4c6': ('serv-4', 1600),
  '968d97ce': ('team-bernardo', 1400), '60a1ad7f': ('clients-1', 965), '24d89a0b': ('clients-2', 955),
  'c6dc89c9': ('fill-servicios', 1024),
  '6c687ca4': ('partner-adobe', 400), '8dcc3a84': ('partner-gg', 600), '56a7c547': ('partner-chatgpt', 400),
  'bbe888da': ('partner-linkedin', 400), 'b4f5c365': ('partner-windsor', 200), 'fc22a07c': ('powerhand', 442),
  # Proyectos
  '5ffac284': ('proj-gasco', 1600), '1e7e0d07': ('proj-faunimals', 1600), 'fb92924d': ('proj-sintoniza', 1400),
  '915dc1b3': ('proj-time', 1600), '39acce33': ('reel', 1920), '62e5c791': ('gasco-laptop', 1280),
  'e7950b56': ('fill-otros', 1024), 'f91fdb4b': ('fill-articulos', 1024),
  # Think & Grow
  '6d3f83c4': ('post-ia', 1600), 'd9335e1c': ('post-1', 1200), '15bef62c': ('post-2', 1200), '77edee1e': ('post-3', 1200),
  '8ecd4ab0': ('post-4', 1200), '096def4b': ('post-5', 1200), '39e4cf98': ('post-6', 1200), 'c8410813': ('post-7', 1200),
  '3e38d804': ('post-8', 1200), '1f3921c9': ('post-9', 1200), '3bf0e4a2': ('post-10', 1200), 'ca996e66': ('post-11', 1200),
  '8bc65b4f': ('post-12', 1200), '8f41770a': ('avatar-bernardo', 128),
  # Contacto
  '9bfb1206': ('vcard-qr', 300),
}
# Recortes que aplica el Figma sobre la imagen original (x0, y0, x1, y1 en px de la fuente)
CROPS = {'a3355ba7': (2192, 720, 3858, 1573), '54285759': (374, 156, 3000, 1513)}

# Composiciones exportadas con fondo #181416 → se convierte el fondo en transparencia (color-to-alpha)
EXPORTS = {'hand-envidia': 900, 'hand-oro': 1000, 'hand-ia': 1100, 'heart-hands': 2400, 'serv-heart': 1400,
           'nos-binoculars': 1000, 'nos-2006': 700, 'nos-2047': 1400, 'nos-2072': 1000, 'proy-cerebro': 1100,
           'nos-partners': 1600}

def color_to_alpha(im, bg=(24, 20, 22)):
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    b = np.array(bg, np.float32)
    up = np.where(a > b, (a - b) / (255 - b), 0)
    dn = np.where(a < b, (b - a) / np.maximum(b, 1), 0)
    alpha = np.clip(np.max(np.maximum(up, dn), axis=2), 0, 1)
    safe = np.maximum(alpha, 1e-4)[..., None]
    fg = np.clip((a - b) / safe + b, 0, 255)
    out = np.dstack([fg, alpha * 255]).astype(np.uint8)
    return Image.fromarray(out, 'RGBA')

def save(im, name, width, q=80):
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(f'{OUT}/img/{name}.webp', 'WEBP', quality=q, alpha_quality=85, method=5)

raw = os.path.join(SRC, 'raw')
by8 = {f[:8]: f for f in os.listdir(raw)}
for h, (name, w) in RASTER.items():
    im = Image.open(os.path.join(raw, by8[h]))
    if h in CROPS: im = im.crop(CROPS[h])
    q = 70 if name == 'grain' else 82
    save(im, name, w, q)
for name, w in EXPORTS.items():
    save(color_to_alpha(Image.open(os.path.join(SRC, 'exp', name + '.png'))), name, w)
print('ok', len(RASTER) + len(EXPORTS))
