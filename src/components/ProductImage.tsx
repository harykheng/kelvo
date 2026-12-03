import { useState } from 'react'

interface Props {
  slug: string
  name: string
}

/** Foto dari /public/products/{slug}.jpg, fallback ke placeholder beige kalau file belum ada. */
export default function ProductImage({ slug, name }: Props) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative aspect-square overflow-hidden rounded-xl bg-beige-2">
      {failed ? (
        <div className="flex h-full flex-col items-center justify-center gap-2 p-3 text-center">
          <svg viewBox="0 0 84 120" className="h-12 w-9 opacity-40" aria-hidden="true">
            <path
              d="M13 0 H33 Q36 0 36 3 V80 Q36 86 42 88 L70 96 Q82 100 81 110 Q80 120 68 120 L26 120 Q10 120 10 103 V3 Q10 0 13 0 Z"
              fill="none"
              stroke="#0F1E3D"
              strokeWidth="5"
            />
          </svg>
          <span className="label text-muted">{name}</span>
        </div>
      ) : (
        <img
          src={`/products/${slug}.jpg`}
          alt={`Kaos kaki Kelvo ${name}`}
          loading="lazy"
          decoding="async"
          width={800}
          height={800}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  )
}
