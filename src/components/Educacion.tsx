import { education } from '../data/education'
import './Educacion.css'

export default function Educacion() {
  return (
    <section className="educacion section" id="educacion" aria-labelledby="educacion-title" data-reveal>
      <div className="container">
        <div data-reveal-item>
          <p className="kicker">05 — Educación</p>
          <h2 className="section-title" id="educacion-title">Formación</h2>
        </div>

        <div className="educacion__grid">
          <div className="educacion__main">
            <article className="edu-card edu-card--degree" data-reveal-item>
              <p className="edu-card__label">Carrera</p>
              <h3 className="edu-card__degree-title">{education.degree.title}</h3>
              <p className="edu-card__meta">
                <span className="edu-card__place">{education.degree.place}</span>
                <span className="edu-card__sep" aria-hidden="true">·</span>
                <span className="edu-card__period">{education.degree.period}</span>
              </p>
            </article>

            <div className="educacion__block" data-reveal-item>
              <p className="edu-card__label">Certificaciones</p>
              <ul className="edu-certs">
                {education.certifications.map((c) => (
                  <li className="edu-certs__item" key={`${c.name}-${c.year}`}>
                    <div className="edu-certs__main">
                      <span className="edu-certs__name">{c.name}</span>
                      <span className="edu-certs__org">{c.org}</span>
                    </div>
                    <span className="edu-certs__year">{c.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="educacion__side" data-reveal-item>
            <div className="edu-card">
              <p className="edu-card__label">Idiomas</p>
              <p className="edu-card__text">{education.languages}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
