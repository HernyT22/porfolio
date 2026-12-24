import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { projectMedia } from '../data/projectMedia'
import type { Project } from '../data/projects'
import { ArrowUpRight, PlayIcon } from './Icons'
import TechChip from './TechChip'
import WindowFrame from './WindowFrame'
import './ProjectCard.css'

export default function ProjectCard({ project }: { project: Project }) {
  const to = `/proyecto/${project.slug}`
  const total = project.stackGroups ? project.stackGroups.reduce((n, g) => n + g.items.length, 0) : (project.caseStack ?? project.stack).length
  const extra = total - project.stack.length
  const card = projectMedia[project.slug]?.card
  const videoRef = useRef<HTMLVideoElement>(null)
  const cardRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const video = videoRef.current
    const card = cardRef.current
    if (!video || !card) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const play = () => {
      video.play().catch(() => {})
    }
    const stop = () => video.pause()
    if (window.matchMedia('(hover: hover)').matches) {
      card.addEventListener('mouseenter', play)
      card.addEventListener('mouseleave', stop)
      card.addEventListener('focusin', play)
      card.addEventListener('focusout', stop)
      return () => {
        card.removeEventListener('mouseenter', play)
        card.removeEventListener('mouseleave', stop)
        card.removeEventListener('focusin', play)
        card.removeEventListener('focusout', stop)
      }
    }
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? play() : stop()),
      { threshold: 0.6 },
    )
    io.observe(card)
    return () => io.disconnect()
  }, [])

  return (
    <article className="project-card" ref={cardRef}>
      <Link className="project-card__overlay-link" to={to} aria-label={`Ver caso ${project.name}`} />

      <div className="project-card__media-link">
        <WindowFrame title={`${project.name.toLowerCase()} — Archivos`} className="project-card__window">
          <div className={`project-card__media${card ? ' project-card__media--video' : ''}`}>
            {card ? (
              <>
                <img src={card.poster} alt={card.alt} width={1920} height={1080} decoding="async" />
                <video
                  ref={videoRef}
                  src={card.video}
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster={card.poster}
                  aria-hidden="true"
                  tabIndex={-1}
                />
              </>
            ) : (
            <div className="media-placeholder">
              <span className="media-placeholder__play">
                <PlayIcon />
              </span>
              <span className="media-placeholder__label">captura / video</span>
            </div>
            )}
          </div>
        </WindowFrame>
      </div>

      <div className="project-card__body">
        <div className="project-card__head">
          <p className="project-card__type">{project.type}</p>
          <h3 className="project-card__name">{project.name}</h3>
          <p className="project-card__desc">{project.short}</p>
        </div>

        <div className="project-card__stack" aria-label="Stack">
          {project.stack.map((s) => (
            <TechChip name={s} key={s} />
          ))}
          {extra > 0 ? (
            <span className="chip chip--sm" title={`${extra} tecnologías más en el caso`}>
              +{extra}
            </span>
          ) : null}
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
          ) : null}
        </div>
      </div>
    </article>
  )
}
