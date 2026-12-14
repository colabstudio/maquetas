# Agencia · maqueta interactiva

Maqueta navegable de un sitio de agencia, armada por Colab.Studio a partir de un diseño en Figma.
Pieza de portafolio de Iso Valencia (diseño UI). Se comparte solo por link: todo sale con `noindex`
y el dominio bloquea a los buscadores en `robots.txt`.

Publicada en `maquetas.colabstudio.cl/agencia`.

## Páginas

- `/` Inicio: hero "Agencia", nota de que es una maqueta, composiciones de manos que siguen al mouse, marquesina de clientes, carrusel de casos, testimonios
- `/servicios`, `/proyectos` (+ página de cada caso), `/nosotros`, `/think-grow` (blog con filtros y búsqueda), `/contacto`

## Decisiones

- Sin la marca original: el logo es un anillo "WE GROW TOGETHER" con un asterisco al centro (`scripts/marks.py`),
  y las imágenes de Figma que traían la marca se limpian con `scripts/clean.py`.
- Akzidenz-Grotesk BQ Extended (pagada) se reemplaza por Archivo variable al 125 % de ancho.
- Textos, clientes y testimonios son de muestra. Los proyectos son del portafolio de Iso Valencia.
- Formulario de contacto: usa web3forms si existe `PUBLIC_WEB3FORMS_KEY`; si no, abre un correo a iso@colabstudio.cl.

## Desarrollo

```
npm install
npm run dev
```
