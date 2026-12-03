import { products } from '../data/products'
import { formatRupiah } from '../lib/format'
import { paket3Savings, paket3SavingsPercent, perPair } from '../lib/pricing'

export default function WhyPaket3() {
  return (
    <section id="paket-3" className="scroll-mt-16 bg-navy text-cream">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <p className="label text-muted-light">Kenapa paket 3</p>
        <h2 className="mt-2 text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-4xl">
          Harga per pasang lebih murah.
        </h2>
        <span className="accent-bar mt-4" />
        <p className="mt-5 max-w-2xl text-muted-light">
          Paket 3 juga dapat garansi 30 hari: kalau bolong atau melorot, diganti gratis ongkir
          tanpa kirim balik barang.
        </p>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => {
            const pair = perPair(p)
            const savings = paket3Savings(p)
            return (
              <li key={p.slug} className="rounded-2xl border border-white/15 p-5">
                <h3 className="text-xl font-extrabold tracking-[-0.02em]">{p.name}</h3>
                <p className="label mt-1 text-muted-light">Harga per pasang</p>
                <dl className="mt-3 space-y-2 font-mono tabular-nums">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-sm text-muted-light">Satuan</dt>
                    <dd>{formatRupiah(pair.satuan)}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-sm text-muted-light">Paket 3</dt>
                    <dd className="text-lg font-bold text-yellow">{formatRupiah(pair.paket3)}</dd>
                  </div>
                </dl>
                {savings > 0 && (
                  <p className="mt-4 border-t border-white/15 pt-3 font-mono text-sm text-muted-light tabular-nums">
                    Hemat <span className="font-bold text-yellow">{formatRupiah(savings)}</span>{' '}
                    ({paket3SavingsPercent(p)}%) dibanding beli 3 satuan
                  </p>
                )}
              </li>
            )
          })}
        </ul>
        <p className="mt-4 font-mono text-xs text-muted-light">
          Harga per pasang paket 3 dibulatkan ke rupiah terdekat.
        </p>
      </div>
    </section>
  )
}
