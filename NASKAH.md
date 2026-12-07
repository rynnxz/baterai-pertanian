# Naskah Presentasi: Baterai & Energi untuk Pertanian

- **Target durasi:** 13 sampai 18 menit (25 slide).
- **Gaya penyampaian:** santai-rapi, berbicara langsung dari ingatan (luar kepala), tidak membaca layar.
- **Saran pembagian peran (fleksibel bila 1 orang berhalangan):**
  - **2 presenter:** Orang A memegang Slide 1-13 (Pembuka + Bagian 1 Jenis Baterai); Orang B memegang Slide 14-25 (Bagian 2 Rumus Baterai + Bagian 3 Energi Masa Depan + Penutup).
  - **3 presenter:** Orang A Slide 1-13 (Jenis Baterai); Orang B Slide 14-19 (Rumus Baterai & Contoh Hitung); Orang C Slide 20-25 (Energi Masa Depan & Penutup).
- Tanda `[KLIK]` menandai tombol panah kanan / spasi untuk memunculkan animasi `v-click`.

---

## 1. Kartu Hafalan (Inti 1 Baris per Slide)

| Slide | Judul Pendek | Inti 1 Baris (Pemicu Ingatan) |
|---|---|---|
| 01 | Cover | Pertanian butuh cara menyimpan dan memanen energi lokal. |
| 02 | Konteks 30% | Sekitar 30% energi dunia dipakai rantai pangan; baterai jadi penyangga lepas dari solar. |
| 03 | Peta Alur | Tiga tahap: jenis baterai di lahan, rumus menghitungnya, lalu sumber energi masa depannya. |
| 04 | Pembuka Bagian 1 | Tidak ada satu baterai untuk semua alat tani. |
| 05 | Timbal-Asam | Murah di awal, daur ulang >95%, tapi berat dan jangan kuras di bawah 50% DoD. |
| 06 | LFP vs NMC | LFP unggul awet dan tahan panas (80% BESS baru); NMC unggul ringan untuk alat terbang. |
| 07 | Contoh Nyata | Fendt e100 Vario pakai 100 kWh; DJI Agras T50 pakai 1,57 kWh isi ulang 9-12 menit. |
| 08 | Baterai Nikel | NiCd dan NiMH ditinggalkan karena kalah densitas, efek memori, dan racun kadmium (EU 2023/1542). |
| 09 | Flow Battery | Tangki cairan terpisah dari stack: awet 10.000-20.000 siklus elektrolit, cocok skala mikrogrid besar. |
| 10 | Sodium & Solid-State | Sodium-ion berpotensi 30% lebih murah dari LFP; solid-state masih riset menuju pasca-2030. |
| 11 | Superkapasitor | Bukan baterai, tapi pelindung lonjakan arus start (>100.000 siklus) dalam sistem HESS. |
| 12 | Tabel Perbandingan | LFP paling hemat per siklus harian; VRFB kuat di durasi panjang 4-12+ jam. |
| 13 | Cocok untuk Apa | Pompa = LFP; Traktor = LFP/NMC + SC; Drone = NMC; Sensor IoT = Li-SOCl2 / LFP kecil. |
| 14 | Dasar & Susunan Sel | Ah saja belum cukup: `E (Wh) = V x Ah`. Seri tambah V, paralel tambah Ah (`nS mP`). |
| 15 | C-rate & Arus Maks | `C-rate = I / C_nom`; Pb-Acid 0,05-0,2C, LFP 1-3C, NMC power drone sampai 10C. |
| 16 | Energi Efektif & Peukert | `E_usable = V x Ah x DoD x η`, lalu bagi Watt; aki timbal-asam menyusut di arus besar (Peukert k = 1,25). |
| 17 | Waktu Cas & Rugi | `t_cas ≈ (Ah / I_cas) x f_rugi` (1,1 Li-ion, 1,2-1,3 Pb); Li-ion CC-CV tanpa float, Pb 3 tahap. |
| 18 | Contoh Pompa Surya | Aki 12 V 100 Ah (DoD 50%, η 85%) -> 510 Wh -> pompa 60 W menyala 8,50 jam; cas 10 A butuh 6,00 jam. |
| 19 | Perancangan Lahan | `C_perlu = (E_harian x hari) / (V x DoD x η)`; kebun 920 Wh/hari 2 hari: Pb 191,67 Ah vs LFP 106,48 Ah (-44%). |
| 20 | Pembuka Bagian 3 | Baterai hanya wadah; sumber energinya dipanen langsung di sekitar lahan. |
| 21 | Surya & Agrivoltaik | Panel di atas tanaman naikkan efisiensi lahan >60%; pompa surya India naikkan pendapatan >50%. |
| 22 | Biogas, Angin, Hidro | Sumber pelengkap malam hari: biogas ~1.000 bcme global, angin pesisir, mikrohidro saluran irigasi. |
| 23 | Hidrogen & Amonia | Efisiensi listriknya cuma 30-40%; realistisnya untuk pupuk amonia hijau dan hub koperasi. |
| 24 | Mikrogrid & Indonesia | Gabungkan sumber lokal + baterai + V2G; potensi EBT Indonesia 3.687 GW tapi baru terpakai <0,5%. |
| 25 | Kesimpulan Realistis | Bertahap: sekarang Surya+LFP+Biogas, menengah Mikrogrid+Sodium-ion, panjang V2G+Amonia hijau. |

---

## 1B. Kartu Hafalan Rumus & Trik Mengingat (Untuk Presenter)

| Yang Dihitung | Rumus 1 Baris | Trik Ingat Cepat |
|---|---|---|
| Energi total | `E (Wh) = V x Ah` | Jangan bandingkan Ah saja, selalu kalikan Volt. |
| Susunan sel | `Seri -> tambah V`; `Paralel -> tambah Ah` | **S**eri = **S**ambung tegangan; **P**aralel = **P**erbesar Ah. |
| Batas arus | `I_max = C-rate_max x C_nom` | 1C = habis 1 jam; 10C = 10x angka Ah (drone 30 Ah -> 300 A). |
| Lama pakai | `t = (V x Ah x DoD x η) / P` | **Urutan emas: Wh dulu -> kali DoD & efisiensi -> bagi Watt.** |
| Waktu cas | `t_cas = (Ah_diisi / I_cas) x f_rugi` | **Ah bagi arus cas, lalu tambah 10% (Li-ion) atau 20% (aki).** |
| Ukuran bank lahan | `C_perlu = (E_harian x hari) / (V x DoD x η)` | Atas = kebutuhan total mendung; Bawah = kemampuan efektif per Ah. |
| Panel surya | `P_panel = E_harian / (4,8 x 0,75)` | Di Indonesia ingat angka **4,8 PSH** (rata-rata matahari per hari). |

---

## 2. Naskah Bicara Lengkap per Slide

### Slide 01: Cover (Baterai & Energi untuk Pertanian)
**Pesan utama: Pertanian modern tidak hanya soal tanah dan air, tapi soal bagaimana energi disimpan dan dipakai di lahan.**

Selamat pagi Pak Aldon dan teman-teman. Hari ini kelompok kami membahas peran baterai di bidang pertanian dan arah sumber energi pertanian ke depannya. Fokusnya langsung ke dua hal yang Bapak minta: baterai apa saja yang dipakai di lapangan, lalu energi apa yang realistis menggantikan solar di masa depan.

*Transisi:* Sebelum masuk ke jenis baterainya, mari lihat dulu seberapa besar energi yang sebenarnya dipakai oleh sektor pangan.

### Slide 02: Konteks Energi Pangan (30%)
**Pesan utama: Rantai pangan dunia menyerap sekitar 30 persen energi global, dan baterai menjadi jembatan supaya lahan bisa lepas dari solar.**

Menurut laporan gabungan FAO dan IRENA, sekitar sepertiga energi dunia dipakai untuk memproduksi, mengolah, sampai mendistribusikan pangan. `[KLIK]` Di lapangan, beban terbesarnya ada di pompa irigasi, mesin traktor, dan pendingin pascapanen yang mayoritas masih memakai solar. `[KLIK]` Padahal di sekitar lahan ada matahari dan limbah organik; masalahnya cuma satu, energi itu butuh disimpan dengan baterai yang tepat.

*Transisi:* Karena itu, pembahasan kita hari ini terbagi jadi dua alur yang saling terhubung.

### Slide 03: Peta Alur Pembahasan
**Pesan utama: Kita mulai dari jenis baterainya, belajar cara menghitung kapasitas dan lama pakainya, baru melihat sumber energi masa depan yang mengisinya.**

Supaya gampang diingat, alurnya dibagi tiga. `[KLIK]` Pertama, kita bedah semua jenis baterai yang dipakai di lahan dan kecocokan alatnya. `[KLIK]` Kedua, kita masuk ke rumus dasar supaya bisa menghitung sendiri berapa jam baterai kuat menyalakan pompa dan berapa lama mengisinya. `[KLIK]` Ketiga, kita lihat sumber energi masa depan yang realistis mengisi baterai tersebut, termasuk potensi di Indonesia.

*Transisi:* Langsung masuk ke bagian pertama: jenis baterai yang digunakan di bidang pertanian.

### Slide 04: Pembuka Bagian 01
**Pesan utama: Pemilihan baterai di pertanian bergantung pada bobot alat, frekuensi pakai, dan biaya per siklus.**

Masuk ke bagian pertama. Di bengkel dan lahan pertanian, setiap alat punya tuntutan berbeda: ada yang butuh arus start besar sebentar, ada yang butuh bobot sangat ringan supaya bisa terbang, dan ada yang diam di gudang bertahun-tahun. Kita mulai dari baterai yang paling sering ditemui di desa: timbal-asam.

*Transisi:* Jenis pertama adalah aki timbal-asam.

### Slide 05: Timbal-Asam (Flooded, AGM, Gel)
**Pesan utama: Timbal-asam masih dominan untuk starter mesin dan pompa kecil karena murah di awal, tapi batas pakai aman hanya separuh kapasitas.**

Timbal-asam ada tiga tipe utama: flooded atau aki basah yang perlu tambah air suling, lalu AGM dan Gel yang tertutup rapat sehingga minim perawatan. `[KLIK]` Kelemahannya terlihat jelas di angka densitas yang hanya 30 sampai 50 Wh/kg, artinya fisiknya sangat berat. `[KLIK]` Siklus pakainya juga terbatas di 500 sampai 1.000 siklus, jangan sering dikuras di bawah 50 persen DoD agar tidak cepat soak, meski tingkat daur ulang timbalnya memang sangat tinggi di atas 95 persen. `[KLIK]` Di lapangan, aki ini paling sering dipakai untuk starter traktor, pompa surya kecil, dan cadangan listrik kandang.

*Transisi:* Kalau ingin baterai yang lebih ringan, awet, dan bisa dikuras lebih dalam, industri pertanian kini beralih ke Lithium-ion.

### Slide 06: Lithium-Ion (LFP vs NMC)
**Pesan utama: Di pertanian, LFP menang di keawetan dan keamanan panas, sedangkan NMC dipilih saat bobot alat menjadi batas utama.**

Harga baterai Lithium-ion sudah turun sekitar 90 persen sejak 2010 menurut IEA, dengan efisiensi pengisian bolak-balik di kisaran 90 sampai 95 persen. `[KLIK]` Pertama ada LFP atau LiFePO4: tidak memakai nikel atau kobalt, lebih stabil di suhu panas lapangan, dan umurnya bisa 2.000 sampai 7.000 siklus. Karena itu LFP menguasai 80 persen penyimpanan energi baru. `[KLIK]` Kedua ada NMC: densitasnya jauh lebih padat hingga 280 Wh/kg sehingga ringan, tapi lebih mahal dan sensitif panas, jadi dipakai khusus pada drone semprot dan robot panen.

*Transisi:* Supaya tidak hanya teori, mari lihat dua alat pertanian nyata yang sudah diproduksi memakai baterai ini.

### Slide 07: Contoh Nyata (Traktor & Drone Listrik)
**Pesan utama: Traktor butuh kapasitas besar dan torsi tinggi, sedangkan drone penyemprot mengejar bobot ringan dan isi ulang super cepat.**

Ini dua contoh spesifikasi pabrikan asli. `[KLIK]` Di kiri ada traktor listrik Fendt e100 Vario dengan paket baterai 100 kWh, daya kontinu 55 kW, torsi puncak 347 Nm, dan bisa diisi cepat DC hingga 80 kW. `[KLIK]` Di kanan ada drone semprot DJI Agras T50 yang banyak dipakai di perkebunan sawit dan padi: baterai DB1560-nya sekitar 1,57 kWh dengan bobot 12,1 kg, bisa diisi ulang 9 sampai 12 menit memakai charger 9 kW. Keduanya menunjukkan kenapa kimia Lithium-ion sangat krusial untuk alat bergerak.

*Transisi:* Lalu bagaimana nasib baterai lama berbasis nikel seperti NiCd dan NiMH?

### Slide 08: Baterai Nikel (NiMH & NiCd)
**Pesan utama: Baterai NiCd dan NiMH makin ditinggalkan karena kalah efisien dari Lithium-ion dan terbentur aturan lingkungan soal kadmium.**

Dulu baterai berbasis nikel sering ada di perkakas kebun nirkabel dan alat ukur lapangan. Sekarang posisinya tergeser karena tiga hal. `[KLIK]` Pertama, densitasnya cuma 60 sampai 120 Wh/kg dan cepat habis sendiri saat disimpan. `[KLIK]` Kedua, NiCd punya efek memori bila dicas sebelum kosong. `[KLIK]` Ketiga, kadmium merupakan logam berat beracun bagi tanah, sehingga Regulasi Baterai Eropa 2023/1542 makin membatasinya.

*Transisi:* Kalau tadi semua baterai menyatukan elektroda di dalam satu kotak, jenis berikutnya justru menyimpan energi dalam tangki cairan.

### Slide 09: Flow Battery (Vanadium Redox)
**Pesan utama: Keunggulan unik flow battery adalah daya dan kapasitasnya bisa diperbesar terpisah, cocok untuk mikrogrid pertanian besar.**

Pada Vanadium Redox Flow Battery, energi disimpan dalam dua tangki cairan elektrolit di luar sel. Jadi kalau butuh listrik tahan lebih lama, kita cukup memperbesar tangkinya tanpa mengganti stack di tengah. `[KLIK]` Umur elektrolitnya mencapai 10.000 sampai 20.000 siklus, meski komponen stack dan membran tetap butuh peremajaan berkala. `[KLIK]` Baterai ini unggul untuk penyimpanan durasi panjang 4 sampai 12 jam ke atas. `[KLIK]` Kekurangannya, efisiensi di 70 sampai 85 persen dan fisiknya sangat besar sehingga hanya cocok untuk stasioner seperti mikrogrid kawasan tani atau rumah kaca besar.

*Transisi:* Selain flow battery, ada dua teknologi yang ramai dibicarakan untuk masa depan: Sodium-ion dan Solid-state.

### Slide 10: Sodium-Ion & Solid-State
**Pesan utama: Sodium-ion realistis masuk ke penyimpanan desa dalam beberapa tahun dekat, sedangkan solid-state masih di tahap riset menuju pasca-2030.**

Kita perlu jujur soal tingkat kesiapan teknologi baru. `[KLIK]` Pertama, Sodium-ion memakai natrium yang melimpah tanpa litium. IEA mencatat biaya produksinya berpotensi sampai 30 persen lebih murah dari LFP, jadi sangat menarik untuk penyimpanan listrik desa berbiaya rendah meski densitasnya sedikit di bawah LFP. `[KLIK]` Kedua, Solid-state memang menjanjikan keamanan tinggi dan kapasitas lebih besar karena memakai elektrolit padat, tapi IEA menegaskan komersialisasinya baru mengarah ke setelah 2030 akibat kendala manufaktur dan antarmuka elektroda.

*Transisi:* Sebelum menutup bagian baterai, ada satu perangkat pelengkap yang bukan baterai tapi sering menyelamatkan umur baterai alat tani.

### Slide 11: Pelengkap (Superkapasitor / HESS)
**Pesan utama: Superkapasitor menyimpan energi sedikit, tapi daya sesaatnya sangat tinggi untuk menyerap lonjakan arus start motor.**

Superkapasitor bukan baterai karena menyimpan muatan secara elektrostatis. `[KLIK]` Keunggulannya, ia tahan lebih dari 100.000 siklus dan merespons dalam hitungan detik. `[KLIK]` Memang energinya kecil, hanya 5 sampai 10 Wh/kg, jadi tidak bisa menggantikan baterai utama. `[KLIK]` Tapi saat dipasangkan sebagai HESS di pompa surya atau traktor listrik, superkapasitor menyerap lonjakan arus saat start motor atau membajak tanah keras, sehingga arus dari baterai Li-ion tetap rata dan umur pakainya jauh lebih awet.

*Transisi:* Mari kita rangkum semua jenis baterai tadi dalam satu tabel perbandingan.

### Slide 12: Tabel Perbandingan Baterai
**Pesan utama: Jika dihitung biaya per siklus jangka panjang, LFP unggul untuk pemakaian harian, sementara VRFB unggul di durasi panjang.**

Tabel ini memudahkan kita membandingkan keenam kimia secara cepat. `[KLIK]` Timbal-asam murah di awal tapi siklus pendek. `[KLIK]` LFP paling seimbang untuk pemakaian harian karena efisiensi 90 sampai 95 persen dan LCOS rendah. `[KLIK]` NMC padat energi tapi mahal. `[KLIK]` NiMH dan NiCd makin tergeser. `[KLIK]` Flow battery VRFB juara di durasi panjang. `[KLIK]` Dan Sodium-ion menyusul sebagai alternatif murah untuk penyimpanan stasioner desa.

*Transisi:* Sekarang kita terjemahkan angka tabel itu langsung ke alat pertanian di lapangan.

### Slide 13: Matriks Pemilihan (Cocok untuk Alat Apa?)
**Pesan utama: Kuncinya sederhana: cek dulu apakah alatnya diam, berjalan di tanah, terbang, atau ditinggal di sawah bertahun-tahun.**

Kalau ditanya baterai mana yang paling bagus, jawabannya tergantung alatnya. `[KLIK]` Pompa irigasi surya cocok dengan LFP, atau timbal-asam bila modal awal sangat terbatas, apalagi kalau ditambah tandon air. `[KLIK]` Traktor listrik butuh LFP atau NMC kapasitas besar plus superkapasitor peredam lonjakan torsi. `[KLIK]` Drone penyemprot wajib NMC karena bobot langsung menentukan muatan tangki. `[KLIK]` Sedangkan sensor IoT kelembapan tanah cocok memakai Li-SOCl2 yang tahan bertahun-tahun atau LFP mini dengan panel surya kecil.

*Transisi:* Setelah tahu jenis baterainya, bagaimana cara menghitung energi, arus aman, dan lama pakainya di lahan? Kita masuk ke bagian kedua: rumus dasar baterai.

### Slide 14: Bagian 02 - Dasar Energi & Susunan Sel (`nS mP`)
**Pesan utama: Kapasitas Ah saja belum cukup; kalikan dengan tegangan V supaya tahu energi sebenarnya dalam Wh.**

Masuk ke bagian kedua tentang perhitungan dasar baterai. Di lapangan orang sering hanya melihat angka Ah, padahal energi sesungguhnya adalah hasil kali tegangan V dan kapasitas Ah, yang dinyatakan dalam Watt-hour atau Wh. `[KLIK]` Dari hukum daya P sama dengan V kali I, energi juga setara daya dikali jam pemakaian, dan dibagi 1.000 untuk jadi kWh. `[KLIK]` Untuk mencapai tegangan dan kapasitas alat tani, sel dirangkai seri-paralel: seri menaikkan tegangan, paralel menaikkan kapasitas Ah. Contohnya paket LFP 4S2P dari sel 3,2 volt 50 Ah menghasilkan 12,8 volt 100 Ah atau 1,28 kWh.

*Transisi:* Setelah tahu jumlah energinya, pertanyaan berikutnya adalah seberapa cepat arus boleh ditarik dari baterai tersebut.

### Slide 15: C-rate & Arus Maksimal
**Pesan utama: C-rate mengukur kecepatan arus terhadap kapasitas baterai; 1C berarti baterai kosong dalam 1 jam.**

Kalau kapasitas adalah ukuran tangki air, maka C-rate adalah lebar kerannya. Rumusnya arus I dibagi kapasitas nominal C. `[KLIK]` Dari sini kita bisa menghitung arus kontinu maksimal yang aman ditarik alat tani. `[KLIK]` Semakin besar C-rate, semakin singkat waktu pengosongan idealnya: 0,2C sekitar 5 jam, 1C sekitar 1 jam. Di kanan terlihat bedanya di lapangan: timbal-asam ideal di 0,05 sampai 0,2C, LFP nyaman di 1C ke atas untuk pompa dan traktor, sedangkan power cell NMC di drone semprot sanggup melepas arus hingga 10C atau 300 Ampere pada paket 30 Ah.

*Transisi:* Namun di dunia nyata, energi yang tercetak di label tidak semuanya boleh dipakai. Mari lihat faktor DoD, efisiensi, dan hukum Peukert.

### Slide 16: Energi Efektif, DoD, Peukert & Waktu Pakai
**Pesan utama: Selalu kalikan energi nominal dengan batas DoD dan efisiensi sebelum membaginya dengan daya alat.**

Ini rumus paling sering menyelamatkan kita dari salah hitung di lapangan. Energi yang benar-benar bisa dipakai bukan V kali Ah penuh, melainkan harus dikali batas Depth of Discharge dan efisiensi sistem seperti inverter dan baterai. `[KLIK]` Setelah dapat energi efektifnya, barulah dibagi daya beban dalam Watt untuk memperoleh jam pemakaian. `[KLIK]` Khusus aki timbal-asam, ada efek Peukert dengan eksponen k sekitar 1,1 sampai 1,3, umumnya 1,25: makin besar arus yang ditarik, kapasitas efektifnya makin menyusut. Sebagai gambaran, aki 100 Ah yang ditarik 25 Ampere bukan bertahan 4 jam, tapi turun menjadi sekitar 2,67 jam.

*Transisi:* Setelah baterai terpakai di lahan, berapa lama waktu yang dibutuhkan untuk mengisinya kembali?

### Slide 17: Waktu Pengisian & Faktor Rugi
**Pesan utama: Pengisian tidak pernah secepat Ah dibagi arus charger karena ada rugi panas dan perlambatan di tahap akhir.**

Untuk menghitung lama pengisian, kita bagi kapasitas Ah yang ingin diisi dengan arus charger, lalu wajib dikali faktor rugi sekitar 1,1 pada Lithium-ion dan 1,2 sampai 1,3 pada timbal-asam. `[KLIK]` Daya listrik yang dibutuhkan pengisi adalah tegangan cas dikali arus cas. `[KLIK]` Mengapa selalu lebih lambat dari hitungan ideal? Karena baterai tidak diisi dengan arus penuh sampai 100 persen. Pada Lithium-ion memakai metode CC-CV: arus tetap sampai sekitar 70 sampai 80 persen, lalu melambat saat tegangan dijaga konstan, dan langsung berhenti tanpa float. Pada timbal-asam ada tiga tahap: bulk, absorption yang melambat untuk mengisi 30 persen terakhir, lalu float untuk menjaga muatan.

*Transisi:* Supaya semua rumus tadi langsung terasa di praktik pertanian, mari kita hitung bersama kasus pompa irigasi tenaga surya.

### Slide 18: Contoh Hitung Pompa Irigasi Tenaga Surya
**Pesan utama: Ingat urutannya: hitung Wh dulu, kali DoD dan efisiensi, baru bagi daya beban.**

Mari kita buktikan langsung di kasus nyata: pompa irigasi surya 60 Watt memakai satu aki timbal-asam 12 volt 100 Ah, batas DoD 50 persen, dan efisiensi sistem 85 persen. `[KLIK]` Langkah satu, cari energi nominal: 12 volt dikali 100 Ah sama dengan 1.200 Wh. `[KLIK]` Langkah dua, kalikan dengan DoD 0,50 dan efisiensi 0,85, hasilnya energi yang aman dipakai tinggal 510 Wh. `[KLIK]` Langkah tiga, 510 Wh dibagi daya pompa 60 Watt menghasilkan tepat 8,50 jam nyala. Lalu saat diisi ulang dengan charger 10 Ampere dan faktor rugi 1,2, 50 Ah yang terpakai butuh 6 jam penuh.

*Transisi:* Sekarang bagaimana kalau dibalik: kita punya daftar alat di kebun, lalu ingin merancang berapa besar baterai yang harus dibeli?

### Slide 19: Perancangan Kapasitas Baterai Lahan
**Pesan utama: Untuk beban lahan yang sama persis, baterai LFP butuh kapasitas nominal hampir setengah lebih kecil daripada timbal-asam.**

Ini rumus penutup untuk merancang bank baterai di lahan pertanian: jumlahkan energi harian semua alat, kalikan jumlah hari otonomi saat mendung, lalu bagi dengan tegangan sistem, DoD maksimal, dan efisiensi. `[KLIK]` Kita uji pada kebun dengan beban 920 Wh per hari (pompa, lampu kandang, dan sensor IoT) untuk 2 hari cadangan di sistem 24 volt. Memakai timbal-asam butuh 191,67 Ah atau beli 200 Ah, sedangkan LFP cukup 106,48 Ah, 44 persen lebih ringkas karena boleh dikuras 80 persen dengan efisiensi 90 persen. `[KLIK]` Untuk mengisi energi 920 Wh harian tadi dengan rata-rata matahari Indonesia 4,8 peak sun hours, cukup panel surya 300 Wp.

*Transisi:* Sekarang kita sudah tahu jenis baterai dan cara menghitung ukurannya. Pertanyaan terakhir: dari mana sumber energi masa depan yang akan mengisi baterai-baterai ini di lahan?

### Slide 20: Pembuka Bagian 03
**Pesan utama: Pertanian masa depan tidak membeli semua energi dari luar, tapi memanen energi langsung dari matahari, limbah, air, dan angin di sekitar lahan.**

Masuk ke bagian ketiga. Karena sifat energi terbarukan tidak selalu mengalir 24 jam, pembahasan sumber energi masa depan ini selalu berpasangan dengan baterai dan perhitungan ukuran yang baru saja kita bahas. Kita mulai dari sumber paling melimpah di negara tropis: tenaga surya.

*Transisi:* Pertama, tenaga surya, agrivoltaik, dan pompa irigasi.

### Slide 21: Tenaga Surya, Agrivoltaik & Pompa Irigasi
**Pesan utama: Tenaga surya menjadi tulang punggung paling cepat diterapkan lewat pompa irigasi dan agrivoltaik, dengan baterai sebagai penyeimbang siang-malam.**

Di kiri kita melihat konsep agrivoltaik: panel surya dipasang setinggi 5 meter di atas lahan supaya traktor dan tanaman tetap bekerja di bawahnya. `[KLIK]` Uji coba Fraunhofer ISE di Jerman menunjukkan efisiensi lahan gabungan naik lebih dari 60 persen; jujurnya memang hasil kentang dan gandum sempat turun sekitar 18 sampai 19 persen karena naungan, tapi nilai total lahan jauh lebih tinggi dan naungan membantu mengurangi penguapan air. `[KLIK]` Untuk pompa irigasi surya, laporan FAO mencatat pendapatan petani di India naik minimal 50 persen dibanding tadah hujan. Tantangannya ada pada malam dan cuaca mendung, yang ditutup oleh baterai LFP atau tandon air.

*Transisi:* Kalau matahari hanya ada siang hari, bagaimana dengan energi yang bisa dinyalakan kapan saja dari limbah lahan sendiri?

### Slide 22: Biogas, Biomassa, Angin & Mikrohidro
**Pesan utama: Biogas, angin kecil, dan mikrohidro melengkapi tenaga surya karena bisa memasok listrik di malam hari atau terus-menerus.**

`[KLIK]` Pertanian punya limbah melimpah dari kotoran ternak dan residu panen. Lewat digester biogas, limbah itu diubah jadi gas dan listrik yang bisa dinyalakan kapan saja, sekaligus menghasilkan pupuk organik digestate. IEA 2025 mencatat potensi biogas berkelanjutan global hampir 1.000 bcme tanpa mengganggu lahan pangan. `[KLIK]` Di wilayah pesisir atau lahan terbuka seperti NTT dan Sulawesi Selatan, turbin angin skala kecil bisa membantu mengisi baterai saat malam. `[KLIK]` Sedangkan di desa beririgasi perbukitan, mikrohidro bisa dipasang di saluran air dengan kontrol variable-speed agar tetap aman di musim kemarau.

*Transisi:* Lalu bagaimana dengan hidrogen hijau dan amonia hijau yang sering muncul di berita? Mari lihat kelayakannya secara jujur.

### Slide 23: Hidrogen & Amonia Hijau (Realistis?)
**Pesan utama: Untuk listrik harian di lahan, baterai jauh lebih efisien dari hidrogen; hidrogen dan amonia hijau lebih tepat untuk industri pupuk dan skala koperasi.**

Banyak berita memuji hidrogen hijau seolah langsung menggantikan semua traktor besok. Faktanya, efisiensi listrik ke hidrogen lalu balik ke listrik hanya sekitar 30 sampai 40 persen, jauh di bawah baterai Li-ion yang 90 sampai 95 persen, dengan biaya di atas 250 EUR/MWh. `[KLIK]` Peran paling masuk akal justru sebagai bahan baku pupuk nitrogen atau amonia hijau dan penyimpanan lintas musim. `[KLIK]` Studi kelayakan 2025 juga menegaskan elektroliser untuk satu kebun tunggal belum ekonomis karena pemakaiannya musiman; model paling realistis adalah hub koperasi bersama lintas kelompok tani.

*Transisi:* Kalau bukan satu pembangkit tunggal, lalu sistem seperti apa yang paling mungkin berkembang di lapangan?

### Slide 24: Mikrogrid Hibrida & Konteks Indonesia
**Pesan utama: Mikrogrid hibrida yang memadukan surya, biogas, dan baterai adalah arsitektur paling adaptif, apalagi potensi EBT Indonesia sangat besar.**

Ini gambaran utuh pertanian energi masa depan. Siang hari panel surya mengisi baterai LFP atau Flow; malam atau musim hujan biogas dan mikrohidro menopang. Listriknya dipakai untuk pompa presisi, gudang dingin, sensor IoT, sampai traktor listrik yang saat parkir di luar musim tanam bisa menyuplai balik listrik lewat skema V2G. `[KLIK]` Lihat data Kementerian ESDM 2026 di bawah: potensi EBT Indonesia mencapai 3.687 GW, didominasi surya 3.294 GW, air 95 GW, dan bioenergi 57 GW, tapi kapasitas terpasangnya baru 16,28 GW atau kurang dari 0,5 persen. Artinya peluang penerapannya di pertanian kita masih amat besar.

*Transisi:* Sebagai penutup, apa kesimpulan paling realistis yang perlu kita bawa pulang hari ini?

### Slide 25: Kesimpulan Realistis & Penutup
**Pesan utama: Strategi terbaik adalah memadukan teknologi yang sudah terbukti hari ini sambil menyiapkan infrastruktur untuk tahap berikutnya.**

Jadi kesimpulannya tidak muluk-muluk. `[KLIK]` Jangka pendek sekarang, kombinasi paling realistis adalah pompa surya, baterai LFP, drone NMC, dan biogas limbah ternak. `[KLIK]` Jangka menengah, mikrogrid hibrida pedesaan, baterai Sodium-ion yang lebih murah, dan traktor listrik kecil mulai masuk. `[KLIK]` Baru untuk jangka panjang pasca-2030 kita melihat peran solid-state, armada V2G, dan hub koperasi pupuk amonia hijau. Semua data lengkap, rumus, kalkulator mini, dan 30 sumber pustaka tersedia di halaman bacaan pendamping. Terima kasih Pak Aldon dan teman-teman, kami buka sesi tanya jawab.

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
   - **Jawaban:** Betul, sebagian cahaya terhalang. Pada pilot Fraunhofer ISE di Jerman, panen kentang dan gandum turun 18-19%, sedangkan rumput pakan hanya turun 5,3%. Namun efisiensi lahan gabungan tetap naik di atas 60% karena ada panen listrik, dan di daerah panas tropis naungan parsial justru menekan penguapan air. Kuncinya memilih tanaman toleran teduh atau mengatur jarak panel.
8. **Kalau traktor pakai hidrogen hijau, kenapa dibilang kurang realistis untuk petani kecil sekarang?**
   - **Jawaban:** Ada dua sebab: efisiensi listrik -> hidrogen -> listrik baru 30-40% (banyak energi terbuang dibanding baterai 90-95%), dan biaya elektroliser sangat mahal jika hanya dipakai musiman di satu lahan. Karena itu studi 2025 menyarankan model hub koperasi dan fokus ke pupuk amonia hijau dulu.
9. **Apa keuntungan nyata memasang superkapasitor bersama baterai di traktor atau pompa?**
   - **Jawaban:** Superkapasitor menyerap lonjakan arus sesaat ketika motor pompa mulai berputar atau bajak menabrak tanah keras. Dengan arus puncak diserap superkapasitor, baterai Li-ion bekerja di arus rata yang aman sehingga umur pakainya memanjang signifikan.
10. **Menurut kelompok kalian, di Indonesia daerah mana yang paling cocok menerapkan mikrogrid hibrida pertanian?**
    - **Jawaban:** Daerah sentra pangan dan perkebunan yang jauh dari jaringan listrik stabil, misalnya kawasan hortikultura dataran tinggi (bisa gabungkan surya + mikrohidro irigasi untuk *cold storage*), sentra peternakan sapi di Jawa/NTB (surya + biogas kotoran ternak), serta lahan kering di NTT/Sulsel (surya + angin kecil untuk pompa air).
11. **Apa bedanya Ah dan Wh? Kalau ada aki 12 V 100 Ah dan baterai 24 V 50 Ah, mana yang menyimpan energi lebih banyak?**
    - **Jawaban:** Keduanya menyimpan energi yang persis sama, yaitu 1.200 Wh (1,2 kWh). Ah hanya menyatakan muatan arus per jam, sedangkan energi sesungguhnya adalah Wh = V x Ah. Jadi jangan pernah membandingkan ukuran baterai lintas tegangan hanya dari angka Ah-nya.
12. **Kenapa aki timbal-asam 100 Ah tidak boleh dipakai sampai 100 Ah penuh?**
    - **Jawaban:** Karena pengosongan terlalu dalam pada timbal-asam mempercepat sulfasi permanen di pelat timbal dan memangkas umur siklusnya drastis. Standar desain pabrikan membatasi DoD siklik timbal-asam di sekitar 50%, sehingga yang aman dipakai hanya 50 Ah (sisanya menjaga umur aki).
13. **Apa itu C-rate? Mengapa baterai drone bisa 10C sedangkan aki surya cuma 0,2C?**
    - **Jawaban:** C-rate adalah perbandingan arus terhadap kapasitas nominal (`I / C_nom`). 1C artinya kapasitas habis dalam 1 jam. Aki timbal-asam punya reaksi kimia dan difusi elektrolit yang lambat sehingga diukur di 0,05C (20 jam) sampai 0,2C (5 jam). Sebaliknya, sel *power cell* NMC pada drone dirancang berhambatan dalam sangat rendah agar sanggup menyemburkan arus tinggi sampai 10C (300 A pada paket 30 Ah) untuk mengangkat beban tangki semprot.
14. **Apa maksud hukum Peukert dan kapan kita wajib memakainya di perhitungan?**
    - **Jawaban:** Hukum Peukert (`t = H x (C / (I x H))^k`) menjelaskan bahwa kapasitas efektif aki timbal-asam menyusut jika ditarik arus besar di atas arus ratingnya (eksponen k umumnya 1,1 sampai 1,3; bawaan Victron 1,25). Kita wajib memakainya saat aki timbal-asam menanggung beban berat seperti pompa besar atau inverter daya tinggi. Pada baterai Lithium-ion, nilai k mendekati 1,00-1,05 sehingga efek Peukert hampir bisa diabaikan.
15. **Kenapa waktu mengisi ulang baterai selalu lebih lama dari hitungan `Ah / I_cas`?**
    - **Jawaban:** Karena ada rugi energi menjadi panas dan arus pengisian sengaja diperlambat pada tahap akhir agar tidak merusak sel. Pada Lithium-ion (metode CC-CV), 20-30% terakhir melambat pada fase tegangan konstan sehingga butuh faktor rugi ~1,1. Pada timbal-asam (Bulk-Absorption-Float), fase absorption melambat cukup lama agar tidak terjadi sulfasi, sehingga faktor ruginya sekitar 1,2 sampai 1,3.
16. **Kenapa aki yang sudah tua tegangannya cepat drop saat motor pompa baru dinyalakan?**
    - **Jawaban:** Karena seiring usia, hambatan dalam (`R_dalam`) baterai meningkat. Berdasarkan rumus `V_terminal = V_oc - I x R_dalam`, ketika motor menarik arus start besar, jatuh tegangan `I x R_dalam` menjadi besar dan memicu rugi panas `I^2 x R_dalam`, sehingga inverter atau pompa bisa langsung mati karena tegangan di bawah batas aman (*cut-off*).
17. **Di contoh soal perancangan kebun (920 Wh/hari, 2 hari otonomi, 24 V), kenapa LFP cuma butuh ~106 Ah sedangkan timbal-asam butuh ~192 Ah?**
    - **Jawaban:** Karena pembaginya di rumus perancangan memuat `DoD x efisiensi`. LFP bisa dipakai hingga DoD 80% dengan efisiensi 90% (`0,80 x 0,90 = 0,72`), sedangkan timbal-asam hanya DoD 50% dan efisiensi sistem 80% (`0,50 x 0,80 = 0,40`). Akibatnya, untuk energi pakai yang persis sama, kapasitas nominal LFP yang harus dibeli 44% lebih kecil daripada timbal-asam.
