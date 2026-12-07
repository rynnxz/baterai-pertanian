# Peta Pemangkasan Slide (25 Slide -> 12 Slide)

Cadangan versi lengkap 25 slide tersimpan di `slides.lengkap.md` dan branch git `backup/slides-lengkap-25`. Seluruh detail yang dipadatkan atau dikeluarkan dari slide sudah diverifikasi tersedia lengkap di halaman bacaan `/materi` (`public/materi/index.html`) tanpa mengubah daftar pustaka `[1]`–`[30]`.

## Ringkasan Perubahan

- **Sebelum:** 25 slide (durasi 13–18 menit)
- **Sesudah:** 12 slide (perkiraan durasi **7–10 menit**, ~40–50 detik per slide)
- **Struktur baru:** Pembuka (Slide 1–2) -> Jenis Baterai Pertanian (Slide 3–7) -> Rumus & Contoh Hitung (Slide 8–9) -> Sumber Energi Masa Depan (Slide 10–11) -> Kesimpulan (Slide 12)

## Pemetaan Slide Lama ke Slide Baru

| Slide Lama | Judul Lama | Nasib | Tujuan | Keterangan & Lokasi Detail di `/materi` |
|---|---|---|---|---|
| 01 | Cover (Baterai & Energi untuk Pertanian) | **Dipertahankan** | Slide 01 | Tetap menjadi cover sekaligus hook 1 kalimat (`Dari aki traktor sampai mikrogrid lahan`). |
| 02 | Konteks Energi Pangan (30%) | **Dipertahankan** | Slide 02 | Visual `<CountUp 30%>` + 2 kartu masalah & peran baterai tetap utuh. |
| 03 | Peta Alur Pembahasan (3 kotak agenda) | **Dibuang (pengisi)** | Diganti Slide 03 (Peta Jenis Baterai) | Agenda pengisi dihilangkan agar presentasi langsung padat isi. |
| 04 | Pembuka Bagian 01 (Jenis Baterai) | **Digabung** | Slide 03 | Pembuka bagian digabung langsung menjadi peta sekali lihat seluruh jenis baterai pertanian. |
| 05 | Timbal-Asam (Flooded, AGM, Gel) | **Dipertahankan** | Slide 04 | Tetap membawa `<BatteryGauge>` batas DoD 50% dan foto fisik aki AGM. |
| 06 | Lithium-Ion (LFP vs NMC) | **Digabung** | Slide 05 | Dipertahankan dengan 2 foto sel & `<SpecBar>`, dilengkapi angka kunci alat nyata dari Slide 07 lama. |
| 07 | Contoh Nyata (Fendt e100 Vario & DJI Agras T50) | **Digabung + dipindah detail ke `/materi`** | Slide 05 & `/materi#bat-lithium` | Angka kunci (`100 kWh` & `1,57 kWh / 9-12 mnt`) masuk ke kartu LFP/NMC Slide 05; spesifikasi lengkap (torsi 347 Nm, DC 80 kW, bobot 12,1 kg) tetap utuh di `/materi#bat-lithium`. |
| 08 | Baterai Nikel (NiMH & NiCd) | **Digabung** | Slide 06 | Masuk kartu 1 pada slide gabungan "Baterai Lain" lengkap dengan foto fisik sel NiCd/NiMH; uraian penuh di `/materi#bat-nikel`. |
| 09 | Flow Battery (VRFB) | **Digabung** | Slide 06 | Masuk kartu 2 pada Slide 06 lengkap dengan foto unit VRFB UNSW; diagram tangki & rincian stack vs elektrolit tersedia di `/materi#bat-flow`. |
| 10 | Sodium-Ion & Solid-State | **Digabung** | Slide 06 | Masuk kartu 3 pada Slide 06 lengkap dengan foto sel Sodium-ion; analisis kesiapan 2024–2030 & pasca-2030 di `/materi#bat-baru`. |
| 11 | Pelengkap: Superkapasitor (HESS) | **Digabung** | Slide 06 | Masuk kartu 4 pada Slide 06 lengkap dengan foto modul superkapasitor; grafik lonjakan daya & studi HESS di `/materi#bat-superkapasitor`. |
| 12 | Tabel Perbandingan Spesifikasi | **Digabung** | Slide 07 | Disatukan dengan matriks pemilihan alat agar audiens langsung melihat angka + kecocokan alat dalam satu tabel; tabel 8 baris lengkap tetap di `/materi#perbandingan`. |
| 13 | Matriks Pemilihan Alat Pertanian | **Digabung** | Slide 07 | Disatukan ke Slide 07; pemilih interaktif 5 tab alat tani tetap ada di `/materi#perbandingan`. |
| 14 | Rumus 01: Dasar Energi & Susunan Sel (`nS mP`) | **Digabung + detail ke `/materi`** | Slide 08 & `/materi#rumus-dasar` | Rumus inti `E = V x Ah` masuk Slide 08; rincian seri-paralel `4S2P` & `14S6P` tersedia di `/materi#rumus-dasar` dan `#contoh-soal`. |
| 15 | Rumus 02: C-rate & Arus Maksimal | **Digabung + detail ke `/materi`** | Slide 08 & `/materi#rumus-dasar` | Rumus `C-rate = I / C_nom` + rentang Pb/LFP/NMC masuk Slide 08; penjelasan lengkap & contoh drone 10C ada di `/materi#rumus-dasar` dan `#contoh-soal`. |
| 16 | Rumus 03: Energi Efektif, DoD & Peukert | **Digabung + Peukert ke `/materi`** | Slide 08 & `/materi#rumus-efektif` | `E_usable`, `t = E_usable / P`, dan `<BatteryGauge>` masuk Slide 08; rumus Peukert (`k = 1,25`) disebut singkat di speaker notes dan dibahas tuntas di `/materi#rumus-efektif`. |
| 17 | Rumus 04: Waktu Pengisian & Faktor Rugi | **Digabung + tahapan ke `/materi`** | Slide 08–09 & `/materi#rumus-cas` | Rumus `t_cas` masuk Slide 08 & dipraktikkan di Slide 09 (`6,00 jam`); uraian CC-CV vs Bulk-Absorption-Float tersedia di `/materi#rumus-cas`. |
| 18 | Contoh Hitung Pompa Irigasi Surya | **Dipertahankan & dilengkapi** | Slide 09 | Tetap jadi slide contoh hitung langkah demi langkah (`1.200 Wh -> 510 Wh -> 8,50 jam`) ditambah langkah ke-4 waktu cas (`6,00 jam`) dengan animasi `<CountUp>`. |
| 19 | Perancangan Kapasitas Baterai Lahan & Panel PV | **Dipindah ke `/materi`** | `/materi#rumus-rancang` & `#contoh-soal` | Rumus `C_perlu`, perbandingan LFP vs Pb-Acid (106,48 vs 191,67 Ah), PSH Indonesia 4,8 jam/hari, dan kalkulator mini tersedia lengkap di `/materi`. |
| 20 | Pembuka Bagian 03 (Energi Masa Depan) | **Dibuang (transisi pengisi)** | Langsung ke Slide 10 | Transisi dibawakan lisan oleh presenter agar tidak membuang 1 slide khusus judul bagian. |
| 21 | Tenaga Surya & Agrivoltaik | **Digabung** | Slide 10 | Menjadi blok utama Slide 10 lengkap dengan foto Heggelbach (`+60%` efisiensi lahan, `+50%` pendapatan pompa surya); rincian NREL & panen komoditas di `/materi#energi-surya`. |
| 22 | Biogas, Biomassa, Angin & Mikrohidro | **Digabung** | Slide 10 | Masuk jalur pelengkap malam/kontinu pada Slide 10 (`~1.000 bcme`, angin pesisir, mikrohidro irigasi); uraian lengkap di `/materi#energi-biogas` dan `#energi-angin-hidro`. |
| 23 | Hidrogen & Amonia Hijau | **Digabung** | Slide 10 | Masuk jalur realistis pada Slide 10 (`RTE 30-40%` vs Li-ion `90-95%`, pupuk & hub koperasi); rincian studi 2025 di `/materi#energi-hidrogen`. |
| 24 | Mikrogrid Hibrida & Potensi EBT Indonesia | **Dipertahankan** | Slide 11 | Tetap menampilkan diagram animasi `<EnergyFlow />` dan data ESDM 2026 (`3.687 GW`, baru terpasang `<0,5%`). |
| 25 | Kesimpulan Realistis & Penutup | **Dipertahankan** | Slide 12 | Tetap menyajikan 3 tahap transisi realistis (sekarang, menengah, pasca-2030) dan penutup tanya jawab. |
