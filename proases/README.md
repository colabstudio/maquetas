# Proases · maqueta interactiva

Publicada en maquetas.colabstudio.cl/proases (ver el README de la raíz para el despliegue).

Maqueta navegable del sitio de Proases Ingeniería, construida por Colab.Studio a partir del diseño en Figma ("Sitio Proases").

**Stack:** Astro (sitio estático) · GSAP + ScrollTrigger (motion) · Lenis (scroll suave) · transiciones de página nativas de Astro.

## Páginas

- `/` Home: slider de proyectos, secciones con parallax y una sección fija que recorre las 6 categorías de servicio
- `/servicios`: servicios filtrables por categoría
- `/servicios/[servicio]`: plantilla de servicio, generada para los 17 servicios desde `src/data/services.js`
- `/quienes-somos`
- `/contacto`: formulario con validación

El sitio sale con `noindex` para que no aparezca en buscadores.

## Correr en local

```bash
npm install
npm run dev
```

## Formulario de contacto

Sin configuración, el formulario valida los campos y simula el envío.
Para que llegue a un correo real:

1. Crear una access key gratis en https://web3forms.com con el correo de destino.
2. En Vercel → Settings → Environment Variables (del proyecto `maquetas`): `PUBLIC_WEB3FORMS_KEY = <la key>`.
3. Volver a desplegar.

## Contenido

- Los textos de categorías, Home, Quiénes somos y Contacto vienen del Figma.
- Los textos de detalle de cada servicio (intro adicional y las 3 etapas) son **copia de muestra**: validar con Proases.
- `scripts/fetch-assets.sh` y `scripts/optimize.mjs` descargan las imágenes desde Figma y las convierten a WebP (las URLs de Figma vencen a los 7 días; las imágenes ya están en `public/`).
