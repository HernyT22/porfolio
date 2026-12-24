export type Project = {
  slug: string
  name: string
  type: string
  status: 'active' | 'dev'
  statusLabel: string
  year: string
  short: string
  /** Tecnologías más representativas (tarjeta). */
  stack: string[]
  /** Stack completo agrupado (página del caso). */
  stackGroups?: { title: string; items: string[] }[]
  /** Stack de la página del caso, sin agrupar (si difiere del de la tarjeta). */
  caseStack?: string[]
  liveUrl?: string
  repoUrl?: string
  metaDescription?: string
  showStatusInAside?: boolean
  client: string
  tagline: string
  how: string
  understanding?: string[]
  what: string[]
  role: string
  decisions: { title: string; text: string }[]
  results: string[]
  next: string[]
  learned?: string[]
  learnedClosing?: string
  galleryCount: number
}

export const projects: Project[] = [
  {
    slug: 'zelta',
    name: 'Zelta',
    type: 'Gestión + Web + Automatizaciones',
    status: 'active',
    statusLabel: 'activo',
    year: '2025',
    short:
      'Sitio, panel y API con buscador por ubicación y precios en doble moneda. Publicación automática de propiedades en varios portales.',
    stack: ['React', 'Node.js', 'FastAPI', 'MySQL', 'Playwright', 'VPS Ubuntu'],
    stackGroups: [
      {
        title: 'Frontend',
        items: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Material UI', 'Radix UI', 'React Router', 'React Hook Form', 'Zustand', 'Axios', 'Google Maps', 'PWA'],
      },
      { title: 'Backend', items: ['Node.js', 'Express', 'Python', 'FastAPI', 'JWT', 'bcrypt', 'Multer', 'Sharp'] },
      { title: 'Base de datos', items: ['MySQL'] },
      {
        title: 'Automatización',
        items: ['Playwright', 'Cola de trabajos', 'Zonaprop API', 'Inmoup API', 'Argenprop'],
      },
      { title: 'Infra / DevOps', items: ['VPS Ubuntu', 'Nginx', 'Certbot', 'GitHub Actions', 'PM2', 'systemd', 'Xvfb', 'VNC'] },
    ],
    liveUrl: 'https://web.zeltainmobiliaria.com/',
    client: 'Zelta Inmobiliaria',
    tagline:
      'Plataforma de gestión, sitio público y publicación automática de las propiedades en los portales.',
    how: 'Zelta cargaba cada propiedad a mano en varios portales inmobiliarios, repitiendo el mismo trabajo una y otra vez y perdiendo horas. Necesitaban un solo lugar para gestionar todo y que la publicación se hiciera sola.',
    what: [
      'Sitio público con buscador por ubicación y precios en doble moneda.',
      'Panel de administración para cargar y gestionar cada propiedad desde un solo lugar.',
      'API propia que conecta el panel, el sitio y las automatizaciones.',
      'Carga y edición automática de las propiedades en los portales, con APIs oficiales y bots.',
      'Infraestructura propia en un VPS Linux, con la automatización en Playwright para Argenprop.',
    ],
    role: 'Diseñé y construí todo el sistema de punta a punta: frontend, backend, base de datos, las automatizaciones y el despliegue en servidor. Relevé el proceso con el cliente y lo mantengo en producción. Me involucré en todo el proceso de cargar y publicar un inmueble en internet, con todos los datos que eso conlleva. Estudié los portales con los que trabaja Zelta para entender sus reglas y también sus errores externos.',
    decisions: [
      {
        title: 'Bots con FastAPI + Playwright',
        text: 'Al principio, la publicación en los tres portales se automatizaba con Playwright y un proxy residencial. Con la llegada de las APIs oficiales, hoy se usa solo en Argenprop.',
      },
      {
        title: 'API REST con portales',
        text: 'Integré las APIs oficiales de Zonaprop e Inmoup, que reemplazaron la automatización con Playwright en esos dos portales.',
      },
      {
        title: 'Despliegue propio en VPS',
        text: 'Ubuntu con nginx, SSL, PM2 y systemd para que corra estable 24/7.',
      },
    ],
    results: [
      'Publicación automática: publicar en los portales pasó de ser una tarea manual a un proceso automático.',
      'Más de 1.600 acciones manuales menos: administración carga una sola vez en la PWA y el sistema replica el cambio en los tres portales. Son 2.500 movimientos con unas 830 acciones, cerca de un 67 % menos de trabajo repetitivo.',
      'Más visibilidad: 350 vistas en la web en 3 meses, sin un plan de SEO sólido.',
      'Vendedores organizados: cada publicación tiene su vendedor asignado, en los tres portales y en la web.',
      'Datos para decidir: una base de datos preparada para sumar métricas y seguimiento de ventas.',
      'Imagen más profesional: una presencia digital más cuidada y consistente.',
    ],
    next: [
      'Bandeja única: recibir en la aplicación las consultas de los tres portales.',
      'Acceso para vendedores: que cada uno gestione sus propias fichas.',
      'Agente de IA: responder las consultas de los interesados.',
      'Más integraciones: sumar Inmoclick y pasar Argenprop a su API oficial.',
      'Infraestructura: seguir mejorando el rendimiento y la estabilidad del sistema.',
    ],
    learned: [
      'Infraestructura: configurar y administrar un VPS, con accesos SSH, conexión a la base de datos y deploy automatizado con GitHub Actions.',
      'Automatización: usar Playwright en un servidor, con una pantalla virtual (Xvfb) y acceso remoto por VNC para ver qué hacía el navegador.',
      'Arquitectura: separar el sistema en capas facilita su mantenimiento y optimización.',
      'Base de datos: diseñarla bien desde el principio permite saber dónde buscar ante cualquier problema.',
      'Integraciones: reforcé API REST al conectar sistemas externos, y me encargué de la comunicación con los soportes de las APIs y de gestionar los accesos. Haber modelado los datos pensando en los portales simplificó la conexión.',
    ],
    learnedClosing: 'Tecnologías que nunca pensé que iba a comprender, acá fueron una necesidad.',
    galleryCount: 4,
  },
  {
    slug: 'kinexsport',
    name: 'Kinexsport',
    type: 'Ecommerce',
    status: 'active',
    statusLabel: 'activo',
    year: '2024 — actualidad',
    short:
      'Tienda full stack con panel, variantes y descuentos, pagos con Nave y facturación electrónica AFIP.',
    stack: ['React', 'Vite', 'Node.js', 'Supabase', 'Nave'],
    stackGroups: [
      { title: 'Frontend', items: ['React', 'Vite', 'React Router'] },
      { title: 'Backend', items: ['Node.js', 'Express', 'JWT', 'bcrypt', 'Multer', 'Sharp', 'Nodemailer', 'pdfmake', 'ExcelJS'] },
      { title: 'Base de datos', items: ['Supabase', 'PostgreSQL'] },
      { title: 'Integraciones', items: ['Nave', 'AFIP SDK', 'Meta Pixel'] },
      { title: 'Seguridad / Infra', items: ['Helmet', 'Rate limiting', 'Hostinger'] },
    ],
    liveUrl: 'https://kinexsportmdz.com/',
    client: 'Kinexsport',
    tagline:
      'Tienda online full stack con panel de administración, pagos y facturación integrada.',
    how: 'Kinexsport distribuye vendajes, cintas kinesiológicas e insumos deportivos en Mendoza. Necesitaban vender online por su cuenta y manejar en un solo lugar los productos, el stock, los pedidos, los cobros y los comprobantes.',
    what: [
      'Tienda online con catálogo por categorías, variantes de producto, descuentos y carrito.',
      'Pago online con Nave; al aprobarse, se descuenta el stock y se avisa por mail al comprador y al equipo de ventas.',
      'Facturación electrónica A y B con AFIP, con PDF y QR, y remitos.',
      'Panel de administración para productos, pedidos, facturas y moderación de reseñas.',
      'Catálogo mayorista aparte y exportación de listas de precios a Excel.',
    ],
    role: 'Diseñé y construí el sistema de punta a punta: la tienda, el catálogo mayorista, el panel, la API, la base de datos y las integraciones de pago y facturación. Lo mantengo en producción y sumo funciones según lo que va necesitando el negocio.',
    decisions: [
      {
        title: 'El pago se verifica en el servidor',
        text: 'El aviso de Nave no alcanza: la API consulta el estado real del pago y compara el monto con el total del pedido antes de darlo por pagado.',
      },
      {
        title: 'Pedidos en una sola transacción',
        text: 'El pedido y sus productos se crean con una función de Postgres: si algo falla, no queda nada a medias.',
      },
      {
        title: 'Facturación que no frena la venta',
        text: 'Los datos se validan antes de llamar a AFIP. Si la factura o el mail fallan, el pedido queda pagado y se puede resolver desde el panel.',
      },
      {
        title: 'Imágenes livianas',
        text: 'Cada foto que se sube se procesa con Sharp en dos tamaños, y la tienda las carga de forma diferida.',
      },
    ],
    results: [
      'Venta online propia: el cliente compra y paga sin intermediarios.',
      'Menos trabajo manual: el stock, los mails y los comprobantes salen del mismo sistema.',
      'Todo en un panel: productos, precios, pedidos y reseñas se gestionan desde un solo lugar.',
      'Precios siempre consistentes: la misma base alimenta la tienda, el catálogo mayorista y las listas en Excel.',
    ],
    next: [
      'Envíos: integrar Correo Argentino.',
      'Métricas: sumar datos de ventas y productos más pedidos en el panel.',
      'Pagos: distinguir en el panel un pago rechazado de uno pendiente.',
    ],
    learned: [
      'Pagos: un cobro online no termina en el botón de pagar; hay que verificar, contemplar errores y evitar procesar dos veces el mismo aviso.',
      'Facturación: integrar AFIP implica certificados, condiciones de IVA y validaciones que no perdonan datos mal cargados.',
      'Seguridad: proteger rutas de administración, limitar formularios públicos y cuidar los datos de los compradores.',
      'Producto: trabajar con un negocio real ordena las prioridades; muchas funciones salieron de cómo venden en el día a día.',
    ],
    galleryCount: 3,
  },
  {
    slug: 'coneccar',
    name: 'ConecCar',
    type: 'Web corporativa',
    status: 'active',
    statusLabel: 'activo',
    year: '2026',
    short: 'Sitio web en tres idiomas para una rentadora de autos de Mendoza, con buscador de flota, consultas por WhatsApp y SEO.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'i18next'],
    caseStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'i18next', 'Framer Motion', 'Google Analytics'],
    liveUrl: 'https://coneccar-rent.com/',
    client: 'ConecCar Rent',
    showStatusInAside: true,
    tagline: 'Sitio web en tres idiomas para una rentadora de autos de Mendoza, con buscador de flota, consultas por WhatsApp y SEO.',
    metaDescription: 'Sitio web en tres idiomas para una rentadora de autos de Mendoza, con buscador de flota, consultas por WhatsApp y SEO.',
    how: 'ConecCar Rent nació en 2026 y empezaba de cero en internet: no tenía sitio, dominio, hosting ni correo propio. Necesitaba mostrar su flota, transmitir confianza y recibir consultas de turistas y de mendocinos.',
    understanding: [
      'Relevamiento: armé un formulario de 38 preguntas sobre el negocio, la flota, los clientes, los pagos y los aspectos legales, y lo complementé con reuniones.',
      'Escuchar más allá del pedido: surgió un público que no era obvio, el mendocino que se queda sin auto y necesita uno por un día.',
      'Resolver lo que faltaba: el logo estaba en baja resolución y no había fotos de todos los autos ni de los destinos. Organicé el material y usé imágenes de stock donde hacía falta.',
      'Acuerdos claros: trabajé con alcance, presupuesto, control de cambios y actas de entrega por escrito.',
    ],
    what: [
      'Flota con buscador, filtros por categoría, orden por precio y una ficha por vehículo.',
      'Sitio en español, inglés y portugués.',
      'Consultas por WhatsApp, teléfono y formulario, medidas con Google Analytics.',
      'Destinos, reseñas, medios de pago y centro de ayuda.',
      'Dominio, correo empresarial y Perfil de Empresa de Google.',
    ],
    role: 'Me encargué del proyecto de punta a punta: relevé el negocio, diseñé y desarrollé el sitio, lo publiqué y después trabajé su SEO, en contacto directo con la clienta.',
    decisions: [
      { title: 'Investigación', text: 'Busqué palabras clave por mercado: Argentina, Reino Unido y Brasil.' },
      { title: 'Contenido', text: 'Reescribí los textos con esas búsquedas y los adapté a los tres idiomas.' },
      { title: 'SEO técnico', text: 'Páginas prerenderizadas, metadatos propios, datos estructurados, sitemap y URLs canónicas.' },
      { title: 'Velocidad', text: 'Imágenes adaptadas a cada pantalla, fuentes propias e idiomas que se cargan solo cuando se usan.' },
    ],
    results: [
      'De cero a una presencia completa: sitio, dominio, correo y perfil de Google.',
      'Relación que continuó: después de entregar la web, la clienta contrató el servicio de SEO.',
      'Consultas medibles: se sabe si cada contacto llega por WhatsApp, teléfono o formulario.',
    ],
    next: ['URLs propias para inglés y portugués, así Google puede indexar cada idioma.'],
    learned: [
      'Preguntar bien ahorra trabajo: un buen relevamiento ordena el proyecto antes de programar.',
      'Traducir lo técnico: explicar el SEO con palabras simples y sin prometer posiciones.',
      'El SEO empieza en el código: la estructura y la velocidad importan tanto como los textos.',
    ],
    galleryCount: 3,
  },
  {
    slug: 'movi',
    name: 'Movi App',
    type: 'App web (PWA)',
    status: 'dev',
    statusLabel: 'en desarrollo',
    year: '2025 — actualidad',
    short:
      'Stock y ventas desde el celular, con un panel propio para cada negocio.',
    stack: ['React', 'Node.js', 'MySQL'],
    liveUrl: 'https://moviapp.verdaclothing.com/',
    client: 'Movi App',
    tagline:
      'PWA para gestionar stock y ventas desde el celular, con un panel propio para cada negocio.',
    how: '[Completar: cómo surgió el proyecto y qué necesidad tenía el cliente.]',
    what: [
      'Gestión de stock y ventas desde el celular.',
      'Panel propio para cada negocio.',
      'Funciona como app instalable (PWA).',
    ],
    role: '[Completar: rol y alcance del trabajo.]',
    decisions: [
      {
        title: '[Completar: decisión técnica]',
        text: '[Completar: por qué y qué impacto tuvo.]',
      },
    ],
    results: ['[Completar: resultados o métricas]'],
    next: ['[Completar: próximos pasos]'],
    galleryCount: 3,
  },
  {
    slug: 'verda',
    name: 'Verda App',
    type: 'App',
    status: 'dev',
    statusLabel: 'en desarrollo',
    year: '2026',
    short: 'Proyecto en marcha para Verda. Detalle del caso próximamente.',
    stack: ['React'],
    liveUrl: 'https://verda.verdaclothing.com/',
    client: 'Verda',
    tagline: 'Proyecto en marcha para Verda. Detalle del caso próximamente.',
    how: '[Completar: cómo surgió el proyecto y qué necesidad tenía el cliente.]',
    what: ['[Completar: funcionalidades principales]'],
    role: '[Completar: rol y alcance del trabajo.]',
    decisions: [
      {
        title: '[Completar: decisión técnica]',
        text: '[Completar: por qué y qué impacto tuvo.]',
      },
    ],
    results: ['[Completar: resultados o métricas]'],
    next: ['[Completar: próximos pasos]'],
    galleryCount: 2,
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function getProjectIndex(slug: string) {
  return projects.findIndex((p) => p.slug === slug)
}
