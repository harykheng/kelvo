/**
 * FAQ — edit bebas. Jawaban yang ditandai TODO masih placeholder,
 * pastikan sesuai kebijakan toko sebelum dipublikasikan.
 */

export interface FaqItem {
  q: string
  a: string
}

export const faq: FaqItem[] = [
  {
    q: 'Ukurannya berapa?',
    a: 'All size dewasa, muat untuk EUR 37–42 (panjang telapak 25,5–27,5 cm).',
  },
  {
    q: 'Ada garansi?',
    a: 'Ada, 30 hari khusus paket 3 pasang. Kalau bolong atau melorot, kami ganti gratis ongkir tanpa perlu kirim balik barang. Klaim lewat chat toko dengan foto dan nomor pesanan.',
  },
  {
    // TODO: konfirmasi kebijakan campur warna dalam satu paket.
    q: 'Paket 3 boleh campur warna?',
    a: 'Tulis kombinasi warna yang kamu mau di chat WhatsApp, nanti kami konfirmasi ketersediaannya.',
  },
  {
    // TODO: isi metode pembayaran yang dipakai.
    q: 'Bayarnya bagaimana?',
    a: 'Setelah alamat kamu masuk, kami kirim total harga, ongkir, dan cara pembayaran lewat WhatsApp.',
  },
  {
    // TODO: isi kota asal pengiriman dan kurir yang tersedia.
    q: 'Berapa lama pengirimannya?',
    a: 'Tergantung alamat dan kurir. Estimasinya kami infokan di chat sebelum kamu bayar.',
  },
  {
    q: 'Bisa beli lewat Shopee?',
    a: 'Bisa. Tautan toko Shopee Kelvo ada di bagian bawah halaman ini.',
  },
]
