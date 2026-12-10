import { defineConfig } from 'astro/config';
// Se publica en maquetas.colabstudio.cl/proases
export default defineConfig({
  site: 'https://maquetas.colabstudio.cl',
  base: '/proases',
  outDir: '../dist/proases',
  trailingSlash: 'ignore',
});
