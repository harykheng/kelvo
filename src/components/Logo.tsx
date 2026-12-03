interface LogoProps {
  /** font-size dalam px; SVG kaos kaki diskalakan proporsional (basis 44px). */
  size?: number
  variant?: 'light' | 'dark'
  className?: string
}

/** Logo resmi Kelvo: "ke" + huruf l berbentuk kaos kaki + "vo". Jangan digambar ulang. */
export default function Logo({ size = 44, variant = 'light', className = '' }: LogoProps) {
  const color = variant === 'light' ? '#0F1E3D' : '#F6F0E6'
  const k = size / 44
  return (
    <span
      role="img"
      aria-label="kelvo"
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        fontFamily: 'Rubik, sans-serif',
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1,
        letterSpacing: '-0.02em',
        color,
      }}
    >
      <span aria-hidden="true">ke</span>
      <svg
        aria-hidden="true"
        width={26 * k}
        height={37 * k}
        viewBox="0 0 84 120"
        style={{ margin: `0 ${-4 * k}px 0 ${1 * k}px`, position: 'relative', top: 1 * k }}
      >
        <path
          d="M13 0 H33 Q36 0 36 3 V80 Q36 86 42 88 L70 96 Q82 100 81 110 Q80 120 68 120 L26 120 Q10 120 10 103 V3 Q10 0 13 0 Z"
          fill={color}
        />
        <rect x="10" y="12" width="26" height="7" fill="#FFD23F" />
        <rect x="10" y="25" width="26" height="7" fill="#FFD23F" />
      </svg>
      <span aria-hidden="true">vo</span>
    </span>
  )
}
