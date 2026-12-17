import { useEffect } from 'react'

/**
 * Adds `.is-visible` to `[data-reveal]` elements when they enter the viewport.
 * Children with `[data-reveal-item]` inherit a staggered delay via CSS custom property.
 * Safe to call from multiple components: it observes the whole document once.
 */
export function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!elements.length) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            el.classList.add('is-visible')
            const children = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal-item]'))
            children.forEach((child, i) => {
              child.style.setProperty('--reveal-delay', `${Math.min(i * 70, 490)}ms`)
            })
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
