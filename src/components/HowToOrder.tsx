import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { products } from '../data/products'
import { orderMessage } from '../lib/whatsapp'
import Logo from './Logo'

const steps = [
  { title: 'Pilih', body: 'Tentukan model, warna, dan satuan atau paket 3.' },
  { title: 'Tekan Order', body: 'WhatsApp terbuka dengan pesan yang sudah terisi.' },
  { title: 'Kirim alamat', body: 'Lengkapi alamat, lalu kami balas dengan total dan cara bayar.' },
]

const example = products[0] ? orderMessage(products[0], 'paket3', products[0].colors.at(-1) ?? 'hitam') : ''

/** Mengetik pesan contoh huruf per huruf saat terlihat. */
function useTyping(text: string) {
  const ref = useRef<HTMLDivElement>(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setN(text.length)
      return
    }
    let timer: number | undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        io.disconnect()
        timer = window.setInterval(() => {
          setN((v) => {
            if (v >= text.length) {
              window.clearInterval(timer)
              return v
            }
            return v + 1
          })
        }, 28)
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
  }, [text])

  return { ref, typed: text.slice(0, n) }
}

export default function HowToOrder() {
  const { ref, typed } = useTyping(example)

  return (
    <section id="cara-order" className="scroll-mt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 data-reveal className="text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-5xl">
            Order lewat chat,
            <br />
            tiga langkah.
          </h2>
          <ol className="relative mt-10 space-y-8">
            <span aria-hidden="true" className="absolute top-5 bottom-5 left-5 w-px border-l-2 border-dashed border-line" />
            {steps.map((s, i) => (
              <li
                key={s.title}
                data-reveal
                style={{ '--d': `${i * 120}ms` } as CSSProperties}
                className="relative flex gap-5"
              >
                <span
                  aria-hidden="true"
                  className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-mono text-lg font-bold text-yellow"
                >
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <figure data-reveal style={{ '--d': '150ms' } as CSSProperties} className="rounded-[22px] bg-beige-2 p-4 sm:p-6">
          <div className="flex items-center gap-3 border-b border-line pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream">
              <Logo size={13} />
            </span>
            <div>
              <p className="font-bold leading-tight">Kelvo Socks</p>
              <p className="font-mono text-xs text-muted">WhatsApp</p>
            </div>
          </div>
          <div ref={ref} className="flex min-h-56 flex-col justify-end py-6">
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-navy px-4 py-3 text-cream" aria-hidden="true">
              <p className="leading-relaxed">
                {typed}
                <span className="ml-0.5 inline-block h-[1.1em] w-0.5 translate-y-[3px] animate-blink bg-yellow" />
              </p>
            </div>
          </div>
          <figcaption className="font-mono text-xs text-muted">
            <span className="sr-only">Contoh pesan: {example}</span>
            Contoh pesan otomatis dari tombol Order.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
