import type { CSSProperties } from 'react'
import { products } from '../data/products'
import { paket3SavingsPercent } from '../lib/pricing'
import SockArt from './SockArt'

// Urut dari yang terpendek, satu garis dasar (sesuai panduan foto berjajar).
const ORDER = ['low', 'grip', 'daily-ankle', 'cushion']

export default function HeroArt() {
  const lineup = ORDER.map((slug) => products.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => !!p,
  )
  const maxPct = Math.max(...products.map(paket3SavingsPercent))
  const colorCount = new Set(products.flatMap((p) => p.colors)).size

  return (
    <div className="relative animate-fade-up" style={{ animationDelay: '250ms' }}>
      <div className="relative aspect-[3/2] overflow-hidden rounded-[22px] bg-beige-2">
        <div className="absolute inset-x-[7%] bottom-[20%] flex items-end justify-between gap-[3%]">
          {lineup.map((p, i) => (
            <div key={p.slug} className="group flex w-[22%] flex-col items-center">
              <SockArt
                cut={p.cut}
                color={p.featuredColor}
                className="w-full animate-float drop-shadow-[0_6px_6px_rgba(15,30,61,0.18)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:-rotate-6"
                style={{ animationDelay: `${i * -1.4}s` }}
              />
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="absolute inset-x-[5%] bottom-[20%] h-px bg-line" />
        <div className="absolute inset-x-[7%] bottom-[8%] flex justify-between gap-[3%]">
          {lineup.map((p) => (
            <span key={p.slug} className="w-[22%] text-center font-mono text-[10px] uppercase tracking-[0.06em] text-muted sm:text-xs">
              {p.name.replace('Daily ', '')}
            </span>
          ))}
        </div>

        <span
          className="absolute top-4 left-4 animate-pop rounded-full bg-navy px-3 py-1 font-mono text-xs font-bold text-yellow sm:top-5 sm:left-5"
          style={{ animationDelay: '700ms' }}
        >
          {products.length} model · {colorCount} warna
        </span>
        <span
          className="absolute top-12 left-4 animate-pop sm:left-auto rounded-full bg-yellow px-3 py-1 font-mono text-xs font-bold text-navy sm:top-5 sm:right-5"
          style={{ '--r': '4deg', animationDelay: '850ms' } as CSSProperties}
        >
          Paket 3 hemat s/d {maxPct}%
        </span>
      </div>
    </div>
  )
}
