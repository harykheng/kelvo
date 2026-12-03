import { INSTAGRAM_URL, SHOPEE_URL, STUDIO_URL } from '../config'
import Logo from './Logo'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer id="kontak" className="bg-navy text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div data-reveal>
          <Logo size={56} variant="dark" />
          <p className="label mt-3 text-muted-light">everyday socks</p>
        </div>
        <nav data-reveal aria-label="Toko & sosial" className="flex flex-wrap gap-3">
          <a
            href={SHOPEE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn border-2 border-cream px-5 py-2 text-cream hover:bg-cream hover:text-navy"
          >
            Shopee
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn border-2 border-cream px-5 py-2 text-cream hover:bg-cream hover:text-navy"
          >
            Instagram
          </a>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-5 font-mono text-xs text-muted-light sm:flex-row sm:justify-between">
          <span>© {year} Kelvo Socks</span>
          <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className="hover:text-cream">
            Website by Studio Harel
          </a>
        </div>
      </div>
    </footer>
  )
}
