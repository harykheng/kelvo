import type { CSSProperties } from 'react'
import { products } from '../data/products'
import { formatRupiah } from '../lib/format'
import { paket3SavingsPercent, perPair } from '../lib/pricing'

export default function WhyPaket3() {
  const maxSatuan = Math.max(...products.map((p) => p.prices.satuan))
  const maxPct = Math.max(...products.map(paket3SavingsPercent))

  return (
    <section id="paket-3" className="scroll-mt-16 bg-navy text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div data-reveal>
          <p className="label text-muted-light">Kenapa paket 3</p>
          <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-5xl">
            Ambil tiga, per pasangnya lebih ringan.
          </h2>
          <p className="mt-8 font-mono text-6xl font-bold text-yellow tabular-nums sm:text-7xl">
            {maxPct}%
          </p>
          <p className="mt-1 text-muted-light">hemat maksimal per pasang, dibanding beli satuan.</p>

          <div className="mt-10 flex gap-4 rounded-2xl bg-cream p-5 text-navy">
            <svg viewBox="0 0 40 40" className="h-11 w-11 shrink-0" aria-hidden="true">
              <path
                d="M20 4 L33 9 V19 C33 27 27 33 20 36 C13 33 7 27 7 19 V9 Z"
                fill="#F6F0E6"
                stroke="#0F1E3D"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path d="M14 20 L18.5 24.5 L26.5 15.5" fill="none" stroke="#FFD23F" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div>
              <h3 className="font-bold">Garansi 30 hari, khusus paket 3</h3>
              <p className="mt-1 text-sm text-muted">
                Bolong atau melorot? Diganti gratis ongkir, tanpa kirim balik barang. Klaim lewat chat
                dengan foto dan nomor pesanan.
              </p>
            </div>
          </div>
        </div>

        <div data-reveal style={{ '--d': '120ms' } as CSSProperties} className="lg:pt-2">
          <div className="flex items-center gap-5 font-mono text-xs text-muted-light">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-5 rounded-full bg-white/25" /> Satuan
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-5 rounded-full bg-yellow" /> Paket 3
            </span>
            <span className="ml-auto">harga per pasang</span>
          </div>

          <ul className="mt-5 divide-y divide-white/10">
            {products.map((p, i) => {
              const pair = perPair(p)
              return (
                <li key={p.slug} className="py-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-bold">{p.name}</h3>
                    <span className="rounded-full bg-yellow px-2 py-0.5 font-mono text-xs font-bold text-navy">
                      −{paket3SavingsPercent(p)}%
                    </span>
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <div
                      className="grow-bar flex h-8 items-center justify-end rounded-full bg-white/15 px-3"
                      style={{ width: `${(pair.satuan / maxSatuan) * 100}%`, '--d': `${200 + i * 120}ms` } as CSSProperties}
                    >
                      <span className="font-mono text-sm tabular-nums">{formatRupiah(pair.satuan)}</span>
                    </div>
                    <div
                      className="grow-bar flex h-8 items-center justify-end rounded-full bg-yellow px-3 text-navy"
                      style={{ width: `${(pair.paket3 / maxSatuan) * 100}%`, '--d': `${300 + i * 120}ms` } as CSSProperties}
                    >
                      <span className="font-mono text-sm font-bold tabular-nums">{formatRupiah(pair.paket3)}</span>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
          <p className="mt-2 font-mono text-xs text-muted-light">
            Paket 3 per pasang = harga paket ÷ 3, dibulatkan ke rupiah terdekat.
          </p>
        </div>
      </div>
    </section>
  )
}
