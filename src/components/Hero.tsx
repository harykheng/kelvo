import { GENERAL_MESSAGE, waLink } from '../lib/whatsapp'
import HeroArt from './HeroArt'
import WhatsAppIcon from './WhatsAppIcon'

export default function Hero() {
  return (
    <section id="top" className="relative scroll-mt-20 overflow-hidden">
      <div aria-hidden="true" className="sock-pattern absolute inset-0 opacity-70" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pt-8 pb-14 sm:pt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pb-24">
        <div>
          <p className="label animate-fade-up text-muted">everyday socks</p>
          <h1
            className="mt-4 animate-fade-up text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.02em] sm:text-6xl"
            style={{ animationDelay: '80ms' }}
          >
            Kaos kaki harian yang nyaman, <span className="highlight">harga masuk akal.</span>
          </h1>
          <p
            className="mt-6 max-w-md animate-fade-up text-lg text-muted sm:text-xl"
            style={{ animationDelay: '160ms' }}
          >
            Beli satuan atau hemat dengan paket 3.
          </p>
          <div className="mt-8 flex animate-fade-up flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
            <a
              href={waLink(GENERAL_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn group bg-yellow text-navy hover:bg-[#f5c623]"
            >
              <WhatsAppIcon className="h-5 w-5 transition-transform group-hover:-rotate-12" />
              Order via WhatsApp
            </a>
            <a href="#produk" className="btn border-2 border-navy text-navy hover:bg-navy hover:text-cream">
              Lihat produk
            </a>
          </div>
          <p className="mt-6 animate-fade-up font-mono text-xs text-muted" style={{ animationDelay: '320ms' }}>
            All size dewasa · EUR 37–42
          </p>
        </div>
        <HeroArt />
      </div>
    </section>
  )
}
