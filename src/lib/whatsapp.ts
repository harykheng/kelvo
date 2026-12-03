import { WA_NUMBER } from '../config'
import { COLORS, type ColorId, type Product } from '../data/products'

export type Pack = 'satuan' | 'paket3'

export const PACK_LABEL: Record<Pack, string> = {
  satuan: 'satuan',
  paket3: 'paket 3',
}

export function waLink(message: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`
}

export function orderMessage(product: Product, pack: Pack, color: ColorId): string {
  const warna = COLORS[color].label.toLowerCase()
  return `Halo Kelvo, saya mau order ${product.name} ${PACK_LABEL[pack]} warna ${warna}. Alamat saya: `
}

export const GENERAL_MESSAGE = 'Halo Kelvo, saya mau order. '

if (import.meta.env.DEV && /x/i.test(WA_NUMBER)) {
  console.warn('[kelvo] WA_NUMBER di src/config.ts masih placeholder.')
}
