// Fuente única de servicios. Las categorías y textos de categoría vienen del Figma "Sitio Proases".
// Los textos de detalle (intro / etapas) son copia de muestra para la maqueta: validar con Proases.

export const categories = [
  {
    slug: 'obra-gruesa',
    name: 'Obra Gruesa',
    image: '/proases/img/obra-gruesa.webp',
    text: 'Nos especializamos en asegurar la resistencia, estabilidad y durabilidad de cada obra. Para ello levantamos cimientos, columnas, vigas y muros estructurales que soporten la carga y peso de cada edificación.',
    services: [
      'Estructuras de hormigón armado',
      'Estructuras metálicas',
      'Instalaciones de fibra de carbono',
      'Reforzamiento de estructuras',
      'Perforaciones y cortes de losa',
    ],
  },
  {
    slug: 'paisajismo',
    name: 'Paisajismo',
    image: '/proases/img/paisajismo.webp',
    text: 'Contamos con profesionales especializados en diseñar y crear paisajes que embellecen los entornos. Desde jardines y parques hasta plazas o cualquier espacio verde que necesite ser renovado.',
    services: ['Trabajos de paisajismo', 'Implementación y mantenimiento de áreas verdes'],
  },
  {
    slug: 'implementacion-vial',
    name: 'Implementación vial',
    image: '/proases/img/vial.webp',
    text: 'Brindamos servicios de demarcaciones viales, esenciales para salvaguardar la seguridad en carreteras, calles y estacionamientos. Para ello realizamos siempre un estudio detallado que nos permita determinar la mejor configuración y distribución de la vía.',
    services: ['Instalaciones y reparación de juntas de dilatación', 'Demarcaciones viales', 'Puentes'],
  },
  {
    slug: 'impermeabilizacion',
    name: 'Impermeabilización',
    image: '/proases/img/impermeabilizacion.webp',
    text: 'Nuestro servicio de impermeabilización se enfoca en prevenir la infiltración de agua y humedad en cualquier tipo de estructura, evitando así cualquier daño a largo plazo.',
    services: [
      'Impermeabilización de áreas verdes',
      'Impermeabilización de obra gruesa',
      'Impermeabilización de estanques',
    ],
  },
  {
    slug: 'estanques',
    name: 'Mantenimientos y construcción de estanques',
    short: 'Estanques',
    image: '/proases/img/estanques.webp',
    text: 'Nuestro equipo se encarga de construir, inspeccionar y reparar estanques para prevenir daños y fugas, asegurando su correcto funcionamiento a lo largo del tiempo.',
    services: ['Mantenimientos de floculadores, decantadores y predecantadores', 'Construcción de estanques'],
  },
  {
    slug: 'servicios-complementarios',
    name: 'Servicios Complementarios',
    short: 'Complementarios',
    image: '/proases/img/complementarios.webp',
    text: 'Para garantizar la seguridad y funcionalidad, ofrecemos servicios complementarios que incluyen el uso de materiales y recubrimientos de alta resistencia que ayudan a proteger estructuras metálicas o de madera.',
    services: ['Pinturas intumescentes', 'Andamios'],
  },
];

export const slugify = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const services = categories.flatMap((c) =>
  c.services.map((name) => ({ name, slug: slugify(name), category: c }))
);

// Imágenes para la galería de cada servicio (Demarcaciones tiene fotos propias en el Figma).
export function galleryFor(service) {
  if (service.slug === 'demarcaciones-viales') {
    return ['/proases/img/parking.webp', '/proases/img/vial.webp', '/proases/img/demarcacion-banner.webp'];
  }
  const own = service.category.image;
  const others = categories.filter((c) => c !== service.category).map((c) => c.image);
  return [own, ...others.slice(0, 2)];
}

export function bannerFor(service) {
  return service.slug === 'demarcaciones-viales' ? '/proases/img/demarcacion-banner.webp' : service.category.image;
}

export function introImageFor(service) {
  return service.slug === 'demarcaciones-viales' ? '/proases/img/demarcacion-intro.webp' : service.category.image;
}

export const steps = [
  {
    title: 'Diagnóstico en terreno',
    text: 'Visitamos la obra, levantamos medidas y revisamos las condiciones del lugar antes de proponer una solución.',
  },
  {
    title: 'Planificación y presupuesto',
    text: 'Definimos alcance, plazos y materiales con un desglose detallado, ajustado a las necesidades de cada proyecto.',
  },
  {
    title: 'Ejecución con equipo propio',
    text: 'Profesionales in-house a cargo de cada etapa, cumpliendo la normativa técnica y los plazos acordados.',
  },
];
