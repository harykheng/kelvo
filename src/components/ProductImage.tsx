import { useState } from 'react'
import type { ColorId, Product } from '../data/products'
import SockArt from './SockArt'

interface Props {
  product: Product
  color: ColorId
}

/**
 * Foto dari /public/products/{slug}.jpg. Kalau file belum ada, tampil placeholder beige
 * berisi siluet yang ikut berganti warna sesuai pilihan.
 */
export default function ProductImage({ product, color }: Props) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative aspect-square overflow-hidden rounded-xl bg-beige-2">
      {failed ? (
        <div className="flex h-full flex-col items-center justify-end pb-[9%]">
          <SockArt
            key={color}
            cut={product.cut}
            color={color}
            className="w-[44%] origin-bottom animate-fade-up drop-shadow-[0_5px_5px_rgba(15,30,61,0.18)] transition-transform duration-500 group-hover:-rotate-6"
          />
          <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.08em] text-muted/80">
            {product.name}
          </span>
        </div>
      ) : (
        <img
          src={`/products/${product.slug}.jpg`}
          alt={`Kaos kaki Kelvo ${product.name}`}
          loading="lazy"
          decoding="async"
          width={800}
          height={800}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      )}
    </div>
  )
}
