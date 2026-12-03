import type { Product } from '../data/products'

export function perPair(product: Product) {
  return {
    satuan: product.prices.satuan,
    paket3: product.prices.paket3 / 3,
  }
}

/** Selisih beli 3 satuan vs 1 paket 3. */
export function paket3Savings(product: Product): number {
  return product.prices.satuan * 3 - product.prices.paket3
}

export function paket3SavingsPercent(product: Product): number {
  return Math.round((paket3Savings(product) / (product.prices.satuan * 3)) * 100)
}
