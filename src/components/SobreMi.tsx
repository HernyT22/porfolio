import { site } from '../data/site'
import { DownloadIcon } from './Icons'
import WindowFrame from './WindowFrame'
import './SobreMi.css'

export default function SobreMi() {
  return (
    <section className="sobre-mi section" id="sobre-mi" aria-labelledby="sobre-mi-title" data-reveal>
      <div className="container sobre-mi__inner">
        <div className="sobre-mi__photo-col" data-reveal-item>
          <p className="kicker">03 — Sobre mí</p>
          <WindowFrame title="hernan — Foto" className="sobre-mi__window">
            <div className="sobre-mi__photo">
              <img
                src="/media/sobremi/Retrato%20profesional%20con%20brazos%20cruzados.png"
                alt="Retrato profesional de Hernán Guevara"
                className="sobre-mi__photo-img"
                loading="lazy"
                decoding="async"
              />
            </div>
          </WindowFrame>
          <div className="sobre-mi__tags">
            <span className="chip">full time</span>
            <span className="chip">remoto</span>
            <span className="chip">presencial · Mendoza</span>
          </div>
        </div>

        <div className="sobre-mi__content" data-reveal-item>
          <p className="sobre-mi__eyebrow">Desarrollador full stack</p>
          <h2 className="sobre-mi__name" id="sobre-mi-title">{site.name}</h2>
          <div className="sobre-mi__bio">
            <p>
              <strong className="sobre-mi__degree">Técnico Superior en Programación</strong> y desarrollador full stack freelance. Me encargo de todo
              el ciclo: relevo el negocio, diseño la solución, la construyo y la mantengo en producción.
              Trabajo con React, TypeScript, Node y Python, y uso IA (Claude Code) como herramienta,
              manteniendo el control de la arquitectura y revisando cada cambio.
            </p>
            <p>
              Desde chico me llamó la atención la computadora. A los 17 arranqué en Coderhouse, después
              la Tecnicatura en Teclab, y hoy construyo software para negocios reales. Mi próximo
              objetivo es la ingeniería.
            </p>
          </div>
          <a
            className="btn btn--ghost sobre-mi__cv"
            href={site.cvPath}
            download="CV_Hernan_Guevara.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <DownloadIcon size={18} />
            <span>Descargar CV</span>
          </a>
        </div>
      </div>
    </section>
  )
}
