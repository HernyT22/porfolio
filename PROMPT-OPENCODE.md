# Prompt para OpenCode — Porfolio de Hernán Guevara (Vite + Vercel)

Sos un desarrollador senior. Tenés que construir, de principio a fin y **sin frenar a pedir confirmación**, el sitio porfolio personal de Hernán Guevara en un **repositorio vacío**. Tomá todas las decisiones de implementación vos mismo siguiendo esta especificación. No dejes TODOs a medias: cada página tiene que compilar y verse terminada. Al final dejá el proyecto listo para deploy en Vercel.

---

## 1. Stack y setup

- **Vite + React + TypeScript**. Solo frontend, sin backend.
- **React Router** (`react-router-dom`) para las páginas de proyecto individuales.
- Estilos con **CSS plano** usando **variables CSS** (custom properties) en `:root`. No uses Tailwind ni librerías de UI. Un solo archivo de tokens + CSS por componente (CSS Modules o un `global.css` bien organizado, a tu criterio).
- **Solo modo oscuro.** No implementes selector claro/oscuro ni lógica de tema. Un único tema fijo.
- Fuentes: **Ubuntu** y **Ubuntu Mono** desde Google Fonts.
- Preparar para **deploy en Vercel**: incluir `vercel.json` con rewrite SPA (todas las rutas a `/index.html`) para que las rutas de React Router funcionen en producción.
- Dejá un `README.md` con los comandos (`npm install`, `npm run dev`, `npm run build`) y cómo deployar en Vercel.
- El sitio es en **español**. `<html lang="es">`.

## 2. Estructura de carpetas sugerida

```
/public/media/          → acá van las medias (ver sección Medias)
/src/
  main.tsx, App.tsx (router)
  styles/tokens.css, global.css
  data/           → projects.ts, testimonials.ts, stack.ts, education.ts
  components/     → TopBar, Hero, Empresas, DosCaminos, ProjectCard, Proyectos,
                    Testimonios, SobreMi, Stack, Educacion, Contacto, Footer, Window
  pages/          → Home.tsx, CasePage.tsx (/proyecto/:slug)
```

Separá el **contenido** (textos, datos) en `src/data/*` para que sea fácil de editar.

## 3. Medias

En el ZIP que acompaña este prompt vienen los **logos de empresas** (PNG transparente, para fondo oscuro). Copialos a `public/media/logos/`:
`zelta.png`, `kinexsport.png`, `coneccar.png`, `movi.png`, `verda.png`.

El **CV en PDF** lo provee el dueño aparte: cuando esté, va en `public/cv/CV_Hernan_Guevara.pdf` y todos los botones "Descargar CV" deben apuntar ahí (`/cv/CV_Hernan_Guevara.pdf`, `download`). Hasta tener el archivo, dejá el link apuntando a esa ruta.

Para el resto de medias (portadas de proyecto, galerías, mockup del hero, foto de "Sobre mí"), **todavía no hay archivos**. Dejá slots con un placeholder: un recuadro gris (`--surface2`) con una etiqueta en Ubuntu Mono ("captura / video", "captura 1", etc.) y un ícono play en SVG. Usá `aspect-ratio` para reservar el espacio. Creá las carpetas `public/media/proyectos/{slug}/`, `public/media/hero/`, `public/media/sobremi/` vacías. **No uses ninguna foto personal de Hernán** (se va a definir otra foto aparte): en "Sobre mí" dejá un placeholder cuadrado.

## 4. Estética: Ubuntu / GNOME (reglas duras)

- **Paleta oscura fija** — definí estas variables en `:root`:
  ```
  --bg:#0B0C0E; --band:#101114; --surface:#121317; --surface2:#16181D;
  --line:#20222A; --line2:#2A2D36;
  --text:#ECEDEF; --muted:#AEB3BD; --muted2:#8B909A; --faint:#5C616B;
  --accent:#3D7BFF; --accentInk:#0B0C0E; --orange:#E95420; --chipbd:#23262E;
  ```
- **Barra superior tipo GNOME**: sticky arriba, fondo `#000000`, siempre negra. A la izquierda un punto naranja (#E95420) + `hernan.dev` en Ubuntu Mono bold. Nav a la derecha (Proyectos, Sobre mí, Stack, Contacto) + botón CV con borde.
- **Ventanas estilo GNOME**: tarjetas y mockups con una "title bar" (`winbar`): título en Ubuntu Mono, y a la **derecha** tres controles circulares; el de cerrar es **naranja #E95420**. Bordes redondeados 12–14px, borde `--line2`.
- **Hero con terminal**: una ventana cuyo cuerpo es un terminal color **aubergine #300A24**, con prompt verde (`hernan@dev`), path celeste (`~`), y un cursor `▮` que parpadea (keyframes blink). La title bar del terminal va en tono vino (#241019).
- **Sin degradados.** Nada de `linear-gradient` decorativos. Colores planos.
- **Sin líneas separadoras finas entre secciones.** Para separar secciones alterná fondo `--bg` y `--band`. (Las líneas `--line` sí se usan DENTRO de componentes: filas del stack, bordes de tarjetas.)
- **Íconos**: SVG inline con trazo (stroke), nunca emojis.
- **Secciones numeradas**: cada sección mayor lleva un "kicker" en Ubuntu Mono, color `--accent`, mayúsculas con letter-spacing, tipo `01 — PROYECTOS`.
- Animaciones sutiles: cards que suben 4px en hover, flechas que se desplazan, logos que pasan de grayscale a color en hover. Nada exagerado.
- Tamaño base 17px, line-height ~1.55, `text-wrap: balance` en títulos y `pretty` en párrafos.

## 5. Páginas y secciones

### Home (`/`) — en este orden:

**1. Barra superior** (descrita arriba).

**2. Hero**
- Etiqueta con punto verde: `Disponible · full time · remoto · Mendoza, AR` (Ubuntu Mono).
- Título H1 grande: **"Entiendo tu negocio y lo convierto en software."**
- Párrafo: "Desarrollador full stack. Relevo el nicho y los procesos de cada cliente y construyo apps, webs, automatizaciones y agentes de IA que resuelven problemas reales."
- Botones: **Ver proyectos** (fondo `--accent`) y **Descargar CV** (borde).
- A la derecha, la **ventana-terminal** con este contenido:
  ```
  hernan@dev:~$ whoami
  Hernán Guevara · desarrollador full stack
  hernan@dev:~$ cat stack.txt
  React · Node · Python · Vite · FastAPI
  hernan@dev:~$ ./desplegar.sh
  ✓ en producción
  hernan@dev:~$ ▮
  ```
- Debajo, chips en Ubuntu Mono: `apps`, `webs`, `automatizaciones`, `agentes de IA`, `APIs`, `bases de datos`, `VPS`, `diseño`.

**3. Empresas** (fondo `--band`)
- Kicker centrado `CON QUIÉNES TRABAJÉ`.
- Fila de logos: zelta, kinexsport, coneccar, movi, verda. ~44px alto, grayscale leve que se quita al hover.

**4. Dos caminos** (dos tarjetas, sin etiquetas directas de público):
- Tarjeta A: **"¿Tenés un proyecto en mente?"** — "Relevo tu negocio y construyo la solución a medida: sistema de gestión, tienda, web o la automatización que te libera tiempo." → link "Ver los casos →".
- Tarjeta B: **"¿Sumás un dev a tu equipo?"** — "Sumo a tu equipo en front, back, infraestructura y automatización. Mirá mi stack completo y descargá el CV." → link "Descargar CV →".

**5. Proyectos** (`01 — PROYECTOS`, título "Casos en los que trabajé")
- Grilla de tarjetas (todas iguales, sin destacados). Cada `ProjectCard`:
  - Portada 16:10 con winbar ("{nombre} — Archivos") y placeholder "captura / video".
  - Nombre, tipo (subtítulo gris), descripción corta.
  - Chips de stack (Ubuntu Mono).
  - Pie: "Ver caso →" (link a `/proyecto/:slug`) + ícono de link externo para el sitio en vivo.
- Datos (en `src/data/projects.ts`): ver sección 6.

**6. Testimonios** (`02 — TESTIMONIOS`, fondo `--band`, **carrusel** horizontal con scroll-snap, "deslizá →")
- Cada tarjeta: comilla naranja grande, cita (lorem ipsum por ahora), y pie con avatar circular (inicial del nombre sobre `--surface2`, texto `--accent`), nombre y empresa. **Sin estrellas.**
- Datos: Luis Lucero — Kinexsport · Natalia Lepez — ConecCar.rent · Gerardo Zelada — Zelta Inmobiliaria · Jonathan Manjon — Movi App · Matias Fretes — Verda App. (Respetá la ortografía exacta de los nombres: "Lepez", "Manjon", "Matias", sin tildes.)
- Texto placeholder para todos: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Trabajó con dedicación y entendió lo que mi negocio necesitaba."

**7. Sobre mí** (`03 — SOBRE MÍ`)
- A la izquierda: ventana con la foto (placeholder cuadrado, NO foto personal) + chips `full time`, `remoto`, `presencial · Mendoza`.
- A la derecha: H2 "Hernán Guevara" + dos párrafos:
  1. "Técnico Superior en Programación y desarrollador full stack freelance. Me encargo de todo el ciclo: relevo el negocio, diseño la solución, la construyo y la mantengo en producción. Trabajo con React, TypeScript, Node y Python, y uso IA (Claude Code) como herramienta, manteniendo el control de la arquitectura y revisando cada cambio."
  2. "Desde chico me llamó la atención la computadora. A los 17 arranqué en Coderhouse, después la Tecnicatura en Teclab, y hoy construyo software para negocios reales. Mi próximo objetivo es la ingeniería."
- Botón "Descargar CV".

**8. Stack** (`04 — STACK`, fondo `--band`, título "De la idea a producción")
- Formato **compacto**: una fila por categoría. A la izquierda el nombre de la categoría (Ubuntu Mono bold) con un cuadradito de color; a la derecha los chips, cada chip con un puntito del color de la categoría. Filas separadas por borde `--line`.
- Datos: ver sección 6. Nota al pie en Ubuntu Mono: "# en el sitio final cada chip lleva su logo oficial (Simple Icons / Devicon)". **Importante:** si agregás logos reales de herramientas, que sean a color (no en gris).

**9. Educación** (`05 — EDUCACIÓN`, título "Formación")
- Título "Técnico Superior en Programación" — "Tec Lab · 2023–2025".
- Certificaciones:
  - Auxiliar en Programación — Tec Lab (2024)
  - freeCodeCamp — Responsive Web Design · JS Algorithms & Data Structures · Quality Assurance · Information Security (2025)
  - Coderhouse — JavaScript Developer · Junior Web Developer (2023)
- Idiomas: "Español (nativo) · Inglés básico — lectura e interpretación de documentación técnica".

**10. Contacto** (`06 — CONTACTO`, fondo `--accent` azul, texto blanco)
- H2 "¿Tenés un proyecto? Hablemos." + "Full time, remoto y presencial en Mendoza, AR. Contame qué necesitás y lo armamos."
- Lista de enlaces (cajas semitransparentes sobre el azul): **Email** `hernangguevara.8@gmail.com`, **LinkedIn** `/hernan-guevara` (PLACEHOLDER — dejar el link a completar), **GitHub** `/HernyT22` → `https://github.com/HernyT22`, y botón **Descargar CV**.
- **NUNCA** mostrar número de teléfono. **NO** incluir Instagram.

**11. Footer** (fondo `--bg`, Ubuntu Mono): "© 2026 Hernán Guevara" · "Mendoza, Argentina".

### Página de proyecto (`/proyecto/:slug`) — estilo Ubuntu

Una sola plantilla reutilizable, alimentada por `src/data/projects.ts`. Secciones:
- **Barra superior** con "← Volver a proyectos" a la izquierda y `hernan.dev` a la derecha.
- **Encabezado**: chips de tipo y estado (● activo en verde), año, H1 con el nombre, bajada, botones "Ver sitio en vivo ↗" y "Repositorio".
- **Media principal**: ventana GNOME con slot 16:9 (placeholder "Captura o video principal del proyecto").
- **Cuerpo** (dos columnas en desktop; una sola en mobile) con bloques: `CÓMO SURGIÓ`, `QUÉ HACE` (lista), `MI ROL`, `DECISIONES TÉCNICAS` (tarjetas), `RESULTADOS` (lista), `LIMITACIONES ACTUALES / PRÓXIMOS PASOS`, `GALERÍA` (grilla de slots 4:3).
- **Ficha lateral** (sticky en desktop): Cliente, Tipo, Año, Stack (chips), botones Ver sitio / Repositorio.
- **CTA** azul "¿Querés algo así para tu negocio?" + "Hablemos".
- **Navegación entre casos**: "← Proyecto anterior" / "Proyecto siguiente →".

Implementá la plantilla completa y usá **Zelta** como caso cargado de ejemplo (datos abajo). Los demás proyectos pueden tener los campos técnicos con texto `[Completar]` donde falte info, pero la página tiene que renderizar bien igual.

## 6. Datos (cargar en `src/data/`)

### Proyectos (grilla + páginas). Campos: slug, nombre, tipo, estado, descripción corta, stack[].
1. **Zelta** — slug `zelta` — "Gestión + Web + Automatizaciones" — activo — "Sitio, panel y API con buscador por ubicación y precios en doble moneda. Bots que cargan y editan propiedades en varios portales." — stack: React, TypeScript, Node.js, MySQL, FastAPI.
2. **Kinexsport** — slug `kinexsport` — "Ecommerce" — activo — "Tienda full stack con panel, variantes y descuentos, pagos con Nave y facturación electrónica AFIP." — stack: React, Vite, Supabase, Nave.
3. **ConecCar** — slug `coneccar` — "Web corporativa" — activo — "Sitio multilenguaje (ES/EN/PT) para alquiler de autos en Mendoza, con SEO local." — stack: React, TypeScript, Tailwind.
4. **Movi App** — slug `movi` — "App web (PWA)" — en desarrollo — "Stock y ventas desde el celular, con un panel propio para cada negocio." — stack: React, Node.js, MySQL.
5. **Verda App** — slug `verda` — "App" — en desarrollo — "Proyecto en marcha para Verda. Detalle del caso próximamente." — stack: React.

### Caso Zelta (contenido completo de la página)
- Tipo: "Gestión + Web + Automatizaciones". Estado: activo. Año: "2022 — actualidad".
- Bajada: "Plataforma de gestión, sitio público y bots que publican las propiedades solos en todos los portales."
- CÓMO SURGIÓ: "Zelta cargaba cada propiedad a mano en varios portales inmobiliarios, repitiendo el mismo trabajo una y otra vez y perdiendo horas. Necesitaban un solo lugar para gestionar todo y que la publicación se hiciera sola."
- QUÉ HACE: Sitio público con buscador por ubicación y precios en doble moneda · Panel de administración para cargar y gestionar cada propiedad desde un solo lugar · API propia que conecta el panel, el sitio y las automatizaciones · Bots que cargan y editan las propiedades en varios portales automáticamente.
- MI ROL: "Diseñé y construí todo el sistema de punta a punta: frontend, backend, base de datos, las automatizaciones y el despliegue en servidor. Relevé el proceso con el cliente y lo mantengo en producción."
- DECISIONES TÉCNICAS (tarjetas): "Bots con FastAPI + Playwright" → "Automatizan la carga y edición en los portales sin intervención manual." · "Consumo de proxy optimizado" → "Bajé el consumo de cientos de MB a ~16 MB por trabajo, reduciendo costos." · "Despliegue propio en VPS" → "Ubuntu con nginx, SSL, PM2 y systemd para que corra estable 24/7."
- RESULTADOS: "La publicación en portales pasó de manual a automática." · "Consumo de proxy reducido ~95%." · "[Completar: otros resultados o métricas]".
- LIMITACIONES / PRÓXIMOS PASOS: "[Completar: qué falta hoy o qué se viene]".
- Ficha: Cliente "Zelta Inmobiliaria"; Stack: React, TypeScript, Node.js, MySQL, FastAPI, Playwright, VPS Ubuntu, nginx.

### Testimonios
Ver sección 6 del Home (nombres exactos, lorem ipsum, sin estrellas).

### Stack (14 bloques: titulo, colorAccent, chips[])
- Lenguajes `#3D7BFF`: JavaScript, TypeScript, Java, PHP, Python, SQL, HTML, CSS
- Frontend `#4F8CFF`: Vite, React, Next.js, Tailwind, react-i18next
- Backend `#2F6BE0`: Node.js, Express, FastAPI, PHP, REST, JWT, WebSockets
- Integraciones `#22B8A6`: AFIP SDK, Nave, Narvent, Inmoup API, Georef API, Google Analytics
- Bases de datos `#9B6CF0`: MySQL, PostgreSQL, Supabase, MongoDB
- Mobile `#2CB5D6`: PWA, Android Studio, Java
- DevOps e infraestructura `#2BA179`: VPS Ubuntu, Nginx, PM2, systemd, SSL, DNS, GitHub Actions, Git, Vercel, AWS, Hostinger
- Ciberseguridad `#E05B5B`: Auth y roles, bcrypt, Rate limiting, CORS/Helmet, Validación, Secretos, RLS Supabase, UFW, SSH con llaves, Fail2ban
- Automatización `#E07B3B`: Playwright, Puppeteer, Decodo
- Testing `#35D07F`: Playwright Test
- IA `#6C7BF0`: Claude Code, Agentes de IA, LLMs
- Diseño `#E062A8`: Figma, Claude Design, UI/UX
- Metodologías `#D0A23B`: Scrum, Kanban, Agile
- Herramientas `#8B909A`: VS Code, Postman, DBeaver

## 7. Responsive (obligatorio)

Todo el sitio debe verse bien en **mobile** (≤480px) y desktop. En mobile:
- Barra superior compacta (brand + CV, sin la nav completa; podés usar scroll o un menú simple).
- Hero a una sola columna, título ~38px, botones a ancho completo.
- Grillas de proyectos y stack a una sola columna.
- En la página de caso, la ficha lateral pasa a ser una tarjeta arriba (grilla de 2 columnas) y el cuerpo va a una columna.
- Testimonios siguen siendo carrusel horizontal.
Usá media queries, `clamp()` para tipografías y `flex-wrap`/`grid auto-fit`.

## 8. Accesibilidad y calidad
- HTML semántico (`header`, `nav`, `section`, `article`, `figure`, `footer`).
- `alt` en todas las imágenes, `aria-hidden` en íconos decorativos, foco visible.
- Sin errores de consola. `npm run build` tiene que pasar limpio.

## 9. Entregable
Dejá el repo compilando con `npm run dev` y `npm run build` sin errores, con `vercel.json` para SPA, el contenido separado en `src/data/`, y los logos ya ubicados en `public/media/logos/`. **Trabajá de corrido hasta terminar todas las páginas y componentes; no te detengas a pedir aprobación intermedia.**
