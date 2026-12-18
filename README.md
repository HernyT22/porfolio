# Porfolio — Hernán Guevara

Sitio porfolio personal (español, modo oscuro) construido con Vite + React + TypeScript.

## Requisitos

- Node.js 18+ (recomendado 20+)
- npm

## Comandos

```bash
npm install        # instala dependencias
npm run dev        # servidor de desarrollo
npm run build      # build de producción (salida en /dist)
npm run preview    # sirve el build localmente
```

## Estructura

- `src/data/` — contenido editable (proyectos, testimonios, stack, educación, datos del sitio).
- `src/components/` — componentes de la UI.
- `src/pages/` — páginas (`Home` y `CasePage` para `/proyecto/:slug`).
- `src/styles/` — tokens y estilos globales.
- `public/media/logos/` — logos de empresas.
- `public/media/proyectos/{slug}/` — capturas/videos de cada proyecto (placeholders por ahora).
- `public/media/hero/` y `public/media/sobremi/` — medias del hero y "Sobre mí" (placeholders).
- `public/cv/CV_Hernan_Guevara_Full_Stack_web.pdf` — CV publicado en el sitio.

El contenido que falta completar está listado en `PENDIENTES.md`.

## Deploy en Vercel

1. Subí el repo a GitHub.
2. En [vercel.com](https://vercel.com) → **Add New Project** → importá el repo.
3. Configuración (Vercel la detecta sola):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy.

El archivo `vercel.json` incluye un rewrite SPA (`/(.*) → /index.html`) para que las rutas de React Router (por ejemplo `/proyecto/zelta`) funcionen al recargar en producción.

## Notas

- Sitio solo en modo oscuro, sin selector de tema.
- Sin Tailwind ni librerías de UI; estilos en CSS plano con variables.
- Fuentes: Ubuntu y Ubuntu Mono (Google Fonts).
