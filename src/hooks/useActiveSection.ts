import { useEffect, useState } from 'react'

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
    if (sections.length === 0) return

    const onScroll = () => {
      const offset = 140
      let current = ''
      for (const section of sections) {
        const top = section.getBoundingClientRect().top
        if (top <= offset) current = section.id
      }
      // if near bottom of page, pick last section
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 80) {
        const last = sections[sections.length - 1]
        if (last) current = last.id
      }
      setActive((prev) => (prev === current ? prev : current))
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids.join('|')])

  return active
}
