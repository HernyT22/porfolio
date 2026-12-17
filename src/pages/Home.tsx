import TopBar from '../components/TopBar'
import Hero from '../components/Hero'
import Empresas from '../components/Empresas'
import DosCaminos from '../components/DosCaminos'
import Proyectos from '../components/Proyectos'
import Testimonios from '../components/Testimonios'
import SobreMi from '../components/SobreMi'
import Stack from '../components/Stack'
import Educacion from '../components/Educacion'
import Contacto from '../components/Contacto'
import Footer from '../components/Footer'
import { useReveal } from '../hooks/useReveal'

export default function Home() {
  useReveal()

  return (
    <>
      <TopBar variant="home" />
      <main>
        <Hero />
        <Empresas />
        <DosCaminos />
        <Proyectos />
        <Testimonios />
        <SobreMi />
        <Stack />
        <Educacion />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}
