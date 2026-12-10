// Convierte las imágenes descargadas de Figma a WebP optimizado y copia los SVG a /public.
import sharp from 'sharp';
import { readdir, mkdir, copyFile } from 'node:fs/promises';
import { join, parse } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const rawImg = join(root, 'raw/img');
const rawSvg = join(root, 'raw/svg');
const outImg = join(root, 'public/img');
const outSvg = join(root, 'public/svg');
await mkdir(outImg, { recursive: true });
await mkdir(outSvg, { recursive: true });

const logos = /^client-|^empresa-/;
for (const f of await readdir(rawImg)) {
  const { name } = parse(f);
  const img = sharp(join(rawImg, f));
  const meta = await img.metadata();
  const width = Math.min(meta.width ?? 2400, logos.test(name) ? 600 : 2400);
  const pipe = name === 'puente' ? img.flop() : img; // en Figma esta foto va espejada
  await pipe.resize({ width, withoutEnlargement: true })
    .webp({ quality: logos.test(name) ? 90 : 78, alphaQuality: 90 })
    .toFile(join(outImg, `${name}.webp`));
  console.log('img', name, meta.width, '→', width);
}
for (const f of await readdir(rawSvg)) {
  await copyFile(join(rawSvg, f), join(outSvg, f));
}
console.log('listo');
