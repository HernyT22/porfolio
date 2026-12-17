import './DosCaminos.css'

export default function DosCaminos() {
  return (
    <section className="doscaminos" aria-labelledby="doscaminos-title" data-reveal>
      <div className="doscaminos__inner container">
        <div className="doscaminos__intro" data-reveal-item>
          <p className="kicker">Cómo puedo ayudarte</p>
          <h2 className="section-title doscaminos__title" id="doscaminos-title">Dos formas de trabajar juntos</h2>
        </div>

        <div className="doscaminos__grid">
          <article className="doscaminos__card" data-reveal-item>
            <p className="doscaminos__num">01</p>
            <h3 className="doscaminos__card-title">Construyo tu producto</h3>
            <p className="doscaminos__card-text">
              Desde cero o sobre una base existente. Entiendo el negocio, relevo la necesidad y desarrollo
              tu app, web o automatización lista para producción.
            </p>
            <ul className="doscaminos__list">
              <li>Apps web y sistemas a medida</li>
              <li>Landing pages y sitios</li>
              <li>Automatizaciones y agentes de IA</li>
            </ul>
          </article>

          <article className="doscaminos__card" data-reveal-item>
            <p className="doscaminos__num">02</p>
            <h3 className="doscaminos__card-title">Me integro a tu equipo</h3>
            <p className="doscaminos__card-text">
              Sumo capacidad a un equipo existente. Código limpio, criterio propio, comunicación clara y
              autonomía desde el primer día.
            </p>
            <ul className="doscaminos__list">
              <li>Desarrollo full stack (React / Node / Python)</li>
              <li>Mantenimiento y mejoras</li>
              <li>Soporte a otros desarrolladores</li>
            </ul>
          </article>
        </div>

        <p className="doscaminos__close" data-reveal-item>
          <span className="doscaminos__close-marker" aria-hidden="true">
            &gt;_
          </span>
          <span>En ambos casos: me involucro en el problema, no solo en el código.</span>
        </p>
      </div>
    </section>
  )
}
