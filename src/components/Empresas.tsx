import './Empresas.css'

const logos = [
  { src: '/media/logos/zelta.png', alt: 'Zelta Inmobiliaria', href: 'https://web.zeltainmobiliaria.com/', boost: true },
  { src: '/media/logos/kinexsport.png', alt: 'Kinexsport', href: 'https://kinexsportmdz.com/' },
  { src: '/media/logos/coneccar.png', alt: 'ConecCar Rent', href: 'https://coneccar-rent.com/', boost: true },
  { src: '/media/logos/movi.png', alt: 'Movi App', href: 'https://moviapp.verdaclothing.com/' },
  { src: '/media/logos/verda.png', alt: 'Verda App', href: 'https://verda.verdaclothing.com/' },
]

export default function Empresas() {
  return (
    <section className="empresas section--band" aria-label="Empresas con las que trabajé">
      <div className="empresas__inner container" data-reveal>
        <p className="empresas__kicker" data-reveal-item>Con quiénes trabajé</p>

        <div className="empresas__row" aria-label="Marcas con las que trabajé">
          {logos.map((logo) => (
            <a
              className="empresas__item"
              href={logo.href}
              key={logo.alt}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visitar ${logo.alt} (se abre en una pestaña nueva)`}
            >
              <img
                src={logo.src}
                alt=""
                className={`empresas__logo${logo.boost ? ' empresas__logo--boost' : ''}`}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
