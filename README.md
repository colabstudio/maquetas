# Maquetas · Colab.Studio

Maquetas interactivas para presentar a clientes. Cada carpeta es un sitio y se publica en
`maquetas.colabstudio.cl/<carpeta>`.

| Carpeta | URL |
|---|---|
| `proases/` | maquetas.colabstudio.cl/proases |
| `agencia/` | maquetas.colabstudio.cl/agencia |
| `hogarstudio/` | maquetas.colabstudio.cl/hogarstudio |

La raíz (`maquetas.colabstudio.cl`) redirige a colabstudio.cl, para que no se vea un listado de clientes. Todo sale con `noindex`.

## Cómo funciona

- `npm run build` (en la raíz) recorre las carpetas que tienen `astro.config.mjs`, instala y compila cada una, y deja todo en `dist/`.
- GitHub Pages publica solo: el flujo `.github/workflows/deploy.yml` compila y publica en cada cambio a `main`.

## Agregar una maqueta nueva

1. Crear la carpeta, por ejemplo `cliente-x/`, con un proyecto Astro.
2. En su `astro.config.mjs`: `base: '/cliente-x'` y `outDir: '../dist/cliente-x'`.
3. Subir los cambios. GitHub Pages publica solo (pestaña **Actions** para ver el avance).

## Configuración inicial (una sola vez)

1. Repo público (Settings → General → Danger Zone → Change visibility).
2. Settings → Pages → Source: **GitHub Actions**.
3. Settings → Pages → Custom domain: `maquetas.colabstudio.cl` → Save. Marcar **Enforce HTTPS** cuando esté disponible.
4. En el DNS de colabstudio.cl: registro **CNAME** `maquetas` → `colabstudio.github.io`.

## Formulario de contacto (opcional)

Para que los formularios envíen a un correo real: crear una access key en https://web3forms.com y guardarla en
Settings → Secrets and variables → Actions → pestaña **Variables** → `WEB3FORMS_KEY`. Volver a publicar (Actions → Publicar maquetas → Run workflow).
