import { useId, type CSSProperties } from 'react'
import { COLORS, type ColorId, type SockCut } from '../data/products'

/** Tinggi tepi atas kaos kaki di viewBox 84×120 (0 = crew penuh). */
const TOP: Record<SockCut, number> = { crew: 0, ankle: 38, grip: 46, low: 64 }

function sockPath(t: number) {
  return `M13 ${t} H33 Q36 ${t} 36 ${t + 3} V80 Q36 86 42 88 L70 96 Q82 100 81 110 Q80 120 68 120 L26 120 Q10 120 10 103 V${t + 3} Q10 ${t} 13 ${t} Z`
}

interface Props {
  cut: SockCut
  color: ColorId
  className?: string
  style?: CSSProperties
}

/**
 * Ilustrasi siluet (bukan foto produk) — dipakai sebagai placeholder & elemen dekoratif.
 * Semua potongan berbagi viewBox yang sama, jadi berjajar di garis dasar yang sama.
 */
export default function SockArt({ cut, color, className, style }: Props) {
  const clip = useId()
  const t = TOP[cut]
  const d = sockPath(t)
  const isWhite = color === 'putih'
  const cuff = cut === 'low' ? 5 : 11

  return (
    <svg viewBox="0 0 84 120" className={className} style={style} aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <path d={d} />
        </clipPath>
      </defs>
      <path d={d} fill={COLORS[color].hex} />
      <g clipPath={`url(#${clip})`}>
        {/* cuff */}
        <rect x="0" y={t} width="84" height={cuff} fill="#000" opacity={isWhite ? 0.07 : 0.18} />
        {/* tumit & ujung */}
        <path d="M10 98 Q10 120 26 120 L30 120 Q22 110 26 96 Z" fill="#000" opacity={isWhite ? 0.05 : 0.14} />
        <path d="M70 96 Q82 100 81 110 Q80 120 68 120 L66 120 Q72 108 64 94 Z" fill="#000" opacity={isWhite ? 0.05 : 0.14} />
        {cut === 'grip' &&
          [24, 32, 40, 48, 56, 64].map((x) => (
            <circle key={x} cx={x} cy={116} r={1.8} fill={isWhite ? '#8A8A8E' : '#FFFFFF'} opacity={0.55} />
          ))}
      </g>
      {isWhite && <path d={d} fill="none" stroke="#CDBDA5" strokeWidth="1.5" />}
    </svg>
  )
}
