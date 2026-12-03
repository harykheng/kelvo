import { GENERAL_MESSAGE, waLink } from '../lib/whatsapp'
import WhatsAppIcon from './WhatsAppIcon'

export default function Hero() {
  return (
    <section id="top" className="sock-pattern scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:pt-24 sm:pb-24">
        <p className="label text-muted">everyday socks</p>
        <h1 className="mt-4 max-w-3xl text-[2.5rem] leading-[1.05] font-extrabold tracking-[-0.02em] sm:text-6xl">
          Kaos kaki harian yang nyaman, <span className="highlight">harga masuk akal.</span>
        </h1>
        <span className="accent-bar mt-6" />
        <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">
          Beli satuan atau hemat dengan paket 3.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={waLink(GENERAL_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-yellow text-navy hover:bg-[#f5c623]"
          >
            <WhatsAppIcon />
            Order via WhatsApp
          </a>
          <a href="#produk" className="btn border-2 border-navy text-navy hover:bg-navy hover:text-cream">
            Lihat produk
          </a>
        </div>
      </div>
    </section>
  )
}
