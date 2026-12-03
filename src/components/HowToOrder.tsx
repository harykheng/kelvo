const steps = [
  { title: 'Pilih', body: 'Tentukan model, warna, dan satuan atau paket 3.' },
  { title: 'Klik Order', body: 'WhatsApp terbuka dengan pesan yang sudah terisi otomatis.' },
  { title: 'Kirim alamat', body: 'Lengkapi alamat di chat, lalu kami kirim total dan cara bayar.' },
]

export default function HowToOrder() {
  return (
    <section id="cara-order" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <p className="label text-muted">Cara order</p>
        <h2 className="mt-2 text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-4xl">
          Tiga langkah, lewat WhatsApp.
        </h2>
        <span className="accent-bar mt-4" />
        <ol className="mt-8 grid gap-3 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-2xl bg-cream p-5">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-mono text-lg font-bold text-yellow"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-1 text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
