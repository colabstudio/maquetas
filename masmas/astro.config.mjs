import { defineConfig } from 'astro/config';
// Se publica en maquetas.colabstudio.cl/masmas
export default defineConfig({
  site: 'https://maquetas.colabstudio.cl',
  base: '/masmas',
  outDir: '../dist/masmas',
  trailingSlash: 'ignore',
});
