# Hogar Studio · wireframes

Wireframes interactivos de Hogar Studio (fotografía y tattoo), publicados en `maquetas.colabstudio.cl/hogarstudio`.

Las pantallas vienen del canvas de Claude "Hogar Studio — Wireframes". Cada pantalla es una página en `public/`:

| Página | Pantalla |
|---|---|
| `index.html` / `movil.html` | Portada |
| `fotografia.html` / `fotografia-movil.html` | Fotografía |
| `tatuajes.html` / `tatuajes-movil.html` | Tattoo |
| `nosotros.html` / `nosotros-movil.html` | Nosotros |

En pantallas angostas (menos de 768 px) las páginas de escritorio saltan solas a su versión móvil.

`public/dc-runtime.js` hace funcionar la lógica de cada pantalla (estados, hovers, sliders, formularios) fuera del canvas.
Para volver a exportar desde el canvas: descargar los `.dc.html` en una carpeta, dejar las imágenes en
`public/assets/<id>.jpg|svg` y correr `python3 scripts/convert-canvas.py <carpeta>`.

`muy-pronto/` guarda la página temporal de `hogarstudio.art` (alojada en Vercel, proyecto `hogarstudio`). No se publica en maquetas.
