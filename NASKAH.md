# Naskah Presentasi: Baterai & Energi untuk Pertanian (Versi Ringkas 12 Slide)

- **Target durasi:** 7 sampai 10 menit (12 slide, rata-rata 40 sampai 50 detik per slide).
- **Gaya penyampaian:** santai-rapi, berbicara langsung dari ingatan (luar kepala), tidak membaca layar.
- **Saran pembagian peran (fleksibel bila 1 orang berhalangan):**
  - **2 presenter:** Orang A memegang Slide 1-7 (Pembuka + Jenis Baterai & Matriks Alat); Orang B memegang Slide 8-12 (Rumus Inti + Contoh Pompa + Energi Masa Depan + Penutup).
  - **3 presenter:** Orang A Slide 1-5 (Konteks, Timbal-Asam, Lithium-Ion); Orang B Slide 6-9 (Baterai Lain, Matriks, Rumus & Contoh Hitung); Orang C Slide 10-12 (Energi Masa Depan, Mikrogrid & Penutup).
- Tanda `[KLIK]` menandai tombol panah kanan / spasi untuk memunculkan animasi `v-click`.
- Catatan cadangan: versi penuh 25 slide tersimpan di `slides.lengkap.md`, dan seluruh detail rumus lanjutan serta 30 sumber tersedia di halaman `/materi`.

---

## 1. Kartu Hafalan (Inti 1 Baris per Slide)

| Slide | Judul Pendek | Inti 1 Baris (Pemicu Ingatan) |
|---|---|---|
| 01 | Cover | Pertanian modern butuh cara menyimpan dan memanen energi lokal di lahan. |
| 02 | Konteks 30% | Sekitar 30% energi dunia dipakai rantai pangan; baterai jadi penyangga lepas dari solar. |
| 03 | Peta Jenis Baterai | Empat kelompok: konvensional (Pb), utama (LFP/NMC), stasioner-transisi (Flow/Na-ion/Nikel), riset & pelengkap (Solid-state/SC). |
| 04 | Timbal-Asam | Murah di awal, daur ulang >95%, tapi berat (30-50 Wh/kg) dan batas aman 50% DoD. |
| 05 | Lithium-Ion + Alat | LFP awet & tahan panas (80% BESS baru; Fendt e100 = 100 kWh); NMC ringan (DJI T50 = 1,57 kWh, cas 9-12 mnt). |
| 06 | Baterai Lain & HESS | Nikel tergeser (EU 2023/1542); Flow 4-12+ jam; Na-ion -30% biaya; Solid-state >2030; SC pelindung start (>100k siklus). |
| 07 | Matriks Alat Tani | Pompa = LFP; Traktor = LFP/NMC + SC; Drone = NMC; Cold storage = LFP/VRFB; Sensor IoT = Li-SOCl2 / LFP mini. |
| 08 | Rumus Inti Baterai | `E = V x Ah`; `C-rate = I / C`; `E_usable = E x DoD x η`; `t = E_usable / P`; `t_cas = (Ah / I_cas) x f_rugi`. |
| 09 | Contoh Pompa Surya | Aki 12 V 100 Ah (DoD 50%, η 85%) -> 510 Wh -> pompa 60 W nyala 8,50 jam; cas 10 A (f = 1,2) butuh 6,00 jam. |
| 10 | Energi ke Depan | Surya/agrivoltaik (+60% lahan, +50% income pompa), biogas (~1.000 bcme), angin/mikrohidro malam, hidrogen (30-40%) untuk pupuk. |
| 11 | Mikrogrid & Indonesia | Padukan sumber lokal + baterai + V2G; potensi EBT Indonesia 3.687 GW tapi baru terpasang 16,28 GW (<0,5%). |
| 12 | Kesimpulan Realistis | Bertahap: sekarang Surya+LFP+Biogas, menengah Mikrogrid+Sodium-ion, panjang >2030 V2G+Solid-state+Amonia hijau. |

---

## 1B. Kartu Hafalan Rumus & Trik Mengingat (Untuk Presenter)

| Yang Dihitung | Rumus 1 Baris | Trik Ingat Cepat |
|---|---|---|
| Energi total | `E (Wh) = V x Ah` | Jangan bandingkan Ah saja, selalu kalikan Volt. |
| Batas arus | `C-rate = I / C_nom` | 1C = habis 1 jam; Pb 0,2C, LFP 1C, drone NMC sampai 10C. |
| Lama pakai | `t = (V x Ah x DoD x η) / P` | **Urutan emas: Wh dulu -> kali DoD & efisiensi -> bagi Watt.** |
| Waktu cas | `t_cas = (Ah_diisi / I_cas) x f_rugi` | **Ah diisi bagi arus cas, lalu tambah 10% (Li-ion) atau 20% (aki).** |
| Rumus lanjutan (di `/materi`) | Peukert `k = 1,25`; `C_perlu`; PSH `4,8` | Sebut singkat saat ditanya dosen; detail & kalkulator ada di `/materi`. |

---

## 2. Naskah Bicara Lengkap per Slide

### Slide 01: Cover (Baterai & Energi untuk Pertanian)
**Pesan utama: Pertanian modern tidak hanya soal tanah dan air, tapi soal cara menyimpan dan memanen energi lokal di lahan.**

Selamat pagi Pak Aldon dan teman-teman. Hari ini kelompok kami membahas tiga hal yang saling terhubung: jenis baterai apa saja yang dipakai di pertanian, rumus cepat menghitung kemampuan baterai, lalu sumber energi masa depan yang realistis menggantikan solar di lahan.

*Transisi:* Sebelum masuk ke jenis baterainya, mari lihat seberapa besar energi yang sebenarnya dipakai oleh sektor pangan.

### Slide 02: Konteks Energi Pangan (30%)
**Pesan utama: Sekitar 30 persen energi dunia terserap rantai pangan, dan baterai menjadi penyangga agar lahan bisa beralih dari solar.**

Menurut laporan gabungan FAO dan IRENA, hampir sepertiga energi global dipakai untuk memproduksi hingga mengolah pangan. `[KLIK]` Di lapangan, beban terbesar ada pada pompa irigasi, traktor, dan pendingin pascapanen yang mayoritas masih memakai solar. `[KLIK]` Padahal energi matahari dan limbah organik melimpah di sekitar lahan; kuncinya adalah menyimpan energi itu dengan baterai yang tepat.

*Transisi:* Karena tiap alat tani punya tuntutan berbeda, mari lihat peta seluruh jenis baterai yang dipakai di pertanian.

### Slide 03: Peta Jenis Baterai Pertanian
**Pesan utama: Baterai pertanian terbagi empat kelompok peran: konvensional, andalan utama hari ini, stasioner-transisi, serta riset dan pelengkap.**

Ini gambaran sekali lihat seluruh jenis baterai yang kita bahas. `[KLIK]` Di lapisan konvensional ada timbal-asam yang masih akrab di desa. `[KLIK]` Andalan utama hari ini adalah Lithium-ion, terbagi antara LFP yang awet dan NMC yang ringan. `[KLIK]` Untuk skala stasioner desa dan masa transisi ada Flow battery dan Sodium-ion sementara baterai nikel mulai ditinggalkan. `[KLIK]` Terakhir ada solid-state yang masih riset, plus superkapasitor sebagai pelindung lonjakan arus start.

*Transisi:* Kita bedah mulai dari yang paling umum ditemui di lahan: baterai timbal-asam.

### Slide 04: Timbal-Asam (Flooded, AGM, Gel)
**Pesan utama: Timbal-asam masih dominan untuk starter mesin dan pompa kecil karena murah di awal, tapi batas aman pakainya cuma separuh kapasitas.**

Aki timbal-asam terdiri dari tipe basah flooded, AGM, dan Gel yang minim perawatan. `[KLIK]` Densitas energinya rendah di 30 sampai 50 Wh/kg dengan efisiensi 75 sampai 80 persen, jadi fisiknya berat. `[KLIK]` Siklus hidupnya 500 sampai 1.000 siklus dan tidak boleh sering dikuras melebihi 50 persen DoD agar tidak cepat sulfasi, walau tingkat daur ulang timbalnya memang sangat tinggi di atas 95 persen. `[KLIK]` Di lapangan, aki ini dipakai untuk starter traktor, pompa surya kecil, dan cadangan listrik kandang.

*Transisi:* Untuk alat harian yang butuh lebih ringan, awet, dan bisa dikuras dalam, pertanian modern beralih ke Lithium-ion.

### Slide 05: Lithium-Ion (LFP vs NMC) & Contoh Alat Nyata
**Pesan utama: Pilih LFP saat mengejar keawetan harian dan aman panas, pilih NMC saat bobot ringan menentukan muatan alat.**

Harga Lithium-ion sudah turun 90 persen sejak 2010 dengan efisiensi 90 sampai 95 persen. `[KLIK]` Di kiri, LFP bebas kobalt, tahan suhu sawah yang panas, dan awet 2.000 sampai 7.000 siklus sehingga menguasai 80 persen penyimpanan energi baru; contohnya di pompa surya dan traktor listrik seperti Fendt e100 Vario berkapasitas 100 kWh dengan pengisian cepat DC 80 kW. `[KLIK]` Di kanan, NMC lebih padat hingga 280 Wh/kg jadi cocok untuk alat terbang seperti drone semprot DJI Agras T50 berkapasitas 1,57 kWh yang bisa diisi ulang 9 sampai 12 menit.

*Transisi:* Selain timbal-asam dan Lithium-ion, bagaimana posisi baterai nikel, flow battery, sodium-ion, solid-state, dan superkapasitor?

### Slide 06: Baterai Lain & Pelengkap (Nikel, Flow, Sodium-Ion, Solid-State, Superkapasitor)
**Pesan utama: Baterai nikel makin tergeser, Flow dan Sodium-ion mengisi penyimpanan stasioner desa, solid-state masih riset, dan superkapasitor melindungi baterai utama.**

Kita bahas keempatnya secara ringkas dan jujur. `[KLIK]` Pertama, NiCd dan NiMH makin ditinggalkan karena kalah padat dan kadmium dibatasi Regulasi Baterai Eropa 2023/1542. `[KLIK]` Kedua, Vanadium Redox Flow Battery menyimpan energi di tangki cairan terpisah hingga 10.000 sampai 20.000 siklus elektrolit, cocok untuk gudang dingin dan mikrogrid durasi panjang 4 sampai 12 jam. `[KLIK]` Ketiga, Sodium-ion tanpa litium berpotensi 30 persen lebih murah dari LFP untuk desa, sementara solid-state baru realistis setelah 2030. `[KLIK]` Keempat, superkapasitor bukan baterai, tapi dipasangkan sebagai HESS untuk menyerap lonjakan start motor pompa dan traktor.

*Transisi:* Sekarang kita rangkum semua jenis baterai tadi sekaligus memasangkannya ke tiap alat pertanian.

### Slide 07: Perbandingan & Matriks "Baterai Mana untuk Alat Apa?"
**Pesan utama: Cara memilih baterai pertanian selalu dimulai dari karakter alatnya: diam, bergerak di tanah, terbang, atau ditinggal di sawah.**

Kalau ditanya dosen baterai mana paling bagus, jawabannya tergantung alat. `[KLIK]` Pompa irigasi surya paling hemat jangka panjang memakai LFP, atau timbal-asam bila modal awal terbatas. `[KLIK]` Traktor listrik memadukan paket besar LFP atau NMC dengan superkapasitor peredam lonjakan torsi. `[KLIK]` Drone semprot wajib NMC karena tiap kilogram mengurangi daya angkut tangki. `[KLIK]` Gudang dingin dan mikrogrid durasi panjang cocok memakai LFP atau Flow VRFB. `[KLIK]` Sedangkan sensor IoT butuh baterai primer Li-SOCl2 atau LFP mini berswa-lepas amat rendah.

*Transisi:* Setelah tahu jenis dan kecocokan baterainya, bagaimana cara menghitung berapa jam alat bisa menyala dan berapa lama mengisinya?

### Slide 08: Rumus Inti Baterai (Wh, C-rate, DoD, Efisiensi, Waktu Cas)
**Pesan utama: Ingat urutan emasnya: hitung Wh dulu, cek C-rate aman, kalikan DoD dan efisiensi, lalu bagi Watt beban.**

Semua hitungan baterai di lapangan bertumpu pada empat rumus ini. Pertama, energi sebenarnya adalah Wh sama dengan V dikali Ah. `[KLIK]` Kedua, C-rate adalah arus dibagi kapasitas nominal untuk cek batas arus aman: timbal-asam di 0,05 sampai 0,2C, LFP 1C ke atas, dan drone NMC bisa 10C. `[KLIK]` Ketiga, energi yang aman dipakai harus dikali batas DoD dan efisiensi inverter-baterai. `[KLIK]` Keempat, bagi energi efektif dengan daya alat untuk dapat jam nyala; dan untuk waktu cas, bagi Ah yang diisi dengan arus charger lalu kali faktor rugi 1,1 sampai 1,3. Catatan: khusus aki timbal-asam berarus besar, berlaku efek Peukert yang menyusutkan kapasitas efektif (rincian lengkap tersedia di `/materi`).

*Transisi:* Mari langsung kita uji empat rumus tadi pada kasus nyata pompa irigasi tenaga surya.

### Slide 09: Contoh Hitung Pompa Irigasi Tenaga Surya
**Pesan utama: Satu aki 12 V 100 Ah menghasilkan energi efektif 510 Wh untuk menyalakan pompa 60 W selama 8,50 jam, dan butuh 6,00 jam untuk diisi ulang.**

Kita praktikkan langsung pada pompa irigasi surya 60 Watt dengan aki timbal-asam 12 volt 100 Ah, DoD 50 persen, dan efisiensi 85 persen. `[KLIK]` Langkah satu, energi nominal 12 kali 100 sama dengan 1.200 Wh. `[KLIK]` Langkah dua, dikali DoD 0,50 dan efisiensi 0,85, energi yang aman dipakai tinggal 510 Wh. `[KLIK]` Langkah tiga, 510 Wh dibagi 60 Watt sama dengan 8,50 jam nyala. `[KLIK]` Langkah empat, untuk mengisi kembali 50 Ah yang terpakai memakai charger 10 Ampere dan faktor rugi 1,2, butuh tepat 6 jam penuh.

*Transisi:* Baterai dan cara menghitungnya sudah jelas. Sekarang kita masuk ke pertanyaan kedua: dari mana sumber energi pertanian ke depannya?

### Slide 10: Sumber Energi Pertanian ke Depan
**Pesan utama: Tenaga surya paling cepat diterapkan di lahan, dilengkapi biogas, angin, dan mikrohidro untuk malam hari, sementara hidrogen lebih realistis untuk pupuk dan skala koperasi.**

Di sisi sumber energi masa depan, semuanya bekerja saling melengkapi. `[KLIK]` Pertama, tenaga surya lewat pompa irigasi yang menaikkan pendapatan petani India lebih dari 50 persen menurut FAO, dan agrivoltaik Fraunhofer ISE yang menaikkan efisiensi lahan lebih dari 60 persen. `[KLIK]` Kedua, biogas dari kotoran ternak dan residu panen bisa menyala malam hari sekaligus menghasilkan pupuk digestate, dengan potensi global hampir 1.000 bcme. `[KLIK]` Ketiga, turbin angin kecil efektif di pesisir terbuka, sedangkan mikrohidro bisa dipasang langsung di saluran irigasi desa. `[KLIK]` Keempat, kita perlu jujur soal hidrogen hijau: efisiensi listriknya baru 30 sampai 40 persen, sehingga lebih realistis untuk bahan baku pupuk amonia hijau lewat hub koperasi.

*Transisi:* Lalu bagaimana semua pembangkit lokal dan baterai ini disatukan di lahan, khususnya untuk konteks Indonesia?

### Slide 11: Mikrogrid Hibrida & Potensi EBT Indonesia
**Pesan utama: Mikrogrid hibrida yang memadukan surya, biogas, dan baterai adalah arsitektur paling adaptif, apalagi potensi EBT Indonesia sangat besar.**

Ini gambaran utuh pertanian energi masa depan. Siang hari panel surya mengisi baterai LFP atau Flow; malam atau musim hujan biogas dan mikrohidro ikut menopang. Listriknya menggerakkan pompa presisi, gudang dingin, sensor IoT, sampai traktor listrik yang saat parkir bisa menjadi cadangan daya V2G ke mikrogrid. `[KLIK]` Menurut data Kementerian ESDM 2026, potensi EBT Indonesia mencapai 3.687 GW didominasi surya 3.294 GW, air 95 GW, dan bioenergi 57 GW, namun pemanfaatannya baru 16,28 GW atau kurang dari 0,5 persen. Ruangnya masih amat besar.

*Transisi:* Sebagai penutup, apa tiga langkah paling realistis yang perlu kita bawa pulang hari ini?

### Slide 12: Kesimpulan Realistis & Penutup
**Pesan utama: Strategi terbaik adalah memadukan teknologi yang sudah terbukti hari ini sambil menyiapkan infrastruktur untuk tahap berikutnya.**

Jadi kesimpulannya tiga tahap yang realistis. `[KLIK]` Jangka pendek sekarang, langsung fokus pada pompa surya, baterai LFP, drone NMC, dan biogas limbah ternak. `[KLIK]` Jangka menengah, mikrogrid hibrida desa, Sodium-ion yang lebih murah, dan traktor listrik kecil mulai masuk. `[KLIK]` Baru untuk jangka panjang pasca-2030 kita melihat peran solid-state, traktor V2G, dan hub koperasi pupuk amonia hijau. Semua data lengkap, rumus lanjutan, kalkulator mini, dan 30 daftar pustaka sudah kami rangkum di halaman bacaan `/materi`. Terima kasih Pak Aldon dan teman-teman, kami buka sesi tanya jawab.

---

## 3. Antisipasi Pertanyaan Dosen + Jawaban Singkat (17 Pertanyaan)

1. **Kenapa petani di desa masih banyak pakai aki timbal-asam kalau LFP lebih hemat jangka panjang?**
   - **Jawaban:** Kendalanya ada di modal awal (CAPEX) dan ketersediaan bengkel. Harga beli aki basah jauh lebih murah di hari pertama dan ada di toko desa, walaupun dalam 5-7 tahun harus diganti berkali-kali sehingga biaya total per siklus (LCOS) LFP sebenarnya lebih murah.
2. **Apa bedanya LFP dan NMC kalau sama-sama Lithium-ion? Mana yang lebih aman di sawah yang panas?**
   - **Jawaban:** LFP memakai besi-fosfat tanpa kobalt dan nikel, jauh lebih stabil secara termal sehingga risiko terbakar di terik matahari sangat rendah dan siklusnya lebih panjang (2.000-7.000 siklus). NMC lebih ringan dan padat energi (150-280 Wh/kg), jadi dipakai untuk drone atau robot yang sensitif berat.
3. **Kenapa pompa air tenaga surya tidak langsung saja tanpa baterai?**
   - **Jawaban:** Bisa! Itu disebut *direct-coupled solar pump*: air dipompa siang hari lalu disimpan di tandon tinggi. Baterai baru dibutuhkan kalau irigasi tetes butuh tekanan stabil saat mendung/malam, atau saat listrik juga dipakai untuk sensor otomatis dan penerangan.
4. **Tadi disebut baterai drone DJI Agras T50 bisa diisi 9-12 menit, apa baterainya tidak cepat rusak?**
   - **Jawaban:** Pabrikan memasang sistem pendingin udara paksa (*air-cooled heat sink*) dan manajemen sel (BMS) khusus saat fast charging 9 kW. Meski begitu, benar bahwa pengisian cepat C-rate tinggi membuat usia siklus baterai drone jauh lebih pendek dibanding baterai LFP stasioner (sekitar 1.500 siklus).
5. **Kalau baterai flow (VRFB) bisa sampai 20.000 siklus, kenapa tidak dipakai di traktor listrik?**
   - **Jawaban:** Karena densitas energinya sangat rendah (20-70 Wh/kg) dan membutuhkan dua tangki cairan besar plus pompa sirkulasi. Bobot dan volumenya terlalu besar untuk kendaraan bergerak, jadi VRFB khusus untuk penyimpanan stasioner skala besar.
6. **Mengapa di literatur ada yang menulis siklus flow battery 2.000-2.500, tapi sumber lain menulis 10.000-20.000?**
   - **Jawaban:** Karena bagian yang diukur berbeda. Cairan elektrolit vanadium sendiri hampir tidak terdegradasi sehingga bisa 10.000-20.000 siklus (Pinoski et al., 2026), tetapi komponen *cell stack*, membran, dan pompa tetap memerlukan penggantian atau perawatan berkala lebih awal (Gharbia et al., 2026).
7. **Di agrivoltaik, apakah panel surya di atas sawah tidak menghalangi fotosintesis tanaman?**
   - **Jawaban:** Betul, sebagian cahaya terhalang. Pada pilot Fraunhofer ISE di Jerman, panen kentang dan gandum turun 18-19%, sedangkan rumput pakan hanya turun 5,3%. Namun efisiensi lahan gabungan tetap naik di atas 60% karena ada panen listrik, dan di daerah panas tropis naungan parsial justru menekan penguapan air.
8. **Kalau traktor pakai hidrogen hijau, kenapa dibilang kurang realistis untuk petani kecil sekarang?**
   - **Jawaban:** Ada dua sebab: efisiensi listrik -> hidrogen -> listrik baru 30-40% (banyak energi terbuang dibanding baterai 90-95%), dan biaya elektroliser sangat mahal jika hanya dipakai musiman di satu lahan. Karena itu studi 2025 menyarankan model hub koperasi dan fokus ke pupuk amonia hijau dulu.
9. **Apa keuntungan nyata memasang superkapasitor bersama baterai di traktor atau pompa?**
   - **Jawaban:** Superkapasitor menyerap lonjakan arus sesaat ketika motor pompa mulai berputar atau bajak menabrak tanah keras. Dengan arus puncak diserap superkapasitor, baterai Li-ion bekerja di arus rata yang aman sehingga umur pakainya memanjang signifikan.
10. **Menurut kelompok kalian, di Indonesia daerah mana yang paling cocok menerapkan mikrogrid hibrida pertanian?**
    - **Jawaban:** Daerah sentra pangan dan perkebunan yang jauh dari jaringan listrik stabil, misalnya kawasan hortikultura dataran tinggi (surya + mikrohidro irigasi untuk *cold storage*), sentra peternakan sapi di Jawa/NTB (surya + biogas kotoran ternak), serta lahan kering di NTT/Sulsel (surya + angin kecil untuk pompa air).
11. **Apa bedanya Ah dan Wh? Kalau ada aki 12 V 100 Ah dan baterai 24 V 50 Ah, mana yang menyimpan energi lebih banyak?**
    - **Jawaban:** Keduanya menyimpan energi yang persis sama, yaitu 1.200 Wh (1,2 kWh). Ah hanya menyatakan muatan arus per jam, sedangkan energi sesungguhnya adalah Wh = V x Ah. Jadi jangan pernah membandingkan ukuran baterai lintas tegangan hanya dari angka Ah-nya.
12. **Kenapa aki timbal-asam 100 Ah tidak boleh dipakai sampai 100 Ah penuh?**
    - **Jawaban:** Karena pengosongan terlalu dalam pada timbal-asam mempercepat sulfasi permanen di pelat timbal dan memangkas umur siklusnya drastis. Standar desain pabrikan membatasi DoD siklik timbal-asam di sekitar 50%, sehingga yang aman dipakai hanya 50 Ah (sisanya menjaga umur aki).
13. **Apa itu C-rate? Mengapa baterai drone bisa 10C sedangkan aki surya cuma 0,2C?**
    - **Jawaban:** C-rate adalah perbandingan arus terhadap kapasitas nominal (`I / C_nom`). 1C artinya kapasitas habis dalam 1 jam. Aki timbal-asam punya reaksi kimia dan difusi elektrolit yang lambat sehingga diukur di 0,05C (20 jam) sampai 0,2C (5 jam). Sebaliknya, sel *power cell* NMC pada drone dirancang berhambatan dalam sangat rendah agar sanggup menyemburkan arus tinggi sampai 10C (300 A pada paket 30 Ah). Detail soal drone 14S6P juga ada di `/materi`.
14. **Apa maksud hukum Peukert dan kapan kita wajib memakainya di perhitungan?**
    - **Jawaban:** Hukum Peukert (`t = H x (C / (I x H))^k`) menjelaskan bahwa kapasitas efektif aki timbal-asam menyusut jika ditarik arus besar di atas arus ratingnya (eksponen k umumnya 1,1 sampai 1,3; bawaan Victron 1,25). Kita wajib memakainya saat aki timbal-asam menanggung beban berat seperti pompa besar atau inverter daya tinggi. Pada Lithium-ion, k mendekati 1,00-1,05 sehingga efeknya hampir bisa diabaikan. Perhitungannya lengkap di `/materi`.
15. **Kenapa waktu mengisi ulang baterai selalu lebih lama dari hitungan `Ah / I_cas`?**
    - **Jawaban:** Karena ada rugi energi menjadi panas dan arus pengisian sengaja diperlambat pada tahap akhir agar tidak merusak sel. Pada Lithium-ion (metode CC-CV), 20-30% terakhir melambat pada fase tegangan konstan sehingga butuh faktor rugi ~1,1. Pada timbal-asam (Bulk-Absorption-Float), fase absorption melambat cukup lama agar tidak terjadi sulfasi, sehingga faktor ruginya sekitar 1,2 sampai 1,3.
16. **Kenapa aki yang sudah tua tegangannya cepat drop saat motor pompa baru dinyalakan?**
    - **Jawaban:** Karena seiring usia, hambatan dalam (`R_dalam`) baterai meningkat. Berdasarkan rumus `V_terminal = V_oc - I x R_dalam` (ada di `/materi`), ketika motor menarik arus start besar, jatuh tegangan `I x R_dalam` menjadi besar dan memicu rugi panas `I^2 x R_dalam`, sehingga inverter atau pompa bisa langsung mati karena tegangan jatuh di bawah batas *cut-off*.
17. **Kalau kita punya kebun dengan beban 920 Wh/hari untuk 2 hari cadangan (sistem 24 V), berapa besar baterai yang harus dibeli?**
    - **Jawaban:** Memakai rumus perancangan `C_perlu = (E_harian x hari) / (V x DoD x η)` di `/materi`, untuk timbal-asam (DoD 50%, η 80%) dibutuhkan **191,67 Ah** (pilih 200 Ah), sedangkan LFP (DoD 80%, η 90%) cukup **106,48 Ah** atau 44% lebih kecil, dengan perkiraan panel surya sekitar **300 Wp** pada PSH Indonesia 4,8 jam/hari.
