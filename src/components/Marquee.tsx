const items = [
  'everyday socks',
  'all size 37–42',
  'beli satuan atau paket 3',
  'garansi 30 hari untuk paket 3',
  'order lewat whatsapp',
]

export default function Marquee() {
  return (
    <div className="overflow-hidden bg-navy py-3.5 text-cream" aria-label={items.join(', ')} role="note">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden="true" className="flex shrink-0 items-center">
            {[...items, ...items].map((t, i) => (
              <li key={i} className="flex items-center font-mono text-sm uppercase tracking-[0.08em]">
                <span className="px-6">{t}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-yellow" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
