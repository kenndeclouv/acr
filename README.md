# Auto Club Raise (ACR)

Website komunitas anak motor **Auto Club Raise / Club RAISE / 651 Motoring**, berbasis di Malang.
Motor apa aja, ketemuan, ngopi santai.

🌐 https://acraise.my.id

## Stack

- HTML, CSS, dan JS biasa (tanpa framework, tanpa build)
- [GSAP](https://gsap.com) + ScrollTrigger dari CDN untuk animasi
- Font: Archivo dan Noto Sans JP (Google Fonts)
- Node.js + [sharp](https://sharp.pixelplumbing.com) hanya untuk optimasi foto member

## Struktur

```
acr/
├── index.html              # halaman utama (tentang, rules, gabung)
├── member/
│   └── index.html          # halaman daftar member
├── assets/image/member/    # foto motor member (.webp)
├── scripts/
│   └── optimize.mjs        # konversi dan resize foto member
├── logo.webp
├── og-image.png            # gambar preview saat link dishare (1200x630)
├── favicon.ico, favicon-*.png, apple-touch-icon.png
└── package.json
```

## Menjalankan

Website ini statis, tinggal buka `index.html` di browser. Lebih enak pakai Live Server (VS Code) supaya link seperti `/member/` jalan.

## Menambah member

Buka `member/index.html`, cari array `MEMBERS` di bagian `<script>`, lalu tambahkan satu baris:

```js
{ nama: "Ken", motor: "R15", tipe: "Sport", role: "Member", foto: "/assets/image/member/ken.webp" },
```

| Field   | Isi                                                        |
| ------- | ---------------------------------------------------------- |
| `nama`  | Nama atau nickname                                         |
| `motor` | Motornya                                                   |
| `tipe`  | Kategori untuk tombol filter (Sport, Matic, Bebek, Klasik) |
| `role`  | Keterangan kecil (Founder, Member, dll)                    |
| `foto`  | Path foto motor. Kosongkan untuk tampil placeholder        |

Daftar, nomor urut, dan tombol filter dibuat otomatis dari array ini.

## Optimasi foto member

Semua foto di `assets/image/member/` sebaiknya seragam **800 × 600 px (4:3) WebP**.
Taruh foto asli (jpg, png, atau webp) di folder itu, lalu dari root project jalankan:

```bash
npm install        # sekali saja
npm run img        # konversi, file asli dibiarkan
npm run img:clean  # konversi, file asli (jpg/png) dihapus
```

Script ini otomatis crop dari tengah, meluruskan foto HP yang miring, dan membuang metadata (termasuk lokasi GPS). File `.webp` yang sudah 800 × 600 dilewati.

## Catatan

- Preview foto: di desktop muncul saat hover, di HP muncul saat baris member di-tap.
- Ganti `https://acraise.my.id` di blok SEO (`<head>`) kalau domain berubah.
- Teks Jepang di halaman bersifat dekoratif. Ubah langsung di HTML kalau ada yang kurang pas.

---

_Stop jomok saaken bojomu._
