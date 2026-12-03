import { products } from '../data/products'
import ProductCard from './ProductCard'

export default function ProductGrid() {
  return (
    <section id="produk" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-3 py-14 sm:px-5 sm:py-20">
        <div data-reveal className="flex flex-col gap-3 px-2 sm:flex-row sm:items-end sm:justify-between sm:px-0">
          <h2 className="text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-5xl">
            Empat model,
            <br />
            buat dipakai tiap hari.
          </h2>
          <p className="max-w-xs text-muted">
            Pilih warna dan paketnya, lalu tekan Order. Pesannya langsung terisi di WhatsApp.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-5 lg:grid-cols-4">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
