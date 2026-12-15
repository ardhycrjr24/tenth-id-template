# Tenth — template landing page (Bahasa Indonesia)

Kartu rekaan untuk pekerja lepas: setiap pembayaran dibagi begitu masuk, jadi porsi pajak sudah disisihkan sebelum bisa terpakai.

Template ini adalah terjemahan dan lokalisasi ke Bahasa Indonesia dari [Tenth](https://github.com/ln-dev7/landing-pages/tree/master/landing-pages/tenth) (MIT, oleh [LN](https://lndev.me)), bagian dari koleksi `ln-dev7/landing-pages`.

Perubahan dari versi asli:
- Seluruh copy, metadata, dan halaman 404 diterjemahkan ke Bahasa Indonesia
- Mata uang USD → IDR (format `id-ID`, angka disesuaikan jadi rupiah yang wajar)
- Nama klien dan toko pada contoh diindonesiakan
- Atribusi lisensi asli dipertahankan

## Jalankan

```sh
pnpm install
pnpm dev
```

Buka http://localhost:3000.

Build produksi:

```sh
pnpm build && pnpm start
```

Stack: Next.js · React · Tailwind CSS · shadcn/ui (Base UI) yang sudah dikustomisasi. Font lokal (Hedvig Letters Serif, Reddit Sans — SIL OFL). Angka animasi pakai NumberFlow, micro-interaction pakai Motion. Preferensi reduced-motion dihormati; navigasi keyboard jalan.

## Bagian yang bisa diubah

| File | Isi |
|---|---|
| `components/tenth.tsx` | Semua copy halaman: hero, langkah, kalkulator, kartu, harga, FAQ |
| `components/kit.tsx` | Teks toast, kredit di footer, menu ponsel |
| `app/layout.tsx` | `lang="id"`, title, description, keywords, themeColor |
| `app/not-found.tsx` | Halaman 404 |
| `app/globals.css` | Token warna, tipografi, layout (Tailwind 4) |
| `app/fonts/` | Font + lisensi OFL |

## Kredit & lisensi

- Kode: MIT (karya asli © 2026 LN, https://lndev.me) — lihat `LICENSE`
- Font: Hedvig Letters Serif & Reddit Sans (SIL Open Font License, file lisensi ada di `app/fonts/`)
- Ikon: Lucide (ISC). Angka animasi: [NumberFlow](https://number-flow.barvian.me) (MIT). Micro-interaction: [Motion](https://motion.dev) (MIT).

Kartu, orang, angka, dan harga di halaman ini fiktif. Tidak ada yang merupakan saran keuangan atau pajak.
