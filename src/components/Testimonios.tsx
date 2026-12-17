import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { testimonials } from '../data/testimonials'
import './Testimonios.css'

function initial(name: string) {
  return name.trim().charAt(0).toUpperCase()
}

function isMobileCarousel() {
  return typeof window !== 'undefined' && window.innerWidth <= 700
}

export default function Testimonios() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [mobile, setMobile] = useState(isMobileCarousel)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)

  const maxIndex = testimonials.length - 1

  const scrollToIndex = useCallback((i: number, behavior: ScrollBehavior) => {
    const track = trackRef.current
    if (!track) return
    track.scrollTo({ left: i * track.clientWidth, behavior })
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const onResize = () => setMobile(isMobileCarousel())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Keep centered card in sync when crossing the mobile breakpoint.
  useEffect(() => {
    requestAnimationFrame(() => scrollToIndex(Math.min(active, maxIndex), 'auto'))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobile, maxIndex, scrollToIndex])

  const goTo = useCallback(
    (i: number) => {
      const next = ((i % testimonials.length) + testimonials.length) % testimonials.length
      scrollToIndex(next, reduced ? 'auto' : 'smooth')
    },
    [reduced, scrollToIndex],
  )

  const goPrev = useCallback(() => goTo(active - 1), [active, goTo])
  const goNext = useCallback(() => goTo(active + 1), [active, goTo])

  // Keep the active dot in sync when user swipes manually.
  useEffect(() => {
    const track = trackRef.current
    if (!track || !mobile) return
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const pageWidth = track.clientWidth
        if (pageWidth > 0) {
          const next = Math.max(0, Math.min(maxIndex, Math.round(track.scrollLeft / pageWidth)))
          setActive((current) => current === next ? current : next)
        }
        ticking = false
      })
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => track.removeEventListener('scroll', onScroll)
  }, [mobile, maxIndex])

  // Autoplay only on mobile carousel; paused on hover or keyboard focus.
  useEffect(() => {
    if (!mobile || paused || reduced) return
    const id = window.setInterval(goNext, 6000)
    return () => window.clearInterval(id)
  }, [mobile, paused, reduced, goNext])

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev() }
    if (e.key === 'ArrowRight') { e.preventDefault(); goNext() }
    if (e.key === 'Home') { e.preventDefault(); goTo(0) }
    if (e.key === 'End') { e.preventDefault(); goTo(maxIndex) }
  }

  return (
    <section
      className="testimonios section section--band"
      id="testimonios"
      aria-labelledby="testimonios-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <div className="container">
        <div className="testimonios__head" data-reveal>
          <div>
            <p className="kicker">02 — Testimonios</p>
            <h2 className="section-title" id="testimonios-title">
              Lo que dicen quienes trabajaron conmigo
            </h2>
            <p className="section-lead">Personas reales, proyectos reales.</p>
          </div>
        </div>
      </div>

      <div className={`testimonios__viewport${mobile ? ' testimonios__viewport--mobile' : ''}`} data-reveal>
        <div
          className="testimonios__track"
          ref={trackRef}
          tabIndex={mobile ? 0 : -1}
          role={mobile ? 'region' : undefined}
          aria-roledescription={mobile ? 'carrusel' : undefined}
          aria-label={mobile ? 'Carrusel de testimonios' : undefined}
          aria-live={mobile ? 'polite' : undefined}
          onKeyDown={mobile ? onKeyDown : undefined}
        >
          {testimonials.map((t, i) => (
            <article
              className="testimonial-card"
              key={t.name}
              role={mobile ? 'group' : undefined}
              aria-roledescription={mobile ? 'testimonio' : undefined}
              aria-label={mobile ? `${i + 1} de ${testimonials.length}` : undefined}
            >
              <div className="testimonial-card__quote-mark" aria-hidden="true">“</div>
              <blockquote className="testimonial-card__quote">
                <p>{t.quote}</p>
              </blockquote>
              <footer className="testimonial-card__footer">
                <div className="testimonial-card__avatar" aria-hidden="true"><span>{initial(t.name)}</span></div>
                <div className="testimonial-card__meta">
                  <cite className="testimonial-card__name">{t.name}</cite>
                  <p className="testimonial-card__company">{t.company}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>

      {mobile && (
        <div className="container">
          <div className="testimonios__dots" aria-label="Paginación de testimonios">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`testimonios__dot${i === active ? ' is-active' : ''}`}
                aria-label={`Ir al testimonio ${i + 1}`}
                aria-current={i === active ? 'true' : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
