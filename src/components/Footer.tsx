import { site } from '../data/site'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">© 2026 {site.name}</p>
        <p className="footer__location">Mendoza, Argentina</p>
        <a
          className="footer__cv"
          href={site.cvPath}
          download="CV_Hernan_Guevara.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          Descargar CV
        </a>
      </div>
    </footer>
  )
}
