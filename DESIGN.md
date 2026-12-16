# DESIGN.md: Anak Terubuk Dev (template Tenth)

Catatan arah desain dan aturan teknis setelah audit `better-typography`, `better-colors`, dan `mobile-native`.
Arah visual asli berasal dari template Tenth (LN, MIT); dokumen ini mencatat perubahan dan batasannya.

## Palet

Nilai warna disimpan sekali sebagai token di `app/globals.css` (`:root`). Tidak ada hex literal di aturan CSS lain.

| Token | Nilai | Peran |
|---|---|---|
| `--bg` | `#f6eef4` | kanvas halaman |
| `--ink` | `#2c1630` | teks utama, 14,6:1 di atas kanvas |
| `--muted` | `#705a73` | teks sekunder, 5,4:1 di atas kanvas |
| `--deep` / `--accent` | `#45204a` | permukaan gelap, tombol utama |
| `--gold` | `#e6c58d` | aksen chip dan angka sisihan |
| `--soft`, `--mauve-300`, `--mauve-400`, `--plum-500`, `--gold-soft`, `--gold-mid`, `--gold-deep` | lihat CSS | primitif tambahan untuk gradien dan garis |

Kontras terukur dari hasil render: teks di atas kanvas 14,59:1, teks sekunder 5,43:1, teks tombol di atas tombol 13,47:1. Semua di atas WCAG AA.

## Tipografi

- `font-size` memakai `rem`, bukan `px`, supaya ukuran font pilihan pembaca tetap berlaku.
- Line-height unitless (`1.5` sampai `1.7`), letter-spacing hanya di elemen kecil.
- Judul memakai `text-wrap: balance`, paragraf `text-wrap: pretty`.
- Lebar baca dibatasi `min(36rem, 100%)` pada paragraf panjang (`.hero-sub`, `.lede`, `.tile p`, `.plan p`, `.fine`). Pada font serif ini 36rem kira-kira 61 karakter, di dalam rentang 60 sampai 75.
- Angka yang berubah (saldo, harga, kalkulator, nomor kartu) memakai `font-variant-numeric: tabular-nums` supaya digit tidak bergeser saat nilainya berubah.
- Berat huruf yang dipakai 400 sampai 600; tidak ada berat di bawah 400 pada teks kecil.

## Sentuhan dan mobile

- `-webkit-tap-highlight-color: transparent` dan `touch-action: manipulation` di `body`.
- Di lebar sampai 640px, tombol, tautan navigasi, tombol menu, dan tombol porsi mendapat `min-height: 44px`.
- Tidak ada `100vh` tetap, jadi tidak ada bug tinggi viewport di Safari.
- Input berupa slider (range), jadi tidak memicu zoom otomatis iOS.

## Yang belum dikerjakan

- Label mono kapital dan kartu-kartu seragam masih mengikuti gaya template aslinya. Kalau mau dibersihkan, itu pekerjaan arah desain (lihat `antislop`), bukan pekerjaan tipografi.
- Belum ada uji pada perangkat fisik; semua pengukuran diambil dari browser emulasi di VPS.