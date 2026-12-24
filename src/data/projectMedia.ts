export type MediaShot = { file: string; caption: string; alt: Record<'desktop' | 'mobile', string> }
export type MediaTab = {
  id: string
  label: string
  videoCaption: string
  /** nombre del video (por defecto demo.mp4) */
  videoFile?: string
  /** false: el texto del video queda solo como aria-label */
  showVideoCaption?: boolean
  /** columnas de capturas en desktop (por defecto 3) */
  columns?: 2
  /** muestra los epígrafes visibles (el texto igual se usa como aria-label) */
  showCaptions: boolean
  shots: MediaShot[]
}
export type ProjectMedia = {
  slug: string
  liveUrl: string
  liveTitle: string
  card: { poster: string; video: string; alt: string }
  /** medias sin carpeta por pestaña: proyectos/{slug}/{vista}/{archivo} */
  flat?: boolean
  /** imagen que reemplaza al iframe si el sitio no carga */
  fallback?: { src: string; alt: string }
  tabs: MediaTab[]
}

export const mediaPath = (slug: string, tab: string, view: string, file: string) =>
  `/media/proyectos/${slug}/${tab}/${view}/${file}`

const flatPath = (slug: string, view: string, file: string) => `/media/proyectos/${slug}/${view}/${file}`

export const tabPath = (media: ProjectMedia, tab: string, view: string, file: string) =>
  media.flat ? flatPath(media.slug, view, file) : mediaPath(media.slug, tab, view, file)

const card = (slug: string, alt: string) => ({
  poster: mediaPath(slug, 'web', 'desktop', 'portada.webp'),
  video: mediaPath(slug, 'web', 'desktop', 'demo.mp4'),
  alt,
})

const zeltaTabs: MediaTab[] = [
  {
    id: 'web',
    label: 'Web',
    showCaptions: false,
    videoCaption: 'Recorrido por el sitio público de Zelta: buscador, destacados y ficha de propiedad.',
    shots: [
      {
        file: 'portada.webp',
        caption: 'Portada con el buscador por ubicación',
        alt: {
          desktop: 'Portada del sitio de Zelta en escritorio, con el buscador de propiedades por ubicación',
          mobile: 'Portada del sitio de Zelta en celular, con el buscador de propiedades por ubicación',
        },
      },
      {
        file: 'destacados.webp',
        caption: 'Propiedades destacadas con precio en doble moneda',
        alt: {
          desktop: 'Sección de propiedades destacadas del sitio de Zelta en escritorio, con precios en pesos y dólares',
          mobile: 'Sección de propiedades destacadas del sitio de Zelta en celular, con precios en pesos y dólares',
        },
      },
      {
        file: 'ficha.webp',
        caption: 'Ficha completa de una propiedad',
        alt: {
          desktop: 'Ficha de una propiedad en el sitio de Zelta en escritorio, con fotos, detalles y ubicación',
          mobile: 'Ficha de una propiedad en el sitio de Zelta en celular, con fotos, detalles y ubicación',
        },
      },
    ],
  },
  {
    id: 'pwa',
    label: 'App',
    showCaptions: false,
    videoCaption:
      'Recorrido por la App de gestión: login, fichas, filtro por ID, administración, edición y notificaciones de las automatizaciones.',
    shots: [
      {
        file: 'portada.webp',
        caption: 'Listado de fichas con filtro por ID',
        alt: {
          desktop: 'Pantalla principal de la app de gestión de Zelta en escritorio, con el listado de fichas y datos personales difuminados',
          mobile: 'Pantalla principal de la app de gestión de Zelta en celular, con el listado de fichas y datos personales difuminados',
        },
      },
      {
        file: 'edicion.webp',
        caption: 'Edición de una propiedad desde el panel',
        alt: {
          desktop: 'Formulario de edición de una propiedad en la app de Zelta en escritorio, con datos personales difuminados',
          mobile: 'Formulario de edición de una propiedad en la app de Zelta en celular, con datos personales difuminados',
        },
      },
      {
        file: 'automatizaciones.webp',
        caption: 'Notificaciones de las automatizaciones al guardar',
        alt: {
          desktop: 'Notificaciones de las automatizaciones al guardar un cambio en la app de Zelta, en escritorio',
          mobile: 'Notificaciones de las automatizaciones al guardar un cambio en la app de Zelta, en celular',
        },
      },
    ],
  },
]

const kinexsportTabs: MediaTab[] = [
  {
    id: 'web',
    label: 'Tienda',
    showCaptions: false,
    videoCaption: 'Recorrido por la tienda de Kinexsport: portada, catálogo, ficha de producto y carrito.',
    shots: [
      {
        file: 'portada.webp',
        caption: 'Portada de la tienda',
        alt: {
          desktop: 'Portada de la tienda online de Kinexsport, en escritorio',
          mobile: 'Portada de la tienda online de Kinexsport, en celular',
        },
      },
      {
        file: 'catalogo.webp',
        caption: 'Catálogo con categorías y precios',
        alt: {
          desktop: 'Catálogo de Kinexsport con categorías, precios y descuentos, en escritorio',
          mobile: 'Catálogo de Kinexsport con categorías, precios y descuentos, en celular',
        },
      },
      {
        file: 'ficha.webp',
        caption: 'Ficha de producto con variantes',
        alt: {
          desktop: 'Ficha de un producto de Kinexsport con variantes, cuotas y botón de agregar al carrito, en escritorio',
          mobile: 'Ficha de un producto de Kinexsport con variantes, cuotas y botón de agregar al carrito, en celular',
        },
      },
    ],
  },
  {
    id: 'mayorista',
    label: 'Mayorista',
    showCaptions: false,
    videoCaption:
      'Recorrido por el catálogo mayorista de Kinexsport: búsqueda, variantes, armado del pedido y resumen para enviarlo por WhatsApp.',
    shots: [
      {
        file: 'portada.webp',
        caption: 'Catálogo con precios mayoristas',
        alt: {
          desktop: 'Catálogo mayorista de Kinexsport con precios, stock y compra mínima, en escritorio',
          mobile: 'Catálogo mayorista de Kinexsport con precios, stock y compra mínima, en celular',
        },
      },
      {
        file: 'producto.webp',
        caption: 'Variante sumada al pedido',
        alt: {
          desktop: 'Variantes de un producto en el catálogo mayorista de Kinexsport, con una sumada al pedido, en escritorio',
          mobile: 'Variantes de un producto en el catálogo mayorista de Kinexsport, con una sumada al pedido, en celular',
        },
      },
      {
        file: 'pedido.webp',
        caption: 'Resumen del pedido antes de enviarlo',
        alt: {
          desktop: 'Resumen de un pedido mayorista de Kinexsport con el botón para enviarlo por WhatsApp, en escritorio',
          mobile: 'Resumen de un pedido mayorista de Kinexsport con el botón para enviarlo por WhatsApp, en celular',
        },
      },
    ],
  },
  {
    id: 'admin',
    label: 'Admin',
    showCaptions: false,
    videoCaption:
      'Recorrido por el panel de Kinexsport: login, productos, edición y alta, pedidos y reseñas. Los datos sensibles están difuminados.',
    shots: [
      {
        file: 'portada.webp',
        caption: 'Listado de productos',
        alt: {
          desktop: 'Panel de Kinexsport con el listado de productos, precios y stock, en escritorio',
          mobile: 'Panel de Kinexsport con el listado de productos, precios y stock, en celular',
        },
      },
      {
        file: 'edicion.webp',
        caption: 'Edición de un producto',
        alt: {
          desktop: 'Formulario de edición de un producto en el panel de Kinexsport, con datos sensibles difuminados, en escritorio',
          mobile: 'Formulario de edición de un producto en el panel de Kinexsport, con datos sensibles difuminados, en celular',
        },
      },
      {
        file: 'detalle-pedido.webp',
        caption: 'Detalle de un pedido',
        alt: {
          desktop: 'Detalle de un pedido en el panel de Kinexsport, con los datos del comprador difuminados, en escritorio',
          mobile: 'Detalle de un pedido en el panel de Kinexsport, con los datos del comprador difuminados, en celular',
        },
      },
    ],
  },
]

const coneccarTabs: MediaTab[] = [
  {
    id: 'recorrido',
    label: 'Recorrido',
    showCaptions: false,
    showVideoCaption: false,
    columns: 2,
    videoFile: 'recorrido.mp4',
    videoCaption: 'Recorrido por el sitio de ConecCar Rent',
    shots: [
      {
        file: 'portada.webp',
        caption: 'Portada',
        alt: {
          desktop: 'Portada del sitio de ConecCar Rent con el título de alquiler de autos en Mendoza, en escritorio',
          mobile: 'Portada del sitio de ConecCar Rent con el título de alquiler de autos en Mendoza, en celular',
        },
      },
      {
        file: 'destinos.webp',
        caption: 'Destinos',
        alt: {
          desktop: 'Sección de destinos de Mendoza en el sitio de ConecCar Rent, en escritorio',
          mobile: 'Sección de destinos de Mendoza en el sitio de ConecCar Rent, en celular',
        },
      },
      {
        file: 'contacto.webp',
        caption: 'Contacto',
        alt: {
          desktop: 'Sección de contacto de ConecCar Rent con formulario para pedir un llamado, en escritorio',
          mobile: 'Sección de contacto de ConecCar Rent con formulario para pedir un llamado, en celular',
        },
      },
      {
        file: 'ayuda.webp',
        caption: 'Centro de ayuda',
        alt: {
          desktop: 'Centro de ayuda de ConecCar Rent con información sobre el seguro, en escritorio',
          mobile: 'Centro de ayuda de ConecCar Rent con información sobre el seguro, en celular',
        },
      },
    ],
  },
  {
    id: 'flota',
    label: 'Flota',
    showCaptions: false,
    showVideoCaption: false,
    columns: 2,
    videoFile: 'flota.mp4',
    videoCaption: 'Recorrido por la flota de ConecCar Rent',
    shots: [
      {
        file: 'flota.webp',
        caption: 'Flota',
        alt: {
          desktop: 'Flota de ConecCar Rent con buscador, filtros por categoría y orden por precio, en escritorio',
          mobile: 'Flota de ConecCar Rent con buscador, filtros por categoría y orden por precio, en celular',
        },
      },
      {
        file: 'ficha.webp',
        caption: 'Ficha de vehículo',
        alt: {
          desktop: 'Ficha de un vehículo de ConecCar Rent con fotos y características, en escritorio',
          mobile: 'Ficha de un vehículo de ConecCar Rent con fotos y características, en celular',
        },
      },
    ],
  },
  {
    id: 'idiomas',
    label: 'Idiomas',
    showCaptions: false,
    showVideoCaption: false,
    columns: 2,
    videoFile: 'idiomas.mp4',
    videoCaption: 'Cambio de idioma en el sitio de ConecCar Rent',
    shots: [
      {
        file: 'idioma-en.webp',
        caption: 'Sitio en inglés',
        alt: {
          desktop: 'Portada del sitio de ConecCar Rent en inglés, en escritorio',
          mobile: 'Portada del sitio de ConecCar Rent en inglés, en celular',
        },
      },
      {
        file: 'idioma-pt.webp',
        caption: 'Sitio en portugués',
        alt: {
          desktop: 'Portada del sitio de ConecCar Rent en portugués, en escritorio',
          mobile: 'Portada del sitio de ConecCar Rent en portugués, en celular',
        },
      },
    ],
  },
]

export const projectMedia: Record<string, ProjectMedia | undefined> = {
  zelta: {
    slug: 'zelta',
    liveUrl: 'https://web.zeltainmobiliaria.com',
    liveTitle: 'Web de Zelta Inmobiliaria en vivo',
    card: card('zelta', 'Portada del sitio web de Zelta Inmobiliaria con el buscador de propiedades'),
    tabs: zeltaTabs,
  },
  kinexsport: {
    slug: 'kinexsport',
    liveUrl: 'https://kinexsportmdz.com',
    liveTitle: 'Tienda de Kinexsport en vivo',
    card: card('kinexsport', 'Portada de la tienda online de Kinexsport'),
    tabs: kinexsportTabs,
  },
  coneccar: {
    slug: 'coneccar',
    liveUrl: 'https://coneccar-rent.com/',
    liveTitle: 'Web de ConecCar Rent en vivo',
    card: {
      poster: flatPath('coneccar', 'desktop', 'portada.webp'),
      video: flatPath('coneccar', 'desktop', 'recorrido.mp4'),
      alt: 'Portada del sitio web de ConecCar Rent',
    },
    flat: true,
    fallback: {
      src: flatPath('coneccar', 'desktop', 'portada.webp'),
      alt: 'Portada del sitio web de ConecCar Rent',
    },
    tabs: coneccarTabs,
  },
}
