import './Empresas.css'

const logos = [
  { src: '/media/logos/zelta.png', alt: 'Zelta Inmobiliaria', boost: true },
  { src: '/media/logos/kinexsport.png', alt: 'Kinexsport' },
  { src: '/media/logos/coneccar.png', alt: 'ConecCar Rent', boost: true },
  { src: '/media/logos/movi.png', alt: 'Movi App' },
  { src: '/media/logos/verda.png', alt: 'Verda App' },
]

export default function Empresas() {
  return (
    <section className="empresas section--band" aria-label="Empresas con las que trabajé">
      <div className="empresas__inner container" data-reveal>
        <p className="empresas__kicker" data-reveal-item>Con quiénes trabajé</p>

        <div className="empresas__row" aria-label="Marcas con las que trabajé">
          {logos.map((logo) => (
            <div className="empresas__item" key={logo.alt}>
              <img
                src={logo.src}
                alt={logo.alt}
                className={`empresas__logo${logo.boost ? ' empresas__logo--boost' : ''}`}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
