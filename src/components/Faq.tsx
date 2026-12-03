import { faq } from '../data/faq'

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
        <p className="label text-muted">FAQ</p>
        <h2 className="mt-2 text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-4xl">
          Yang sering ditanyakan.
        </h2>
        <span className="accent-bar mt-4" />
        <div className="mt-8 divide-y divide-line border-y border-line">
          {faq.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="font-mono text-xl leading-none transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-2 pr-8 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
