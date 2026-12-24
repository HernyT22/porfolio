import { useEffect, useState } from 'react'
import type { ProjectMedia } from '../data/projectMedia'
import './LiveHero.css'

const LOAD_TIMEOUT = 15000

/** Web en vivo, sin imagen encima: se ve a medida que carga.
 *  Si el caso define `fallback` y el sitio no responde, se muestra esa imagen. */
export default function LiveHero({ media }: { media: ProjectMedia }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const { fallback, liveUrl } = media

  // Un iframe de otro origen no avisa sus errores: se comprueba que el sitio responda.
  useEffect(() => {
    if (!fallback) return
    let active = true
    fetch(liveUrl, { mode: 'no-cors', referrerPolicy: 'no-referrer' }).catch(() => {
      if (active) setFailed(true)
    })
    return () => {
      active = false
    }
  }, [fallback, liveUrl])

  useEffect(() => {
    if (!fallback || loaded) return
    const timer = window.setTimeout(() => setFailed(true), LOAD_TIMEOUT)
    return () => window.clearTimeout(timer)
  }, [fallback, loaded])

  return (
    <div className="zhero">
      {failed && fallback ? (
        <img className="zhero__fallback" src={fallback.src} alt={fallback.alt} />
      ) : (
        <iframe
          className="zhero__frame"
          src={liveUrl}
          title={media.liveTitle}
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-popups"
          onLoad={() => setLoaded(true)}
        />
      )}
    </div>
  )
}
