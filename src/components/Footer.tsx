import { site } from '../data/site'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">© 2026 {site.name}</p>
        <p className="footer__location">Mendoza, Argentina</p>
      </div>
    </footer>
  )
}
