import Header from './components/Header'
import Hero from './components/Hero'
import ProductGrid from './components/ProductGrid'
import WhyPaket3 from './components/WhyPaket3'
import HowToOrder from './components/HowToOrder'
import Faq from './components/Faq'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProductGrid />
        <WhyPaket3 />
        <HowToOrder />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
