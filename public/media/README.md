# Medias del porfolio de Hernán Guevara

Assets listos para el diseño (estilo Ubuntu, solo modo oscuro).

## logos/ — logos de empresas (PNG transparente, pensados para fondo oscuro)
- `zelta.png` — Zelta Inmobiliaria (a color)
- `kinexsport.png` — Kinexsport (versión blanca)
- `coneccar.png` — ConecCar Rent (sin fondo)
- `movi.png` — Movi App (sin fondo)
- `verda.png` — Verda App (versión blanca)

Todos sin fondo. En el sitio se muestran en una fila ("Con quiénes trabajé"),
a ~34–44px de alto, con un leve grayscale que se quita al hover.

## Lo que FALTA y debe colocar el dueño (dejar placeholders por ahora)
El diseño reserva slots 16:9 / 4:3 para estos medios. Crear estas carpetas vacías
en `public/media/` y dejar un placeholder gris hasta tener el material real:

- `public/media/hero/` — mockup o video del hero (NO usar foto personal de Hernán)
- `public/media/sobremi/` — foto para "Sobre mí" (se definirá otra foto, no incluida aquí)
- `public/media/proyectos/zelta/` — portada + galería (capturas/videos)
- `public/media/proyectos/kinexsport/`
- `public/media/proyectos/coneccar/`
- `public/media/proyectos/movi/`
- `public/media/proyectos/verda/`

## Íconos
No se incluyen archivos de íconos: usar SVG inline con trazo (stroke), como en el
diseño. Para los logos del stack, usar Simple Icons / Devicon en el build final.
