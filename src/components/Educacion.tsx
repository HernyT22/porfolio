import { education } from '../data/education'
import WindowFrame from './WindowFrame'
import './Educacion.css'

function CredentialCheck() {
  return (
    <svg className="edu-card__credential-icon" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <circle cx="9" cy="9" r="7" />
      <path d="m5.5 9 2.2 2.2 4.8-4.8" />
    </svg>
  )
}

export default function Educacion() {
  return (
    <section className="educacion section" id="educacion" aria-labelledby="educacion-title" data-reveal>
      <div className="container">
        <div data-reveal-item>
          <p className="kicker">05 — Educación</p>
          <h2 className="section-title" id="educacion-title">Formación</h2>
        </div>

        <div className="educacion__grid">
          {education.programs.map((program) => (
            <WindowFrame
              className="edu-window"
              title={`${program.institution.toLowerCase()} — educación`}
              key={program.key}
            >
              <article className="edu-card" data-reveal-item>
                <header className="edu-card__header">
                  <img
                    className={`edu-card__logo ${program.logoClass}`.trim()}
                    src={program.logo}
                    alt={program.logoAlt}
                    width="48"
                    height="48"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="edu-card__heading">
                    <h3 className="edu-card__title">{program.title}</h3>
                    <p className="edu-card__meta">
                      <span>{program.institution}</span>
                      <span className="edu-card__sep" aria-hidden="true">·</span>
                      <span className="edu-card__period">{program.period}</span>
                    </p>
                  </div>
                </header>

                <div className="edu-card__details">
                  <p className="edu-card__description">
                    <span className="edu-card__detail-label">Institución</span>
                    {program.institutionDescription}
                  </p>
                  <p className="edu-card__description">
                    <span className="edu-card__detail-label">Formación</span>
                    {program.formation}
                  </p>
                  <div className="edu-card__credentials">
                    <p className="edu-card__detail-label">{program.credentialsLabel}</p>
                    <ul className="edu-card__credential-list">
                      {program.credentials.map((credential) => (
                        <li
                          className="edu-card__credential"
                          data-reveal-item
                          key={`${credential.name}-${credential.year}`}
                        >
                          <CredentialCheck />
                          <span className="edu-card__credential-name">{credential.name}</span>
                          <span className="edu-card__credential-year">{credential.year}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </WindowFrame>
          ))}
        </div>

        <p className="educacion__languages" data-reveal-item>
          <span>Idiomas</span> {education.languages}
        </p>
      </div>
    </section>
  )
}
