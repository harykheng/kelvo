/**
 * Semua data produk ada di sini. Harga dalam Rupiah (angka bulat, tanpa titik).
 * Foto dibaca dari /public/products/{slug}.jpg — kalau belum ada, otomatis tampil placeholder.
 */

export type ColorId = 'hitam' | 'putih' | 'abu' | 'navy'

export const COLORS: Record<ColorId, { label: string; hex: string }> = {
  hitam: { label: 'Hitam', hex: '#1B1B1E' },
  putih: { label: 'Putih', hex: '#FFFFFF' },
  abu: { label: 'Abu', hex: '#8A8A8E' },
  navy: { label: 'Navy', hex: '#22305A' },
}

export interface Product {
  slug: string
  name: string
  description: string
  prices: {
    satuan: number
    paket3: number
  }
  colors: ColorId[]
}

export const products: Product[] = [
  {
    slug: 'daily-ankle',
    name: 'Daily Ankle',
    description: 'Ankle ±13 cm, rib di bagian atas.',
    prices: { satuan: 16900, paket3: 32900 },
    colors: ['hitam', 'putih', 'abu', 'navy'],
  },
  {
    slug: 'low',
    name: 'Low',
    description: 'Potongan rendah untuk sneakers.',
    prices: { satuan: 16900, paket3: 35900 },
    colors: ['hitam', 'putih', 'abu'],
  },
  {
    slug: 'grip',
    name: 'Grip',
    description: 'Bintik antislip di telapak.',
    prices: { satuan: 19900, paket3: 47900 },
    colors: ['hitam', 'putih'],
  },
  {
    slug: 'cushion',
    name: 'Cushion',
    description: 'Crew, tebal di bagian telapak.',
    prices: { satuan: 22900, paket3: 52900 },
    colors: ['hitam', 'putih'],
  },
]
