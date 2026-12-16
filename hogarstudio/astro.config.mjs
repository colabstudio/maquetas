import { defineConfig } from 'astro/config';
// Se publica en maquetas.colabstudio.cl/hogarstudio
// Las pantallas viven en public/ (convertidas desde el canvas con scripts/convert-canvas.py)
export default defineConfig({
  site: 'https://maquetas.colabstudio.cl',
  base: '/hogarstudio',
  outDir: '../dist/hogarstudio',
  trailingSlash: 'ignore',
});
