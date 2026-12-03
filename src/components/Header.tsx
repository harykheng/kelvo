import { useEffect, useState } from 'react'
import { GENERAL_MESSAGE, waLink } from '../lib/whatsapp'
import Logo from './Logo'
import WhatsAppIcon from './WhatsAppIcon'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-30 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled ? 'border-b border-line bg-beige/90 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" aria-label="kelvo, ke atas halaman" className="transition-transform hover:-rotate-2">
          <Logo size={28} />
        </a>
        <nav aria-label="Navigasi" className="flex items-center gap-1 text-sm font-medium sm:gap-2">
          {[
            ['#produk', 'Produk', ''],
            ['#paket-3', 'Paket 3', 'hidden sm:inline-block'],
            ['#cara-order', 'Cara order', 'hidden md:inline-block'],
            ['#faq', 'FAQ', ''],
          ].map(([href, label, cls]) => (
            <a key={href} href={href} className={`rounded-full px-3 py-1.5 transition-colors hover:bg-navy/5 ${cls}`}>
              {label}
            </a>
          ))}
          <a
            href={waLink(GENERAL_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat WhatsApp"
            className="ml-1 inline-flex items-center gap-2 rounded-full bg-navy px-3 py-2 text-cream transition-colors hover:bg-[#1a2d55] sm:px-4"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Chat</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
