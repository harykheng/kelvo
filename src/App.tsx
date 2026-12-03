import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import ProductGrid from './components/ProductGrid'
import WhyPaket3 from './components/WhyPaket3'
import HowToOrder from './components/HowToOrder'
import Faq from './components/Faq'
import Footer from './components/Footer'
import FloatingWA from './components/FloatingWA'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'

export default function App() {
  useRevealOnScroll()
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <ProductGrid />
        <WhyPaket3 />
        <HowToOrder />
        <Faq />
      </main>
      <Footer />
      <FloatingWA />
    </>
  )
}
