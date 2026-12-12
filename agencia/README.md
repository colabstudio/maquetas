# Más Más (++) · maqueta interactiva

Publicada en maquetas.colabstudio.cl/agencia (ver el README de la raíz para la publicación).

Maqueta navegable del sitio de Más Más, construida por Colab.Studio a partir del diseño en Figma ("Sitio ++").

**Stack:** Astro (sitio estático) · GSAP + ScrollTrigger (motion) · Lenis (scroll suave) · transiciones de página nativas de Astro.

## Páginas

- `/` Home: hero con "Mas.mas", composiciones de manos que siguen al mouse, marquesina de clientes, carrusel de casos, testimonios arrastrables
- `/servicios`: las 4 áreas con su listado de servicios
- `/nosotros`: manifiesto, clientes, herramientas y equipo
- `/proyectos`: proyectos filtrables por categoría, reel
- `/proyectos/[proyecto]`: plantilla de caso, generada para Gasco, Sintoniza, Faunimals y Time desde `src/data/site.js`
- `/think-grow`: blog con filtro por categoría (barra superior) y búsqueda
- `/think-grow/[post]`: plantilla de artículo, generada para los 13 artículos
- `/contacto`: formulario con validación y VCard

El sitio sale con `noindex` para que no aparezca en buscadores.

## Correr en local

```bash
npm install
npm run dev
```

## Contenido y decisiones

- **Tipografía:** el Figma usa Akzidenz-Grotesk BQ Extended, que es de pago. La maqueta usa Archivo al 125 % de ancho como reemplazo. Para producción hay que licenciar la original.
- Los textos de Home, Servicios, Nosotros, Proyectos, Gasco, Think & Grow, el artículo de las 5 IA y Contacto vienen del Figma.
- **Copia de muestra, validar con el cliente:** el detalle de los casos Sintoniza, Faunimals y Time, y el cuerpo de los artículos distintos al de las 5 IA (muestran la bajada y el cierre).
- Los marcos grises de la galería del caso se llenan con las imágenes disponibles del proyecto.
- Videos (Home y reel): el Figma no trae archivo. El botón de play deja el estado listo; basta con agregar un `<video>` con `<source>` dentro del bloque `[data-video]`.
- Pieza de portafolio: los correos, el menú y el pie llevan a Iso Valencia (iso@colabstudio.cl y su Behance). La VCard es de Iso.
- Formularios: el de contacto abre el correo con el mensaje listo para iso@colabstudio.cl; con la variable `WEB3FORMS_KEY` (ver README de la raíz) envía directo. Las suscripciones solo simulan el envío.
- Se corrigieron dos erratas del Figma ("Artículos antetiores" y "Defínitavemente") y se quitó "Talento" del menú.

## Assets

`scripts/assets.py` convierte a WebP las imágenes bajadas del Figma (nombre = hash del asset) y los renders 2x de las composiciones de manos, a las que les quita el fondo oscuro. Las URLs de Figma vencen a los 7 días; las imágenes ya quedan en `public/`.
