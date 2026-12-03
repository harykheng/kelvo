import Logo from './Logo'

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-beige/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" aria-label="kelvo, ke atas halaman">
          <Logo size={28} />
        </a>
        <nav aria-label="Navigasi" className="flex items-center gap-5 text-sm font-medium">
          <a href="#produk" className="hover:underline">Produk</a>
          <a href="#cara-order" className="hidden hover:underline sm:inline">Cara order</a>
          <a href="#faq" className="hover:underline">FAQ</a>
        </nav>
      </div>
    </header>
  )
}
