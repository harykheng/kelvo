import { useState, type CSSProperties } from 'react'
import { COLORS, type ColorId, type Product } from '../data/products'
import { formatRupiah } from '../lib/format'
import { paket3Savings, perPair } from '../lib/pricing'
import { orderMessage, waLink, type Pack } from '../lib/whatsapp'
import ProductImage from './ProductImage'
import WhatsAppIcon from './WhatsAppIcon'

export default function ProductCard({ product, index }: { product: Product; index: number }) {
  const [color, setColor] = useState<ColorId>(product.featuredColor)
  const [pack, setPack] = useState<Pack>('satuan')
  const savings = paket3Savings(product)
  const isPaket = pack === 'paket3'
  const price = isPaket ? product.prices.paket3 : product.prices.satuan

  return (
    <article
      data-reveal
      style={{ '--d': `${index * 90}ms` } as CSSProperties}
      className="group flex flex-col rounded-2xl bg-cream p-2 transition-transform duration-300 sm:p-3 md:hover:-translate-y-1.5"
    >
      <div className="relative">
        <ProductImage product={product} color={color} />
        <span className="absolute top-2 left-2 rounded-full bg-navy px-2 py-0.5 font-mono text-[10px] font-bold text-yellow sm:text-xs">
          {product.colors.length} warna
        </span>
        {isPaket && savings > 0 && (
          <span
            className="absolute top-2 right-2 animate-pop rounded-full bg-yellow px-2 py-0.5 font-mono text-[10px] font-bold text-navy tabular-nums sm:text-xs"
            style={{ '--r': '3deg' } as CSSProperties}
          >
            Hemat {formatRupiah(savings)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pt-3 sm:px-1.5">
        <h3 className="text-lg leading-tight font-extrabold tracking-[-0.02em] sm:text-xl">{product.name}</h3>
        <p className="mt-1 text-sm leading-snug text-muted">{product.description}</p>

        <div className="mt-3 min-h-[3.25rem]" aria-live="polite">
          <p key={pack} className="flex animate-fade-up flex-wrap items-baseline gap-x-1.5">
            <span className="font-mono text-xl font-bold tabular-nums sm:text-2xl">{formatRupiah(price)}</span>
            <span className="text-xs text-muted sm:text-sm">/ {isPaket ? '3 pasang' : 'pasang'}</span>
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-muted tabular-nums sm:text-xs">
            {isPaket
              ? `≈ ${formatRupiah(perPair(product).paket3)} per pasang`
              : `Paket 3: ${formatRupiah(product.prices.paket3)}`}
          </p>
        </div>

        <fieldset className="mt-3">
          <legend className="label text-muted">
            Warna: <span className="text-navy">{COLORS[color].label}</span>
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <label key={c} className="relative cursor-pointer" title={COLORS[c].label}>
                <input
                  type="radio"
                  name={`${product.slug}-warna`}
                  value={c}
                  checked={color === c}
                  onChange={() => setColor(c)}
                  className="peer sr-only"
                />
                <span className="sr-only">{COLORS[c].label}</span>
                <span
                  aria-hidden="true"
                  className="block h-7 w-7 rounded-full border border-line ring-offset-2 ring-offset-cream transition-transform duration-200 hover:scale-110 peer-checked:scale-110 peer-checked:ring-2 peer-checked:ring-navy peer-focus-visible:ring-2 peer-focus-visible:ring-navy"
                  style={{ backgroundColor: COLORS[c].hex }}
                />
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-3">
          <legend className="sr-only">Pilih satuan atau paket 3</legend>
          <div className="relative grid grid-cols-2 rounded-full bg-beige p-1">
            <span
              aria-hidden="true"
              className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-navy transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
              style={{ transform: isPaket ? 'translateX(100%)' : 'none' }}
            />
            {(['satuan', 'paket3'] as const).map((id) => (
              <label key={id} className="relative cursor-pointer">
                <input
                  type="radio"
                  name={`${product.slug}-paket`}
                  value={id}
                  checked={pack === id}
                  onChange={() => setPack(id)}
                  className="peer sr-only"
                />
                <span className="block rounded-full py-1.5 text-center text-sm font-bold text-navy transition-colors duration-300 peer-checked:text-cream peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy">
                  {id === 'satuan' ? 'Satuan' : 'Paket 3'}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <a
          href={waLink(orderMessage(product, pack, color))}
          target="_blank"
          rel="noopener noreferrer"
          className="btn group/btn mt-4 w-full bg-navy px-3 text-cream hover:bg-[#1a2d55] sm:mt-5"
          aria-label={`Order ${product.name} ${isPaket ? 'paket 3' : 'satuan'} warna ${COLORS[color].label} via WhatsApp`}
        >
          <WhatsAppIcon className="h-4 w-4 transition-transform group-hover/btn:-rotate-12" />
          Order
        </a>
      </div>
    </article>
  )
}
