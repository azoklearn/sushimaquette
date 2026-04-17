import { useLenis } from './lib/useLenis'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import FloatingOrder from './components/FloatingOrder'
import Hero from './components/sections/Hero'
import Immersion from './components/sections/Immersion'
import Menu from './components/sections/Menu'
import Gallery from './components/sections/Gallery'
import Events from './components/sections/Events'
import Contact from './components/sections/Contact'
import Footer from './components/sections/Footer'

export default function App() {
  useLenis()

  return (
    <>
      <Loader />
      <Cursor />
      <Nav />
      <FloatingOrder />
      <main className="relative">
        <Hero />
        <Immersion />
        <Menu />
        <Gallery />
        <Events />
        <Contact />
        <Footer />
        <div className="pointer-events-none fixed inset-0 noise opacity-[0.05] mix-blend-overlay z-[60]" />
      </main>
    </>
  )
}
