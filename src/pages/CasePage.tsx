import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProject, getProjectIndex, projects } from '../data/projects'
import { site } from '../data/site'
import TopBar from '../components/TopBar'
import Footer from '../components/Footer'
import TechChip from '../components/TechChip'
import WindowFrame from '../components/WindowFrame'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalIcon, PlayIcon } from '../components/Icons'
import LiveHero from '../components/LiveHero'
import MediaGallery from '../components/MediaGallery'
import { projectMedia } from '../data/projectMedia'
import { useReveal } from '../hooks/useReveal'
import './CasePage.css'

function Placeholder({ label }: { label: string }) {
  return (
    <div className="media-placeholder">
      <span className="media-placeholder__play">
        <PlayIcon />
      </span>
      <span className="media-placeholder__label">{label}</span>
    </div>
  )
}

export default function CasePage() {
  useReveal()
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getProject(slug) : undefined
  const index = slug ? getProjectIndex(slug) : -1
  const metaDescription = project?.metaDescription

  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta || !metaDescription) return
    const previous = meta.content
    meta.content = metaDescription
    return () => {
      meta.content = previous
    }
  }, [metaDescription])

  if (!project) {
    return (
      <>
        <TopBar variant="case" />
        <main className="case-not-found section">
          <div className="container case-not-found__inner">
            <p className="kicker">Proyecto</p>
            <h1 className="section-title">No encontré ese caso</h1>
            <p className="section-lead">El proyecto que buscás no existe o cambió de nombre.</p>
            <Link className="btn btn--primary case-not-found__btn" to="/">
              <ArrowLeft size={18} />
              <span>Volver al inicio</span>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const media = projectMedia[project.slug]
  const prev = index > 0 ? projects[index - 1] : null
  const next = index >= 0 && index < projects.length - 1 ? projects[index + 1] : null
  const gallery = Array.from({ length: project.galleryCount }, (_, i) => i + 1)

  return (
    <>
      <TopBar variant="case" />
      <main className="case">
        <section className="case-hero section" data-reveal>
          <div className="container">
            <div className="case-hero__meta" data-reveal-item>
              <span className="chip">{project.type}</span>
              <span className={`case-status case-status--${project.status}`}>
                <span className="case-status__dot" aria-hidden="true" />
                {project.statusLabel}
              </span>
              <span className="case-hero__year">{project.year}</span>
            </div>

            <h1 className="case-hero__title" data-reveal-item>{project.name}</h1>
            <p className="case-hero__tagline" data-reveal-item>{project.tagline}</p>

            <div className="case-hero__actions" data-reveal-item>
              {project.liveUrl ? (
                <a className="btn btn--primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <span>Ver sitio en vivo</span>
                  <ExternalIcon size={16} />
                </a>
              ) : (
                <span className="btn btn--ghost case-hero__btn-disabled" aria-disabled="true">
                  Sitio en vivo (pronto)
                </span>
              )}
              {project.repoUrl ? (
                <a className="btn btn--ghost" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  <span>Repositorio</span>
                  <ArrowUpRight size={18} />
                </a>
              ) : null}
            </div>

            <div data-reveal-item>
              <WindowFrame
                title={media ? `${media.slug} — Web` : `${project.name.toLowerCase()} — Vista principal`}
                className="case-hero__media"
                toolbar={
                  media ? (
                    <>
                      <span className="case-hero__url" title={media.liveUrl}>
                        {new URL(media.liveUrl).host}
                      </span>
                      <a className="btn btn--primary case-hero__open" href={media.liveUrl} target="_blank" rel="noopener noreferrer">
                        <span>Abrir sitio</span>
                        <ExternalIcon size={14} />
                      </a>
                    </>
                  ) : undefined
                }
              >
              <div className={`case-hero__media-inner${media ? ' case-hero__media-inner--live' : ''}`}>
                {media ? (
                  <LiveHero key={media.slug} media={media} />
                ) : (
                  <Placeholder label="Captura o video principal del proyecto" />
                )}
              </div>
              </WindowFrame>
            </div>
          </div>
        </section>

        <section className="case-body section" data-reveal>
          <div className="container case-body__grid">
            <div className="case-body__main">
              <article className="case-block" data-reveal-item>
                <p className="kicker">Cómo surgió</p>
                <h2 className="case-block__title">El problema</h2>
                <p className="case-block__text">{project.how}</p>
              </article>

              {project.understanding ? (
                <article className="case-block" data-reveal-item>
                  <p className="kicker">El cliente</p>
                  <h2 className="case-block__title">Cómo entendí al cliente</h2>
                  <ul className="case-list">
                    {project.understanding.map((item) => (
                      <li className="case-list__item" key={item}>
                        <span className="case-list__bullet" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ) : null}

              <article className="case-block" data-reveal-item>
                <p className="kicker">Qué hace</p>
                <h2 className="case-block__title">La solución</h2>
                <ul className="case-list">
                  {project.what.map((item) => (
                    <li className="case-list__item" key={item}>
                      <span className="case-list__bullet" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="case-block" data-reveal-item>
                <p className="kicker">Mi rol</p>
                <h2 className="case-block__title">Qué hice</h2>
                <p className="case-block__text">{project.role}</p>
              </article>

              <article className="case-block" data-reveal-item>
                <p className="kicker">Decisiones técnicas</p>
                <h2 className="case-block__title">Cómo lo resolví</h2>
                <div className="case-decisions">
                  {project.decisions.map((d) => (
                    <div className="case-decision" key={d.title}>
                      <h3 className="case-decision__title">{d.title}</h3>
                      <p className="case-decision__text">{d.text}</p>
                    </div>
                  ))}
                </div>
              </article>

              <article className="case-block" data-reveal-item>
                <p className="kicker">Resultados</p>
                <h2 className="case-block__title">Impacto</h2>
                <ul className="case-list">
                  {project.results.map((item) => (
                    <li className="case-list__item" key={item}>
                      <span className="case-list__bullet case-list__bullet--accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="case-block" data-reveal-item>
                <p className="kicker">Limitaciones actuales / próximos pasos</p>
                <h2 className="case-block__title">Qué sigue</h2>
                <ul className="case-list">
                  {project.next.map((item) => (
                    <li className="case-list__item" key={item}>
                      <span className="case-list__bullet" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {project.learned ? (
                <article className="case-block" data-reveal-item>
                  <p className="kicker">Aprendizajes</p>
                  <h2 className="case-block__title">Lo que aprendí</h2>
                  <ul className="case-list">
                    {project.learned.map((item) => (
                      <li className="case-list__item" key={item}>
                        <span className="case-list__bullet" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {project.learnedClosing ? (
                    <p className="case-block__text case-block__closing">{project.learnedClosing}</p>
                  ) : null}
                </article>
              ) : null}

              <article className="case-block case-block--gallery" data-reveal-item>
                <p className="kicker">Galería</p>
                <h2 className="case-block__title">Capturas</h2>
                {media ? (
                  <MediaGallery key={media.slug} media={media} />
                ) : (
                  <div className="case-gallery">
                    {gallery.map((n) => (
                      <div className="case-gallery__item" key={n}>
                        <div className="case-gallery__media">
                          <Placeholder label={`captura ${n}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            </div>

            <aside className="case-aside" aria-label="Ficha del proyecto">
              <div className="case-aside__card">
                <p className="case-aside__label">Ficha del proyecto</p>

                <dl className="case-aside__list">
                  <div className="case-aside__row">
                    <dt>Cliente</dt>
                    <dd>{project.client}</dd>
                  </div>
                  <div className="case-aside__row">
                    <dt>Tipo</dt>
                    <dd>{project.type}</dd>
                  </div>
                  <div className="case-aside__row">
                    <dt>Año</dt>
                    <dd>{project.year}</dd>
                  </div>
                  {project.showStatusInAside ? (
                    <div className="case-aside__row">
                      <dt>Estado</dt>
                      <dd>{project.statusLabel}</dd>
                    </div>
                  ) : null}
                </dl>

                <div className="case-aside__stack">
                  <p className="case-aside__stack-label">Stack</p>
                  {project.stackGroups ? (
                    project.stackGroups.map((g) => (
                      <div className="case-aside__group" key={g.title}>
                        <p className="case-aside__group-title">{g.title}</p>
                        <div className="case-aside__chips">
                          {g.items.map((s) => (
                            <TechChip name={s} key={s} />
                          ))}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="case-aside__chips">
                      {(project.caseStack ?? project.stack).map((s) => (
                        <TechChip name={s} key={s} />
                      ))}
                    </div>
                  )}
                </div>

                <div className="case-aside__actions">
                  {project.liveUrl ? (
                    <a className="btn btn--primary case-aside__btn" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <span>Ver sitio</span>
                      <ExternalIcon size={16} />
                    </a>
                  ) : null}
                  {project.repoUrl ? (
                    <a className="btn btn--ghost case-aside__btn" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                      <span>Repositorio</span>
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span className="case-aside__no-repo">Repositorio privado</span>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="case-cta" data-reveal>
          <div className="container case-cta__inner" data-reveal-item>
            <div>
              <p className="case-cta__eyebrow">¿Querés algo así para tu negocio?</p>
              <h2 className="case-cta__title">Hablemos.</h2>
            </div>
            <a className="btn btn--ghost-light" href={`mailto:${site.email}`}>
              <span>Contactarme</span>
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        <nav className="case-nav" aria-label="Navegación entre proyectos" data-reveal>
          <div className="container case-nav__inner" data-reveal-item>
            {prev ? (
              <Link className="case-nav__link case-nav__link--prev" to={`/proyecto/${prev.slug}`}>
                <span className="case-nav__dir">
                  <ArrowLeft size={16} />
                  <span>Proyecto anterior</span>
                </span>
                <span className="case-nav__name">{prev.name}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link className="case-nav__link case-nav__link--next" to={`/proyecto/${next.slug}`}>
                <span className="case-nav__dir">
                  <span>Proyecto siguiente</span>
                  <ArrowRight size={16} />
                </span>
                <span className="case-nav__name">{next.name}</span>
              </Link>
            ) : (
              <span />
            )}
          </div>
        </nav>
      </main>
      <Footer />
    </>
  )
}
