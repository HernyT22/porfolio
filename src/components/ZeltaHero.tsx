import { useEffect, useState } from 'react'
import { zeltaCard } from '../data/zeltaMedia'
import './ZeltaHero.css'

const URL_LIVE = 'https://web.zeltainmobiliaria.com'
const TIMEOUT_MS = 5000

type State = 'loading' | 'live' | 'fallback'

/** Iframe de la web en vivo; si `load` no llega en ~5 s se queda con la portada. */
export default function ZeltaHero() {
  const [state, setState] = useState<State>('loading')

  useEffect(() => {
    const t = window.setTimeout(() => setState((s) => (s === 'loading' ? 'fallback' : s)), TIMEOUT_MS)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <div className="zhero">
      {state !== 'live' ? (
        <img
          className="zhero__img"
          src={zeltaCard.poster}
          alt={zeltaCard.alt}
          width={1920}
          height={1080}
          fetchPriority="high"
        />
      ) : null}

      {state !== 'fallback' ? (
        <iframe
          className={`zhero__frame${state === 'live' ? ' is-live' : ''}`}
          src={URL_LIVE}
          title="Web de Zelta Inmobiliaria en vivo"
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-popups"
          onLoad={() => setState((s) => (s === 'loading' ? 'live' : s))}
        />
      ) : null}
    </div>
  )
}
