// Contenido de la maqueta. Textos del Figma "Sitio" salvo donde se indica "muestra".

export const services = [
  {
    id: 'digital',
    img: 'serv-1',
    title: ['Servicios para conquistar el ', 'entorno digital'],
    cta: '¿A ver? Cuéntame más',
    items: [
      ['Estrategia Digital', 'Estrategia de Contenido', 'Experiencia de Usuario UX', 'Copywriting', 'Dirección de Arte', 'Diseño Web'],
      ['Desarrollo Web', 'Hosting', 'E-commerce', 'Generación de Demanda', 'Estrategia CX', 'Investigación e inteligencia de mercado'],
    ],
  },
  {
    id: 'ia',
    img: 'serv-2',
    title: ['Transforma tu estrategia con la fuerza de la ', 'IA, Automatización y Martech'],
    cta: 'Si, me interesa',
    items: [
      ['Tecnología Martech', 'Multi Personalización y Segmentación', 'Predicción de tendencias', 'Optimización de procesos de Marketing'],
      ['Gestión de redes sociales basada en IA', 'Investigación de la competencia basada en IA'],
    ],
  },
  {
    id: 'branding',
    img: 'serv-3',
    title: ['Tu ', 'branding con estrategia e impacto', ' para una presencia memorable'],
    cta: 'Definitivamente lo necesito',
    items: [
      ['Estrategia de Posicionamiento', 'Identidad y Arquitectura de Marca', 'Diseño de Logo', 'Naming', 'Sistema de Diseño', 'Campañas'],
      ['Creación de Contenidos', 'Motion Design', 'Dirección fotográfica', 'Producción de video', 'Animación 2D/3D', 'Modelamiento 3D'],
    ],
  },
  {
    id: 'growth',
    img: 'serv-4',
    title: ['Soluciones integrales para ', 'maximizar tu crecimiento'],
    cta: 'Justo lo que estaba buscando',
    items: [
      ['Auditoría SEO', 'Optimización SEO', 'Estrategia de Data Marketing', 'Analítica Digital', 'Consultoría Growth', 'Optimización de la tasa de conversión', 'Análisis y planificación de medios'],
      ['Consultoría y soporte', 'Estrategia de Generación de Prospectos', 'Crecimiento de las ventas', 'Publicidad PPC', 'Social Media Hacking', 'Emails & Workflows', 'Integración con CRM & Data'],
    ],
  },
];

export const projects = [
  {
    slug: 'gasco',
    client: 'Gasco',
    img: 'proj-gasco',
    hero: 'gasco-laptop',
    pre: 'Aportando a un futuro energético más sostenible con ',
    tags: ['Entornos Digitales'],
    allTags: ['Branding', 'Entornos Digitales', 'IA, Automatización y Martech', 'Growth'],
    lede: 'Proveedora de gas y energía con más de 150 años de historia.',
    context: ['Gasco es una proveedora de gas y energía con más de 150 años de historia.', 'Actualmente, es una de las empresas más grandes y abastece cientos de hogares y negocios de Chile.'],
    teamTitle: 'Un trabajo en equipo',
    teamText: 'El trabajo conjunto nace en el año 2018 con el desafío de realizar un sitio web exclusivo para el programa de sostenibilidad de la empresa.',
    body: [
      'Para ellos se trabajó sobre las presentaciones internas, las acciones de comunicación, y se realizaron entrevistas. Todo lo recolectado y aprendido, se tradujo en una web que refleja el compromiso que Gasco tiene con los Objetivos de Desarrollo Sostenible, propuestos por las Naciones Unidas.',
      'Este sitio de navegación moderna, tiene la función de comunicar todas las acciones que Gasco realiza en sus áreas y fue pensado para ser escalable. El sitio web es adaptativo con el fin de generar un crecimiento orgánico sin perder de vista la esencia y el compromiso de sostenibilidad de la marca.',
    ],
    services: ['Diseño UI/UX', 'Arquitectura de contenido', 'Desarrollo de contenido', 'Desarrollo web'],
  },
  {
    slug: 'sintoniza',
    client: 'Sintoniza',
    img: 'proj-sintoniza',
    pre: 'Desarrollando organizaciones conscientes para entornos cambiantes con ',
    tags: ['Branding', 'Entornos Digitales', 'Growth'],
    // muestra
    lede: 'Consultora que acompaña a equipos y organizaciones en procesos de cambio.',
    context: ['Sintoniza trabaja con empresas que necesitan adaptarse rápido sin perder a su gente en el camino.', 'Buscaban una marca y un sitio que explicaran su método con la misma claridad con que lo aplican.'],
    teamTitle: 'Una marca para el cambio',
    teamText: 'Construimos una identidad flexible y un sitio que ordena sus servicios por tipo de desafío, no por catálogo.',
    body: [
      'El proceso partió con entrevistas al equipo fundador y a clientes actuales. De ahí salió un relato centrado en las personas, que guía el tono de toda la comunicación.',
      'El sitio se pensó para crecer: cada nuevo programa se suma como un módulo, y el blog alimenta la estrategia de contenidos y captación.',
    ],
    services: ['Estrategia de Posicionamiento', 'Identidad y Arquitectura de Marca', 'Diseño UI/UX', 'Desarrollo web'],
  },
  {
    slug: 'faunimals',
    client: 'Faunimals',
    img: 'proj-faunimals',
    pre: 'Creando un espacio para los más queridos de la casa para ',
    tags: ['Branding', 'Entornos Digitales', 'Growth'],
    // muestra
    lede: 'Tienda y clínica para mascotas en Ñuñoa.',
    context: ['Faunimals nació como una tienda de barrio para perros y gatos.', 'Querían una marca cercana, que se notara en el local, en la papelería y en redes.'],
    teamTitle: 'Una marca con cola',
    teamText: 'Diseñamos una identidad juguetona, con dos personajes que acompañan cada pieza, desde las tarjetas hasta el e-commerce.',
    body: [
      'El sistema gráfico se apoya en un amarillo intenso y un azul de contraste, fáciles de reconocer en la calle y en pantalla.',
      'La tienda online se pensó para compras recurrentes: alimento, arena y accesorios en pocos clics.',
    ],
    services: ['Naming', 'Diseño de Logo', 'Sistema de Diseño', 'E-commerce'],
  },
  {
    slug: 'time',
    client: 'Time',
    img: 'proj-time',
    pre: 'Cooperando con ',
    post: ' para aprender a cuidar el cuerpo',
    tags: ['Growth'],
    // muestra
    lede: 'Centro de bienestar y entrenamiento consciente.',
    context: ['Time enseña a moverse mejor y a escuchar el cuerpo.', 'Necesitaban llenar sus clases sin depender solo del boca a boca.'],
    teamTitle: 'Crecer con propósito',
    teamText: 'Armamos una estrategia de captación con contenidos educativos y campañas segmentadas por disciplina.',
    body: [
      'Cada clase tiene su propio embudo, con piezas de contenido que responden las dudas más comunes antes de la primera visita.',
      'Medimos todo en un tablero simple para ajustar la inversión cada semana.',
    ],
    services: ['Generación de Demanda', 'Publicidad PPC', 'Emails & Workflows', 'Analítica Digital'],
  },
];

export const projectFilters = ['Branding', 'Entornos Digitales', 'IA, Automatización y Martech', 'Growth'];

// Think & Grow. cat = filtro del menú (marketing | negocios | branding | tecnología)
export const posts = [
  { slug: 'inteligencias-artificiales-emprendedor', img: 'post-ia', label: 'Tecnología', cat: 'tecnología', date: 'September 25', read: '2 min.', kicker: 'Innovación y el avance tecnológico de las marcas',
    title: 'Las 5 inteligencias Artificiales que te impulsarán como emprendedor',
    excerpt: 'Estas cinco inteligencias artificiales tienen el potencial de revolucionar la forma en que gestionas tu negocio. Desde la mejora de la comunicación, pasando por la creación de contenido hasta la toma de decisiones basada en datos, estas herramientas te brindan una ventaja competitiva en un mundo cada vez más digital. ¡Aprovéchalas e impulsa tu negocio para alcanzar el éxito!' },
  { slug: 'deinfluencing', img: 'post-4', label: 'Marketing', cat: 'marketing', date: 'Agosto 17', read: '3 min.',
    title: 'Deinfluencing, la nueva apuesta del marketing',
    excerpt: 'Este concepto rechaza la exageración, el marketing deshonesto y las colaboraciones pagadas que puedan afectar negativamente la percepción de la marca y que promuevan el consumo poco consciente. En cambio, busca establecer conexiones reales a través de mensajes honestos.' },
  { slug: 'threads', img: 'post-5', label: 'Marketing', cat: 'marketing', date: 'Agosto 11', read: '3 min.',
    title: '¡Somos lo que leemos y lo que escribimos! Threads llega para marcar un nuevo hito en el marketing',
    excerpt: 'Entender cómo sería Threads si fuera una persona, nos ayuda a tener un panorama más amplio y cercano de todo lo que esta aplicación tiene para ofrecer a las startups y pymes del mercado.' },
  { slug: 'marketing-mediocre', img: 'post-6', label: 'Marketing', cat: 'marketing', date: 'Agosto 17', read: '3 min.',
    title: '¿Por qué tu marketing es mediocre?',
    excerpt: 'Por eso, la invitación es a que creas en tu negocio, en lo que vendes y en lo que comunicas, pero también, a que sepas cómo hacer buen marketing sin caer en errores -a veces- básicos.' },
  { slug: 'marcas-con-proposito', img: 'post-7', label: 'Branding', cat: 'branding', date: 'Junio 23', read: '4 min.',
    title: 'Marcas que lideran con propósito: cómo impactan en las personas y en el mercado',
    excerpt: 'Los beneficios de contar con un propósito de marca son múltiples: aporta desde la generación de mayores ganancias en participación de mercado, hasta un crecimiento tres veces más rápido -en promedio- que su competencia.' },
  { slug: 'thought-leadership', img: 'post-8', label: 'Liderazgo', cat: 'negocios', date: 'Junio 23', read: '4 min.',
    title: 'Los resultados de un buen “Thought Leadership”: qué es y cómo ejecutarlo en el mundo B2B',
    excerpt: 'Personas o empresas referentes en un sector que comparten conocimientos e información a su audiencia. ¿Resultados? Se establece una relación más afiatada con los clientes a través de diferentes canales de comunicación.' },
  { slug: 'todos-necesitan-marketing', img: 'post-9', label: 'Marketing', cat: 'marketing', date: 'Junio 23', read: '3 min.',
    title: 'Todos necesitan marketing',
    excerpt: 'Desde el primer aviso radial, hasta el último like de tu Instagram. El marketing ha evolucionado y lo vivimos a diario. Solo que no todos se dan cuenta, o no todos quieren aceptarlo.' },
  { slug: 'como-comunico-mi-marca', img: 'post-10', label: 'Branding', cat: 'branding', date: 'Junio 23', read: '4 min.',
    title: '¿Cómo comunico lo que soy como marca?',
    excerpt: 'Y es ahí, en la comunicación, donde la creatividad debe florecer, mucho más que en el producto en sí. No es lo que vendes, es cómo lo vendes.' },
  { slug: 'agencias-innovar', img: 'post-11', label: 'Liderazgo', cat: 'negocios', date: 'Junio 23', read: '4 min.',
    title: '¿Por qué las agencias tienen que innovar?',
    excerpt: 'En un mundo donde la globalización, la transformación digital, el impacto en términos de sostenibilidad y la tecnología avanzan como caballo de carrera, hablar de innovación pareciera ser solo un ingrediente más de la sopa.' },
  { slug: 'estrategias-digitales-covid', img: 'post-12', label: 'Marketing', cat: 'marketing', date: 'Junio 23', read: '3 min.',
    title: 'La relevancia de las estrategias digitales en tiempos de Covid',
    excerpt: 'Y a la hora de diseñar la estrategia, hay dos procesos cruciales: encontrar cuáles son las necesidades que tiene el mercado al que apunta la compañía, y realizar la investigación de su competencia y de la industria en la que se desarrolla.' },
  { slug: 'construccion-sitios-web', img: 'post-1', label: 'Liderazgo', cat: 'negocios', date: 'Junio 23', read: '4 min.', old: true,
    title: 'Construcción de sitios web: las características de un buen activo de marca',
    excerpt: 'Los sitios web son mucho más que un canal de venta, son activos de marca. Pero para construirlos de manera eficiente y que generen un ROI conveniente, es importante tener en consideración de qué trata cada uno de los gastos que influyen en su construcción.' },
  { slug: 'contenido-y-redes', img: 'post-2', label: 'Liderazgo', cat: 'negocios', date: 'Junio 19', read: '3 min.', old: true,
    title: 'Contenido y redes sociales: ¿Por qué es importante la presencia del propósito?',
    excerpt: 'Las marcas tienen que tener un propósito para poder involucrar al cliente en su historia, en su relato. Pero si ese propósito y el contenido que lo rodea no es ejecutado de manera eficiente y correcta, no vale de nada.' },
  { slug: 'buenas-historias', img: 'post-3', label: 'Liderazgo', cat: 'negocios', date: 'Junio 23', read: '4 min.', old: true,
    title: 'La relevancia de construir buenas historias',
    excerpt: 'Todo lo que vemos de las marcas es comunicación, desde su logo hasta los colores que utiliza. Y todo debiera apoyar a generar un relato potente, memorable, impactante. El storytelling corporativo existe y su relevancia no es menor.' },
];

export const iaBody = [
  ['ChatGPT: Más que un asistente de escritura inteligente', 'La comunicación efectiva es esencial en cualquier emprendimiento. ChatGPT, basado en GPT-3.5, es una potente IA que puede ayudarte a mejorar tu escritura, desde la creación de contenido para tu sitio web o redes sociales hasta la redacción de correos electrónicos convincentes.', 'Puedes obtener recomendaciones de palabras clave, sugerencias de estilo y respuestas instantáneas a preguntas frecuentes. ChatGPT es un compañero de escritura versátil y eficiente que, bien implementado, ahorra tiempo y mejora la calidad de tus textos.'],
  ['Writesonic: Generación de Contenido Creativo', 'Escribir contenido atractivo y de alta calidad es crucial para atraer a tu audiencia objetivo. Writesonic es una IA que genera ideas de contenido, redacta descripciones de productos, crea anuncios efectivos y hasta escribe historias de marca. Con su capacidad para generar contenido auténtico y contundente, Writesonic te permite mantener a tu público comprometido.'],
  ['Midjourney: Analítica Predictiva de Negocios', '¿Necesitas tomar decisiones basadas en datos sólidos? Midjourney es una herramienta aliada. Esta IA utiliza análisis avanzados y aprendizaje automático para ayudarte a comprender mejor tu mercado, prever tendencias y tomar decisiones informadas. Desde la optimización de precios hasta la gestión de inventario, Midjourney proporciona información valiosa para impulsar la eficiencia de un negocio y maximizar sus ganancias.'],
  ['Happyscribe: Transcripción y Traducción Automatizada', 'La comunicación global y eficiente es esencial para muchos emprendedores. Happyscribe utiliza tecnología de reconocimiento de voz y traducción automática para transcribir tus archivos de audio o video en minutos y, por si fuera poco, traducirlos a múltiples idiomas. Esto no solo facilita la creación de contenido multilingüe, sino que también mejora la accesibilidad y la indexación de tus contenidos, lo que puede atraer a una audiencia mucho más amplia con facilidad.'],
  ['Tome App: Gestión Inteligente de Tareas y Proyectos', 'La organización eficiente es un punto clave para el éxito empresarial. Tome App es una IA diseñada para simplificar la gestión de tareas y proyectos, con la que puedes asignar tareas, establecer fechas de vencimiento y recibir recordatorios. Además, Tome App utiliza el aprendizaje automático para analizar tus hábitos de trabajo y proporcionar recomendaciones para mejorar tu productividad.'],
];
export const iaIntro = 'En la era digital actual, las tecnologías de inteligencia artificial están transformando radicalmente la forma en que hacemos negocios. Ya no se trata solo de automatizar tareas, sino de potenciar la creatividad y la toma de decisiones. Si eres un emprendedor buscando herramientas para impulsar tu empresa, aquí te presentamos cinco de ellas que pueden llevar tu negocio al siguiente nivel.';
export const iaOutro = [
  'En resumen, estas cinco inteligencias artificiales tienen el potencial de revolucionar la forma en que gestionas tu negocio. Desde la mejora de la comunicación, pasando por la creación de contenido hasta la toma de decisiones basada en datos, estas herramientas te brindan una ventaja competitiva en un mundo cada vez más digital. ¡Aprovéchalas e impulsa tu negocio para alcanzar el éxito!',
  'En la agencia estamos comprometidos con la innovación y el avance tecnológico de las marcas. Estamos en constante evolución, siempre en beta, para asegurarnos de que nuestras soluciones sean de vanguardia. Con nuestra consultoría, tu empresa puede reducir costos y obtener la ventaja tecnológica que necesita para mantenerse a la vanguardia en un mundo cada vez más digital.',
];

export const testimonials = [
  { name: 'Alexandra Castillo', role: 'Regional Marketing Manager ACF Technologies', img: 'avatar-alexandra' },
  { name: 'Ricardo Roman', role: 'Chief Revenue Officer Fracttal', img: 'avatar-ricardo' },
  { name: 'Alexandra Castillo', role: 'Regional Marketing Manager ACF Technologies', img: 'avatar-alexandra' },
  { name: 'Ricardo Roman', role: 'Chief Revenue Officer Fracttal', img: 'avatar-ricardo' },
];
export const quote = 'Trabajar con la agencia es un agregado. Entienden y interpretan tus necesidades, te acompañan en el desarrollo de la estrategia, no solo se limitan a publicar material. Su visión crítica brinda perspectivas únicas. La experiencia del equipo se nota en el diseño, creatividad y contenido. ¡Los recomiendo, gran experiencia!';
