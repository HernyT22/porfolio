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
  learned?: string[]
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
      'Sitio, panel y API con buscador por ubicación y precios en doble moneda. Bots que cargan y editan propiedades en varios portales.',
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
        items: ['Playwright', 'Proxies residenciales', 'Cola de trabajos', 'Zonaprop API', 'Inmoup API', 'Argenprop'],
      },
      { title: 'Infra / DevOps', items: ['VPS Ubuntu', 'Nginx', 'Certbot', 'GitHub Actions', 'PM2', 'systemd'] },
    ],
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
      'Infraestructura propia en un VPS Linux, con automatizaciones en Playwright que usan proxies residenciales.',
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
    learned: [
      'Con Zelta aprendí DevOps, deploy y operación de servidores: desde configurar el VPS hasta mantenerlo estable en producción.',
      'También aprendí a automatizar a escala: bots que trabajan solos, con colas de trabajos y proxies residenciales.',
    ],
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
