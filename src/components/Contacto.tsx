import { site } from '../data/site'
import { ArrowUpRight, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import './Contacto.css'

export default function Contacto() {
  return (
    <section className="contacto section" id="contacto" aria-labelledby="contacto-title" data-reveal>
      <div className="container contacto__inner">
        <div className="contacto__copy" data-reveal-item>
          <p className="kicker contacto__kicker">06 — Contacto</p>
          <h2 className="contacto__title" id="contacto-title">¿Tenés un proyecto? Hablemos.</h2>
          <p className="contacto__lead">
            Full time, remoto y presencial en Mendoza, AR. Contame qué necesitás y lo armamos.
          </p>
        </div>

        <div className="contacto__links" data-reveal-item>
          <a className="contacto-link" href={`mailto:${site.email}`}>
            <span className="contacto-link__icon" aria-hidden="true">
              <MailIcon size={20} />
            </span>
            <span className="contacto-link__body">
              <span className="contacto-link__label">Email</span>
              <span className="contacto-link__value">{site.email}</span>
            </span>
            <ArrowUpRight size={18} className="contacto-link__arrow" />
          </a>

          <a className="contacto-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            <span className="contacto-link__icon" aria-hidden="true">
              <LinkedInIcon size={20} />
            </span>
            <span className="contacto-link__body">
              <span className="contacto-link__label">LinkedIn</span>
              <span className="contacto-link__value">{site.linkedinLabel}</span>
            </span>
            <ArrowUpRight size={18} className="contacto-link__arrow" />
          </a>

          <a className="contacto-link" href={site.github} target="_blank" rel="noopener noreferrer">
            <span className="contacto-link__icon" aria-hidden="true">
              <GitHubIcon size={20} />
            </span>
            <span className="contacto-link__body">
              <span className="contacto-link__label">GitHub</span>
              <span className="contacto-link__value">{site.githubLabel}</span>
            </span>
            <ArrowUpRight size={18} className="contacto-link__arrow" />
          </a>

          <a
            className="contacto-link contacto-link--cv"
            href={site.cvPath}
            download="CV_Hernan_Guevara.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contacto-link__icon" aria-hidden="true">
              <DownloadIcon size={20} />
            </span>
            <span className="contacto-link__body">
              <span className="contacto-link__label">Currículum</span>
              <span className="contacto-link__value">Descargar CV</span>
            </span>
            <ArrowUpRight size={18} className="contacto-link__arrow" />
          </a>
        </div>
      </div>
    </section>
  )
}
