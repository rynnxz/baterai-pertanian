# Log Verifikasi Data & Sumber

Dokumen ini mencatat status verifikasi setiap klaim dan angka penting yang muncul di `slides.md` maupun `public/materi/index.html`. Seluruh 20 URL sumber dibuka dan diperiksa langsung pada **7 Desember 2026**.

## Ringkasan Status

- **Terverifikasi:** angka atau pernyataan dibaca langsung dari laman resmi, jurnal ilmiah *peer-reviewed* (MDPI), lembaga internasional (IEA, FAO/IRENA, NREL, PNNL, Fraunhofer ISE, European Commission, Kementerian ESDM RI), atau lembar spesifikasi pabrikan resmi yang mengembalikan status HTTP 200.
- **Perkiraan / Rentang Literatur:** angka disintesis dari beberapa tinjauan pustaka karena masih berkembang (terutama Sodium-ion dan superkapasitor generik) atau memiliki variasi antar konfigurasi; rentang dan alasan perbedaan dijelaskan jujur di halaman `/materi`.

## Tabel Verifikasi Klaim Penting

| No | Klaim / Angka | Lokasi | Sumber | Status | Catatan |
|---|---|---|---|---|---|
| 1 | Rantai pangan-pertanian menyerap ~30% energi dunia dan ~1/3 emisi GRK global | Slide 2, `/materi` | FAO & IRENA (2021) `[12]` | Terverifikasi | Tercantum langsung di rilis resmi FAO-IRENA COP26. |
| 2 | Pompa irigasi surya menaikkan pendapatan petani India minimal 50%; hasil panen petani kecil Rwanda naik ~1/3 | Slide 15, `/materi` | FAO & IRENA (2021) `[12]` | Terverifikasi | Dibandingkan terhadap pertanian tadah hujan. |
| 3 | Harga baterai Lithium-ion turun 90% sejak 2010; LFP menguasai 80% BESS baru dan 40% EV (2023) | Slide 6, `/materi` | IEA (2024) `[1]` | Terverifikasi | Tercantum di *Executive Summary: Batteries and Secure Energy Transitions*. |
| 4 | Timbal-asam: densitas 30-50 Wh/kg, 500-1.000 siklus, RTE 75-80%, daur ulang >95% | Slide 5, 12, `/materi` | Gharbia et al. (2026) `[2]`, Stanchev & Hinov (2025) `[4]` | Terverifikasi | Gharbia et al. mencatat RTE 70-90%; Stanchev & Hinov 75-80% (rata-rata ~78%). |
| 5 | Timbal-asam sebaiknya tidak dikuras melebihi 50% DoD | Slide 5, `/materi` | Konsensus teknis industri / PNNL `[7]` | Perkiraan | Batas praktik desain umum aki deep-cycle timbal-asam agar siklus tidak turun drastis; bervariasi tiap pabrikan. |
| 6 | LFP: hingga 220 Wh/kg, 2.000-7.000 siklus, biaya paket $90-120/kWh; NMC: 150-280 Wh/kg, $220-250/kWh | Slide 6, 12, `/materi` | Gharbia et al. (2026) `[2]`, Pinoski et al. (2026) `[3]` | Terverifikasi | Tabel 5 Gharbia et al. (2026) dan Tabel 1 Pinoski et al. (2026). |
| 7 | Li-ion LCOS terendah 120-180 EUR/MWh dengan RTE 90-95% | Slide 12, 17, `/materi` | Stanchev & Hinov (2025) `[4]` | Terverifikasi | Abstrak dan hasil studi LCA-LCOS *Batteries* 11(10):382. |
| 8 | Fendt e100 Vario (e107 Vario): baterai 100 kWh, daya kontinu 55 kW (75 hp), puncak 66 kW (90 hp), torsi 347 Nm, AC 22 kW, DC CCS 80 kW | Slide 7, `/materi` | AGCO / Fendt Official Tech Data `[10]` | Terverifikasi | Dibaca langsung dari halaman spesifikasi teknis resmi Fendt. |
| 9 | DJI Agras T50 baterai DB1560: 30.000 mAh, 52,22 V (~1,57 kWh), bobot 12,1 kg, isi ulang 9-12 menit dengan D12000iE (9 kW DC) | Slide 7, `/materi` | DJI Official Specs `[11]` | Terverifikasi | 30 Ah x 52,22 V = 1.566,6 Wh (~1,57 kWh); angka lain langsung dari halaman spesifikasi DJI. |
| 10 | NiMH / NiCd: densitas 60-120 Wh/kg, efisiensi 70-91%, NiMH 500-800 siklus, NiCd 1.000-3.000 siklus | Slide 8, 12, `/materi` | Gharbia et al. (2026) `[2]` | Terverifikasi | Tabel 5 Gharbia et al. (2026). |
| 11 | Regulasi Baterai Uni Eropa (Regulation (EU) 2023/1542) memperketat daur hidup dan zat berbahaya (seperti kadmium) | Slide 8, `/materi` | European Commission `[8]` | Terverifikasi | Laman resmi DG Environment Komisi Eropa. |
| 12 | Flow battery (VRFB): 20-70 Wh/kg, RTE 70-85%, durasi 4-12+ jam, siklus 2.000-2.500 (stack) vs 10.000-20.000 (elektrolit) | Slide 9, 12, `/materi` | Gharbia et al. (2026) `[2]`, Pinoski et al. (2026) `[3]`, PNNL `[7]` | Terverifikasi | Perbedaan rentang siklus antar dua jurnal ditampilkan dan dijelaskan secara eksplisit. |
| 13 | Sodium-ion berpotensi biaya produksi hingga 30% lebih rendah dari LFP; pangsa EV <10% hingga 2030 | Slide 10, 12, `/materi` | IEA (2024) `[1]` | Terverifikasi | Tercantum langsung di *Executive Summary* IEA 2024. |
| 14 | Sodium-ion: densitas 100-160 Wh/kg, siklus 3.000+, RTE 85-90% | Slide 12, `/materi` | Pinto et al. (2026) `[5]` & rangkuman literatur sel | Perkiraan | Angka masih bergerak cepat antar generasi sel komersial awal; ditandai sebagai perkiraan literatur di tabel `/materi`. |
| 15 | Baterai solid-state baru mengarah komersial setelah 2030; masih terkendala resistansi antarmuka dan manufaktur | Slide 10, `/materi` | IEA (2024) `[1]`, Pinto et al. (2026) `[5]` | Terverifikasi | Dinyatakan eksplisit oleh IEA ("beyond 2030") dan kajian elektrolit padat Pinto et al. |
| 16 | Superkapasitor: 5-10 Wh/kg, >100.000 siklus, respons detik; HESS naikkan umur siklus ekuivalen 2,50-5,41% dan MTTF 4,04% (2,34-6,71x pengulangan siklus berkendara) | Slide 11, `/materi` | Gharbia et al. (2026) `[2]`, Srivastava et al. (2026) `[9]` | Terverifikasi | Abstrak *Energies* 19(17):4029 dan *Energies* 19(22):5544. |
| 17 | Agrivoltaik Heggelbach (194 kW, 1/3 ha, tinggi 5 m): efisiensi lahan naik >60%; clover grass turun 5,3%; kentang/gandum/seledri turun 18-19% | Slide 15, `/materi` | Fraunhofer ISE (2017) `[13]` | Terverifikasi | Dibaca langsung dari Press Release #20 Fraunhofer ISE. |
| 18 | Situs agrivoltaik AS naik dari 4,5 GW (2020) menjadi 10 GW di hampir 600 lokasi | `/materi` | NREL InSPIRE (2024) `[14]` | Terverifikasi | Artikel resmi NREL 21 November 2024. |
| 19 | Potensi biogas & biometana berkelanjutan global hampir 1.000 bcme (~1/4 permintaan gas alam dunia), naik ke ~1.400 bcme pada 2050 | Slide 16, `/materi` | IEA (2025) `[15]` | Terverifikasi | *Key Findings: Outlook for Biogas and Biomethane* (Mei 2025). |
| 20 | Mikrohidro dapat dipasang pada infrastruktur irigasi dengan kendali *variable-speed* agar aman saat debit turun | Slide 16, `/materi` | Barbón et al. (2023) `[16]` | Terverifikasi | *Applied Sciences* 13(24):13096. |
| 21 | Hidrogen: RTE 30-40%, biaya >250 EUR/MWh; produksi mandiri 1 lahan (123 ha) belum ekonomis; model paling menjanjikan adalah hub koperasi untuk amonia/pupuk | Slide 17, `/materi` | Stanchev & Hinov (2025) `[4]`, Mirzania et al. (2025) `[17]` | Terverifikasi | *Batteries* 11(10):382 dan *Sustainability* 17(20):9298. |
| 22 | Pertanian cerdas (IoT/presisi) dapat tingkatkan efisiensi biji-bijian 20-30% dan hemat air/pupuk 15-25% (mengutip OECD 2024) | `/materi` | Wu & Fu (2026) `[18]` | Terverifikasi | Tercantum di pendahuluan *Applied Sciences* 16(10):4859. |
| 23 | Potensi EBT Indonesia 3.687 GW (Surya 3.294, Angin 155, Air 95, Laut 63, Bioenergi 57, Panas Bumi 24 GW); terpasang 16,278 GW (<0,5%) | Slide 18, `/materi` | Kementerian ESDM RI (2026) `[20]` | Terverifikasi | Siaran berita resmi Kementerian ESDM 19 Agustus 2026. |
| 24 | Sensor IoT memakai Li-SOCl2 primer dengan self-discharge amat rendah untuk operasi multi-tahun | Slide 13, `/materi` | Praktik standar industri IoT / katalog pabrikan | Perkiraan | Laman produk Saft gagal diakses saat verifikasi jaringan; klaim dipertahankan sebagai pengetahuan umum teknis tanpa mencantumkan angka tahun spesifik dari satu merek. |

## Hal yang Perlu Dicek Manual Sebelum Tampil

1. Isi nama kelompok dan anggota menggantikan placeholder `Kelompok <isi nanti>` di `slides.md` dan `public/materi/index.html`.
2. Cek ulang angka **Sodium-ion (100-160 Wh/kg, 3.000+ siklus)** dan **batas aman 50% DoD timbal-asam** apabila dosen meminta rujukan datasheet satu merek tertentu.
3. Pastikan URL `/materi` dapat diakses dari QR code atau tautan yang dibagikan ke kelas setelah proyek di-deploy ke Vercel.
