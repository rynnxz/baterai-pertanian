# Baterai & Energi untuk Pertanian

Presentasi interaktif berbasis **Slidev** disertai halaman bacaan statis (`/materi`) lengkap dengan data terverifikasi dan 20 daftar pustaka.

## Tampilan & Rute

| Rute | Isi |
|---|---|
| `/` (serta `/1`, `/2`, dst.) | Presentasi Slidev (19 slide, animasi interaktif, speaker notes) |
| `/materi` | Halaman bacaan responsif (mode terang/gelap, daftar isi menempel, pemilih alat tani, glosarium, cetak PDF, daftar pustaka) |

## Struktur Berkas Utama

```text
/
├─ slides.md               # 19 slide Slidev + speaker notes
├─ components/             # Komponen Vue animasi (CountUp, BatteryGauge, EnergyFlow, dll.)
├─ styles/index.css        # Tema warna, tipografi Fontsource, aturan gerak
├─ public/
│  ├─ favicon.svg
│  ├─ og-card.svg
│  └─ materi/              # Halaman /materi statis (HTML, CSS, JS, font woff2)
├─ vercel.json             # Konfigurasi build & routing SPA vs /materi
├─ NASKAH.md               # Naskah bicara, kartu hafalan, 10 antisipasi pertanyaan dosen
├─ VERIFIKASI.md           # Audit sumber dan status verifikasi tiap klaim/angka
└─ NOTES-sumber-tugas.md   # Catatan internal dari berkas soal (tidak dipublikasikan)
```

## Menjalankan Lokal

Prasyarat: Node.js LTS dan `pnpm`.

```bash
pnpm install
pnpm dev
```

- Buka presentasi di `http://localhost:3030/`
- Buka presenter mode (dengan speaker notes) di `http://localhost:3030/presenter`
- Buka halaman materi di `http://localhost:3030/materi/`

## Build Produksi

```bash
pnpm build
```

Hasil build tersimpan di folder `dist/`. Folder `public/materi/` ikut tersalin ke `dist/materi/`.

## Deploy ke Vercel

Jika Vercel CLI belum terpasang atau belum login:

```bash
npx vercel login
npx vercel --prod
```

Saat diminta nama proyek, gunakan slug `baterai-pertanian` (atau sesuai keinginan) agar URL publik menjadi `https://baterai-pertanian.vercel.app/` dan `https://baterai-pertanian.vercel.app/materi`.

## Sebelum Presentasi

Ganti teks placeholder `Kelompok <isi nanti>` dengan nama kelompok/anggota pada dua berkas:

- `slides.md` (Slide 1 dan Slide 19)
- `public/materi/index.html` (bagian header materi dan footer)
