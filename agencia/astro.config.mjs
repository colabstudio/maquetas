import { defineConfig } from 'astro/config';
// Se publica en maquetas.colabstudio.cl/agencia
export default defineConfig({
  site: 'https://maquetas.colabstudio.cl',
  base: '/agencia',
  outDir: '../dist/agencia',
  trailingSlash: 'ignore',
});
