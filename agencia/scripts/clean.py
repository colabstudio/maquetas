"""Borra la marca original de la agencia de dos imágenes de Figma (reel y post-5).

Uso: python3 scripts/clean.py  (necesita opencv-python y Pillow)
"""
import cv2
import numpy as np
from PIL import Image


def load(p):
    return cv2.cvtColor(np.array(Image.open(p).convert('RGB')), cv2.COLOR_RGB2BGR)


def save(p, im, q):
    Image.fromarray(cv2.cvtColor(im, cv2.COLOR_BGR2RGB)).save(p, quality=q, method=6)


def reel(p='public/img/reel.webp'):
    im = load(p)
    b, g, r = [im[..., i].astype(int) for i in range(3)]
    yy, xx = np.mgrid[0:im.shape[0], 0:im.shape[1]]
    sal = (r - b > 12) & (r - g > 10) & (r > 30)  # texto salmón del anillo
    zone = (xx > 600) & (xx < 1360) & (yy > 220) & (yy < 840)
    mask = (sal & zone).astype(np.uint8) * 255
    white = (r > 90) & (g > 90) & (b > 90)  # texto blanco al pie
    bt = np.zeros_like(mask)
    bt[930:1020, 760:1160] = white[930:1020, 760:1160].astype(np.uint8) * 255
    m = cv2.dilate(mask | bt, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)), 1)
    out = cv2.inpaint(im, m, 15, cv2.INPAINT_TELEA)
    bl = cv2.GaussianBlur(out, (0, 0), 3)
    mf = cv2.GaussianBlur(m, (0, 0), 2).astype(np.float32)[..., None] / 255
    save(p, (out * (1 - mf) + bl * mf).astype(np.uint8), 86)


def post5(p='public/img/post-5.webp'):
    im = load(p)
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
    m = np.zeros(g.shape, np.uint8)
    m[562:596, 862:915] = (g[562:596, 862:915] > 45).astype(np.uint8) * 255
    m = cv2.dilate(m, np.ones((3, 3), np.uint8), 2)
    save(p, cv2.inpaint(im, m, 5, cv2.INPAINT_TELEA), 88)


if __name__ == '__main__':
    reel()
    post5()
    print('ok')
