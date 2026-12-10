# Maquetas · Colab.Studio

Maquetas interactivas para presentar a clientes. Cada carpeta es un sitio y se publica en
`maquetas.colabstudio.cl/<carpeta>`.

| Carpeta | URL |
|---|---|
| `proases/` | maquetas.colabstudio.cl/proases |

La raíz (`maquetas.colabstudio.cl`) redirige a colabstudio.cl, para que no se vea un listado de clientes. Todo sale con `noindex`.

## Cómo funciona

- `npm run build` (en la raíz) recorre las carpetas que tienen `astro.config.mjs`, instala y compila cada una, y deja todo en `dist/`.
- Vercel ya viene configurado en `vercel.json`: no hay que tocar nada en su panel salvo conectar el repo y el dominio.

## Agregar una maqueta nueva

1. Crear la carpeta, por ejemplo `cliente-x/`, con un proyecto Astro.
2. En su `astro.config.mjs`: `base: '/cliente-x'` y `outDir: '../dist/cliente-x'`.
3. Subir los cambios. Vercel publica solo.

## Publicar por primera vez (una sola vez)

1. vercel.com → **Add New → Project** → importar `colabstudio/maquetas` → **Deploy**.
2. En el proyecto: **Settings → Domains** → agregar `maquetas.colabstudio.cl`.
3. En el DNS de colabstudio.cl, crear el registro CNAME que indica Vercel (`maquetas` → `cname.vercel-dns.com`).
