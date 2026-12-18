export type Project = {
  slug: string
  name: string
  type: string
  status: 'active' | 'dev'
  statusLabel: string
  year: string
  short: string
  stack: string[]
  liveUrl?: string
  repoUrl?: string
  client: string
  tagline: string
  how: string
  what: string[]
  role: string
  decisions: { title: string; text: string }[]
  results: string[]
  next: string[]
  galleryCount: number
}

export const projects: Project[] = [
  {
    slug: 'zelta',
    name: 'Zelta',
    type: 'Gestión + Web + Automatizaciones',
    status: 'active',
    statusLabel: 'activo',
    year: '2022 — actualidad',
    short:
      'Sitio, panel y API con buscador por ubicación y precios en doble moneda. Bots que cargan y editan propiedades en varios portales.',
    stack: ['React', 'TypeScript', 'Node.js', 'MySQL', 'FastAPI'],
    liveUrl: 'https://web.zeltainmobiliaria.com/',
    client: 'Zelta Inmobiliaria',
    tagline:
      'Plataforma de gestión, sitio público y bots que publican las propiedades solos en todos los portales.',
    how: 'Zelta cargaba cada propiedad a mano en varios portales inmobiliarios, repitiendo el mismo trabajo una y otra vez y perdiendo horas. Necesitaban un solo lugar para gestionar todo y que la publicación se hiciera sola.',
    what: [
      'Sitio público con buscador por ubicación y precios en doble moneda.',
      'Panel de administración para cargar y gestionar cada propiedad desde un solo lugar.',
      'API propia que conecta el panel, el sitio y las automatizaciones.',
      'Bots que cargan y editan las propiedades en varios portales automáticamente.',
    ],
    role: 'Diseñé y construí todo el sistema de punta a punta: frontend, backend, base de datos, las automatizaciones y el despliegue en servidor. Relevé el proceso con el cliente y lo mantengo en producción.',
    decisions: [
      {
        title: 'Bots con FastAPI + Playwright',
        text: 'Automatizan la carga y edición en los portales sin intervención manual.',
      },
      {
        title: 'Consumo de proxy optimizado',
        text: 'Bajé el consumo de cientos de MB a ~16 MB por trabajo, reduciendo costos.',
      },
      {
        title: 'Despliegue propio en VPS',
        text: 'Ubuntu con nginx, SSL, PM2 y systemd para que corra estable 24/7.',
      },
    ],
    results: [
      'La publicación en portales pasó de manual a automática.',
      'Consumo de proxy reducido ~95%.',
      '[Completar: otros resultados o métricas]',
    ],
    next: ['[Completar: qué falta hoy o qué se viene]'],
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
    stack: ['React', 'Vite', 'Supabase', 'Nave'],
    liveUrl: 'https://kinexsportmdz.com/',
    client: 'Kinexsport',
    tagline:
      'Tienda online full stack con panel de administración, pagos y facturación integrada.',
    how: '[Completar: cómo surgió el proyecto y qué necesidad tenía el cliente.]',
    what: [
      'Tienda online con catálogo, variantes de producto y descuentos.',
      'Panel de administración para gestionar productos, pedidos y stock.',
      'Pagos integrados con Nave.',
      'Facturación electrónica con AFIP.',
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
    slug: 'coneccar',
    name: 'ConecCar',
    type: 'Web corporativa',
    status: 'active',
    statusLabel: 'activo',
    year: '2024',
    short:
      'Sitio multilenguaje (ES/EN/PT) para alquiler de autos en Mendoza, con SEO local.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    liveUrl: 'https://coneccar-rent.com/',
    client: 'ConecCar.rent',
    tagline:
      'Sitio corporativo multilenguaje para alquiler de autos en Mendoza, pensado para posicionar en buscadores.',
    how: '[Completar: cómo surgió el proyecto y qué necesidad tenía el cliente.]',
    what: [
      'Sitio multilenguaje en español, inglés y portugués.',
      'Estructura pensada para SEO local en Mendoza.',
      'Diseño claro orientado a la consulta y reserva.',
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
