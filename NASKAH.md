# Naskah Presentasi: Baterai & Energi untuk Pertanian

- **Target durasi:** 10 sampai 14 menit (19 slide).
- **Gaya penyampaian:** santai-rapi, berbicara langsung dari ingatan (luar kepala), tidak membaca layar.
- **Saran pembagian peran (fleksibel bila 1 orang berhalangan):**
  - **2 presenter:** Orang A memegang Slide 1-11 (Pembuka + Jenis Baterai); Orang B memegang Slide 12-19 (Perbandingan + Energi Masa Depan + Penutup).
  - **3 presenter:** Orang A Slide 1-7; Orang B Slide 8-13; Orang C Slide 14-19.
- Tanda `[KLIK]` menandai tombol panah kanan / spasi untuk memunculkan animasi `v-click`.

---

## 1. Kartu Hafalan (Inti 1 Baris per Slide)

| Slide | Judul Pendek | Inti 1 Baris (Pemicu Ingatan) |
|---|---|---|
| 01 | Cover | Pertanian butuh cara menyimpan dan memanen energi lokal. |
| 02 | Konteks 30% | Sekitar 30% energi dunia dipakai rantai pangan; baterai jadi penyangga lepas dari solar. |
| 03 | Peta Alur | Dua pokok bahasan: jenis baterai di lahan, lalu sumber energi masa depannya. |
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
| 14 | Pembuka Bagian 2 | Baterai hanya wadah; sumber energinya dipanen langsung di sekitar lahan. |
| 15 | Surya & Agrivoltaik | Panel di atas tanaman naikkan efisiensi lahan >60%; pompa surya India naikkan pendapatan >50%. |
| 16 | Biogas, Angin, Hidro | Sumber pelengkap malam hari: biogas ~1.000 bcme global, angin pesisir, mikrohidro saluran irigasi. |
| 17 | Hidrogen & Amonia | Efisiensi listriknya cuma 30-40%; realistisnya untuk pupuk amonia hijau dan hub koperasi. |
| 18 | Mikrogrid & Indonesia | Gabungkan sumber lokal + baterai + V2G; potensi EBT Indonesia 3.687 GW tapi baru terpakai <0,5%. |
| 19 | Kesimpulan Realistis | Bertahap: sekarang Surya+LFP+Biogas, menengah Mikrogrid+Sodium-ion, panjang V2G+Amonia hijau. |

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
**Pesan utama: Kita mulai dari teknologi penyimpanan baterainya dulu, baru melihat sumber energi masa depan yang mengisinya.**

Supaya gampang diingat, alurnya dibagi dua. `[KLIK]` Pertama, kita urutkan semua jenis baterai yang dipakai di lahan, dari aki paling umum sampai teknologi baru, lengkap dengan kecocokan alatnya. `[KLIK]` Kedua, kita lihat sumber energi masa depan yang masuk akal untuk mengisi baterai tersebut, termasuk data potensi di Indonesia.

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

*Transisi:* Baterai hanyalah tempat menyimpan. Sekarang kita masuk ke pertanyaan kedua: dari mana sumber energi pertanian ke depannya?

### Slide 14: Pembuka Bagian 02
**Pesan utama: Pertanian masa depan tidak membeli semua energi dari luar, tapi memanen energi langsung dari matahari, limbah, air, dan angin di sekitar lahan.**

Masuk ke bagian kedua. Karena sifat energi terbarukan tidak selalu mengalir 24 jam, pembahasan sumber energi masa depan ini selalu berpasangan dengan baterai yang tadi kita bahas. Kita mulai dari sumber paling melimpah di negara tropis: tenaga surya.

*Transisi:* Pertama, tenaga surya, agrivoltaik, dan pompa irigasi.

### Slide 15: Tenaga Surya, Agrivoltaik & Pompa Irigasi
**Pesan utama: Tenaga surya menjadi tulang punggung paling cepat diterapkan lewat pompa irigasi dan agrivoltaik, dengan baterai sebagai penyeimbang siang-malam.**

Di kiri kita melihat konsep agrivoltaik: panel surya dipasang setinggi 5 meter di atas lahan supaya traktor dan tanaman tetap bekerja di bawahnya. `[KLIK]` Uji coba Fraunhofer ISE di Jerman menunjukkan efisiensi lahan gabungan naik lebih dari 60 persen; jujurnya memang hasil kentang dan gandum sempat turun sekitar 18 sampai 19 persen karena naungan, tapi nilai total lahan jauh lebih tinggi dan naungan membantu mengurangi penguapan air. `[KLIK]` Untuk pompa irigasi surya, laporan FAO mencatat pendapatan petani di India naik minimal 50 persen dibanding tadah hujan. Tantangannya ada pada malam dan cuaca mendung, yang ditutup oleh baterai LFP atau tandon air.

*Transisi:* Kalau matahari hanya ada siang hari, bagaimana dengan energi yang bisa dinyalakan kapan saja dari limbah lahan sendiri?

### Slide 16: Biogas, Biomassa, Angin & Mikrohidro
**Pesan utama: Biogas, angin kecil, dan mikrohidro melengkapi tenaga surya karena bisa memasok listrik di malam hari atau terus-menerus.**

`[KLIK]` Pertanian punya limbah melimpah dari kotoran ternak dan residu panen. Lewat digester biogas, limbah itu diubah jadi gas dan listrik yang bisa dinyalakan kapan saja, sekaligus menghasilkan pupuk organik digestate. IEA 2025 mencatat potensi biogas berkelanjutan global hampir 1.000 bcme tanpa mengganggu lahan pangan. `[KLIK]` Di wilayah pesisir atau lahan terbuka seperti NTT dan Sulawesi Selatan, turbin angin skala kecil bisa membantu mengisi baterai saat malam. `[KLIK]` Sedangkan di desa beririgasi perbukitan, mikrohidro bisa dipasang di saluran air dengan kontrol variable-speed agar tetap aman di musim kemarau.

*Transisi:* Lalu bagaimana dengan hidrogen hijau dan amonia hijau yang sering muncul di berita? Mari lihat kelayakannya secara jujur.

### Slide 17: Hidrogen & Amonia Hijau (Realistis?)
**Pesan utama: Untuk listrik harian di lahan, baterai jauh lebih efisien dari hidrogen; hidrogen dan amonia hijau lebih tepat untuk industri pupuk dan skala koperasi.**

Banyak berita memuji hidrogen hijau seolah langsung menggantikan semua traktor besok. Faktanya, efisiensi listrik ke hidrogen lalu balik ke listrik hanya sekitar 30 sampai 40 persen, jauh di bawah baterai Li-ion yang 90 sampai 95 persen, dengan biaya di atas 250 EUR/MWh. `[KLIK]` Peran paling masuk akal justru sebagai bahan baku pupuk nitrogen atau amonia hijau dan penyimpanan lintas musim. `[KLIK]` Studi kelayakan 2025 juga menegaskan elektroliser untuk satu kebun tunggal belum ekonomis karena pemakaiannya musiman; model paling realistis adalah hub koperasi bersama lintas kelompok tani.

*Transisi:* Kalau bukan satu pembangkit tunggal, lalu sistem seperti apa yang paling mungkin berkembang di lapangan?

### Slide 18: Mikrogrid Hibrida & Konteks Indonesia
**Pesan utama: Mikrogrid hibrida yang memadukan surya, biogas, dan baterai adalah arsitektur paling adaptif, apalagi potensi EBT Indonesia sangat besar.**

Ini gambaran utuh pertanian energi masa depan. Siang hari panel surya mengisi baterai LFP atau Flow; malam atau musim hujan biogas dan mikrohidro menopang. Listriknya dipakai untuk pompa presisi, gudang dingin, sensor IoT, sampai traktor listrik yang saat parkir di luar musim tanam bisa menyuplai balik listrik lewat skema V2G. `[KLIK]` Lihat data Kementerian ESDM 2026 di bawah: potensi EBT Indonesia mencapai 3.687 GW, didominasi surya 3.294 GW, air 95 GW, dan bioenergi 57 GW, tapi kapasitas terpasangnya baru 16,28 GW atau kurang dari 0,5 persen. Artinya peluang penerapannya di pertanian kita masih amat besar.

*Transisi:* Sebagai penutup, apa kesimpulan paling realistis yang perlu kita bawa pulang hari ini?

### Slide 19: Kesimpulan Realistis & Penutup
**Pesan utama: Strategi terbaik adalah memadukan teknologi yang sudah terbukti hari ini sambil menyiapkan infrastruktur untuk tahap berikutnya.**

Jadi kesimpulannya tidak muluk-muluk. `[KLIK]` Jangka pendek sekarang, kombinasi paling realistis adalah pompa surya, baterai LFP, drone NMC, dan biogas limbah ternak. `[KLIK]` Jangka menengah, mikrogrid hibrida pedesaan, baterai Sodium-ion yang lebih murah, dan traktor listrik kecil mulai masuk. `[KLIK]` Baru untuk jangka panjang pasca-2030 kita melihat peran solid-state, armada V2G, dan hub koperasi pupuk amonia hijau. Semua data lengkap dan 20 sumber pustaka bisa dilihat di halaman /materi. Terima kasih Pak Aldon dan teman-teman, kami buka sesi tanya jawab.

---

## 3. Antisipasi Pertanyaan Dosen + Jawaban Singkat (10 Pertanyaan)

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
