# Kelvo Socks — katalog

Katalog satu halaman, order via WhatsApp (tanpa keranjang/pembayaran online).
React + Vite + TypeScript + Tailwind v4. Deploy: Cloudflare Pages → `kelvo.studioharel.id`.

## Yang sering diubah

| Apa | File |
|---|---|
| Harga, warna, deskripsi produk | `src/data/products.ts` |
| Nomor WA, link Shopee & Instagram | `src/config.ts` |
| FAQ | `src/data/faq.ts` (jawaban bertanda `TODO` masih placeholder) |
| Warna & font brand | blok `@theme` di `src/index.css` |
| Meta title/description, OG | `index.html` |

Foto produk: taruh di `public/products/{slug}.jpg` (`daily-ankle`, `low`, `grip`, `cushion`), rasio 1:1, latar beige `#E1D4C1`.
Kalau file belum ada, kartu otomatis menampilkan placeholder.

OG image: `public/og-image.jpg` (1200×630) masih placeholder teks — ganti dengan versi berfoto.

## Perintah

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck (tsc -b) + build ke dist/
```

## Cloudflare Pages

| Setting | Nilai |
|---|---|
| Framework preset | Vite (atau None) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node | 22 (dibaca dari `.node-version`) |

Setiap push ke `main` = deploy production.
