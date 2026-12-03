import { products } from '../data/products'
import ProductCard from './ProductCard'

export default function ProductGrid() {
  return (
    <section id="produk" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-6xl px-3 py-14 sm:px-5 sm:py-20">
        <div className="px-2 sm:px-0">
          <p className="label text-muted">Produk</p>
          <h2 className="mt-2 text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-4xl">
            Pilih model, warna, dan paket.
          </h2>
          <span className="accent-bar mt-4" />
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
