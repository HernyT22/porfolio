export type ZeltaShot = { file: string; caption: string; alt: Record<'desktop' | 'mobile', string> }
export type ZeltaTab = {
  id: 'web' | 'pwa'
  label: string
  videoCaption: string
  /** muestra los epígrafes visibles (el texto igual se usa como aria-label) */
  showCaptions: boolean
  shots: ZeltaShot[]
}

const base = '/media/proyectos/zelta'
export const zeltaPath = (tab: string, view: string, file: string) => `${base}/${tab}/${view}/${file}`

export const zeltaCard = {
  poster: zeltaPath('web', 'desktop', 'portada.webp'),
  video: zeltaPath('web', 'desktop', 'demo.mp4'),
  alt: 'Portada del sitio web de Zelta Inmobiliaria con el buscador de propiedades',
}

export const zeltaTabs: ZeltaTab[] = [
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
