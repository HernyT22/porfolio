import type { ProjectMedia } from '../data/projectMedia'
import './LiveHero.css'

/** Web en vivo, sin imagen encima: se ve a medida que carga. */
export default function LiveHero({ media }: { media: ProjectMedia }) {
  return (
    <div className="zhero">
      <iframe
        className="zhero__frame"
        src={media.liveUrl}
        title={media.liveTitle}
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-popups"
      />
    </div>
  )
}
