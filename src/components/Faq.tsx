import { faq } from '../data/faq'
import { waLink } from '../lib/whatsapp'

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div data-reveal className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-5xl">
            Yang sering ditanya.
          </h2>
          <p className="mt-4 text-muted">Belum ketemu jawabannya? Tanya langsung saja.</p>
          <a
            href={waLink('Halo Kelvo, saya mau tanya. ')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-6 border-2 border-navy text-navy hover:bg-navy hover:text-cream"
          >
            Tanya via WhatsApp
          </a>
        </div>
        <div data-reveal className="divide-y divide-line border-y border-line">
          {faq.map((item) => (
            <details key={item.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold transition-colors hover:text-muted [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream font-mono text-xl leading-none transition-[transform,background-color] duration-300 group-open:rotate-45 group-open:bg-yellow"
                >
                  +
                </span>
              </summary>
              <p className="faq-answer pr-12 pb-5 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

