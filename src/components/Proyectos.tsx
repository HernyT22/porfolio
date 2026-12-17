import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import './Proyectos.css'

export default function Proyectos() {
  return (
    <section className="section" id="proyectos" aria-labelledby="proyectos-title" data-reveal>
      <div className="container">
        <div data-reveal-item>
          <p className="kicker">01 — Proyectos</p>
          <div className="proyectos__head">
            <div>
              <h2 className="section-title" id="proyectos-title">Casos en los que trabajé</h2>
              <p className="section-lead">
                Productos reales para negocios reales. Desde la idea y el relevamiento hasta el deploy.
              </p>
            </div>
          </div>
        </div>

        <div className="proyectos__grid">
          {projects.map((p) => (
            <div key={p.slug} data-reveal-item className="proyectos__grid-item">
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
