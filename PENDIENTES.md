# Pendientes

Cosas que quedaron con placeholder o que el dueño debe completar.

## Medias (colocar archivos reales)
- `public/media/hero/` — mockup o video del hero (NO usar foto personal de Hernán).
- `public/media/proyectos/zelta/` — portada + galería (capturas/videos).
- `public/media/proyectos/kinexsport/` — portada + galería.
- `public/media/proyectos/coneccar/` — portada + galería.
- `public/media/proyectos/movi/` — portada + galería.
- `public/media/proyectos/verda/` — portada + galería.

Mientras no haya archivos, el sitio muestra placeholders grises con la etiqueta correspondiente.

## Contenido / datos a confirmar
- **LinkedIn:** confirmar la URL real del perfil. Actualmente apunta a `https://www.linkedin.com/in/hernan-guevara` (placeholder) en `src/data/site.ts`.
- **URL en vivo de Zelta:** confirmar que la URL pública sea `https://web.zeltainmobiliaria.com/` (`liveUrl` en `src/data/projects.ts`).
- **Testimonios:** reemplazar el texto lorem ipsum por testimonios reales en `src/data/testimonials.ts`.
- **Casos de proyecto (Kinexsport, ConecCar, Movi, Verda):** completar en `src/data/projects.ts` los campos marcados como `[Completar]` (cómo surgió, rol, decisiones técnicas, resultados, próximos pasos).
- **Caso Zelta:** completar "otros resultados o métricas" y "qué falta hoy o qué se viene".
- **Repositorios:** agregar `repoUrl` en `src/data/projects.ts` si se quiere mostrar el botón de repositorio en algún caso.

## Íconos de tecnologías (simple-icons)
Mapa en `src/data/techIcons.ts`. Estas tecnologías no tienen ícono en simple-icons: los chips de proyectos/casos se muestran solo con texto, y la sección Stack mantiene su ícono de respaldo (favicon/devicon) donde lo tenía.
- Integraciones: AFIP SDK, Nave, Narvent, Inmoup API, Georef API.
- Lenguajes y herramientas: Java (CSS y el resto sí tienen), AWS, VS Code, Playwright / Playwright Test, Decodo, LLMs, SSH con llaves.
- Falta decidir si se agregan íconos propios (SVG en `public/`) para las integraciones que se muestran en los casos (p. ej. Nave en Kinexsport).

### Stack de Zelta (sin ícono en simple-icons → chip solo texto)
Zustand, Multer, Playwright, Proxies residenciales, Cola de trabajos, Zonaprop API, Inmoup API, Argenprop.
- PM2 y systemd salen del texto previo del caso, no se encontraron en el repo `Zelta-App` (el deploy corre un script `deploy` por SSH desde GitHub Actions). Confirmar que siguen en uso.
