import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { ArrowUpRight, PlayIcon } from './Icons'
import Window from './Window'
import './ProjectCard.css'

export default function ProjectCard({ project }: { project: Project }) {
  const to = `/proyecto/${project.slug}`

  return (
    <article className="project-card">
      <Link className="project-card__overlay-link" to={to} aria-label={`Ver caso ${project.name}`} />

      <div className="project-card__media-link">
        <Window title={`${project.name.toLowerCase()} — Archivos`} className="project-card__window">
          <div className="project-card__media">
            <div className="media-placeholder">
              <span className="media-placeholder__play">
                <PlayIcon />
              </span>
              <span className="media-placeholder__label">captura / video</span>
            </div>
          </div>
        </Window>
      </div>

      <div className="project-card__body">
        <div className="project-card__head">
          <p className="project-card__type">{project.type}</p>
          <h3 className="project-card__name">{project.name}</h3>
          <p className="project-card__desc">{project.short}</p>
        </div>

        <div className="project-card__stack" aria-label="Stack">
          {project.stack.map((s) => (
            <span className="chip chip--sm" key={s}>
              {s}
            </span>
          ))}
        </div>

        <div className="project-card__footer">
          <span className="project-card__case">
            <span>Ver caso</span>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="project-card__case-arrow"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </span>

          {project.liveUrl ? (
            <a
              className="project-card__external"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir sitio de ${project.name} en una pestaña nueva`}
              title="Sitio en vivo"
            >
              <ArrowUpRight size={18} />
            </a>
          ) : (
            <span className="project-card__external project-card__external--muted" aria-label="Sin sitio público" title="Sin sitio público">
              <ArrowUpRight size={18} />
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
