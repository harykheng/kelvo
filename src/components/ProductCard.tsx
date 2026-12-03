import { useState } from 'react'
import { COLORS, type ColorId, type Product } from '../data/products'
import { formatRupiah } from '../lib/format'
import { paket3Savings } from '../lib/pricing'
import { orderMessage, waLink, type Pack } from '../lib/whatsapp'
import ProductImage from './ProductImage'

export default function ProductCard({ product }: { product: Product }) {
  const [color, setColor] = useState<ColorId>(product.colors[0] ?? 'hitam')
  const [pack, setPack] = useState<Pack>('satuan')
  const savings = paket3Savings(product)

  const packOptions: { id: Pack; label: string; price: number }[] = [
    { id: 'satuan', label: 'Satuan', price: product.prices.satuan },
    { id: 'paket3', label: 'Paket 3', price: product.prices.paket3 },
  ]

  return (
    <article className="flex flex-col rounded-2xl bg-cream p-2.5 sm:p-3">
      <ProductImage slug={product.slug} name={product.name} />

      <div className="flex flex-1 flex-col px-1 pt-3">
        <h3 className="text-lg leading-tight font-extrabold tracking-[-0.02em] sm:text-xl">
          {product.name}
        </h3>
        <p className="mt-1 text-sm leading-snug text-muted">{product.description}</p>

        <dl className="mt-3 space-y-0.5 font-mono text-sm tabular-nums">
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-muted">Satuan</dt>
            <dd className="font-bold">{formatRupiah(product.prices.satuan)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-muted">Paket 3</dt>
            <dd className="font-bold">{formatRupiah(product.prices.paket3)}</dd>
          </div>
        </dl>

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
                  className="block h-7 w-7 rounded-full border border-line ring-offset-2 ring-offset-cream peer-checked:ring-2 peer-checked:ring-navy peer-focus-visible:ring-2 peer-focus-visible:ring-navy"
                  style={{ backgroundColor: COLORS[c].hex }}
                />
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-3">
          <legend className="sr-only">Pilih satuan atau paket 3</legend>
          <div className="grid grid-cols-2 gap-1 rounded-full bg-beige p-1">
            {packOptions.map((opt) => (
              <label key={opt.id} className="cursor-pointer">
                <input
                  type="radio"
                  name={`${product.slug}-paket`}
                  value={opt.id}
                  checked={pack === opt.id}
                  onChange={() => setPack(opt.id)}
                  className="peer sr-only"
                />
                <span className="block rounded-full px-1 py-1.5 text-center text-sm font-bold text-navy peer-checked:bg-navy peer-checked:text-cream peer-focus-visible:outline-3 peer-focus-visible:outline-navy">
                  {opt.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <p className="mt-2 min-h-6 text-center">
          {pack === 'paket3' && savings > 0 && (
            <span className="inline-block rounded-full bg-yellow px-2.5 py-0.5 font-mono text-xs font-bold text-navy tabular-nums">
              Hemat {formatRupiah(savings)}
            </span>
          )}
        </p>

        <a
          href={waLink(orderMessage(product, pack, color))}
          target="_blank"
          rel="noopener noreferrer"
          className="btn mt-auto w-full bg-navy px-4 text-cream hover:bg-[#1a2d55]"
          aria-label={`Order ${product.name} ${pack === 'paket3' ? 'paket 3' : 'satuan'} warna ${COLORS[color].label} via WhatsApp`}
        >
          Order
        </a>
      </div>
    </article>
  )
}
