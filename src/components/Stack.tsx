import { stackGroups } from '../data/stack'
import TechIcon, { hasTechIcon } from './TechIcon'
import './Stack.css'

function StackIcon({ src }: { src: string }) {
  return (
    <img
      className="stack-chip__icon"
      src={src}
      alt=""
      aria-hidden="true"
      width={16}
      height={16}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={(e) => {
        // hide broken icon, keep the label
        e.currentTarget.style.display = 'none'
      }}
    />
  )
}

export default function Stack() {
  return (
    <section className="stack section section--band" id="stack" aria-labelledby="stack-title" data-reveal>
      <div className="container">
        <div data-reveal-item>
          <p className="kicker">04 — Stack</p>
          <h2 className="section-title" id="stack-title">De la idea a producción</h2>
          <p className="section-lead stack__lead">
            Herramientas que uso para diseñar, construir, desplegar y mantener productos.
          </p>
        </div>

        <div className="stack__table" role="list" aria-label="Tecnologías por categoría">
          {stackGroups.map((group) => (
            <div
              className="stack__row"
              role="listitem"
              key={group.title}
              data-reveal-item
            >
              <div className="stack__category">
                <span className="stack__dot" style={{ backgroundColor: group.color }} aria-hidden="true" />
                <span className="stack__category-name">{group.title}</span>
              </div>
              <div className="stack__chips">
                {group.chips.map((chip) => (
                  <span className="stack-chip" key={chip.name} title={chip.name}>
                    {hasTechIcon(chip.name) ? (
                      <TechIcon name={chip.name} size={16} />
                    ) : (
                      <StackIcon src={chip.icon} />
                    )}
                    <span className="stack-chip__label">{chip.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
